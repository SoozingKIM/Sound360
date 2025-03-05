export async function convertToWebp(file: File, quality = 0.8): Promise<File> {
  return new Promise((resolve, reject) => {
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas context 생성 실패'));

      ctx.drawImage(img, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (!blob) return reject(new Error('webp 변환 실패'));

          const webpFile = new File(
            [blob],
            replaceFileExtension(file.name, 'webp'),
            {
              type: 'image/webp',
            }
          );
          resolve(webpFile);
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => reject(new Error('이미지 로드 실패'));
  });
}

function replaceFileExtension(filename: string, newExtension: string) {
  return filename.replace(/\.[^/.]+$/, `.${newExtension}`);
}
