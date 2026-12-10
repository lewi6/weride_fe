import { useRef, useState } from "react"
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Package,
  PackageCheck,
  PlusCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
} from "lucide-react"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  CORRIDOR_PROOF_CARDS,
  getActiveJourneyStepIndex,
  getWordRevealRange,
  JOURNEY_STEPS,
  TRACK_METRICS,
  VIEWPORT_ONCE,
  YOURIDE_EASE,
  YOURIDE_FAQS,
  YOURIDE_GENTLE_SPRING,
  YOURIDE_SPRING,
  type JourneyStep,
} from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface JourneyShowcaseProps {
  onJumpToSearch: () => void
  onGoToPostRide: () => void
  onGoToDriverOnboarding: () => void
}

const STATEMENT_WORDS = [
  "Kigali",
  "to",
  "Musanze,",
  "Huye,",
  "or",
  "Rubavu",
  "—",
  "seats",
  "and",
  "parcels",
  "moving",
  "together,",
  "effortlessly.",
]

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const [start, end] = getWordRevealRange(index, total)
  const opacity = useTransform(progress, [start, end], [0.18, 1])
  const y = useTransform(progress, [start, end], [6, 0])

  const isSeatWord = word === "seats"
  const isParcelWord = word === "parcels"

  return (
    <motion.span
      style={{ opacity, y }}
      className={cn(
        "mr-[0.26em] inline-block will-change-transform",
        isSeatWord && "text-forest",
        isParcelWord && "text-terracotta"
      )}
    >
      {word}
    </motion.span>
  )
}

/**
 * 1. Scroll-Revealed Editorial Statement + Animated Route Drawing SVG
 * Inspired by Fruitful's progressive scroll-illuminated headline and peeking cards.
 */
