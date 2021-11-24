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
            summary="Read this message if it's your first time using the site."
            date={newsEntriesData.release.date}
            pinned
            onReadMore={setupAndOpenModal}
            modalBody={<>
              <Text lineHeight='2rem'>
                Hi! I'm beyond excited that you joined us! 
                Here, I would like to give you some general information about the site. First of all:
                You have a special invitation to the Discord Server on your profile page. Team members should ask their admins to send it to them.
                <br />
                Regarding the current situation:
                <br />
                <br />
                The content in total is around 70% ready, all the concepts are there, but many details need to be filled in.
                The chapters with an 'Initial Draft' version might substantially change during the first revision, but their message
                should stay the same or only get extended or clarified.
                On the site pretty much everything is under active development, but what's there works well even if it looks basic.
                Most of my effort went into the Book view so far to give you a nice reading experience. Make sure to head over
                there with the huge button above once you are done with the news. The only important information I can offer right now
                is the fact that I'm very busily working on finishing the material, improving the site, building visibility and the community.
                Please let me know if I can help you with anything! Questions, bugs, corrections, you name it. Thanks again for joining
                Full Context Development, enjoy your stay!
              </Text>
            </>}
          />

          <NewsEntry
            type='important'
            heading='My vision for the community'
            summary="Learn about my vision for the Full Context Development community and get thrilled to participate, at least that's what I hope to achieve. :)"
            date={newsEntriesData.release.date}
            pinned
            onReadMore={setupAndOpenModal}
            modalBody={<>
              <Text lineHeight='2rem'>
                My vision for our community is to define and spearhead a new transformation
                in the perspective of software developers world-wide about what's our role and responibility in creating software products
                by focusing on the real-life benefits that our work provides to all involved parties.
                This is a deep transformation that takes times and effor but has the potential to create far reaching effects across the whole industry.
                <br />
                <br />
                Does it sound impossible? Unrealistic? Way too big of a dream?
                You bet I feel like that. Writing such a grandiose statement is well beyond my comfort zone. It far exceeds my capabilities and influence
                and I'm not 100% sure about it's validity. With the early access some components for it are still missing.
                However, if you think that we can really create more value with our work than we generally do, if you too see the potential of improving
                the products we work on by getting it's creators to care more about the software's real world impact and if you agree that
                a Full Context view of our role can help in achieving that, then together we can make a difference. And don't get me wrong,
                I will be happy even if only a single person benefits from this approach. What I described is a vision, maybe an unobtainable one, maybe
                not the right one, but this is what motivates me and that's enough. I'm moving towards this goal. I'm glad for the journey even if I fail or
                turn out to be wrong. But I want to be available for anyone who feels like this is a worthy goal. I want to get likeminded people together to
                blaze the trail that others can follow and to create the best community to get help in appyling the Full Context approach.
                So please get in touch, join, chat, DM, post or whatever you fancy, I'm here for everyone, can't wait to see you on:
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
            summary="Here's what I am and will be working on."
            date={newsEntriesData.release.date}
            onReadMore={setupAndOpenModal}
            modalBody={<>
              <Text lineHeight='2rem'>
                These are currently in my focus:
              </Text>
              <UnorderedList pl='10px' ml='10px' mt='10px' spacing={2}>
                <ListItem>
                  Site stability
                </ListItem>
                <ListItem>
                  More feedback options
                </ListItem>
                <ListItem>
                  Marketing and community building
                </ListItem>
                <ListItem>
                  Finishing the existing chapters
                </ListItem>
                <ListItem>
                  Filling up the Explorer with content
                </ListItem>
              </UnorderedList>
              <Text lineHeight='2rem' mt='25px'>
                And this is what I plan to do next
              </Text>
              <UnorderedList pl='10px' ml='10px' mt='10px' spacing={2}>
                <ListItem>
                  Maybe a video course purely about the practical application?
                </ListItem>
                <ListItem>
                  Additional chapters
                </ListItem>
                <ListItem>
                  Professional (re)design for the site and the book
                </ListItem>
                <ListItem>
                  Usability improvements
                </ListItem>
                <ListItem>
                  YouTube content
                </ListItem>
              </UnorderedList>
            </>}
          />

          <NewsEntry
            type='update'
            heading='The first blog posts are out'
            summary='I will be constantly trying to push out interesting content, this is my first attempt.'
            date={newsEntriesData.release.date}
            onReadMore={setupAndOpenModal}
            modalBody={<>
              <Text lineHeight='2rem'>
                The Blog is not really emphasized in the current design, so I wanted to raise some attention because I have
                great plans for that part as well. Check it out from time-to-time.
              </Text>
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