import assert from 'node:assert/strict'
import { test } from 'node:test'
import { runnerImport } from 'vite'
import { resolve } from 'node:path'

const { stepSlide } = (await runnerImport(resolve('src/components/useCarouselRotation.ts'))).module

test('rotation continues across both ends when Embla disables looping', () => {
  const snaps = [0, 0.5, 1]
  let index = 0
  const carousel = {
    scrollSnapList: () => snaps,
    canScrollNext: () => index < snaps.length - 1,
    canScrollPrev: () => index > 0,
    scrollNext: () => index++,
    scrollPrev: () => index--,
    scrollTo: (target) => { index = target },
  }
  for (const expected of [1, 2, 0, 1, 2, 0]) {
    stepSlide(carousel, 'next')
    assert.equal(index, expected)
  }
  stepSlide(carousel, 'previous')
  assert.equal(index, 2)
  stepSlide(carousel, 'previous')
  assert.equal(index, 1)
})
