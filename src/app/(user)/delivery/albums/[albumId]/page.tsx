export default function AlbumDetail({
  params,
}: {
  params: { albumId: number };
}) {
  return (
    <>
      <h1>hello {params.albumId}</h1>
    </>
  );
}
