import { clearInvalidationMark, getCacheEntry, markForInvalidation, setCacheEntry } from 'lib/clientCache'
import { SERVER_ERROR } from './commonResponseHelper'
import { mapManageResponse, statusMap } from './manageResponseHelper'

export const getOrganization = async (force) => {
  const { cachedValue, invalidate } = getCacheEntry('organization')
  if (!cachedValue || invalidate || force) {
    try {
      const options = {
        method: 'GET'
      }
  
      if (process.env.NEXT_PUBLIC_DEV) {
        options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
      }

      const result = await fetch(`/api/manage/organization`, options)
      
      const response = await result.json()
      const serverAnswer = {
        status: result.status,
        message: response.message,
        teams: response.teams,
        orgName: response.orgName
      }
      setCacheEntry('organization', mapManageResponse(serverAnswer))
      clearInvalidationMark('organization')
    } catch (error) {
      console.error(error)
      markForInvalidation('organization')
      return {
        status: statusMap.ERROR,
        message: SERVER_ERROR
      }
    } 
  }
  return getCacheEntry('organization').cachedValue
}

export const inviteTeamMembers = async (teamId: string, members: { name?: string; email: string }[]) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        teamId, members
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/manage/invite`, options)

    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      failed: response.failed,
      system: response.system,
      existing: response.existing,
      burner: response.burner,
      delivered: response.delivered,
      exceeding: response.exceeding,
      full: response.full,
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}

export const getInvitedUserData = async (inviteToken, token) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        inviteToken, token
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/manage/user`, options)
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      user: response.user
    }
    return  mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}


export const getTeamData = async (team: any, force?: boolean) => {
  const { cachedValue, invalidate } = getCacheEntry('team')
  if (!cachedValue || invalidate || force) {
    try {
      const options = {
        method: 'POST',
        body: JSON.stringify({
          memberIds: Object.keys(team.members),
          teamId: team.teamId
        }) 
      }
  
      if (process.env.NEXT_PUBLIC_DEV) {
        options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
      }
  
      const result = await fetch(`/api/manage/team`, options)
      
      const response = await result.json()

      const serverAnswer = {
        status: result.status,
        message: response.message,
        team: response.team
      }

      // const serverAnswer = {
      //   status: 200,
      //   message: "OK",
      //   team: [
      //     { email: "miskolczy.jozsef@pm.me", name: "Holy", accountId: "7372f777-0970-4b83-9c6d-a8d2cd55dcb9@fc.tx", status: "invited", admin: false, time: 1620313709713 },
      //     { email: "szemetem@gmail.com", name: "Hali", accountId: "7119f711-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "kovacs.bela@gmail.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "beastmaster64@gmail.com", name: "Beast Master", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "power.ranger2T@gmail.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "john.kell@yahoo.de", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "abel.kiss@gmail.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "hello.kitty@cat.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "valdy@puty.in", name: "Vladimir", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "lowrider1968@gmail.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "streetsamura@gmail.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "trash@gmail.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "spamtrap2@gmail.com", name: "", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "n0k1ll@gmail.com", name: "Pacifist", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 },
      //     { email: "temeto.debrecen.kft@citromail.hu", name: "Halottas", accountId: "7119f712-c5b1-41de-8ce0-c131a6b0f41d@fc.tx", status: "invited", admin: false, time: 1620327170038 }
      //   ]
      // }

      const teamResponse = mapManageResponse(serverAnswer)
      setCacheEntry('team', teamResponse)
      if (Boolean(teamResponse.status)) { // status is only returned when an error occured on the backend.
        markForInvalidation('team')
      } else {
        clearInvalidationMark('team')
      }

    } catch (error) {
      console.error(error)
      markForInvalidation('team')
      return {
        status: statusMap.ERROR,
        message: SERVER_ERROR
      }
    } 
  }
  return getCacheEntry('team').cachedValue
}

export const removeUser = async (memberId, teamId) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        memberId,
        teamId
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/manage/removeuser`, options)
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}

export const resendInvitation = async (memberId, team) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        memberId,
        teamId: team.teamId,
        teamName: team.teamDisplayName
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/manage/resendinvite`, options)
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}

export const changeAdminRights = async (memberId, team, promote) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        promote,
        memberId,
        teamId: team.teamId,
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/manage/teamadmin`, options)
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}

export const getOwnTeamData = async (force?: boolean) => {
  const { cachedValue, invalidate } = getCacheEntry('team')
  if (!cachedValue || invalidate || force) {
    try {
      const options = {
        method: 'POST',
      }
  
      if (process.env.NEXT_PUBLIC_DEV) {
        options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
      }
  
      const result = await fetch(`/api/manage/ownteam`, options)
      
      const response = await result.json()

      const serverAnswer = {
        status: result.status,
        message: response.message,
        ownTeam: response.ownTeam
      }
      const teamResponse = mapManageResponse(serverAnswer)
      setCacheEntry('team', teamResponse)
      if (Boolean(teamResponse.status)) { // status is only returned when an error occured on the backend.
        markForInvalidation('team')
      } else {
        clearInvalidationMark('team')
      }
    } catch (error) {
      console.error(error)
      markForInvalidation('team')
      return {
        status: statusMap.ERROR,
        message: SERVER_ERROR
      }
    } 
  }
  return getCacheEntry('team').cachedValue
}

export const renameTeam = async (teamId, teamDisplayName) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        teamId,
        teamDisplayName
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/manage/renameteam`, options)
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}

export const renameOrg = async (orgDisplayName) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        orgDisplayName
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/manage/renameorg`, options)
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}