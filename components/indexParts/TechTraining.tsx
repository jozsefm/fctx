import { Flex, Text, Box, List, ListItem } from '@chakra-ui/react'

const bookRowDir: any = { base: 'column', md: 'row' }
const bookRowM: any = { base: '50px 0 0 0', md: '0' }
const coverImageL: any = { xl: '70px' }
const listW: any = { base: '100%', md: 'initial' }
const secondaryHeaderFs = { base: '17px', md: '20px' }
const sloganFontSize = { base: '1.7rem', md: '42px' }

const listItemFs = { base: '17px', md: '26px' }
const bluText = { color: '#5686ff' }
const unlikeStyle = { ...bluText, textShadow: `0 0 3px ${bluText.color}` }
const successStyle: any = { fontWeight: '800' }
const wrapperMb = {base: '90px', md: '240px'}

export default function BelowFold1() {
  return (
    <>
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='50px 0' bg='#212020' mb={wrapperMb}>
        <Flex w='100%' direction={bookRowDir} align='center' justify='center'  minH='600px'>
          <Flex justify='center' align='center' m={bookRowM} direction='column' maxW='780px'>
            <Box
              m='0 auto 20px auto'
              w='80%'
              minW='270px'
              maxW='660px'
            >
              <Text
                as='h3'
                mb='60px'
                textAlign='start'
                fontSize={sloganFontSize}
                fontWeight='700'
                color='white'
                lineHeight='1.2'
                letterSpacing='-1px'
                textShadow='0 0 3px white'
                >
                This is <span style={unlikeStyle}>unlike</span> any other programming training you ever had
              </Text>
              <Text
                maxW='530px'
                fontSize={secondaryHeaderFs}
                fontWeight='500'
                lineHeight='28px'
                letterSpacing='-0.6px'
                mb='30px'
                color='white'
                textAlign='start'
                as='p'
              >
                It's not teaching how to use languages, frameworks, or techniques
                but you will finally learn how to decide which one of these will make your project <span style={successStyle}>more successful</span>:
                
              </Text>
              <Text
                maxW='510px'
                fontSize={secondaryHeaderFs}
                fontWeight='500'
                lineHeight='28px'
                letterSpacing='-0.6px'
                mb='15px'
                color='white'
                textAlign='start'
                as='p'
              >
                <Text as='span' fontWeight='bold' >Bonus skill</Text>: the ability to convince your manager about it
              </Text>
            </Box>
          </Flex>
          <Flex my='25px' justify='center' h='90%' position='relative' left={coverImageL} w={listW}>
            <Box
              m='0 auto 20px auto'
              w='80%'
              minW='270px'
              maxW='530px'
            >
              <List
                fontSize={listItemFs}
                fontWeight='800'
                lineHeight='44px'
                color='#5686ff'
                textAlign='start'
                width='max-content'
              >
                <ListItem>
                  <Text>
                    React or Angular
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    C++ or Rust
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    MongoDB or MySQL
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    AWS or Azure
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    Microservice or Monolith
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    Cross platform or Native
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    Object oriented or Functional
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    Tabs or Spaces ☺
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    And the list goes on ...
                  </Text>
                </ListItem>
              </List>
            </Box>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}