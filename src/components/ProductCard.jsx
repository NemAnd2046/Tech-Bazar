import ProductImages from "./ProductImages";
import { useContext, useState } from "react";
import { CategContext } from "../context/CategContext";
import MyModal from "./MyModal";

const ProductCard = ({ data }) => {
	const { categories } = useContext(CategContext);
	const [isOpen, setIsOpen] = useState(false);

	data = {
		category: categories?.find((c) => c.id == data.categoryId).name,
		...data,
	};

	return (
		<>
			<div className="card bg-base-100 w-full shadow-sm p-4">
				<figure className="px-10 pt-10">
					<ProductImages images={data.images} />
				</figure>
				<div className="card-body items-center text-center">
					<h2 className="card-title">{data.title}</h2>
					<span>{data.category}</span>
					<span>{data.price} Ft</span>
				</div>
				<div className="w-full flex justify-end">
					<button
						className="btn btn-primary w-25"
						onClick={() => setIsOpen(true)}
					>
						Érdekel
					</button>
				</div>
			</div>
			{isOpen && <MyModal data={data} setIsOpen={setIsOpen} />}
		</>
	);
};

export default ProductCard;
