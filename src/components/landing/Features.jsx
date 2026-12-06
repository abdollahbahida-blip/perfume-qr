import { Link2, MessageCircle, QrCode, Palette, Package, LayoutDashboard } from "lucide-react";

const FEATURES = [
  {
    icon: Link2,
    title: "Your own address",
    copy: "A clean link on your own slug — perfume-qr.com/s/your-house — never a shared listing.",
  },
  {
    icon: Package,
    title: "A catalogue that stays current",
    copy: "House, notes, sizes, prices and stock, edited in seconds from your dashboard.",
  },
  {
    icon: MessageCircle,
    title: "Orders on WhatsApp",
    copy: "Clients tap once and arrive in your chat with the exact scent and size already written.",
  },
  {
    icon: QrCode,
    title: "A QR for every counter",
    copy: "Download the code as an image or print it on a card for the shelf and the tester strip.",
  },
  {
    icon: Palette,
    title: "Your identity, not ours",
    copy: "Your logo, your colours, your words. The boutique looks like your boutique.",
  },
  {
    icon: LayoutDashboard,
    title: "Private by design",
    copy: "The dashboard is yours alone. Clients only ever see the catalogue you publish.",
  },
];

export default function Features() {
  return (
    <section className="border-t border-border/70 bg-secondary/30 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps">What you get</p>
          <h2 className="mt-4 text-4xl leading-[1.1] md:text-5xl">
            Everything a perfume house needs, and nothing it does not.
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