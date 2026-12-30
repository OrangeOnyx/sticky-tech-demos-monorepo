import { useState } from "react"
import { motion } from "motion/react"
import {
  INITIAL_KANBAN,
  KANBAN_COLUMNS,
  type KanbanCard,
  type KanbanColumnId,
} from "@/lib/sample"
import { springTransition, type SpringSettings } from "@/lib/spring"

export function LeasingKanban({ spring }: { spring: SpringSettings }) {
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_KANBAN)
  const [activeColumn, setActiveColumn] = useState<KanbanColumnId | null>(null)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const transition = springTransition(spring)

  function moveCard(id: string, column: KanbanColumnId) {
    setCards((current) =>
      current.map((card) => (card.id === id ? { ...card, column } : card)),
    )
  }

  return (
    <section className="grid gap-3" data-testid="leasing-kanban">
      <div>
        <h2 className="text-base font-medium">Gesture-drag kanban</h2>
        <p className="text-sm text-muted-foreground">
          Drag a prospect into another column. The card lifts, then springs into place.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {KANBAN_COLUMNS.map((column) => (
          <div
            key={column.id}
            data-column={column.id}
            data-testid={`kanban-column-${column.id}`}
            className={`min-h-56 rounded-xl p-3 ring-1 ring-foreground/10 ${
              activeColumn === column.id ? "bg-accent/70" : "bg-muted/70"
            }`}
          >
            <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {column.label}
            </p>
            <div className="grid gap-2">
              {cards
                .filter((card) => card.column === column.id)
                .map((card) => (
                  <motion.article
                    key={card.id}
                    layout
                    drag
                    dragSnapToOrigin
                    dragElastic={0.18}
                    data-testid={`kanban-card-${card.id}`}
                    data-kanban-card={card.id}
                    style={{ zIndex: draggingId === card.id ? 20 : 1 }}
                    className="cursor-grab touch-none rounded-lg bg-card p-3 shadow-sm ring-1 ring-foreground/10 active:cursor-grabbing"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    whileDrag={{ scale: 1.04, zIndex: 20 }}
                    transition={transition}
                    onDragStart={() => setDraggingId(card.id)}
                    onDrag={(event, info) => {
                      const point = clientPoint(event, info.point)
                      setActiveColumn(columnFromPoint(point.x, point.y, card.id))
                    }}
                    onDragEnd={(event, info) => {
                      const point = clientPoint(event, info.point)
                      const hit = columnFromPoint(point.x, point.y, card.id)
                      setDraggingId(null)
                      setActiveColumn(null)
                      if (hit && hit !== card.column) moveCard(card.id, hit)
                    }}
                  >
                    <p className="text-sm font-medium">{card.prospect}</p>
                    <p className="text-xs text-muted-foreground">Suite {card.suite}</p>
                  </motion.article>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function clientPoint(
  event: MouseEvent | TouchEvent | PointerEvent,
  pagePoint: { x: number; y: number },
) {
  if ("clientX" in event) return { x: event.clientX, y: event.clientY }
  const touch = event.changedTouches[0] ?? event.touches[0]
  if (touch) return { x: touch.clientX, y: touch.clientY }
  return { x: pagePoint.x - window.scrollX, y: pagePoint.y - window.scrollY }
}

function columnFromPoint(
  x: number,
  y: number,
  ignoreCardId?: string | null,
): KanbanColumnId | null {
  const stack = document.elementsFromPoint(x, y)
  for (const node of stack) {
    if (!(node instanceof HTMLElement)) continue
    if (ignoreCardId && node.closest(`[data-kanban-card="${ignoreCardId}"]`)) {
      continue
    }
    const column = node.closest("[data-column]")
    const id = column?.getAttribute("data-column")
    if (id === "inquiry" || id === "tour" || id === "lease") return id
  }
  return null
}
