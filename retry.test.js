import { expect, it } from 'vitest'

let attempt = 0

it('passes on retry', { retry: 1, timeout: 100 }, async () => {
  attempt++
  const value = attempt === 1 ? new Promise(() => {}) : Promise.resolve(1)
  await expect(value).resolves.toBe(1)
})
