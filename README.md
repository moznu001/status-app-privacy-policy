# Privacy Policy Website

Production-ready Privacy Policy website for a Flutter mobile app.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Firebase Auth
- Firebase Firestore
- Vercel deployment-ready

## Routes

- `/` redirects to `/privacy-policy`
- `/privacy-policy` public Privacy Policy page
- `/admin/policy` Google-authenticated admin editor

## Firestore Structure

Collection: `privacy_policy`

Document ID: `current`

```json
{
  "content": {
    "appName": "string",
    "developerName": "string",
    "contactEmail": "string",
    "websiteUrl": "string",
    "effectiveDate": "string",
    "lastUpdatedDate": "string",
    "introduction": "string",
    "dataCollectionSummary": "string",
    "personalDataCollected": "string",
    "localStorage": "string",
    "firebaseFirestore": "string",
    "firebaseMessaging": "string",
    "cloudinary": "string",
    "sharingFeatures": "string",
    "inAppReview": "string",
    "thirdPartyServices": [
      {
        "name": "string",
        "purpose": "string"
      }
    ],
    "howDataIsUsed": "string",
    "dataSharing": "string",
    "dataRetention": "string",
    "dataDeletion": "string",
    "userChoices": "string",
    "childrenPrivacy": "string",
    "security": "string",
    "internationalTransfer": "string",
    "changesToPolicy": "string",
    "googlePlayDataSafety": "string",
    "contactSection": "string"
  },
  "updatedAt": "serverTimestamp()",
  "updatedBy": "admin@email.com"
}
```

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```bash
http://localhost:3000/privacy-policy
http://localhost:3000/admin/policy
```

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_ADMIN_EMAILS=clientemail@gmail.com,youremail@gmail.com
```

`NEXT_PUBLIC_ADMIN_EMAILS` controls who can see the admin editor in the UI.

Firestore write protection is controlled by `firestore.rules`. You must also update the admin emails inside the rules file before publishing rules.

## Firebase Setup

1. Open Firebase Console.
2. Select your existing Firebase project.
3. Go to Project Settings.
4. Copy the Firebase web app config values.
5. Paste them into `.env.local`.
6. Go to Authentication > Sign-in method.
7. Enable Google login.
8. Go to Firestore Database.
9. Create Firestore database if it does not exist.
10. Publish the provided `firestore.rules` after replacing the sample emails with real admin emails.

## Firestore Rules Setup

The included `firestore.rules` file allows public read access only for:

```bash
privacy_policy/current
```

Only admin emails listed in the rules can create, update, or delete documents in `privacy_policy`.

Before deployment, replace:

```txt
clientemail@gmail.com
youremail@gmail.com
```

with your real admin emails.

## Vercel Deployment

1. Push this project to GitHub.
2. Import the GitHub repository in Vercel.
3. Add all environment variables from `.env.example` in Vercel Project Settings > Environment Variables.
4. Deploy.
5. After deployment, copy your Vercel domain.
6. Add the Vercel domain to Firebase Authentication > Settings > Authorized domains.

Example authorized domain:

```txt
your-project.vercel.app
```

## Google Play Privacy Policy URL

After deploying to Vercel, use this URL in Google Play Console:

```txt
https://your-project.vercel.app/privacy-policy
```

## Admin Workflow

1. Visit `/admin/policy`.
2. Sign in with Google.
3. If your email is listed in `NEXT_PUBLIC_ADMIN_EMAILS`, the editor appears.
4. Edit policy fields.
5. Add or remove third-party services.
6. Click Save Policy.
7. Visit `/privacy-policy` to confirm the public policy has updated.

## Notes

- The mobile app does not need user login for this policy website to work.
- The public Privacy Policy page does not require login.
- If `privacy_policy/current` does not exist, the public page shows safe default content from `lib/defaultPrivacyPolicy.ts`.
- No Firebase Admin SDK is used.
- No server-side secret is required.
- Firestore rules protect write operations.
