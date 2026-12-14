import type { Accessor } from "solid-js";
import type { JSX } from "@solidjs/web";

type RefInput<T> = JSX.Ref<T> | ((el: T) => void) | T | null | undefined | false;

function invokeRef<T>(ref: RefInput<T>, el: T): void {
  if (!ref) return;
  if (typeof ref === "function") {
    (ref as (el: T) => void)(el);
  } else if (Array.isArray(ref)) {
    for (const item of ref) {
      invokeRef(item as RefInput<T>, el);
    }
  }
}

/**
 * Merge multiple refs (including Solid 2.0 ref arrays) into a single ref callback
 */
export function mergeRefs<T>(
  ...refs: Array<RefInput<T>>
): (el: T) => void {
  return (el: T) => {
    for (const ref of refs) {
      invokeRef(ref, el);
    }
  };
}

/**
 * Create an ID generator function
 * Based on @kobalte/utils implementation
 */
export function createGenerateId(baseId: Accessor<string>) {
  return (suffix: string) => `${baseId()}-${suffix}`;
}
