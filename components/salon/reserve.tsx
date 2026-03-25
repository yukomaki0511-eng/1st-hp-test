import { MessageCircle, Phone, ArrowRight } from "lucide-react"

export function Reserve() {
  return (
    <section id="reserve" className="py-20 md:py-28 bg-secondary/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            Reservation
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
            ご予約・お問い合わせ
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            LINEとお電話のどちらでもご予約いただけます。
          </p>
        </div>

        {/* Reservation Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* LINE Card */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="w-14 h-14 rounded-xl bg-[#06C755]/10 flex items-center justify-center mb-6">
              <MessageCircle className="w-7 h-7 text-[#06C755]" />
            </div>

            <h3 className="text-xl font-semibold text-foreground mb-2">
              LINEで予約
            </h3>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              24時間受付可能。お気軽にご相談ください。
            </p>

            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary text-primary-foreground font-medium rounded-xl hover:opacity-90 transition-all"
            >
              LINEで予約・相談する
              <ArrowRight className="w-4 h-4" />
            </a>

            <p className="mt-4 text-xs text-muted-foreground">
              ※ LINEのリンク（URL）に差し替えてください。
            </p>
          </div>

          {/* Phone Card */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Phone className="w-7 h-7 text-primary" />
            </div>

            <h3 className="text-xl font-semibold text-foreground mb-2">
              お電話で予約
            </h3>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              お急ぎの方はお電話が確実です。
            </p>

            <a
              href="tel:0000000000"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-card border border-border text-foreground font-medium rounded-xl hover:bg-muted transition-colors"
            >
              <Phone className="w-4 h-4" />
              00-0000-0000
            </a>

            <div className="mt-6 pt-6 border-t border-dashed border-border">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">営業時間</dt>
                  <dd className="font-medium text-foreground">00:00〜00:00</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">定休日</dt>
                  <dd className="font-medium text-foreground">[定休日を記入]</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
