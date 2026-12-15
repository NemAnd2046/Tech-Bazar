import * as FaIcons from "react-icons/fa6";
import { FaQuestion } from "react-icons/fa";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";

const CategoryCard = ({ data }) => {
	const { setSelectedCategory } = useContext(ProductsContext);

	const navigate = useNavigate();
	const icon = data.icon;

	const ReactIcon = FaIcons[icon] || FaQuestion;

	const handleClick = () => {
		setSelectedCategory(data.id);
		navigate("/products");
	};

	return (
		<button
			type="button"
			className="min-h-36 w-full cursor-pointer rounded-xl border border-none bg-slate-700 p-4 text-left"
			onClick={handleClick}
		>
			<ReactIcon size={35} />
			<h1 className="text-amber-300">{data.name}</h1>
			<p className="text-xs">{data.description}</p>
		</button>
	);
};

export default CategoryCard;
