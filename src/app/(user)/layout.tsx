import NavBar from '@/app/(user)/components/navbar';
import GoToHome from '@/app/(user)/components/goToHome';
export default function Layout({ children }) {
  return (
    <>
      <NavBar />
      <GoToHome />
      <main className='text-white m-0 p-0'>{children}</main>
      {/* <Footer /> */}
    </>
  );
}
