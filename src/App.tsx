import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const STORAGE_KEY = 'srk_traders_webapp_v1'
const STORE_PHONE = '918317665599'
const STORE_PHONE_DISPLAY = '+91 83176 65599'
const STORE_EMAIL = 'support@srkspices.in'

const paths: Record<string, string> = {
  home: 'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',
  shop: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  cart: 'M5 8h14l2 13H3z M8 9V6a4 4 0 0 1 8 0v3',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  search: 'M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  pin: 'M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  back: 'm15 6-6 6 6 6',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  filter: 'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4h4v4H8z M14 10h4v4h-4z M6 16h4v4H6z',
  mic: 'M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 10v1a7 7 0 0 0 14 0v-1 M12 18v4',
  leaf: 'M12 22V9 M12 17C4 17 2 12 2 7c6 0 10 3 10 10z M12 13c0-7 4-10 10-10 0 6-4 10-10 10z',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z m-3-11 2 2 4-4',
  truck: 'M1 5h14v13H1z M15 9h4l4 4v5h-8z M7 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0z M21 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  close: 'm6 6 12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm5 12 4 4L19 6',
  trash: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  phone: 'M5 3h4l2 5-3 2a13 13 0 0 0 6 6l2-3 5 2v4c0 5-8 2-13-3S0 3 5 3z',
  chat: 'M21 11a9 9 0 0 1-13 8l-5 2 1-5A9 9 0 1 1 21 11z M8 10h8m-8 4h5',
  share: 'M12 16V2m-4 4 4-4 4 4M6 10H4v11h16V10h-2',
  copy: 'M8 8h12v13H8z M16 5V3H3v13h2',
  bell: 'M5 17h14l-2-4V8a5 5 0 0 0-10 0v5z M10 21h4',
  settings: 'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2 M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  box: 'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2',
  trend: 'm3 18 7-7 4 4 7-8m-6 0h6v6',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z m-2 2 10 7 10-7',
}

function Icon({ name, size = 20, fill = false }: { name: string; size?: number; fill?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={paths[name] || paths.leaf} />
    </svg>
  )
}

function Botanical({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 200 240" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M14 238C93 188 130 105 166 13M80 184C38 161 33 122 29 95c32 14 51 32 51 89Zm27-35C110 110 88 85 70 57c0 45 10 72 37 92Zm20-38c45 0 62-26 71-52-37 10-59 24-71 52Zm-33 55c44 5 71-10 95-33-39-4-68 9-95 33Zm57-110c-12-23-8-42 2-54 9 23 10 36-2 54ZM55 211c38 10 71 3 99-20-45-7-75 5-99 20Z" />
      <path d="M80 184 37 111m70 38L76 72m51 39 59-42m-92 97 80-26m-119 71 84-15" />
    </svg>
  )
}

function Crest({ size = 49 }: { size?: number }) {
  return (
    <svg role="img" aria-label="SRK crest" width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-sm">
      <defs>
        <linearGradient id="crestGold">
          <stop stopColor="#ad7434" />
          <stop offset=".5" stopColor="#ffe4a0" />
          <stop offset="1" stopColor="#cc9a4f" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="#6b1220" stroke="url(#crestGold)" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="43" fill="none" stroke="#e0b66c" strokeWidth=".75" />
      <g stroke="#edc980" fill="none">
        <path d="M50 31c-10-5-12-11-13-15 7 1 11 5 13 15Zm0 0c0-9 4-14 11-18-1 10-5 15-11 18Zm0 0c8-6 12-6 17-5-6 5-10 6-17 5ZM17 61c7 14 17 22 33 25 16-3 26-11 33-25M23 72l-1-9m7 15-2-9m9 13-3-8m44-2 1-9m-7 15 2-9m-9 13 3-8" />
      </g>
      <text x="50" y="59" textAnchor="middle" fill="url(#crestGold)" fontFamily="Georgia" fontSize="33" letterSpacing="-2">
        SRK
      </text>
      <text x="50" y="70" textAnchor="middle" fill="#f6d995" fontFamily="Georgia" fontSize="6" letterSpacing="2">
        TRADERS
      </text>
    </svg>
  )
}

const media = (n: string) => `${import.meta.env.BASE_URL}spices/${n}.webp`

function Photo({ name, alt = '', className = '', position }: { name: string; alt?: string; className?: string; position?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`grid place-items-center bg-[#eddbc0] text-gold ${className}`}>
      <Icon name="leaf" size={28} />
    </span>
  ) : (
    <img src={media(name)} alt={alt} onError={() => setFailed(true)} className={className} style={{ objectPosition: position }} />
  )
}

const categories = ['Powders', 'Whole Spices', 'Masalas & Blends', 'Combo Packs', 'Seeds', 'Premium']
const sorts = ['Popular', 'Price: Low to High', 'Price: High to Low', 'Highest Rated', 'New Arrivals']

type Pack = [string, number, number]
type Product = {
  id: number
  name: string
  te: string
  image: string
  category: string
  tag: string
  note: string
  rating: string
  reviews: string
  packs: Pack[]
  def: number
}

const products: Product[] = [
  {
    id: 0,
    name: 'Red Chilli Powder',
    te: 'ఎండు మిరప పొడి',
    image: 'chilli',
    category: categories[0],
    tag: 'Bestseller',
    note: 'Spicy & Vibrant',
    rating: '4.8',
    reviews: '1.2k',
    packs: [['100g', 149, 199], ['200g', 149, 199], ['500g', 329, 399]],
    def: 0,
  },
  {
    id: 1,
    name: 'Turmeric Powder',
    te: 'పసుపు పొడి',
    image: 'turmeric',
    category: categories[0],
    tag: 'High Curcumin',
    note: 'Golden & Pure',
    rating: '4.9',
    reviews: '980',
    packs: [['100g', 99, 129], ['200g', 129, 169], ['500g', 149, 199]],
    def: 0,
  },
  {
    id: 2,
    name: 'Turmeric Sticks',
    te: 'పసుపు కర్రలు',
    image: 'sticks',
    category: categories[1],
    tag: 'Whole',
    note: 'Sun-Cured Roots',
    rating: '4.7',
    reviews: '98',
    packs: [['100g', 69, 89], ['250g', 129, 159], ['500g', 229, 279]],
    def: 1,
  },
  {
    id: 3,
    name: 'Garam Masala',
    te: 'గరం మసాలా',
    image: 'masala',
    category: categories[2],
    tag: 'Premium Blend',
    note: 'Rich Blend • 12 Spices',
    rating: '4.8',
    reviews: '167',
    packs: [['50g', 79, 99], ['100g', 119, 149], ['200g', 179, 229]],
    def: 1,
  },
  ...[
    'Cumin Seeds',
    'Black Pepper',
    'Kashmiri Chilli',
    'Coriander Powder',
    'Kitchen Essentials',
    'Green Cardamom',
    'Cinnamon Sticks',
    'Fennel Seeds',
    'Mustard Seeds',
    'Cloves',
    'Star Anise',
    'Curry Powder',
    'Sambar Masala',
    'Biryani Masala',
    'Whole Spice Trio',
    'Festive Spice Box',
    'Fenugreek Seeds',
    'Ginger Powder',
    'Malabar Pepper',
    'Everyday Masala',
  ].map((name, i): Product => {
    const c = [4, 5, 0, 0, 3, 5, 1, 4, 4, 1, 1, 0, 2, 2, 3, 3, 4, 0, 5, 2][i]
    return {
      id: i + 4,
      name,
      te: 'భారతీయ సుగంధ ద్రవ్యాలు',
      image: ['chilli', 'sticks', 'masala', 'hero', 'masala', 'detail'][c],
      category: categories[c],
      tag: c === 3 ? 'Value Pack' : '',
      note: 'Farm Fresh • Small Batch',
      rating: ['4.6', '4.7', '4.8', '4.9'][i % 4],
      reviews: `${53 + i * 6}`,
      packs: [['100g', 69 + i * 9, 99 + i * 9], ['200g', 119 + i * 11, 159 + i * 11], ['500g', 229 + i * 13, 289 + i * 13]],
      def: 0,
    }
  }),
]

const rupee = (n: number) => `₹${n.toLocaleString('en-IN')}`
const pct = (p: number, o: number) => `${Math.round((1 - p / o) * 100)}% OFF`
const shell = 'rounded-2xl border border-line bg-paper shadow-[0_3px_14px_#5e2c140f]'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-wine px-4 font-semibold text-white transition hover:bg-[#851a2b] disabled:opacity-50'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#bc9d82] bg-paper px-4 font-semibold text-wine transition hover:bg-[#f4e7da]'
const link = 'inline-flex min-h-10 items-center justify-center gap-1 font-semibold text-wine hover:underline'
const input = 'min-h-11 w-full min-w-0 rounded-xl border border-line bg-paper px-3 text-ink focus:border-wine focus:outline-none'
const badge = 'rounded-full bg-[#f3e4c7] px-2.5 py-1 text-xs font-semibold text-[#65401e]'
const successBadge = 'rounded-md bg-[#e5f1df] px-1.5 py-0.5 text-xs font-semibold text-leaf'
const title = 'font-serif text-[26px] md:text-[32px] leading-tight font-bold text-wine'
const sub = 'font-serif text-[20px] md:text-[22px] leading-tight font-bold text-wine'

function IconButton({
  icon,
  label,
  onClick,
  count,
  active = false,
  plain = false,
}: {
  icon: string
  label: string
  onClick: () => void
  count?: number
  active?: boolean
  plain?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={icon === 'heart' ? active : undefined}
      onClick={onClick}
      className={`relative grid size-10 md:size-11 shrink-0 place-items-center rounded-full text-wine transition hover:bg-[#f4e7da] ${plain ? '' : 'border border-line bg-paper shadow-sm'}`}
    >
      <Icon name={icon} fill={active} size={19} />
      {!!count && (
        <span className="absolute -top-0.5 -right-0.5 min-w-5 rounded-full bg-wine px-1 text-center text-[11px] leading-5 font-bold text-white">
          {count}
        </span>
      )}
    </button>
  )
}

function Section({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 gap-y-0">
      <h2 className={sub}>{name}</h2>
      {children}
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-1 text-sm font-medium text-wine">
      {label}
      {children}
    </label>
  )
}

function Modal({ label, close, children }: { label: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current
    el?.showModal()
    return () => el?.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      className="fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[90dvh] w-full max-w-none animate-sheet overflow-y-auto overscroll-contain rounded-t-[26px] border border-line bg-canvas text-ink shadow-2xl backdrop:bg-[#26120eb0] max-sm:w-screen max-sm:rounded-b-none sm:inset-0 sm:m-auto sm:max-h-[85dvh] sm:w-[calc(100%-32px)] sm:max-w-130 sm:animate-enter sm:rounded-3xl"
    >
      <div className="px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-5">
        <div className="sticky top-0 z-10 bg-canvas pt-2 pb-1">
          <div className="mx-auto mb-1 h-1 w-10 rounded-full bg-[#c6aa8d] sm:hidden" />
          <Section name={label}>
            <IconButton icon="close" label="Close dialog" onClick={close} plain />
          </Section>
        </div>
        {children}
      </div>
    </dialog>
  )
}

type Line = { id: number; pack: Pack; q: number }
type Address = { label: string; name: string; phone: string; pin: string; city: string; street: string; landmark: string }
type Profile = { name: string; phone: string; email: string }
type Filter = { sort: string; cats: string[]; weights: string[]; max: number }
type Order = { id: string; lines: Line[]; delivery: number; payment: string; total: number; stage: number; createdAt?: string; address?: Address }

const initialAddresses: Address[] = [
  { label: 'Home', name: 'Rahul Sharma', phone: '+91 98765 43210', pin: '500001', city: 'Hyderabad', street: 'B-42, Banjara Hills Road No. 12', landmark: '' },
  { label: 'Work', name: 'SRK Office', phone: '+91 98765 43210', pin: '500081', city: 'Hyderabad', street: 'Madhapur, HITEC City', landmark: '' },
]
const blankAddress: Address = { label: '', name: '', phone: '', pin: '', city: '', street: '', landmark: '' }
const addrFields: [keyof Address, string][] = [
  ['name', 'Full Name'],
  ['phone', 'Phone Number'],
  ['pin', 'Pincode'],
  ['city', 'City'],
  ['street', 'Full Address'],
  ['landmark', 'Landmark (optional)'],
]
const demoCart: Line[] = [
  { id: 0, pack: ['100g', 149, 180], q: 1 },
  { id: 3, pack: ['100g', 229, 260], q: 1 },
]
const initialSaved = [1, 0, 3]
const emptyFilter: Filter = { sort: sorts[0], cats: [], weights: [], max: 1000 }
const oldOrders: Order[] = [
  { id: 'SRK2847', lines: [{ id: 1, pack: ['500g', 149, 199], q: 1 }, { id: 8, pack: ['500g', 1099, 1199], q: 1 }], delivery: 0, payment: 'UPI', total: 1248, stage: 4 },
  { id: 'SRK2851', lines: [{ id: 6, pack: ['500g', 432, 499], q: 2 }], delivery: 0, payment: 'UPI', total: 864, stage: 2 },
]
const recentDefault = ['Garam Masala', 'Red Chilli Powder', 'Turmeric', 'Cumin Seeds', 'Black Pepper']
const dateIn = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}
function toggle<T>(arr: T[], v: T) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
}

