import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "كيف يعمل",
    title: "من الرف إلى رسالة على هاتفك.",
    side: "بلا سوق وسيط، بلا عمولة، بلا إعلانات مشتركة. كل بوتيك مستقل تماماً.",
    steps: [
      {
        n: "01",
        title: "أنشئ بوتيكك",
        copy: "اختر الاسم، الرابط، الشعار ورقم واتساب. دقيقة واحدة ويكون ملكك وحدك.",
      },
      {
        n: "02",
        title: "املأ الرفوف",
        copy: "أضف كل عطر مع داره، نوتاته، أحجامه وسعره. الكتالوج يتحدّث لحظة الحفظ.",
      },
      {
        n: "03",
        title: "اطبع الرمز",
        copy: "حمّل رمزك، ضعه على الطاولة أو على كل قنينة، ودع العملاء يتصفّحون ويطلبون.",
      },
    ],
  },
  fr: {
    label: "Comment ça marche",
    title: "De l'étagère au message sur votre téléphone.",
    side: "Sans marketplace, sans commission, sans annonces partagées. Chaque boutique est totalement indépendante.",
    steps: [
      {
        n: "01",
        title: "Créez votre boutique",
        copy: "Choisissez votre nom, votre lien, votre logo et votre numéro WhatsApp. Une minute, et elle est à vous.",
      },
      {
        n: "02",
        title: "Remplissez vos étagères",
        copy: "Ajoutez chaque parfum avec sa maison, ses notes, ses formats et son prix. Le catalogue se met à jour dès l'enregistrement.",
      },
      {
        n: "03",
        title: "Imprimez le QR",
        copy: "Téléchargez votre code, placez-le sur le comptoir ou sur chaque flacon, et laissez vos clients parcourir et commander.",
      },
    ],
  },
};

export default function HowItWorks() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="border-t border-border/70 py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-caps">{t.label}</p>
            <h2 className="mt-4 max-w-xl text-4xl leading-[1.25] md:text-5xl">{t.title}</h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">{t.side}</p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {t.steps.map((step) => (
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