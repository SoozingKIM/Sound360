import ContactForm from '../../components/ContactForm';
import ProcessCard from '../../components/processCard';
import Faq from '../../components/faq';
import CompanyInfo from '../../components/companyInfo';
import ProcessList from '../../components/processList';

export default function Contact() {
  return (
    <>
      <div className='g-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <section className='w-screen flex justify-center _bg-yellow-200 px-[40px] py-[80px]'>
          <ProcessList />
        </section>

        <section className='w-screen h-full flex justify-center bg-orange-200 2md:px-[40px] py-[80px] px-[20px]'>
          <CompanyInfo />
        </section>
        <section className='w-screen h-screen _bg-slate-400 flex justify-center items-center'>
          <ContactForm />
        </section>

        <section className='w-full h-full flex bg-zinc-800 py-40 px-10 rounded-t-[50px]'>
          <Faq />
        </section>
      </div>
    </>
  );
}
