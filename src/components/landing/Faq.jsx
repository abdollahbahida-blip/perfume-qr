import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { contactWaLink } from "@/lib/site-config";

const FAQ = [
  {
    q: "واش غادي نخلص كل شهر؟",
    a: "لا. الأداء مرة وحدة: 900 درهم، وخلاص. ما كاين حتى اشتراك شهري، وما كاين حتى عمولة على البيوع ديالك.",
  },
  {
    q: "واش المتجر غادي يكون باسم المحل ديالي؟",
    a: "أيوا. المتجر كيتسمى باسم المحل ديالك، وكتكون فيه اللوغو والهوية والألوان ديالك — ماشي متجر عام.",
  },
  {
    q: "واش نقدر نزيد منتجات جديدة؟",
    a: "أيوا، من لوحة التحكم الخاصة بيك: كتزيد عطر جديد بالصورة والاسم والثمن، وكيبان دغيا فالستور.",
  },
  {
    q: "واش نقدر نبدل الصور والأثمنة؟",
    a: "أيوا. الصور، الأثمنة، الأوصاف والتوفر كتعدلهم فاش بغيت، من التليفون ديالك، بلا ما تحتاج شي حد.",
  },
  {
    q: "واش الزبناء يقدرو يطلبو مباشرة عبر واتساب؟",
    a: "أيوا. فكل عطر كاين زر واتساب، والزبون ملي كيضغط عليه كتتفتح ليك محادثة برسالة فيها اسم العطر — نتا غير كتأكد الطلبية.",
  },
  {
    q: "واش المتجر كيخدم فالتليفون؟",
    a: "أيوا، الستور مصمم أصلا للتيليفون، حيت هو اللي كيستعملوه الزبناء. وكيخدم مزيان حتى فالحاسوب.",
  },
  {
    q: "كيفاش غادي نستعمل QR Code؟",
    a: "كتطبعو وكتحطو فالمحل، فالباكية، فالفاتورة ولا فالستوري. الزبون كيسكانو بكاميرا التليفون وكيوصل مباشرة للكتالوج ديالك.",
  },
  {
    q: "شحال كتاخذ عملية تجهيز المتجر؟",
    a: "كنبداو من بعد ما كتعطينا المعلومات: الاسم، اللوغو، وصور العطور. المدة كتتحدد معاك حسب عدد العطور والصور اللي عندك — وكنخبروك بالوقت بالضبط قبل ما نبداو.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border/60 bg-secondary/40 py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="label-caps text-accent">الأسئلة الشائعة</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">عندك شي سؤال قبل ما تبدا؟</h2>
          <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            جاوبناك على الأسئلة اللي كيتسولو عليها أغلب أصحاب المحلات. إلا بقا شي حاجة، صيفط لينا رسالة.
          </p>
          <a
            href={contactWaLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-gold mt-7 inline-flex items-center gap-2 px-6 py-3"
          >
            <MessageCircle className="size-4" strokeWidth={1.9} />
            سولنا على واتساب
          </a>
        </div>

        <Accordion type="single" collapsible className="border-t border-border">
          {FAQ.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger className="text-start text-[14px] font-normal hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-[12.5px] leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}