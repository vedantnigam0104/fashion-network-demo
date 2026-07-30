import { cookies } from 'next/headers';
import React from 'react';
import Home from './_page';

const HomeRoot = async () => {
  const userTokenCookie = (await cookies()).get('UserToken');
  const userTokenRaw = userTokenCookie ? userTokenCookie.value : undefined;

  return <Home userTokenRaw={userTokenRaw} />;
};

export default HomeRoot;
