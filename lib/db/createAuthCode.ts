import { createAuthCodeWithSupabase } from 'lib/server/supabase'
import { nanoid } from 'nanoid'

export const createAuthCode = async ({ hash }) => {
  const authCode = nanoid(5)

  const { data, error } = await createAuthCodeWithSupabase({ hash, authCode })
  return { authCode: data?.[0], error }
}
