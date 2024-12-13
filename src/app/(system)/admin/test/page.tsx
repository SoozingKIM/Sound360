'use client';

import { useState } from 'react';

interface Sound360Data {
  id: number;
  title?: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export default function TestPage() {
  const [data, setData] = useState<Sound360Data[]>([]);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/albums');
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API Error: ${errorData.error || response.statusText}`);
      }
      const result = await response.json();
      if (Array.isArray(result)) {
        setData(result);
      } else {
        console.error('Unexpected data format:', result);
      }
    } catch (error) {
      console.error('데이터 가져오기 실패:', error);
    }
  };

  return (
    <div className='p-4'>
      <h1 className='text-2xl font-bold mb-4'>Test</h1>
      <button
        onClick={fetchData}
        className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
      >
        데이터 가져오기
      </button>

      <div className='mt-4'>
        {data.length > 0 ? (
          <div className='grid gap-4'>
            {data.map((item, index) => (
              <div key={index} className='border p-4 rounded'>
                <pre>{JSON.stringify(item, null, 2)}</pre>
              </div>
            ))}
          </div>
        ) : (
          <p>데이터가 없습니다.</p>
        )}
      </div>
    </div>
  );
}
