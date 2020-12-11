import { useState, useCallback, useEffect } from 'react'
import Router from 'next/router'
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '../components/Layout'

// TODO anti spam measures
// I. two step registration UI displaying email and then separately password with 2 honypots
// I. 1. a password field on first step
// I. 2. a repeatPassword field on step two
// II. Fake submitt buttons on both screens
// II. 1. an invisible submitt button before the next button
// II. 2. an invisible extra submit button before the real one
// III. A checkbox on the second step to randomly indicate if they are A human or NOT human
// the variable text should be living elsewhere in the dom using a React.Portal to put it in place
// it should be posted along with the final request
// IV. A 3 second timer with on the final submit button and on the login page as well
// and a description that says you login attempt will be rejected as an anti spam measure if submitted sooner
// It should be animated and display a checkmark at the end of the countdown.

function Signup() {
  const [userData, setUserData] = useState({
    email: '',
    password: '',
    repeatPassword: '',
    checked: false,
    error: '',
    pageLoadTime: Date.now()
  })
  const [currentStep, setCurrentStep] = useState(1)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [checkInstruction] = useState((Math.round(Math.random() * 100)) % 2 === 0 ? 'yes' : 'no')

  const handlePrev = useCallback((event) => {
    if (event.hasOwnProperty('key') || event.hasOwnProperty('keyCode')) {
      if (event.key === 'Enter' || event.keyCode === 13) {
        setCurrentStep(1)
      }
    } else {
      setCurrentStep(1)
    }
  },[])

  const handleNext = useCallback((event) => {
    if (event.hasOwnProperty('key') || event.hasOwnProperty('keyCode')) {
      if (event.key === 'Enter' || event.keyCode === 13) {
        setCurrentStep(2)
      }
    } else {
      setCurrentStep(2)
    }
  }, [])
  
  const handlePasswordVisibility = useCallback(() => {
    setPasswordVisible(!passwordVisible)
  },[passwordVisible])

  const submitHandler = useCallback(async function handleSubmit(event) {
    event.preventDefault()
    setUserData({ ...userData, error: '' })

    const email = userData.email
    const password = userData.password
    const repeatPassword = userData.repeatPassword
    const checked = userData.checked
    const pageLoadTime = userData.pageLoadTime

    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, repeatPassword, checkInstruction, checked, currentStep, pageLoadTime }),
      })

      if (response.status !== 200) {
        throw new Error(await response.text())
      }

      Router.push('/profile-sg')
    } catch (error) {
      console.error(error)
      setUserData({ ...userData, error: error.message })
    }
  },[userData])

  return (
    <Layout>
      <div className="signup">
        <form onSubmit={submitHandler}>
          {currentStep === 1 && (
            <motion.div
              key={1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <label htmlFor="email">Email: </label>
              <input
                type="text"
                id="email"
                name="email"
                value={userData.email}
                onChange={(event) =>
                  setUserData(
                    Object.assign({}, userData, { email: event.target.value })
                  )
                }
                />
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key={2}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <label htmlFor="password">Password: </label>
              <input
                type={passwordVisible ? "text" : "password"}
                id="password"
                name="password"
                value={userData.password}
                onChange={(event) =>
                  setUserData(
                    Object.assign({}, userData, { password: event.target.value })
                  )
                }
              />
              <button onClick={handlePasswordVisibility} type="button">O</button>
            </motion.div>
          )}

          {currentStep === 2 && (
              <motion.div
                key={3}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <label htmlFor="checkmark">Click: </label>
                <input
                  type="checkbox"
                  id="checkbox"
                  name="checkbox"
                  checked={userData.checked}
                  onChange={(event) =>
                    setUserData(
                      Object.assign({}, userData, { checked: event.target.value })
                    )
                  }
                />
              </motion.div>
          )}

          {currentStep === 1 && (
            <div
              className="sign-up"
            >
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={userData.password}
                onChange={(event) =>
                  setUserData(
                    Object.assign({}, userData, { password: event.target.value })
                  )
                }
                tabIndex={-1}
                autoComplete="false"
              />
            </div>
          )}
          
          {currentStep === 2 && (
            <div
              className="sign-up"
            >
              <label htmlFor="password-repeat">Repeat password</label>
              <input
                type="password"
                id="password-repeat"
                name="password-repeat"
                value={userData.repeatPassword}
                onChange={(event) =>
                  setUserData(
                    Object.assign({}, userData, { repeatPassword: event.target.value })
                  )
                }
                tabIndex={-1}
                autoComplete="false"
              />
            </div>
          )}
          
          {currentStep === 1 && <button type="submit" className="sign-up" tabIndex={-1}>Sign up</button>}
          {currentStep === 2 && <span className="nav-link" onClick={handlePrev} onKeyPress={handlePrev} tabIndex={0}>&lt;- Previous</span>}
          {currentStep === 1 && <span className="nav-link" onClick={handleNext} onKeyPress={handleNext} tabIndex={0}>Next -&gt;</span>}
          {currentStep === 2 && <button type="submit">Sign up</button>}

          {userData.error && <p className="error">Error: {userData.error}</p>}
        </form>
      </div>
      <style jsx>{`
        .signup {
          max-width: 340px;
          margin: 0 auto;
          padding: 1rem;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        form {
          display: flex;
          flex-flow: column;
        }
        label {
          font-weight: 600;
        }
        input {
          padding: 8px;
          margin: 0.3rem 0 1rem;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        .error {
          margin: 0.5rem 0 0;
          color: brown;
        }
        .sign-up {
          position: fixed;
          top: -500px;
          left: -500px;
        }
        }
        .nav-link {
          color: blue;
          text-decoration: underline;
          margin: 10px 0;
        }
        .nav-link:hover {
          cursor: pointer;
        }
      `}</style>
    </Layout>
  )
}

export default Signup