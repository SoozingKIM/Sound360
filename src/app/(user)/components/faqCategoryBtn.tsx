export default function Button({ id, name, onClick, color }) {
  return (
    <>
      <li key={id} className='list-none'>
        <button
          className={`px-[22px] py-[6px] border-white ${color} rounded-3xl border  duration-500`}
          onClick={onClick}
        >
          <p className='text-[20px]'>{name}</p>
        </button>
      </li>
    </>
  );
}
