import React from "react";
import { NotionRenderer, BlockMapType } from "react-notion";
import Link from "next/link";
import fetch from "node-fetch";

export async function getStaticProps({ params }) {

  return {
    props: {
      chapter: params.id
    }
  };
}

export async function getStaticPaths(context) {

  return {
    paths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(id => ({
      params: {
        id
      }
    })),
    fallback: false
  };
}

const TrainingTarget = ({ chapter }) => {

  return (
    <>
      <main>
        <h1>Training { chapter }</h1>
      </main>
    </>
  );
};

export default TrainingTarget;