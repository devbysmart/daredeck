# DareDeck Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by mobile-first entertainment apps (Tinder's card interface, Instagram Stories' immersive design, Duolingo's playful engagement). This is a party-focused social entertainment app requiring bold, engaging visuals with intuitive touch interactions.

## Layout System
**Mobile-First Vertical Stack**
- Full-screen viewport approach (100vh sections) for immersive, distraction-free experience
- Single-column mobile layout throughout
- Centered content alignment for all screens
- Consistent padding: px-6 for mobile, px-8 for larger devices
- Vertical spacing: py-8 for sections, gap-6 between major elements

## Typography Hierarchy
**Google Fonts: Poppins (headings) + Inter (body)**
- App Title/Logo: Bold, 2xl to 3xl, uppercase with letter-spacing
- Screen Headers: Semibold, xl to 2xl
- Prompt Text (Card Content): Medium to Semibold, lg to xl, center-aligned
- Button Text: Semibold, base to lg
- Body/Helper Text: Regular, sm to base

## Component Library

### Main Screen (Truth/Dare Selection)
- App branding at top: Logo/title with playful positioning
- Two large, prominent action buttons stacked vertically
- Each button fills ~40% of available vertical space
- Buttons have rounded-3xl corners, bold shadows for depth
- Minimum touch target: h-24 or larger
- Subtle icon or emoji integration within buttons
- Bottom safe area padding for mobile devices

### Prompt Screen (Card Display)
- Full-screen card presentation in center (takes 60-70% viewport height)
- Card component: Heavily rounded corners (rounded-3xl), prominent shadow-2xl
- Prompt text: Large, readable, centered with generous padding (p-8 to p-12)
- Card type indicator at top (small badge showing "Truth" or "Dare")
- Action buttons row at bottom: "Next" (primary, larger) and "Share" (secondary)
- Buttons: Full-width on mobile with gap-4 between them
- Fixed positioning for button container with safe area padding

### Share Screen
- Modal overlay approach with backdrop blur
- Share panel slides up from bottom (mobile-native pattern)
- Prompt preview card at top (smaller version, ~30% height)
- Share options grid: 2 columns on mobile, icons + labels
- Each share option: rounded-2xl container, icon above text, h-20 touch target
- Native Web Share API integration trigger
- Dismiss gesture area or close button at top

## Interaction Patterns
- Card flip/reveal animation when prompt loads (transform + opacity transition)
- Gentle spring animation for button presses (scale-95 on active)
- Smooth slide transitions between screens
- Pull-to-dismiss gesture for share modal
- Haptic-style visual feedback (subtle scale/shadow changes)
- Loading states: Simple pulse animation on card

## Spacing Primitives
**Tailwind units: 2, 4, 6, 8, 12, 16, 24**
- Micro spacing (between related elements): gap-2, gap-4
- Component internal padding: p-6, p-8
- Section spacing: py-8, py-12
- Large gaps (between major sections): gap-12, gap-16
- Screen margins: px-6, py-8

## Images
**No hero images required.** This app focuses on bold typography, playful UI elements, and card-based content. Consider:
- Optional decorative background patterns (subtle, non-distracting)
- Icon/emoji integration within buttons and cards for personality
- Gradient overlays or geometric shapes for visual interest without imagery

## Accessibility
- Minimum 44px × 44px touch targets for all interactive elements
- High contrast text on all card backgrounds
- Clear focus states for all buttons (ring-2 offset)
- Semantic HTML with proper ARIA labels
- Readable font sizes (minimum 16px base)

## Mobile-Specific Considerations
- Safe area insets respected (top notch, bottom home indicator)
- Prevent text selection on game elements
- Smooth 60fps animations via transform/opacity only
- Touch-friendly spacing, no hover states needed
- Landscape mode: Adapt to horizontal card layout with buttons on right