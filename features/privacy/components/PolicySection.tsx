export function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 sm:p-6">
      <h2 className="text-lg font-bold tracking-tight text-slate-950">{title}</h2>
      <div className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base">
        {children}
      </div>
    </section>
  );
}
