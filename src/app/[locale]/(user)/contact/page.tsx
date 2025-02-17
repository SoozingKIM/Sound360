import ContactForm from '@/app/[locale]/(user)/components/contactForm';
import Faq from '@/app/[locale]/(user)/components/faq';
import CompanyInfo from '@/app/[locale]/(user)/components/companyInfo';
import ProcessList from '@/app/[locale]/(user)/components/processList';

// export const runtime = 'edge';

export default function Contact() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <section className='w-screen h-[70vh] flex justify-center items-center pt-[160px]'>
          <h1 className='text-[80px] text-center font-polysans_bulky '>
            Let&apos;s Go To
            <br />
            Distrubute Your Music !
          </h1>
        </section>
        <section className='w-screen flex justify-center px-[40px] py-[40px] mb-20'>
          <ProcessList />
        </section>
        <section className='flex flex-col items-center justify-center w-full h-full bg-[#000000] px-[40px] my-40'>
          <div className='relative flex flex-col items-center justify-center h-screen w-full'>
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[1000px] max-h-[900px] w-2/3 h-3/4  bg-purple blur-[30vh] z-10 '></div>
            <div className='absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[600px] max-h-[500px] w-1/3 h-1/2 bg-[#ffffffee] opacity-50 blur-[30vh] z-10'></div>
            <ContactForm />
          </div>
        </section>
        <section className='w-screen h-full flex justify-center 2md:px-[40px] py-[40px] px-[20px] mt-16 mb-60'>
          <CompanyInfo />
        </section>

        <section className='w-screen h-full flex bg-[#101010] py-40 px-10 mt-20 '>
          <Faq />
        </section>
      </div>
    </>
  );
}