function ScrollRevealStatement() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.45"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  const pathLength = useTransform(smoothProgress, [0.05, 0.85], [0, 1])
  const destScale = useTransform(smoothProgress, [0.72, 0.92], [0.5, 1])
  const leftCardY = useTransform(smoothProgress, [0, 1], [34, -8])
  const leftCardRotate = useTransform(smoothProgress, [0, 1], [-4, -1])
  const rightCardY = useTransform(smoothProgress, [0, 1], [46, -12])
  const rightCardRotate = useTransform(smoothProgress, [0, 1], [4.5, 1.2])

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-label="YouRide intercity journey overview"
      className="relative overflow-hidden border-t border-border bg-card py-20 sm:py-28"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 text-center sm:px-6 lg:px-8">
        {/* Scroll-Scrubbed YouRide Corridor Path */}
        <div className="flex w-full max-w-md flex-col items-center gap-2">
          <div className="flex w-full items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-forest">
              <span className="size-2 rounded-full bg-forest" />
              Kigali · Nyabugogo
            </span>
            <span className="inline-flex items-center gap-1.5 text-terracotta">
              Musanze · Huye · Rubavu
              <span className="size-2 rounded-full bg-terracotta" />
            </span>
          </div>

          <svg
            viewBox="0 0 420 56"
            fill="none"
            className="h-12 w-full"
            aria-hidden="true"
          >
            {/* Subtle guide track */}
            <path
              d="M 14 38 C 110 8, 175 48, 255 22 C 315 4, 365 34, 406 20"
              stroke="var(--border)"
              strokeWidth="2.5"
              strokeDasharray="5 6"
              strokeLinecap="round"
            />
            {/* Scroll-drawn route curve */}
            <motion.path
              d="M 14 38 C 110 8, 175 48, 255 22 C 315 4, 365 34, 406 20"
              stroke="url(#youride-route-gradient)"
              strokeWidth="3.2"
              strokeLinecap="round"
              style={{ pathLength }}
            />
            <circle cx="14" cy="38" r="6" fill="var(--forest)" />
            <circle cx="14" cy="38" r="2.5" fill="var(--card)" />
            <motion.g style={{ scale: destScale, transformOrigin: "406px 20px" }}>
              <circle cx="406" cy="20" r="6.5" fill="var(--terracotta)" />
              <circle cx="406" cy="20" r="2.5" fill="var(--card)" />
            </motion.g>
            <defs>
              <linearGradient
                id="youride-route-gradient"
                x1="14"
                y1="28"
                x2="406"
                y2="28"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0F766E" />
                <stop offset="52%" stopColor="#0F3D4C" />
                <stop offset="100%" stopColor="#C2410C" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Progressive Word-by-Word Scroll Reveal */}
        <h2 className="max-w-4xl font-heading text-3xl leading-[1.15] font-bold tracking-tight text-ink sm:text-5xl">
          {STATEMENT_WORDS.map((word, idx) => (
            <ScrollWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              total={STATEMENT_WORDS.length}
              progress={smoothProgress}
            />
          ))}
        </h2>

        {/* Peeking Floating Dual-Track Preview Cards */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <motion.div
            style={{ y: leftCardY, rotate: leftCardRotate }}
            className="flex items-center gap-3 rounded-2xl border border-sage-border bg-sage-muted px-4 py-3 text-left shadow-xs will-change-transform"
          >
            <div className="flex size-9 items-center justify-center rounded-xl bg-forest text-primary-foreground">
              <Users className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="tabular-nums-tight font-heading text-sm font-bold text-ink">
                3 seats · 3,500 RWF
              </span>
              <span className="text-xs text-muted-text">
                Shared intercity ride
              </span>
            </div>
          </motion.div>

          <motion.div
            style={{ y: rightCardY, rotate: rightCardRotate }}
            className="flex items-center gap-3 rounded-2xl border border-terracotta-border bg-terracotta-tint px-4 py-3 text-left shadow-xs will-change-transform"
          >
            <div className="flex size-9 items-center justify-center rounded-xl bg-terracotta text-goods-foreground">
              <Package className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="tabular-nums-tight font-heading text-sm font-bold text-ink">
                25 kg · 500 RWF / kg
              </span>
              <span className="text-xs text-muted-text">
                Same-day trunk delivery
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/**
 * Interactive-style live YouRide product previews rendered inside the sticky journey stage.
 */
function JourneyVisualScene({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <div className="flex items-center justify-between">
          <Badge className="h-6 rounded-full bg-brand-anchor px-3 text-xs font-semibold text-on-brand-anchor">
            Step 01 · Corridor Search
          </Badge>
          <span className="text-xs font-medium text-muted-text">
            Today · 08:30
          </span>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-sage-border bg-sage-muted px-3 py-2.5">
              <MapPin className="size-4 shrink-0 text-forest" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold tracking-wider text-muted-text uppercase">
                  From
                </span>
                <span className="font-heading text-sm font-bold text-ink">
                  Kigali
                </span>
              </div>
            </div>
            <ArrowRight className="size-4 text-muted-text" />
            <div className="flex items-center gap-2 rounded-xl border border-terracotta-border bg-terracotta-tint px-3 py-2.5">
              <MapPin className="size-4 shrink-0 text-terracotta" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold tracking-wider text-muted-text uppercase">
                  To
                </span>
                <span className="font-heading text-sm font-bold text-ink">
                  Musanze
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-cream p-1 ring-1 ring-border">
            <div className="rounded-lg bg-brand-anchor px-2 py-1.5 text-center text-xs font-semibold text-on-brand-anchor">
              Both
            </div>
            <div className="rounded-lg px-2 py-1.5 text-center text-xs font-semibold text-muted-text">
              Seats
            </div>
            <div className="rounded-lg px-2 py-1.5 text-center text-xs font-semibold text-muted-text">
              Parcels
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["Kigali → Musanze", "Kigali → Huye", "Kigali → Rubavu"].map(
              (corridor, i) => (
                <span
                  key={corridor}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs font-medium",
                    i === 0
                      ? "border-sage-border bg-sage text-forest"
                      : "border-border bg-cream text-muted-text"
                  )}
                >
                  {corridor}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    )
  }

  if (stepIndex === 1) {
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <div className="flex items-center justify-between">
          <Badge className="h-6 rounded-full bg-sage px-3 text-xs font-semibold text-forest">
            Step 02 · Driver Trust
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest">
            <ShieldCheck className="size-3.5" />
            Verified profile
          </span>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs">
          <div className="flex items-center gap-3.5">
            <Avatar className="size-12 border-2 border-sage-border">
              <AvatarFallback className="bg-forest font-heading text-sm font-bold text-primary-foreground">
                EM
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-base font-bold text-ink">
                  Eric M.
                </span>
                <BadgeCheck className="size-4 text-forest" />
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-terracotta-soft px-2 py-0.5 text-xs font-semibold text-terracotta">
                  <Star className="size-3 fill-terracotta text-terracotta" />
                  4.9
                </span>
              </div>
              <span className="text-xs text-muted-text">
                Toyota Corolla ·{" "}
                <span className="font-mono font-semibold text-ink-secondary">
                  RAD 412 C
                </span>
              </span>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="flex items-center gap-2 rounded-xl border border-sage-border bg-sage-muted px-3 py-2.5 font-semibold text-forest">
              <CheckCircle2 className="size-4 shrink-0" />
              National ID Verified
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-sage-border bg-sage-muted px-3 py-2.5 font-semibold text-forest">
              <CheckCircle2 className="size-4 shrink-0" />
              Driving License OK
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (stepIndex === 2) {
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <div className="flex items-center justify-between">
          <Badge className="h-6 rounded-full bg-terracotta-soft px-3 text-xs font-semibold text-terracotta">
            Step 03 · Live Capacity
          </Badge>
          <span className="tabular-nums-tight text-xs font-medium text-muted-text">
            08:30 → 10:45 · 2h 15m
          </span>
        </div>

        <div className="flex flex-col gap-3.5 rounded-2xl border border-border bg-card p-5 shadow-xs">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-sage-border bg-sage-muted p-3.5">
            <div className="flex items-center gap-2.5">
              <Users className="size-4 text-forest" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-ink">
                  Passenger seats
                </span>
                <span className="text-xs text-muted-text">
                  2 selected · 3 open
                </span>
              </div>
            </div>
            <span className="tabular-nums-tight font-heading text-base font-bold text-forest">
              7,000 RWF
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-terracotta-border bg-terracotta-tint p-3.5">
            <div className="flex items-center gap-2.5">
              <Package className="size-4 text-terracotta" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-ink">
                  Trunk parcel slot
                </span>
                <span className="text-xs text-muted-text">
                  10 kg selected · 25 kg open
                </span>
              </div>
            </div>
            <span className="tabular-nums-tight font-heading text-base font-bold text-terracotta">
              5,000 RWF
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-cream px-3 py-2 text-xs">
            <PackageCheck className="size-3.5 text-terracotta" />
            <span className="font-medium text-muted-text">Accepts:</span>
            {["Documents", "Small Parcels", "Groceries"].map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="h-5 rounded-md border-terracotta-border bg-card px-2 text-xs font-normal text-ink"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center justify-between">
        <Badge className="h-6 rounded-full bg-brand-anchor px-3 text-xs font-semibold text-on-brand-anchor">
          Step 04 · Confirmed Handoff
        </Badge>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest">
          <Smartphone className="size-3.5" />
          MTN MoMo ready
        </span>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-sage-border bg-card p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-sage text-forest">
            <CheckCircle2 className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-base font-bold text-ink">
              Reservation confirmed
            </span>
            <span className="text-xs text-muted-text">
              Meet Eric M. at Nyabugogo Park · 08:20
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-xl bg-cream p-3.5 text-xs">
          <span className="text-muted-text">Corridor</span>
          <span className="text-right font-semibold text-ink">
            Kigali → Musanze
          </span>
          <span className="text-muted-text">Vehicle</span>
          <span className="text-right font-mono font-semibold text-ink-secondary">
            RAD 412 C
          </span>
          <span className="text-muted-text">Total via MoMo</span>
          <span className="tabular-nums-tight text-right font-heading text-sm font-bold text-forest">
            12,000 RWF
          </span>
        </div>
      </div>
    </div>
  )
}

/**
 * 2. Fruitful-Inspired Sticky Split-Screen "How It Works" Progress Journey
 */
function UserJourneySection({
  onJumpToSearch,
  onGoToDriverOnboarding,
}: {
  onJumpToSearch: () => void
  onGoToDriverOnboarding: () => void
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = getActiveJourneyStepIndex(latest, JOURNEY_STEPS.length)
    setActiveStep((prev) => (prev === nextIdx ? prev : nextIdx))
  })

  function handleSelectStep(index: number) {
    setActiveStep(index)
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    const targetProgress =
      JOURNEY_STEPS.length > 1
        ? (index + 0.25) / JOURNEY_STEPS.length
        : 0
    const targetY =
      window.scrollY + rect.top + totalScrollable * Math.min(targetProgress, 0.96)
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }

  return (
    <section
      aria-label="How YouRide works step by step"
      className="border-t border-border bg-cream"
    >
      {/* Desktop Sticky Scroll Journey */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: `${JOURNEY_STEPS.length * 72}vh` }}
      >
        <div className="sticky top-14 flex min-h-[calc(100vh-3.5rem)] items-center">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] items-center gap-12 px-8 py-12">
            {/* Left Sticky Narrative & Progress Rail */}
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold tracking-wider text-forest uppercase">
                  How YouRide works
                </span>
                <h2 className="font-heading text-4xl leading-[1.12] font-bold tracking-tight text-ink">
                  Progress from hub to destination.
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-muted-text">
                  Scroll through a typical intercity trip — clear fares,
                  verified drivers, and cashless handoff in four calm steps.
                </p>
              </div>

              {/* Vertical Progress Rail + Steps */}
              <div className="relative flex flex-col gap-2 pl-6">
                {/* Base hairline */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-1.5 w-0.5 rounded-full bg-border"
                />
                {/* Live spring-scrubbed Teal progress line */}
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: smoothProgress, transformOrigin: "top" }}
                  className="absolute top-2 bottom-2 left-1.5 w-0.5 rounded-full bg-forest"
                />

                {JOURNEY_STEPS.map((step: JourneyStep, index: number) => {
                  const isActive = index === activeStep
                  const isPast = index < activeStep
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleSelectStep(index)}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "group relative flex cursor-pointer flex-col gap-1.5 rounded-2xl px-4 py-3.5 text-left transition-colors",
                        isActive
                          ? "bg-card ring-1 ring-border"
                          : "hover:bg-card/60"
                      )}
                    >
                      {/* Step dot indicator on rail */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-5 -left-[22px] size-2.5 rounded-full border-2 transition-colors",
                          isActive
                            ? step.track === "goods"
                              ? "border-terracotta bg-terracotta"
                              : "border-forest bg-forest"
                            : isPast
                              ? "border-forest bg-sage"
                              : "border-border-strong bg-cream"
                        )}
                      />

                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "tabular-nums-tight font-mono text-xs font-semibold",
                            isActive
                              ? step.track === "goods"
                                ? "text-terracotta"
                                : "text-forest"
                              : "text-muted-text"
                          )}
                        >
                          {step.number}
                        </span>
                        <span className="text-xs font-semibold tracking-wider text-muted-text uppercase">
                          {step.eyebrow}
                        </span>
                      </div>

                      <span
                        className={cn(
                          "font-heading text-base font-bold transition-colors",
                          isActive ? "text-ink" : "text-ink-secondary/75"
                        )}
                      >
                        {step.title}
                      </span>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            key="desc"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: YOURIDE_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-1 text-sm leading-relaxed text-muted-text">
                              {step.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  )
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button
                  type="button"
                  onClick={onJumpToSearch}
                  className="yr-btn h-10 rounded-xl bg-forest px-5 text-xs font-semibold text-primary-foreground hover:bg-forest-hover"
                >
                  <Search data-icon="inline-start" />
                  Browse live departures
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onGoToDriverOnboarding}
                  className="yr-btn h-10 rounded-xl border-border bg-card px-4 text-xs font-semibold text-ink hover:border-border-strong"
                >
                  Become a driver
                </Button>
              </div>
            </div>

            {/* Right Interactive-Style Morphing Product Stage */}
            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-3xl border border-border bg-card/85 p-8">
              {/* Soft subtle ambient corner wash using semantic tokens */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-sage/60 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full bg-terracotta-soft/70 blur-3xl"
              />

              <div className="relative z-10 flex w-full flex-col items-center gap-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.97 }}
                    transition={YOURIDE_GENTLE_SPRING}
                    className="flex w-full justify-center"
                  >
                    <JourneyVisualScene stepIndex={activeStep} />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Step Pill Dots */}
                <div className="flex items-center gap-1.5 pt-1">
                  {JOURNEY_STEPS.map((step, idx) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      aria-label={`Jump to step ${step.number}: ${step.title}`}
                      className={cn(
                        "h-1.5 cursor-pointer rounded-full transition-all",
                        idx === activeStep
                          ? "w-7 bg-brand-anchor"
                          : "w-2 bg-border-strong hover:bg-muted-text"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Journey (Zero Sticky Friction) */}
      <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-14 sm:px-6 lg:hidden">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold tracking-wider text-forest uppercase">
            How YouRide works
          </span>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Four calm steps from hub to destination.
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {JOURNEY_STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.35, ease: YOURIDE_EASE }}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-2">
                <span className="tabular-nums-tight rounded-full bg-brand-anchor px-2.5 py-0.5 font-mono text-xs font-semibold text-on-brand-anchor">
                  {step.number}
                </span>
                <span className="text-xs font-semibold tracking-wider text-muted-text uppercase">
                  {step.eyebrow}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-text">
                  {step.description}
                </p>
              </div>
              <div className="rounded-2xl bg-cream p-3">
                <JourneyVisualScene stepIndex={index} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * 3. Three-Track Metric Trio (Fruitful's 3-Card Pastel Trio mapped to DESIGN.md)
 */
function ThreeTrackMetrics() {
  return (
    <section
      aria-label="YouRide key corridor benefits"
      className="border-t border-border bg-card py-20 sm:py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.35, ease: YOURIDE_EASE }}
          className="flex max-w-xl flex-col items-center gap-2 text-center"
        >
          <span className="text-xs font-semibold tracking-wider text-muted-text uppercase">
            Built for dual-track transit
          </span>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Travel smarter, ship faster, share every kilometer.
          </h2>
        </motion.div>

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          {TRACK_METRICS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                ...YOURIDE_GENTLE_SPRING,
                delay: idx * 0.08,
              }}
              className={cn(
                "flex flex-col items-center justify-between gap-4 rounded-3xl border px-6 py-8 text-center",
                item.tone === "teal" &&
                  "border-sage-border bg-sage text-forest",
                item.tone === "petrol" &&
                  "border-brand-anchor bg-brand-anchor text-on-brand-anchor",
                item.tone === "tangerine" &&
                  "border-terracotta-border bg-terracotta-soft text-terracotta"
              )}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="tabular-nums-tight font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                  {item.value}
                </span>
                <span
                  className={cn(
                    "text-xs font-semibold tracking-wider uppercase",
                    item.tone === "petrol"
                      ? "text-on-brand-anchor/80"
                      : "opacity-85"
                  )}
                >
                  {item.unit}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3
                  className={cn(
                    "font-heading text-base font-bold",
                    item.tone === "petrol"
                      ? "text-on-brand-anchor"
                      : "text-ink"
                  )}
                >
                  {item.headline}
                </h3>
                <p
                  className={cn(
                    "text-sm leading-relaxed",
                    item.tone === "petrol"
                      ? "text-on-brand-anchor/80"
                      : "text-ink-secondary"
                  )}
                >
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * 4. Overlapping Parallax Proof Stack + Smooth FAQ Accordion
 * Inspired by Fruitful's "Proof is in the progress." depth cards + FAQ rows.
 */
function CorridorProofAndFaq({
  onJumpToSearch,
  onGoToPostRide,
}: {
  onJumpToSearch: () => void
  onGoToPostRide: () => void
}) {
  const proofRef = useRef<HTMLDivElement>(null)
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    YOURIDE_FAQS[0]?.id ?? null
  )

  const { scrollYProgress } = useScroll({
    target: proofRef,
    offset: ["start end", "end start"],
  })

  const leftColY = useTransform(scrollYProgress, [0, 1], [22, -22])
  const rightColY = useTransform(scrollYProgress, [0, 1], [-14, 28])

  const leftCards = CORRIDOR_PROOF_CARDS.filter((c) => c.column === "left")
  const rightCards = CORRIDOR_PROOF_CARDS.filter((c) => c.column === "right")

  return (
    <>
      {/* Overlapping Parallax Proof Stack */}
      <section
        ref={proofRef}
        aria-label="Rwanda rider and driver stories"
        className="overflow-hidden border-t border-border bg-cream py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:px-8">
          {/* Left Narrative Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.35, ease: YOURIDE_EASE }}
            className="flex flex-col items-start gap-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-border bg-sage-muted px-3 py-1 text-xs font-semibold text-forest">
              <Star className="size-3.5 fill-terracotta text-terracotta" />
              4.9 average rating across verified corridors
            </span>
            <h2 className="font-heading text-3xl leading-[1.12] font-bold tracking-tight text-ink sm:text-4xl">
              Proof is in every corridor.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-text">
              Students commuting to Huye, merchants sending parcels to Musanze,
              and verified drivers turning empty seats into shared journeys.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button
                type="button"
                onClick={onJumpToSearch}
                className="yr-btn h-10 rounded-xl bg-brand-anchor px-5 text-xs font-semibold text-on-brand-anchor hover:bg-brand-anchor/90"
              >
                <Search data-icon="inline-start" />
                Find a trip
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onGoToPostRide}
                className="yr-btn h-10 rounded-xl border-border bg-card px-4 text-xs font-semibold text-ink hover:border-border-strong"
              >
                <PlusCircle data-icon="inline-start" />
                Post a ride
              </Button>
            </div>
          </motion.div>

          {/* Right Dual-Speed Overlapping Parallax Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <motion.div
              style={{ y: leftColY }}
              className="flex flex-col gap-4 will-change-transform"
            >
              {leftCards.map((card) => (
                <article
                  key={card.id}
                  className={cn(
                    "flex flex-col gap-3 rounded-2xl border p-5 shadow-xs",
                    card.tone === "teal" &&
                      "border-sage-border bg-sage-muted text-ink",
                    card.tone === "petrol" &&
                      "border-brand-anchor bg-brand-anchor text-on-brand-anchor"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: card.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="size-3.5 fill-terracotta text-terracotta"
                        />
                      ))}
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-medium",
                        card.tone === "petrol"
                          ? "bg-white/12 text-on-brand-anchor"
                          : "bg-card text-forest"
                      )}
                    >
                      {card.corridor}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold">
                    {card.title}
                  </h3>
                  <p
                    className={cn(
                      "text-xs leading-relaxed",
                      card.tone === "petrol"
                        ? "text-on-brand-anchor/80"
                        : "text-ink-secondary"
                    )}
                  >
                    &ldquo;{card.quote}&rdquo;
                  </p>
                  <div
                    className={cn(
                      "mt-auto pt-1 text-xs font-semibold",
                      card.tone === "petrol"
                        ? "text-on-brand-anchor/90"
                        : "text-ink"
                    )}
                  >
                    {card.author}{" "}
                    <span
                      className={cn(
                        "font-normal",
                        card.tone === "petrol"
                          ? "text-on-brand-anchor/70"
                          : "text-muted-text"
                      )}
                    >
                      · {card.role}
                    </span>
                  </div>
                </article>
              ))}
            </motion.div>

            <motion.div
              style={{ y: rightColY }}
              className="flex flex-col gap-4 sm:mt-8 will-change-transform"
            >
              {rightCards.map((card) => (
                <article
                  key={card.id}
                  className={cn(
                    "flex flex-col gap-3 rounded-2xl border p-5 shadow-xs",
                    card.tone === "card" && "border-border bg-card text-ink",
                    card.tone === "tangerine" &&
                      "border-terracotta-border bg-terracotta-tint text-ink"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: card.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="size-3.5 fill-terracotta text-terracotta"
                        />
                      ))}
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-medium",
                        card.tone === "tangerine"
                          ? "bg-card text-terracotta"
                          : "bg-cream text-ink-secondary"
                      )}
                    >
                      {card.corridor}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    &ldquo;{card.quote}&rdquo;
                  </p>
                  <div className="mt-auto pt-1 text-xs font-semibold text-ink">
                    {card.author}{" "}
                    <span className="font-normal text-muted-text">
                      · {card.role}
                    </span>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Smooth Spring FAQ Accordion */}
      <section
        aria-label="Frequently asked questions"
        className="border-t border-border bg-card py-20 sm:py-24"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.35, ease: YOURIDE_EASE }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <span className="text-xs font-semibold tracking-wider text-muted-text uppercase">
              Questions answered
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="flex flex-col gap-2.5">
            {YOURIDE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id
              return (
                <div
                  key={faq.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors",
                    isOpen
                      ? "border-border-strong bg-cream"
                      : "border-border bg-cream/65 hover:border-border-strong"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-heading text-sm font-semibold text-ink sm:text-base">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={YOURIDE_SPRING}
                      className="shrink-0 text-muted-text"
                    >
                      <ChevronDown className="size-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: YOURIDE_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-muted-text">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export function JourneyShowcase({
  onJumpToSearch,
  onGoToPostRide,
  onGoToDriverOnboarding,
}: JourneyShowcaseProps) {
  return (
    <div className="flex flex-col">
      <ScrollRevealStatement />
      <UserJourneySection
        onJumpToSearch={onJumpToSearch}
        onGoToDriverOnboarding={onGoToDriverOnboarding}
      />
      <ThreeTrackMetrics />
      <CorridorProofAndFaq
        onJumpToSearch={onJumpToSearch}
        onGoToPostRide={onGoToPostRide}
      />
    </div>
  )
}
