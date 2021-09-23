import { getSessionCountWithSupabase } from 'lib/server/supabase'


export const getSessionCount = async ({ hash }) => {
  const { data, error } = await getSessionCountWithSupabase({ hash })
  return { sessions: !data || !data.length || !data[0] ? 0 : data[0], error }
}
