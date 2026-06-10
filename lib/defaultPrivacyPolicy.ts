import type { PrivacyPolicyContent } from './privacyPolicyTypes';

export const defaultPrivacyPolicy: PrivacyPolicyContent = {
  appName: 'Status App',
  developerName: 'App Developer',
  contactEmail: 'support@example.com',
  websiteUrl: 'https://example.com',
  effectiveDate: '2026-01-01',
  lastUpdatedDate: '2026-01-01',
  introduction:
    'This Privacy Policy explains how our mobile application handles information when you use the app. The app provides status categories, status text, favorites, settings, sharing features, notifications, hosted images, and rating prompts.',
  dataCollectionSummary:
    'We do not require users to create an account and we do not intentionally collect personal profile information. However, some technical information may be processed by third-party services used to provide app content, images, notifications, and platform functionality.',
  personalDataCollected:
    'The app is designed for normal use without asking for your name, phone number, email address, physical address, or account profile details. If you contact us by email, we may receive your email address and message only for support and communication purposes.',
  localStorage:
    'Favorites, theme preferences, font settings, and other app settings may be saved locally on your device. This information is used to improve your app experience and is not intentionally transmitted to our own servers as personal profile data.',
  firebaseFirestore:
    'Firebase Firestore may be used to deliver app content such as status categories, status text, configuration, and related content. Technical request information may be processed by Firebase as part of providing this service.',
  firebaseMessaging:
    'Firebase Cloud Messaging may be used to send app notifications. Notification delivery may involve device identifiers or tokens managed by Firebase for message routing and delivery.',
  cloudinary:
    'Cloudinary may be used to host, optimize, and deliver images or media used inside the app. When images are loaded, technical information such as request metadata may be processed by Cloudinary.',
  sharingFeatures:
    'The app may allow users to share status text through Facebook, Messenger, system share sheets, or other apps installed on the device. Sharing is controlled by the user and may be subject to the privacy practices of the selected third-party platform.',
  inAppReview:
    'The app may show an in-app review or rating prompt using platform-provided functionality. Rating and review handling is controlled by the relevant app store platform.',
  thirdPartyServices: [
    { name: 'Firebase Firestore', purpose: 'App content delivery and remote configuration' },
    { name: 'Firebase Cloud Messaging', purpose: 'Push notification delivery' },
    { name: 'Cloudinary', purpose: 'Image hosting, optimization, and delivery' },
    { name: 'Google Play Services', purpose: 'Platform services including in-app review and app functionality' },
    { name: 'Facebook / Messenger / System Share', purpose: 'Optional user-initiated sharing features' },
  ],
  howDataIsUsed:
    'Information is used to provide app content, remember local preferences, deliver notifications, load hosted images, support user-initiated sharing, improve reliability, and respond to support requests.',
  dataSharing:
    'We do not sell personal information. Data may be processed by third-party service providers required for app content, notifications, image delivery, platform features, analytics, security, and legal compliance where applicable.',
  dataRetention:
    'Local preferences remain on your device until you clear app data, uninstall the app, or change settings. Support emails may be retained for a reasonable period to resolve issues and maintain records. Third-party providers may retain technical data according to their own policies.',
  dataDeletion:
    'Because the app does not require user accounts for normal use, most app preferences can be removed by clearing app data or uninstalling the app. For support-related requests, contact us using the email listed in this policy.',
  userChoices:
    'You can control notifications through your device settings, choose whether to use sharing features, clear local app data, uninstall the app, or contact us for privacy-related questions.',
  childrenPrivacy:
    'The app is not intended to knowingly collect personal information from children. If you believe a child has provided personal information through support communication, please contact us so we can review and take appropriate action.',
  security:
    'We use reasonable technical and organizational measures to protect app-related information. No method of electronic transmission or storage is completely secure, so absolute security cannot be guaranteed.',
  internationalTransfer:
    'Third-party services used by the app may process technical information on servers located in different countries. By using the app, you understand that such processing may occur according to those providers’ policies.',
  changesToPolicy:
    'We may update this Privacy Policy from time to time. Updates will be shown on this page with a revised last updated date. Continued use of the app after changes means you accept the updated policy.',
  googlePlayDataSafety:
    'For Google Play Data Safety purposes, the app does not require account creation and does not intentionally collect personal profile information from normal users. Technical data may be processed by third-party services for app functionality, notifications, image delivery, sharing, security, and platform services.',
  contactSection:
    'For questions about this Privacy Policy or privacy-related requests, please contact us using the email address listed above.',
};
