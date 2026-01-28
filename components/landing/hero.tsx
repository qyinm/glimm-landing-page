"use client"

import { useState, useTransition } from "react"
import { submitEmail } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle, Loader2 } from "lucide-react"

export function Hero() {
  const [isPending, startTransition] = useTransition()
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await submitEmail(formData)
      if (result.error) {
        setMessage({ type: "error", text: result.error })
      } else {
        setMessage({ type: "success", text: "You're on the list! We'll be in touch soon." })
      }
    })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
      
      {/* Subtle background shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="text-center lg:text-left space-y-6 animate-fade-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Capture life as it happens
            </h1>
            <p className="text-2xl sm:text-3xl text-muted-foreground font-medium">
              Not as you remember it.
            </p>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              glimm sends random notifications throughout your day, prompting you to capture this exact moment. Build the most authentic archive of your real life.
            </p>

            {/* Email signup */}
            <div className="pt-4">
              {message?.type === "success" ? (
                <div className="glass-card p-6 inline-flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-foreground" />
                  <span className="text-foreground font-medium">{message.text}</span>
                </div>
              ) : (
                <form action={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                  <Input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    className="h-12 px-4 rounded-xl bg-background border-border text-foreground placeholder:text-muted-foreground"
                  />
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="h-12 px-8 rounded-xl bg-foreground text-background hover:bg-foreground/90 transition-all hover:scale-[1.02] font-medium"
                  >
                    {isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Get Early Access"
                    )}
                  </Button>
                </form>
              )}
              {message?.type === "error" && (
                <p className="text-destructive text-sm mt-2">{message.text}</p>
              )}
            </div>

            {/* Coming soon badges */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-2">
              <span className="text-sm text-muted-foreground">Coming soon to</span>
              <div className="flex gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium">iOS</span>
                <span className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium">Android</span>
              </div>
            </div>
          </div>

          {/* Right side - Phone mockup */}
          <div className="flex justify-center lg:justify-end animate-fade-up animation-delay-200">
            <div className="phone-mockup w-[280px] sm:w-[320px] animate-float">
              <div className="phone-screen aspect-[9/19.5] flex flex-col">
                {/* Status bar */}
                <div className="flex justify-between items-center px-6 py-2 text-xs">
                  <span className="font-medium text-foreground">9:41</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-2 bg-foreground rounded-sm" />
                  </div>
                </div>
                
                {/* App content */}
                <div className="flex-1 px-4 py-6 space-y-4">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Today</p>
                    <p className="text-lg font-semibold text-foreground mt-1">Tuesday, Jan 28</p>
                  </div>
                  
                  {/* Notification card */}
                  <div className="glass-card p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
                        <span className="text-background text-xs font-bold">g</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">glimm</p>
                        <p className="text-xs text-muted-foreground">now</p>
                      </div>
                    </div>
                    <p className="text-sm text-foreground">What are you doing right now? Capture this moment!</p>
                  </div>
                  
                  {/* Timeline preview */}
                  <div className="space-y-3 pt-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Recent moments</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="aspect-square rounded-xl bg-secondary" />
                      <div className="aspect-square rounded-xl bg-secondary" />
                      <div className="aspect-square rounded-xl bg-secondary" />
                      <div className="aspect-square rounded-xl bg-secondary" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
