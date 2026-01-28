"use client"

import { Bell, Zap, LayoutList, CalendarDays, Lock, WifiOff } from "lucide-react"

const features = [
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Random alerts within your chosen time window, 1-5 per day.",
  },
  {
    icon: Zap,
    title: "Quick Capture",
    description: "Tap notification, snap photo, done. 3 seconds flat.",
  },
  {
    icon: LayoutList,
    title: "Timeline View",
    description: "Browse memories chronologically, exactly as they happened.",
  },
  {
    icon: CalendarDays,
    title: "Calendar View",
    description: "See which days you captured moments at a glance.",
  },
  {
    icon: Lock,
    title: "100% Private",
    description: "Your personal archive. Only you can see it, forever.",
  },
  {
    icon: WifiOff,
    title: "Offline Support",
    description: "Capture anywhere, sync when you're back online.",
  },
]

export function Features() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to capture and preserve your real life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`glass-card p-6 hover:scale-[1.02] transition-transform animate-fade-up animation-delay-${((index % 3) + 1) * 100}`}
            >
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
