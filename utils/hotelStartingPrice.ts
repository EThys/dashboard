import { formatCurrency } from '@/utils/currency'

export interface HotelRoomPriceSource {
    price?: number | string | null
    prix?: number | string | null
    amount?: number | string | null
    /** Parfois le montant est seulement là (ex. « 40 · par nuit ») alors que `price` vaut 0. */
    priceHeure?: string | number | null
    deviseId?: number | null
    updatedAt?: string | null
    available?: boolean | null
    hotelId?: number | null
    id?: number | null
}

export interface HotelStartingPrice {
    amount: number
    currencyCode: 'USD' | 'CDF'
    /** Montant déjà formaté avec la devise, ex. « 25$ ». */
    formatted: string
    /** « À partir de 25$ » */
    label: string
}

/** Extrait un montant numérique d’une chaîne type « 40 · par nuit », « 40$/h », « 35/24 ». */
function parseLooseAmount(raw: unknown): number {
    if (raw == null || raw === '') return NaN
    if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN
    const text = String(raw).trim()
    if (!text) return NaN
    const direct = Number(text.replace(/\s/g, '').replace(',', '.'))
    if (Number.isFinite(direct) && direct > 0) return direct
    const match = text.match(/(\d+(?:[.,]\d+)?)/)
    if (!match) return NaN
    const parsed = Number(match[1]!.replace(',', '.'))
    return Number.isFinite(parsed) ? parsed : NaN
}

export function resolveHotelRoomPrice(room: HotelRoomPriceSource): number {
    const primary = parseLooseAmount(room.price ?? room.prix ?? room.amount)
    if (Number.isFinite(primary) && primary > 0) return primary
    const fromHeure = parseLooseAmount(room.priceHeure)
    if (Number.isFinite(fromHeure) && fromHeure > 0) return fromHeure
    return Number.isFinite(primary) ? primary : 0
}

function roomAmount(room: HotelRoomPriceSource): number {
    const amount = resolveHotelRoomPrice(room)
    return amount > 0 ? amount : NaN
}

/** Aplatit les lignes API (`chambre` imbriquée, data/chambres, etc.). */
export function flattenHotelRoomRows(payload: unknown): HotelRoomPriceSource[] {
    if (!payload) return []
    const root = payload as Record<string, unknown>
    const list = Array.isArray(payload)
        ? payload
        : Array.isArray(root.data)
          ? root.data
          : Array.isArray(root.chambres)
            ? root.chambres
            : Array.isArray(root.chambre)
              ? root.chambre
              : Array.isArray(root.items)
                ? root.items
                : []

    const out: HotelRoomPriceSource[] = []
    for (const row of list) {
        if (!row || typeof row !== 'object') continue
        const rec = row as Record<string, unknown>
        const nested =
            rec.chambre && typeof rec.chambre === 'object'
                ? (rec.chambre as Record<string, unknown>)
                : null
        const merged = { ...rec, ...(nested || {}) } as HotelRoomPriceSource & Record<string, unknown>
        const hotelId = Number(
            merged.hotelId ?? merged.hotel_id ?? rec.hotelId ?? nested?.hotelId ?? nested?.hotel_id,
        )
        const id = Number(merged.id)
        out.push({
            id: Number.isFinite(id) ? id : undefined,
            hotelId: Number.isFinite(hotelId) ? hotelId : undefined,
            price: merged.price ?? merged.prix ?? merged.amount,
            prix: merged.prix as number | string | null | undefined,
            amount: merged.amount as number | string | null | undefined,
            priceHeure:
                typeof merged.priceHeure === 'string' || typeof merged.priceHeure === 'number'
                    ? merged.priceHeure
                    : undefined,
            deviseId:
                typeof merged.deviseId === 'number'
                    ? merged.deviseId
                    : Number(merged.deviseId ?? merged.devise_id) || undefined,
            updatedAt: typeof merged.updatedAt === 'string' ? merged.updatedAt : undefined,
            available: typeof merged.available === 'boolean' ? merged.available : undefined,
        })
    }
    return out
}

/** Chambres embarquées dans `structure[]` d’un hôtel. */
export function roomsFromHotelStructure(structure: unknown): HotelRoomPriceSource[] {
    if (!Array.isArray(structure)) return []
    return flattenHotelRoomRows(
        structure.map((row) => {
            if (!row || typeof row !== 'object') return row
            const r = row as Record<string, unknown>
            return r.chambre ? r : { chambre: r }
        }),
    )
}

/**
 * Prix le plus bas des chambres.
 * Priorité aux chambres disponibles ; si aucune, on prend quand même le plus bas tarif renseigné.
 */
export function lowestHotelRoomOffer(rooms: HotelRoomPriceSource[]): HotelStartingPrice | null {
    const priced = rooms.filter((room) => {
        const amount = roomAmount(room)
        return Number.isFinite(amount) && amount > 0
    })
    if (!priced.length) return null

    const available = priced.filter((room) => room.available !== false)
    const pool = available.length ? available : priced

    pool.sort((a, b) => {
        const byPrice = roomAmount(a) - roomAmount(b)
        if (byPrice !== 0) return byPrice
        return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
    })
    const room = pool[0]!
    const amount = roomAmount(room)
    const currencyCode = room.deviseId === 1 ? 'CDF' : 'USD'
    const formatted = formatCurrency(amount, currencyCode)
    return {
        amount,
        currencyCode,
        formatted,
        label: `À partir de ${formatted}`,
    }
}

/** Fusionne structure + catalogue public, sans perdre les tarifs. */
export function collectHotelRoomsForOffer(
    structure: unknown,
    catalog: HotelRoomPriceSource[],
    hotelId: number,
): HotelRoomPriceSource[] {
    const embedded = roomsFromHotelStructure(structure)
    const listed = catalog.filter((room) => Number(room.hotelId) === Number(hotelId))
    if (!embedded.length) return listed
    if (!listed.length) return embedded
    const byId = new Map<string, HotelRoomPriceSource>()
    for (const room of [...embedded, ...listed]) {
        const key = room.id != null ? `id:${room.id}` : `p:${roomAmount(room)}:${room.deviseId}`
        const prev = byId.get(key)
        if (!prev || (roomAmount(room) > 0 && !(roomAmount(prev) > 0))) {
            byId.set(key, room)
        }
    }
    return [...byId.values()]
}
