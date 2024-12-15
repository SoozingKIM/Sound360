import { ReactNode } from 'react';

export default function AlbumsLayout({ children }: { children: ReactNode }) {
  return <div className='text-centere border'>{children}</div>;
}
