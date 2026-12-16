import {
	addDoc,
	collection,
	doc,
	getDoc,
	getDocs,
	onSnapshot,
	query,
	serverTimestamp,
	setDoc,
	where,
} from "firebase/firestore";
import { db } from "./firebase";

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

export const getProducts = (callback, filter = {}) => {
	let productsQuery = collection(db, "products");

	const conditions = [];

	if (filter.categoryId)
		conditions.push(where("categoryId", "==", filter.categoryId));

	if (conditions.length > 0)
		productsQuery = query(productsQuery, ...conditions);

	return onSnapshot(productsQuery, (snapshot) => {
		const productList = snapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		}));
		const filteredProducts = filter.searchedTitle
			? productList.filter((product) =>
					product.title?.toLowerCase().includes(filter.searchedTitle),
				)
			: productList;

		callback(filteredProducts);
	});
};

export const getSellerData = async (uid) => {
	if (!uid) {
		throw new Error("A product owner UID is required to fetch user data.");
	}

	const userSnapshot = await getDoc(doc(db, "users", uid));
	return userSnapshot.exists() ? userSnapshot.data() : null;
};
