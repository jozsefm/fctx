import { Text, Icon } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { motion, useTransform } from 'framer-motion'
import { forwardRef, Ref, useEffect, useMemo, useRef, useState } from 'react'

const FilteringDiv = ({ transform, ...rest }) => <div {...rest} />
const FilteringMotionDiv: any = forwardRef(({ bg, bs, maxW, ...rest }: any, ref) => <motion.div ref={ref} {...rest} />)

const Transformer = styled(FilteringDiv)`
  transform: ${({ transform }: { transform: string }) => transform};
  width: 100%;
  display: flex;
  justify-content: center;
`

const BoxWrapper: any = styled(FilteringMotionDiv)`
  display: flex;
  flex-direction: column;
  height: 200px;
  justify-content: center;
  align-items: center;
  padding: 10px;
  width: 90%;
  background-color: ${({ bg }: {bg: string}) => bg};
  box-shadow: ${({ bs }: {bs: string}) => bs};
  max-width: ${({ maxW }: {maxW: string}) => maxW};
  margin: 18px 0;
  border-radius: 8px;
`

const scaleRange = [0.5, 0.5, 0.5, 1]
const opacityRange = [0, 0, 0, 1]
const boxInitial = {
  scale: 0.7,
  opacity: 0
}

export function FeatureBox({
  icon,
  heading,
  hc,
  hts,
  text,
  tc,
  ic,
  transform = 'skewY(11deg)',
  scrollY,
  windowHeight,
  maxW = '375px',
  bg = 'white',
  bs = '0 20px 25px -5px rgba(0,0,0,.12),0 10px 10px -5px rgba(0,0,0,.02)'
}) {
  const ref: Ref<HTMLElement> = useRef()
  const [elementTop, setElementTop] = useState(0)

  const scrollRange = useMemo(() => {
    return [0, elementTop - (windowHeight * 0.89), elementTop - (windowHeight * 0.89), elementTop  - (windowHeight * 0.5)]
  }, [elementTop, windowHeight])

  const scale = useTransform(scrollY, scrollRange, scaleRange)
  const opacity = useTransform(scrollY, scrollRange, opacityRange)

  useEffect(() => {
    if (!ref.current) return

    const setValues = () => {
      setElementTop(window.pageYOffset + ref.current.getBoundingClientRect().top)
    }

    setValues()
    document.addEventListener('load', setValues)
    window.addEventListener('resize', setValues)

    return () => {
      document.removeEventListener('load', setValues)
      window.removeEventListener('resize', setValues)
    }
  }, [ref])

  return (
    <Transformer transform={transform}>
      <BoxWrapper
        ref={ref}
        bg={bg}
        bs={bs}
        initial={boxInitial}
        style={{ scale, opacity }}
        maxW={maxW}
      >
        <Icon color={ic} as={icon} fontSize='2rem'/>
        <Text textAlign='center' fontWeight='700' fontSize='2rem' color={hc} textShadow={hts}>{heading}</Text>
        <Text as='span' textAlign='center' fontWeight='600' fontSize='1.1rem' color={tc}>{text}</Text>
      </BoxWrapper>
    </Transformer>
  )  
}