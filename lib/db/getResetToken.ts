import { getResetTokenWithSupabase } from 'lib/server/supabase'

export const getResetToken = async ({ token }) => {
  const { data, error } = await getResetTokenWithSupabase({ token })
  return { token: data?.[0], error }
}
