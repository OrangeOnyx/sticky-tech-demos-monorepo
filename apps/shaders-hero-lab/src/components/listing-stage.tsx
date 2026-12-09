import type { Settings } from "@/lib/effects"
import { Button } from "@/components/ui/button"
import { ShaderFrame } from "@/components/shader-frame"

const tenants = ["Northline Provisions", "Halcyon Ledger", "Vellum & Co.", "Marrow Coffee"]

export function ListingStage({
  settings,
  gpuReady,
  unavailable,
  onUnavailable,
}: {
  settings: Settings
  gpuReady: boolean
  unavailable: boolean
  onUnavailable: () => void
}) {
  return (
    <div className="grid gap-4">
      {unavailable ? (
        <p
          data-testid="webgpu-fallback"
          className="rounded-lg border border-border bg-accent px-3 py-2 text-sm text-accent-foreground"
        >
          WebGPU is not available in this browser, so both previews use a static gradient. The
          component code is unchanged.
        </p>
      ) : null}

      <ShaderFrame
        settings={settings}
        gpuReady={gpuReady}
        onUnavailable={onUnavailable}
        testId="hero-stage"
        className="relative min-h-[28rem] overflow-hidden rounded-2xl ring-1 ring-foreground/10"
      >
        <div className="relative z-10 flex min-h-[28rem] flex-col justify-between bg-gradient-to-r from-[#07140f]/80 via-[#07140f]/45 to-transparent p-6 text-white sm:p-8">
          <div className="flex items-center justify-between gap-3 text-xs tracking-wide text-white/80">
            <span>Cypress Command · Sample listing</span>
            <span>{gpuReady ? "Live WebGPU" : unavailable ? "Static fallback" : "Checking WebGPU"}</span>
          </div>
          <div className="max-w-xl">
            <p className="text-sm text-[#e7c27a]">Port Meridian · Mixed use</p>
            <h2 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">Cedar Wharf Commons</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
              418 Lumen Street. 86,400 square feet on the wharf, with 12,800 square feet of office
              and a 4,200 square foot retail bay still open. Tenants and rents on this page are invented.
            </p>
            <dl className="mt-5 grid max-w-md grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-white/60">Suite 400</dt>
                <dd className="font-medium">$42.00 / SF NNN</dd>
              </div>
              <div>
                <dt className="text-white/60">Retail bay 12</dt>
                <dd className="font-medium">$58.00 / SF NNN</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {tenants.map((tenant) => (
                <span key={tenant} className="rounded-full bg-white/15 px-2.5 py-1 text-xs">
                  {tenant}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button type="button" className="bg-[#e7c27a] text-[#10281c] hover:bg-[#e7c27a]/90">
                Request a tour
              </Button>
              <Button type="button" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                Hold the suite
              </Button>
            </div>
          </div>
        </div>
      </ShaderFrame>

      <ShaderFrame
        settings={settings}
        gpuReady={gpuReady}
        onUnavailable={onUnavailable}
        testId="pricing-card"
        className="relative min-h-72 overflow-hidden rounded-2xl ring-1 ring-foreground/10"
      >
        <div className="relative z-10 flex min-h-72 flex-col justify-end p-5">
          <div className="max-w-sm rounded-xl bg-[#07140f]/75 p-4 text-white backdrop-blur-sm">
            <p className="text-xs tracking-wide text-[#e7c27a]">Cypress Command Desk</p>
            <p className="mt-1 text-3xl font-medium">$890<span className="text-base font-normal text-white/70"> / month</span></p>
            <p className="mt-2 text-sm text-white/80">
              One leasing desk. Hero backgrounds, listing drafts, and copy-ready React. Sample price, not an offer.
            </p>
            <ul className="mt-3 grid gap-1 text-sm text-white/85">
              <li>Listing pages for one market</li>
              <li>The same background on the hero and this card</li>
              <li>A component you can paste</li>
            </ul>
            <Button type="button" className="mt-4 bg-[#e7c27a] text-[#10281c] hover:bg-[#e7c27a]/90">
              Start a sample draft
            </Button>
          </div>
        </div>
      </ShaderFrame>
    </div>
  )
}
