import ContactForm from '../../components/ContactForm';
import ProcessCard from '../../components/processCard';
import Faq from '../../components/faq';
import CompanyInfo from '../../components/companyInfo';

export default function Contact() {
  return (
    <>
      <div className='g-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <section className='w-screen flex justify-center bg-yellow-200 px-[40px] py-[80px]'>
          <div className='flex flex-row gap-[16px] bg-purple-400 w-screen  max-w-[1280px]'>
            <ProcessCard />
            <ProcessCard />
            <ProcessCard />
            <ProcessCard />
            <ProcessCard />
            <ProcessCard />
          </div>
        </section>

        <section className='w-screen h-full flex justify-center bg-orange-200 px-[40px] py-[80px]'>
          <CompanyInfo />
        </section>
        <section className='w-screen h-full bg-slate-500 py-40 rounded-t-[50px]'>
          <Faq />
        </section>
        <ContactForm />
      </div>
    </>
  );
}
