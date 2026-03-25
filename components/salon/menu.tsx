const menuItems = [
  {
    title: "フラットラッシュ（100本〜）",
    price: "¥0,000〜",
    description:
      "軽量で自まつ毛への負担が少なく、持ちの良さが特徴です。ナチュラルながらもしっかりとした存在感を出したい方におすすめです。",
    popular: true,
  },
  {
    title: "次世代まつ毛パーマ",
    price: "¥0,000〜",
    description:
      "自まつ毛の長さを最大限に活かし、根元から立ち上げます。ビューラーいらずで、朝のメイク時間を短縮したい方に。",
    popular: false,
  },
  {
    title: "アイブロウスタイリング",
    price: "¥0,000〜",
    description:
      "お顔の印象を決める眉。骨格や筋肉に合わせて、あなたに似合う理想の眉ラインをデザインします。",
    popular: false,
  },
]

export function Menu() {
  return (
    <section id="menu" className="py-20 md:py-28 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            Menu
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
            メニュー
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            料金や詳細は、貴店の情報に合わせて調整してください。
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {menuItems.map((item) => (
            <article
              key={item.title}
              className="relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              {item.popular && (
                <span className="absolute -top-3 left-6 px-4 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  人気
                </span>
              )}

              <h3 className="text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>

              <p className="text-2xl font-serif font-bold text-primary mb-4">
                {item.price}
              </p>

              <p className="text-muted-foreground leading-relaxed text-sm">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="text-center mt-10 text-sm text-muted-foreground">
          ※ 価格は全て税込みです。詳細はお問い合わせください。
        </p>
      </div>
    </section>
  )
}
