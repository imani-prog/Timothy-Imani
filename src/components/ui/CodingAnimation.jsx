import { lazy, Suspense, useEffect, useState } from 'react'

const AnimationPlayer = lazy(async () => {
  const [lottieModule, animationModule] = await Promise.all([
    import('lottie-react'),
    import('../../assets/animations/coding-animation.json'),
  ])
  const Lottie = lottieModule?.default?.default ?? lottieModule?.default ?? lottieModule
  const animationData = animationModule.default

  return {
    default: function Player() {
      return (
        <Lottie
          animationData={animationData}
          loop
          autoplay
          className="w-full h-full"
        />
      )
    },
  }
})

export default function CodingAnimation() {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    let idleCallbackId
    let timeoutId
    const loadAnimation = () => setShouldLoad(true)

    if ('requestIdleCallback' in window) {
      idleCallbackId = window.requestIdleCallback(loadAnimation, { timeout: 1500 })
    } else {
      timeoutId = window.setTimeout(loadAnimation, 300)
    }

    return () => {
      if (idleCallbackId !== undefined) window.cancelIdleCallback(idleCallbackId)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [])

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="aspect-[1.08]" aria-hidden="true">
        {shouldLoad && (
          <Suspense fallback={<div className="w-full h-full" />}>
            <AnimationPlayer />
          </Suspense>
        )}
      </div>
    </div>
  )
}