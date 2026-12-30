import { motion, useScroll, useTransform } from "motion/react"
import { PROPERTY } from "@/lib/sample"

export function ScrollHeader() {
  const { scrollY } = useScroll()
  const height = useTransform(scrollY, [0, 140], [112, 64])
  const titleSize = useTransform(scrollY, [0, 140], [28, 18])
  const subtitleOpacity = useTransform(scrollY, [0, 90], [1, 0])
  const padY = useTransform(scrollY, [0, 140], [22, 12])
  const shadow = useTransform(
    scrollY,
    [0, 80],
    ["0 0 0 rgba(16,40,28,0)", "0 10px 24px rgba(16,40,28,0.08)"],
  )

  return (
    <motion.header
      data-testid="scroll-header"
      className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur"
      style={{ height, boxShadow: shadow }}
    >
      <motion.div
        className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4"
        style={{ paddingTop: padY, paddingBottom: padY }}
      >
        <div className="flex items-center gap-3">
          <img src="/favicon.svg" alt="" className="size-8" />
          <div>
            <p className="text-sm font-medium whitespace-nowrap">Cypress Command</p>
            <motion.p
              className="text-xs text-muted-foreground whitespace-nowrap"
              style={{ opacity: subtitleOpacity }}
            >
              Motion interaction lab
            </motion.p>
          </div>
        </div>
        <div className="text-right">
          <motion.h1
            className="font-medium tracking-tight sm:whitespace-nowrap"
            style={{ fontSize: titleSize }}
          >
            {PROPERTY.name}
          </motion.h1>
          <motion.p
            className="text-xs text-muted-foreground"
            style={{ opacity: subtitleOpacity }}
          >
            {PROPERTY.address}
          </motion.p>
        </div>
      </motion.div>
    </motion.header>
  )
}
