import ContactForm from '../../components/ContactForm';
import ProcessCard from '../../components/processCard';
import Faq from '../../components/faq';
import CompanyInfo from '../../components/companyInfo';
import ProcessList from '../../components/processList';

export default function Contact() {
  return (
    <>
      <div className='g-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <section className='h-min w-screen flex justify-center items-center py-[160px]'>
          <h1 className='text-6xl text-center '>
            Let's Go To
            <br />
            Distrubute Your Music !
          </h1>
        </section>
        <section className='w-screen flex justify-center _bg-yellow-200 px-[40px] py-[80px]'>
          <ProcessList />
        </section>

        <section className='flex flex-col items-center w-full h-full bg-white '>
          <div className='h-min w-screen text-3xl'>
            아래의 양식을 작성하여 전송해주세요. <br />
            아아아아아아아아아아아아
          </div>
          <div className='flex flex-col items-center h-screen w-full '>
            <ContactForm />
          </div>
        </section>
        <section className='w-screen h-full flex justify-center _bg-orange-200 2md:px-[40px] py-[80px] px-[20px]'>
          <CompanyInfo />
        </section>

        <section className='w-full h-full flex bg-zinc-800 py-40 px-10 rounded-t-[50px]'>
          <Faq />
        </section>
      </div>
    </>
  );
}
