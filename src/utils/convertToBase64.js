export const convertToBase64 = (file) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader(); //Létrehozunk egy FileReader objektumot, amelyet a böngésző biztosít fájlok olvasásához.

		reader.readAsDataURL(file); //A fájlt Data URL-ként olvassa be.

		reader.onload = () => resolve(reader.result); //Ha sikeresen beolvassa, meghívja a Promise resolve()-ját.A reader.result tartalmazza a Base64-es Data URL-t.

		reader.onerror = (error) => reject(error); //Ha hiba történik (pl. sérült fájl), a Promise reject()-ja hívódik meg.
	});
};
