import {
  Clock,
  GraduationCap,
  Monitor,
  BriefcaseBusiness,
  Award,
  Layers,
  House,
  BookMarked,
  ClipboardList,
  Phone,
  Pause,
  Play,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  X,
} from 'lucide-react'

const icons = {
  time: Clock,
  cap: GraduationCap,
  it: Monitor,
  business: BriefcaseBusiness,
  award: Award,
  layers: Layers,
  home: House,
  study: BookMarked,
  admissions: ClipboardList,
  contact: Phone,
  pause: Pause,
  play: Play,
  filters: SlidersHorizontal,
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
  compare: Columns2,
  top: ArrowUp,
  book: BookOpen,
}

export function Icon({ name }: { name: keyof typeof icons }) {
  const Glyph = icons[name]
  return (
    <Glyph
      data-icon={name}
      aria-hidden="true"
      size="1.28em"
      strokeWidth={1.8}
      className="shrink-0"
    />
  )
}
