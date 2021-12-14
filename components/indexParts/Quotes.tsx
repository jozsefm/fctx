import { Flex, Text, Box, List, ListItem } from '@chakra-ui/react'
import { bluText, sloganFontSize } from 'constants/styleObjects/indexStyleObject'

const bookRowDir: any = { base: 'column', md: 'row' }
const bookRowM: any = { base: '50px 0 0 0', md: '0' }
const coverImageL: any = { xl: '70px' }
const listW: any = { base: '100%', md: 'initial' }
const secondaryHeaderFs = { base: '17px', md: '18px' }

const listItemFs = { base: '17px', md: '18px' }
const unlikeStyle = { ...bluText, textShadow: `0 0 3px ${bluText.color}` }
const wrapperMb = {base: '90px', md: '120px'}

export default function BelowFold1() {
  return (
    <>
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='50px 0' bg='#212020' mb={wrapperMb}>
        <Flex w='100%' direction={bookRowDir} align='center' justify='center'  minH='400px'>
          <Flex justify='center' align='center' m={bookRowM} direction='column' maxW='780px'>
            <Box
              m='0 auto 20px auto'
              w='80%'
              minW='270px'
              maxW='730px'
            >
              <Text
                as='h3'
                mb='35px'
                textAlign='start'
                fontSize={sloganFontSize}
                fontWeight='700'
                color='white'
                lineHeight='1.2'
                letterSpacing='-1px'
                textShadow='0 0 3px white'
                >
                This is <span style={unlikeStyle}>unlike</span> any other programming training out there
              </Text>
              {/* <Text
                maxW='450px'
                fontSize={secondaryHeaderFs}
                fontWeight='600'
                lineHeight='24px'
                mb='15px'
                color='white'
                textAlign='start'
                as='p'
              >
                You won't be learning about using frameworks, libraries or languages.
                I will teach you the timeless and technology independent tools that software engineers have
                to tell which one of these will make your project more profitable:
              </Text> */}
              <Text
                maxW='450px'
                fontSize={secondaryHeaderFs}
                fontWeight='600'
                lineHeight='24px'
                mb='15px'
                color='white'
                textAlign='start'
                as='p'
              >
                You won't be learning how to use frameworks, libraries or languages.
                For the first time in history you can master timeless and technology independent tools
                to tell which one of these will make your project more successful:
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
                lineHeight='36px'
                color='#81d1e8'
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
                    Object Oriented or Functional
                  </Text>
                </ListItem>
                <ListItem>
                  <Text>
                    Tabs or Spaces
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