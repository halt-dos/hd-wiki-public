import React from 'react';
import {Redirect} from 'react-router-dom';
import Head from '@docusaurus/Head';

export default function Home() {
  return (
    <>
      <Head><meta httpEquiv="refresh" content="0; url=/introduction/" /></Head>
      <Redirect to="/introduction" />
    </>
  );
}