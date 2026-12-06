import { Link2, MessageCircle, QrCode, Palette, Package, LayoutDashboard } from "lucide-react";

const FEATURES = [
  {
    icon: Link2,
    title: "الرابط ديالك وحدك",
    copy: "رابط نقي على السميّة ديالك — /s/سميّة-البوتيك — ماشي إعلان مشترك مع شي حد آخر.",
  },
  {
    icon: Package,
    title: "كاتالوج كيبقى محدّث",
    copy: "الماركة، النوتات، الأحجام، الأثمنة و الستوك، كتعدلهم فثواني من الداشبورد.",
  },
  {
    icon: MessageCircle,
    title: "الطلبات على واتساب",
    copy: "الكليان كيدق مرة وحدة و كيوصل للشات ديالك و العطر و الحجم مكتوبين.",
  },
  {
    icon: QrCode,
    title: "كود QR لكل كونتوار",
    copy: "حمّل الكود كصورة ولا طبعو على كارت للرف و للعطرات.",
  },
  {
    icon: Palette,
    title: "الهوية ديالك، ماشي ديالنا",
    copy: "اللوگو ديالك، الألوان ديالك، الكلام ديالك. البوتيك كيبان بوتيك ديالك.",
  },
  {
    icon: LayoutDashboard,
    title: "خصوصية بالتصميم",
    copy: "الداشبورد ديالك وحدك. الكليان كيشوفو غير الكاتالوج اللي كتنشر.",
  },
];

export default function Features() {
  return (
    <section className="border-t border-border/70 bg-secondary/30 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps">شنو كتاخد</p>
          <h2 className="mt-4 text-4xl leading-[1.25] md:text-5xl">
            كلشي اللي محتاجو بيت عطور، و لا شي حاجة زايدة.
          </h2>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="border-t border-border pt-6">
              <Icon className="size-5 text-accent" strokeWidth={1.4} />
              <h3 className="mt-5 text-xl leading-snug">{title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}