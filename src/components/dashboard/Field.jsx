export default function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      {children}
      {hint ? <span className="mt-1.5 block text-[11.5px] text-muted-foreground">{hint}</span> : null}
    </label>
  );
}