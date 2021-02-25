import InnerHTML from 'dangerously-set-html-content'
import * as types from 'lib/notion/types'

export const CustomHtml: React.FC<{ html }> = ({ html }) => {
  if (html) {
    return null
  }

  return <InnerHTML html={html} />
}