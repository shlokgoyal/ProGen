export function PageHeader({
  title,
  subtitle
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="mb-6 border-b border-slate-200 pb-4">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
    </header>
  );
}
