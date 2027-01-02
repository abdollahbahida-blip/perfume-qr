import { LayoutGrid, MessageCircle, QrCode, Smartphone } from "lucide-react";

const PILLARS = [
  {
    icon: LayoutGrid,
    title: "كتالوج منظم بالتصنيفات",
    copy: "كل عطورك فبلاصة وحدة، مقسمة على رجالي ونسائي، بالصور والأثمنة. الزبون كيلقى اللي كيقلب عليه فثواني.",
  },
  {
    icon: QrCode,
    title: "رابط و QR Code خاص بمحلك",
    copy: "رابط باسم المحل ديالك، و QR Code كتطبعو وكتحطو فالباكية ولا الفاتورة — الزبون كيسكان وكيوصل.",
  },
  {
    icon: MessageCircle,
    title: "الطلب مباشرة عبر واتساب",
    copy: "الزبون كيضغط على الزر، والرسالة كتتكتب بوحدها فيها اسم العطر. نتا كتوصلك الطلبية جاهزة.",
  },
];

export default function Solution() {
  return (
    <section
      id="solution"
      className="scroll-mt-20 border-t border-border/60 bg-secondary/40 py-20 md:py-28"
    >
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="label-caps text-accent">الحل</p>
          <h2 className="mt-4 text-3xl leading-[1.25] md:text-[2.5rem]">
            حول طريقة عرض العطور ديالك
          </h2>
          <div className="lux-rule mx-auto mt-5 w-24" />
          <p className="mx-auto mt-5 max-w-xl text-[13.5px] leading-[1.95] text-muted-foreground">
            Perfume QR كيعطيك متجر إلكتروني خاص بمحلك: كتالوج منظم، صور وأثمنة، رابط و QR Code ديالك،
            والطلبات كتوصلك على واتساب.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, copy }) => (
            <div
              key={title}
              className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-accent/40"
            >
              <Icon className="size-5 text-accent" strokeWidth={1.4} />
              <h3 className="mt-4 text-xl leading-snug">{title}</h3>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 flex items-center justify-center gap-2 text-[12px] text-muted-foreground">
          <Smartphone className="size-3.5 text-accent" strokeWidth={1.6} />
          كلشي كيخدم من التليفون — للزبون ولك.
        </p>
      </div>
    </section>
  );
}