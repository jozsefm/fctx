import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getOrganization } from 'lib/manageClientService'
import { OrganizationView } from 'components/OrganizationView'
import { TeamView } from 'components/TeamView'
import { TeamOnlyView } from 'components/TeamOnlyView'
import { OrganizationProvider, OrganizationContext } from 'contexts/OrganizationProvider'
import { Box } from '@chakra-ui/layout'
import { UserContext } from 'contexts/UserProvider'

export default function ManageTeamAccounts() {
  return <OrganizationProvider>
    <PageContent />
  </OrganizationProvider>
}


const PageContent = () => {
  const [ teams, setTeams ]: [any[], any] = useState([])
  const [ orgName, setOrgName ] = useState('')
  const [ view, setView ] = useState('org')
  const [ error, setError ] = useState('')
  const { context, updateContext, storeContext } = useContext(OrganizationContext)
  const { user } = useContext(UserContext)

  const loadOrgData = useCallback((force?: boolean) => {
    return getOrganization(force).then((result) => {
      const { teams, orgName, message } = result
      setTeams(teams)
      setOrgName(orgName)
      setError(message)

      return Promise.resolve(teams)
    })
  }, [])

  useEffect(() => {
    if (user.isOrgAdmin) {
      loadOrgData()
    } else if (user.isTeamAdmin) {
      setView('teamOnly')
    }
  }, [user])

  useEffect(() => {
    // to trigger loading state in orgView if the user tries to reload after a failed network request.
    let newContext
    if (context.loading) {
      setTeams([])
      setError('')
      newContext = { loading: false }
    }

    if (context.reload) {
      if (context.view !== 'teamOnly') {
        //promise form is used to avoid blocking the UI while reloading the data
        loadOrgData(true).then((teams) => {
          if (context.view === 'team') {
            const currentTeam = teams.find(team => team.teamId === context.currentTeam.teamId)
            storeContext({
              currentTeam: {
                ...currentTeam,
                forceReload: true
              }
            })
          }
        })
        
        newContext = newContext || {}
        newContext.reload = false
      }
    }

    if (newContext) {
      updateContext(context, newContext)
    }
  }, [context, teams])

  const onTeamNavigation = useCallback(() => {
    setView('team')
  }, [teams])
  
  const onBackNavigation = useMemo(() => {
    return user.isOrgAdmin ? () => {
      setView('org')
    } : null
  }, [user])

  return (
    <Box minW='790px'>
      {view === 'org'
        ? <OrganizationView
            teams={teams}
            orgName={orgName}
            onNavigation={onTeamNavigation}
            error={error}
          />
        : view === 'teamOnly'
          ? <TeamOnlyView />
          : <TeamView onNavigation={onBackNavigation} />
      }
    </Box>
  )
}