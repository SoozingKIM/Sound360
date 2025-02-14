export default function Button({ id, name, onClick, color }) {
  return (
    <>
      <li key={id} className='list-none'>
        <button
          className={` px-[20px] py-[6px] border-1 border-[#ffffff2c] ${color} rounded-xl border  duration-500`}
          onClick={onClick}
        >
          <p className='text-[18px]'>{name}</p>
        </button>
      </li>
    </>
  );
}
