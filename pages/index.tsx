import Head from '../components/Head'
import { Text } from '@chakra-ui/react'
import styled from '@emotion/styled'

const Dummy = styled.main`
  height: calc(100vh - 146px);;
  max-width: 100%;
  background-color: transparent;
  text-align: center;
  color: white;
  margin-top: 50px;
  letter-spacing: 1px;

  h1 {
    font: bold 80px Poppins, sans-serif;
    // text-shadow: 0px 0px 15px #00ffffc9;;
    margin: 10px 0;
    text-decoration: none;
    background: -webkit-linear-gradient(-70deg,#a2facf,#64acff);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone;
    // color: #e1e1e1;
    // text-shadow: 0 2px 2px rgba(0,0,0,.5);
    // background-image: linear-gradient(60deg, #ffffffb3, #ffffff9c);
    // background-clip: text;
    // text-fill-color: transparent;
  }
`

const Sub = styled(Text)`
  margin-top: 100px;
  font-size: 25px;
`

export default function Index() {
  return (
    <>
      <Head />
      <Dummy>
        <h1>Learn Full Context Software Development</h1>
      </Dummy>
    </>
  )
}


// import React from "react";
// import Layout from "../components/Layout";

// const Home = () => (
//   <Layout>
//     <h1>
//       <img
//         src="/GitHub-Mark-32px.png"
//         width="32"
//         height="32"
//         style={{ marginRight: ".3em", verticalAlign: "middle" }}
//       />
//       <a href="https://github.com/vvo/next-iron-session">next-iron-session</a> -
//       Authentication example
//     </h1>

//     <p>
//       This example creates an authentication system that uses a{" "}
//       <b>signed and encrypted cookie to store session data</b>.
//     </p>

//     <p>
//       It uses current best practices as for authentication in the Next.js
//       ecosystem:
//       <br />
//       1. <b>no `getInitialProps`</b> to ensure every page is static
//       <br />
//       2. <b>`useUser` hook</b> together with `
//       <a href="https://swr.now.sh/">swr`</a> for data fetching
//     </p>

//     <h2>Features</h2>

//     <ul>
//       <li>Logged in status synchronized between browser windows/tabs</li>
//       <li>Layout based on logged in status</li>
//       <li>All pages are static</li>
//       <li>Session data is signed and encrypted in a cookie</li>
//     </ul>

//     <h2>Steps to test the functionality:</h2>

//     <ol>
//       <li>Click login and enter your GitHub username.</li>
//       <li>
//         Click home and click profile again, notice how your session is being
//         used through a token stored in a cookie.
//       </li>
//       <li>
//         Click logout and try to go to profile again. You'll get redirected to
//         the `/login` route.
//       </li>
//     </ol>
//     <style jsx>{`
//       li {
//         margin-bottom: 0.5rem;
//       }
//     `}</style>
//   </Layout>
// );

// export default Home;