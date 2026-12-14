import {
  elementScroll,
  observeElementOffset,
  observeElementRect,
  windowScroll,
  observeWindowOffset,
  observeWindowRect,
  Virtualizer,
  type PartialKeys,
  type VirtualItem,
  type VirtualizerOptions,
} from '@tanstack/virtual-core'
import {
  createEffect,
  createSignal,
  createStore,
  onSettled,
  reconcile,
  untrack,
} from 'solid-js'

export * from '@tanstack/virtual-core'

type OptionsInput<T> = T | (() => T)

function createVirtualizerBase<
  TScrollElement extends Element | Window,
  TItemElement extends Element,
>(
  optionsInput: OptionsInput<VirtualizerOptions<TScrollElement, TItemElement>>,
): Virtualizer<TScrollElement, TItemElement> {
  const resolveOptions = () =>
    typeof optionsInput === 'function' ? optionsInput() : optionsInput

  const initialOptions = untrack(() => resolveOptions())

  const instance = new Virtualizer<TScrollElement, TItemElement>(initialOptions)

  const [virtualItems, setVirtualItems] = createStore<VirtualItem[]>(
    instance.getVirtualItems(),
  )
  const [totalSize, setTotalSize] = createSignal(instance.getTotalSize())

  const syncFromInstance = (
    inst: Virtualizer<TScrollElement, TItemElement>,
  ) => {
    setVirtualItems(reconcile(inst.getVirtualItems(), 'index'))
    setTotalSize(inst.getTotalSize())
  }

  const withOnChange = (
    opts: VirtualizerOptions<TScrollElement, TItemElement>,
  ): VirtualizerOptions<TScrollElement, TItemElement> => ({
    ...opts,
    onChange: (inst, sync) => {
      inst._willUpdate()
      syncFromInstance(inst)
      opts.onChange?.(inst, sync)
    },
  })

  const handler: ProxyHandler<Virtualizer<TScrollElement, TItemElement>> = {
    get(target, prop) {
      switch (prop) {
        case 'getVirtualItems':
          return () => virtualItems
        case 'getTotalSize':
          return () => totalSize()
        default:
          return Reflect.get(target, prop)
      }
    },
  }

  const virtualizer = new Proxy(instance, handler)

  virtualizer.setOptions(withOnChange(initialOptions))

  onSettled(() => {
    const cleanup = virtualizer._didMount()
    virtualizer._willUpdate()
    return cleanup
  })

  createEffect(
    () => resolveOptions(),
    (nextOptions) => {
      virtualizer.setOptions(withOnChange(nextOptions))
      virtualizer._willUpdate()
      syncFromInstance(instance)
    },
    { defer: true },
  )

  return virtualizer
}

export function createVirtualizer<
  TScrollElement extends Element,
  TItemElement extends Element = Element,
>(
  options: OptionsInput<
    PartialKeys<
      VirtualizerOptions<TScrollElement, TItemElement>,
      'observeElementRect' | 'observeElementOffset' | 'scrollToFn'
    >
  >,
): Virtualizer<TScrollElement, TItemElement> {
  return createVirtualizerBase<TScrollElement, TItemElement>(() => {
    const resolved = typeof options === 'function' ? options() : options
    return {
      observeElementRect,
      observeElementOffset,
      scrollToFn: elementScroll,
      ...resolved,
    }
  })
}

export function createWindowVirtualizer<TItemElement extends Element = Element>(
  options: OptionsInput<
    PartialKeys<
      VirtualizerOptions<Window, TItemElement>,
      | 'getScrollElement'
      | 'observeElementRect'
      | 'observeElementOffset'
      | 'scrollToFn'
    >
  >,
): Virtualizer<Window, TItemElement> {
  return createVirtualizerBase<Window, TItemElement>(() => {
    const resolved = typeof options === 'function' ? options() : options
    return {
      getScrollElement: () => (typeof document !== 'undefined' ? window : null),
      observeElementRect: observeWindowRect,
      observeElementOffset: observeWindowOffset,
      scrollToFn: windowScroll,
      initialOffset: () =>
        typeof document !== 'undefined'
          ? resolved.horizontal
            ? window.scrollX * (resolved.isRtl ? -1 : 1)
            : window.scrollY
          : 0,
      ...resolved,
    }
  })
}
