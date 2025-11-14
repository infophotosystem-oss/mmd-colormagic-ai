
import { Part } from '@google/genai';

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result.split(',')[1]);
        } else {
          reject(new Error('Failed to read blob as base64 string.'));
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
};
  
export const fileToGenerativePart = async (file: File): Promise<Part> => {
    const base64EncodedData = await blobToBase64(file);
    return {
      inlineData: {
        data: base64EncodedData,
        mimeType: file.type,
      },
    };
};
