import { useRef, useCallback } from 'react'
 
function useClickOutside(handler) {
  const targetRef = useRef(null)
 
  const handleClickOutside = (event) => {
    const contains = targetRef.current && targetRef.current.contains(event.target)
    handler(contains)
  }
 
  const setup = useCallback(() => {
    const root = document.querySelector('#root')
    root.addEventListener('mousedown', handleClickOutside, true)
    root.addEventListener('touchstart', handleClickOutside, true)
    return () => {
      root.removeEventListener('mousedown', handleClickOutside, true)
      root.removeEventListener('touchstart', handleClickOutside, true)
    }
  }, [])
 
  return { targetRef, setup }
}
 
export default useClickOutside