import { Clock, EyeOff, Layers, MessagesSquare, Store } from "lucide-react";
import { contactWaLink } from "@/lib/site-config";

const PROBLEMS = [
  {
    icon: MessagesSquare,
    title: "الزبناء كيبقاو يسولو على الصور والأثمنة",
    copy: "كل شوية واحد كيسولك: عندك شي صورة؟ شحال الثمن؟ — ونتا كتعاود نفس الجواب عشرات المرات فالنهار.",
  },
  {
    icon: Layers,
    title: "المنتجات متفرقة بين المنشورات والستوري والواتساب",
    copy: "العطر اللي عرضتيه شهرين هادي غبر بين المنشورات، والزبون ما بقاش قادر يلقاه حتى إلا بغاه.",
  },
  {
    icon: EyeOff,
    title: "صعيب على الزبون يشوف المجموعة كاملة",
    copy: "حتى إلا عندك عشرات العطور، الزبون كيشوف غير اللي طلع فالصورة الأخيرة ولا فالستوري.",
  },
  {
    icon: Clock,
    title: "كتضيع الوقت فالإجابة على نفس الأسئلة",
    copy: "الحجم، الثمن، واش متوفر… نفس الأسئلة كل نهار، ووقت البيع الحقيقي كيتقلص.",
  },
  {
    icon: Store,
    title: "المشروع ديالك ما عندوش واجهة إلكترونية احترافية",
    copy: "الزبون الجديد كيحكم عليك من الشكل. بلا رابط منظم، المحل كيبان أقل من اللي هو عليه.",
  },
];

export default function Problems() {
  return (
    <section id="problems" className="scroll-mt-20 border-t border-border/60 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps text-accent">المشاكل</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">واش هاد المشاكل كتعرفها؟</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
            إلا كنت كتبيع العطور فالإنستغرام ولا فالواتساب، أكيد هاد الحوايج كتعرفها مزيان.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="border-t border-border pt-5">
              <Icon className="size-4 text-accent" strokeWidth={1.5} />
              <h3 className="mt-3 text-lg leading-snug">{title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-5 rounded-sm border border-accent/30 bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[13.5px] leading-relaxed">
            كل هاد المشاكل عندها حل واحد: <span className="text-accent">متجر إلكتروني ديالك</span>{" "}
            كيجمع كلشي فبلاصة وحدة.
          </p>
          <a
            href={contactWaLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-gold shrink-0 px-6 py-3"
          >
            بغيت المتجر ديالي
          </a>
        </div>
      </div>
    </section>
  );
}