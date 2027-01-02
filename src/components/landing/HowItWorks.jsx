import { Link2, MessageCircle, QrCode, Sparkles } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: MessageCircle,
    title: "كتواصل معانا وكتعطينا المعلومات",
    copy: "الاسم، اللوغو، وصور العطور — كلشي على واتساب، بلا استمارات وبلا تعقيد.",
  },
  {
    n: "02",
    icon: Sparkles,
    title: "كنوجدو ليك متجر خاص بالهوية ديالك",
    copy: "كنرتبو العطور، التصنيفات والصور، وكنربطو رقم واتساب ديالك باش الطلبات توصلك مباشرة.",
  },
  {
    n: "03",
    icon: QrCode,
    title: "كتستلم الرابط و QR Code ديالك",
    copy: "كتشاركهم مع الزبناء فالمحل، فالستوري ولا فالفاتورة — ومن ديك الساعة الستور ديالك خدام.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-t border-border/60 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps text-accent">ثلاث خطوات</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">كيفاش كنخدمو؟</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
            نتا كتعطينا المعلومات، وحنا كنديرو الخدمة. ما كاين حتى شي حاجة تقنية عليك.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {STEPS.map(({ n, icon: Icon, title, copy }) => (
            <div key={n} className="bg-card p-7">
              <div className="flex items-center justify-between">
                <Icon className="size-5 text-accent" strokeWidth={1.4} />
                <p className="font-heading text-2xl text-accent">{n}</p>
              </div>
              <h3 className="mt-5 text-lg leading-snug">{title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-[12px] text-muted-foreground">
          <Link2 className="size-3.5 text-accent" strokeWidth={1.6} />
          الرابط و QR Code كيبقاو ديالك، وكتشاركهم مع من بغيت.
        </p>
      </div>
    </section>
  );
}