import { Ref, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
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
  Box,
  Skeleton,
  Icon,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  useToast,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  Link,
  VStack,
  FormControl,
  InputGroup,
  Input,
  FormErrorMessage,
  InputRightElement,
  FormHelperText,
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { MdBuild } from 'react-icons/md'
import { BiPlus } from 'react-icons/bi'
import { ImCancelCircle } from 'react-icons/im'
import { FiCheckCircle } from 'react-icons/fi'
import { FaRegEdit, FaSyncAlt } from 'react-icons/fa'
import { IoPersonRemoveOutline, IoSadOutline, IoSettingsOutline } from 'react-icons/io5'
import { VscOrganization, VscRefresh } from 'react-icons/vsc'
import styled from '@emotion/styled'
import { css } from '@emotion/react'
import Head from './Head'
import { getOwnTeamData, removeUser, renameTeam, resendInvitation } from 'lib/manageClientService'
import InviteModalContent from './modal/InviteContent'
import { SiMinutemailer } from 'react-icons/si'
import { INVITE_TIME_LIMIT } from 'constants/registrationStatus'
import { BsInfoCircle, BsX } from 'react-icons/bs'
import FocusLock from 'react-focus-lock'
import { usePagination } from 'hooks/usePagination'
import PaginationControls from 'elements/PaginationControls'
import { UserContext } from 'contexts/UserProvider'
import { OrganizationContext } from 'contexts/OrganizationProvider'
import { LinkHoverStyle } from 'elements/Link'
import { CheckIcon } from '@chakra-ui/icons'
import { normalize } from 'lib/normalizeString'
import { checkUniqueTeam } from 'lib/checkUniqueService'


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

export function TeamOnlyView() {
  const [ loadingState, setLoadingState ] = useState('initial')
  const [ team, setTeam ]: [any, any] = useState({ members: [] })
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [ isNameTooltipOpen, setIsNameTooltipOpen ]: [any, any] = useState(false)
  const [ nameTimeoutId, setNameTimeoutId ]: [any, any] = useState(0)
  const [ currentPage, maxPage, onPrevPage, onNextPage ] = usePagination(team.members)
  const { user } = useContext(UserContext)
  const { context, storeContext } = useContext(OrganizationContext)
  const [ error, setError ] = useState('')
  const [ editing, setEditing ] = useState(false)
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const isMobile: boolean = useBreakpointValue({ base: true, sm: false })
  const toast = useToast()

  const membersCount = useMemo(() => {
    return Object.keys(team.members).length
  }, [team])

  const loadTeam = useCallback(async (force?: boolean, showLoading?: boolean) => {
    const firstLoad = loadingState === 'initial'
    setError('')
    ;(showLoading || !force) && setLoadingState('loading')
    const { team, message } = await getOwnTeamData(force)
    if (team) {
      setTeam(team)
    }
    ;(showLoading || !force) && setLoadingState('loaded')
    if (message) {
      if (firstLoad) {
        setError(message)
        setLoadingState('initial')
      } else {
        toast({
          title: "Failed to reload team data",
          description: message,
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      }
    }
  }, [])

  useEffect(() => {
    storeContext({ closeModal: onClose, view: 'teamOnly' })
    loadTeam()
  }, [])

  useEffect(() => {
    if (context.reload) {
      loadTeam(true, context.retry)
      storeContext({ reload: false, retry: false })
    }
  }, [context, loadingState])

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

  const [w1, w2, w3] = useMemo(() => {
    return loadingState === 'loading'
      ? ['10%', '80%', '10%']
      : ['33.3333%', '33.3333%', '33.3333%']
  }, [loadingState])

  const onRetry = useCallback(() => {
    storeContext({ reload: true, retry: true })
  }, [storeContext])

  const openSettings = useCallback(() => {
    setEditing(true)
  }, [])

  const closeSettings = useCallback(() => {
    setEditing(false)
  }, [])

  return (<>
    <Head title='Manage Team • Full Context Development' />
    {error
      ? <ErrorState onRetry={onRetry} />
      : !editing ?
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
          user={user}
        />
        : <EditState
          team={team}
          closeSettings={closeSettings}
          toast={toast}
          storeContext={storeContext}
        />
    }
  </>)
}

const ErrorState = ({ onRetry }) => {
  return (
    <Flex maxW='800px' mt='100px' flexDirection='column' alignItems='center'>
      <Icon as={IoSadOutline} h='4rem' w='4rem' />
      <Text fontSize='2.6rem' textAlign='center'>We are extremly sorry but due to some technical problems we couldn't load your teams's data.</Text>
      <Text mt='30px' fontSize='1.5rem' color='gray'>
        Please try again and if the problem persists <Text color='#5a6faf' as='span' _hover={LinkHoverStyle}>
          <Link href='/support' as={NextLink}>contact support</Link>
        </Text>.
      </Text>
      <Button leftIcon={<VscRefresh fontSize='1.5rem' />} variant="outline" size='md' mt='30px' onClick={onRetry}>
        Refresh
      </Button>
    </Flex>
  )
}

const NormalState = ({
  w1, w2, w3, loadingState, team, onOpen, membersCount, openSettings, tooltipStart, isNameTooltipOpen, openNameTooltip, closeNameTooltip,
  currentPage, toast, isMobile, storeContext, maxPage, onPrevPage, onNextPage, isOpen, onClose, user
}) => {
  return (
    <>
      <Heading as="h1" size="lg" color='black' textAlign='center' mt='20px' w='100%'>
        <Flex w='100%'>
          <Flex w={w1}></Flex>
          <Flex w={w2} justifyContent='center'>
            <Text>{
              loadingState === 'loading'
                ? <span>Loading the team <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
                : team.teamDisplayName
            }</Text>
          </Flex>
          <Flex w={w3} justifyContent='flex-end'></Flex>
        </Flex>
      </Heading>
      {Boolean(team)
        ? (
          <>
            <Heading as='h2' size='md' mb='25px' mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center'>
              <Icon as={VscOrganization} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>team overview</Text>
            </Heading>
            <Stack direction="row" spacing={4} mb='35px' justifyContent='space-between' w='100%'>
              <Flex w='33.3333%' justifyContent='flex-start'>
                <Button leftIcon={<BiPlus />} variant="outline" size='sm' onClick={onOpen}>
                  Invite members
                </Button>
              </Flex>
              <Flex w='33.3333%' justifyContent='center'>
                <Text>Member count: {membersCount}/{team.maxMembers || 0}</Text>
              </Flex>
              <Flex w='33.3333%' justifyContent='flex-end'>
                <Button leftIcon={<MdBuild />} variant="outline" size='sm' onClick={openSettings}>
                  Team Settings
                </Button>
              </Flex>
            </Stack>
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
                  ? team.members.slice(currentPage * 5, (currentPage * 5) + 5).map((member, nth) => (
                    <MemberDetails
                      key={member.email}
                      member={member}
                      tooltipStart={tooltipStart}
                      loadingState={loadingState}
                      team={team}
                      toast={toast}
                      nth={nth}
                      accountId={user.accountId}
                      isMobile={isMobile}
                      storeContext={storeContext}
                    />
                  ))
                  : null
                }
              </Tbody>
            </Table>
            {
              team.members.length > 5
                ? <PaginationControls
                    currentPage={currentPage}
                    maxPage={maxPage}
                    onPrevPage={onPrevPage}
                    onNextPage={onNextPage}
                    customStyles={PaginationCSS}
                  />
                : null
            }
            {loadingState === 'loaded' && !Boolean(membersCount) && (
              <Flex justifyContent='center' w='100%' mt='50px' flexDir='column'>
                <Text textAlign='center'>This team doesn't have any members yet, start inviting them now.</Text>
              </Flex>)
            }
          </>
        )
        : <Text mt='40px'>Something gone wrong on our side, please try again and if the problem persists, contact support.</Text>
      }
      <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm" >
        <ModalOverlay />
        <StyledModalContent>
          <InviteModalContent memberLimit={team.maxMembers - membersCount} teamId={team.teamId} />
        </StyledModalContent>
      </Modal>
    </>
  )
}

const EditState = ({ team, closeSettings, toast, storeContext }) => {
  const [teamName, setTeamName] = useState('')
  const [filledName, setFilledName] = useState(false)
  const [isNameUnique, setIsNameUnique] = useState(false)
  const [checkState, setCheckState] = useState('initial')
  const [saveState, setSaveState] = useState('initial')
  const teamNameRef: Ref<HTMLInputElement> = useRef()
  
  useEffect(() => {
    if (teamNameRef.current) {
      teamNameRef.current.value = team.teamDisplayName
      setTeamName(team.teamDisplayName)
    } 
  }, [teamNameRef.current])

  const onTeamNameChange = useCallback((event) => {
    if (event.target?.value?.length > 0) {
      if (!filledName) {
        setFilledName(true)
      }
    } else {
      setFilledName(false)
    }
    setTeamName(event.target?.value)
  }, [filledName])

  const onTeamNameFocus = useCallback(() => {
    setCheckState('initial')
    setSaveState('initial')
  }, [])

  const onTeamNameCheck = useCallback(async () => {
    setCheckState('inprogress')
    const { status, message, unique } = await checkUniqueTeam(team.teamId, normalize(teamName))
    if (status) {
      setCheckState('initial')
      toast({
        title: "Failed to check if the handler is unique",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    } else {
      setIsNameUnique(unique)
      setCheckState('checked')
    }
  }, [team, teamName])

  const onSave = useCallback(async () => {
    setSaveState('inprogress')
    const { message } = await renameTeam(team.teamId, teamName)
    if (message === 'OK') {
      storeContext({ reload: true })
    } else {
      toast({
        title: "Failed to update the name",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })    
    }
    setSaveState('saved')
    setFilledName(false)
    setIsNameUnique(false)
    setCheckState('initial')
  }, [team, teamName])
  
  return (
    <Flex flexDir='column' alignItems='center'>
      <Flex flexDir='row' alignItems='center' justifyContent='center' h='50px' m='30px 0'>
        <Icon as={IoSettingsOutline} w='1.9rem' h='1.9rem' display='inline-block' mr='15px'/>
        <Heading as="h1" size="lg" color='black' textAlign='center'>
          <Text>{ team.teamDisplayName } - Settings</Text>
        </Heading>
      </Flex>
      <Text textAlign='center' color='gray'>This is under active development, so for now the only action possible here is:</Text>
      <Flex backgroundColor='#F0F0F0' border='1px solid #c1c1c1' borderRadius='8px' boxShadow='0px 0px 30px #d7d7d7' mt='50px' maxW='800px' p='25px 25px 20px 25px'>
        <VStack spacing='30px'>
          <Flex flexDir='row' mb='-10px'>
            <Flex mr='15px' pos='relative' top='4px'>
              <Icon as={FaRegEdit} h='1.75rem' w='1.75rem' display='inline-block' mr='5px' />
              <Text pos='relative' top='2px'>Rename team:</Text>
            </Flex>
            <FormControl id="name" isInvalid={false} w='unset'>
              <InputGroup>
                <Input
                  maxW='400px'
                  pr="4.5rem"
                  type='text'
                  placeholder="Enter the new name"
                  color='black'
                  background='white'
                  borderColor='#a2a2a2'
                  required
                  ref={teamNameRef}
                  onChange={onTeamNameChange}
                  onFocus={onTeamNameFocus}
                />
                {checkState === 'inprogress'
                  ? <InputRightElement children={<Spinner color="blue.600" size='sm' />} />
                  : checkState === 'checked'
                    ? isNameUnique
                      ? <InputRightElement children={<CheckIcon color="#31FF91" />} />
                      : <InputRightElement children={<BsX color="red" />} />
                    : null
                }
              </InputGroup>
              <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
              <FormHelperText color='black'>
                {teamName
                  ? <Text maxW='290px' pl='3px'>Handler: @{normalize(teamName)}{checkState === 'checked' ? isNameUnique ? ' is unique' : ' is not unique' : null}</Text>
                  : null
                }
              </FormHelperText>
            </FormControl>
          </Flex>
          <Text textAlign='center' color='#444' maxW='400px' fontSize='0.9rem'><sup>*</sup>The generated handler has to be unique inside the organization and between 1 to 100 characters long.</Text>
        </VStack>
      </Flex>
      <Flex w='60%' mt='50px'>
        <Flex w='33.333%' justifyContent='flex-start'>
          <Button leftIcon={<FiCheckCircle />} variant="outline" size='sm' onClick={onSave} disabled={!filledName || !isNameUnique || checkState !== 'checked' || saveState === 'saved'}
            {...(isNameUnique && checkState === 'checked' && saveState !== 'saved' ? { colorScheme: 'blue' } : null)}
            isLoading={saveState === 'inprogress'}
            loadingText="Saving..."
          >
            Save
          </Button>
        </Flex>
        <Flex w='33.333%' justifyContent='flex-start'>
          <Button leftIcon={<FaSyncAlt />} variant="outline" size='sm' onClick={onTeamNameCheck} disabled={!filledName || checkState === 'checked'}
            {...(filledName && checkState !== 'checked' ? { colorScheme: 'blue' } : null)}
          >
            Check handler
          </Button>
        </Flex>
        <Flex w='33.333%' justifyContent='flex-end'>
          <Button leftIcon={<ImCancelCircle />} variant="outline" size='sm' onClick={closeSettings}
            {...(saveState === 'saved' ? { colorScheme: 'blue' } : null)}
          >
            Cancel
          </Button>
        </Flex>
      </Flex>
    </Flex>
  )
}

const MemberDetails = ({ member, tooltipStart, loadingState, team, toast, nth, accountId, isMobile, storeContext }) => {
  const [ isInviteTooltipOpen, setIsInviteTooltipOpen ]: [any, any] = useState(false)
  const [ inviteTimeoutId, setInviteTimeoutId ]: [any, any] = useState(0)
  const [ isDeleteTooltipOpen, setIsDeleteTooltipOpen ]: [any, any] = useState(false)
  const [ deleteTimeoutId, setDeleteTimeoutId ]: [any, any] = useState(0)
  const [ working, setWorking ] = useState(false)
  const rowRef: React.Ref<HTMLTableRowElement> = useRef()
  const loadingRef: React.Ref<HTMLDivElement> = useRef()
  const isOwnUser = member.accountId === accountId
  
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
  const onRemoveUser = useCallback(async () => {
    setWorking(true)
    const { message } = await removeUser(member.accountId, team.teamId)
    setWorking(false)
    if (message === 'OK') {
      storeContext({ reload: true })
    } else {
      toast({
        title: "Failed removing the user",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
  }, [member, team, toast, storeContext])

  const onResendInvitation = useCallback(async () => {
    setWorking(true)
    const { message } = await resendInvitation(member.accountId, team)
    setWorking(false)
    if (message === 'OK') {
      storeContext({ reload: true }) // AT date can change so we refresh it.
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
  }, [member, team, toast, storeContext])

  useEffect(() => {
    if (loadingRef.current) {
      const { width, height } = rowRef.current.getBoundingClientRect()
      loadingRef.current.style.width = `${width}px`
      loadingRef.current.style.height = `${height}px`
      loadingRef.current.style.top = `${THeadHeight + (nth * height)}px`
    }
  }, [working, rowRef, loadingRef, nth])

  const RemoveMemberRenderFn = useCallback(onClick => (
    <Tooltip
      label={isOwnUser ? `You can't remove yourself` : 'Remove Member'}
      aria-label={`A tooltip saying: ${isOwnUser ? `You can't remove yourself` : 'Remove Member'}`}
      fontSize="sm"
      placement={tooltipStart}
      closeOnClick
      isOpen={isDeleteTooltipOpen}
    >
      <ActionButton
        disabled={isOwnUser}
        leftIcon={<IoPersonRemoveOutline fontSize='1.4rem' />}
        aria-label="Remove Member"
        variant="outline"
        size='sm'
        colorScheme='gray'
        onClick={onClick}
        onMouseEnter={openDeleteTooltip}
        onMouseLeave={closeDeleteTooltip}
      >
        {isOwnUser ? <Box
          backgroundColor='#1230'
          w='100%'
          h='100%'
          onMouseEnter={openDeleteTooltip}
          onMouseLeave={closeDeleteTooltip}
          onClick={openDeleteTooltip}
          zIndex='1'
          pos='absolute'
          /> : null}
      </ActionButton>
    </Tooltip>
  ), [tooltipStart, isDeleteTooltipOpen, openDeleteTooltip, closeDeleteTooltip])

  const ResendInvitationRenderFn = useCallback(onClick => (
    <Tooltip
      label="Resend Invitation"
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
          <Stack direction="row" spacing={2} justify='center'>
            {member.status === 'invited'
              ? <AskForConfirmation clickHandler={onResendInvitation} action={isMobile ? 'Resend Invitation' : null}>
                  {ResendInvitationRenderFn}
                </AskForConfirmation>
              : null
            }
            <AskForConfirmation clickHandler={onRemoveUser} action={isMobile ? 'Remove Member' : null}>
              {RemoveMemberRenderFn}
            </AskForConfirmation>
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

// It uses the render function pattern so I can encapsulate the popover state inside
// the individual popover components instead of the parent MemberDetails.
// That would require separately defining it for every button which is tedious and not DRY.
const AskForConfirmation = ({ children, clickHandler, action }: {children, clickHandler, action?}) => {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => {
    setIsOpen(!isOpen)
  }, [isOpen])
  const close = useCallback(() => setIsOpen(false), [])
  const initialFocusRef = useRef()

  const onAction = useCallback(() => {
    close()
    clickHandler()
  }, [clickHandler])

  return (
    <Popover
      initialFocusRef={initialFocusRef}
      placement="bottom"
      closeOnBlur={true}
      isOpen={isOpen}
      onClose={close}
    >
      <PopoverTrigger>
        {children(open)}
      </PopoverTrigger>
      <PopoverContent color="gray.600" bg="#f2f2f2" borderColor="gray.400" maxW='240px'>
        <FocusLock returnFocus persistentFocus={false}>
          <PopoverHeader fontWeight="bold" border="0" d="flex" alignItems="center" justifyContent="space-between">
            <Button size='sm' colorScheme="green" onClick={onAction}>Yes</Button>
            <Text>{action ? action + '?' : 'Are You sure?'}</Text>
            <Button size='sm' colorScheme="blue" ref={initialFocusRef} onClick={close}>No</Button>
          </PopoverHeader>
        </FocusLock>
      </PopoverContent>
    </Popover>
  )
}
