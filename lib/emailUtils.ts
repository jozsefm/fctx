export const trimSemis = (str: string) => {
  if (str?.length) {
    if (str[str.length - 1] === ';') {
      str = str.slice(0, -1)
    }
    if (str[0] === ';') {
      str = str.slice(1, -1)
    }
  }
  return str
}

export const getEmailList = ref => {
  let emails = ref.current?.value?.replace(/\s+/g, '')
  
  return trimSemis(emails)?.split(';')
}