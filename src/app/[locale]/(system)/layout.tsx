import NavBar from '@/app/[locale]/(user)/components/navbar';
import GoToHome from '@/app/[locale]/(user)/components/goToHome';
export default function Layout({ children }) {
  return (
    <>
      <NavBar />
      <GoToHome />
      <main className='h-screen w-screen text-white m-0 pt-[80px]'>
        {children}
      </main>
      {/* <Footer /> */}
    </>
  );
}
