'use server';

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PW,
  },
});

export default async function sendEmail(prevState, formData: FormData) {
  try {
    const { name, email, text } = Object.fromEntries(formData);

    if (!name || !email || !text) {
      return { message: '모든 필드를 입력해주세요' };
    }

    const subject = `문의하기: ${name}(${email})`;
    const html = `<p>${subject}</p>`;

    await transporter.sendMail({
      from: `"사운드360" <${process.env.GMAIL_USER}>`, // 보내는 이메일
      to: 'kimsj0012@naver.com', // 받는 이메일
      subject,
      html,
    });

    console.log('이메일 전송 성공');
    return { message: '이메일 전송 성공' };
  } catch (error) {
    console.log(error);
  }
}
