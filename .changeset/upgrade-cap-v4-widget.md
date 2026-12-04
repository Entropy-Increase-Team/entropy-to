---
"@logto/core": patch
"@logto/console": patch
"@logto/experience": patch
"@logto/phrases": patch
---

update Cap CAPTCHA integration to support Cap v4 (`capd`) HashWX challenges and stricter CSP

- Upgrade the bundled `cap-widget` (`0.1.65`) and `@cap.js/wasm` (`0.0.8`) and self-host both SHA-256 and HashWX WebAssembly binaries along with the `pako` inflate fallback, eliminating `challenge_unsupported` and `instr_widget_outdated` failures against Cap v4 instances without relying on third-party CDNs.
- Remove `'unsafe-eval'` from the sign-in experience Content Security Policy when Cap is enabled, keeping only `'wasm-unsafe-eval'`, `blob:` workers, and the configured Cap instance origin.
- Record optional Cap v4 `siteverify` risk and behavior signals in audit logs, reject empty tokens early, handle widget reset/unmount cleanly, align Cap widget theme tokens across light and dark modes, and update Console setup guides and provider descriptions to reference `trycap.dev` and `capd` v4.
