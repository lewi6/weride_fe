import type { Transition } from "motion/react"

/**
 * Shared YouRide motion curves and spring presets aligned with DESIGN.md.
 * Only GPU-composited properties (transform, opacity, SVG pathLength) are animated.
 */
export const YOURIDE_EASE = [0.2, 0.8, 0.2, 1] as const

export const YOURIDE_SPRING: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.9,
}

export const YOURIDE_GENTLE_SPRING: Transition = {
  type: "spring",
  stiffness: 240,
  damping: 28,
}

export const YOURIDE_FAST_TRANSITION: Transition = {
  duration: 0.22,
  ease: YOURIDE_EASE,
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const

export type JourneyTrack = "both" | "people" | "goods"

export interface JourneyStep {
  id: string
  number: string
  eyebrow: string
  title: string
  description: string
  track: JourneyTrack
  highlight: string
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: "corridor",
    number: "01",
    eyebrow: "Route & track",
    title: "Pick your corridor — seats, parcels, or both",
    description:
      "Search daily departures linking Kigali with Musanze, Huye, Rubavu, and Rwamagana. Switch cleanly between passenger seats, trunk cargo, or combined trips.",
    track: "both",
    highlight: "4 active Rwanda corridors",
  },
  {
    id: "driver",
    number: "02",
    eyebrow: "Verified trust",
    title: "Match with an ID-verified intercity driver",
    description:
      "Review real driver ratings, vehicle details, license plate numbers, and verified National ID & Driving License status before committing a franc.",
    track: "people",
    highlight: "National ID + License checked",
  },
  {
    id: "reserve",
    number: "03",
    eyebrow: "Instant clarity",
    title: "Lock in seats or trunk kilograms in seconds",
    description:
      "See exact RWF per seat and RWF per kg up front. Capacity updates atomically the moment you book, so your seat or parcel slot is genuinely held.",
    track: "goods",
    highlight: "Live seat & kg availability",
  },
  {
    id: "handoff",
    number: "04",
    eyebrow: "Smooth departure",
    title: "Meet at clear city hubs & settle via MoMo",
    description:
      "Coordinate effortlessly at familiar pickup points like Nyabugogo, Remera, or Musanze Centre and complete payment with MTN MoMo or Airtel Money.",
    track: "both",
    highlight: "MTN MoMo · Airtel Money",
  },
]

export interface TrackMetricCard {
  id: string
  value: string
  unit: string
  headline: string
  detail: string
  tone: "teal" | "petrol" | "tangerine"
}

export const TRACK_METRICS: TrackMetricCard[] = [
  {
    id: "seats",
    value: "3,500",
    unit: "RWF / seat",
    headline: "Fair shared seats",
    detail:
      "Ride comfortably between Kigali and Musanze or Huye with verified everyday drivers.",
    tone: "teal",
  },
  {
    id: "dual-track",
    value: "2-in-1",
    unit: "Seats + Trunk",
    headline: "One trip, zero wasted space",
    detail:
      "Drivers earn from open passenger seats and spare trunk capacity on the very same corridor.",
    tone: "petrol",
  },
  {
    id: "parcels",
    value: "500",
    unit: "RWF / kg",
    headline: "Same-day parcel delivery",
    detail:
      "Send documents, fresh groceries, or small boxes directly to city hubs without overnight delays.",
    tone: "tangerine",
  },
]

export interface CorridorProofCard {
  id: string
  author: string
  role: string
  corridor: string
  rating: number
  title: string
  quote: string
  tone: "card" | "teal" | "petrol" | "tangerine"
  column: "left" | "right"
}

export const CORRIDOR_PROOF_CARDS: CorridorProofCard[] = [
  {
    id: "claire",
    author: "Claire U.",
    role: "Weekly commuter",
    corridor: "Kigali → Huye",
    rating: 5,
    title: "Booked a morning seat in 30 seconds",
    quote:
      "Knowing the exact Nyabugogo pickup time, vehicle plate, and verified driver made my campus trip completely stress-free.",
    tone: "teal",
    column: "left",
  },
  {
    id: "jean-paul",
    author: "Jean-Paul N.",
    role: "Small business owner",
    corridor: "Kigali → Musanze",
    rating: 5,
    title: "Same-day parcels without the guesswork",
    quote:
      "I send bakery supplies and documents up north every week. Paying 500 RWF/kg directly with a verified driver beats waiting for overnight couriers.",
    tone: "card",
    column: "right",
  },
  {
    id: "eric",
    author: "Eric M.",
    role: "Verified driver · RAD 412 C",
    corridor: "Kigali ↔ Rubavu",
    rating: 5,
    title: "Every drive covers my fuel and more",
    quote:
      "Posting three seats plus 20 kg of trunk room takes less than a minute, and riders settle cleanly on MTN MoMo.",
    tone: "petrol",
    column: "left",
  },
  {
    id: "aline",
    author: "Aline M.",
    role: "Parcel sender",
    corridor: "Kigali → Rwamagana",
    rating: 5,
    title: "Clear pricing before you ever tap reserve",
    quote:
      "No back-and-forth bargaining — accepted goods tags and exact per-kg pricing show right on the trip card.",
    tone: "tangerine",
    column: "right",
  },
]

export interface YouRideFaqItem {
  id: string
  question: string
  answer: string
}

export const YOURIDE_FAQS: YouRideFaqItem[] = [
  {
    id: "verification",
    question: "How does YouRide verify intercity drivers?",
    answer:
      "Every driver submits their Rwanda National ID, Driving License, vehicle make/model, and license plate during onboarding. Verified profiles display a Lake Kivu Teal badge on every trip card.",
  },
  {
    id: "dual-track",
    question: "Can I book a seat and send a parcel on the same departure?",
    answer:
      "Yes. Trips marked with both seat and kg badges carry passengers and trunk cargo together. Switch the top mode bar to Both, People Only, or Goods Only to filter instantly.",
  },
  {
    id: "parcels",
    question: "What types of parcels are accepted in driver trunks?",
    answer:
      "Each driver explicitly lists what fits safely in their vehicle — such as Documents, Small Parcels, Groceries, Electronics, or Luggage — along with remaining weight capacity in kilograms.",
  },
  {
    id: "payments",
    question: "How do riders and senders pay drivers?",
    answer:
      "Total fares are calculated transparently in RWF before booking. Drivers configure their preferred payout channel (MTN MoMo or Airtel Money) so handoff at departure hubs stays cashless and quick.",
  },
  {
    id: "posting",
    question: "How quickly can I start posting my own rides?",
    answer:
      "Complete the 3-step driver onboarding in under two minutes, then use Post a Ride to publish your corridor, pickup stops, seat fare, and trunk parcel rate straight to the live feed.",
  },
]

/**
 * Maps a normalized scroll progress (0..1) into a clamped step index (0..stepCount-1).
 */
export function getActiveJourneyStepIndex(
  progress: number,
  stepCount: number
): number {
  if (stepCount <= 1) return 0
  const clamped = Math.min(Math.max(progress, 0), 0.9999)
  return Math.min(stepCount - 1, Math.floor(clamped * stepCount))
}

/**
 * Computes each word's scroll illumination [start, end] range within [0, 1].
 */
export function getWordRevealRange(
  index: number,
  total: number
): [number, number] {
  if (total <= 1) return [0, 1]
  const safeIndex = Math.min(Math.max(index, 0), total - 1)
  const step = 1 / total
  const start = safeIndex * step * 0.85
  const end = Math.min(1, start + Math.max(step * 1.4, 0.12))
  return [Number(start.toFixed(4)), Number(end.toFixed(4))]
}
