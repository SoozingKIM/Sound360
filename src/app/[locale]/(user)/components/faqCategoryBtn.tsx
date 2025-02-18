export default function Button({ id, name, onClick, color }) {
  return (
    <>
      <li key={id} className='list-none'>
        <button
          className={`lg:px-[18px] lg:py-[6px] px-[15px] py-[3px] border-1 border-[#ffffff2c] ${color} rounded-xl border duration-500`}
          onClick={onClick}
        >
          <p className='lg:text-[18px] text-[16px]'>{name}</p>
        </button>
      </li>
    </>
  );
}
