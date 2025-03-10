import ContactForm from '@/app/[locale]/(user)/components/contactForm';
// import Faq from '@/app/[locale]/(user)/components/faq';
import CompanyInfo from '@/app/[locale]/(user)/components/companyInfo';
import ProcessList from '@/app/[locale]/(user)/components/processList';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Contact | SOUND360',
  description: 'SOUND360 Music Contact',
};

export default function Contact() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <section className='w-screen md:h-[70vh] h-[60vh] flex justify-center items-center md:pt-[160px] pt-[40px] px-10'>
          <h1 className='lg:text-[80px] md:text-[60px] text-[40px] text-center font-polysans_bulky '>
            Let&apos;s Go To
            <br />
            Distrubute Your <span className='whitespace-nowrap'>Music !</span>
          </h1>
        </section>
        <section className='w-screen flex justify-center sm:px-[40px] px-[20px] sm:py-[80px] py-[20px] mb-20'>
          <ProcessList />
        </section>
        <section className='flex flex-col items-center justify-center w-full h-full _bg-[#925151] sm:px-[40px] px-[10px] my-40'>
          <div className='relative flex flex-col items-center justify-center sm:h-screen h-[160vh] w-full'>
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[1000px] max-h-[900px] w-2/3 h-3/4  bg-purple blur-[30vh] z-10 '></div>
            <div className='absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[600px] max-h-[500px] w-1/3 h-1/2 bg-[#ffffffee] opacity-50 blur-[30vh] z-10'></div>
            <ContactForm />
          </div>
        </section>
        <section className='w-screen h-full flex justify-center 2md:px-[40px] py-[60px] px-[20px] md:mt-16 sm:mt-28 mt-16 sm:mb-60 mb-20'>
          <CompanyInfo />
        </section>

        {/* <section className='w-screen h-full flex bg-[#101010] py-40 sm:px-10 px-4 mt-20 '>
          <Faq />
        </section> */}
      </div>
    </>
  );
}
