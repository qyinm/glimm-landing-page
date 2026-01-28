export function FinalCTA() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card p-8 sm:p-12 text-center animate-fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Don&apos;t let your moments slip away
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            glimm is launching soon. Start capturing your real life.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className="text-sm text-muted-foreground">Coming soon to</span>
            <div className="flex gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium">iOS</span>
              <span className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium">Android</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
