import NavBar from '@/app/[locale]/(user)/components/navbar';
import GoToHome from '@/app/[locale]/(user)/components/goToHome';
export default function Layout({ children, create, list }) {
  return (
    <>
      <NavBar />
      <GoToHome />
      <main className='h-auto w-screen text-white m-0'>
        {children}
        <div>{create}</div>
        <div>{list}</div>
      </main>
      {/* <Footer /> */}
    </>
  );
}
