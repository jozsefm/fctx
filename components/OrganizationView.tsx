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
  Modal,
  ModalOverlay,
  ModalContent,
  useDisclosure,
  Icon,
} from '@chakra-ui/react'
import { MdBuild } from 'react-icons/md'
import { BiPlus, BiEdit } from 'react-icons/bi'
import { IoTrashBinSharp } from 'react-icons/io5'
import { RiUserAddLine } from 'react-icons/ri'
import styled from '@emotion/styled'
import Head from '../components/Head'
import InviteModalContent from './modal/InviteContent'
import { BsBuilding } from 'react-icons/bs'


const ActionButton = styled(Button)`
  span {
    margin-inline-end: 0;
  }
  padding-left: 5px;
  padding-right: 5px;
  outline: none;
  border: none;
`

const ThTC = styled(Th)`
  text-align: center !important;
`

const TdCap = styled(Td)`
  &::first-letter {
    text-transform: uppercase;
  }
`

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

export function OrganizationView(props) {
  const { teams, orgName, onNavigation, refresh } = props
  const [ isEditTooltipOpen, setIsEditTooltipOpen ]: [any, any] = useState(false)
  const [ editTimeoutId, setEditTimeoutId ]: [any, any] = useState(0)
  const [ isAddTooltipOpen, setIsAddTooltipOpen ]: [any, any] = useState(false)
  const [ addTimeoutId, setAddTimeoutId ]: [any, any] = useState(0)
  const [ isDeleteTooltipOpen, setIsDeleteTooltipOpen ]: [any, any] = useState(false)
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [ memberLimit, setMemberLimit ] = useState(0)
  const [currentTeamId, setCurrentTeamId] = useState('')
  
  const onModalClose = useCallback(() => {
    refresh(true) // to force a cache invalidation
    onClose()
  }, [onClose, refresh])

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

  const onTeamEditCbs = useMemo(() => {
    return teams?.map((team) => {
      return () => onNavigation(team)
    })
  }, [teams, onNavigation])

  const onTeamAddCbs = useMemo(() => {
    return teams?.map((team) => {
      return () => {
        setMemberLimit(team.maxMembers - Object.keys(team.members).length)
        setCurrentTeamId(team.teamId)
        onOpen()
      }
    })
  }, [teams])

  return (
    <>
      <Head title='Manage Organization • Full Context Development' />
      <Heading as="h1" size="lg" color='black' textAlign='center' mt='20px'>
        {!Boolean(teams?.length) ? (
            <span>Loading organization data <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
          ) : (
            `${orgName}`
        )}
      </Heading>
      {Boolean(teams?.length)
        ? (
          <>
            <Heading as='h2' size='md' mb={['25px', '25px']} mt={['15px', '15px']} textTransform='uppercase' fontSize='1rem'><Icon as={BsBuilding} w='1.5rem' h='1.5rem' mr='5px'/><Text as='span' verticalAlign='bottom' lineHeight='1.5rem'>organization overview</Text></Heading>
            <Stack direction="row" spacing={4} mb={['35px', '35px']} justifyContent='space-between' w='100%'>
              <Button leftIcon={<BiPlus />} variant="outline" size='sm' disabled>
                New Team
              </Button>
              <Button leftIcon={<MdBuild />} variant="outline" size='sm'>
                Org Settings
              </Button>
            </Stack>
            <Table variant="simple">
              <Thead>
                <Tr backgroundColor='#f2f2f2'>
                  <Th textAlign="center">Team name/handler</Th>
                  <ThTC textAlign="center" isNumeric>Members <br />current/max</ThTC>
                  <Th textAlign="center">Admins</Th>
                  <Th textAlign="center">Status</Th>
                  <Th textAlign="center">Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {teams.map((team, tIndex) => {
                  const currentMembers = Object.keys(team.members).length
                  return (
                    <Tr>
                      <Td textAlign="center">{team.teamDisplayName} (@<Text as='span' fontSize='0.85rem' fontStyle='italic' fontWeight='bold' color='#353535'>{team.teamHandler}</Text>)</Td>
                      <Td textAlign="center" isNumberic>{currentMembers} / {team.maxMembers}</Td>
                      <Td textAlign="center">{team.admins}</Td>
                      <TdCap textAlign="center">{team.status}</TdCap>
                      <Td textAlign="center">
                        <Stack direction="row" spacing={2}>
                          <Tooltip
                            label="View/Edit Team"
                            aria-label="A tooltip saying: View / Edit Team"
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
                              onClick={onTeamEditCbs[tIndex]}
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
                              onClick={onTeamAddCbs[tIndex]}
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
                  )
                })}
              </Tbody>
            </Table>
          </>
        )
        : null}
      <Modal isOpen={isOpen} onClose={onModalClose} isCentered size="sm" >
        <ModalOverlay />
        <StyledModalContent>
          <InviteModalContent onModalClose={onModalClose} memberLimit={memberLimit} teamId={currentTeamId}/>
        </StyledModalContent>
      </Modal>
    </>
  )
}
