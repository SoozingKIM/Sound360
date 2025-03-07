import { getAllAlbums } from '@/app/[locale]/(system)/utils/album';

import Link from 'next/link';
import Button from '../components/data/button';
import Image from 'next/image';

export default async function AdminListPage() {
  const { albums, totalCount } = await getAllAlbums();

  const headers = [
    '순서',
    '앨범커버',
    '앨범명',
    '아티스트',
    '발매일',
    '공개 여부',
    '추가일, 생성일',
    '관리',
  ];

  const td = 'border px-4 py-2 text-white';

  return (
    <div className='flex flex-col justify-center items-center w-screen h-auto _bg-slate-500 text-white text-[14px]'>
      <div className='max-w-[1500px] md:px-10 px-3 justify-center items-center w-screen h-auto pt-[40px]'>
        <h2 className='text-3xl font-bold mt-16 mb-5 text-center'>앨범 목록</h2>
        <div className='text-center text-sm mb-5'>전체 개수 : {totalCount}</div>
        <table className='min-w-full border h-auto border-gray-700 bg-zinc-900'>
          <thead className='bg-zinc-300'>
            <tr>
              {headers.map((header) => (
                <th
                  className='border px-4 py-2 font-normal text-black'
                  key={header}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {albums.map((album, idx) => (
              <tr key={album.id} className='border'>
                <td className={`${td} text-center`}>{idx + 1}</td>
                <td className={`${td}`}>
                  {album.image_path && (
                    <Image
                      src={album.image_path}
                      alt='앨범커버'
                      width={100}
                      height={100}
                      className='object-cover'
                    />
                  )}
                </td>
                <td className={`${td}`}>{album.album_title}</td>
                <td className={`${td}`}>{album.artist_name}</td>
                <td className={`${td}`}>{album.release_date}</td>
                <td className={`${td}`}>
                  {album.is_public ? '공개' : '비공개'}
                </td>
                <td className={`${td} font-[10px]`}>
                  추가일 | {album.created_at}
                  <br />
                  수정일 | {album.updated_at}
                </td>
                <td>
                  {/* <Button albumId={album.id} type='update'>
                    수정
                  </Button> */}
                  <Link href={`/admin?id=${album.id}`}>수정</Link>
                  <Button albumId={album.id} type='delete'>
                    삭제
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
