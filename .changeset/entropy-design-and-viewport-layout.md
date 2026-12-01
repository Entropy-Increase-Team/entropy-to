---
"@logto/experience": minor
"@logto/account": minor
"@logto/schemas": minor
---

align the sign-in and account center pages with the Entropy platform design and lay them out by screen width

The phone layout now applies to screens narrower than 640px instead of to phone browsers, so tablets get the card layout and narrow desktop windows get the phone layout. On phones, the sign-in page uses the platform page background with a grid that fades out under the top bar, keeps its content vertically centered, and uses 48px fields and buttons. The top bar leaves room for the notch and uses a lighter theme toggle, and the sign-in card no longer repeats the logo and brand name the top bar already shows. On larger screens the card fits its content instead of a fixed height. Text, border, and status colors, dark surfaces, and motion timing match the Entropy open platform, and the sign-in identifier field offers saved accounts for autofill when several identifier types are enabled.
