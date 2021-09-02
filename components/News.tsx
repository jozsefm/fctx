import {
  Button,
  Container,
  Modal,
  ModalContent,
  ModalFooter,
  ModalOverlay,
  SimpleGrid,
  useDisclosure,
  Text,
  UnorderedList,
  ListItem,
  ModalHeader,
  ModalCloseButton
} from '@chakra-ui/react'
import { NewsEntry } from './NewsEntry'
import { newsEntriesData } from 'constants/newsEntires'
import { useCallback, useContext, useState } from 'react'
import { HeaderContext } from 'contexts/HeaderProvider'

export function News() {
  const [ modalContent, setModalContent ] = useState(null)
  const [ modalHeading, setModalHeading ] = useState(null)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { storeContext } = useContext(HeaderContext)

  const setupAndOpenModal = useCallback((content, heading) => {
    setModalContent(content)
    setModalHeading(heading)
    onOpen()
  }, [storeContext])

  const closeModal = useCallback(() => {
    onClose()
    setModalContent(null)
    setModalHeading(null)
  }, [storeContext])

  return (
      <Container maxW={'5xl'} py={12}>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12}>
          <NewsEntry
            type='message'
            heading='For the new Full Context Development members'
            summary='Read this message to learn more about what this book will offer you and a generic description about using the site'
            date={newsEntriesData.release.date}
            pinned
            onReadMore={setupAndOpenModal}
            modalBody={<>
              <Text>
                I want to go beyond simply handing over a book that you read, take away some ideas and move on.
                I want to create a fundamental change in you perspective about our role as developers, that will define your career progress through
                the way you work and how you make technical decisions for the rest of your life. But it doesn't stop there!
              </Text>
            </>}
          />

          <NewsEntry
            type='important'
            heading='My vision for the community'
            summary="Learn about my vision for the Full Context Development community and become thrilled to join, at least that's what I hope :)"
            date={newsEntriesData.release.date}
            pinned
            onReadMore={setupAndOpenModal}
            modalBody={<>
              <Text lineHeight='2rem'>
                Hi, it's Joe.
                <br />
                <br />
                My vision for our community is to define and spearhead a new transformation
                in the perspective of software developers world-wide about what's our role and responibility in creating software products
                by focusing on the real-life benefits that our work provides to all involved parties instead of obsessing over technicalities
                and spreading the knowledge we neglected so far, that's necessary to do that.
                This is a deep transformation that takes times and effor but has the potential to create far reaching effects across the whole industry.
                <br />
                <br />
                Does it sound impossible? Unrealistic? Too ideal? Even ridiculis?
                You bet I feel like that. Writing such a grandiose statement is well beyond my comfort zone. It offers a huge attack surface,
                because I have no power over realizing it beyond (what I hope is) planting the first seeds and passing on the task to all of you.
                I want to be available for anyone who feels like this is a worthy goal, so please get in touch, join, chat, DM, post
                or whatever you fancy, I'm here for everyone! I can't wait to see you on:
              </Text>
              <UnorderedList pl='10px' ml='10px' mt='10px' spacing={2}>
                <ListItem>
                  Discord
                </ListItem>
                <ListItem>
                  Reddit
                </ListItem>
                <ListItem>
                  Twitter
                </ListItem>
                <ListItem>
                  YouTube (coming soon)
                </ListItem>
              </UnorderedList>
            </>}
          />

          <NewsEntry
            type='message'
            heading='What to expect: the current roadmap'
            summary='You have a special invitation to the Discord Server in your profile and we are on Reddit, Twitter, and soon YouTube'
            date={newsEntriesData.release.date}
            onReadMore={setupAndOpenModal}
            modalBody={<>
              
            </>}
          />

          <NewsEntry
            type='message'
            heading='All feedback is more than welcome!'
            summary='Asd kjasdh kjashgjklasdhf gaskjldhf asdjklfh aklsdjfh askldjfhaskdjfhaskdjfasdlkfhjjkasdfh kasdhf kljas dhfk'
            date={newsEntriesData.release.date}
            onReadMore={setupAndOpenModal}
            modalBody={<>
              
            </>}
          />

          <NewsEntry
            type='update'
            heading='The first blog posts are out'
            summary='Asd kjasdh kjashgjklasdhf gaskjldhf asdjklfh aklsdjfh askldjfhaskdjfhaskdjfasdlkfhjjkasdfh kasdhf kljas dhfk'
            date={newsEntriesData.release.date}
            onReadMore={setupAndOpenModal}
            modalBody={<>
              
            </>}
          />
      </SimpleGrid>
        {/* @ts-ignore */}
        <Modal isOpen={isOpen} onClose={closeModal} isCentered  scrollBehavior='inside' preserveScrollBarGap='false' size='xl'>
          <ModalOverlay />
          <ModalContent bg='#252525' color='rgb(199 199 199)' mx='3' p='2'>
            <ModalHeader>{modalHeading}</ModalHeader>
            <ModalCloseButton />
            {modalContent}
            <ModalFooter>
              <Button colorScheme="blue" mr={3} onClick={closeModal} variant='ghost' boxShadow='lg' bg='#171717'>
                Close
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Container>
  );
}