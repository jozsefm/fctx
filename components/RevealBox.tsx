import { useMemo, useContext } from 'react'

import { IntersectionContext } from 'contexts/IntersectionProvider'
import { motion } from 'framer-motion'
import styled from '@emotion/styled'

const FilteringMotionDiv = ({ bg, border, borderRadius, ...rest }) => <motion.div {...rest}/>

const StyledMotion = styled(FilteringMotionDiv)`
  ${({ bg }) => bg ? `background-color: ${bg};` : null}
  ${({ border }) => border ? `border: ${border};` : null}
  ${({ borderRadius }) => borderRadius ? `background-radius: ${borderRadius};` : null}
`

export const RevealBox = ({
  children,
  duration = 0.5,
  easing = 'easeInOut', // [number, number, number, number] | 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'circIn' | 'circOut' | 'circInOut' | 'backIn' | 'backOut' | 'backInOut' | 'anticipate' | EasingFunction
  bg = null,
  border = null,
  borderRadius = null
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
    <StyledMotion
      initial='hidden'
      animate={inView ? 'show' : 'hidden'}
      exit='hidden'
      variants={variants}
      bg={bg}
      border={border}
      borderRadius={borderRadius}
    >
      {children}
    </StyledMotion>
  )
}