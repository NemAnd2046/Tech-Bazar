import { useState, useEffect } from "react";
import { createContext } from "react";
import { getProducts } from "../api";

export const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
	const [products, setProducts] = useState(null);

	useEffect(() => {
		getProducts().then(setProducts);
	}, []);

	return (
		<ProductsContext.Provider value={{ products }}>
			{children}
		</ProductsContext.Provider>
	);
};
