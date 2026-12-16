import { ProductsContext } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import Filter from "../components/Filter";
import { useContext, useState } from "react";
import SearchBar from "../components/SearchBar";

const Products = () => {
	const {
		products,
		searchText,
		setSearchText,
		selectedCategory,
		setSelectedCategory,
	} = useContext(ProductsContext);

	const handleSearch = () => {};

	return (
		<div className="flex justify-center w-full">
			<div className="flex flex-col justify-center w-[90%]">
				<Filter
					selectedCategory={selectedCategory}
					onCategoryChange={setSelectedCategory}
				/>

				<SearchBar
					searchText={searchText}
					setSearchText={setSearchText}
					handleSearch={handleSearch}
				/>
				{products.length > 0 ? (
					<div className="grid grid-cols-1 gap-4 min-[660px]:grid-cols-2 min-[1150px]:grid-cols-3">
						{products.map((prod) => (
							<ProductCard
								key={prod.id}
								data={prod}
								setSelectedCategory={setSelectedCategory}
							/>
						))}
					</div>
				) : (
					<p className="flex justify-center mt-10 text-2xl">
						Nem található termék a kategóriában!
					</p>
				)}
			</div>
		</div>
	);
};

export default Products;
