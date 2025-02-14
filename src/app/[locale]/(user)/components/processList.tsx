// 'use client';
import ProcessCard from './processCard';
import { useTranslations } from 'next-intl';

export default function ProcessList() {
  const t = useTranslations('Contact');
  return (
    <>
      <div className='2lg:flex 2lg:flex-nowrap grid 2md:grid-cols-3 2sm:grid-cols-2 grid-cols-1 gap-[16px] w-screen  max-w-[1280px] justify-center'>
        <ProcessCard
          step={1}
          title={t('process1')}
          color={'bg-purple text-white'}
          description={[t('process1_desc.1'), t('process1_desc.2')]}
        />
        <ProcessCard
          step={2}
          title={t('process2')}
          color={'bg-mint'}
          description={[t('process2_desc.1'), t('process2_desc.2')]}
        />
        <ProcessCard
          step={3}
          title={t('process3')}
          color={'bg-white'}
          description={[t('process3_desc.1'), t('process3_desc.2')]}
        />
        <ProcessCard
          step={4}
          title={t('process4')}
          color={'bg-green'}
          description={[t('process4_desc.1'), t('process4_desc.2')]}
        />
        <ProcessCard
          step={5}
          title={t('process5')}
          color={'bg-yellow'}
          description={[t('process5_desc.1'), t('process5_desc.2')]}
        />
        <ProcessCard
          step={6}
          title={t('process6')}
          color={'bg-pink'}
          description={[t('process6_desc.1'), t('process6_desc.2')]}
        />
      </div>
    </>
  );
}
