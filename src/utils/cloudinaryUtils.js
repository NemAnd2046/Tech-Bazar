import axios from "axios";
import imageCompression from "browser-image-compression";

const api = import.meta.env.VITE_BACKEND_URL;

//feltöltés:
export const uploadImages = async (files) => {
	const compressed = await Promise.all(
		files.map((file) =>
			imageCompression(file, {
				maxSizeMB: 1,
				maxWidthOrHeight: 800,
				useWebWorker: true,
			}),
		),
	);

	const formData = new FormData();
	compressed.forEach((file) => formData.append("images", file));
	const res = await axios.post(`${api}/uploadImages`, formData);

	return res.data.images;
};

export const deleteImage = async (public_id) => {
	try {
		const res = await axios.post(`${api}/deleteImage`, { public_id });
		console.log("Server response: ", res);

		return res.data;
	} catch (error) {
		console.log("A fotó törlése nem sikerült...", error);
		return { msg: "A fotó törlése nem sikerült..." };
	}
};
