import { PolicySection } from '@/features/privacy/components/PolicySection';
import type { PrivacyPolicyContent } from '@/lib/privacyPolicyTypes';

type PrivacyPolicyViewProps = {
  policy: PrivacyPolicyContent;
  usingDefault?: boolean;
};

export function PrivacyPolicyView({ policy, usingDefault = false }: PrivacyPolicyViewProps) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-accent-50 via-white to-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl">
        <header className="mb-8 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-100 sm:p-8">
          <div className="mb-4 inline-flex rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-700">
            Privacy Policy
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Privacy practices for <strong>{policy.appName}</strong> by {policy.developerName}.
          </p>
          <dl className="mt-6 grid gap-4 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <MetaItem label="App name" value={policy.appName} />
            <MetaItem label="Developer" value={policy.developerName} />
            <MetaItem label="Contact" value={policy.contactEmail} />
            <MetaItem label="Website" value={policy.websiteUrl} />
            <MetaItem label="Effective date" value={policy.effectiveDate} />
            <MetaItem label="Last updated" value={policy.lastUpdatedDate} />
          </dl>
          {usingDefault ? (
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              The live Firestore policy was not found. This page is showing safe default policy content.
            </p>
          ) : null}
        </header>

        <div className="space-y-4">
          <PolicySection title="1. Introduction">{policy.introduction}</PolicySection>
          <PolicySection title="2. Data Collection Summary">{policy.dataCollectionSummary}</PolicySection>
          <PolicySection title="3. Personal Data Collected">{policy.personalDataCollected}</PolicySection>
          <PolicySection title="4. Local Storage and Device Preferences">{policy.localStorage}</PolicySection>
          <PolicySection title="5. Firebase Firestore">{policy.firebaseFirestore}</PolicySection>
          <PolicySection title="6. Firebase Cloud Messaging">{policy.firebaseMessaging}</PolicySection>
          <PolicySection title="7. Cloudinary">{policy.cloudinary}</PolicySection>
          <PolicySection title="8. Sharing Features">{policy.sharingFeatures}</PolicySection>
          <PolicySection title="9. In-App Review and Rating Prompt">{policy.inAppReview}</PolicySection>
          <PolicySection title="10. Third-Party Services">
            <ul className="space-y-3">
              {policy.thirdPartyServices.map((service) => (
                <li key={`${service.name}-${service.purpose}`} className="rounded-xl bg-slate-50 p-4">
                  <strong className="block text-slate-950">{service.name}</strong>
                  <span>{service.purpose}</span>
                </li>
              ))}
            </ul>
          </PolicySection>
          <PolicySection title="11. How Data Is Used">{policy.howDataIsUsed}</PolicySection>
          <PolicySection title="12. Data Sharing">{policy.dataSharing}</PolicySection>
          <PolicySection title="13. Data Retention">{policy.dataRetention}</PolicySection>
          <PolicySection title="14. Data Deletion">{policy.dataDeletion}</PolicySection>
          <PolicySection title="15. User Choices">{policy.userChoices}</PolicySection>
          <PolicySection title="16. Children’s Privacy">{policy.childrenPrivacy}</PolicySection>
          <PolicySection title="17. Security">{policy.security}</PolicySection>
          <PolicySection title="18. International Transfer">{policy.internationalTransfer}</PolicySection>
          <PolicySection title="19. Changes to This Policy">{policy.changesToPolicy}</PolicySection>
          <PolicySection title="20. Google Play Data Safety">{policy.googlePlayDataSafety}</PolicySection>
          <PolicySection title="21. Contact Us">{policy.contactSection}</PolicySection>
        </div>
      </article>
    </main>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-semibold text-slate-950">{label}</dt>
      <dd className="mt-1 break-words text-slate-600">{value || 'Not provided'}</dd>
    </div>
  );
}
