import { createClient } from '@supabase/supabase-js'
import { Console } from 'console'
import { SignupParams } from 'lib/db/signup'
import { pushLog } from './logger'

const supabase = createClient('https://covpygqhmofwekbdxqvc.supabase.co', process.env.SUPABASE_KEY)

export const signupUserWithSupabase = async (params: SignupParams) => {
  try {
    const { data, error } = await supabase
    .from('Users')
    .insert([
      params,
    ])

    if (error) {
      pushLog({ message: 'Supabase returned and error - instead of throwing one', db: 'supabase', error})
    }
    console.log(data, error)
    return { data, error: Boolean(error) }
  } catch (error) {
    console.log('fail signup')
    pushLog({ message: 'Failed to sign up the user', db: 'supabase', error })
    return { error: true }
  }
}

export const getUserWithSupabase = async ({ email, hash }) => {
  try {
    if (email) {
      let { data, error } = await supabase
        .from('Users')
        .select("*")
        .eq('email', email)
      
      if (error) {
        console.log('error get')
        pushLog({ message: 'Supabase returned and error - instead of throwing one', db: 'supabase', error})
      }

      return { data, error: Boolean(error) }
    }
    if (hash) {
      let { data, error } = await supabase
        .from('Users')
        .select("*")
        .eq('hash', hash)
      
      if (error) {
        pushLog({ message: 'Supabase returned and error - instead of throwing one', db: 'supabase', error})
      }
      console.log(data, error)
      return { data, error: Boolean(error) }
    }
  } catch (error) {
    pushLog({ message: 'Failed to read the user', db: 'supabase', error })
    return { error: true }
  }
}