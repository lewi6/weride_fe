import { describe, expect, it } from "vitest"

import {
  CORRIDOR_PROOF_CARDS,
  getActiveJourneyStepIndex,
  getWordRevealRange,
  JOURNEY_STEPS,
  TRACK_METRICS,
  YOURIDE_FAQS,
} from "../../src/lib/motion.ts"

describe("scroll-journey motion helpers and content data", () => {
  it("maps scroll progress cleanly across all journey steps with boundary clamping", () => {
    expect(getActiveJourneyStepIndex(-0.5, 4)).toBe(0)
    expect(getActiveJourneyStepIndex(0, 4)).toBe(0)
    expect(getActiveJourneyStepIndex(0.24, 4)).toBe(0)
    expect(getActiveJourneyStepIndex(0.25, 4)).toBe(1)
    expect(getActiveJourneyStepIndex(0.55, 4)).toBe(2)
    expect(getActiveJourneyStepIndex(0.95, 4)).toBe(3)
    expect(getActiveJourneyStepIndex(1, 4)).toBe(3)
    expect(getActiveJourneyStepIndex(2.5, 4)).toBe(3)
    expect(getActiveJourneyStepIndex(0.5, 1)).toBe(0)
    expect(getActiveJourneyStepIndex(0.5, 0)).toBe(0)
  })

  it("computes monotonic word reveal ranges bounded within [0, 1]", () => {
    const total = 13
    let prevStart = -1

    for (let i = 0; i < total; i += 1) {
      const [start, end] = getWordRevealRange(i, total)
      expect(start).toBeGreaterThanOrEqual(0)
      expect(end).toBeLessThanOrEqual(1)
      expect(end).toBeGreaterThan(start)
      expect(start).toBeGreaterThan(prevStart)
      prevStart = start
    }

    expect(getWordRevealRange(0, 1)).toEqual([0, 1])
  })

  it("defines complete, unique journey steps, three-role metrics, proof cards, and FAQs", () => {
    expect(JOURNEY_STEPS).toHaveLength(4)
    expect(JOURNEY_STEPS.map((s) => s.number)).toEqual(["01", "02", "03", "04"])
    expect(new Set(JOURNEY_STEPS.map((s) => s.id)).size).toBe(4)

    expect(TRACK_METRICS.map((m) => m.tone)).toEqual([
      "teal",
      "petrol",
      "tangerine",
    ])
    expect(CORRIDOR_PROOF_CARDS.length).toBeGreaterThanOrEqual(4)
    expect(new Set(CORRIDOR_PROOF_CARDS.map((c) => c.id)).size).toBe(
      CORRIDOR_PROOF_CARDS.length
    )

    expect(YOURIDE_FAQS.length).toBeGreaterThanOrEqual(4)
    for (const faq of YOURIDE_FAQS) {
      expect(faq.question.trim().length).toBeGreaterThan(10)
      expect(faq.answer.trim().length).toBeGreaterThan(20)
    }
  })
})
