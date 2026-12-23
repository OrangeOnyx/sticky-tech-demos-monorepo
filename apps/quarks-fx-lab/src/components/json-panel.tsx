import { useState } from "react"
import { exportConfig, parseConfig, type LabConfig } from "@/lib/presets"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

type JsonPanelProps = {
  config: LabConfig
  onImport: (config: LabConfig) => void
}

export function JsonPanel({ config, onImport }: JsonPanelProps) {
  const json = exportConfig(config)
  const [draft, setDraft] = useState(json)
  const [status, setStatus] = useState("Current preset configuration.")
  const [open, setOpen] = useState(false)

  const showExport = () => {
    setDraft(json)
    setOpen(true)
    setStatus("Current preset configuration.")
  }

  const copy = async () => {
    await navigator.clipboard.writeText(json)
    setDraft(json)
    setOpen(true)
    setStatus("Copied JSON to the clipboard.")
  }

  const download = () => {
    const blob = new Blob([json], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "cypress-fx-preset.json"
    link.click()
    URL.revokeObjectURL(url)
    setDraft(json)
    setOpen(true)
    setStatus("Downloaded cypress-fx-preset.json.")
  }

  const load = () => {
    try {
      const next = parseConfig(draft)
      onImport(next)
      setStatus("Imported the JSON preset.")
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Import failed.")
    }
  }

  return (
    <Card className="overflow-visible">
      <CardHeader>
        <CardTitle>Preset JSON</CardTitle>
        <CardDescription>Export the live sliders, or paste a saved lab preset.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="flex flex-wrap gap-2">
          <Button type="button" data-testid="export-json" onClick={showExport}>
            Export JSON
          </Button>
          <Button type="button" variant="outline" data-testid="copy-json" onClick={() => void copy()}>
            Copy
          </Button>
          <Button type="button" variant="outline" data-testid="download-json" onClick={download}>
            Download
          </Button>
        </div>
        {open ? (
          <div className="grid gap-2">
            <Textarea
              data-testid="json-draft"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              spellCheck={false}
            />
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground" data-testid="json-status">
                {status}
              </p>
              <Button type="button" size="sm" variant="secondary" data-testid="import-json" onClick={load}>
                Import JSON
              </Button>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
