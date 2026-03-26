import type { PropsWithChildren } from 'react';

import Footer from './Footer';
import Header from './Header';

const MainLayout = async ({ children }: PropsWithChildren) => {
  return (
    <div className='flex min-h-screen flex-col'>
      <Header session={[]} />
      <div className='flex-1'>
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
