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
  Box,
  Skeleton,
  Icon,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent
} from '@chakra-ui/react'
import { MdBuild } from 'react-icons/md'
import { BiPlus, BiEdit } from 'react-icons/bi'
import { IoTrashBinSharp } from 'react-icons/io5'
import { VscArrowLeft, VscOrganization } from 'react-icons/vsc'
import { RiUserAddLine } from 'react-icons/ri'
import styled from '@emotion/styled'
import Head from './Head'
import { getTeamData } from 'lib/manageClientService'
import { closeExplanationActiveStyles, closeExplanationHoverStyles } from 'elements/Button'
import { IoMdClose } from 'react-icons/io'
import InviteModalContent from './modal/InviteContent'
import { SiMinutemailer } from 'react-icons/si'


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

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

export function TeamView(props) {
  const { team, onNavigation } = props
  const [ errorMessage, setErrorMessage ] = useState('')
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const [ loadingState, setLoadingState ] = useState('initial')
  const [ teamDetails, setTeamDetails ]: [any, any] = useState(Object.keys(team.members).map(id => ({ email: id })))
  const { isOpen, onOpen, onClose } = useDisclosure()

  // @ts-ignore
  useEffect(async () => {
    if (Object.values(team.members).length) {
      setLoadingState('loading')
      const { teamDetails, message } = await getTeamData(team)
      if (teamDetails) {
        setTeamDetails(teamDetails)
        setLoadingState('loaded')
      }
    }
    // TODO handle displaying the error messages
  }, [team])

  const membersCount = useMemo(() => {
    return Object.keys(team.members).length
  }, [team])

  return (
    <>
      <Head title='Manage Team • Full Context Development' />
      <Heading as="h1" size="lg" color='black' textAlign='center' mt='20px' w='100%'>
        { loadingState === 'loading' ? (
          <span>Loading the {`${team.teamDisplayName}`} team's data <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
        ) : (
            <Flex w='100%'>
              <Flex w='33.3333%'>
              </Flex>
              <Flex w='33.3333%' justifyContent='center'>
                <Text>{team.teamDisplayName}</Text>
              </Flex>
              <Flex w='33.3333%' justifyContent='flex-end'>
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
        )}
      </Heading>
      {Boolean(team)
        ? (
          <>
            <Heading as='h2' size='md' mb={['25px', '25px']} mt='8px' textTransform='uppercase' fontSize='1rem'>
              <Icon as={VscOrganization} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>team overview</Text>
            </Heading>
            <Stack direction="row" spacing={4} mb={['35px', '35px']} justifyContent='space-between' w='100%'>
              <Flex w='33.3333%' justifyContent='flex-start'>
                <Button leftIcon={<BiPlus />} variant="outline" size='sm' onClick={onOpen}>
                  Invite members
                </Button>
              </Flex>
              <Flex w='33.3333%' justifyContent='center'>
                <Text>Member count: {membersCount}/{team.maxMembers}</Text>
              </Flex>
              <Flex w='33.3333%' justifyContent='flex-end'>
                <Button leftIcon={<MdBuild />} variant="outline" size='sm'>
                  Team Settings
                </Button>
              </Flex>
            </Stack>
            <Table variant="simple" minW='500px'>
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
                  ? teamDetails.map((member) => (
                    <MemberDetails member={member} tooltipStart={tooltipStart} loadingState={loadingState}/>
                  ))
                  : null
                }
              </Tbody>
            </Table>
            {!Boolean(membersCount) && ( 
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
          <InviteModalContent onModalClose={onClose} memberLimit={team.maxMembers - membersCount} teamId={team.teamId} view='team'/>
        </StyledModalContent>
      </Modal>
    </>
  )
}


const MemberDetails = ({ member, tooltipStart, loadingState }) => {
  const [ isEditTooltipOpen, setIsEditTooltipOpen ]: [any, any] = useState(false)
  const [ editTimeoutId, setEditTimeoutId ]: [any, any] = useState(0)
  const [ isAddTooltipOpen, setIsAddTooltipOpen ]: [any, any] = useState(false)
  const [ addTimeoutId, setAddTimeoutId ]: [any, any] = useState(0)
  const [ isDeleteTooltipOpen, setIsDeleteTooltipOpen ]: [any, any] = useState(false)
  const [ deleteTimeoutId, setDeleteTimeoutId ]: [any, any] = useState(0)
  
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

  const openDeleteTooltip = useCallback(() => {
    setIsDeleteTooltipOpen(true)
    clearTimeout(deleteTimeoutId)
    const tid = setTimeout(() => {
      setIsDeleteTooltipOpen(false)
    }, 1200)
    setDeleteTimeoutId(tid)

  }, [deleteTimeoutId])

  const closeDeleteTooltip = useCallback(() => {
    setIsDeleteTooltipOpen(false)
  }, [])

  return (
    <Tr key={member.email}>
      <Td textAlign="center">{loadingState === 'loading' ? (
          <Skeleton height="15px" />
        ): (
          member.name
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
          member.status === 'confirmed' ? 'active' : 'invite sent'
        )}
      </TdCap>
      <Td textAlign="center">
        {loadingState === 'loading' ? (
          <Skeleton height="15px" />
        ): (
          <Stack direction="row" spacing={2}>
            {member.status === 'invited'
              ? <Tooltip
                label="Resend invitation"
                aria-label="A tooltip saying: Resend Invitation"
                fontSize="sm"
                placement={tooltipStart}
                closeOnClick
                isOpen={isEditTooltipOpen}
              >
                <ActionButton
                  data-tooltip-id='1'
                  leftIcon={<SiMinutemailer fontSize='1.4rem' />}
                  variant="outline"
                  size='sm'
                  colorScheme='green'
                  onMouseEnter={openEditTooltip}
                  onMouseLeave={closeEditTooltip}
                />
              </Tooltip> : null
            }
            {member.status === 'confirmed'
              ? <Tooltip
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
              </Tooltip> : null
            }
            <Tooltip
              label="Remove Member"
              aria-label="A tooltip saying: Remove Member"
              fontSize="sm"
              placement={tooltipStart}
              closeOnClick
              isOpen={isDeleteTooltipOpen}
            >
              <ActionButton
                data-tooltip-id='3'
                leftIcon={<IoTrashBinSharp fontSize='1.4rem' />}
                variant="outline"
                size='sm'
                colorScheme='red'
                onMouseEnter={openDeleteTooltip}
                onMouseLeave={closeDeleteTooltip}
              />
            </Tooltip>
          </Stack>
        )}
      </Td>
    </Tr>
  )
}