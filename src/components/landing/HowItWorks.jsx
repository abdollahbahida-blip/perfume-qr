import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "كيفاش كتخدم",
    title: "أربع خطوات، ومحلك كيولي عندو متجر رقمي.",
    steps: [
      {
        n: "01",
        title: "كنوجدو المتجر ديالك",
        copy: "متجر رقمي خاص بمحلك، بالاسم واللوغو والألوان ديالك، بالعربية والفرنسية.",
      },
      {
        n: "02",
        title: "كنضيفو العطور",
        copy: "الصور، الأسماء، الماركات، الأثمنة والأوصاف — كتالوج كامل ومنظم بالأصناف.",
      },
      {
        n: "03",
        title: "كتوصلك الـ QR code",
        copy: "كود فريد خاص بمحلك، جاهز للطباعة والعرض فالمحل ولا فالفواتير.",
      },
      {
        n: "04",
        title: "الزبون كيسكان وكيطلب",
        copy: "كيتفرج فالعطور، كيختار، وكيصيفط الطلب على واتساب ديالك برسالة جاهزة.",
      },
    ],
  },
  fr: {
    label: "Comment ça marche",
    title: "Quatre étapes, et votre parfumerie a sa boutique.",
    steps: [
      {
        n: "01",
        title: "Nous créons votre boutique",
        copy: "Une boutique à votre nom, votre logo et vos couleurs, en arabe et en français.",
      },
      {
        n: "02",
        title: "Nous ajoutons les parfums",
        copy: "Photos, noms, marques, prix et descriptions — un catalogue complet, classé par catégories.",
      },
      {
        n: "03",
        title: "Vous recevez le QR code",
        copy: "Un code unique pour votre maison, prêt à imprimer pour le comptoir ou les factures.",
      },
      {
        n: "04",
        title: "Le client scanne et commande",
        copy: "Il parcourt les parfums, choisit, et envoie sa commande sur votre WhatsApp.",
      },
    ],
  },
};

export default function HowItWorks() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section id="how" className="scroll-mt-20 border-t border-border/60 bg-secondary/40 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps text-accent">{t.label}</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step) => (
            <div key={step.n} className="bg-card p-7">
              <p className="font-heading text-2xl text-accent">{step.n}</p>
              <h3 className="mt-4 text-lg leading-snug">{step.title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}