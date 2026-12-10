import { onAuthStateChanged, signOut } from "firebase/auth";
import React, { useEffect, useState, createContext } from "react";
import { auth } from "../firebase";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
			setUser(currentUser);
			setLoading(false);
		});

		return () => unsubscribe();
	}, []);

	const logoutUser = async () => {
		await signOut(auth);
	};

	return (
		<UserContext.Provider
			value={{
				user,
				logoutUser,
				isLoggedIn: !!user,
				loading,
			}}
		>
			{children}
		</UserContext.Provider>
	);
};
