import { useState, useEffect } from "react";
import { createContext } from "react";
import { getProducts } from "../api";

export const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
	const [products, setProducts] = useState([]);
	const [selectedCategory, setSelectedCategory] = useState("all");

	const changeSelectedCategory = (categoryId) => {
		setProducts([]);
		setSelectedCategory(categoryId);
	};

	useEffect(() => {
		const unsubscribe = getProducts(setProducts, {
			categoryId: selectedCategory === "all" ? null : selectedCategory,
		});
		return () => unsubscribe();
	}, [selectedCategory]);

	return (
		<ProductsContext.Provider
			value={{
				products,
				selectedCategory,
				setSelectedCategory: changeSelectedCategory,
			}}
		>
			{children}
		</ProductsContext.Provider>
	);
};
