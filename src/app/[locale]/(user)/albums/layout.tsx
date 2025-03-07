import { ReactNode } from 'react';

export default function AlbumsLayout({
  children,
  viewer,
}: {
  children: ReactNode;
  viewer: ReactNode;
}) {
  return (
    <div className='h-auto w-auto justify-center items-center text-center'>
      <div>{viewer}</div>
      <div>{children}</div>
    </div>
  );
}
