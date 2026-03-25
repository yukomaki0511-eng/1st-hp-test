import { MapPin, Train, ExternalLink } from "lucide-react"

export function Access() {
  return (
    <section id="access" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            Access
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
            アクセス
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            初めての方もお気軽にご相談ください。
          </p>
        </div>

        {/* Access Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Info Card */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <dl className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground mb-1">住所</dt>
                  <dd className="font-medium text-foreground">
                    [住所を記入]
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Train className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground mb-1">
                    アクセス
                  </dt>
                  <dd className="font-medium text-foreground">
                    東武伊勢崎線「草加駅」西口より徒歩3分
                  </dd>
                </div>
              </div>
            </dl>

            <a
              href="#"
              className="mt-8 inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-card border border-border text-foreground font-medium rounded-xl hover:bg-muted transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Google Mapで見る
            </a>

            <p className="mt-4 text-xs text-muted-foreground">
              ※ Google Mapの共有URLに差し替えてください。
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-muted to-secondary rounded-2xl border border-border min-h-[300px] flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <p className="text-muted-foreground text-sm">
                Google Map埋め込み（iframe）
                <br />
                またはサムネ画像をここに配置
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
