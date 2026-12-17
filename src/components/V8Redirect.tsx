import React from 'react';
import {Redirect, useLocation} from '@docusaurus/router';
import Head from '@docusaurus/Head';

export default function V8Redirect() {
  const {pathname} = useLocation();
  const to = pathname.replace(/^\/v9\//, '/');
  return (
    <>
      <Head><meta httpEquiv="refresh" content={`0; url=${to}`} /></Head>
      <Redirect to={to} />
    </>
  );
}
