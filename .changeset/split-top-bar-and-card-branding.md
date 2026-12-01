---
"@logto/schemas": minor
"@logto/core": minor
"@logto/experience": minor
"@logto/console": minor
"@logto/phrases": minor
---

brand the sign-in top bar separately from the sign-in card and set the card text per language

The top bar of the sign-in page can have its own logo (light and dark) and brand name, which default to the tenant branding. It always shows the tenant brand: application and organization branding now only change the sign-in card, which shows the application logo when it differs from the one in the top bar. The sign-in and create account titles and the card subtitle can be set for each language in the sign-in experience, application, and organization branding settings; languages without text keep the default text. The well-known sign-in experience response includes the resolved top bar brand as `topBarBranding`.
