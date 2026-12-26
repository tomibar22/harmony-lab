/** One thing sounds at a time in the whole app: whoever starts silences the one before. */

let current: (() => void) | null = null;

/** `stop` belongs to the one that is about to play. */
export function enterStage(stop: () => void) {
  if (current && current !== stop) current();
  current = stop;
}
/** True when nobody else holds the stage. */
export const onStage = (stop: () => void) => current === null || current === stop;
export function leaveStage(stop: () => void) {
  if (current === stop) current = null;
}
