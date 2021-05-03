import { useCallback, useEffect, useMemo, useState } from 'react'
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
  Button,
  Text,
  Tooltip,
  useBreakpointValue,
  Flex,
  Box
} from '@chakra-ui/react'
import { MdBuild } from 'react-icons/md'
import { BiPlus, BiEdit } from 'react-icons/bi'
import { IoTrashBinSharp } from 'react-icons/io5'
import { VscArrowLeft } from 'react-icons/vsc'
import { RiUserAddLine } from 'react-icons/ri'
import styled from '@emotion/styled'
import Head from './Head'
import { getTeamData } from 'lib/manageClientService'


const ActionButton = styled(Button)`
  span {
    margin-inline-end: 0;
  }
  padding-left: 5px;
  padding-right: 5px;
  outline: none;
  border: none;
`

const AddButton = styled(Button)`
  span {
    margin-inline-end: 0;
  }
  padding-left: 5px;
  padding-right: 5px;
`

const ThTC = styled(Th)`
  text-align: center !important;
`

const TdCap = styled(Td)`
  &::first-letter {
    text-transform: uppercase;
  }
`

export function TeamView(props) {
  const { team, onNavigation } = props
  const [ isEditTooltipOpen, setIsEditTooltipOpen ]: [any, any] = useState(false)
  const [ editTimeoutId, setEditTimeoutId ]: [any, any] = useState(0)
  const [ isAddTooltipOpen, setIsAddTooltipOpen ]: [any, any] = useState(false)
  const [ addTimeoutId, setAddTimeoutId ]: [any, any] = useState(0)
  const [ isDeleteTooltipOpen, setIsDeleteTooltipOpen ]: [any, any] = useState(false)
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const [teamDetails, setTeamDetails] = useState(null)

  // @ts-ignore
  useEffect(async () => {
    const { teamDetails, message } = await getTeamData(team)
    // TODO handle displaying the error messages
  }, [team])

  const openEditTooltip = useCallback(() => {
    setIsEditTooltipOpen(true)
    clearTimeout(editTimeoutId)
    const tid = setTimeout(() => {
      setIsEditTooltipOpen(false)
    }, 1200)
    setEditTimeoutId(tid)
    
  }, [editTimeoutId])

  const closeEditTooltip = useCallback(() => {
    setIsEditTooltipOpen(false)
  }, [])

  const openAddTooltip = useCallback(() => {
    setIsAddTooltipOpen(true)
    clearTimeout(addTimeoutId)
    const tid = setTimeout(() => {
      setIsAddTooltipOpen(false)
    },1200)
    setAddTimeoutId(tid)

  }, [addTimeoutId])

  const closeAddTooltip = useCallback(() => {
    setIsAddTooltipOpen(false)
  }, [])

  const membersCount = useMemo(() => {
    return Object.keys(team.members).length
  }, [team])

  return (
    <>
      <Head title='Manage Team • Full Context Development' />
      <Heading as="h1" size="lg" color='black' mt={['40px', '40px']} >{
        !Boolean(teamDetails) ? (
          <span>Loading {`${team.teamDisplayName}`} data <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
        ) : (
          `${team.teamDisplayName}`
        )
      }</Heading>
      {Boolean(team)
        ? (
          <>
            <Heading as='h2' size='md' mb={['25px', '25px']} mt={['15px', '15px']} textTransform='uppercase' fontSize='1rem'>team overview</Heading>
            <Stack direction="row" spacing={4} mb={['35px', '35px']} justifyContent='space-between' w='100%'>
              <Flex w='33.3333%' justifyContent='flex-start'>
                <Button leftIcon={<VscArrowLeft />} variant="outline" size='sm' onClick={onNavigation}>
                  Back
                </Button>
              </Flex>
              <Flex w='33.3333%' justifyContent='center'>
                <Text>{membersCount} / {team.maxMembers}</Text>
              </Flex>
              <Flex w='33.3333%' justifyContent='flex-end'>
                <Button leftIcon={<MdBuild />} variant="outline" size='sm'>
                  Team Settings
                </Button>
              </Flex>
            </Stack>
            <Table variant="simple">
              <Thead>
                <Tr backgroundColor='#f2f2f2'>
                  <Th textAlign="center">Name</Th>
                  <ThTC>Email</ThTC>
                  <Th textAlign="center">Status</Th>
                  <Th textAlign="center">Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {Boolean(team.members)
                  ? Object.entries(team.members).map(([id, member]) => (
                    <Tr key={id}>
                      <Td textAlign="center">{'Placeholder'}</Td>
                      <Td textAlign="center">{'developer@fullctx.dev'}</Td>
                      <TdCap textAlign="center">{member}</TdCap>
                      <Td textAlign="center">
                        <Stack direction="row" spacing={2}>
                          <Tooltip
                            label="Edit Team"
                            aria-label="A tooltip saying: Edit Team"
                            fontSize="sm"
                            placement={tooltipStart}
                            closeOnClick
                            isOpen={isEditTooltipOpen}
                          >
                            <ActionButton
                              data-tooltip-id='1'
                              leftIcon={<BiEdit fontSize='1.4rem' />}
                              variant="outline"
                              size='sm'
                              colorScheme='green'
                              onMouseEnter={openEditTooltip}
                              onMouseLeave={closeEditTooltip}
                            />
                          </Tooltip>
                          <Tooltip
                            label="Add New User"
                            aria-label="A tooltip saying: Add New User"
                            fontSize="sm"
                            placement={tooltipStart}
                            closeOnClick
                            isOpen={isAddTooltipOpen}
                          >
                            <ActionButton
                              data-tooltip-id='2'
                              leftIcon={<RiUserAddLine fontSize='1.35rem' />}
                              variant="outline"
                              size='sm'
                              colorScheme='blue'
                              onMouseEnter={openAddTooltip}
                              onMouseLeave={closeAddTooltip}
                            />
                          </Tooltip>
                          <Tooltip
                            label="Delete Team"
                            aria-label="A tooltip saying: Delete Team"
                            fontSize="sm"
                            placement={tooltipStart}
                            closeOnClick
                            isOpen={isDeleteTooltipOpen}
                          >
                            <ActionButton
                              data-tooltip-id='3'
                              leftIcon={<IoTrashBinSharp
                              fontSize='1.4rem' />}
                              variant="outline"
                              size='sm'
                              colorScheme='red'
                              disabled
                            />
                          </Tooltip>
                        </Stack>
                      </Td>
                    </Tr>
                  ))
                  : null
                }
              </Tbody>
            </Table>
            {!team.members.length && ( 
              <Flex justifyContent='center' w='100%' mt='50px' flexDir='column'>
                <Text textAlign='center'>This team doesn't have any members yet, start inviting them now.</Text>   
                <Flex w='100%' justifyContent='center' mt='10px'>
                  {/*Add form here to invite*/}
                </Flex>
              </Flex>)}
          </>
        )
        : <Text mt='40px'>Something gone wrong on our side, please try again and if the problem persists, contact support.</Text>}
    </>
  )
}
