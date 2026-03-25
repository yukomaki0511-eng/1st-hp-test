import { ShieldCheck, Heart, Sparkles } from "lucide-react"

const features = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "徹底した衛生管理",
    description:
      "お客様の安全を第一に考え、使用する器具の消毒や店内の換気を徹底しています。安心して施術を受けていただける環境を整えてお待ちしております。",
  },
  {
    icon: Heart,
    number: "02",
    title: "自まつ毛の健康を第一に",
    description:
      "「付けた時だけ」の美しさではなく、1ヶ月後、1年後も健やかな自まつ毛であるために。お客様のまつ毛の状態を見極め、最適な商材と負担の少ない施術をご提案します。",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "癒しのプライベート空間",
    description:
      "グレーとベージュを基調とした落ち着いた空間で、心からリラックスしていただける時間を。完全予約制のマンツーマン施術で、お悩みもしっかり伺います。",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            Our Commitment
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
            私たちのこだわり
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            丁寧な施術と、安心して通える環境を大切にしています。
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Number badge */}
              <span className="absolute top-6 right-6 font-serif text-5xl font-bold text-primary/10">
                {feature.number}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/15 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-3">
                {feature.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed text-sm">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
