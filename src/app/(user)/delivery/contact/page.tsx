import ContactForm from '../../components/ContactForm';
import ProcessCard from '../../components/processCard';
import Faq from '../../components/faq';
import CompanyInfo from '../../components/companyInfo';
import ProcessList from '../../components/processList';

export default function Contact() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <section className='w-screen h-[70vh] flex justify-center items-center pt-[160px]'>
          <h1 className='text-[80px] text-center font-polysansBulky '>
            Let's Go To
            <br />
            Distrubute Your Music !
          </h1>
        </section>
        <section className='w-screen flex justify-center _bg-yellow-200 px-[40px] py-[40px] mb-20 bg-black'>
          <ProcessList />
        </section>

        <section className='flex flex-col items-center justify-center w-full h-full bg-[#000000] px-[40px] my-40'>
          <div className='h-min w-screen flex flex-col items-center justify-center text-3xl'>
            {/* 아래의 양식을 작성하여 전송해주세요. <br />
            아아아아아아아아아아아아 */}
          </div>
          <div className='relative flex flex-col items-center justify-center h-screen w-full'>
            {/* <h1 className='absolute top-0'>Contact Letter</h1> */}
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[1000px] max-h-[900px] w-2/3 h-3/4 _bg-[#8212e47c] bg-[#5832E4] _opacity-50 blur-[30vh] z-10'></div>
            <div className='absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[600px] max-h-[500px] w-1/3 h-1/2 bg-[#ffffffee] opacity-50 blur-[30vh] z-10'></div>
            <ContactForm />
          </div>
        </section>
        <section className='w-screen h-full flex justify-center _bg-orange-200 2md:px-[40px] py-[40px] px-[20px] m-28 mb-60'>
          <CompanyInfo />
        </section>

        <section className='w-full h-full flex bg-[#101010] py-40 px-10 _rounded-t-[50px]'>
          <Faq />
        </section>
      </div>
    </>
  );
}
