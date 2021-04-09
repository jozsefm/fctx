import { useEffect, useState } from 'react'
import {
  Heading, Spinner, Stack
} from '@chakra-ui/react'
import styled from '@emotion/styled'
import Head from '../components/Head'
import { getTeam } from 'lib/manageClientService'

const TeamPlaceholder = <span>Manage your team<Spinner color="black" ml='15px' pos='relative' top='4px'/></span>
export default function ManageTeamAccounts(props) {
  const [team, setTeam]: [any, any] = useState(TeamPlaceholder)

  // @ts-ignore
  useEffect(async () => {
    const { name, members } = await getTeam()
    setTeam(name)
  }, [])

  return (
    <>
      <Head title='Manage Team Accounts • Full Context Development' />
      <Heading as="h1" size="lg" color='black' mb={['40px', '60px']} mt={['40px', '60px']}>{team}</Heading>
      <Stack direction='column' spacing='24px' align='center' backgroundColor='#5635ca' p='20px' borderRadius='10px' zIndex={1} boxShadow={['0 0 4px black', '5px 5px 30px black']}>

      </Stack>
    </>
  )
}
