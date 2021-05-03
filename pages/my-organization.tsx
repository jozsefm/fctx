import { useCallback, useEffect, useState } from 'react'
import { getOrganization } from 'lib/manageClientService'
import { OrganizationView } from 'components/OrganizationView'
import { TeamView } from 'components/TeamView'


export default function ManageTeamAccounts() {
  const [teams, setTeams]: [any, any] = useState([])
  const [currentTeam, setCurrentTeam] = useState(null)
  const [orgName, setOrgName] = useState('')
  const [view, setView] = useState('org')

  const loadOrgData = useCallback(async (force?: boolean) => {
    const { teams, orgName, message } = await getOrganization(force)
    // TODO handle displaying the error messages
    setTeams(teams)
    setOrgName(orgName)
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
    {view === 'org' ? <OrganizationView teams={teams} orgName={orgName} onNavigation={onTeamNavigation} refresh={loadOrgData}/> : <TeamView team={currentTeam} onNavigation={onBackNavigation}/>}
  </>)
}
