import Head from '../components/Head'
import { Text } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { useContext } from 'react'
import { UserContext } from '../contexts/UserProvider'

const Dummy = styled.main`
  height: calc(100vh - 146px);;
  max-width: 100%;
  background-color: transparent;
  text-align: center;
  color: white;
  margin-top:10px;
  letter-spacing: 1px;

  h1 {
    font: bold 80px Poppins, sans-serif;
    margin: 10px 0;
    text-decoration: none;
    background: -webkit-linear-gradient(-70deg,#a2facf,#64acff);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone;
  }
`

const Sub = styled(Text)`
  margin-top: 100px;
  font-size: 25px;
`

export default function Index() {
  const { user } = useContext(UserContext)
  return (
    <>
      <Head />
      {!user.loggedIn && (
        <Dummy>
          <h1>Full Context Software Development</h1>
        </Dummy>
      )}
      {user.loggedIn && (
        <Dummy>
          <h1>Welcome to your dashboard</h1>
        </Dummy>
      )}
    </>
  )
}