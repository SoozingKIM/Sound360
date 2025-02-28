import {
  getAlbums,
  updateAlbum,
  deleteAlbum,
} from '@/app/[locale]/(system)/utils/album';

import Link from 'next/link';
import DeleteBtn from '../components/button/\bdelete';

export default async function AdminListPage() {
  const albums = await getAlbums();

  const headers = [
    '순서',
    '앨범명',
    '아티스트',
    '발매일',
    '공개 여부',
    '추가일',
    '수정일',
    '관리',
  ];

  const td = 'border px-4 py-2 text-white';

  return (
    <div className='flex flex-col _mt-[80px] justify-center items-center w-screen h-auto _bg-slate-500 text-white text-[14px]'>
      <div className='max-w-[1500px] md:px-10 px-3 justify-center items-center w-screen h-screen pt-[80px]'>
        <h2 className='text-4xl font-bold mt-24 mb-2 text-center'>앨범 목록</h2>
        <div className='flex justify-end items-end w-full h-auto pb-6 px-10 _bg-red-700'>
          <Link
            href='/admin/list/create'
            className='bg-blue hover:bg-blue-600 px-5 py-2 rounded-md cursor-pointer'
          >
            추가
          </Link>
        </div>
        <table className='min-w-full border h-auto border-gray-700 bg-fuchsia-800'>
          <thead className='bg-zinc-800'>
            <tr>
              {headers.map((header) => (
                <th className='border px-4 py-2 font-normal' key={header}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {albums.map((album, idx) => (
              <tr key={album.id} className='border'>
                <td className={`${td}`}>{idx + 1}</td>
                <td className={`${td}`}>{album.album_title}</td>
                <td className={`${td}`}>{album.artist_name}</td>
                <td className={`${td}`}>{album.release_date}</td>
                <td className={`${td}`}>
                  {album.is_public ? '공개' : '비공개'}
                </td>
                <td className={`${td} font-[10px]`}>{album.created_at}</td>
                <td className={`${td} font-[10px]`}>{album.updated_at}</td>
                <td className={`${td}`}>
                  {/* <Button
                    className='bg-blue-500 hover:bg-blue-600'
                    handleClick={async () => {
                      await updateAlbum();
                    }}
                  >
                    수정
                  </Button> */}
                  {/* <Button
                    className='bg-red-500 hover:bg-red-600'
                    handleClick={() => deleteAlbum(album.id)}
                  >
                    삭제
                  </Button> */}

                  <DeleteBtn albumId={album.id} type='delete'>
                    삭제
                  </DeleteBtn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
