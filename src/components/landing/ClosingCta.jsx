import { MessageCircle } from "lucide-react";
import { contactWaLink } from "@/lib/site-config";

export default function ClosingCta() {
  return (
    <section
      id="start"
      className="scroll-mt-24 border-t border-border/60 bg-secondary/50 py-20 md:py-28"
    >
      <div className="shell">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-sm border border-accent/40 bg-card px-6 py-14 text-center shadow-[0_40px_90px_-60px_rgba(24,16,10,0.5)] md:px-16 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 90% at 50% -10%, rgba(197,160,89,0.18) 0%, transparent 68%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
          />

          <div className="relative">
            <p className="lux-eyebrow">بدا دابا</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-[26px] leading-[1.35] md:text-[36px]">
              خلي الزبون يكتاشف عالم العطور ديالك بطريقة احترافية
            </h2>
            <div className="lux-rule mx-auto mt-5 w-24" />
            <p className="mx-auto mt-5 max-w-lg text-[13.5px] leading-[1.95] text-muted-foreground">
              ما تخليش منتجاتك متفرقة بين الصور والمحادثات. جمعها فمتجر واحد، باسمك وبالهوية ديالك،
              وخلي الزبون يكتاشف المجموعة ديالك بسهولة.
            </p>

            <a
              href={contactWaLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-gold mt-8 inline-flex items-center gap-2.5 px-8 py-4 text-[13.5px]"
            >
              <MessageCircle className="size-4" strokeWidth={1.9} />
              تواصل معانا وبدا متجرك
            </a>

            <p className="mt-4 text-[11.5px] text-muted-foreground">
              ضغطة وحدة وغادي تتفتح ليك محادثة واتساب مباشرة.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}