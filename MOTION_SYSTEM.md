# WorkConnect — Motion System

## Principles
Motion communicates state, hierarchy and feedback. Keep it fast, restrained, purposeful, accessible and performant. Never delay critical actions.

## Initial duration tokens
| Motion | Duration |
|---|---:|
| Micro interaction | 100–160 ms |
| Button feedback | 120–180 ms |
| Hover | 140–200 ms |
| Dropdown | 160–220 ms |
| Modal | 180–260 ms |
| Page transition | 180–280 ms |
| Scroll reveal | 250–450 ms |
| Complex sequence | 350–500 ms |

## Centralized architecture
Define named duration/easing tokens, transition presets, component presets, route rules, scroll rules, loading feedback and reduced-motion overrides centrally.

## Patterns
Subtle opacity/transform, button press feedback, dropdown/modal transitions, tab/filter feedback, skeletons, progress and restrained chart transitions only when real data changes.

## Scroll and mobile
Reveal selected informational sections only; content stays available without animation. Avoid repeated replay. Use lightweight touch feedback, bottom-nav state transitions and contextual action sheets. No sheet may behave like a sidebar.

## Reduced motion and performance
Respect prefers-reduced-motion; remove non-essential movement/parallax. Prefer transform and opacity; avoid continuous animation, expensive layout changes, main-thread blocking and layout shifts. Test lower-end Android.
