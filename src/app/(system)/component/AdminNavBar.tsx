import Image from 'next/image';
import Link from 'next/link';

export default function AdminNavBar() {
  const menu = ['Album'];
  return (
    <>
      <div className="sticky top-0 z-50 ">
        <div className=" absolute left-1/2 transform -translate-x-1/2 top-4">
          <div className="pl-2 pr-9 _bg-zinc-600/50 bg-white/20 rounded-full text-md flex items-center backdrop-blur-xl">
            <Link
              href={'/delivery'}
              className="flex mr-10 rounded-full"
              target="_blank"
            >
              <Image
                src="/logo/360_social_profile-02.png"
                height={55}
                width={55}
                alt="홈링크로고"
              />
            </Link>
            {menu.map((m, i) => (
              <Link
                key={i}
                className=" text-white mx-1 px-2 py-6"
                href={`../delivery/${m.toLowerCase()}`}
              >
                {m}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
