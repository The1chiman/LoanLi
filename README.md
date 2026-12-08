# LoanLi v2.0

Sign up, email verification, log in, log out, password reset, loans with categories and date ranges, partial payments, history, export, analytics.

## What is new in v2.0
- New look: translucent glass surfaces, a light gradient background, spring-feel buttons and popups.
- Animated totals, sticky glass header, segmented Loan List / Paid List switch.
- Redesigned home and sign-in screens.
- Respects reduced motion and reduced transparency settings.

## Setup
1. Install Node.js 22 or newer.
2. In the Firebase console: create a project, add a Web app, enable
   Authentication > Email/Password, and create a Firestore database in
   production mode (Singapore is `asia-southeast1`; the location can't be changed later).
3. `cp .env.example .env.local` and paste in the Firebase values.
4. Optional: in EmailJS, add an email service and a welcome template whose
   "To email" field is `{{to_email}}`. Put the three ids in `.env.local`.
5. `npm install`, then `npm test`, then `npm run dev`.

## Deploy
    npm install -g firebase-tools
    firebase login
    firebase use --add
    firebase deploy --only firestore:rules   # do this before testing the app
    npm run build
    firebase deploy

## Check it works
- A new account can't reach the loan list until the email link is clicked.
- A second account sees none of the first account's loans.
- An end date earlier than the start date is refused.

## Admin panel and maintenance mode
- Local: `npm run dev`, then open `http://localhost:5173/admin.html`.
- Deploy the rules first: `firebase deploy --only firestore:rules`.
- Make an admin: sign up in the app with that email, verify it, copy its User UID from
  Authentication > Users, then in Firestore create collection `admins`, document ID = that UID
  (add any field, for example `role: "admin"`).
- Create the admin site once: `firebase hosting:sites:create loanli-admin-panel`.
  If the name is taken, pick another and change it in `firebase.json`.
- Deploy: `npm run build && npm run build:admin`, then `firebase deploy`.
  (In Windows PowerShell 5, run the two builds one at a time.)
