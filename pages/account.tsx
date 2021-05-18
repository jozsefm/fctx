import { Flex, Heading, Spinner, Text, Icon } from '@chakra-ui/react'
import withSession, { SSRHandlerWithSession } from 'lib/session'
import Head from 'components/Head'
import { useCallback, useContext, useEffect, useState } from 'react'
import { IoPersonOutline } from 'react-icons/io5'
import { UserContext } from 'contexts/UserProvider'
import { getProfile } from 'lib/services/profileClientService'
import { GroupLoadErrorState } from 'components/GroupLoadErrorState'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')

  if (user === undefined) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
  }
  
  return { props: {} }
  
} as SSRHandlerWithSession)

export default function MyAccount() {
  const [loadingState, setLoadingState] = useState('loading')
  const [error, setError] = useState(false)
  const [profile, setProfile] = useState(null)
  const { user } = useContext(UserContext)

  const loadProfile = useCallback(async () => {
    setLoadingState('loading')
    const { error, email } = await getProfile()
    if (error) {
      setError(true)
    } else {
      setProfile({ name: user.userName, email })
      setError(false) // after a failed attempt we need to set it otherwise the error screen won't go away.
    }
    setLoadingState('loaded')
  }, [user])

  useEffect(() => {
    loadProfile()
  }, [])

  return <>
    <Head title='My Account • Full Context Development' />
    <Flex minW='790px' justifyContent='center' flexDir='column'>
      {error
        ? <GroupLoadErrorState groupType='account' onRetry={loadProfile} />
        : <>
          <Heading as="h1" size="lg" color='black' textAlign='center' mt='20px'>
            {Boolean(loadingState === 'loading') ? (
                <span>Loading account data <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
              ) : (
              <Text>My Account</Text>
            )}
          </Heading>
          {Boolean(profile)
            ? (
              <>
                <Heading as='h2' size='md' mb={['25px', '25px']} mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center'>
                  <Icon as={IoPersonOutline} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>personal details</Text>
                </Heading>
                <Flex flexDir='column'>
                  <Flex w='100%' justifyContent='space-between'>
                    <Flex w='40%'>Name</Flex>
                    <Flex w='60%'>{profile.name}</Flex>
                  </Flex>
                  <Flex w='100%' justifyContent='space-between'>
                    <Flex w='40%'>Email</Flex>
                    <Flex w='60%'>{profile.email}</Flex>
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