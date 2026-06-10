export type ThirdPartyService = {
  name: string;
  purpose: string;
};

export type PrivacyPolicyContent = {
  appName: string;
  developerName: string;
  contactEmail: string;
  websiteUrl: string;
  effectiveDate: string;
  lastUpdatedDate: string;
  introduction: string;
  dataCollectionSummary: string;
  personalDataCollected: string;
  localStorage: string;
  firebaseFirestore: string;
  firebaseMessaging: string;
  cloudinary: string;
  sharingFeatures: string;
  inAppReview: string;
  thirdPartyServices: ThirdPartyService[];
  howDataIsUsed: string;
  dataSharing: string;
  dataRetention: string;
  dataDeletion: string;
  userChoices: string;
  childrenPrivacy: string;
  security: string;
  internationalTransfer: string;
  changesToPolicy: string;
  googlePlayDataSafety: string;
  contactSection: string;
};

export type PrivacyPolicyDocument = {
  content: PrivacyPolicyContent;
  updatedAt?: unknown;
  updatedBy?: string;
};
