import {
  Image,
  Text,
  HStack,
} from '@chakra-ui/react';

interface BlogAuthorProps {
  date: Date;
  name: string;
  svg: string;
}

export const BlogAuthor: React.FC<BlogAuthorProps> = (props) => {
  const imgDataUri = `data:image/svg+xml;base64,${props.svg}`
  return (
    <HStack marginTop='2' spacing='2' display='flex' alignItems='center'>
      <Image
        borderRadius='full'
        boxSize='40px'
        src='/img/joe2.jpg'
        fallbackSrc={imgDataUri}
        alt={`Avatar of ${props.name}`}
      />
      <Text fontWeight='medium'>{props.name}</Text>
      <Text>—</Text>
      <Text>{props.date.toLocaleDateString()}</Text>
    </HStack>
  );
};