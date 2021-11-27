import { useMemo, useState } from 'react'
import {
  Flex,
  Icon,
  Text,
  Textarea,
  Link,
  SlideFade
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { FaReddit } from 'react-icons/fa'
import { IoLogoTwitter } from 'react-icons/io'
import { sendRating } from 'lib/services/ratingClientService'

const onFaceHover = {
  filter: 'grayscale(0)',
  transform: 'scale(1.1)'
}

let timeoutStart

export const Feedback = ({ chapter, loggedIn = false, footer = false }) => {
  const [selected, setSelected] = useState(null)
  const [sendFeedbackText, setSendFeedbackText] = useState(false)

  const reactionHandlers = useMemo(() => {
    return [1, 2, 3, 4].reduce((handlers, rating) => {
      handlers[rating] = () => {
        setSendFeedbackText(true)
        setSelected(rating)
        timeoutStart = Date.now()
        let ownId = setTimeout(() => {
          if (Date.now() - timeoutStart < 4000) {
            clearTimeout(ownId)
          } else {
            sendRating({ rating, chapter })
          }
        }, 4000)
      }
      return handlers
    }, {})
  }, [footer, chapter])

  return (
    <Flex direction='column' w={footer ? '90%' : '100%'} align='center' mb={footer? '30px' : null}>
      <Text textAlign='center' mb='30px'>
        How did you like this chapter{!footer ? ' so far' : ''}?
      </Text>
      <Flex w='100%' justify='center' fontSize={`${footer ? '1.65' : '2'}rem`}>
        <Text as='button' filter='grayscale(1)' style={selected === 1 ? onFaceHover : null} _hover={onFaceHover} _focus={onFaceHover} onClick={reactionHandlers[1]} mr='15px'>
          😭
        </Text>
        <Text as='button' filter='grayscale(1)' style={selected === 2 ? onFaceHover : null} _hover={onFaceHover} _focus={onFaceHover} onClick={reactionHandlers[2]} mr='15px'>
          🤔
        </Text>
        <Text as='button' filter='grayscale(1)' style={selected === 3 ? onFaceHover : null} _hover={onFaceHover} _focus={onFaceHover} onClick={reactionHandlers[3]} mr='15px'>
          🙂
        </Text>
        <Text as='button' filter='grayscale(1)' style={selected === 4 ? onFaceHover : null} _hover={onFaceHover} _focus={onFaceHover} onClick={reactionHandlers[4]}>
          🤩
        </Text>
      </Flex>
      
      {sendFeedbackText && <SlideFade in={sendFeedbackText} delay={0.18}>
        {loggedIn && false && <>
          <Text textAlign='center' maxW='350px' mb='10px' mt='30px'>
            <Text as='span' fontWeight='bold' fontSize='0.8rem'>[OPTIONAL]</Text> Do you have something on your mind? We are really interested, let us know.
          </Text>
          <Textarea
            maxW='370px'
            placeholder="You can say whatever you want, there's only one rule. It has to fit in 500 characters."
            size="sm"
            resize='none'
            mb='30px'
          />
        </>}
        {!footer && <Flex direction='column' align='center' justifý='center' maxW='390px' mt='25px'>
          <Text mb='10px'>Thank you so much!</Text>
          <Text textAlign='center' mb='15px'>You can talk with us at other places too:</Text>
          <Flex>
            {loggedIn && <Link
              href='https://discord.com/channels/720263958262710332'
              target='_blank'
              bg={`url(/discord-dark.svg) 50% no-repeat`}
              w='99px'
              h='27px'
              backgroundSize='88px 27px'
              display='inline-block'
              mr='10px'
            ></Link>}
            <Link href='https://twitter.com/fullctxdev' as={NextLink} passHref mb='10px'>
              <Text as='a' fontSize='1rem' display='flex' alignItems='center' target='_blank' minW='99px'>
                <Icon as={IoLogoTwitter} color='rgb(29, 161, 242)' fontSize='1.5rem' mr='5px' ml='5px' filter='saturate(70%)' />
                <Text fontSize='1rem' mr='10px'>Twitter</Text>
              </Text>
            </Link>
            <Link href='https://www.reddit.com/r/fullcontextdev' as={NextLink} passHref mb='10px'>
              <Text as='a' fontSize='1rem' display='flex' alignItems='center' target='_blank' minW='99px'>
                <Icon as={FaReddit} color='#FF4500' fontSize='1.5rem' mr='5px' ml='5px' filter='saturate(70%)' />
                <Text fontSize='1rem' mr='10px'>Reddit</Text>
              </Text>
            </Link>
          </Flex>
        </Flex>}
      </SlideFade>}
      {footer && selected && <SlideFade  in={footer && selected} delay={0.1}><Text mt='10px'>Thanks for your feedback!</Text></SlideFade>}
    </Flex>
  )
}