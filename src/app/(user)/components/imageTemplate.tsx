import Image from 'next/image';

export default function ImageTemplate() {
  return (
    <>
      <Image
        src="https://drive.google.com/uc?export=view&id=AKGpihZ5RNk5FJgVpUzXmNW_F3tenQdsmOK9fJoTkFU-p6jn88j4vYlG0lXBdnBwjiAiaABkFM3V1JhNPth_GCKiY0q-xslXRymK7_Q"
        alt="Picture of the author"
        width={500}
        height={500}
      />
    </>
  );
}
