export default function HomePromotionCard({ name, className }) {
  return (
    <>
      <div className={`w-full border-1 rounded-xl ${className} _py-5`}>
        <h3 className='flex  justify-center items-center sm:text-2xl text-xl h-1/2 rounded-t-xl bg-slate-50 text-black'>
          {name}
        </h3>
      </div>
    </>
  );
}
