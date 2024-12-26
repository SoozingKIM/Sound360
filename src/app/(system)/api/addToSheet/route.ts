import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log(body);
    // const { name, email, message, phone, url, agreement, date } = body;
    const values = Object.values(body);

    // if (!name || !email || !message) {
    //   return NextResponse.json(
    //     { error: 'All fields are required' },
    //     { status: 400 }
    //   );
    // }

    const credentials = {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!,
      private_key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n'),
    };

    const sheetId = process.env.GOOGLE_SHEET_ID!;
    const range = '시트1!A:G';

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({
      version: 'v4',
      auth: await auth.getClient(),
    });

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range,
      valueInputOption: 'RAW',
      requestBody: {
        values: [values],
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Data added to Google Sheets',
    });
  } catch (error) {
    console.error('Error adding data to Google Sheets:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
