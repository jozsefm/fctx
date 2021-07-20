import { useMemo, useContext } from 'react'

import { IntersectionContext } from 'contexts/IntersectionProvider'
import { motion } from 'framer-motion'

export const RevealBox = ({
  children,
  duration = 0.5,
  easing = 'easeInOut' // [number, number, number, number] | 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'circIn' | 'circOut' | 'circInOut' | 'backIn' | 'backOut' | 'backInOut' | 'anticipate' | EasingFunction
}) => {
  const { inView } = useContext(IntersectionContext)
  const transition = useMemo(
    () => ({
      duration,
      delay: 0.5,
      ease: easing
    }),
    [duration, easing]
  )

  const variants = {
    hidden: {
      y: 100,
      opacity: 0,
      transition
    },
    show: {
      y: 0,
      opacity: 1,
      transition
    }
  }

  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'show' : 'hidden'}
      exit='hidden'
      variants={variants}
    >
      {children}
    </motion.div>
  )
}