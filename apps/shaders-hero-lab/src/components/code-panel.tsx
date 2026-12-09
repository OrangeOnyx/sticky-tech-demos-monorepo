import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { buildSnippet, type Settings } from "@/lib/effects"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function CodePanel({ settings }: { settings: Settings }) {
  const code = buildSnippet(settings)
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
    window.setTimeout(() => setStatus("idle"), 2000)
  }

  return (
    <Card className="min-w-0" data-testid="code-panel">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="grid gap-1">
            <CardTitle>Copy code</CardTitle>
            <CardDescription>
              React for the current settings. Install <span className="font-mono">shaders</span> in the project that pastes it.
            </CardDescription>
          </div>
          <Button type="button" data-testid="copy-code" onClick={() => void copy()}>
            {status === "copied" ? <Check /> : <Copy />}
            {status === "copied" ? "Copied" : "Copy code"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid gap-2">
        <pre
          data-testid="code-block"
          className="max-h-80 overflow-auto rounded-lg bg-[#10281c] p-3 font-mono text-[11px] leading-relaxed text-[#f3ead7]"
        >
          <code>{code}</code>
        </pre>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {status === "copied"
            ? "Copied to the clipboard."
            : status === "failed"
              ? "The clipboard was blocked. Select the code and copy it manually."
              : "The same component is behind the hero and inside the pricing card."}
        </p>
      </CardContent>
    </Card>
  )
}
