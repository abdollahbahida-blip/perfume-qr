import { BadgeCheck, Camera, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    items: [
      { icon: BadgeCheck, title: "عطور مختارة", note: "واحد بواحد" },
      { icon: Camera, title: "صور حقيقية", note: "ديال العطر" },
      { icon: MessageCircle, title: "طلب على واتساب", note: "فدقيقة" },
    ],
  },
  fr: {
    items: [
      { icon: BadgeCheck, title: "Sélection", note: "un par un" },
      { icon: Camera, title: "Vraies photos", note: "du flacon" },
      { icon: MessageCircle, title: "Commande WhatsApp", note: "en 1 minute" },
    ],
  },
};

export default function TrustStrip() {
  const { lang } = useLang();
  const items = COPY[lang].items;

  return (
    <div className="border-b border-border/70 bg-card/55">
      <div className="shell grid grid-cols-3 divide-x divide-border/70 py-4 rtl:divide-x-reverse">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex flex-col items-center gap-1.5 px-2 text-center">
              <Icon className="size-4 text-accent" strokeWidth={1.6} />
              <span className="text-[11.5px] font-medium text-foreground">{item.title}</span>
              <span className="text-[10.5px] text-muted-foreground">{item.note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}