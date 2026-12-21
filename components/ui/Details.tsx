/**
 * Aufklappbarer Abschnitt (natives <details>, ohne JavaScript, tastaturbedienbar).
 * Für Alternativwege, die nicht jeder braucht.
 */
export function Details({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group my-5 rounded-xl border border-border-app bg-card">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 px-4 py-2 font-semibold text-primary [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="transition-transform group-open:rotate-90">
          ▸
        </span>
        {title}
      </summary>
      <div className="px-4 pb-4 text-sm leading-relaxed text-txt-light [&_strong]:text-txt">
        {children}
      </div>
    </details>
  );
}
