---
"@logto/schemas": patch
---

fix the Docker image failing to start with `Cannot find package '@silverhand/essentials'`

The appearance utilities of `@logto/schemas` imported a package that is only installed for development, so the production image failed when seeding the database or starting Logto.
