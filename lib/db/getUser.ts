import { getUserWithSupabase } from 'lib/server/supabase'


export const getUser = async ({ hash, email }: { hash?, email? }) => {
  const { data, error } = await getUserWithSupabase({ hash, email, query : hash ? 'sessionLimit, confirmed' : 'hash, name' })
  return { user: data && data.length && data[0], error }
}
