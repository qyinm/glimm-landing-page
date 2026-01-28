"use client"

import { useState, useTransition } from "react"
import { submitEmail } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle, Loader2 } from "lucide-react"

export function FinalCTA() {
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
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card p-8 sm:p-12 text-center animate-fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Don't let your moments slip away
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            glimm is launching soon. Sign up for early access and be the first to start capturing your real life.
          </p>

          {message?.type === "success" ? (
            <div className="inline-flex items-center gap-3 bg-secondary rounded-xl px-6 py-4">
              <CheckCircle className="w-6 h-6 text-foreground" />
              <span className="text-foreground font-medium">{message.text}</span>
            </div>
          ) : (
            <form action={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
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
                  "Notify Me"
                )}
              </Button>
            </form>
          )}
          {message?.type === "error" && (
            <p className="text-destructive text-sm mt-2">{message.text}</p>
          )}
        </div>
      </div>
    </section>
  )
}
