import { CaptchaType, Theme } from '@logto/schemas';
import { render } from '@testing-library/react';
import { createRef } from 'react';

import CaptchaContext, {
  type CaptchaContextType,
} from '@/Providers/CaptchaContextProvider/CaptchaContext';
import PageContext, { type PageContextType } from '@/Providers/PageContextProvider/PageContext';
import { mockSignInExperienceSettings } from '@/__mocks__/logto';

import CaptchaBox from './index';

const mockI18n = { language: 'zh-CN' };

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    i18n: mockI18n,
  }),
}));

const createMockPageContext = (): PageContextType => ({
  theme: Theme.Dark,
  toast: '',
  loading: false,
  platform: 'mobile',
  termsAgreement: false,
  isPreview: false,
  experienceSettings: mockSignInExperienceSettings,
  setTheme: jest.fn(),
  setToast: jest.fn(),
  setLoading: jest.fn(),
  setPlatform: jest.fn(),
  setTermsAgreement: jest.fn(),
  setExperienceSettings: jest.fn(),
});

const renderCaptchaBox = (captchaContextValue: Partial<CaptchaContextType>) =>
  render(
    <PageContext.Provider value={createMockPageContext()}>
      <CaptchaContext.Provider
        value={{
          isCaptchaRequired: true,
          captchaConfig: undefined,
          executeCaptcha: jest.fn(async () => 'token'),
          widgetRef: createRef<HTMLDivElement>(),
          ...captchaContextValue,
        }}
      >
        <CaptchaBox />
      </CaptchaContext.Provider>
    </PageContext.Provider>
  );

describe('CaptchaBox - Cap', () => {
  beforeEach(() => {
    Reflect.set(mockI18n, 'language', 'zh-CN');
  });

  it('renders <cap-widget> with normalized trailing-slash endpoint and language', () => {
    const { container } = renderCaptchaBox({
      captchaConfig: {
        type: CaptchaType.Cap,
        endpoint: 'https://cap.example.com///',
        siteKey: 'a1b2c3d4e5',
      },
    });

    const widget = container.querySelector('cap-widget');
    expect(widget).not.toBeNull();
    expect(widget?.getAttribute('data-cap-api-endpoint')).toBe(
      'https://cap.example.com/a1b2c3d4e5/'
    );
    expect(widget?.getAttribute('data-cap-lang')).toBe('zh-CN');
  });

  it('renders nothing when CAPTCHA is disabled', () => {
    const { container } = renderCaptchaBox({
      isCaptchaRequired: false,
      captchaConfig: {
        type: CaptchaType.Cap,
        endpoint: 'https://cap.example.com',
        siteKey: 'a1b2c3d4e5',
      },
    });

    expect(container.querySelector('cap-widget')).toBeNull();
  });

  it('recreates <cap-widget> when language changes', () => {
    const captchaConfig = {
      type: CaptchaType.Cap,
      endpoint: 'https://cap.example.com',
      siteKey: 'a1b2c3d4e5',
    };

    const { container, rerender } = renderCaptchaBox({ captchaConfig });
    const firstWidget = container.querySelector('cap-widget');
    expect(firstWidget).not.toBeNull();

    Reflect.set(mockI18n, 'language', 'en');
    rerender(
      <PageContext.Provider value={createMockPageContext()}>
        <CaptchaContext.Provider
          value={{
            isCaptchaRequired: true,
            captchaConfig,
            executeCaptcha: jest.fn(async () => 'token'),
            widgetRef: createRef<HTMLDivElement>(),
          }}
        >
          <CaptchaBox />
        </CaptchaContext.Provider>
      </PageContext.Provider>
    );

    const secondWidget = container.querySelector('cap-widget');
    expect(secondWidget).not.toBeNull();
    expect(secondWidget).not.toBe(firstWidget);
    expect(secondWidget?.getAttribute('data-cap-lang')).toBe('en');
  });
});
