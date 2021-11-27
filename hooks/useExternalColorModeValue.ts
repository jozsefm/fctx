import { useEffect, useState } from 'react'
import useDarkMode from 'use-dark-mode'
 
function useExternalColorModeValue(lightValue, darkValue) {
  const darkMode = useDarkMode(false)
  const [value, setValue] = useState(darkMode.value ? darkValue : lightValue)
  
  useEffect(() => {
    setValue(darkMode.value ? darkValue : lightValue)
  }, [darkMode.value])

  return value
}
 
export default useExternalColorModeValue