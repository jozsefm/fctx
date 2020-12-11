import React from "react";
import Layout from "../components/Layout";
import Login from "../components/LoginForm";

const SgProfile = () => {

  return (
    <Layout>
      <h1>Account Confirmed</h1>
      <h2>Now you can log in</h2>

      <Login />
    </Layout>
  );
};

export default SgProfile;