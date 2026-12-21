import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Columns2,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  X,
} from 'lucide-react'

const icons = {
  arrow: ArrowRight,
  up: ArrowUpRight,
  search: Search,
  menu: Menu,
  close: X,
  down: ChevronDown,
  prev: ChevronLeft,
  next: ChevronRight,
  pin: MapPin,
  mail: Mail,
  chat: MessageCircle,
  cap: GraduationCap,
  time: Clock,
  compare: Columns2,
  check: Check,
  book: BookOpen,
}

export function Icon({ name }: { name: keyof typeof icons }) {
  const Glyph = icons[name]
  return <Glyph aria-hidden="true" size="1.28em" strokeWidth={1.8} className="shrink-0" />
}
