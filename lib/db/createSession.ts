import { createSessionWithSupabase } from 'lib/supabase'


export const createSession = async ({ hash }) => {
  const { data, error } = await createSessionWithSupabase({ hash })
  return { session: data && data.length && data[0], error }
}
