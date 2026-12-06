const STEPS = [
  {
    n: "01",
    title: "دير البوتيك ديالك",
    copy: "ختار السمية، الرابط، اللوگو و رقم الواتساب. كياخد دقيقة و كيبقى ديالك وحدك.",
  },
  {
    n: "02",
    title: "عمّر الرفوف",
    copy: "زيد كل عطر مع الماركة، النوتات، الحجم و الثمن. الكاتالوج كيتبدل غير كتسجّل.",
  },
  {
    n: "03",
    title: "طبع الكود",
    copy: "حمّل الكود، حطو على الكونتوار ولا على كل عطرة، و خلي الكليان يقلبو و يطلبو.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-t border-border/70 py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-caps">كيفاش كيخدم</p>
            <h2 className="mt-4 max-w-xl text-4xl leading-[1.25] md:text-5xl">
              من العطرة اللي فالرف حتى للرسالة اللي فالتليفون ديالك.
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
            بلا ماركيت، بلا كوميسيون، بلا إعلانات مشتركة. كل بوتيك مستقل تماماً.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.n} className="bg-card p-8 md:p-10">
              <p className="font-heading text-3xl text-accent">{step.n}</p>
              <h3 className="mt-6 text-2xl leading-snug">{step.title}</h3>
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