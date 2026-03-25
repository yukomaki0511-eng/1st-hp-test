"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqItems = [
  {
    question: "まつエクは初めてですが、相談に乗ってもらえますか？",
    answer:
      "はい、もちろんです。事前のカウンセリングでお悩みやご希望を丁寧にお伺いし、最適なデザインをご提案いたします。",
  },
  {
    question: "施術時間はどのくらいですか？",
    answer:
      "メニューによりますが、目安として60分〜90分ほどお時間をいただいております。",
  },
  {
    question: "どのくらいの頻度で通えばいいですか？",
    answer:
      "自まつ毛の生え変わりサイクルに合わせて、3〜4週間に1度のメンテナンスをおすすめしております。",
  },
  {
    question: "キャンセルや変更はできますか？",
    answer:
      "はい、可能です。前日までにLINEまたはお電話にてご連絡ください。当日キャンセルの場合はキャンセル料が発生する場合がございます。",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            FAQ
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
            よくある質問
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            不安を減らして、安心してご来店いただけるように。
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-foreground pr-4">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>

              <div
                className={cn(
                  "grid transition-all duration-200",
                  openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
