import { ArrowLeft, MessageCircle, QrCode, Smartphone, Wallet } from "lucide-react";
import PhoneMockup from "@/components/landing/PhoneMockup";
import { contactWaLink } from "@/lib/site-config";

const OFFER = [
  { icon: Smartphone, label: "متجر إلكتروني خاص بيك" },
  { icon: QrCode, label: "QR Code خاص بمتجرك" },
  { icon: MessageCircle, label: "الطلب مباشرة عبر واتساب" },
  { icon: Wallet, label: "900 درهم مرة وحدة — بلا اشتراك شهري" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 80% 0%, rgba(197,160,89,0.22) 0%, transparent 62%), radial-gradient(50% 45% at 0% 100%, rgba(232,214,178,0.55) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />

      <div className="shell relative grid gap-16 py-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-card/70 px-3.5 py-1.5 text-[11px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            متجر إلكتروني لمحلات العطور فالمغرب · 900 درهم مرة وحدة
          </p>

          <h1 className="mt-7 max-w-xl text-[2.3rem] leading-[1.2] tracking-[-0.01em] md:text-[3.1rem]">
            عطورك تستاهل تكون معروضة فمتجر احترافي باسمك
          </h1>

          <p className="mt-6 max-w-lg text-[14px] leading-[1.9] text-muted-foreground">
            جمع جميع العطور ديالك فمتجر إلكتروني خاص بيك، باللوغو والهوية ديالك. خلي الزبناء يتفرجو
            فمنتجاتك، يكتاشفو المجموعة ديالك ويتواصلو معاك مباشرة عبر واتساب.
          </p>

          <ul className="mt-7 grid max-w-lg gap-2 sm:grid-cols-2">
            {OFFER.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-start gap-2 text-[12px] leading-snug text-foreground"
              >
                <Icon className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={1.7} />
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={contactWaLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-gold gap-2 px-7 py-3.5 text-[13.5px]"
            >
              <MessageCircle className="size-4" strokeWidth={1.9} />
              بغيت المتجر ديالي
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-foreground/20 bg-card/40 px-6 py-3.5 text-[13px] transition-colors hover:border-accent hover:text-accent"
            >
              شوف المتجر كيفاش كيخدم
              <ArrowLeft className="size-4" strokeWidth={1.8} />
            </a>
          </div>

          <p className="mt-4 text-[11.5px] text-muted-foreground">
            ضغطة وحدة وغادي تتفتح ليك محادثة واتساب — بلا استمارات وبلا انتظار.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 mx-auto h-[380px] w-[380px] max-w-full rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(197,160,89,0.35), transparent 70%)" }}
          />
          <div className="relative">
            <PhoneMockup />
          </div>
          <p className="mt-8 text-center text-[11px] text-muted-foreground">
            هاكدا كيشوف الزبون الستور ديالك فالتليفون · رابط و QR Code فريد
          </p>
        </div>
      </div>
    </section>
  );
}