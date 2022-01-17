import { useMemo, useContext } from 'react'

import { IntersectionContext } from 'contexts/IntersectionProvider'
import { motion } from 'framer-motion'
import styled from '@emotion/styled'

const FilteringMotionDiv = ({ ...rest }) => <motion.div {...rest}/>

const StyledMotion = styled(FilteringMotionDiv)`
  background-color: white;
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  right: 0;
`

export const RevealPath = ({
  children,
  delay = 0,
  duration = 2.5,
  easing = 'easeInOut', // [number, number, number, number] | 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'circIn' | 'circOut' | 'circInOut' | 'backIn' | 'backOut' | 'backInOut' | 'anticipate' | EasingFunction
}) => {
  const { inView } = useContext(IntersectionContext)
  const variants = useMemo(
    () => {
      const transition = {
        duration,
        delay,
        ease: easing
      }

      return {
        hidden: {
          width: '100%',
          transition
        },
        show: {
          width: '0',
          transition
        }
      }
    },
    [delay, duration, easing]
  )

  return (
    <StyledMotion
      initial='hidden'
      animate={inView ? 'show' : 'hidden'}
      exit='hidden'
      variants={variants}
    >
      {children}
    </StyledMotion>
  )
}