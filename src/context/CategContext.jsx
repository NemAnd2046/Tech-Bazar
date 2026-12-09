import React, { useState, useEffect } from "react";
import { createContext } from "react";
import { getCategories, getConditions } from "../api";

export const CategContext = createContext();

export const CategProvider = ({ children }) => {
	const [categories, setCategories] = useState(null);
	const [conditions, setconditions] = useState(null);

	useEffect(() => {
		getCategories().then(setCategories);
		getConditions().then(setconditions);
	}, []);

	return (
		<CategContext.Provider value={{ categories, conditions }}>
			{children}
		</CategContext.Provider>
	);
};
