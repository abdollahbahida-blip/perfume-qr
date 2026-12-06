import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="shell flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full border border-foreground/15 bg-primary text-primary-foreground">
              <Sparkles className="size-3.5" strokeWidth={1.4} />
            </span>
            <span className="font-heading text-xl leading-none">Perfume QR</span>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
            بوتيكات عطور مستقلة، كل واحد عندو الرابط ديالو، الكاتالوج ديالو و الكود QR ديالو. بلا
            وسطاء.
          </p>
        </div>

        <div className="flex gap-14 text-[13px]">
          <div className="space-y-3">
            <p className="label-caps">المنصة</p>
            <Link to="/shops" className="block text-muted-foreground hover:text-foreground">
              البوتيكات
            </Link>
            <Link to="/register" className="block text-muted-foreground hover:text-foreground">
              دير بوتيك
            </Link>
            <Link to="/login" className="block text-muted-foreground hover:text-foreground">
              دخول
            </Link>
          </div>
          <div className="space-y-3">
            <p className="label-caps">لأصحاب البوتيكات</p>
            <Link to="/login" className="block text-muted-foreground hover:text-foreground">
              دخول
            </Link>
            <Link to="/register" className="block text-muted-foreground hover:text-foreground">
              إنشاء حساب
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="shell flex flex-col gap-2 py-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© Perfume QR. كل عطر، بمسحة وحدة.</p>
          <p>مصنوع للعطّارين المستقلين.</p>
        </div>
      </div>
    </footer>
  );
}