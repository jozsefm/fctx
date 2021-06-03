import styled from '@emotion/styled'
import { motion } from 'framer-motion'

const Arrows = styled(motion.div)`
  display: flex;
  flex-direction: column;

  span {
    display: block;
    width: 15px;
    height: 15px;
    border-bottom: 2px solid #00000060;
    border-right: 2px solid #22222260;
    transform: rotate(45deg);
    margin: -6px;
    // animation: animate 5s infinite;
  }

  span:nth-of-type(2){
    transform: rotate(45deg) translate(-10px,-10px);
    // animation-delay: -0.3s; 
    border-bottom: 2px solid #00000049;
    border-right: 2px solid #22222249;
  }

  span:nth-of-type(3){
    transform: rotate(45deg) translate(3px,3px);
    // animation-delay: -0.6s;
    border-bottom: 2px solid #00000099;
    border-right: 2px solid #22222289;
  }

  @keyframes animate {
    0%{
        opacity: 0;
        transform: rotate(45deg) translate(-20px,-20px);
    }
    50%{
        opacity: 1;
    }
    100%{
        opacity: 0;
        transform: rotate(45deg) translate(20px,20px);
    }
  }

`

export const ScrollIndicator: any = function ScrollIndicator({...props}) {
  return (
    <Arrows {...props}>
      <span></span>
      <span></span>
      <span></span>
    </Arrows>
  )
}