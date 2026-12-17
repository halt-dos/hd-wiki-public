import React from 'react';
import {Redirect, useLocation} from '@docusaurus/router';
import Head from '@docusaurus/Head';

// Placeholder for v9 docs not written yet: send the reader to the same page in v8.
// Remove <V8Redirect /> from a v9 page once its real content is added.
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
