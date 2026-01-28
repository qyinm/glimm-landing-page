"use client"

export function AppPreview() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-secondary/30 to-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">See glimm in action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A beautiful, minimal interface designed for quick capture and easy browsing.
          </p>
        </div>

        <div className="flex justify-center items-end gap-4 sm:gap-8">
          {/* Left phone - Timeline */}
          <div className="phone-mockup w-[200px] sm:w-[260px] -rotate-6 animate-fade-up animation-delay-100">
            <div className="phone-screen aspect-[9/19.5] flex flex-col">
              <div className="flex justify-between items-center px-4 py-2 text-xs">
                <span className="font-medium text-foreground">9:41</span>
                <div className="w-4 h-2 bg-foreground rounded-sm" />
              </div>
              <div className="flex-1 px-3 py-4 space-y-3">
                <div className="text-center mb-4">
                  <p className="text-sm font-semibold text-foreground">Timeline</p>
                </div>
                <div className="space-y-2">
                  <div className="aspect-square rounded-xl bg-secondary" />
                  <div className="flex gap-1">
                    <div className="h-1 w-1 rounded-full bg-foreground" />
                    <p className="text-[10px] text-muted-foreground">Morning coffee at home</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="aspect-square rounded-xl bg-secondary" />
                  <div className="flex gap-1">
                    <div className="h-1 w-1 rounded-full bg-foreground" />
                    <p className="text-[10px] text-muted-foreground">Working from the park</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center phone - Capture */}
          <div className="phone-mockup w-[240px] sm:w-[300px] z-10 animate-fade-up animation-delay-200">
            <div className="phone-screen aspect-[9/19.5] flex flex-col">
              <div className="flex justify-between items-center px-4 py-2 text-xs">
                <span className="font-medium text-foreground">9:41</span>
                <div className="w-4 h-2 bg-foreground rounded-sm" />
              </div>
              <div className="flex-1 flex flex-col items-center justify-center px-4 py-6">
                <div className="w-full aspect-[4/3] rounded-2xl bg-secondary mb-6" />
                <p className="text-sm text-muted-foreground mb-4 text-center">What are you doing right now?</p>
                <div className="w-16 h-16 rounded-full border-4 border-foreground flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Right phone - Calendar */}
          <div className="phone-mockup w-[200px] sm:w-[260px] rotate-6 animate-fade-up animation-delay-300">
            <div className="phone-screen aspect-[9/19.5] flex flex-col">
              <div className="flex justify-between items-center px-4 py-2 text-xs">
                <span className="font-medium text-foreground">9:41</span>
                <div className="w-4 h-2 bg-foreground rounded-sm" />
              </div>
              <div className="flex-1 px-3 py-4">
                <div className="text-center mb-4">
                  <p className="text-sm font-semibold text-foreground">January 2026</p>
                </div>
                <div className="grid grid-cols-7 gap-1 text-[8px] text-center mb-2">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                    <span key={i} className="text-muted-foreground">{day}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 31 }, (_, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-md flex items-center justify-center text-[8px] ${
                        [2, 5, 8, 12, 15, 19, 22, 25, 28].includes(i + 1)
                          ? "bg-foreground text-background"
                          : "text-foreground"
                      }`}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
