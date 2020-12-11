import React from "react";
import Layout from "../components/Layout";
import Login from "../components/LoginForm";

const SgProfile = () => {

  return (
    <Layout>
      <div className="wrapper">
        <h1>Account Confirmed</h1>
        <h2>Now you can log in</h2>
      </div>

      <Login />
      <style jsx>{`
        .wrapper {
          max-width: 21rem;
          margin: 0 auto;
          padding: 1rem;
          text-align: center;
        }
      `}</style>
    </Layout>
  );
};

export default SgProfile;