import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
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
  Flex,
  Link,
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { MdBuild } from 'react-icons/md'
import { BiPlus, BiEdit } from 'react-icons/bi'
import { IoTrashBinSharp, IoSadOutline } from 'react-icons/io5'
import { RiUserAddLine } from 'react-icons/ri'
import { BsBuilding } from 'react-icons/bs'
import { VscRefresh } from 'react-icons/vsc'
import styled from '@emotion/styled'
import Head from '../components/Head'
import InviteModalContent from './modal/InviteContent'
import { OrganizationContext } from 'contexts/OrganizationProvider'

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

const LinkHoverStyle = {
  color: '#5070ee',
  textDecor: 'underline'
}

export function OrganizationView(props) {
  const { teams, orgName, onNavigation, error } = props
  const [ isEditTooltipOpen, setIsEditTooltipOpen ]: [any, any] = useState(false)
  const [ editTimeoutId, setEditTimeoutId ]: [any, any] = useState(0)
  const [ isAddTooltipOpen, setIsAddTooltipOpen ]: [any, any] = useState(false)
  const [ addTimeoutId, setAddTimeoutId ]: [any, any] = useState(0)
  const [ isDeleteTooltipOpen, setIsDeleteTooltipOpen ]: [any, any] = useState(false)
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [ memberLimit, setMemberLimit ] = useState(0)
  const [currentTeamId, setCurrentTeamId] = useState('')
  const { context, updateContext, storeContext } = useContext(OrganizationContext)
  const [ delayContextUpdate, setDelayContextUpdate ] = useState(false)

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
      return () => {
        updateContext(context, { currentTeam: team })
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

  return (
    <>
      <Head title='Manage Organization • Full Context Development' />
      {error ? (
        <>
          <Flex maxW='800px' mt='100px' flexDirection='column' alignItems='center'>
            <Icon as={IoSadOutline} h='4rem' w='4rem'/> 
            <Text fontSize='2.6rem' textAlign='center'>We are extremly sorry but due to some technical problems we couldn't load your organization's data.</Text>
            <Text mt='30px' fontSize='1.5rem' color='gray'>
              Please try again and if the problem persists <Text color='#5a6faf' as='span' _hover={LinkHoverStyle}>
                <Link href='/support' as={NextLink}>contact support</Link>
              </Text>.
            </Text>
            <Button leftIcon={<VscRefresh fontSize='1.5rem' />} variant="outline" size='md' mt='30px' onClick={onRetry}>
              Refresh
            </Button>
          </Flex>
        </>
      ) : (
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
                <Heading as='h2' size='md' mb={['25px', '25px']} mt='8px' textTransform='uppercase' fontSize='1rem'>
                  <Icon as={BsBuilding} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>organization overview</Text>
                </Heading>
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
              </>
            )
            : null}
          <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm" >
            <ModalOverlay />
            <StyledModalContent>
              <InviteModalContent memberLimit={memberLimit} teamId={currentTeamId} view='org'/>
            </StyledModalContent>
          </Modal>  
        </>
      )}
    </>
  )
}
