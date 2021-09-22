import { createClient } from '@supabase/supabase-js'
import { SignupParams } from 'lib/db/signup'
import { pushLog } from './logger'

const supabase = createClient(process.env.SUPABASE_HOST, process.env.SUPABASE_KEY)

export const signupUserWithSupabase = async (params: SignupParams) => {
  try {
    const { data, error } = await supabase
    .from('Users')
    .insert([
      params,
    ])

    if (error) {
      pushLog({ message: 'Supabase returned an error - instead of throwing one', db: 'supabase', error})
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
        .select('hash')
        .eq('email', email)
      
      if (error) {
        pushLog({ message: 'Supabase returned an error - instead of throwing one', db: 'supabase', error})
      }

      return { data, error: Boolean(error) }
    }
    if (hash) {
      let { data, error } = await supabase
        .from('Users')
        .select('sessionLimit, confirmed')
        .eq('hash', hash)
      
      if (error) {
        pushLog({ message: 'Supabase returned an error - instead of throwing one', db: 'supabase', error})
      }
      return { data, error: Boolean(error) }
    }
  } catch (error) {
    pushLog({ message: 'Failed to read the user', db: 'supabase', error })
    return { error: true }
  }
}

export const createSessionWithSupabase = async ({ hash, sessionId }) => {
  try {
    let { data, error } = await supabase
      .from('Sessions')
      .insert([{
        hash,
        sessionId,
      }])
    
    if (error) {
      console.log(error)
      pushLog({ message: 'Supabase returned an error - instead of throwing one', db: 'supabase', error})
    }
    return { data, error: Boolean(error) }
  } catch (error) {
    pushLog({ message: 'Failed to create session', db: 'supabase', error })
    return { error: true }
  }
}

export const getSessionCountWithSupabase = async ({ hash }) => {
  try {
    let { data, error } = await supabase
      .from('Sessions')
      .select('*', { count: 'exact', head: true })
      .eq('hash', hash)
    
    if (error) {
      pushLog({ message: 'Supabase returned an error - instead of throwing one', db: 'supabase', error})
    }
    return { data, error: Boolean(error) }
  } catch (error) {
    pushLog({ message: 'Failed to create session', db: 'supabase', error })
    return { error: true }
  }
}

export const getSessionWithSupabase = async ({ sessionId }) => {
  try {
    let { data, error } = await supabase
      .from('Sessions')
      .select('hash')
      .eq('sessionId', sessionId)
    
    if (error) {
      pushLog({ message: 'Supabase returned an error - instead of throwing one', db: 'supabase', error})
    }
    return { data, error: Boolean(error) }
  } catch (error) {
    pushLog({ message: 'Failed to query session', db: 'supabase', error })
    return { error: true }
  }
}