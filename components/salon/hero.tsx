import { ArrowRight, Phone } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center py-16 md:py-24">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
              Private Eyelash Salon
            </p>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight tracking-tight text-balance">
              自まつ毛を、
              <br />
              もっと愛せる毎日に。
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl font-medium text-foreground/80">
              大人のための、ダメージレスな優しいまつ毛エクステ。
            </p>
            
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              草加駅西口から徒歩3分のプライベート空間で、
              <br className="hidden sm:block" />
              理想の目元を叶えます。
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#reserve"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:opacity-90 transition-all hover:scale-[1.02] shadow-lg shadow-primary/20"
              >
                LINEで予約・相談する
                <ArrowRight className="w-4 h-4" />
              </a>
              
              <a
                href="tel:0000000000"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card border border-border text-foreground font-medium rounded-full hover:bg-muted transition-colors"
              >
                <Phone className="w-4 h-4" />
                00-0000-0000
              </a>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              営業時間：00:00〜00:00　/　定休日：[定休日を記入]
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-accent/40 via-secondary to-muted overflow-hidden shadow-2xl shadow-primary/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <span className="font-serif text-4xl text-primary">M</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    実際の画像に差し替えてください
                  </p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/30 rounded-full blur-3xl" />
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
