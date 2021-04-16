import { useEffect, useState } from 'react'
import {
  Heading,
  Spinner,
  Stack,
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
} from '@chakra-ui/react'
import styled from '@emotion/styled'
import Head from '../components/Head'
import { getTeams } from 'lib/manageClientService'


export default function ManageTeamAccounts(props) {
  const [teams, setTeams]: [any, any] = useState([])
  const [orgName, setOrgName] = useState('')

  // @ts-ignore
  useEffect(async () => {
    const { teams, orgName } = await getTeams()
    setTeams(teams)
    setOrgName(orgName)
    console.log(orgName)
  }, [])

  return (
    <>
      <Head title='Manage Team Accounts • Full Context Development' />
      <Heading as="h1" size="lg" color='black' mb={['40px', '40px']} mt={['40px', '40px']}>{
        !Boolean(teams.length) ? (
          <span>Loading your teams <Spinner color="black" ml='15px' pos='relative' top='4px'/></span>
        ) : (
          'TEAM MANAGEMENT'
        )
      }</Heading>
      {Boolean(teams.length)
        ? (
          <Table variant="simple">
            <TableCaption>The teams of the {orgName} organization</TableCaption>
            <Thead>
              <Tr>
                <Th>Team name/handler</Th>
                <Th isNumeric>Members</Th>
                <Th>Admins</Th>
              </Tr>
            </Thead>
            <Tbody>
              {teams.map(team => (
                <Tr>
                  <Td>{team.teamDisplayName} / <code>{team.teamHandler}</code></Td>
                  <Td isNumberic>{team.members.length}</Td>
                  <Td>{team.admins}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )
        : null}
    </>
  )
}
