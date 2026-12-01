---
"@logto/schemas": minor
"@logto/core": minor
"@logto/experience": minor
---

serve the Noto Sans SC, Inter, and JetBrains Mono fonts of the appearance presets from Logto instead of Google Fonts

The sign-in and account center pages load the preset fonts from `/fonts` on the Logto domain, so they no longer depend on Google Fonts being reachable. The fonts are split by character range, so a page only downloads the characters it shows. The custom font preset still loads its own stylesheet URL.
