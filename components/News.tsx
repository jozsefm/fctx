import {
  Container,
  SimpleGrid
} from '@chakra-ui/react';
import { NewsEntry } from './NewsEntry';
import { newsEntriesData } from 'constants/newsEntires';

export function News() {
  return (
    <Container maxW={'5xl'} py={12}>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        <NewsEntry
          type='message'
          heading='Guide for new Full Context Development members'
          summary='Asd kjasdh kjashgjklasdhf gaskjldhf asdjklfh aklsdjfh askldjfhaskdjfhaskdjfasdlkfhjjkasdfh kasdhf kljas dhfk'
          date={newsEntriesData.release.date}
          pinned
        />

        <NewsEntry
          type='community'
          heading='Join us in our communities'
          summary='You have a special invitation to the Discord Server in your profile and we are on Reddit, Twitter, and soon YouTube'
          date={newsEntriesData.release.date}
          pinned
        />

        <NewsEntry
          type='message'
          heading='What to expect: the current roadmap'
          summary='You have a special invitation to the Discord Server in your profile and we are on Reddit, Twitter, and soon YouTube'
          date={newsEntriesData.release.date}
        />

        <NewsEntry
          type='message'
          heading='All feedback is more than welcome!'
          summary='Asd kjasdh kjashgjklasdhf gaskjldhf asdjklfh aklsdjfh askldjfhaskdjfhaskdjfasdlkfhjjkasdfh kasdhf kljas dhfk'
          date={newsEntriesData.release.date}
        />

        <NewsEntry
          type='message'
          heading='The first blog posts are out'
          summary='Asd kjasdh kjashgjklasdhf gaskjldhf asdjklfh aklsdjfh askldjfhaskdjfhaskdjfasdlkfhjjkasdfh kasdhf kljas dhfk'
          date={newsEntriesData.release.date}
        />
      </SimpleGrid>
    </Container>
  );
}