'use client';

import type { ThirdPartyService } from '@/lib/privacyPolicyTypes';

type Props = {
  services: ThirdPartyService[];
  onChange: (services: ThirdPartyService[]) => void;
};

export function ThirdPartyServicesEditor({ services, onChange }: Props) {
  const updateService = (index: number, key: keyof ThirdPartyService, value: string) => {
    onChange(services.map((service, idx) => (idx === index ? { ...service, [key]: value } : service)));
  };

  const addService = () => onChange([...services, { name: '', purpose: '' }]);
  const removeService = (index: number) => onChange(services.filter((_, idx) => idx !== index));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-950">Third-party services</h2>
          <p className="text-sm text-slate-500">Add each external service and its purpose.</p>
        </div>
        <button
          type="button"
          onClick={addService}
          className="rounded-xl bg-accent-100 px-4 py-2 text-sm font-semibold text-accent-700 transition hover:bg-accent-50"
        >
          Add service
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {services.map((service, index) => (
          <div key={index} className="grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Service name
              <input
                value={service.name}
                onChange={(event) => updateService(index, 'name', event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 focus:border-accent-500 focus:ring-2 focus:ring-accent-100"
                placeholder="Firebase Firestore"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Purpose
              <input
                value={service.purpose}
                onChange={(event) => updateService(index, 'purpose', event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 focus:border-accent-500 focus:ring-2 focus:ring-accent-100"
                placeholder="App content delivery"
              />
            </label>
            <div className="sm:col-span-2">
              <button
                type="button"
                onClick={() => removeService(index)}
                className="text-sm font-semibold text-red-600 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
