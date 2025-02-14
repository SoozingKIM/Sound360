import NavBar from '@/app/[locale]/(user)/components/navbar';
import GoToHome from '@/app/[locale]/(user)/components/goToHome';
export default function Layout({ children }) {
  return (
    <>
      <NavBar />
      <GoToHome />
      <main className=' text-white m-0 p-0'>{children}</main>
      {/* <Footer /> */}
    </>
  );
}
