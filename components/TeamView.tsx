import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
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
  Flex,
  Skeleton,
  Icon,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  useToast
} from '@chakra-ui/react'
import { MdBuild } from 'react-icons/md'
import { BiPlus } from 'react-icons/bi'
import { IoPersonRemoveOutline } from 'react-icons/io5'
import { VscOrganization } from 'react-icons/vsc'
import styled from '@emotion/styled'
import { css } from '@emotion/react'
import Head from './Head'
import { changeAdminRights, getTeamData, removeUser, resendInvitation } from 'lib/services/manageClientService'
import { ActionButton, closeExplanationActiveStyles, closeExplanationHoverStyles } from 'elements/Button'
import { IoMdClose } from 'react-icons/io'
import InviteModalContent from './modal/InviteContent'
import { SiMinutemailer } from 'react-icons/si'
import { INVITE_TIME_LIMIT } from 'constants/registrationStatus'
import { TiArrowDownOutline, TiArrowUpOutline } from 'react-icons/ti'
import { OrganizationContext } from 'contexts/OrganizationProvider'
import { BsInfoCircle } from 'react-icons/bs'
import { usePagination } from 'hooks/usePagination'
import PaginationControls from 'elements/PaginationControls'
import { TeamEditState } from './TeamEditState'
import { ConfirmAction } from './ConfirmAction'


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

const PaginationCSS = css`
  button:first-of-type {
    justify-content: flex-end;
  }
  
  button:last-of-type {
    justify-content: flex-start;
  }

  button p {
    padding: 10px;
  }

  button:hover {
    text-decoration: none;
    
    & > p {
      background-color: #f2f2f2;
      border-radius: 5px;
    }
  }

  div {
    padding-top: 10px;
  }
`

const THeadHeight = 42
const tableOverflowX: any = { base: 'scroll', md: 'hidden' }
const containerMaxW: any = { base: '95%', md: '800px', lg: '1100px' }
const memberCountFs = { base: '0.9rem', md: '1rem' }

type Team = {
  members: { [key: string]: any }
  maxMembers: number
  teamId: string
  teamDisplayName: string
  forceReload?: boolean
}

