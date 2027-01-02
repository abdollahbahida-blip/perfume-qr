import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const LABEL = { ar: "تواصل معانا فالواتساب", fr: "Contacter sur WhatsApp" };

export default function WhatsAppFab() {
  const { lang } = useLang();

  return (
    <a
      href={contactWaLink(lang)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-[12.5px] font-medium text-[#0b2e17] shadow-xl transition-transform hover:scale-[1.03]"
    >
      <MessageCircle className="size-4" strokeWidth={1.9} />
      <span className="sm:hidden">واتساب</span>
      <span className="hidden sm:inline">{LABEL[lang]}</span>
    </a>
  );
}