import { useRef, useEffect } from 'react'
 
function useClickOutside(handler) {
  const targetRef = useRef(null)
 
  const handleClickOutside = (event) => {
    const contains = targetRef.current && targetRef.current.contains(event.target)
    handler(contains)
  }
 
  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside, true)
    document.addEventListener('touchstart', handleClickOutside, true)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside, true)
      document.removeEventListener('touchstart', handleClickOutside, true)
    }
  }, [])
 
  return { targetRef }
}
 
export default useClickOutside