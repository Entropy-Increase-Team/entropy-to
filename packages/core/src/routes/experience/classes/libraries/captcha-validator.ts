import { createHmac } from 'node:crypto';

import {
  type CapConfig,
  CaptchaType,
  FriendlyCaptchaApiEndpoint,
  type FriendlyCaptchaConfig,
  type GeetestConfig,
  RecaptchaEnterpriseMode,
  type CaptchaProvider,
  type RecaptchaEnterpriseConfig,
  type TurnstileConfig,
} from '@logto/schemas';
import { conditional } from '@silverhand/essentials';
import ky from 'ky';
import { z } from 'zod';

import { type LogEntry } from '#src/middleware/koa-audit-log.js';
import { ssrfProtectedFetch } from '#src/utils/outbound-request.js';

const DEFAULT_SCORE_THRESHOLD = 0.5;

/**
 * The validation result returned by GeeTest CAPTCHA v4 on the client side.
 *
 * @see https://docs.geetest.com/BehaviorVerification/apirefer/api/web#getvalidate
 */
const geetestValidateGuard = z.object({
  lot_number: z.string(),
  captcha_output: z.string(),
  pass_token: z.string(),
  gen_time: z.string(),
});

const capSiteverifyBaseGuard = z.object({
  success: z.boolean(),
  error: z.string().nullish(),
});

const capAgentGuard = z.object({
  name: z.string(),
  confidence: z.string().nullish(),
  verified: z.boolean().nullish(),
});

const capSiteverifyTelemetryGuard = z.object({
  riskFlags: z.array(z.string()).nullish(),
  behavior: z
    .object({
      score: z.number().nullish(),
      verdict: z.string().nullish(),
      agent: capAgentGuard.nullish(),
    })
    .nullish(),
  agent: capAgentGuard.nullish(),
  rules: z.array(z.string()).nullish(),
});

function isRecaptchaEnterprise(
  config: CaptchaProvider['config']
): config is RecaptchaEnterpriseConfig {
  return config.type === CaptchaType.RecaptchaEnterprise;
}

function isCap(config: CaptchaProvider['config']): config is CapConfig {
  return config.type === CaptchaType.Cap;
}

function isGeetest(config: CaptchaProvider['config']): config is GeetestConfig {
  return config.type === CaptchaType.Geetest;
}

function isTurnstile(config: CaptchaProvider['config']): config is TurnstileConfig {
  return config.type === CaptchaType.Turnstile;
}

function isFriendlyCaptcha(config: CaptchaProvider['config']): config is FriendlyCaptchaConfig {
  return config.type === CaptchaType.FriendlyCaptcha;
}

type ScorePassParams = {
  valid: boolean;
  score: number;
  mode?: RecaptchaEnterpriseMode;
  scoreThreshold?: number;
};

/**
 * Decide whether a reCAPTCHA Enterprise assessment passes.
 * Checkbox challenges are interactive and provide binary pass/fail, so the score
 * threshold is skipped in checkbox mode.
 */
export const isScorePass = ({ valid, score, mode, scoreThreshold }: ScorePassParams) =>
  mode === RecaptchaEnterpriseMode.Checkbox
    ? valid
    : valid && score >= (scoreThreshold ?? DEFAULT_SCORE_THRESHOLD);

export class CaptchaValidator {
  constructor(
    private readonly captchaProvider: CaptchaProvider,
    private readonly log: LogEntry
  ) {}

  public async verifyCaptcha(captchaToken: string): Promise<boolean> {
    const { config } = this.captchaProvider;

    if (isRecaptchaEnterprise(config)) {
      return this.verifyRecaptchaEnterprise(config, captchaToken);
    }

    if (isTurnstile(config)) {
      return this.verifyTurnstile(config, captchaToken);
    }

    if (isCap(config)) {
      return this.verifyCap(config, captchaToken);
    }

    if (isGeetest(config)) {
      return this.verifyGeetest(config, captchaToken);
    }

    if (isFriendlyCaptcha(config)) {
      return this.verifyFriendlyCaptcha(config, captchaToken);
    }

    throw new Error('Invalid captcha provider');
  }

