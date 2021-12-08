import { storeAnswer } from 'lib/db/storeAnswer'
import { storeRating } from 'lib/db/storeRating'
import { validateRequestData, validateRating, validateChapter, validateQuestion, validateAnswer } from './general'

export async function handleRatingFeedbackRequest(req, logger) : Promise<{ error? }> {
  let vr //validation result

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { error: true }

  const { data } = vr
  const { rating, chapter } = data

  vr = validateRating(rating, logger)
  if (!vr.OK) return { error: true }

  vr = validateChapter(chapter, logger)
  if (!vr.OK) return { error: true }

  const userId = req.session?.get('user')?.accountId
  const sessionId = req.cookies['fcd-session-id']
  const dbEntryParams = {
    chapter,
    rating,
    sessionId
  }

  if (userId) {
    dbEntryParams['userId'] = userId
  }

  const result = await storeRating(dbEntryParams)
  return result
}


export async function handleAnswerFeedbackRequest(req, logger) : Promise<{ error? }> {
  let vr //validation result

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { error: true }

  const { data } = vr
  const { question, answer } = data

  vr = validateQuestion(question, logger)
  if (!vr.OK) return { error: true }

  vr = validateAnswer(answer, logger)
  if (!vr.OK) return { error: true }

  const dbEntryParams = {
    question,
    answer
  }

  const result = await storeAnswer(dbEntryParams)
  return result
}