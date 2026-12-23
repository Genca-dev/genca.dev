export const MOTION_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)'
export const MOTION_DURATION_MS = 420

export function motionTransitionStyle(
  delayMs = 0,
  durationMs = MOTION_DURATION_MS,
) {
  return {
    transitionDuration: `${durationMs}ms`,
    transitionTimingFunction: MOTION_EASE,
    transitionDelay: `${delayMs}ms`,
  }
}