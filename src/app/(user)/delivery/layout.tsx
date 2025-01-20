import Footer from '@/app/(user)/components/footer';
import NavBar from '@/app/(user)/components/navbar';

export default function Layout({ children }) {
  return (
    <>
      {/* <NavBar /> */}
      <main className='text-white m-0 p-0'>{children}</main>
      {/* <Footer /> */}
    </>
  );
}
