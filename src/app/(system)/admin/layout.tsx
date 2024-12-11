import AdminNavBar from '../component/AdminNavBar';

export default function Layout({ children }) {
  return (
    <section className="bg-neutral-800 text-white m-0 p-0 w-full h-screen ">
      <AdminNavBar />
      {children}
    </section>
  );
}
