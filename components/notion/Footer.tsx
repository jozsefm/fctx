import { useCallback } from 'react'
import * as config from 'lib/notion/config'
import { PageProps } from 'lib/notion/types'

import styles from './styles.module.css'

// TODO: merge the data and icons from PageSocial with the social links in Footer

export const Footer: React.FC<{
  navigation: PageProps["footerData"]
}> = ({ navigation }) => {
  return (
    <footer className={styles.footer}>
      {!!navigation && <div>{navigation.prev?.title}</div>}
      {!!navigation && <div>{navigation.next?.title}</div>}
    </footer>
  )
}