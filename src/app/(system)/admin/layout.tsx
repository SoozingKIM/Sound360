import { ReactNode } from 'react';
import AdminNavBar from '../component/AdminNavBar';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <section className='bg-neutral-800 text-white m-0 p-0 w-full h-screen '>
      <AdminNavBar />
      {children}
    </section>
  );
}
