import { get } from "node:https"

/** Alleen het eigen aanbod: de API filtert op de exacte aanbiedernaam. */
const PROVIDER = "Bakker Rentmeesters & Makelaars B.V."
const API_URL = `https://landeigenaar.nl/api/properties/?${new URLSearchParams({ provider: PROVIDER })}`

export type AanbodStatus = "te-koop" | "verkocht" | "verkocht-onder-voorbehoud"

export interface AanbodFact {
  label: string
  value: string
}

export interface LandeigenaarPerceel {
  id: number
  title: string
  location: string
  province: string
  /** Kenmerken voor op de kaart, als raster met label en waarde. */
  facts: AanbodFact[]
  status: AanbodStatus
  image: string | null
  /** Detailpagina op landeigenaar.nl (openen in nieuw tabblad) */
  externalUrl: string
}

interface ApiProperty {
  id: number
  provider_name: string
  title: string
  location: string | null
  price: number | null
  price_desc: string | null
  area: string | null
  status: string
  image_url: string | null
  image_urls: string[] | null
  province: string | null
  is_active: boolean
  bestemming_naam: string | null
  plaats: string | null
  kadaster_title: string | null
  kadaster_percelen: { kadaster_title: string | null }[] | null
  updated_at: string | null
  is_hidden?: boolean
}

interface ApiResponse {
  count: number
  next: string | null
  previous: string | null
  results: ApiProperty[]
}

const PROVINCE_NAMES: Record<string, string> = {
  DR: "Drenthe",
  FL: "Flevoland",
  FR: "Friesland",
  GE: "Gelderland",
  GR: "Groningen",
  LB: "Limburg",
  NB: "Noord-Brabant",
  NH: "Noord-Holland",
  OV: "Overijssel",
  UT: "Utrecht",
  ZE: "Zeeland",
  ZH: "Zuid-Holland",
}

const STATUS_MAP: Record<string, AanbodStatus> = {
  te_koop: "te-koop",
  verkocht: "verkocht",
  verkocht_onder_voorbehoud: "verkocht-onder-voorbehoud",
}

const STATUS_ORDER: Record<AanbodStatus, number> = {
  "te-koop": 0,
  "verkocht-onder-voorbehoud": 1,
  verkocht: 2,
}

/** Kadastrale notatie: hectare.are.centiare, bijv. 1,981 ha → 1.98.10 ha. */
function formatArea(area: string | null): string | null {
  if (!area) return null
  const ha = Number.parseFloat(area)
  if (!Number.isFinite(ha) || ha <= 0) return null
  const totalCentiare = Math.round(ha * 10000)
  const hectares = Math.floor(totalCentiare / 10000)
  const ares = Math.floor((totalCentiare % 10000) / 100)
  const centiare = totalCentiare % 100
  const pad = (value: number) => value.toString().padStart(2, "0")
  return `${hectares}.${pad(ares)}.${pad(centiare)} ha`
}

function formatPrice(price: number | null, priceDesc: string | null): string | null {
  if (price && price > 0) {
    return `€ ${price.toLocaleString("nl-NL")}`
  }
  const desc = priceDesc?.trim()
  return desc ? desc.charAt(0).toUpperCase() + desc.slice(1) : null
}

const MAX_KADASTER = 2

/** Kadastrale aanduiding(en), bijv. "Ermelo C 1055"; bij veel percelen ingekort. */
function formatKadaster(item: ApiProperty): string | null {
  const titles = (item.kadaster_percelen ?? [])
    .map((perceel) => perceel.kadaster_title?.trim())
    .filter((title): title is string => Boolean(title))
  const unique = [...new Set(titles)]
  if (unique.length === 0) return item.kadaster_title?.trim() || null
  if (unique.length <= MAX_KADASTER) return unique.join(", ")
  return `${unique.slice(0, MAX_KADASTER).join(", ")} + ${unique.length - MAX_KADASTER} meer`
}

function toFacts(item: ApiProperty, provinceName: string): AanbodFact[] {
  const facts: [string, string | null | undefined][] = [
    ["Provincie", provinceName],
    ["Plaats", item.plaats?.trim() || item.location?.trim()],
    ["Oppervlakte", formatArea(item.area)],
    ["Prijs", formatPrice(item.price, item.price_desc)],
    ["Bestemming", item.bestemming_naam?.trim()],
    ["Kadaster", formatKadaster(item)],
  ]
  return facts
    .filter((fact): fact is [string, string] => Boolean(fact[1]))
    .map(([label, value]) => ({ label, value }))
}

function mapProperty(item: ApiProperty): LandeigenaarPerceel {
  const provinceName = item.province ? PROVINCE_NAMES[item.province] ?? "" : ""

  return {
    id: item.id,
    title: item.title,
    location: item.location ?? "",
    province: provinceName,
    facts: toFacts(item, provinceName),
    status: STATUS_MAP[item.status] ?? "te-koop",
    image: item.image_urls?.[0] ?? item.image_url ?? null,
    externalUrl: `https://landeigenaar.nl/perceel/${item.id}`,
  }
}

/** Node-https, niet de gecachte Next-fetch: die maakt /aanbod dynamisch en breekt de statische export. */
function fetchJson(url: string): Promise<ApiResponse> {
  return new Promise((resolve, reject) => {
    const req = get(url, (res) => {
      const status = res.statusCode ?? 0
      if (status >= 300 && status < 400 && res.headers.location) {
        res.resume()
        const nextUrl = new URL(res.headers.location, url).href
        resolve(fetchJson(nextUrl))
        return
      }
      if (status < 200 || status >= 300) {
        res.resume()
        reject(new Error(`LandEigenaar API gaf status ${status} voor ${url}. Build afgebroken.`))
        return
      }
      const chunks: Buffer[] = []
      res.on("data", (chunk: Buffer) => chunks.push(chunk))
      res.on("end", () => {
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")) as ApiResponse)
        } catch (error) {
          reject(error)
        }
      })
    })
    req.on("error", reject)
  })
}

/**
 * Haalt het aanbod van Bakker Rentmeesters op via LandEigenaar (alle pagina's).
 * Draait tijdens de build (statische export); bij een API-fout faalt de
 * build zodat de laatst gedeployde versie online blijft.
 */
export async function getLandeigenaarAanbod(): Promise<LandeigenaarPerceel[]> {
  const items: ApiProperty[] = []
  let url: string | null = API_URL

  while (url) {
    const data = await fetchJson(url)
    items.push(...data.results)
    url = data.next
  }

  return items
    .filter((item) => item.is_active !== false && !item.is_hidden)
    .sort((a, b) => {
      const statusDelta =
        STATUS_ORDER[STATUS_MAP[a.status] ?? "te-koop"] -
        STATUS_ORDER[STATUS_MAP[b.status] ?? "te-koop"]
      if (statusDelta !== 0) return statusDelta
      return (b.updated_at ?? "").localeCompare(a.updated_at ?? "")
    })
    .map(mapProperty)
}