type PersistedState = {
  cart: Line[]
  saved: number[]
  choices: Record<number, number>
  recent: string[]
  auth: boolean
  profile: Profile
  addresses: Address[]
  selectedAddr: number
  payment: string
  orders: Order[]
}

function loadState(): Partial<PersistedState> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Partial<PersistedState>
  } catch {
    return {}
  }
}

function saveState(state: PersistedState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota or private mode failures
  }
}

function screenToHash(screen: number, productId: number, orderId?: string) {
  switch (screen) {
    case 1:
      return '#/splash'
    case 2:
      return '#/login'
    case 3:
      return '#/'
    case 4:
      return '#/shop'
    case 6:
      return '#/search'
    case 7:
      return `#/product/${productId}`
    case 8:
      return '#/wishlist'
    case 9:
      return '#/cart'
    case 10:
      return '#/checkout'
    case 11:
      return orderId ? `#/order/${orderId}` : '#/order-success'
    case 12:
      return orderId ? `#/track/${orderId}` : '#/track'
    case 13:
      return '#/profile'
    case 14:
      return '#/addresses'
    case 15:
      return '#/wholesale'
    case 16:
      return '#/support'
    default:
      return '#/'
  }
}

function parseHash(hash: string): { screen: number; productId?: number; orderId?: string } {
  const clean = hash.replace(/^#/, '') || '/'
  if (clean === '/' || clean === '/home') return { screen: 3 }
  if (clean === '/splash') return { screen: 1 }
  if (clean === '/login') return { screen: 2 }
  if (clean === '/shop') return { screen: 4 }
  if (clean === '/search') return { screen: 6 }
  if (clean.startsWith('/product/')) {
    const id = Number(clean.replace('/product/', ''))
    if (Number.isInteger(id) && products[id]) return { screen: 7, productId: id }
    return { screen: 4 }
  }
  if (clean === '/wishlist') return { screen: 8 }
  if (clean === '/cart') return { screen: 9 }
  if (clean === '/checkout') return { screen: 10 }
  if (clean.startsWith('/order/')) return { screen: 11, orderId: clean.replace('/order/', '') }
  if (clean === '/order-success') return { screen: 11 }
  if (clean.startsWith('/track/')) return { screen: 12, orderId: clean.replace('/track/', '') }
  if (clean === '/track') return { screen: 12 }
  if (clean === '/profile') return { screen: 13 }
  if (clean === '/addresses') return { screen: 14 }
  if (clean === '/wholesale') return { screen: 15 }
  if (clean === '/support') return { screen: 16 }
  return { screen: 3 }
}

function buildOrderMessage(order: Order, addr?: Address) {
  const lines = order.lines.map((l) => `• ${products[l.id].name} (${l.pack[0]}) × ${l.q} = ${rupee(l.pack[1] * l.q)}`).join('\n')
  const addressText = addr
    ? `\n\nDelivery Address:\n${addr.name} (${addr.phone})\n${addr.street}${addr.landmark ? `, ${addr.landmark}` : ''}\n${addr.city} - ${addr.pin}`
    : ''
  return `Hello SRK Traders! I would like to confirm my order:\n\nOrder ID: #${order.id}\n${lines}\n\nDelivery: ${order.delivery ? rupee(order.delivery) : 'FREE'}\nTotal: ${rupee(order.total)}\nPayment: ${order.payment}${addressText}`
}

function openWhatsApp(text: string) {
  const url = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(text)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

export default function App() {
  const initialRef = useRef<Partial<PersistedState> | null>(null)
  if (!initialRef.current) initialRef.current = loadState()
  const savedState = initialRef.current

  const [route, setRoute] = useState<number[]>(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('spice') !== null) return [3, 7]
    const parsed = parseHash(window.location.hash)
    return parsed.screen === 3 ? [3] : [3, parsed.screen]
  })
  const screen = route.at(-1) ?? 3
  const [cart, setCart] = useState<Line[]>(savedState.cart ?? demoCart)
  const [saved, setSaved] = useState<number[]>(savedState.saved ?? initialSaved)
  const [choices, setChoices] = useState<Record<number, number>>(savedState.choices ?? {})
  const [productId, setProduct] = useState<number>(() => {
    const spice = new URLSearchParams(window.location.search).get('spice')
    if (spice !== null && products[Number(spice)]) return Number(spice)
    return parseHash(window.location.hash).productId ?? 1
  })
  const [variant, setVariant] = useState<number>(2)
  const [slide, setSlide] = useState(0)
  const [readMore, setReadMore] = useState(false)
  const [filter, setFilter] = useState(emptyFilter)
  const [draft, setDraft] = useState(emptyFilter)
  const [dialog, setDialog] = useState('')
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState<string[]>(savedState.recent ?? recentDefault)
  const [toast, setToast] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [sent, setSent] = useState(false)
  const [auth, setAuth] = useState<boolean>(savedState.auth ?? false)
  const [profile, setProfile] = useState<Profile>(
    savedState.profile ?? { name: 'Rahul Sharma', phone: '+91 98765 43210', email: 'rahul.sharma@gmail.com' },
  )
  const [addresses, setAddresses] = useState<Address[]>(savedState.addresses ?? initialAddresses)
  const [selectedAddr, setSelectedAddr] = useState<number>(savedState.selectedAddr ?? 0)
  const [deliveryAddr, setDeliveryAddr] = useState<Address>(
    (savedState.addresses ?? initialAddresses)[savedState.selectedAddr ?? 0] ?? initialAddresses[0] ?? blankAddress,
  )
  const [addressEdit, setAddressEdit] = useState(-1)
  const [editingAddress, setEditingAddress] = useState(blankAddress)
  const [payment, setPayment] = useState<string>(savedState.payment ?? 'UPI')
  const [orders, setOrders] = useState<Order[]>(savedState.orders ?? [])
  const [activeOrder, setActiveOrder] = useState<Order>(() => {
    const hashOrderId = parseHash(window.location.hash).orderId
    const all = [...(savedState.orders ?? []), ...oldOrders]
    return all.find((o) => o.id === hashOrderId) ?? (savedState.orders ?? [])[0] ?? oldOrders[1]
  })
  const [showOrders, setShowOrders] = useState(false)
  const [voice, setVoice] = useState(false)
  const [voiceListening, setVoiceListening] = useState(false)
  const [enquiry, setEnquiry] = useState<{ text: string; message: string } | null>(null)
  const [faq, setFaq] = useState<number | null>(0)

  // Persist user data in localStorage
  useEffect(() => {
    saveState({ cart, saved, choices, recent, auth, profile, addresses, selectedAddr, payment, orders })
  }, [cart, saved, choices, recent, auth, profile, addresses, selectedAddr, payment, orders])

  // Sync URL hash for shareable routes & browser back/forward
  const syncHash = (nextScreen: number, nextProductId = productId, nextOrderId = activeOrder.id) => {
    const target = screenToHash(nextScreen, nextProductId, nextOrderId)
    if (window.location.hash !== target) {
      window.history.pushState(null, '', target)
    }
  }

  const go = (n: number, opts?: { productId?: number; orderId?: string }) => {
    setDialog('')
    setRoute((r) => (r.at(-1) === n && !opts ? r : [...r, n]))
    syncHash(n, opts?.productId ?? productId, opts?.orderId ?? activeOrder.id)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const back = () => {
    setDialog('')
    if (window.history.length > 1 && route.length > 1) {
      setRoute((r) => r.slice(0, -1))
      window.history.back()
    } else {
      setRoute([3])
      syncHash(3)
    }
  }

  useEffect(() => {
    const onPopOrHash = () => {
      const parsed = parseHash(window.location.hash)
      if (parsed.productId !== undefined) {
        const p = products[parsed.productId]
        if (p) {
          setProduct(p.id)
          setVariant(p.id === 1 ? 2 : choices[p.id] ?? p.def)
        }
      }
      if (parsed.orderId) {
        const all = [...orders, ...oldOrders]
        const found = all.find((o) => o.id === parsed.orderId)
        if (found) setActiveOrder(found)
      }
      setDialog('')
      setRoute((r) => (r.at(-1) === parsed.screen ? r : [...r, parsed.screen]))
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onPopOrHash)
    return () => window.removeEventListener('hashchange', onPopOrHash)
  }, [choices, orders])

  useEffect(() => {
    if (screen !== 1) return
    const t = setTimeout(() => {
      setRoute([3])
      syncHash(3)
    }, 2400)
    return () => clearTimeout(t)
  }, [screen])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(t)
  }, [toast])

  const count = cart.reduce((s, l) => s + l.q, 0)
  const subtotal = cart.reduce((s, l) => s + l.pack[1] * l.q, 0)
  const before = cart.reduce((s, l) => s + l.pack[2] * l.q, 0)
  const delivery = subtotal && subtotal < 499 ? 40 : 0
  const total = subtotal + delivery
  const chosen = products[productId] ?? products[1]
  const detailPacks: Pack[] =
    chosen.id === 1
      ? [['100g', 49, 69], ['250g', 89, 119], ['500g', 149, 199], ['1kg', 279, 349]]
      : chosen.packs
  const selectedPack = detailPacks[variant] ?? detailPacks[0]

  const matches = (f: Filter, q = '') => {
    const term = q.trim().toLowerCase()
    const list = products.filter(
      (p) =>
        (!f.cats.length || f.cats.includes(p.category)) &&
        p.packs.some((pack) => (!f.weights.length || f.weights.includes(pack[0])) && pack[1] <= f.max) &&
        (!term || `${p.name} ${p.category} ${p.te}`.toLowerCase().includes(term) || (term === 'karam' && (p.id === 0 || p.id === 3))),
    )
    if (f.sort === sorts[1]) list.sort((a, b) => a.packs[a.def][1] - b.packs[b.def][1])
    if (f.sort === sorts[2]) list.sort((a, b) => b.packs[b.def][1] - a.packs[a.def][1])
    if (f.sort === sorts[3]) list.sort((a, b) => Number(b.rating) - Number(a.rating))
    if (f.sort === sorts[4]) list.reverse()
    return list
  }

  const listing = matches(filter)
  const results = matches(filter, query)
  const openFilter = () => {
    setDraft({ ...filter })
    setDialog('filter')
  }
  const openProduct = (p: Product) => {
    setProduct(p.id)
    setVariant(p.id === 1 ? 2 : choices[p.id] ?? p.def)
    setSlide(0)
    setReadMore(false)
    go(7, { productId: p.id })
  }
  const shop = (category?: string) => {
    setFilter({ ...emptyFilter, cats: category ? [category] : [] })
    go(4)
  }
  const search = (q = '') => {
    setQuery(q)
    setVoice(false)
    setFilter(emptyFilter)
    go(6)
  }
  const remember = (q: string) => {
    const trimmed = q.trim()
    if (trimmed) setRecent((r) => [trimmed, ...r.filter((x) => x !== trimmed)].slice(0, 7))
  }
  const push = (lines: Line[], message = '') => {
    setCart((c) =>
      lines.reduce((acc, l) => {
        const same = (x: Line) => x.id === l.id && x.pack[0] === l.pack[0] && x.pack[1] === l.pack[1]
        return acc.some(same) ? acc.map((x) => (same(x) ? { ...x, q: x.q + l.q } : x)) : [...acc, l]
      }, c),
    )
    if (message) setToast(message)
  }
  const qty = (i: number, d: number) => setCart((c) => c.map((l, j) => (i === j ? { ...l, q: l.q + d } : l)).filter((l) => l.q > 0))
  const wish = (id: number) => {
    const removing = saved.includes(id)
    setSaved((s) => toggle(s, id))
    setToast(removing ? 'Removed from wishlist' : 'Saved to wishlist')
  }
  const wishPack = (id: number) => products[id].packs[id === 0 ? 1 : id === 1 ? 2 : products[id].def]
  const move = (ids: number[]) => {
    push(
      ids.map((id) => ({ id, pack: wishPack(id), q: 1 })),
      'Moved to your cart',
    )
    setSaved((s) => s.filter((id) => !ids.includes(id)))
  }
  const openAddress = (i = -1) => {
    setAddressEdit(i)
    setEditingAddress(addresses[i] ?? blankAddress)
    setDialog('address')
  }
  const track = (order: Order) => {
    setActiveOrder(order)
    go(12, { orderId: order.id })
  }
  const resetAllData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {}
    setCart(demoCart)
    setSaved(initialSaved)
    setFilter(emptyFilter)
    setPhone('')
    setOtp('')
    setSent(false)
    setAuth(false)
    setAddresses(initialAddresses)
    setSelectedAddr(0)
    setDeliveryAddr(initialAddresses[0])
    setOrders([])
    setActiveOrder(oldOrders[1])
    setRecent(recentDefault)
    setDialog('')
    setToast('App reset to defaults')
    go(3)
  }

  const copy = async (text: string, message = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text)
      setToast(message)
    } catch {
      setToast('Copy failed — please copy manually')
    }
  }

  const share = async (shareTitle: string, text: string, url = window.location.href) => {
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text, url })
        return
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return
      }
    }
    await copy(url, 'Link copied — ready to share!')
  }

  const startVoiceSearch = () => {
    search('')
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string
        interimResults: boolean
        maxAlternatives: number
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
        onerror: () => void
        onend: () => void
        start: () => void
      }
      webkitSpeechRecognition?: new () => {
        lang: string
        interimResults: boolean
        maxAlternatives: number
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
        onerror: () => void
        onend: () => void
        start: () => void
      }
    }
    const SR = win.SpeechRecognition ?? win.webkitSpeechRecognition
    if (!SR) {
      setVoice(true)
      return
    }
    try {
      const rec = new SR()
      rec.lang = 'en-IN'
      rec.interimResults = false
      rec.maxAlternatives = 1
      setVoiceListening(true)
      setVoice(true)
      rec.onresult = (e) => {
        const transcript = e.results?.[0]?.[0]?.transcript ?? ''
        if (transcript) {
          setQuery(transcript)
          remember(transcript)
          setToast(`Searching for "${transcript}"`)
        }
        setVoiceListening(false)
        setVoice(false)
      }
      rec.onerror = () => {
        setVoiceListening(false)
        setToast('Could not hear you. Try typing instead.')
      }
      rec.onend = () => setVoiceListening(false)
      rec.start()
    } catch {
      setVoiceListening(false)
      setVoice(true)
    }
  }

  const confirm = (e: FormEvent) => {
    e.preventDefault()
    if (!cart.length) return
    const id = `SRK${Math.floor(1000 + Math.random() * 9000)}`
    const order: Order = {
      id,
      lines: cart,
      delivery,
      payment,
      total,
      stage: 0,
      createdAt: new Date().toISOString(),
      address: deliveryAddr,
    }
    setOrders((o) => [order, ...o])
    setActiveOrder(order)
    setCart([])
    openWhatsApp(buildOrderMessage(order, deliveryAddr))
    go(11, { orderId: order.id })
    setToast('Order created — confirm on WhatsApp!')
  }

  const invoice = (order: Order) => {
    const content = `SRK TRADERS — ORDER INVOICE\nOrder #${order.id}\nDate: ${new Date(order.createdAt ?? Date.now()).toLocaleDateString('en-IN')}\n\n${order.lines.map((l) => `${products[l.id].name} | ${l.pack[0]} × ${l.q} | ${rupee(l.pack[1] * l.q)}`).join('\n')}\n\nDelivery: ${order.delivery ? rupee(order.delivery) : 'FREE'}\nTotal: ${rupee(order.total)}\nPayment: ${order.payment}\nSupport: ${STORE_EMAIL} | ${STORE_PHONE_DISPLAY}`
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${order.id}-invoice.txt`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setToast('Invoice downloaded')
  }

  const cartButton = <IconButton icon="cart" label={`Cart, ${count} items`} count={count} onClick={() => go(9)} />
  const top = (name: string, side?: ReactNode) => (
    <header className="mb-1 grid min-h-12 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 md:mb-3">
      <IconButton icon="back" label="Go back" onClick={back} />
      <h1 className={`${title} text-center md:text-left`}>{name}</h1>
      {side ?? <span className="w-10 md:w-0" />}
    </header>
  )

  const brand = (small = false) => (
    <button type="button" onClick={() => go(3)} className="flex min-w-0 items-center gap-2 text-left">
      <Crest size={small ? 32 : 38} />
      <div className="min-w-0">
        <p className={`truncate font-serif font-bold text-wine ${small ? 'text-[17px]' : 'text-[18px] sm:text-[21px] md:text-[23px]'} leading-tight`}>
          SRK Traders
        </p>
        {!small && <p className="truncate text-[10px] font-semibold tracking-[.12em] text-gold sm:text-[11px] sm:tracking-[.14em]">PURE INDIAN SPICES</p>}
      </div>
    </button>
  )

  const searchBar = (
    <div className="flex gap-2">
      <div className="flex min-w-0 flex-1 items-center rounded-xl border border-line bg-paper shadow-sm">
        <button
          type="button"
          onClick={() => search(query)}
          className="flex min-h-11 min-w-0 flex-1 items-center gap-2 px-3 text-left text-muted"
        >
          <span className="text-wine">
            <Icon name="search" size={18} />
          </span>
          <span className="truncate">Search for spices, masalas & more...</span>
        </button>
        <IconButton icon="mic" label="Voice search" onClick={startVoiceSearch} plain />
      </div>
      <button
        type="button"
        aria-label="Filter spices"
        className={`${primary} size-11 px-0!`}
        onClick={() => {
          go(4)
          openFilter()
        }}
      >
        <Icon name="filter" />
      </button>
    </div>
  )

  const price = (pack: Pack) => (
    <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 sm:gap-x-1.5">
      <strong className="text-[15px] text-wine sm:text-[17px]">{rupee(pack[1])}</strong>
      <s className="text-[11px] text-muted sm:text-xs">{rupee(pack[2])}</s>
      <span className={successBadge}>{pct(pack[1], pack[2])}</span>
    </div>
  )

  function card(p: Product, mode: 'home' | 'shop' | 'saved' | 'search') {
    const home = mode === 'home',
      horizontal = mode === 'search'
    const opts = p.packs
      .map((x, i) => ({ x, i }))
      .filter(({ x }) => mode !== 'shop' || ((!filter.weights.length || filter.weights.includes(x[0])) && x[1] <= filter.max))
    const selected = opts.find(({ i }) => i === (choices[p.id] ?? p.def)) ?? opts[0]
    const pack = home ? p.packs[1] : mode === 'saved' ? wishPack(p.id) : selected?.x ?? p.packs[p.def]
    return (
      <article
        key={p.id}
        className={`${shell} relative flex min-w-0 flex-col overflow-hidden transition hover:shadow-[0_6px_22px_#5e2c141c] ${horizontal ? 'flex-row! sm:items-center' : ''}`}
      >
        <button
          type="button"
          className={`relative block overflow-hidden bg-[#f2e2c8] ${horizontal ? 'w-24 shrink-0 self-stretch sm:w-32 md:w-36' : 'aspect-4/3 w-full'}`}
          aria-label={`View ${p.name}`}
          onClick={() => {
            remember(query)
            openProduct(p)
          }}
        >
          <Photo name={p.image} alt={p.name} className="size-full object-cover transition duration-300 hover:scale-105" position="center 55%" />
          {!horizontal && p.tag && (
            <span
              className={`absolute top-2 left-2 max-w-[calc(100%-56px)] rounded-full px-2 py-0.5 text-left text-[11px] leading-tight font-semibold ${p.id === 1 ? 'bg-[#eecb80] text-ink' : 'bg-wine text-white'}`}
            >
              {p.tag}
            </span>
          )}
        </button>
        {!horizontal && (
          <div className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5">
            <IconButton icon="heart" label={`Save ${p.name}`} active={saved.includes(p.id)} onClick={() => wish(p.id)} />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:p-3">
          <div className="flex-1 space-y-1">
            <button type="button" onClick={() => openProduct(p)} className="text-left text-[13px] leading-tight font-semibold text-wine hover:underline sm:text-sm">
              {p.name}
            </button>
            <p className="text-xs leading-tight text-muted">
              {home ? `${p.note} • ${pack[0]}` : horizontal ? p.note : p.te}
            </p>
            {mode !== 'saved' && (
              <p className="text-xs font-medium text-muted">
                <span className="text-amber-700">★</span> {p.rating} ({p.reviews})
              </p>
            )}
            {mode === 'shop' && (
              <div className="flex flex-wrap gap-1 pt-0.5">
                {opts.map(({ x, i }) => (
                  <button
                    key={x[0]}
                    type="button"
                    aria-pressed={i === selected?.i}
                    onClick={() => setChoices((c) => ({ ...c, [p.id]: i }))}
                    className={`min-h-7 rounded-md border px-1.5 text-[11px] font-medium transition sm:px-2 sm:text-xs ${i === selected?.i ? 'border-wine bg-[#f6e9e4] text-wine' : 'border-line text-ink hover:border-[#c9aa8b]'}`}
                  >
                    {x[0]}
                  </button>
                ))}
              </div>
            )}
            {mode === 'saved' && <p className="text-xs text-muted">Pack: {pack[0]}</p>}
            <div className="pt-0.5">{price(pack)}</div>
          </div>
          <button
            type="button"
            className={`${mode === 'shop' ? primary.replace('bg-wine', 'bg-leaf').replace('hover:bg-[#851a2b]', 'hover:bg-[#195737]') : primary} mt-1 min-h-10 w-full text-sm`}
            onClick={() => (mode === 'saved' ? move([p.id]) : push([{ id: p.id, pack, q: 1 }], `${p.name} added to cart`))}
          >
            {mode === 'saved' ? (
              'Move to Cart'
            ) : (
              <>
                Add <Icon name="plus" size={14} />
              </>
            )}
          </button>
        </div>
      </article>
    )
  }

  const grid = (items: Product[], mode: 'home' | 'shop' | 'saved') => (
    <div
      className={`grid max-[319px]:grid-cols-1 grid-cols-2 gap-2.5 sm:gap-3 md:gap-4 ${
        mode === 'home' ? 'lg:grid-cols-4' : 'sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
      }`}
    >
      {items.map((p) => card(p, mode))}
    </div>
  )

  const summary = (lines: Line[], fee: number, amount: number) => (
    <div className={`${shell} p-4`}>
      <Section name="Order Summary">
        <span className={badge}>{lines.reduce((a, l) => a + l.q, 0)} items</span>
      </Section>
      <div className="mt-1 divide-y divide-line">
        {lines.map((l, i) => (
          <div key={i} className="flex items-center gap-3 py-2.5">
            <Photo name={products[l.id].image} className="size-12 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <strong className="block truncate font-medium text-ink">{products[l.id].name}</strong>
              <div className="text-xs text-muted">
                {l.pack[0]} × {l.q}
              </div>
            </div>
            <strong className="text-wine">{rupee(l.pack[1] * l.q)}</strong>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-sm">
        <span className="text-muted">Delivery</span>
        <strong className={fee ? '' : 'text-leaf'}>{fee ? rupee(fee) : 'FREE'}</strong>
      </div>
      <div className="mt-2 flex justify-between border-t border-line pt-2.5 text-base font-bold text-wine">
        <span>Total Amount</span>
        <span>{rupee(amount)}</span>
      </div>
    </div>
  )

  const contact = () => setDialog('contact')
  const empty = (icon: string, msg: string, label = 'Browse Shop') => (
    <div className={`${shell} mx-auto grid max-w-md justify-items-center gap-3 p-8 text-center text-wine`}>
      <Icon name={icon} size={36} />
      <p className="text-muted">{msg}</p>
      <button type="button" className={primary} onClick={() => shop()}>
        {label}
      </button>
    </div>
  )

  const addressInputs = (addr: Address, set: (a: Address) => void, withLabel = false) => (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {(withLabel ? ([['label', 'Address label'], ...addrFields] as typeof addrFields) : addrFields).map(([key, label]) => (
        <div key={key} className={key === 'pin' || key === 'city' ? '' : 'sm:col-span-2'}>
          <Field label={label}>
            <input
              className={input}
              value={addr[key]}
              inputMode={key === 'phone' ? 'tel' : key === 'pin' ? 'numeric' : undefined}
              pattern={key === 'pin' ? '[0-9]{6}' : undefined}
              onChange={(e) => set({ ...addr, [key]: e.target.value })}
              required={key !== 'landmark'}
            />
          </Field>
        </div>
      ))}
    </div>
  )

  const orderCta = (
    <button type="submit" form="checkout" disabled={!count} className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-leaf px-4 font-medium text-white shadow-sm transition hover:bg-[#1b5a39] disabled:opacity-50">
      <Icon name="chat" />
      <span className="text-left">
        <strong className="block leading-tight">Order on WhatsApp</strong>
        <span className="text-xs text-[#e5f6ea]">{rupee(total)} • Send order details instantly</span>
      </span>
      <Icon name="arrow" />
    </button>
  )

  const navItems: [number, string, string][] = [
    [3, 'Home', 'home'],
    [4, 'Shop', 'shop'],
    [9, 'Cart', 'cart'],
    [8, 'Wishlist', 'heart'],
    [13, 'Profile', 'user'],
  ]

  let content: ReactNode
  let mobileStickyBar: ReactNode

  switch (screen) {
    case 1:
      content = (
        <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center overflow-hidden py-10 text-center">
          <Botanical className="pointer-events-none absolute -left-10 top-16 w-40 text-[#dec79d]/60" />
          <Botanical className="pointer-events-none absolute -right-10 bottom-20 w-40 -scale-x-100 text-[#dec79d]/60" />
          <Crest size={148} />
          <h1 className="mt-3 font-serif text-[64px] leading-none text-wine md:text-[80px]">SRK</h1>
          <p className="mt-1 text-xl tracking-[.42em] text-gold">TRADERS</p>
          <p className="mt-4 font-serif text-2xl italic text-wine">Pure Spices</p>
          <p className="tracking-[.25em] text-wine">PURE TRUST</p>
          <div className="mt-5 h-1 w-48 overflow-hidden rounded-full bg-line">
            <span className="block h-full animate-[load_2.4s_ease-out] bg-linear-to-r from-wine to-[#d6a74e]" />
          </div>
          <button type="button" onClick={() => go(3)} className={`${link} mt-4`}>
            Enter Store <Icon name="arrow" size={16} />
          </button>
          <p className="mt-6 text-xs font-semibold tracking-widest text-gold">INDIAN SPICES | PREMIUM QUALITY</p>
        </div>
      )
      break

    case 2:
      content = (
        <div className="mx-auto grid max-w-md justify-items-center gap-3 py-6 text-center md:py-10">
          <Crest size={88} />
          <p className="font-serif text-lg italic text-gold">Pure Spices. Pure Trust.</p>
          <h1 className={title}>Welcome to SRK Traders</h1>
          <p className="text-muted">Sign in to save your details & track spice deliveries</p>
          <form
            className={`${shell} mt-2 grid w-full gap-3.5 p-5 text-left`}
            onSubmit={(e) => {
              e.preventDefault()
              if (!sent) {
                setSent(true)
                setToast('Verification code: 1234')
              } else if (otp.trim() === '1234') {
                setAuth(true)
                setProfile((p) => ({ ...p, phone: `+91 ${phone}` }))
                setToast('Signed in successfully')
                go(3)
              } else {
                setToast('Please enter code 1234')
              }
            }}
          >
            <Field label="Mobile number">
              <div className="flex gap-2">
                <select aria-label="Country code" className={`${input} w-24! px-1`}>
                  <option>🇮🇳 +91</option>
                </select>
                <input
                  className={input}
                  inputMode="numeric"
                  value={phone}
                  placeholder="83176 65599"
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  minLength={10}
                  required
                />
              </div>
            </Field>
            <Field label="4-digit verification code">
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    aria-label={`OTP digit ${i + 1}`}
                    disabled={!sent}
                    inputMode="numeric"
                    maxLength={1}
                    className={`${input} text-center text-lg font-semibold`}
                    value={otp[i]?.trim() ?? ''}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '')
                      setOtp((t) => {
                        const a = t.padEnd(4).split('')
                        a[i] = v || ' '
                        return a.join('')
                      })
                      if (v) document.getElementById(`otp-${i + 1}`)?.focus()
                    }}
                  />
                ))}
              </div>
            </Field>
            {sent && (
              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                <span>Use verification code <strong>1234</strong></span>
                <button type="button" className={link} onClick={() => { setOtp(''); setToast('Verification code: 1234') }}>
                  Resend
                </button>
              </div>
            )}
            <button type="submit" className={primary}>
              {sent ? 'Verify & Continue' : 'Send OTP'}
            </button>
            <button
              type="button"
              className={`${outline} text-leaf`}
              onClick={() => {
                if (phone.length !== 10) {
                  setToast('Enter your 10-digit mobile number')
                  return
                }
                setSent(true)
                setToast('Verification code: 1234')
              }}
            >
              <Icon name="chat" />
              Continue via WhatsApp
            </button>
          </form>
          <button
            type="button"
            className={link}
            onClick={() => {
              setAuth(false)
              go(3)
            }}
          >
            Continue as Guest <Icon name="arrow" size={17} />
          </button>
        </div>
      )
      break

    case 3:
      content = (
        <div className="flex min-w-0 flex-col gap-5 md:gap-7">
          {/* Mobile location strip */}
          <div className="flex items-center justify-between gap-2">
            <button type="button" onClick={() => go(14)} className="flex min-h-10 min-w-0 items-center gap-1.5 text-left text-wine sm:gap-2">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f4e7c9] sm:size-9">
                <Icon name="pin" size={16} />
              </span>
              <span className="min-w-0 text-xs sm:text-sm">
                <small className="block text-[10px] text-muted sm:text-[11px]">Deliver to</small>
                <strong className="block truncate">
                  {addresses[selectedAddr]?.city ?? 'Hyderabad'} {addresses[selectedAddr]?.pin ?? '500001'}
                </strong>
              </span>
              <Icon name="down" size={14} />
            </button>
            <span className={`${badge} shrink-0 whitespace-nowrap text-[11px] sm:text-xs`}>● Same Day</span>
          </div>

          <div className="md:hidden">{searchBar}</div>

          {/* Hero Banner */}
          <section className="relative isolate overflow-hidden rounded-3xl bg-wine text-white shadow-[0_8px_28px_#54192132]">
            <Photo name="hero" className="absolute inset-0 -z-20 size-full object-cover object-center" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#4e0a12] via-[#631323]/78 to-[#631323]/20" />
            <div className="flex flex-col justify-between gap-3 px-4 py-5 sm:px-6 sm:py-7 md:min-h-75 md:gap-4 md:px-10 md:py-10">
              <div className="max-w-lg">
                <p className="text-[11px] font-semibold tracking-[.18em] text-[#ffdb93] sm:text-xs sm:tracking-[.22em]">— FARM FRESH • EST. 1998 —</p>
                <h1 className="mt-1.5 font-serif text-[28px] leading-[1.04] font-bold sm:mt-2 sm:text-[36px] md:text-[52px]">
                  Farm Fresh <em className="block font-medium text-[#ffd581]">Indian Spices</em>
                </h1>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[#fff4e1] sm:mt-3 sm:text-sm md:text-base">
                  100% pure, single-origin spices ground fresh and packed hygienically — delivered direct to your kitchen.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2 sm:mt-4 sm:gap-2.5">
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#efc46c] px-4 text-sm font-semibold text-[#381f12] transition hover:bg-[#ffdf9b] sm:px-5 sm:text-base"
                    onClick={() => shop()}
                  >
                    Shop All Spices <Icon name="arrow" size={16} />
                  </button>
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#ffd581]/60 bg-white/10 px-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 sm:px-4 sm:text-base"
                    onClick={() => share('SRK Traders — Pure Indian Spices', 'Order farm-fresh Indian spices directly from SRK Traders!')}
                  >
                    <Icon name="share" size={16} /> Share Store
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#fff1d8]">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="shield" size={14} /> Pure &amp; Natural
                </span>
                <span>·</span>
                <span>No Added Colours</span>
                <span>·</span>
                <span>Lab Tested</span>
              </div>
            </div>
            <div className="absolute right-4 bottom-4 hidden size-19 rotate-6 place-content-center rounded-full border-4 border-double border-[#b68b4c] bg-[#fff2d2] text-center text-xs leading-tight font-bold text-wine sm:grid">
              <span className="font-serif text-xl leading-none">100%</span>
              NATURAL
            </div>
          </section>

          {/* Categories */}
          <section className="min-w-0">
            <Section name="Shop by Category">
              <button type="button" className={link} onClick={() => shop()}>
                View All <Icon name="right" size={14} />
              </button>
            </Section>
            <div className="mt-2 flex max-w-full min-w-0 gap-3 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible md:grid-cols-6 md:gap-4">
              {[
                ['All Spices', '', ''],
                ['Whole Spices', 'hero', categories[1]],
                ['Powders', 'chilli', categories[0]],
                ['Masalas', 'masala', categories[2]],
                ['Seeds', 'sticks', categories[4]],
                ['Premium', 'detail', categories[5]],
              ].map(([name, img, cat]) => (
                <button
                  key={name}
                  type="button"
                  className="group flex w-19 shrink-0 flex-col items-center gap-2 text-center text-xs leading-tight font-semibold text-wine sm:w-auto sm:rounded-2xl sm:border sm:border-line sm:bg-paper sm:p-3 sm:transition sm:hover:border-[#c9a36f] sm:hover:shadow-sm"
                  onClick={() => shop(cat)}
                >
                  <span
                    className={`grid size-14.5 place-items-center overflow-hidden rounded-full border border-[#c59d5b] ring-2 ring-white transition group-hover:scale-105 md:size-17 ${img ? '' : 'bg-wine text-[#ffdb93]'}`}
                  >
                    {img ? <Photo name={img} className="size-full object-cover" /> : <Icon name="leaf" size={26} />}
                  </span>
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Popular Products */}
          <section className="border-t border-line pt-4">
            <Section name="Popular Products">
              <button type="button" className={link} onClick={() => shop()}>
                View All <Icon name="right" size={14} />
              </button>
            </Section>
            <div className="mt-2">{grid(products.slice(0, 4), 'home')}</div>
          </section>

          {/* Trust bar */}
          <div className="grid min-w-0 grid-cols-3 gap-1.5 rounded-2xl border border-line bg-[#f6eddb] p-3 text-center text-[11px] leading-tight font-semibold text-wine sm:gap-2 sm:p-4 sm:text-xs md:text-sm">
            {[
              ['leaf', '100% Pure', 'Direct from farms'],
              ['truck', 'Fast Delivery', 'Free above ₹499'],
              ['shield', 'Hygienic Pack', 'Sealed for freshness'],
            ].map(([i, t, subText]) => (
              <div key={i} className="grid justify-items-center gap-1">
                <span className="grid size-9 place-items-center rounded-full bg-paper text-wine shadow-xs sm:size-10">
                  <Icon name={i} size={18} />
                </span>
                <span>{t}</span>
                <span className="hidden text-xs font-normal text-muted sm:inline">{subText}</span>
              </div>
            ))}
          </div>

          {/* B2B Banner */}
          <section className="flex min-w-0 flex-col items-start justify-between gap-4 rounded-2xl border border-[#d9be92] bg-wine p-4 text-white sm:flex-row sm:items-center sm:p-5 md:p-7">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[.16em] text-[#ffdb93] sm:text-xs sm:tracking-[.18em]">WHOLESALE &amp; BULK ORDERS</p>
              <h2 className="mt-1 font-serif text-xl font-bold sm:text-2xl">Supplying Restaurants, Caterers &amp; Retailers</h2>
              <p className="mt-1 text-xs text-[#f7e7cb] sm:text-sm">Get direct farm rates on 5kg, 25kg, and 100kg+ orders.</p>
            </div>
            <button
              type="button"
              className="w-full shrink-0 rounded-full bg-[#efc46c] px-5 py-2.5 text-center font-semibold text-[#381f12] transition hover:bg-[#ffdf9b] sm:w-auto"
              onClick={() => go(15)}
            >
              Enquire Now
            </button>
          </section>
        </div>
      )
      break

    case 4:
      content = (
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className={title}>Shop All Spices</h1>
              <p className="mt-0.5 text-sm text-muted">Farm fresh • Ground fresh • Packed fresh</p>
            </div>
            <button type="button" className={outline} onClick={openFilter}>
              <Icon name="filter" size={16} /> Filter &amp; Sort
            </button>
          </div>
          {searchBar}
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {[
              ['All', ''],
              ['Powders', categories[0]],
              ['Whole Spices', categories[1]],
              ['Masalas', categories[2]],
              ['Combos', categories[3]],
              ['Seeds', categories[4]],
              ['Premium', categories[5]],
            ].map(([label, c]) => {
              const on = c ? filter.cats.includes(c) : !filter.cats.length
              return (
                <button
                  key={label}
                  type="button"
                  className={`${on ? primary : outline} shrink-0 min-h-10! py-1! text-sm`}
                  aria-pressed={on}
                  onClick={() => setFilter((f) => ({ ...f, cats: c ? [c] : [] }))}
                >
                  {label}
                </button>
              )
            })}
          </div>
          <div className="flex items-center justify-between gap-2 text-sm text-muted">
            <span>Showing {listing.length} products</span>
            <button type="button" className={link} onClick={openFilter}>
              Sort: {filter.sort} <Icon name="down" size={14} />
            </button>
          </div>
          {listing.length ? (
            grid(listing, 'shop')
          ) : (
            <div className={`${shell} p-6 text-center`}>
              No spices match your filters.{' '}
              <button type="button" className={link} onClick={() => setFilter(emptyFilter)}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      )
      break

    case 6:
      content = (
        <div className="mx-auto grid max-w-3xl gap-4">
          {top('Search Spices', cartButton)}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              remember(query)
              document.activeElement instanceof HTMLElement && document.activeElement.blur()
            }}
          >
            <div className="flex min-w-0 flex-1 items-center rounded-xl border border-line bg-paper pl-3 text-wine shadow-sm">
              <Icon name="search" size={18} />
              <input
                aria-label="Search spices"
                autoFocus
                className="min-h-11 min-w-0 flex-1 bg-transparent px-2 text-ink focus:outline-none"
                value={query}
                placeholder="Search turmeric, chilli, garam masala..."
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && <IconButton icon="close" label="Clear search" onClick={() => setQuery('')} plain />}
              <IconButton icon="mic" label="Voice search" onClick={startVoiceSearch} plain />
            </div>
            <button type="button" className={`${primary} size-11 px-0!`} aria-label="Filter search" onClick={openFilter}>
              <Icon name="filter" />
            </button>
          </form>

          {voice && (
            <p className="rounded-xl bg-[#f3e4c7] px-3 py-2.5 text-sm text-ink">
              {voiceListening ? 'Listening… speak a spice name now.' : 'Voice search is not supported in this browser. Type your spice above.'}
            </p>
          )}

          <p className="text-sm text-muted">
            {results.length} results {query && <>for <strong className="text-wine">“{query}”</strong></>}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className={`${shell} px-4 pb-3 pt-1`}>
              <Section name="Recent Searches">
                {recent.length > 0 && (
                  <button type="button" className={link} onClick={() => setRecent([])}>
                    Clear All
                  </button>
                )}
              </Section>
              <div className="flex flex-wrap gap-1.5">
                {recent.length ? (
                  recent.map((q) => (
                    <div key={q} className="flex items-center rounded-full border border-line bg-canvas pl-3">
                      <button
                        type="button"
                        className="min-h-8 text-sm text-wine hover:underline"
                        onClick={() => {
                          setQuery(q)
                          remember(q)
                        }}
                      >
                        {q}
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${q}`}
                        className="grid size-8 place-items-center text-muted hover:text-wine"
                        onClick={() => setRecent((r) => r.filter((x) => x !== q))}
                      >
                        <Icon name="close" size={14} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted">No recent searches.</p>
                )}
              </div>
            </div>

            <div className={`${shell} px-4 pb-2 pt-1`}>
              <Section name="Trending Searches">
                <span className={badge}>This Week</span>
              </Section>
              {['Garam Masala', 'Red Chilli Powder', 'Turmeric Powder', 'Whole Spices', 'Black Pepper'].map((q, i) => (
                <button
                  type="button"
                  className="flex min-h-10 w-full items-center gap-2 border-b border-line text-left text-sm text-wine last:border-0 hover:bg-canvas/70"
                  key={q}
                  onClick={() => {
                    setQuery(q)
                    remember(q)
                  }}
                >
                  <span className={badge}>{i + 1}</span>
                  <span className="flex-1 font-medium">{q}</span>
                  <span className="text-xs text-muted">{['12.4k', '9.8k', '7.1k', '5.6k', '4.3k'][i]}</span>
                  <Icon name="trend" size={15} />
                </button>
              ))}
            </div>
          </div>

          <Section name="Search Results" />
          <div className="grid gap-3 md:grid-cols-2">
            {results.length ? results.map((p) => card(p, 'search')) : <p className={`${shell} p-4 text-muted`}>No results. Try “turmeric” or clear your filters.</p>}
          </div>
        </div>
      )
      break

    case 7: {
      const images =
        chosen.id === 1
          ? ['detail', 'turmeric', 'sticks', 'detail', 'detail', 'turmeric']
          : [chosen.image, chosen.image, chosen.image, chosen.image, chosen.image, chosen.image]
      const positions = ['center', 'center 44%', 'center 59%', 'right bottom', 'left bottom', 'right top']
      const shareUrl = `${window.location.origin}${window.location.pathname}?spice=${chosen.id}`
      content = (
        <div className="grid gap-4">
          <div className="flex items-center justify-between gap-2 md:mb-1">
            <IconButton icon="back" label="Go back" onClick={back} />
            <div className="flex gap-2">
              <IconButton icon="share" label="Share product" onClick={() => void share(chosen.name, `Check out ${chosen.name} from SRK Traders`, shareUrl)} />
              <IconButton icon="heart" label="Save product" active={saved.includes(chosen.id)} onClick={() => wish(chosen.id)} />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:items-start md:gap-7 lg:gap-10">
            <div className="grid gap-2.5">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-[#eedabe] shadow-sm">
                <Photo
                  key={slide}
                  name={images[slide]}
                  alt={chosen.name}
                  position={positions[slide]}
                  className={`size-full animate-enter object-cover ${slide > 2 ? 'scale-110' : ''}`}
                />
                <span className="absolute top-2.5 left-2.5 rounded-xl bg-wine px-2 py-1 text-[10px] font-semibold text-white sm:top-3 sm:left-3 sm:px-2.5 sm:py-1.5 sm:text-xs">
                  100% PURE • NO COLOUR ADDED
                </span>
                <button
                  type="button"
                  className="absolute right-3 bottom-3 min-h-9 rounded-full bg-paper/95 px-3 text-xs font-semibold text-wine shadow"
                  aria-label="Next image"
                  onClick={() => setSlide((slide + 1) % images.length)}
                >
                  {slide + 1} / {images.length}
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {images.slice(0, 4).map((x, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={slide === i}
                    onClick={() => setSlide(i)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition ${slide === i ? 'border-wine' : 'border-transparent opacity-80 hover:opacity-100'}`}
                  >
                    <Photo name={x} position={positions[i]} className="size-full object-cover" />
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Show more images"
                  onClick={() => setSlide(slide < 4 ? 4 : slide === 4 ? 5 : 4)}
                  className={`${outline} p-0! text-xs`}
                >
                  +2
                </button>
              </div>
            </div>

            <div className="grid gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[.15em] text-gold">SRK TRADERS • {chosen.category.toUpperCase()}</p>
                <h1 className={`mt-1 ${title}`}>
                  {chosen.name} {chosen.id === 1 && <em className="text-[20px] font-medium text-gold">Pasupu</em>}
                </h1>
                <p className="mt-1 text-sm text-muted">
                  {chosen.te} • Finely selected &amp; lab tested
                </p>
                <p className="mt-2">
                  <span className={successBadge}>{chosen.id === 1 ? '4.8' : chosen.rating} ★</span>{' '}
                  <span className="text-sm text-muted">
                    ({chosen.id === 1 ? '1,243 reviews' : chosen.reviews}) • {chosen.tag || 'Farm Fresh'}
                  </span>
                </p>
              </div>

              <div className="border-t border-line pt-3">
                <strong className="text-sm text-wine">Select Weight</strong>
                <div className="mt-2 grid grid-cols-2 gap-2 min-[360px]:grid-cols-4">
                  {detailPacks.map(([w, p], i) => (
                    <button
                      key={w}
                      type="button"
                      className={`${i === variant ? primary : outline} grid min-h-13.5 gap-0 px-0.5! text-xs sm:px-1! sm:text-sm`}
                      aria-pressed={i === variant}
                      onClick={() => setVariant(i)}
                    >
                      <span>{w}</span>
                      <span className="text-xs opacity-90">{rupee(p)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                {price(selectedPack)}
                <p className="mt-0.5 text-xs text-muted">Per {selectedPack[0]} • Inclusive of all taxes</p>
              </div>

              <div className="hidden grid-cols-2 gap-3 pt-1 md:grid">
                <button
                  type="button"
                  className={outline}
                  onClick={() => push([{ id: chosen.id, pack: selectedPack, q: 1 }], `${chosen.name} added to cart`)}
                >
                  <Icon name="cart" size={17} /> Add to Cart
                </button>
                <button
                  type="button"
                  className={primary}
                  onClick={() => {
                    push([{ id: chosen.id, pack: selectedPack, q: 1 }])
                    go(9)
                  }}
                >
                  Buy Now <Icon name="arrow" size={17} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-1 sm:gap-2">
                {[
                  ['shield', 'No Colour'],
                  ['leaf', chosen.id === 1 ? 'High Curcumin' : 'Natural'],
                  ['box', 'Farm Fresh'],
                ].map(([i, t]) => (
                  <div key={t} className={`${shell} grid justify-items-center gap-1 p-2 text-center text-[11px] font-semibold text-wine sm:p-3 sm:text-xs`}>
                    <Icon name={i} />
                    {t}
                  </div>
                ))}
              </div>

              <section className={`${shell} p-4`}>
                <h2 className={sub}>About this product</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {chosen.id === 1
                    ? 'Premium haldi ground from sun-cured Salem turmeric roots, prized for its warm aroma and deep golden colour.'
                    : `${chosen.name} is carefully selected and hygienically packed for vibrant flavour in everyday cooking.`}
                  {readMore && ' Store in a cool, dry place away from direct sunlight. Reseal the pouch tightly after each use to preserve aroma.'}
                </p>
                <button type="button" className={link} aria-expanded={readMore} onClick={() => setReadMore(!readMore)}>
                  {readMore ? 'Read less' : 'Read more'}
                </button>
              </section>
            </div>
          </div>
        </div>
      )
      mobileStickyBar = (
        <div className="grid grid-cols-2 gap-2 p-2.5 md:hidden">
          <button
            type="button"
            className={`${outline} px-2! text-sm`}
            onClick={() => push([{ id: chosen.id, pack: selectedPack, q: 1 }], `${chosen.name} added to cart`)}
          >
            <Icon name="cart" size={16} /> Add to Cart
          </button>
          <button
            type="button"
            className={`${primary} px-2! text-sm`}
            onClick={() => {
              push([{ id: chosen.id, pack: selectedPack, q: 1 }])
              go(9)
            }}
          >
            Buy Now <Icon name="arrow" size={16} />
          </button>
        </div>
      )
      break
    }

    case 8:
      content = (
        <div className="grid gap-4">
          {top('My Wishlist', <span className={badge}>{saved.length} saved</span>)}
          {saved.length ? (
            <>
              {grid(
                saved.map((id) => products[id]),
                'saved',
              )}
              <div className={`${shell} mx-auto flex w-full max-w-xl flex-col items-center justify-between gap-3 bg-[#f9edd5] p-4 text-center sm:flex-row sm:text-left`}>
                <p className="font-serif text-lg font-bold text-wine">Add your favourites &amp; unlock free delivery at ₹499!</p>
                <button
                  type="button"
                  className={`${outline} shrink-0`}
                  onClick={() => {
                    move(saved)
                    go(9)
                  }}
                >
                  Move All to Cart
                </button>
              </div>
            </>
          ) : (
            empty('heart', 'No saved spices yet. Tap the heart icon on any product to save it here.')
          )}
        </div>
      )
      break

    case 9:
      content = (
        <div className="grid gap-4">
          {top('Your Cart', <span className={badge}>{count} {count === 1 ? 'item' : 'items'}</span>)}
          {count ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start xl:grid-cols-[minmax(0,1fr)_400px]">
              <div className="grid gap-3">
                <div className="rounded-2xl border border-[#e1c38f] bg-[#fcf1dc] p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-wine sm:gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-wine text-white sm:size-10">
                      <Icon name="truck" size={18} />
                    </span>
                    <strong className="min-w-0 flex-1 font-serif text-base leading-tight sm:text-lg">
                      {subtotal >= 499 ? 'You unlocked FREE delivery!' : `You’re ${rupee(499 - subtotal)} away from FREE delivery!`}
                    </strong>
                    <span className="shrink-0 text-xs font-semibold sm:text-sm">{rupee(subtotal)} / ₹499</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Free delivery progress"
                    aria-valuenow={Math.min(subtotal, 499)}
                    aria-valuemax={499}
                    className="mt-3 h-2 rounded-full bg-[#e8dac0]"
                  >
                    <div
                      className="h-full rounded-full bg-linear-to-r from-wine to-[#c99c46] transition-all"
                      style={{ width: `${Math.min(100, (subtotal / 499) * 100)}%` }}
                    />
                  </div>
                </div>

                {cart.map((l, i) => (
                  <article key={`${l.id}-${l.pack[0]}-${l.pack[1]}`} className={`${shell} flex overflow-hidden`}>
                    <button type="button" onClick={() => openProduct(products[l.id])} aria-label={`View ${products[l.id].name}`} className="w-24 shrink-0 sm:w-32">
                      <Photo name={products[l.id].image} className="size-full min-h-24 object-cover sm:min-h-28" />
                    </button>
                    <div className="flex min-w-0 flex-1 flex-col justify-between p-2.5 sm:p-3">
                      <div>
                        <button type="button" className="truncate text-left font-serif text-base font-bold text-wine hover:underline sm:text-[18px]" onClick={() => openProduct(products[l.id])}>
                          {products[l.id].name}
                        </button>
                        <p className="text-xs text-muted">
                          {l.pack[0]} • <span className="text-leaf font-medium">In Stock</span>
                        </p>
                        <div className="mt-1">{price(l.pack)}</div>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-line bg-canvas">
                          <IconButton icon="minus" label="Decrease quantity" onClick={() => qty(i, -1)} plain />
                          <span aria-label="Quantity" className="min-w-6 text-center font-semibold text-wine">
                            {l.q}
                          </span>
                          <IconButton icon="plus" label="Increase quantity" onClick={() => qty(i, 1)} plain />
                        </div>
                        <IconButton icon="trash" label="Remove item" onClick={() => setCart((c) => c.filter((_, j) => i !== j))} plain />
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className={`${shell} grid gap-3 p-4 lg:sticky lg:top-24`}>
                <h2 className={sub}>Bill Details</h2>
                <dl className="grid grid-cols-2 gap-1.5 text-sm">
                  <dt className="text-muted">Price ({count} items)</dt>
                  <dd className="text-right">{rupee(before)}</dd>
                  <dt className="text-muted">Discount</dt>
                  <dd className="text-right font-medium text-leaf">−{rupee(before - subtotal)}</dd>
                  <dt className="text-muted">Delivery Fee</dt>
                  <dd className="text-right font-medium">{delivery ? rupee(delivery) : 'FREE'}</dd>
                  <dt className="mt-2 border-t border-line pt-2.5 text-base font-bold text-wine">To Pay</dt>
                  <dd className="mt-2 border-t border-line pt-2.5 text-right text-lg font-bold text-wine">{rupee(total)}</dd>
                </dl>
                <div>
                  <span className={successBadge}>✓ You save {rupee(before - subtotal + (delivery ? 0 : 40))}</span>
                </div>
                <button type="button" className={`${primary} mt-1 w-full`} onClick={() => go(10)}>
                  Proceed to Checkout <Icon name="arrow" size={18} />
                </button>
              </div>
            </div>
          ) : (
            empty('cart', 'Your cart is empty. Explore our farm-fresh spices to get started.')
          )}
        </div>
      )
      break

    case 10:
      content = (
        <div className="grid gap-4">
          {top('Checkout', <span className={badge}>{count} items</span>)}
          <div className="flex items-center justify-between rounded-xl bg-[#f7ead6] px-2.5 py-2 text-xs text-wine sm:px-4 sm:text-sm">
            <button type="button" className={link} onClick={() => go(9)}>
              ✓ Cart
            </button>
            <strong>② Details</strong>
            <span className="text-muted">③ Confirm</span>
          </div>
          <form id="checkout" onSubmit={confirm} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start xl:grid-cols-[minmax(0,1fr)_400px]">
            <div className="grid gap-4">
              <div className={`${shell} p-4`}>
                <Section name="Delivery Address">
                  <button type="button" className={link} onClick={() => openAddress()}>
                    + Add New
                  </button>
                </Section>
                <div className="mt-2">{addressInputs(deliveryAddr, setDeliveryAddr)}</div>
              </div>

              <fieldset className={`${shell} grid gap-2 p-4`}>
                <legend className="sr-only">Payment method</legend>
                <h2 className={sub}>Payment Method</h2>
                {[
                  ['UPI', 'GPay / PhonePe / Paytm'],
                  ['Cash', 'Pay cash on delivery'],
                  ['Pay on Delivery', 'UPI / Cash at your door'],
                ].map(([v, n]) => (
                  <label
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 transition ${payment === v ? 'border-wine bg-[#f7e8e2]' : 'border-line hover:bg-canvas'}`}
                    key={v}
                  >
                    <input type="radio" name="payment" className="accent-wine" checked={payment === v} onChange={() => setPayment(v)} />
                    <span className="flex-1">
                      <strong className="block text-sm text-wine">{v}</strong>
                      <span className="text-xs text-muted">{n}</span>
                    </span>
                    {v === 'UPI' && <span className={badge}>Recommended</span>}
                  </label>
                ))}
              </fieldset>
            </div>

            <div className="grid gap-3 lg:sticky lg:top-24">
              {summary(cart, delivery, total)}
              <div className="hidden md:block">{orderCta}</div>
            </div>
          </form>
        </div>
      )
      mobileStickyBar = <div className="p-3 md:hidden">{orderCta}</div>
      break

    case 11:
      content = (
        <div className="mx-auto grid max-w-xl gap-4 py-2">
          <div className="relative grid justify-items-center gap-2 pt-3 text-center">
            <span aria-hidden="true" className="absolute top-6 left-[17%] text-3xl text-gold">
              ✦
            </span>
            <span aria-hidden="true" className="absolute top-12 right-[17%] text-2xl text-wine">
              ✧
            </span>
            <div className="grid size-20 place-items-center rounded-full bg-linear-to-br from-[#71a23b] to-[#21683b] text-white ring-8 ring-[#e1ebcb]">
              <Icon name="check" size={48} />
            </div>
            <h1 className={`${title} mt-2`}>Order Placed Successfully!</h1>
            <p className="text-sm text-muted">
              Confirm your order with our team on WhatsApp to schedule fast dispatch.
            </p>
          </div>
          <div className={`${shell} flex flex-wrap items-center justify-between gap-2 bg-[#fcf0d9] p-4`}>
            <div>
              <p className="text-xs font-bold text-gold">ORDER ID</p>
              <button type="button" className={link} onClick={() => void copy(activeOrder.id, 'Order ID copied')}>
                {activeOrder.id} <Icon name="copy" size={16} />
              </button>
            </div>
            <div className="text-left sm:text-right">
              <strong className="text-wine">Delivery in 2–3 days</strong>
              <p className="text-xs text-muted">Expected by {dateIn(3)}</p>
            </div>
          </div>
          {summary(activeOrder.lines, activeOrder.delivery, activeOrder.total)}
          <div className="flex items-center justify-between gap-2">
            <span className={badge}>{activeOrder.payment} selected</span>
            <button type="button" className={link} onClick={() => setDialog('bill')}>
              View Bill <Icon name="right" size={15} />
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-leaf px-4 font-semibold text-white transition hover:bg-[#1b5a39]"
              onClick={() => openWhatsApp(buildOrderMessage(activeOrder, activeOrder.address ?? deliveryAddr))}
            >
              <Icon name="chat" size={18} /> Send on WhatsApp
            </button>
            <button type="button" className={outline} onClick={() => void copy(buildOrderMessage(activeOrder, activeOrder.address ?? deliveryAddr), 'Order details copied')}>
              <Icon name="copy" size={17} /> Copy Summary
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <button type="button" className={primary} onClick={() => track(activeOrder)}>
              Track Order <Icon name="arrow" size={18} />
            </button>
            <button type="button" className={outline} onClick={() => shop()}>
              Continue Shopping <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      )
      break

    case 12:
      content = (
        <div className="mx-auto grid max-w-2xl gap-4">
          {top('Track Order', <span className={badge}>#{activeOrder.id}</span>)}
          <div className="relative overflow-hidden rounded-2xl bg-wine p-5 text-white">
            <Botanical className="pointer-events-none absolute -top-7 -right-1 w-36 text-[#c99c5570]" />
            <p className="text-xs font-semibold tracking-widest text-[#ffdb97]">ESTIMATED DELIVERY</p>
            <h2 className="mt-1 font-serif text-2xl font-bold">
              {activeOrder.stage === 4 ? 'Delivered' : activeOrder.stage === 0 ? `Expected by ${dateIn(3)}` : 'Arriving Tomorrow by 6:00 PM'}
            </h2>
            <div className="mt-2 flex items-center justify-between gap-2 text-sm">
              <span>{activeOrder.stage < 2 ? 'Preparing at Hyderabad Facility' : 'Delivery partner • SRK Express'}</span>
              <a
                href={`tel:+${STORE_PHONE}`}
                aria-label="Call delivery support"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <Icon name="phone" size={18} />
              </a>
            </div>
          </div>
          <div className={`${shell} p-4`}>
            <Section name="Live Tracking" />
            <ol className="mt-1">
              {['Order Placed', 'Packed at Hyderabad Facility', 'Shipped – In Transit', 'Out for Delivery', 'Delivered'].map((t, i) => (
                <li key={t} className="relative flex min-h-12 items-center gap-3 last:min-h-10">
                  {i < 4 && <span className="absolute top-8 -bottom-3 left-3 w-px bg-line" />}
                  <span
                    className={`relative grid size-6 shrink-0 place-items-center rounded-full border text-xs ${i < activeOrder.stage ? 'border-leaf bg-leaf text-white' : i === activeOrder.stage ? 'border-gold bg-[#f7e4bd] text-wine ring-2 ring-[#d6b877]' : 'border-line bg-paper text-muted'}`}
                  >
                    {i < activeOrder.stage ? <Icon name="check" size={14} /> : i === activeOrder.stage ? '●' : '○'}
                  </span>
                  <span className={i === activeOrder.stage ? 'font-semibold text-wine' : 'text-sm text-muted'}>{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className={`${shell} p-4`}>
            <Section name="Order Items" />
            <div className="mt-2 flex flex-wrap gap-2">
              {activeOrder.lines.map((l, i) => (
                <button key={i} type="button" aria-label={`View ${products[l.id].name}`} onClick={() => openProduct(products[l.id])}>
                  <Photo name={products[l.id].image} className="size-16 rounded-xl object-cover" />
                </button>
              ))}
            </div>
            <button type="button" className={`${link} mt-2`} onClick={() => invoice(activeOrder)}>
              Download Invoice <Icon name="arrow" size={16} />
            </button>
          </div>
          <button
            type="button"
            className={`${outline} text-leaf`}
            onClick={() => openWhatsApp(`Hi SRK Traders, I need help with my order #${activeOrder.id}.`)}
          >
            <Icon name="chat" /> Need Help? Chat on WhatsApp
          </button>
        </div>
      )
      break

    case 13:
      content = (
        <div className="mx-auto grid max-w-3xl gap-4">
          <div className="flex items-center justify-between">
            <h1 className={title}>My Profile</h1>
            <div className="flex gap-2">
              <IconButton icon="bell" label="Notifications" onClick={() => setDialog('notifications')} />
              <IconButton icon="settings" label="Settings" onClick={() => setDialog('settings')} />
            </div>
          </div>

          <section className="relative overflow-hidden rounded-2xl border border-[#b78646] bg-wine p-5 text-white">
            <Botanical className="pointer-events-none absolute -top-6 -right-5 w-36 text-[#c99c5570]" />
            <div className="relative flex flex-wrap items-center gap-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-[#e7be70] bg-[#f3d6a0] font-serif text-xl font-bold text-wine">
                {auth
                  ? profile.name
                      .split(' ')
                      .slice(0, 2)
                      .map((x) => x[0])
                      .join('')
                  : 'G'}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-2xl font-bold">{auth ? profile.name : 'Guest Shopper'}</h2>
                <p className="text-sm text-[#ffdb97]">{auth ? '✦ Gold Member' : 'Sign in to save orders & rewards'}</p>
                {auth && (
                  <p className="mt-0.5 text-xs text-[#fff1d8]">
                    {profile.phone} • {profile.email}
                  </p>
                )}
              </div>
              <button
                type="button"
                className={`${outline} w-full rounded-full sm:w-auto`}
                onClick={() => (auth ? setDialog('profile') : go(2))}
              >
                {auth ? 'Edit Profile' : 'Sign In'}
              </button>
            </div>
          </section>

          <div className={`${shell} grid grid-cols-3 divide-x divide-line p-2 text-center text-[11px] text-muted sm:p-3 sm:text-xs`}>
            {[
              [`${12 + orders.length}`, 'Total Orders'],
              [String(addresses.length), 'Saved Addresses'],
              ['₹850', 'Reward Points'],
            ].map(([v, l], i) => (
              <button
                key={l}
                type="button"
                className="grid min-h-12 content-center px-1 transition hover:bg-canvas/60"
                onClick={() => (i === 1 ? go(14) : i === 0 ? setShowOrders((o) => !o) : setDialog('rewards'))}
              >
                <strong className="text-lg text-wine sm:text-xl">{v}</strong>
                <span className="leading-tight">{l}</span>
              </button>
            ))}
          </div>

          <Section name="My Orders">
            <button type="button" className={link} onClick={() => setShowOrders((o) => !o)}>
              {showOrders ? 'Show Less' : 'View All'} <Icon name="right" size={15} />
            </button>
          </Section>

          <div className="grid gap-3 md:grid-cols-2">
            {[...orders, ...oldOrders].slice(0, showOrders ? undefined : 2).map((o) => (
              <article key={o.id} className={`${shell} flex items-center gap-3 p-3`}>
                <Photo name={products[o.lines[0].id].image} className="size-16 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <strong className="text-wine">#{o.id}</strong>
                    <span className={o.stage === 4 ? successBadge : badge}>
                      {o.stage === 4 ? '✓ Delivered' : o.stage === 2 ? 'Shipped' : 'Placed'}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {products[o.lines[0].id].name} • {o.lines.reduce((a, l) => a + l.q, 0)} items
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <strong className="text-base text-wine">{rupee(o.total)}</strong>
                    <button type="button" className={`${o.stage === 4 ? outline : primary} min-h-9! px-3! text-xs`} onClick={() => track(o)}>
                      {o.stage === 4 ? 'View Details' : 'Track Order'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className={shell}>
            {[
              [14, 'pin', 'Saved Addresses'],
              [15, 'box', 'Wholesale Enquiry'],
              [16, 'chat', 'Help & Support'],
              [0, 'share', 'Share SRK Traders App'],
              [2, 'back', auth ? 'Logout' : 'Sign In'],
            ].map(([n, i, l]) => (
              <button
                key={l}
                type="button"
                className="flex min-h-12 w-full items-center gap-3 border-b border-line px-4 text-left text-wine transition last:border-0 hover:bg-canvas/70"
                onClick={() => {
                  if (n === 0) {
                    void share('SRK Traders — Pure Indian Spices', 'Check out SRK Traders for farm-fresh Indian spices!')
                    return
                  }
                  if (n === 2) {
                    setAuth(false)
                    setSent(false)
                    setOtp('')
                  }
                  go(Number(n))
                }}
              >
                <Icon name={String(i)} size={18} />
                <span className="flex-1 font-medium">{l}</span>
                {n === 15 && <span className={badge}>B2B</span>}
                <Icon name="right" size={15} />
              </button>
            ))}
          </div>
          <footer className="pb-2 text-center text-xs text-muted">
            SRK Traders • Pure Spices Since 1998 • Hyderabad, India
          </footer>
        </div>
      )
      break

    case 14:
      content = (
        <div className="mx-auto grid max-w-2xl gap-4">
          {top('Saved Addresses', <button type="button" className={link} onClick={() => openAddress()}>+ Add New</button>)}
          {addresses.map((a, i) => (
            <article key={i} className={`${shell} p-4 ${selectedAddr === i ? 'border-wine!' : ''}`}>
              <label className="flex min-h-10 cursor-pointer items-center gap-2 text-wine">
                <input
                  type="radio"
                  name="delivery-address"
                  checked={i === selectedAddr}
                  className="accent-wine"
                  onChange={() => {
                    setSelectedAddr(i)
                    setDeliveryAddr(a)
                    setToast(`${a.label || 'Address'} set as default`)
                  }}
                />
                <strong>{a.label}</strong>
                {selectedAddr === i && <span className={badge}>Default</span>}
              </label>
              <p className="text-sm">
                <strong>{a.name}</strong> • {a.street}, {a.city} {a.pin}
              </p>
              <p className="text-xs text-muted">{a.phone}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                {i !== selectedAddr && (
                  <button
                    type="button"
                    className={link}
                    onClick={() => {
                      setSelectedAddr(i)
                      setDeliveryAddr(a)
                      setToast(`${a.label || 'Address'} set as default`)
                    }}
                  >
                    Set Default
                  </button>
                )}
                <button type="button" className={link} onClick={() => openAddress(i)}>
                  Edit
                </button>
                <button
                  type="button"
                  className={link}
                  onClick={() => {
                    setAddressEdit(i)
                    setDialog('delete')
                  }}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
          {!addresses.length && <p className={`${shell} p-4 text-muted`}>No addresses saved yet.</p>}
          <button type="button" className={`${primary} w-full`} onClick={() => openAddress()}>
            + Add New Address
          </button>
        </div>
      )
      break

    case 15:
      content = (
        <div className="mx-auto grid max-w-2xl gap-4">
          {top('Wholesale Enquiry', <span className={badge}>B2B</span>)}
          <div className="relative overflow-hidden rounded-2xl bg-wine p-5 text-white">
            <Botanical className="pointer-events-none absolute -top-5 -right-5 w-36 text-[#c99c5570]" />
            <p className="text-xs font-semibold tracking-widest text-[#ffdb97]">PARTNER WITH SRK</p>
            <h2 className="relative mt-1 max-w-md font-serif text-2xl font-bold">
              Direct Farm Rates for Restaurants, Caterers &amp; Retailers
            </h2>
          </div>
          {enquiry && (
            <div role="status" className="grid gap-2 rounded-xl border border-[#b9d9c4] bg-[#e5f1df] p-4 text-sm text-leaf">
              <p className="font-semibold">{enquiry.text}</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-leaf px-3 font-semibold text-white" onClick={() => openWhatsApp(enquiry.message)}>
                  <Icon name="chat" size={16} /> Send via WhatsApp
                </button>
                <button type="button" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-leaf px-3 font-semibold text-leaf" onClick={() => void copy(enquiry.message, 'Enquiry copied')}>
                  <Icon name="copy" size={16} /> Copy Enquiry
                </button>
              </div>
            </div>
          )}
          <form
            className={`${shell} grid gap-3 p-4 md:p-5`}
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              const spices = data.getAll('spices')
              if (!spices.length) {
                setToast('Select at least one spice')
                return
              }
              const business = String(data.get('Business Name'))
              const msg = `Wholesale Enquiry — SRK Traders\nBusiness: ${business}\nContact: ${data.get('Contact Person')}\nPhone: ${data.get('Phone / WhatsApp Number')}\nCity: ${data.get('City')}\nSpices: ${spices.join(', ')}\nEst. Quantity: ${data.get('qty')}\nNotes: ${data.get('notes') || 'None'}`
              setEnquiry({ text: `Enquiry ready for ${business}. Send directly on WhatsApp below!`, message: msg })
              openWhatsApp(msg)
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {['Business Name', 'Contact Person', 'Phone / WhatsApp Number', 'City'].map((f, i) => (
                <Field key={f} label={f}>
                  <input required name={f} type={i === 2 ? 'tel' : 'text'} pattern={i === 2 ? '[+0-9 ]{10,16}' : undefined} className={input} />
                </Field>
              ))}
            </div>
            <fieldset>
              <legend className="mb-1 text-sm font-semibold text-wine">Select Spices</legend>
              <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
                {['Red Chilli', 'Turmeric', 'Garam Masala', 'Whole Spices'].map((x) => (
                  <label key={x} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 text-sm hover:bg-canvas">
                    <input name="spices" type="checkbox" value={x} className="accent-wine" />
                    {x}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field label="Estimated Quantity">
              <select required name="qty" className={input} defaultValue="">
                <option value="" disabled>
                  Select quantity
                </option>
                {['5kg – 25kg', '25kg – 100kg', '100kg+'].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <Field label="Notes (optional)">
              <textarea name="notes" className={`${input} py-2`} rows={2} />
            </Field>
            <button type="submit" className={primary}>
              Submit Bulk Enquiry on WhatsApp <Icon name="arrow" size={17} />
            </button>
          </form>
        </div>
      )
      break

    default:
      content = (
        <div className="mx-auto grid max-w-2xl gap-4">
          {top('Help & Support')}
          <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
            <a href={`tel:+${STORE_PHONE}`} className={`${shell} grid justify-items-center gap-1 p-4 text-center text-wine transition hover:bg-canvas`}>
              <span className="grid size-11 place-items-center rounded-full bg-[#f2e2c4]">
                <Icon name="phone" />
              </span>
              <strong>Call Us</strong>
              <span className="text-xs text-muted">{STORE_PHONE_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() => openWhatsApp('Hi SRK Traders! I have a question about your spices.')}
              className={`${shell} grid justify-items-center gap-1 p-4 text-center text-wine transition hover:bg-canvas`}
            >
              <span className="grid size-11 place-items-center rounded-full bg-[#e5f1df] text-leaf">
                <Icon name="chat" />
              </span>
              <strong>WhatsApp Chat</strong>
              <span className="text-xs text-muted">Replies quickly</span>
            </button>
          </div>
          <Section name="Frequently Asked Questions" />
          <div className="grid gap-2.5">
            {[
              ['Are SRK spices 100% pure with no added colours?', 'Yes. Our spices are carefully sourced and packed without added colours or fillers.'],
              ['How long does delivery take in Hyderabad?', 'Most orders arrive within 2–4 days. Same-day availability depends on your pincode.'],
              ['What is the minimum order for free delivery?', 'Delivery is free at ₹499. A ₹40 fee applies below that threshold.'],
              ['Can I return or replace a damaged pack?', 'Contact support within 7 days with your order number and a photo of the damaged pack.'],
            ].map(([q, a], i) => (
              <section key={q} className={shell}>
                <button
                  type="button"
                  aria-expanded={faq === i}
                  aria-controls={`answer-${i}`}
                  onClick={() => setFaq(faq === i ? null : i)}
                  className="flex min-h-12 w-full items-center justify-between gap-2 p-3.5 text-left font-semibold text-wine"
                >
                  {q}
                  <Icon name={faq === i ? 'minus' : 'plus'} size={16} />
                </button>
                {faq === i && (
                  <p id={`answer-${i}`} className="px-3.5 pb-3.5 text-sm text-muted">
                    {a}
                  </p>
                )}
              </section>
            ))}
          </div>
          <div className={`${shell} p-4 text-center`}>
            <p className="font-semibold text-leaf">✓ FSSAI Certified</p>
            <a className={link} href={`mailto:${STORE_EMAIL}`}>
              <Icon name="mail" size={16} /> {STORE_EMAIL}
            </a>
          </div>
        </div>
      )
  }

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-[radial-gradient(ellipse_at_top,#fffaf1_10%,#f5e9d5_72%,#eee0c9)]">
      {/* Persistent Top App Header */}
      {screen !== 1 && (
        <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/95 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 md:h-16 md:gap-3 lg:px-8">
            {brand(false)}

            {/* Desktop / Tablet Nav */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 md:flex lg:gap-1">
              {[
                [3, 'Home'],
                [4, 'Shop'],
                [15, 'Wholesale'],
                [16, 'Support'],
              ].map(([n, label]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => (n === 4 ? shop() : go(Number(n)))}
                  aria-current={screen === n ? 'page' : undefined}
                  className={`rounded-full px-2.5 py-1.5 text-sm font-medium transition lg:px-3.5 lg:py-2 ${screen === n ? 'bg-[#f4e5df] font-semibold text-wine' : 'text-ink hover:bg-canvas hover:text-wine'}`}
                >
                  {label}
                </button>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <IconButton icon="search" label="Search spices" onClick={() => search(query)} />
              <div className="hidden lg:block">
                <IconButton
                  icon="share"
                  label="Share app"
                  onClick={() => void share('SRK Traders — Pure Indian Spices', 'Order farm-fresh Indian spices from SRK Traders!')}
                />
              </div>
              <div className="hidden md:block">
                <IconButton icon="heart" label={`Wishlist, ${saved.length} items`} count={saved.length} onClick={() => go(8)} />
              </div>
              {cartButton}
              <div className="hidden md:block">
                <IconButton icon="user" label="Profile" active={screen === 13} onClick={() => go(13)} />
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-3 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:px-5 sm:pt-5 lg:px-8 lg:pt-6 md:pb-12">
        <div key={screen} className="min-w-0 animate-enter">
          {content}
        </div>
      </main>

      {/* Desktop Footer */}
      {screen !== 1 && (
        <footer className="hidden border-t border-line bg-paper/70 md:block">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-xs text-muted lg:px-8">
            <div className="flex items-center gap-2">
              <Crest size={28} />
              <span className="font-serif text-sm font-bold text-wine">SRK Traders</span>
              <span>• Pure Indian Spices Since 1998 • Hyderabad</span>
            </div>
            <div className="flex items-center gap-4">
              <button type="button" className="hover:text-wine" onClick={() => shop()}>
                Shop
              </button>
              <button type="button" className="hover:text-wine" onClick={() => go(15)}>
                Wholesale
              </button>
              <button type="button" className="hover:text-wine" onClick={() => go(16)}>
                Support
              </button>
              <button type="button" className="hover:text-wine" onClick={() => void share('SRK Traders — Pure Indian Spices', 'Order farm-fresh Indian spices!')}>
                Share App
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Sticky CTA (Product Detail / Checkout) */}
      {mobileStickyBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
          {mobileStickyBar}
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      {!mobileStickyBar && screen !== 1 && [3, 4, 6, 8, 9, 13].includes(screen) && (
        <nav
          aria-label="Main navigation"
          className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-paper/95 px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_18px_#69361510] backdrop-blur-md md:hidden"
        >
          {navItems.map(([n, label, icon]) => (
            <button
              key={n}
              type="button"
              onClick={() => (n === 4 ? shop() : go(n))}
              aria-current={screen === n ? 'page' : undefined}
              className={`relative my-1 flex min-h-13 flex-col items-center justify-center gap-0.5 rounded-xl font-medium ${screen === n ? 'bg-[#f4e5df] text-wine' : 'text-muted hover:bg-canvas'}`}
            >
              <span className="relative">
                <Icon name={icon} size={19} />
                {n === 9 && count > 0 && (
                  <span className="absolute -top-1 -right-3 rounded-full bg-wine px-1 text-[10px] leading-4 text-white">{count}</span>
                )}
              </span>
              <span className="text-[11px]">{label}</span>
            </button>
          ))}
        </nav>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          key={toast}
          className="pointer-events-none fixed inset-x-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-sm animate-enter rounded-xl bg-[#3f1c19] px-4 py-2.5 text-center text-sm font-medium text-white shadow-xl md:bottom-6"
        >
          {toast}
        </div>
      )}

      {/* Modals */}
      {dialog === 'filter' && (
        <Modal label="Filter & Sort" close={() => setDialog('')}>
          <div className="flex items-center justify-between">
            <strong className="text-wine">Sort By</strong>
            <button type="button" className={link} onClick={() => setDraft(emptyFilter)}>
              Reset All
            </button>
          </div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {sorts.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setDraft((d) => ({ ...d, sort: s }))}
                aria-pressed={draft.sort === s}
                className={`${draft.sort === s ? primary : outline} min-h-9! px-3! text-xs`}
              >
                {s}
              </button>
            ))}
          </div>
          <fieldset className="mt-4 border-t border-line pt-3">
            <legend className="text-sm font-semibold text-wine">Spice Category</legend>
            <div className="grid grid-cols-2 gap-x-2">
              {categories.map((c) => (
                <label key={c} className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={draft.cats.includes(c)} className="accent-wine" onChange={() => setDraft((d) => ({ ...d, cats: toggle(d.cats, c) }))} />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-3">
            <legend className="mb-1.5 text-sm font-semibold text-wine">Pack Weight</legend>
            <div className="flex flex-wrap gap-1.5">
              {['50g', '100g', '200g', '250g', '500g', '1kg'].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, weights: toggle(d.weights, w) }))}
                  aria-pressed={draft.weights.includes(w)}
                  className={`${draft.weights.includes(w) ? primary : outline} min-h-9! px-3! text-xs`}
                >
                  {w}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="mt-4 grid gap-1 text-sm font-semibold text-wine">
            Price Range: ₹50 — {rupee(draft.max)}
            <input type="range" min={50} max={1000} step={10} value={draft.max} onChange={(e) => setDraft((d) => ({ ...d, max: Number(e.target.value) }))} className="h-9 w-full accent-wine" />
          </label>
          <div className="sticky bottom-0 mt-3 grid grid-cols-[1fr_2fr] gap-2 bg-canvas py-2">
            <button type="button" className={outline} onClick={() => setDraft(emptyFilter)}>
              Clear
            </button>
            <button
              type="button"
              className={primary}
              onClick={() => {
                setFilter(draft)
                setDialog('')
              }}
            >
              Apply Filters ({matches(draft, screen === 6 ? query : '').length})
            </button>
          </div>
        </Modal>
      )}

      {dialog === 'address' && (
        <Modal label={addressEdit < 0 ? 'Add New Address' : 'Edit Address'} close={() => setDialog('')}>
          <form
            className="mt-2 grid gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              setAddresses((a) => (addressEdit < 0 ? [...a, editingAddress] : a.map((x, i) => (i === addressEdit ? editingAddress : x))))
              if (screen === 10 || selectedAddr === addressEdit || !addresses.length) {
                setDeliveryAddr(editingAddress)
                if (screen === 10 || !addresses.length) setSelectedAddr(addressEdit < 0 ? addresses.length : addressEdit)
              }
              setDialog('')
              setToast('Address saved')
            }}
          >
            {addressInputs(editingAddress, setEditingAddress, true)}
            <button type="submit" className={primary}>
              Save Address
            </button>
          </form>
        </Modal>
      )}

      {dialog === 'delete' && (
        <Modal label="Delete Address?" close={() => setDialog('')}>
          <p className="mb-4 text-sm text-muted">Remove this address from your saved list?</p>
          <div className="flex gap-2">
            <button type="button" className={outline} onClick={() => setDialog('')}>
              Cancel
            </button>
            <button
              type="button"
              className={primary}
              onClick={() => {
                const rest = addresses.filter((_, i) => i !== addressEdit)
                const next = addressEdit === selectedAddr ? 0 : addressEdit < selectedAddr ? selectedAddr - 1 : selectedAddr
                setAddresses(rest)
                setSelectedAddr(next)
                setDeliveryAddr(rest[next] ?? blankAddress)
                setDialog('')
                setToast('Address deleted')
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}

      {dialog === 'profile' && (
        <Modal label="Edit Profile" close={() => setDialog('')}>
          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              const d = new FormData(e.currentTarget)
              setProfile({ name: String(d.get('name')), phone: String(d.get('phone')), email: String(d.get('email')) })
              setDialog('')
              setToast('Profile updated')
            }}
          >
            {(['name', 'phone', 'email'] as const).map((k) => (
              <Field label={k[0].toUpperCase() + k.slice(1)} key={k}>
                <input name={k} defaultValue={profile[k]} required type={k === 'email' ? 'email' : k === 'phone' ? 'tel' : 'text'} className={input} />
              </Field>
            ))}
            <button type="submit" className={primary}>
              Save Profile
            </button>
          </form>
        </Modal>
      )}

      {dialog === 'bill' && (
        <Modal label={`Bill • ${activeOrder.id}`} close={() => setDialog('')}>
          {summary(activeOrder.lines, activeOrder.delivery, activeOrder.total)}
          <button type="button" className={`${primary} mt-3 w-full`} onClick={() => invoice(activeOrder)}>
            Download Invoice
          </button>
        </Modal>
      )}

      {dialog === 'settings' && (
        <Modal label="App Settings" close={() => setDialog('')}>
          <p className="mb-4 text-sm text-muted">
            Your cart, wishlist, saved addresses, and orders are stored locally in your browser.
          </p>
          <div className="grid gap-2">
            <button type="button" className={outline} onClick={() => { setDialog(''); go(1) }}>
              View Splash Screen
            </button>
            <button type="button" className={primary} onClick={resetAllData}>
              Reset App Data
            </button>
          </div>
        </Modal>
      )}

      {dialog === 'notifications' && (
        <Modal label="Notifications" close={() => setDialog('')}>
          <p className="text-sm text-muted">
            {orders.length ? `Your order #${orders[0].id} is ready — track it or confirm via WhatsApp.` : 'No new notifications right now.'}
          </p>
          {orders.length > 0 && (
            <button type="button" className={`${link} mt-2`} onClick={() => track(orders[0])}>
              Track latest order
            </button>
          )}
        </Modal>
      )}

      {dialog === 'rewards' && (
        <Modal label="Gold Member Rewards" close={() => setDialog('')}>
          <p className="text-sm text-muted">
            You have <strong className="text-wine">₹850</strong> in reward points available for upcoming orders. Mention your registered number on WhatsApp when ordering.
          </p>
        </Modal>
      )}

      {dialog === 'contact' && (
        <Modal label="Contact SRK Traders" close={() => setDialog('')}>
          <p className="mb-3 text-sm text-muted">Reach our Hyderabad team directly for orders, delivery updates, or bulk rates.</p>
          <div className="grid gap-2">
            <button type="button" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-leaf px-4 font-semibold text-white" onClick={() => openWhatsApp('Hi SRK Traders! I need assistance.')}>
              <Icon name="chat" size={18} /> Chat on WhatsApp
            </button>
            <a className={outline} href={`tel:+${STORE_PHONE}`}>
              <Icon name="phone" size={18} /> Call {STORE_PHONE_DISPLAY}
            </a>
            <a className={outline} href={`mailto:${STORE_EMAIL}`}>
              <Icon name="mail" size={18} /> Email {STORE_EMAIL}
            </a>
          </div>
        </Modal>
      )}
    </div>
  )
}
