import { getSessionWithSupabase } from 'lib/server/supabase'

export const getSession = async ({ sessionId }) => {
  const { data, error } = await getSessionWithSupabase({ sessionId })
  return { exists: data && data.length && Boolean(data[0]), error }
}
