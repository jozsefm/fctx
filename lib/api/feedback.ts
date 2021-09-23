import { storeRating } from 'lib/server/faunaDb'
import { validateRequestData, validateRating, validateChapter } from './general'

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

  const result = await storeRating(dbEntryParams, logger)
  return result
}