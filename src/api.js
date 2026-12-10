import {
	addDoc,
	collection,
	doc,
	getDoc,
	getDocs,
	serverTimestamp,
	setDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import { convertToBase64 } from "./utils/convertToBase64";

export const API_URL = "http://localhost:5000/api";

export const getCategories = async () => {
	try {
		const result = await getDocs(collection(db, "categories"));
		if (!result.empty) {
			const categList = result.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			}));
			return categList;
		}
	} catch (error) {
		console.log(error.code);
		console.log(error.message);
	}
};

export const saveUser = async (user) => {
	try {
		const userRef = doc(db, "users", user.uid);
		const userDoc = await getDoc(userRef);
		if (!userDoc.exists()) {
			await setDoc(doc(db, "users", user.uid), {
				name: user.displayName,
				email: user.email,
				photoURL: user.photoURL,
				role: "user",
				createdAd: serverTimestamp(),
			});
		}
	} catch (error) {
		console.log(error);
	}
};

export const getConditions = async () => {
	try {
		const result = await getDocs(collection(db, "conditions"));
		if (!result.empty) {
			const conditionList = result.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			}));
			return conditionList;
		}
	} catch (error) {
		console.log(error);
	}
};

export const addProduct = async (product) => {
	try {
		const docRef = await addDoc(collection(db, "products"), {
			...product,
			createdAt: serverTimestamp(),
		});
		return docRef;
	} catch (error) {
		console.log(error);
	}
};

export const getProducts = async () => {
	try {
		const result = await getDocs(collection(db, "products"));
		if (!result.empty) {
			const productsList = result.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			}));

			return productsList;
		}
	} catch (error) {
		console.log(error);
	}
};
