'use client';

import sendEmail from '@/lib/email';
import { useFormState } from 'react-dom';

export default function ContactForm() {
  const [actionState, formAction] = useFormState(sendEmail, null);

  return (
    <form action={formAction}>
      {actionState?.message ?? `문의하세요`}
      <div className='flex flex-col gap-4'>
        <div>
          <label htmlFor='name'>이름: </label>
          <input type='text' id='name' name='name' placeholder='이름' />
        </div>
        <div>
          <label htmlFor='email'>이메일: </label>
          <input type='email' id='email' name='email' placeholder='이메일' />
        </div>
        <div>
          <label htmlFor='text'>문의 내용: </label>
          <textarea placeholder='문의 내용' id='text' name='text' />
        </div>
      </div>
      <button type='submit'>전송</button>
      {/* <div className='flex items-center justify-center'>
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
      </div> */}
    </form>
  );
}
