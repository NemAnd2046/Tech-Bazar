import { ProductsContext } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import Filter from "../components/Filter";
import { useContext } from "react";

const Products = () => {
	const { products, selectedCategory, setSelectedCategory } =
		useContext(ProductsContext);

	return (
		<div className="flex justify-center w-full">
			<div className="flex flex-col justify-center w-[90%]">
				<Filter
					selectedCategory={selectedCategory}
					onCategoryChange={setSelectedCategory}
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
