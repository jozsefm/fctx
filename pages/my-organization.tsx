import { useCallback, useEffect, useState } from 'react'
import { getOrganization } from 'lib/manageClientService'
import { OrganizationView } from 'components/OrganizationView'
import { TeamView } from 'components/TeamView'


export default function ManageTeamAccounts() {
  const [teams, setTeams]: [any, any] = useState([])
  const [currentTeam, setCurrentTeam] = useState(null)
  const [orgName, setOrgName] = useState('')
  const [view, setView] = useState('org')
  const [error, setError] = useState('')

  const loadOrgData = useCallback(async (force?: boolean, showLoading?: boolean) => {
    // to trigger loading state in orgView if the user tries to reload after a failed network request.
    if (showLoading) {
      setTeams([])
      setError('')
    }

    const { teams, orgName, message } = await getOrganization(force)
    setTeams(teams)
    setOrgName(orgName)
    setError(message)
  }, [])

  useEffect(() => {
    loadOrgData()
  }, [])

  const onTeamNavigation = useCallback((team) => {
    setCurrentTeam(team)
    setView('team')
  }, [teams])
  
  const onBackNavigation = useCallback((team) => {
    setCurrentTeam(null)
    setView('org')
  },[])

  return (<>
    {view === 'org'
      ? <OrganizationView
          teams={teams}
          orgName={orgName}
          onNavigation={onTeamNavigation}
          refresh={loadOrgData}
          error={error}
        />
      : <TeamView
          team={currentTeam}
          onNavigation={onBackNavigation}
        />
    }
  </>)
}
