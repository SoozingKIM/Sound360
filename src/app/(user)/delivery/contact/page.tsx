'use client';

// import { appendSheetsData } from '@/lib/googleSheet';
import { FormEvent, useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [url, setURL] = useState('');
  const [phone, setPhone] = useState('');

  const [agree, setAgree] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agree) return alert('동의하세요');

    const agreement = agree.toString();
    const date = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' });
    const form = { name, email, phone, url, message, agreement, date };
    // console.log(form);
    // const data = await appendSheetsData(form);

    // console.log(data);

    try {
      const response = await fetch('/api/addToSheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      console.log(form);
      // const data = await response.json();

      if (response.ok) {
        // setStatus('Data added successfully!');
        setName('');
        setEmail('');
        setMessage('');
        alert('성공적으로 보내졌어요');
      } else {
        // setStatus(`Error: ${data.error || 'Something went wrong'}`);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      // setStatus('Error: Unable to submit form.');
    }

    // setMessage('');
    // setName('');
    // setEmail('');
  };

  return (
    <>
      <div className='bg-neutral-800 text-black m-0 p-0 flex w-full h-screen justify-center items-center'>
        <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
          <div className='flex items-center justify-center'>
            <label htmlFor='name' className='_sr-only  m-5'>
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type='text'
              name='name'
              id='name'
            />
          </div>
          <div className='flex items-center justify-center'>
            <label htmlFor='name' className='_sr-only  m-5'>
              Email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type='email'
              name='email'
              id='email'
              required
            />
          </div>
          <div className='flex items-center justify-center'>
            <label htmlFor='name' className='_sr-only  m-5'>
              Phone
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type='tel'
              name='phone'
              id='phone'
              required
            />
          </div>
          <div className='flex items-center justify-center'>
            <label htmlFor='name' className='_sr-only  m-5'>
              Message
            </label>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              type='message'
              name='message'
              id='message'
              required
            />
          </div>
          <div className='flex items-center justify-center'>
            <label htmlFor='name' className='_sr-only  m-5'>
              URL
            </label>
            <input
              value={url}
              onChange={(e) => setURL(e.target.value)}
              type='text'
              name='url'
              id='url'
            />
          </div>
          <div className='flex items-center justify-center'>
            <label htmlFor='name' className='_sr-only  m-5'>
              Message
            </label>
            <input
              // value={agreement}
              onClick={() => setAgree(!agree)}
              type='checkbox'
              name='agreement'
              id='agreement'
            />
          </div>
          <div className='flex items-center justify-center'>
            <button className='flex items-center justify-center' type='submit'>
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
