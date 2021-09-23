export const storeLoginStatus = (status) => {
  if (status !== 'keep') {
    window.localStorage.setItem('loggedIn', status ? 'true' : 'false')
  }
}

export const getStoredLoginStatus = () => {
  return window.localStorage.getItem('loggedIn') === 'true'
}

export const setupLoginTracking = (callback) => {
  window.addEventListener('storage', (event) => {
    if (event.storageArea !== localStorage) return
    if (event.key === 'loggedIn') {
      const status = event.newValue === 'true'
      callback({ loggedIn: status })
    }
  })
}

