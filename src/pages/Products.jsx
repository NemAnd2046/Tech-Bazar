import React, { useState } from "react";
import { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";

const Products = () => {
	const { products } = useContext(ProductsContext);

	return (
		<div className="m-6 grid grid-cols-1 gap-4 min-[660px]:grid-cols-2 min-[1150px]:grid-cols-3">
			{products?.map((prod) => (
				<ProductCard key={prod.id} data={prod} />
			))}
		</div>
	);
};

export default Products;
