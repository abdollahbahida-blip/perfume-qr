import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "الفوائد",
    title: "شنو كيبدّل المتجر الرقمي فمحل العطور؟",
    sub: "ماشي غير تقنية — هو طريقة باش محلك يبان احترافي، والزبون يلقى اللي كيقلب عليه بسرعة.",
    items: [
      { title: "عرض احترافي", copy: "عطورك كتبان بصور وتنسيق كيليق بمحلك، ماشي غير فالباكية." },
      { title: "تصفح أسهل", copy: "الزبون كيلقى العطر اللي كيقلب عليه بالبحث والفلترة، بلا ما يسول." },
      { title: "كتالوج محدّث", copy: "الأثمنة والتوفر كيتبدلو فالحين — الزبون كيشوف دايما الحقيقة." },
      { title: "اكتشاف أكثر", copy: "الزبون كيشوف عطور من أصناف ما كانش غادي يلاحظهم فالمحل." },
      { title: "طلب أسهل", copy: "بلا كتابة وبلا أسئلة: زر واتساب والرسالة كتتكتب بوحدها." },
      { title: "هوية رقمية", copy: "رابط و QR code خاصين بمحلك — صورة عصرية قدام الزبناء." },
    ],
  },
  fr: {
    label: "Bénéfices",
    title: "Qu'est-ce qu'une boutique digitale change pour votre parfumerie ?",
    sub: "Pas seulement de la technique : une façon de présenter votre maison avec professionnalisme et de faire trouver le bon parfum, vite.",
    items: [
      { title: "Présentation soignée", copy: "Vos parfums s'affichent avec des visuels et une mise en page à la hauteur de votre maison." },
      { title: "Navigation simple", copy: "Le client trouve le parfum recherché grâce à la recherche et aux filtres, sans rien demander." },
      { title: "Catalogue à jour", copy: "Prix et disponibilité changent instantanément — le client voit toujours la réalité." },
      { title: "Découverte élargie", copy: "Le client voit des parfums de catégories qu'il n'aurait pas remarquées en boutique." },
      { title: "Commande facilitée", copy: "Aucune saisie : un bouton WhatsApp et le message s'écrit seul." },
      { title: "Identité digitale", copy: "Un lien et un QR code à votre nom — une image moderne devant vos clients." },
    ],
  },
};

export default function Benefits() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="border-t border-border/60 bg-secondary/40 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps text-accent">{t.label}</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <div key={item.title} className="border-t border-border pt-5">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg leading-snug">{item.title}</h3>
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{item.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}