import { Flex, Heading, Spinner, Text, Icon, Tooltip, useBreakpointValue } from '@chakra-ui/react'
import withSession, { SSRHandlerWithSession } from 'lib/session'
import Head from 'components/Head'
import { useCallback, useContext, useEffect, useState } from 'react'
import { IoPersonOutline } from 'react-icons/io5'
import { UserContext } from 'contexts/UserProvider'
import { getProfile } from 'lib/services/profileClientService'
import { GroupLoadErrorState } from 'components/GroupLoadErrorState'
import { BiEdit, BiIdCard } from 'react-icons/bi'
import { HiOutlineMail } from 'react-icons/hi'
import { ActionButton } from 'elements/Button'
import { VscAccount } from 'react-icons/vsc'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')

  if (user === undefined) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
  }
  
  return {
    props: {
      ssrUser: {
        name: user.name,
        email: user.userEmail,
        type: user.type,
        isOrgAdmin: user.orgData?.isOrgAdmin || null,
        isTeamAdmin: user.teamData?.isTeamAdmin || null,
      }
    }
  }
  
} as SSRHandlerWithSession)

export default function MyAccount({ ssrUser }) {
  const [loadingState, setLoadingState] = useState('loaded')
  const [error, setError] = useState(false)
  const [profile, setProfile] = useState({
    name: ssrUser.name,
    email: ssrUser.email,
    type: getUserType(ssrUser)
  })
  const { user } = useContext(UserContext)
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const [ isNameTooltipOpen, setIsNameTooltipOpen ]: [any, any] = useState(false)
  const [ nameTimeoutId, setNameTimeoutId ]: [any, any] = useState(0)
  const [ isEmailTooltipOpen, setIsEmailTooltipOpen ]: [any, any] = useState(false)
  const [ emailTimeoutId, setEmailTimeoutId ]: [any, any] = useState(0)

  const loadProfile = useCallback(async (user) => {
    setLoadingState('loading')
    const { error, email } = await getProfile()
    if (error) {
      setError(true)
    } else {
      setProfile({
        name: user.userName,
        email,
        type: getUserType(user)
      })
      setError(false) // after a failed attempt we need to set it otherwise the error screen won't go away.
    }
    setLoadingState('loaded')
  }, [])

  useEffect(() => {
    // TODO reload the data later after it's updated. maybe update it in the session as well
    // loadProfile(user)
  }, [user])

  const openNameTooltip = useCallback(() => {
    setIsNameTooltipOpen(true)
    clearTimeout(nameTimeoutId)
    const tid = setTimeout(() => {
      setIsNameTooltipOpen(false)
    }, 2000)
    setNameTimeoutId(tid)
  }, [nameTimeoutId])

  const closeEditTooltip = useCallback(() => {
    setIsNameTooltipOpen(false)
  }, [])

  const openEmailTooltip = useCallback(() => {
    setIsEmailTooltipOpen(true)
    clearTimeout(emailTimeoutId)
    const tid = setTimeout(() => {
      setIsEmailTooltipOpen(false)
    }, 2000)
    setEmailTimeoutId(tid)
  }, [emailTimeoutId])

  const closeEmailTooltip = useCallback(() => {
    setIsEmailTooltipOpen(false)
  }, [])

  return <>
    <Head title='My Account • Full Context Development' />
    <Flex minW='790px' justifyContent='center' flexDir='column'>
      {error
        ? <GroupLoadErrorState groupType='account' onRetry={loadProfile} />
        : <>
          <Heading as="h1" size="lg" color='black' textAlign='center' mt='20px'>
            {loadingState === 'loading' ? (
                <span>Loading account data <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
              ) : (
              <Text>Your Profile</Text>
            )}
          </Heading>
          {Boolean(profile) && loadingState === 'loaded'
            ? (
              <>
                <Heading as='h2' size='md' mb={['25px', '25px']} mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center'>
                  <Icon as={IoPersonOutline} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>personal details</Text>
                </Heading>
                <Flex flexDir='column' mt='20px' maxW='500px' minW='300px' ml='auto' mr='auto'>
                  <Flex w='100%' justifyContent='space-between' mb='20px' h='35px'>
                    <Flex
                      minW='85px'
                      justifyContent='left'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={VscAccount} mr='5px' /><Text>Type:</Text>
                    </Flex>
                    <Flex w='100%' justifyContent='left' alignItems='center' pl='20px'>{profile.type}</Flex>
                  </Flex>
                  <Flex w='100%' justifyContent='space-between' mb='20px' h='35px'>
                    <Flex
                      minW='85px'
                      justifyContent='left'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={BiIdCard} mr='5px' /><Text>Name:</Text>
                    </Flex>
                    <Flex w='100%' justifyContent='left' alignItems='center' pl='20px'>{profile.name}</Flex>
                    <Flex
                      pl='12px'
                      minW='50px'
                      alignItems='center'
                    >
                      <Tooltip
                        label="Edit Name"
                        aria-label="A tooltip saying: Edit Name"
                        fontSize="sm"
                        placement={tooltipStart}
                        closeOnClick
                        isOpen={isNameTooltipOpen}
                      >
                        <ActionButton
                          leftIcon={<BiEdit fontSize='1.4rem' />}
                          variant="outline"
                          size='sm'
                          colorScheme='green'
                          onMouseEnter={openNameTooltip}
                          onMouseLeave={closeEditTooltip}
                          onClick={null}
                        />
                      </Tooltip>
                    </Flex>
                  </Flex>
                  <Flex w='100%' justifyContent='space-between' h='35px'>
                    <Flex
                      minW='85px'
                      justifyContent='left'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={HiOutlineMail} mr='5px' /><Text>Email:</Text>
                    </Flex>
                    <Flex w='100%' justifyContent='left' alignItems='center' pl='20px'>{profile.email}</Flex>
                    <Flex
                      pl='12px'
                      minW='50px'
                      alignItems='center'
                    >
                      <Tooltip
                        label="Edit Email"
                        aria-label="A tooltip saying: Edit Email"
                        fontSize="sm"
                        placement={tooltipStart}
                        closeOnClick
                        isOpen={isEmailTooltipOpen}
                      >
                        <ActionButton
                          leftIcon={<BiEdit fontSize='1.4rem' />}
                          variant="outline"
                          size='sm'
                          colorScheme='green'
                          onMouseEnter={openEmailTooltip}
                          onMouseLeave={closeEmailTooltip}
                          onClick={null}
                        />
                      </Tooltip>
                    </Flex>
                  </Flex>
                </Flex>
              </>
            )
          : null}
        </>
      }
    </Flex>
  </>
}

function getUserType(user) {
  console.log(user)
  return user.type === 'personal'
  ? 'Personal'
  : user.isOrgAdmin
    ? 'Organization Admin'
    : user.isTeamAdmin
      ? 'Team Admin'
      : 'Team Member'
}