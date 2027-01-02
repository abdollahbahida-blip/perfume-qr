import { Check, X } from "lucide-react";

const BEFORE = [
  "صور متفرقة بين المنشورات والستوري",
  "محادثات كثيرة ونفس الأسئلة كل مرة",
  "صعوبة عرض جميع المنتجات",
  "ما كاينش كاتالوغ منظم",
];

const AFTER = [
  "متجر إلكتروني احترافي باسمك",
  "جميع العطور منظمة بالتصنيفات",
  "صور وأثمنة المنتجات واضحة",
  "رابط خاص بمتجرك",
  "QR Code قابل للمسح",
  "الطلب والتواصل عبر واتساب",
];

export default function BeforeAfter() {
  return (
    <section className="border-t border-border/60 py-20 md:py-28">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="label-caps text-accent">الفرق</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">قبل وبعد Perfume QR</h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          <div className="rounded-sm border border-border bg-secondary/40 p-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">قبل</p>
            <ul className="mt-4 space-y-3">
              {BEFORE.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px]">
                  <X className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" strokeWidth={2} />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-accent/40 bg-card p-6 shadow-[0_30px_70px_-55px_rgba(24,16,10,0.55)]">
            <p className="text-[11px] uppercase tracking-[0.16em] text-accent">بعد</p>
            <ul className="mt-4 space-y-3">
              {AFTER.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px]">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}