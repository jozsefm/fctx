import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  Heading,
  Spinner,
  Stack,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  Text,
  Tooltip,
  useBreakpointValue,
  Modal,
  ModalOverlay,
  ModalContent,
  useDisclosure,
  Icon,
  useToast,
  Flex
} from '@chakra-ui/react'
import { MdBuild } from 'react-icons/md'
import { BiPlus, BiEdit } from 'react-icons/bi'
import { IoTrashBinSharp } from 'react-icons/io5'
import { RiUserAddLine } from 'react-icons/ri'
import { BsBuilding } from 'react-icons/bs'
import styled from '@emotion/styled'
import Head from '../components/Head'
import InviteModalContent from './modal/InviteContent'
import { OrganizationContext } from 'contexts/OrganizationProvider'
import { GroupLoadErrorState } from './GroupLoadErrorState'
import { OrganizationEditState } from './OrganizationEditState'
import { ActionButton } from 'elements/Button'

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

const tableOverflowX: any = { base: 'scroll', md: 'hidden' }
const containerMaxW: any = { base: '95%', md: '800px', lg: '1100px' }

export function OrganizationView(props) {
  const { teams, orgName, onNavigation, error } = props
  const [ isEditTooltipOpen, setIsEditTooltipOpen ]: [any, any] = useState(false)
  const [ editTimeoutId, setEditTimeoutId ]: [any, any] = useState(0)
  const [ isAddTooltipOpen, setIsAddTooltipOpen ]: [any, any] = useState(false)
  const [ addTimeoutId, setAddTimeoutId ]: [any, any] = useState(0)
  const [ isDeleteTooltipOpen, setIsDeleteTooltipOpen ]: [any, any] = useState(false)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [ memberLimit, setMemberLimit ] = useState(0)
  const [ currentTeamId, setCurrentTeamId ] = useState('')
  const { context, updateContext, storeContext } = useContext(OrganizationContext)
  const [ delayContextUpdate, setDelayContextUpdate ] = useState(false)
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const [editing, setEditing] = useState(false)
  const toast = useToast()

  const onRetry = useCallback(() => {
    updateContext(context, { reload: true, loading: true })
  }, [context])

  useEffect(() => {
    // because storeContext depends on the previous context state through the useCallback dependency in the Provider
    // the next call in the next useEffect will still use the context as it was before calling this storeContext operation
    // that overwrites the view with the old one, and the closeModel handler too, this way we mitigate this issue
    // and as a side note, the storeContext exists this way to avoid the endless useEffect loop that could occur
    // if we put the context as a dependency of it and use the updateContext function,
    // so this is a necessary workaround or I would even call it the official way how this can be achieved.
    storeContext({ view: 'org' })
    setDelayContextUpdate(true)
  }, [])

  useEffect(() => {
    if (delayContextUpdate) {
      storeContext({ closeModal: onClose })
      setDelayContextUpdate(false)
    }
  }, [onClose, delayContextUpdate])

  const openEditTooltip = useCallback(() => {
    setIsEditTooltipOpen(true)
    clearTimeout(editTimeoutId)
    const tid = setTimeout(() => {
      setIsEditTooltipOpen(false)
    }, 2000)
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
    },2000)
    setAddTimeoutId(tid)
  }, [addTimeoutId])

  const closeAddTooltip = useCallback(() => {
    setIsAddTooltipOpen(false)
  }, [])

  const onTeamEditCbs = useMemo(() => {
    return teams?.map((team) => {
      return () => {
        updateContext(context, {
          currentTeam: !context.currentTeam.forceReload
            ? team
            : {
              ...team,
              forceReload: true
            }
        })
        onNavigation()
      }
    })
  }, [teams, context, onNavigation])

  const onTeamAddCbs = useMemo(() => {
    return teams?.map((team) => {
      return () => {
        setMemberLimit(team.maxMembers - Object.keys(team.members).length)
        setCurrentTeamId(team.teamId)
        onOpen()
      }
    })
  }, [teams])

  const openSettings = useCallback(() => {
    setEditing(true)
  }, [])

  const closeSettings = useCallback(() => {
    setEditing(false)
  }, [])

  return (<>
    <Head title='Manage Organization • Full Context Development' />
    {error
      ? <GroupLoadErrorState onRetry={onRetry} groupType='organization'/>
      : !editing ?
          <NormalState
            teams={teams}
            orgName={orgName}
            tooltipStart={tooltipStart}
            isEditTooltipOpen={isEditTooltipOpen}
            isDeleteTooltipOpen={isDeleteTooltipOpen}
            onTeamAddCbs={onTeamAddCbs}
            closeAddTooltip={closeAddTooltip}
            openAddTooltip={openAddTooltip}
            isAddTooltipOpen={isAddTooltipOpen}
            onTeamEditCbs={onTeamEditCbs}
            closeEditTooltip={closeEditTooltip}
            openEditTooltip={openEditTooltip}
            currentTeamId={currentTeamId}
            memberLimit={memberLimit}
            onClose={onClose}
            isOpen={isOpen}
            openSettings={openSettings}
          />
        : <OrganizationEditState
            orgDisplayName={orgName}
            closeSettings={closeSettings}
            toast={toast}
            storeContext={storeContext}
          />
    }
  </>)
}

const NormalState = ({
  teams, orgName, tooltipStart, isEditTooltipOpen, isDeleteTooltipOpen, openSettings,
  onTeamAddCbs, closeAddTooltip, openAddTooltip, isAddTooltipOpen, onTeamEditCbs,
  closeEditTooltip, openEditTooltip, currentTeamId, memberLimit, onClose, isOpen
}) => {
  return (
    <>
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
            <Heading as='h2' size='md' mb={['25px', '25px']} mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center'>
              <Icon as={BsBuilding} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>organization overview</Text>
            </Heading>
            <Stack direction="row" spacing={4} m='0 auto' mb='35px' justifyContent='space-between' w='100%' maxW={containerMaxW}>
              <Button leftIcon={<BiPlus />} variant="outline" size='sm' disabled>
                New Team
              </Button>
              <Button leftIcon={<MdBuild />} variant="outline" size='sm' onClick={openSettings}>
                Org Settings
              </Button>
            </Stack>
            <Flex overflowX={tableOverflowX} w='100%' maxW={containerMaxW} m='0 auto' direction='column'>
              <Table variant="simple" minW='100%'>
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
                      <Tr key={tIndex}>
                        <Td textAlign="center">{team.teamDisplayName} (@<Text as='span' fontSize='0.85rem' fontStyle='italic' fontWeight='bold' color='#353535'>{team.teamHandler}</Text>)</Td>
                        <Td textAlign="center">{currentMembers} / {team.maxMembers}</Td>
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
                                leftIcon={<IoTrashBinSharp fontSize='1.4rem' />}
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
            </Flex>
          </>
        )
        : null}
      {/*@ts-ignore*/}
      <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm" preserveScrollBarGap='false'>
        <ModalOverlay />
        <StyledModalContent>
          <InviteModalContent memberLimit={memberLimit} teamId={currentTeamId} />
        </StyledModalContent>
      </Modal>  
    </>)
}
