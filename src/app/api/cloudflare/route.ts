export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const start = parseInt(searchParams.get('_start') || '0', 10);
    const limit = parseInt(searchParams.get('_limit') || '10', 10);
    console.log(start, limit);
    // Cloudflare D1 REST API 엔드포인트
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/d1/database/${process.env.CF_D1_DATABASE_ID}/query`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.CF_API_TOKEN}`,
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=86400, immutable',
        },
        body: JSON.stringify({
          sql: `SELECT * FROM album ORDER BY release_date DESC LIMIT ${limit} OFFSET ${start};`,
        }),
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
        'Content-Type': 'application/json',
        'Cache-Control':
          'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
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
}
