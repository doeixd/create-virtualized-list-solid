import { describe, it, expect } from 'vitest'
import { createRoot, createSignal, flush } from 'solid-js'
import { createVirtualizer } from '../src/virtualizer'

describe('createVirtualizer (Solid 2.0 adapter)', () => {
  it('creates a reactive virtualizer backed by @tanstack/virtual-core', () => {
    const scrollEl = document.createElement('div')
    document.body.appendChild(scrollEl)

    const { virtualizer, setCount, dispose } = createRoot((dispose) => {
      const [count, setCount] = createSignal(10)
      const virtualizer = createVirtualizer(() => ({
        count: count(),
        getScrollElement: () => scrollEl,
        estimateSize: () => 50,
        initialRect: { width: 400, height: 200 },
      }))
      return { virtualizer, setCount, dispose }
    })

    try {
      expect(virtualizer.getTotalSize()).toBe(500)
      expect(virtualizer.getVirtualItems().length).toBeGreaterThan(0)

      setCount(20)
      flush()
      expect(virtualizer.getTotalSize()).toBe(1000)
    } finally {
      dispose()
      scrollEl.remove()
    }
  })
})
