import { Text, Link } from '@chakra-ui/react'

const memeW: any = {
  base: 'calc(100% - 32px)',
  md: '100%'
}

const memeM: any = {
  base: '0 16px 35px 16px',
  md: '0 0 35px 0'
}

export default function Meme() {
  return (
    <Link href="https://imgflip.com/i/64gzcy" m={memeM} textAlign='center' w={memeW} display='flex' justifyContent='center'>
      <figure>
      <a href="https://imgflip.com/i/698saq"><img src="https://i.imgflip.com/698saq.jpg" title="made at imgflip.com"/></a>
        <figcaption><Text fontSize='0.8rem' mt='3px'>Old news in 2022...</Text></figcaption>  
      </figure>
    </Link>
  )
}