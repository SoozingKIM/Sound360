interface FormInputBoxProps {
  type: string;
  name: string;
  text: string;
  justifyCenter?: boolean;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onWheel?: (e: React.WheelEvent<HTMLInputElement>) => void;
}

export default function FormInputBox({
  type,
  name,
  text,
  justifyCenter = false,
  className = '',
  onChange,
  onWheel,
}: FormInputBoxProps) {
  const peerValid = `${justifyCenter ? 'peer-valid:translate-y-[-10px]' : 'peer-valid:translate-x-[10px] peer-valid:translate-y-[-10px]'} peer-valid:h-[20px] peer-valid:px-2 peer-valid:pb-0 peer-valid:text-[12px] peer-valid:text-[#66ff00] peer-valid:bg-[#171717] peer-valid:z-50`;
  const peerInvalid = `${justifyCenter ? 'peer-[&:not(:placeholder-shown):invalid]:translate-y-[-10px]' : 'peer-[&:not(:placeholder-shown):invalid]:translate-x-[10px]'} peer-[&:not(:placeholder-shown):invalid]:h-[20px] peer-[&:not(:placeholder-shown):invalid]:px-2 peer-[&:not(:placeholder-shown):invalid]:pb-0 peer-[&:not(:placeholder-shown):invalid]:text-sm peer-[&:not(:placeholder-shown):invalid]:text-[#fe2222] peer-[&:not(:placeholder-shown):invalid]:bg-[#171717] peer-[&:not(:placeholder-shown):invalid]:z-50 peer-[&:not(:placeholder-shown):invalid]:border-[#fe2222]`;
  const peerFocus = `${justifyCenter ? 'peer-focus:translate-y-[-10px]' : 'peer-focus:translate-x-[10px] peer-focus:translate-y-[-10px]'} peer-focus:h-[20px] peer-focus:px-5 peer-focus:pb-0 peer-focus:text-sm peer-focus:text-white peer-focus:bg-[#171717] peer-focus:backdrop-blur-none peer-focus:z-50 peer-focus:rounded-xl`;
  return (
    <>
      <div className='w-full '>
        <div className='relative md:h-14 h-12 leading-[80px] mb-2'>
          <input
            type={type}
            id={name}
            name={name}
            autoComplete='off'
            required
            placeholder=''
            pattern={type === 'url' ? 'https?://.+' : undefined}
            className={`${className} peer absolute w-[100%] h-full outline-none md:text-[16px] text-[14px] p-3 bg-transparent border-b-[0.5px] border-white transition-all duration-300 ease-soft-spring z-50 valid:border-[#66ff00] focus:border-b-1 empty:text-white [&:not(:placeholder-shown):invalid]:border-[#fe2222] ${justifyCenter ? 'text-center' : ''}`}
            onChange={onChange}
            onWheel={onWheel}
          />
          <div
            className={`absolute h-full w-full flex items-center justify-center pb-2 md:text-xl text-md transition-all duration-300 ease-in-out ${peerFocus} ${peerInvalid} ${peerValid} ${justifyCenter ? 'left-[50%] -translate-x-1/2' : ''}`}
          >
            <p>{text}</p>
          </div>
        </div>
      </div>
    </>
  );
}
