import {
  Images,
  Languages,
  LayoutGrid,
  Link2,
  MessageCircle,
  Palette,
  QrCode,
  Smartphone,
  Store,
  Tags,
} from "lucide-react";

const FEATURES = [
  {
    icon: Store,
    title: "لوغو واسم المحل ديالك",
    copy: "الزبون كيعرف مع من كيتعامل من أول ثانية — والثقة كتبدا من هنا.",
  },
  {
    icon: Palette,
    title: "تصميم احترافي خاص بالهوية ديالك",
    copy: "المحل كيبان أكبر وأقدم مما هو، بلا ما تصرف على وكالة تصميم.",
  },
  {
    icon: LayoutGrid,
    title: "عرض جميع العطور بطريقة منظمة",
    copy: "ما بقاش شي عطر مخبي بين المنشورات: كل المجموعة كاملة قدام الزبون.",
  },
  {
    icon: Tags,
    title: "تصنيفات مختلفة للمنتجات",
    copy: "الزبون كيوصل للرجالي ولا النسائي بضغطة، بلا ما يسولك فين شي حاجة.",
  },
  {
    icon: Images,
    title: "صور احترافية للمنتجات",
    copy: "الصورة هي اللي كتبيع العطر قبل ما يشمّو — وكل عطر عندو الصورة ديالو.",
  },
  {
    icon: Languages,
    title: "واجهة بالعربية والفرنسية",
    copy: "كل زبون كيقرا بلغتو، وما كيضيعش وسط الكلمات اللي ما كيفهمهاش.",
  },
  {
    icon: Link2,
    title: "رابط خاص بالمتجر",
    copy: "كتشاركو فالستوري، فالبيو ديال الإنستغرام، ولا فالفاتورة — وكتوصل لأي زبون.",
  },
  {
    icon: QrCode,
    title: "QR Code خاص بيك",
    copy: "الزبون كيسكانو فالمحل وكيوصل للكتالوج دغيا، بلا ما تكتب ليه حتى شي رابط.",
  },
  {
    icon: MessageCircle,
    title: "زر الطلب المباشر عبر واتساب",
    copy: "الرسالة كتتكتب بوحدها فيها اسم العطر — الزبون كيطلب ونتا كتأكد غير الطلبية.",
  },
  {
    icon: Smartphone,
    title: "متوافق مع الهواتف",
    copy: "أغلب الزبناء كيتفرجو من التليفون — الستور مصمم ليه من الأول، وكيخدم فالحاسوب تاني.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-t border-border/60 bg-secondary/40 py-20 md:py-28"
    >
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps text-accent">المميزات والفوائد</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">
            شنو غادي يبدّل المتجر فطريقة بيعك؟
          </h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
            كل خاصية هنا عندها سبب — ماشي غير كلام تقني. هادي هي القيمة اللي كتاخدها منين كتحط
            العطور ديالك فمتجر احترافي.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, copy }, i) => (
            <div
              key={title}
              className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-accent/40"
            >
              <div className="flex items-center justify-between">
                <Icon className="size-5 text-accent" strokeWidth={1.4} />
                <span className="font-heading text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-xl leading-snug">{title}</h3>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}