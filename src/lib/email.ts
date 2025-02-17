'use server';
export const runtime = 'nodejs';

import nodemailer from 'nodemailer';

interface FormState {
  message?: string;
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PW,
  },
});

export default async function sendEmail(
  prevState: FormState,
  formData: FormData
) {
  try {
    const { name, email, phone, music, sns, pr, path } =
      Object.fromEntries(formData);

    if (!name || !email || !phone || !music || !sns || !path) {
      return { message: '모든 필드를 입력해주세요' };
    }

    const subject = `문의하기: ${name}(${email})`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">새로운 문의가 접수되었습니다</h2>
        <hr style="border: 1px solid #eee;">
        
        <div style="margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>아티스트명:</strong> ${name}</p>
          <p style="margin: 10px 0;"><strong>이메일:</strong> ${email}</p>
          <p style="margin: 10px 0;"><strong>연락처:</strong> ${phone}</p>
          <p style="margin: 10px 0;"><strong>음원 링크:</strong> <a href="${music}" style="color: #0066cc;">${music}</a></p>
          <p style="margin: 10px 0;"><strong>SNS:</strong> ${sns}</p>
          <p style="margin: 10px 0;"><strong>유입 경로:</strong> ${path}</p>
          ${pr ? `<p style="margin: 10px 0;"><strong>PR:</strong><br>${pr}</p>` : ''}
        </div>
        
        <div style="background-color: #f5f5f5; padding: 15px; margin-top: 20px; font-size: 12px; color: #666;">
          <p>이 이메일은 Sound360 웹사이트의 문의 폼을 통해 자동으로 발송되었습니다.</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `SOUND360 유통 문의 발송`, // 보내는 이메일
      to: process.env.MAIL_TO, // 받는 이메일
      subject,
      html,
    });

    console.log('이메일 전송 성공');
    return { message: '이메일 전송 성공' };
  } catch (error) {
    console.log(error);
    return { message: '전송 실패' };
  }
}
