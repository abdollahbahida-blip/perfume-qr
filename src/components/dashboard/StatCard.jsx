export default function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-sm border border-border bg-card px-5 py-4">
      <p className="label-caps">{label}</p>
      <p className="mt-2 font-heading text-4xl leading-none">{value}</p>
      {hint ? <p className="mt-1.5 text-[11.5px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}