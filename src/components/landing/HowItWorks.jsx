const STEPS = [
  {
    n: "01",
    title: "Create your boutique",
    copy: "Pick your name, your link, your logo and your WhatsApp number. It takes a minute and it is yours alone.",
  },
  {
    n: "02",
    title: "Fill your shelves",
    copy: "Add each scent with its house, notes, sizes and price. Your catalogue updates the moment you save.",
  },
  {
    n: "03",
    title: "Print the QR",
    copy: "Download your code, place it on the counter or on each tester, and let clients browse and order.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-t border-border/70 py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-caps">How it works</p>
            <h2 className="mt-4 max-w-xl text-4xl leading-[1.1] md:text-5xl">
              From the bottle on your shelf to a message on your phone.
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
            No marketplace, no commission, no shared listings. Each boutique is completely
            independent.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.n} className="bg-card p-8 md:p-10">
              <p className="font-heading text-3xl text-accent">{step.n}</p>
              <h3 className="mt-6 text-2xl leading-tight">{step.title}</h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                {step.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}