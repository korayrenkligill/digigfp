export const blobToBase64 = (blob) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (!reader.result) {
        return reject("Boş veri geldi.");
      }
      resolve(reader.result); // ← Zaten "data:image/jpeg;base64,..." formatında
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};
