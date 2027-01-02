import { Check, MessageCircle } from "lucide-react";
import { contactWaLink } from "@/lib/site-config";

const INCLUDED = [
  "متجر خاص باسمك ولوغو ديالك",
  "عرض المنتجات والتصنيفات",
  "صور وأثمنة وأوصاف العطور",
  "رابط خاص بمتجرك",
  "QR Code جاهز للطباعة",
  "الطلب مباشرة عبر واتساب",
  "واجهة بالعربية والفرنسية",
  "لوحة تحكم خاصة بيك",
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative scroll-mt-20 overflow-hidden border-t border-border/60 bg-secondary/40 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(197,160,89,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="shell relative mx-auto max-w-3xl">
        <div className="text-center">
          <p className="label-caps text-accent">العرض والثمن</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-[2.5rem]">
            متجرك الإلكتروني الخاص بيك بـ900 درهم فقط
          </h2>
          <div className="lux-rule mx-auto mt-5 w-24" />
          <p className="mx-auto mt-5 max-w-xl text-[13.5px] leading-[1.9] text-muted-foreground">
            أداء مرة وحدة. ما كاين حتى اشتراك شهري، وما كاين حتى عمولة على البيوع ديالك.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl rounded-sm border border-accent/40 bg-card p-8 shadow-[0_40px_90px_-60px_rgba(24,16,10,0.55)]">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-6">
            <div>
              <h3 className="text-2xl">باكاج محل العطور</h3>
              <p className="mt-1 text-[12px] text-muted-foreground">إعداد وتسليم مرة واحدة</p>
            </div>
            <div className="text-end">
              <p className="font-heading text-4xl leading-none text-foreground">
                900 <span className="text-lg text-accent">درهم</span>
              </p>
              <p className="mt-1.5 text-[11px] text-muted-foreground">بلا اشتراك شهري</p>
            </div>
          </div>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {INCLUDED.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[12.5px]">
                <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2} />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <a
            href={contactWaLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-gold mt-8 flex w-full items-center justify-center gap-2 py-3.5 text-[13.5px]"
          >
            <MessageCircle className="size-4" strokeWidth={1.9} />
            بغيت نطلق المتجر ديالي
          </a>

          <p className="mt-4 text-center text-[11.5px] leading-relaxed text-muted-foreground">
            عطر واحد كتبعو فالمحل كيغطي الثمن — والستور كيبقى ديالك. الثمن مرة وحدة، بلا مفاجآت.
          </p>
        </div>
      </div>
    </section>
  );
}