  private async verifyTurnstile(config: TurnstileConfig, captchaToken: string) {
    try {
      const result = await ky
        .post('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: config.secretKey,
            response: captchaToken,
          }),
        })
        .json();

      const responseGuard = z.object({
        success: z.boolean(),
        'error-codes': z.array(z.string()).optional(),
      });

      const response = responseGuard.parse(result);

      this.log.append({
        success: response.success,
        errorMessage: response['error-codes']?.join(', '),
      });

      return response.success;
    } catch {
      this.log.append({
        success: false,
        errorMessage: 'Failed to get the result from Cloudflare Turnstile',
      });

      return false;
    }
  }

  /**
   * Verify the token against the GeeTest CAPTCHA v4 secondary validation API.
   *
   * The client sends the four fields returned by `getValidate()` as a JSON string to keep the
   * public `captchaToken` contract unchanged.
   *
   * @see https://docs.geetest.com/BehaviorVerification/deploy/server/node
   */
  private async verifyGeetest(config: GeetestConfig, captchaToken: string) {
    try {
      const validate = geetestValidateGuard.parse(JSON.parse(captchaToken));
      const signToken = createHmac('sha256', config.secretKey)
        .update(validate.lot_number)
        .digest('hex');

      const result = await ky
        .post(
          `https://gcaptcha4.geetest.com/validate?captcha_id=${encodeURIComponent(config.siteKey)}`,
          {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
              lot_number: validate.lot_number,
              captcha_output: validate.captcha_output,
              pass_token: validate.pass_token,
              gen_time: validate.gen_time,
              sign_token: signToken,
            }),
            retry: 0,
            timeout: 10_000,
            // Keep the outbound call on the same guarded fetch path as other captcha providers.
            fetch: ssrfProtectedFetch,
          }
        )
        .json();

      const responseGuard = z.object({
        result: z.string(),
        reason: z.string().optional(),
      });
      const response = responseGuard.parse(result);
      const success = response.result === 'success';

      this.log.append({
        success,
        errorMessage: success ? undefined : response.reason,
      });

      return success;
    } catch {
      this.log.append({
        success: false,
        errorMessage: 'Failed to get the result from GeeTest',
      });

      return false;
    }
  }

  /**
   * Verify the token against the tenant's self-hosted Cap (`capd`) instance.
   *
   * @see https://trycap.dev/guide/capd/
   */
  private async verifyCap(config: CapConfig, captchaToken: string) {
    if (!captchaToken.trim()) {
      this.log.append({ success: false, errorMessage: 'Empty captcha token' });
      return false;
    }

    try {
      const url = `${config.endpoint.replace(/\/+$/, '')}/${encodeURIComponent(
        config.siteKey
      )}/siteverify`;

      const httpResponse = await ky.post(url, {
        json: { secret: config.secretKey, response: captchaToken },
        // Cap responds with a 4xx status and an error message for invalid or expired tokens.
        throwHttpErrors: false,
        retry: 0,
        timeout: 10_000,
        // The endpoint is tenant-supplied; keep the request off the deployment's private network.
        fetch: ssrfProtectedFetch,
      });

      const rawResult: unknown = await httpResponse.json();
      const response = capSiteverifyBaseGuard.parse(rawResult);
      const telemetryResult = capSiteverifyTelemetryGuard.safeParse(rawResult);
      const telemetry = telemetryResult.success ? telemetryResult.data : undefined;
      const success = httpResponse.ok && response.success;

      this.log.append({
        success,
        errorMessage:
          response.error ?? conditional(!httpResponse.ok && `HTTP ${httpResponse.status}`),
        ...conditional(telemetry?.riskFlags && { riskFlags: telemetry.riskFlags }),
        ...conditional(telemetry?.behavior && { behavior: telemetry.behavior }),
        ...conditional(telemetry?.agent && { agent: telemetry.agent }),
        ...conditional(telemetry?.rules && { rules: telemetry.rules }),
      });

      return success;
    } catch {
      this.log.append({ success: false, errorMessage: 'Failed to get the result from Cap' });
      return false;
    }
  }

  /**
   * Verify the token against the Friendly Captcha v2 siteverify API.
   *
   * @see https://developer.friendlycaptcha.com/docs/v2/server-side-validation/siteverify
   */
  private async verifyFriendlyCaptcha(config: FriendlyCaptchaConfig, captchaToken: string) {
    const { apiEndpoint = FriendlyCaptchaApiEndpoint.Global } = config;

    try {
      const result = await ky
        .post(`https://${apiEndpoint}.frcapi.com/api/v2/captcha/siteverify`, {
          headers: { 'X-API-Key': config.secretKey },
          json: {
            response: captchaToken,
            sitekey: config.siteKey,
          },
          // Friendly Captcha returns 4xx JSON error payloads for invalid API keys or sitekeys.
          throwHttpErrors: false,
          retry: 0,
          timeout: 10_000,
          fetch: ssrfProtectedFetch,
        })
        .json();

      const responseGuard = z.object({
        success: z.boolean(),
        error: z
          .object({
            error_code: z.string(),
            detail: z.string().optional(),
          })
          .optional(),
      });

      const response = responseGuard.parse(result);
      const { error } = response;
      const errorMessage =
        !response.success && error
          ? [error.error_code, error.detail].filter(Boolean).join(': ')
          : undefined;

      this.log.append({
        success: response.success,
        errorMessage,
      });

      return response.success;
    } catch {
      this.log.append({
        success: false,
        errorMessage: 'Failed to get the result from Friendly Captcha',
      });

      return false;
    }
  }

  private async verifyRecaptchaEnterprise(config: RecaptchaEnterpriseConfig, captchaToken: string) {
    try {
      const result = await ky
        .post(
          `https://recaptchaenterprise.googleapis.com/v1/projects/${config.projectId}/assessments?key=${config.secretKey}`,
          {
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              event: {
                token: captchaToken,
                siteKey: config.siteKey,
                // We can't decide the action here, because the interaction event may change after the user interaction.
                // So we use a fixed action here.
                expectedAction: 'interaction',
              },
            }),
          }
        )
        .json();

      const responseGuard = z.object({
        tokenProperties: z.object({
          valid: z.boolean(),
        }),
        riskAnalysis: z.object({
          score: z.number(),
        }),
      });

      const {
        tokenProperties: { valid },
        riskAnalysis: { score },
      } = responseGuard.parse(result);

      const success = isScorePass({
        valid,
        score,
        mode: config.mode,
        scoreThreshold: config.scoreThreshold,
      });

      this.log.append({
        success,
        score,
        mode: config.mode ?? RecaptchaEnterpriseMode.Invisible,
      });

      return success;
    } catch {
      this.log.append({
        success: false,
        errorMessage: 'Failed to get the result from Google Recaptcha Enterprise',
      });

      return false;
    }
  }
}
