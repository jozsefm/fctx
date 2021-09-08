import { Ref } from 'faunadb'

export interface OrgData {
  isOrgAdmin: boolean
  orgId: string
  orgHandler: string
  orgDisplayName: string
}

export interface TeamData {
  isTeamAdmin: boolean
  teamId: string
  teamHandler: string
  teamDisplayName: string
}

export interface SessionUser {
  secret: string
  ref: ReturnType<typeof Ref>
  type: 'team' | 'personal'
  accountId: string
  userEmail: string
  name: string
  newEmail?: string
  orgData?: OrgData
  teamData?: TeamData
}