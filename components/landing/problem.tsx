"use client"

import { Camera, Sparkles, Clock } from "lucide-react"

const problems = [
  {
    icon: Camera,
    title: "Thousands of photos, no real memories",
    description: "Your phone is full of photos, but which ones do you actually remember taking?",
  },
  {
    icon: Sparkles,
    title: "Social media is all staged moments",
    description: "Social media is a highlight reel, not real life. Where's the authenticity?",
  },
  {
    icon: Clock,
    title: "Who has time to journal every day?",
    description: "Journaling is great, but keeping up with it consistently? Nearly impossible.",
  },
]

export function Problem() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why glimm?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Traditional ways of capturing memories just don't work anymore.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={`glass-card p-8 hover:scale-[1.02] transition-transform animate-fade-up animation-delay-${(index + 1) * 100}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                <problem.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
