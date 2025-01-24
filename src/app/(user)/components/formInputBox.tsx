export default function FormInputBox({
  type,
  name,
  text,
  justifyCenter = false,
  className = '',
}) {
  const peerValid = `${justifyCenter ? 'peer-valid:translate-y-[-10px]' : 'peer-valid:translate-x-[10px] peer-valid:translate-y-[-10px]'} peer-valid:h-[20px] peer-valid:px-2 peer-valid:pb-0 peer-valid:text-sm peer-valid:text-[#66ff00] peer-valid:bg-black peer-valid:z-50`;
  const peerInvalid = `${justifyCenter ? 'peer-[&:not(:placeholder-shown):invalid]:translate-y-[-10px]' : 'peer-[&:not(:placeholder-shown):invalid]:translate-x-[10px]'} peer-[&:not(:placeholder-shown):invalid]:h-[20px] peer-[&:not(:placeholder-shown):invalid]:px-2 peer-[&:not(:placeholder-shown):invalid]:pb-0 peer-[&:not(:placeholder-shown):invalid]:text-sm peer-[&:not(:placeholder-shown):invalid]:text-[#fe2222] peer-[&:not(:placeholder-shown):invalid]:bg-black peer-[&:not(:placeholder-shown):invalid]:z-50 peer-[&:not(:placeholder-shown):invalid]:border-[#fe2222]`;
  // const peerFocus = ` ${justifyCenter ? 'peer-focus:translate-y-[-10px]' : 'peer-focus:translate-x-[10px] peer-focus:translate-y-[-10px]'} peer-focus:h-[20px] peer-focus:px-2 peer-focus:pb-0 peer-focus:text-sm _peer-focus:text-[#66ff00] peer-focus:bg-[#000000] peer-focus:backdrop-blur-3xl peer-focus:z-50`;
  const peerFocus = `${justifyCenter ? 'peer-focus:translate-y-[-10px]' : 'peer-focus:translate-x-[10px] peer-focus:translate-y-[-10px]'} peer-focus:h-[20px] peer-focus:px-5 peer-focus:pb-0 peer-focus:text-[12px] peer-focus:text-white peer-focus:bg-[#171717] peer-focus:backdrop-blur-none peer-focus:z-50 peer-focus:rounded-xl`;
  return (
    <>
      <div className='w-full _min-h-[100vh]'>
        <div className='relative md:h-16 h-14 leading-[80px] _bg-zinc-800 '>
          <input
            type={type}
            id={name}
            name={name}
            autocomplete='off'
            required
            placeholder=''
            pattern='https?://.+'
            className={`${className} peer absolute w-[100%] h-full outline-none text-[18px] p-3 bg-transparent border-b-1 border-white transition-all duration-300 ease-soft-spring z-50 _focus:border-1  valid:border-[#66ff00] valid:border-1 _focus:rounded-lg valid:rounded-lg _invalid:border-b-1 empty:text-white _empty:border-b-1 [&:not(:placeholder-shown):invalid]:rounded-lg [&:not(:placeholder-shown):invalid]:border-1 _[&:not(:placeholder-shown):invalid]:border-[#fe2222] ${justifyCenter ? 'text-center' : ''}`}
          />
          <div
            className={`absolute h-full flex items-center justify-center pb-2 md:text-xl text-md transition-all duration-300 ease-in-out _bg-yellow-400  ${peerFocus} ${peerInvalid} ${peerValid} ${justifyCenter ? 'left-[50%] -translate-x-1/2' : ''}`}
          >
            <p>{text}</p>
          </div>
        </div>
      </div>
    </>
  );
}
