import heic2any from 'heic2any';
import UZIP from 'utif'; // UTIF is often exported as UZIP or UTIF depending on bundle, checking install... actually usually 'utif' default.
// If utif is not TS friendly, we use require or ignore. We'll use any.

export async function convertToCompatibleBlob(file: File): Promise<Blob | File> {
  const type = file.type.toLowerCase();
  
  // HEIC/HEIF
  if (type === 'image/heic' || type === 'image/heif') {
    try {
      // Convert to JPEG (usually more efficient than PNG for photos)
      const convertedBlob = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.9
      });
      // heic2any can return Blob or Blob[]
      const blob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
      return new File([blob], file.name.replace(/\.(heic|heif)$/i, '.jpg'), { type: 'image/jpeg' });
    } catch (e) {
      console.error("HEIC conversion failed", e);
      throw new Error("HEIC conversion failed");
    }
  }

  // TIFF
  if (type === 'image/tiff' || type === 'image/tif') {
    try {
        // Dynamic import or usage of utif if available (assuming 'utif' installed)
        // Since utif might not be common, we will try a basic buffer approach if possible or skip.
        // For MVP without heavy setup, we might skip TIFF if complex.
        // But let's try.
        const arrayBuffer = await file.arrayBuffer();
        // @ts-ignore
        const ifds = UZIP.decode(arrayBuffer);
        // @ts-ignore
        UZIP.decodeImage(arrayBuffer, ifds[0]);
        // @ts-ignore
        const rgba = UZIP.toRGBA8(ifds[0]); 
        
        // Put into Canvas
        const canvas = document.createElement('canvas');
        canvas.width = ifds[0].width;
        canvas.height = ifds[0].height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error("Canvas context failed");
        
        const imageData = ctx.createImageData(canvas.width, canvas.height);
        imageData.data.set(rgba);
        ctx.putImageData(imageData, 0, 0);
        
        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (blob) resolve(new File([blob], file.name.replace(/\.(tiff|tif)$/i, '.jpg'), { type: 'image/jpeg' }));
                else reject(new Error("TIFF to Blob failed"));
            }, 'image/jpeg', 0.9);
        });

    } catch (e) {
        console.error("TIFF conversion failed", e);
        throw new Error("TIFF conversion failed. Browser may not support it directly.");
    }
  }

  // Return original if no conversion needed
  return file;
}
