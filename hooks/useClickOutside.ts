import { useRef, useEffect } from 'react'
 
function useClickOutside(handler) {
  const targetRef = useRef(null)
 
  const handleClickOutside = (event) => {
    const contains = targetRef.current && targetRef.current.contains(event.target)
    handler(contains)
  }
 
  useEffect(() => {
    document.addEventListener('click', handleClickOutside, true)
    return () => {
      document.removeEventListener('click', handleClickOutside, true)
    }
  }, [])
 
  return { targetRef }
}
 
export default useClickOutside