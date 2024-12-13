import { query } from "@/lib/db";
import { NextResponse } from "next/server";

// GET 요청
export async function GET() {
  try {
    const result = await query('SELECT * FROM sound360.album', []);
    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Error fetching data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    );
  }
}

// POST 요청
export async function POST(request: Request) {
  try {
    const { album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public } = await request.json();

    const sql = `
      INSERT INTO sound360.album (album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public];
    const result = await query(sql, params);

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Error creating data:', error);
    return NextResponse.json(
      { error: 'Failed to create data' },
      { status: 500 }
    );
  }
}

// PUT 요청
export async function PUT(request: Request) {
  try {
    const { album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public } = await request.json();

    const sql = `
      UPDATE sound360.album
      SET album_title = ?, artist_name = ?, image_path = ?, album_description = ?, release_date = ?, display_order = ?, is_public = ?
      WHERE album_upc = ?
    `;
    const params = [album_title, artist_name, image_path, album_description, release_date, display_order, is_public, album_upc];
    const result = await query(sql, params);

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Error updating data:', error);
    return NextResponse.json(
      { error: 'Failed to update data' },
      { status: 500 }
    );
  }
}

// DELETE 요청
export async function DELETE(request: Request) {
  try {
    const { album_upc } = await request.json();

    const sql = `DELETE FROM sound360.album WHERE album_upc = ?`;
    const params = [album_upc];
    const result = await query(sql, params);

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Error deleting data:', error);
    return NextResponse.json(
      { error: 'Failed to delete data' },
      { status: 500 }
    );
  }
}
