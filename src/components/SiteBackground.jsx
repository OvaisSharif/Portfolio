'use client'

export default function SiteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
      {/* Clean base — Awwwards-style neutral canvas */}
      <div className="absolute inset-0 bg-[#f8f9fb] dark:bg-[#0a0a0b]" />

      {/* Single soft ambient glow */}
      <div className="absolute -left-1/4 top-0 h-[55vh] w-[55vw] rounded-full bg-electric-400/[0.07] blur-[100px] animate-aurora dark:bg-electric-500/[0.05]" />
      <div className="absolute -right-1/4 bottom-0 h-[45vh] w-[45vw] rounded-full bg-violet-400/[0.05] blur-[100px] animate-aurora [animation-delay:4s] dark:bg-violet-500/[0.04]" />

      {/* Fine dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(100,116,139,0.35) 0.5px, transparent 0.5px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Film grain texture */}
      <div
        className="absolute inset-0 opacity-[0.022] mix-blend-multiply dark:opacity-[0.035] dark:mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.03)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.35)_100%)]" />
    </div>
  )
}
