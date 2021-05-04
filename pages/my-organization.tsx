import { useCallback, useContext, useEffect, useState } from 'react'
import { getOrganization } from 'lib/manageClientService'
import { OrganizationView } from 'components/OrganizationView'
import { TeamView } from 'components/TeamView'
import { OrganizationProvider, OrganizationContext } from 'contexts/OrganizationProvider'


export default function ManageTeamAccounts() {
  return <OrganizationProvider>
    <PageContent />
  </OrganizationProvider>
}


const PageContent = () => {
  const [teams, setTeams]: [any[], any] = useState([])
  const [orgName, setOrgName] = useState('')
  const [view, setView] = useState('org')
  const [error, setError] = useState('')
  const {context, updateContext, storeContext} = useContext(OrganizationContext)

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
    loadOrgData()
  }, [])

  useEffect(() => {
    // to trigger loading state in orgView if the user tries to reload after a failed network request.
    let newContext
    if (context.loading) {
      setTeams([])
      setError('')
      newContext = { loading: false}
    }

    if (context.reload) {
      loadOrgData(true).then((teams) => {
        if (context.updateTeam) {
          const currentTeam = teams.find(team => team.teamId === context.currentTeam.teamId)
          storeContext({
            updateTeam: false,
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

    if (newContext) {
      updateContext(context, newContext)
    }
  }, [context, teams])

  const onTeamNavigation = useCallback((team) => {
    setView('team')
  }, [teams])
  
  const onBackNavigation = useCallback((team) => {
    setView('org')
  },[])

  return (
    <>
      {view === 'org'
        ? <OrganizationView
            teams={teams}
            orgName={orgName}
            onNavigation={onTeamNavigation}
            error={error}
          />
        : <TeamView
            onNavigation={onBackNavigation}
          />
      }
    </>
  )
}