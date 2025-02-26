export async function GET(_, { params }: { params: { upc: string } }) {
  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/d1/database/${process.env.CF_D1_DATABASE_ID}/query`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.CF_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sql: 'SELECT * FROM album WHERE album_upc = ?;',
          params: [params.upc],
        }), // 테이블명 변경
      }
    );

    const data = await response.json();

    if (!data.success) {
      return Response.json(
        { error: 'Failed to fetch data', details: data },
        { status: 500 }
      );
    }

    // console.log(data.result[0]);
    return Response.json(data.result[0], {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    return Response.json(
      { error: 'Server Error', details: errorMessage },
      { status: 500 }
    );
  }
  //   console.log('Requested ID:', params.id);

  //   const sql = `SELECT * FROM album WHERE album_upc = ?`;
  //   const result = await query(sql, [params.id]);
  //   console.log('Query result:', result);

  //   if (!result) {
  //     return NextResponse.json({ error: 'No data found' }, { status: 404 });
  //   }

  //   return NextResponse.json(result);
  // } catch (error: unknown) {
  //   console.error('Error fetching album:', error);
  //   return NextResponse.json(
  //     { error: 'Failed to fetch album' },
  //     { status: 500 }
  //   );
  // }
}

// export async function GET(request: NextRequest) {
//   const url = new URL(request.url);
//   const encodedFilename = url.pathname.split('/').pop() || '';
//   const filename = decodeURIComponent(encodedFilename); // URL 디코딩

//   if (!filename) {
//     return NextResponse.json(
//       { error: 'File not found or not allowed' },
//       { status: 404 }
//     );
//   }

//   const r2 = new AWS.S3({
//     endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
//     accessKeyId: process.env.R2_ACCESS_KEY_ID,
//     secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
//     signatureVersion: 'v4',
//     region: 'auto',
//   });

//   const params = {
//     Bucket: process.env.R2_BUCKET_NAME,
//     Key: filename, // 디코딩된 파일명 사용
//   };

//   try {
//     // Presigned URL 생성 (유효기간 5분)
//     const url = await r2.getSignedUrl('getObject', {
//       ...params,
//       Expires: 300,
//     });

//     return NextResponse.json({ url });
//   } catch (err) {
//     console.error('Error fetching file:', err);
//     return NextResponse.json(
//       { error: 'Failed to fetch file' },
//       { status: 500 }
//     );
//   }
// }
