import { cookies } from 'next/headers';
import React from 'react';
import Discover from './_page';

const DiscoverRoot = async () => {
  const userTokenCookie = (await cookies()).get('UserToken');
  const userTokenRaw = userTokenCookie ? userTokenCookie.value : undefined;

  return <Discover userToken={userTokenRaw} />;
};

export default DiscoverRoot;
