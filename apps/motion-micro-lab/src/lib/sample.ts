export type TenantStatus = "Active" | "Renewal" | "Notice" | "Touring"
export type TenantUse = "Retail" | "Office" | "Studio"
export type KanbanColumnId = "inquiry" | "tour" | "lease"

export type Tenant = {
  id: string
  name: string
  suite: string
  use: TenantUse
  rent: number
  sqft: number
  status: TenantStatus
  leaseEnd: string
  note: string
}

export type KanbanCard = {
  id: string
  prospect: string
  suite: string
  column: KanbanColumnId
}

export type ToastKind = "lease" | "maintenance" | "showing"

export type LabToast = {
  id: string
  kind: ToastKind
  title: string
  body: string
}

export const PROPERTY = {
  name: "Hearth & Pine Commons",
  address: "214 Marlow Street, Port Meridian",
  desk: "Cypress Command leasing desk",
}

export const TENANTS: Tenant[] = [
  {
    id: "marrow",
    name: "Marrow Coffee",
    suite: "110",
    use: "Retail",
    rent: 4820,
    sqft: 1420,
    status: "Active",
    leaseEnd: "Mar 2028",
    note: "Corner espresso bar with a morning queue onto the courtyard.",
  },
  {
    id: "vellum",
    name: "Vellum & Co.",
    suite: "204",
    use: "Office",
    rent: 6140,
    sqft: 2100,
    status: "Renewal",
    leaseEnd: "Jun 2027",
    note: "Paper studio renewing for a second term. Window opens Friday.",
  },
  {
    id: "northline",
    name: "Northline Provisions",
    suite: "118",
    use: "Retail",
    rent: 5360,
    sqft: 1680,
    status: "Active",
    leaseEnd: "Nov 2027",
    note: "Neighborhood grocer. HVAC filter swap is on this week's list.",
  },
  {
    id: "halcyon",
    name: "Halcyon Ledger",
    suite: "310",
    use: "Office",
    rent: 7480,
    sqft: 2460,
    status: "Notice",
    leaseEnd: "Feb 2027",
    note: "Accounting suite on notice. Tour slots open after the 12th.",
  },
  {
    id: "cedar",
    name: "Cedar Thread Studio",
    suite: "122",
    use: "Studio",
    rent: 3950,
    sqft: 980,
    status: "Active",
    leaseEnd: "Sep 2028",
    note: "Textile workshop with a shared dye sink on the mezzanine.",
  },
  {
    id: "fieldnote",
    name: "Fieldnote Atelier",
    suite: "216",
    use: "Studio",
    rent: 4210,
    sqft: 1100,
    status: "Touring",
    leaseEnd: "—",
    note: "Prospect finishing a second walkthrough this afternoon.",
  },
]

export const INITIAL_KANBAN: KanbanCard[] = [
  { id: "k1", prospect: "Lumen Bindery", suite: "310", column: "inquiry" },
  { id: "k2", prospect: "Pollen & Rye", suite: "108", column: "inquiry" },
  { id: "k3", prospect: "Fieldnote Atelier", suite: "216", column: "tour" },
  { id: "k4", prospect: "Harbor Wick", suite: "214", column: "tour" },
  { id: "k5", prospect: "Sable Cartography", suite: "302", column: "lease" },
]

export const KANBAN_COLUMNS: { id: KanbanColumnId; label: string }[] = [
  { id: "inquiry", label: "Inquiry" },
  { id: "tour", label: "Tour booked" },
  { id: "lease", label: "Lease out" },
]

export const TOAST_TEMPLATES: Omit<LabToast, "id">[] = [
  {
    kind: "lease",
    title: "Renewal window",
    body: "Vellum & Co. can renew Suite 204 starting Friday.",
  },
  {
    kind: "maintenance",
    title: "HVAC filter",
    body: "Northline Provisions, Suite 118, is due this week.",
  },
  {
    kind: "showing",
    title: "Walkthrough",
    body: "Fieldnote Atelier is booked for Suite 216 at 2:30.",
  },
]

export const METRICS = [
  { id: "occ", label: "Occupancy", value: "92%", hint: "Five of six suites leased" },
  { id: "rent", label: "In-place rent", value: "$31,960", hint: "Monthly, invented roll" },
  { id: "tours", label: "Tours this week", value: "7", hint: "Two still unconfirmed" },
  { id: "orders", label: "Open work orders", value: "3", hint: "One HVAC, two keys" },
]

export const SAMPLE_STRINGS = [
  PROPERTY.name,
  PROPERTY.address,
  ...TENANTS.map((tenant) => tenant.name),
  ...INITIAL_KANBAN.map((card) => card.prospect),
]