export function TeamView({ onNavigation }) {
  const { context, storeContext, updateContext } = useContext(OrganizationContext)
  const [ delayContextUpdate, setDelayContextUpdate ] = useState(false)
  const team: Team = context.currentTeam
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const [ loadingState, setLoadingState ] = useState('initial')
  const [ teamMembers, setTeamMembers ]: [any, any] = useState(Object.keys(team.members).map(id => ({ email: id })))
  const { isOpen, onOpen, onClose } = useDisclosure()
  const toast = useToast()
  const [ isNameTooltipOpen, setIsNameTooltipOpen ]: [any, any] = useState(false)
  const [ nameTimeoutId, setNameTimeoutId ]: [any, any] = useState(0)
  const [ currentPage, maxPage, onPrevPage, onNextPage ] = usePagination(teamMembers)
  const [ editing, setEditing ] = useState(false)
  const isMobile: boolean = useBreakpointValue({ base: true, sm: false })

  useEffect(() => {
    // because storeContext depends on the previous context state through the useCallback dependency in the Provider
    // the next call in the next useEffect will still use the context as it was before calling this storeContext operation
    // that overwrites the view with the old one, and the closeModel handler too, this way we mitigate this issue
    // and as a side note, the storeContext exists this way to avoid the endless useEffect loop that could occur
    // if we put the context as a dependency of it and use the updateContext function,
    // so this is a necessary workaround or I would even call it the official way how this can be achieved.
    // This is necessary because on view changes ( org <--> team ) it has to be done
    storeContext({ view: 'team' })
    setDelayContextUpdate(true)
  }, [])

  useEffect(() => {
    if (delayContextUpdate) {
      storeContext({ closeModal: onClose })
      setDelayContextUpdate(false)
    }
  }, [onClose, delayContextUpdate])
  
  const membersCount = useMemo(() => {
    return Object.keys(team.members).length
  }, [team])

  // @ts-ignore
  useEffect(async () => {
    const force = team.forceReload
    if (Object.values(team.members).length) {
      !force && setLoadingState('loading')
      const { teamMembers, message } = await getTeamData(team, force)
      if (teamMembers) {
        setTeamMembers(teamMembers)
      }
      !force && setLoadingState('loaded')
      if (message) {
        toast({
          title: "Failed to (re)load team data",
          description: message,
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      }
    } else if (force) {
      // this only happens when we removed every user from the team
      // so obviously there will be no members so the previous set will not execute
      // but we still want to update the UI to the new, now empty state.
      setTeamMembers([])
    }
  }, [team])

  useEffect(() => {
    if (context.currentTeam.forceReload) {
      updateContext(context, {
        currentTeam: {
          ...context.currentTeam,
          forceReload: false
        }
      })
    }
  }, [context])

  const openNameTooltip = useCallback(() => {
    setIsNameTooltipOpen(true)
    clearTimeout(nameTimeoutId)
    const tid = setTimeout(() => {
      setIsNameTooltipOpen(false)
    }, 2200)
    setNameTimeoutId(tid)
  }, [nameTimeoutId])

  const closeNameTooltip = useCallback(() => {
    setIsNameTooltipOpen(false)
  }, [])

  const  [ w1, w2, w3 ] = useMemo(() => {
    return loadingState === 'loading'
      ? ['10%', '80%' ,'10%']
      : ['33.3333%', '33.3333%' ,'33.3333%']
  }, [loadingState])

  const openSettings = useCallback(() => {
    setEditing(true)
  }, [])

  const closeSettings = useCallback(() => {
    setEditing(false)
  }, [])

  return (<>
    <Head title='Manage Team • Full Context Development' />
    {!editing ?
      <NormalState
        w1={w1}
        w2={w2}
        w3={w3}
        loadingState={loadingState}
        team={team}
        onOpen={onOpen}
        membersCount={membersCount}
        openSettings={openSettings}
        tooltipStart={tooltipStart}
        isNameTooltipOpen={isNameTooltipOpen}
        openNameTooltip={openNameTooltip}
        closeNameTooltip={closeNameTooltip}
        currentPage={currentPage}
        toast={toast}
        isMobile={isMobile}
        storeContext={storeContext}
        maxPage={maxPage}
        onPrevPage={onPrevPage}
        onNextPage={onNextPage}
        isOpen={isOpen}
        onClose={onClose}
        teamMembers={teamMembers}
        onNavigation={onNavigation}
      />
    : <TeamEditState
        team={team}
        closeSettings={closeSettings}
        toast={toast}
        storeContext={storeContext}
      />
    }
  </>)
}

const NormalState = ({
  w1, w2, w3, loadingState, team, onOpen, membersCount, openSettings, tooltipStart, isNameTooltipOpen, openNameTooltip, closeNameTooltip,
  currentPage, toast, isMobile, storeContext, maxPage, onPrevPage, onNextPage, isOpen, onClose, teamMembers, onNavigation
}) => {
  return (
    <>
    <Heading as="h1" size="lg" color='black' textAlign='center' mt='20px' w='100%'>
      <Flex w='100%'>
        <Flex w={w1}></Flex>
        <Flex w={w2} justifyContent='center'>
          <Text>{
            loadingState === 'loading'
              ? <span>Loading the {`${team.teamDisplayName}`} team <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
              : team.teamDisplayName
          }</Text>
        </Flex>
        <Flex w={w3} justifyContent='flex-end'>
          <Flex
            as='button'
            onClick={onNavigation}
            backgroundColor='var(--chakra-colors-blackAlpha-100)'
            h='40px'
            w='40px'
            borderRadius='50%'
            justifyContent='center'
            alignItems='center'
            color='rgb(142, 142, 142)'
            _hover={closeExplanationHoverStyles}
            _active={closeExplanationActiveStyles}
            _focus={closeExplanationActiveStyles}
          >
            <IoMdClose fontSize='1.2em'/>
          </Flex>
        </Flex>
      </Flex>
    </Heading>
    {Boolean(team)
      ? (
        <>
          <Heading as='h2' size='md' mb={['25px', '25px']} mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center'>
            <Icon as={VscOrganization} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>team overview</Text>
          </Heading>
          <Stack direction="row" spacing={4} m='0 auto' mb='35px' justifyContent='space-between' w='100%' maxW={containerMaxW}>
            <Flex w='33.3333%' justifyContent='flex-start'>
              <Button leftIcon={<BiPlus />} variant="outline" size='sm' onClick={onOpen}>
                Invite members
              </Button>
            </Flex>
            <Flex w='33.3333%' justifyContent='center'>
              <Text fontSize={memberCountFs} textAlign='center'>Member count: {membersCount}/{team.maxMembers}</Text>
            </Flex>
            <Flex w='33.3333%' justifyContent='flex-end'>
            <Button leftIcon={<MdBuild />} variant="outline" size='sm' onClick={openSettings}>
              Team Settings
            </Button>
            </Flex>
          </Stack>
          <Flex overflowX={tableOverflowX} w='100%' maxW={containerMaxW} m='0 auto' direction='column'>
            <Table variant="simple" minW='700px' pos='relative'>
              <Thead height={`${THeadHeight}px`}>
                <Tr backgroundColor='#f2f2f2'>
                  <Th textAlign="center">
                    <Tooltip
                      label="The name can only be changed by the user"
                      aria-label="A tooltip saying: The name can only be changed by the user"
                      fontSize="sm"
                      placement={tooltipStart}
                      closeOnClick
                      isOpen={isNameTooltipOpen}
                    >
                      <Text onMouseEnter={openNameTooltip} onMouseLeave={closeNameTooltip} onClick={openNameTooltip}>
                        Name<Icon as={BsInfoCircle} fontSize='0.75rem' ml='3px' pos='relative' top='-2px' />
                      </Text>
                    </Tooltip>
                  </Th>
                  <ThTC>Email</ThTC>
                  <Th textAlign="center">Status</Th>
                  <Th textAlign="center">At</Th>
                  <Th textAlign="center">Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {Boolean(team.members)
                  ? teamMembers.slice(currentPage * 5, (currentPage * 5) + 5).map((member, nth) => (
                    <MemberDetails
                      key={member.email}
                      member={member}
                      tooltipStart={tooltipStart}
                      loadingState={loadingState}
                      team={team}
                      toast={toast}
                      storeCtx={storeContext}
                      nth={nth}
                      isMobile={isMobile}
                    />
                    ))
                  : null
                }
              </Tbody>
            </Table>
            {
              teamMembers.length > 5
              ? <PaginationControls
                  currentPage={currentPage}
                  maxPage={maxPage}
                  onPrevPage={onPrevPage}
                  onNextPage={onNextPage}
                  customStyles={PaginationCSS}
                />
              : null
            }
          </Flex>
          {!Boolean(membersCount) && ( 
            <Flex justifyContent='center' w='100%' mt='50px' flexDir='column'>
              <Text textAlign='center'>This team doesn't have any members yet, start inviting them now.</Text>   
            </Flex>)
          }
        </>
      )
      : <Text mt='40px'>Something gone wrong on our side, please try again and if the problem persists, contact support.</Text>
    }
    {/*@ts-ignore*/}
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm" preserveScrollBarGap='false'>
      <ModalOverlay />
      <StyledModalContent>
        <InviteModalContent memberLimit={team.maxMembers - membersCount} teamId={team.teamId}/>
      </StyledModalContent>
    </Modal>
  </>
  )
}

const MemberDetails = ({ member, tooltipStart, loadingState, team, toast, storeCtx, nth, isMobile }) => {
  const [ isInviteTooltipOpen, setIsInviteTooltipOpen ]: [any, any] = useState(false)
  const [ inviteTimeoutId, setInviteTimeoutId ]: [any, any] = useState(0)
  const [ isDeleteTooltipOpen, setIsDeleteTooltipOpen ]: [any, any] = useState(false)
  const [ deleteTimeoutId, setDeleteTimeoutId ]: [any, any] = useState(0)
  const [ isAdminTooltipOpen, setIsAdminTooltipOpen ]: [any, any] = useState(false)
  const [ adminTimeoutId, setAdminTimeoutId ]: [any, any] = useState(0)
  const [ isRemoveTooltipOpen, setIsRemoveTooltipOpen ]: [any, any] = useState(false)
  const [ removeTimeoutId, setRemoveTimeoutId ]: [any, any] = useState(0)
  const [ working, setWorking ] = useState(false)
  const rowRef: React.Ref<HTMLTableRowElement> = useRef()
  const loadingRef: React.Ref<HTMLDivElement> = useRef()
  
  const openInviteTooltip = useCallback(() => {
    setIsInviteTooltipOpen(true)
    clearTimeout(inviteTimeoutId)
    const tid = setTimeout(() => {
      setIsInviteTooltipOpen(false)
    }, 2000)
    setInviteTimeoutId(tid)
  }, [inviteTimeoutId])

  const closeInviteTooltip = useCallback(() => {
    setIsInviteTooltipOpen(false)
  }, [])

  const openDeleteTooltip = useCallback(() => {
    setIsDeleteTooltipOpen(true)
    clearTimeout(deleteTimeoutId)
    const tid = setTimeout(() => {
      setIsDeleteTooltipOpen(false)
    }, 2000)
    setDeleteTimeoutId(tid)
  }, [deleteTimeoutId])

  const closeDeleteTooltip = useCallback(() => {
    setIsDeleteTooltipOpen(false)
  }, [])

  const openAdminTooltip = useCallback(() => {
    setIsAdminTooltipOpen(true)
    clearTimeout(adminTimeoutId)
    const tid = setTimeout(() => {
      setIsAdminTooltipOpen(false)
    }, 2000)
    setAdminTimeoutId(tid)
  }, [adminTimeoutId])

  const closeAdminTooltip = useCallback(() => {
    setIsAdminTooltipOpen(false)
  }, [])

  const openRemoveTooltip = useCallback(() => {
    setIsRemoveTooltipOpen(true)
    clearTimeout(removeTimeoutId)
    const tid = setTimeout(() => {
      setIsRemoveTooltipOpen(false)
    }, 2000)
    setRemoveTimeoutId(tid)
  }, [removeTimeoutId])

  const closeRemoveTooltip = useCallback(() => {
    setIsRemoveTooltipOpen(false)
  }, [])

  const onRemoveUser = useCallback(async () => {
    setWorking(true)
    const { message } = await removeUser(member.accountId, team.teamId)
    setWorking(false)
    if (message === 'OK') {
      storeCtx({ reload: true })
    } else {
      toast({
        title: "Failed removing the user",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
  }, [member, team, toast, storeCtx])

  const onResendInvitation = useCallback(async () => {
    setWorking(true)
    const { message } = await resendInvitation(member.accountId, team)
    setWorking(false)
    if (message === 'OK') {
      storeCtx({ reload: true }) // AT date can change so we refresh it.
      toast({
        title: "Invitation resent",
        status: "success",
        duration: 9000,
        isClosable: true,
      })
    } else {
      toast({
        title: "Failed to send the invitation",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
  }, [member, team, toast, storeCtx])

  const onPromote = useCallback(async () => {
    setWorking(true)
    const { message } = await changeAdminRights(member.accountId, team, true)
    setWorking(false)
    if (message === 'OK') {
      storeCtx({ reload: true })
      toast({
        title: "Member promoted to admin",
        status: "success",
        duration: 9000,
        isClosable: true,
      })
    } else {
      toast({
        title: "Failed change the member rights",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
  }, [member, team, toast, storeCtx])

  const onRevoke = useCallback(async () => {
    setWorking(true)
    const { message } = await changeAdminRights(member.accountId, team, false)
    setWorking(false)
    if (message === 'OK') {
      storeCtx({ reload: true })
      toast({
        title: "Admin rights revoked",
        status: "success",
        duration: 9000,
        isClosable: true,
      })
    } else {
      toast({
        title: "Failed revoke the admin rights",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
  }, [member, team, toast, storeCtx])

  useEffect(() => {
    if (loadingRef.current) {
      const { width, height, top } = rowRef.current.getBoundingClientRect()
      loadingRef.current.style.width = `${width}px`
      loadingRef.current.style.height = `${height}px`
      loadingRef.current.style.top = `${THeadHeight + (nth * height)}px`
    }
  }, [working, rowRef, loadingRef, nth])

  const RemoveMemberRenderFn = useCallback(onClick => (
    <Tooltip
      label="Remove Member"
      aria-label="A tooltip saying: Remove Member"
      fontSize="sm"
      placement={tooltipStart}
      closeOnClick
      isOpen={isDeleteTooltipOpen}
    >
      <ActionButton
        leftIcon={<IoPersonRemoveOutline fontSize='1.4rem' />}
        aria-label="Remove Member"
        variant="outline"
        size='sm'
        colorScheme='gray'
        onClick={onClick}
        onMouseEnter={openDeleteTooltip}
        onMouseLeave={closeDeleteTooltip}
      />
    </Tooltip>
  ), [tooltipStart, isDeleteTooltipOpen, openDeleteTooltip, closeDeleteTooltip])

  const ResendInvitationRenderFn = useCallback(onClick => (
    <Tooltip
      label="Resend invitation"
      aria-label="A tooltip saying: Resend Invitation"
      fontSize="sm"
      placement={tooltipStart}
      closeOnClick
      isOpen={isInviteTooltipOpen}
    >
      <ActionButton
        leftIcon={<SiMinutemailer fontSize='1.4rem' />}
        aria-label="Resend Invitation"
        variant="outline"
        size='sm'
        colorScheme='green'
        onClick={onClick}
        onMouseEnter={openInviteTooltip}
        onMouseLeave={closeInviteTooltip}
      />
    </Tooltip>
  ), [tooltipStart, isInviteTooltipOpen, openInviteTooltip, closeInviteTooltip])

  const PromoteAdminRenderFn = useCallback(onClick => (
    <Tooltip
      label="Promote To Team Admin"
      aria-label="A tooltip saying: Promote To Team Admin"
      fontSize="sm"
      placement={tooltipStart}
      closeOnClick
      isOpen={isAdminTooltipOpen}
    >
      <ActionButton
        leftIcon={<TiArrowUpOutline fontSize='1.35rem' />}
        aria-label="Promote To Team Admin"
        variant="outline"
        size='sm'
        colorScheme='blue'
        onClick={onClick}
        onMouseEnter={openAdminTooltip}
        onMouseLeave={closeAdminTooltip}
      />
    </Tooltip>
  ), [tooltipStart, isAdminTooltipOpen, openAdminTooltip, closeAdminTooltip])

  const RevokeAdminRenderFn = useCallback(onClick => (
    <Tooltip
      label="Remove Admin Rights"
      aria-label="A tooltip saying: Remove Admin Rights"
      fontSize="sm"
      placement={tooltipStart}
      closeOnClick
      isOpen={isRemoveTooltipOpen}
    >
      <ActionButton
        leftIcon={<TiArrowDownOutline fontSize='1.35rem' />}
        aria-label="Remove Admin Rights"
        variant="outline"
        size='sm'
        colorScheme='red'
        onClick={onClick}
        onMouseEnter={openRemoveTooltip}
        onMouseLeave={closeRemoveTooltip}
      />
    </Tooltip>
  ), [tooltipStart, isRemoveTooltipOpen, openRemoveTooltip, closeRemoveTooltip])

  return (
  <>
    {working // this must be inside a TD otherwise it would add a new table column and distort the layout, DOESNT WORK IN CHROME
      ? <Flex ref={loadingRef} pos='absolute' top='0' left='0' background='gray.200' opacity='0.6' zIndex='1' justifyContent='center' alignItems='center'>
          <Spinner
            color="black"
          />
        </Flex>
      : null
    }
    <Tr ref={rowRef}>
      <Td textAlign="center">{loadingState === 'loading' ? (
          <Skeleton height="15px" />
        ): (
          member.name ? member.name : <Text color='gray'>N/A</Text>
        )}
      </Td>
      <Td textAlign="center">{loadingState === 'loading' ? (
          <Skeleton height="15px" />
        ): (
          member.email
        )}
      </Td>
      <TdCap textAlign="center">{loadingState === 'loading' ? (
          <Skeleton height="15px" />
        ): (
          getStatus(member)
        )}
      </TdCap>
      <Td textAlign="center">{loadingState === 'loading' ? (
          <Skeleton height="15px" />
        ): (
          getDate(member)
        )}
      </Td>
      <Td textAlign="center">
        {loadingState === 'loading' ? (
          <Skeleton height="15px" />
        ): (
          <Stack direction="row" spacing={2}>
            {member.status === 'invited'
              ? <ConfirmAction clickHandler={onResendInvitation} action={isMobile ? 'Resend Invitation' : null}>
                  {ResendInvitationRenderFn}
                </ConfirmAction>
              : null
            }
            {member.status === 'confirmed'
              ? (
                !member.admin
                  ? <ConfirmAction clickHandler={onPromote} action={isMobile ? 'Promote To Team Admin' : null}>
                      {PromoteAdminRenderFn}
                    </ConfirmAction>
                  : <ConfirmAction clickHandler={onRevoke} action={isMobile ? 'Remove Admin Rights' : null}>
                      {RevokeAdminRenderFn}
                    </ConfirmAction>
                ) : null
            }
            <ConfirmAction clickHandler={onRemoveUser} action={isMobile ? 'Remove User' : null}>
              {RemoveMemberRenderFn}
            </ConfirmAction>
          </Stack>
        )}
      </Td>
    </Tr>
  </>
  )
}

const Expired = <Text as='span' color='var(--chakra-colors-red-600)'>invite expired</Text>
const NA = <Text color='gray'>N/A</Text>

const getStatus = (member) => {
  if (member.status === 'confirmed') {
    return 'activated'
  }
  if (member.status === 'invited') {
    if ((Date.now() - member.time) > INVITE_TIME_LIMIT) {
      return <>{ Expired }</>
    }
    return 'invite sent'
  }

  return 'invalid'
}

const getDate = (member) => {
  if (member.time) {
    let date
    try {
      const expiredInvitation = member.status === 'invited' ? (Date.now() - member.time) > INVITE_TIME_LIMIT : false
      const time = expiredInvitation ? member.time + INVITE_TIME_LIMIT : member.time
      date = new Date(time).toISOString().split('T')[0]
    } catch (error) {
      console.error(error)
      return <>{ NA }</>
    }
    return date
  }

  return <>{ NA }</>
}