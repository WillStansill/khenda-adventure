interface GradientOverlayProps {
  opacity: number
  isMobile: boolean
}

export default function GradientOverlay({ opacity, isMobile }: GradientOverlayProps) {
  // On mobile, we'll use a gradient that fades from bottom to top
  // On desktop, we'll keep the uniform fade

  if (isMobile) {
    // Create a gradient that's more intense at the bottom
    // The gradient will be fully transparent at the top and fully opaque at the bottom
    // We'll adjust the overall opacity based on scroll position
    return (
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
        style={{
          background: `linear-gradient(
            to top,
            rgba(0, 0, 0, ${Math.min(1, opacity * 1.5)}) 0%,
            rgba(0, 0, 0, ${Math.min(0.8, opacity * 1.2)}) 30%,
            rgba(0, 0, 0, ${Math.min(0.6, opacity * 0.9)}) 50%,
            rgba(0, 0, 0, ${Math.min(0.4, opacity * 0.6)}) 70%,
            rgba(0, 0, 0, ${Math.min(0.2, opacity * 0.3)}) 85%,
            rgba(0, 0, 0, 0) 100%
          )`,
          opacity: opacity > 0 ? 1 : 0,
        }}
      />
    )
  }

  // For desktop, keep the uniform fade
  return (
    <div
      className="absolute inset-0 bg-black pointer-events-none z-10 transition-opacity duration-300"
      style={{ opacity }}
    />
  )
}
