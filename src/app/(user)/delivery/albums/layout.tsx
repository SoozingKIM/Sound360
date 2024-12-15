import { ReactNode } from 'react';

export default function AlbumsLayout({
  children,
  viewer,
}: {
  children: ReactNode;
  viewer: ReactNode;
}) {
  return (
    <div className='h-screen w-full justify-center items-center text-center'>
      {/* <h1>hello {albumId}</h1> */}
      {/* <div className='text-center border'> */}
      <div>{viewer}</div>
      <div>{children}</div>
      {/* </div> */}
    </div>
  );
}
