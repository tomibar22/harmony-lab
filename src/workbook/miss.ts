import { RefObject, useEffect, useRef } from "react";

/** Whatever the task, a miss is said in the same clothes (.wb-bad): this tells when it was said. */
export function useMiss(box: RefObject<HTMLElement | null>, onMiss: (() => void) | null, again: unknown) {
  const cb = useRef(onMiss);
  cb.current = onMiss;
  const on = !!onMiss;
  useEffect(() => {
    if (!on || !box.current) return;
    const el = box.current;
    const mo = new MutationObserver(() => el.querySelector(".wb-bad") && cb.current?.());
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [box, on, again]);
}
