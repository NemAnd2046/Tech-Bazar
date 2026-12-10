import axios from "axios";
import imageCompression from "browser-image-compression";
import { API_URL } from "../api";

const convertToBase64 = (file) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = () => resolve(reader.result);
		reader.onerror = (error) => reject(error);
	});
};

//feltöltés:
export const uploadImage = async (file) => {
	try {
		const compressed = await imageCompression(file, {
			maxSizeMB: 1,
			maxWidthOrHeight: 800,
			useWebWorker: true,
		});

		const base64 = await convertToBase64(compressed);
		const res = await axios.post(`${API_URL}/uploadImage`, { image: base64 });

		return { url: res.data.url, public_id: res.data.public_id };
	} catch (error) {
		console.log("Upload failed:", error);
		return null;
	}
};

export const deleteImage = async (public_id) => {
	try {
		const res = await axios.post(`${API_URL}/deleteImage`, { public_id });
		console.log("Server response: ", res);

		return res.data;
	} catch (error) {
		console.log("A fotó törlése nem sikerült...", error);
		return { msg: "A fotó törlése nem sikerült..." };
	}
};
