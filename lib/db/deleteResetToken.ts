import { deleteResetTokenWithSupabase } from 'lib/server/supabase'

export const deleteResetToken = async ({ token }) => {
  const { error } = await deleteResetTokenWithSupabase({ token, optional: false })
  return { error }
}
