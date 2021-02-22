import React from "react";
import withSession, { SSRHandlerWithSession } from "../lib/session";
import PropTypes from "prop-types";

const SsrProfile = ({ user }) => {
  return (
    <div style={{color: 'white'}}>
      <h1>Your GitHub profile</h1>
      <h2>
        This page uses{" "}
        <a href="https://nextjs.org/docs/basic-features/pages#server-side-rendering">
          Server-side Rendering (SSR)
        </a>{" "}
        and{" "}
        <a href="https://nextjs.org/docs/basic-features/data-fetching#getserversideprops-server-side-rendering">
          getServerSideProps
        </a>
      </h2>

      {user?.isLoggedIn && (
        <>
          <h1>
            User:
          </h1>
          <pre>{JSON.stringify(user, undefined, 2)}</pre>
        </>
      )}
    </div>
  );
};

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get("user");

  if (user === undefined) {
    res.setHeader("location", "/login");
    res.statusCode = 302;
    res.end();
    return { props: {} };
  }

  return {
    props: { user: req.session.get("user") },
  };
} as SSRHandlerWithSession);

export default SsrProfile;

function githubUrl(login) {
  return `https://api.github.com/users/${login}`;
}

SsrProfile.propTypes = {
  user: PropTypes.shape({
    isLoggedIn: PropTypes.bool,
    login: PropTypes.string
  }),
};