import React from "react";
import * as FaIcons from "react-icons/fa6";
import { FaQuestion } from "react-icons/fa";

const CategoryCard = ({ data }) => {
	const icon = data.icon;

	const ReactIcon = FaIcons[icon] || FaQuestion;

	return (
		<div className="min-h-36 w-full rounded-xl border border-none bg-slate-700 p-4">
			<ReactIcon size={35} />
			<h1 className="text-amber-300">{data.name}</h1>
			<p className="text-xs">{data.description}</p>
		</div>
	);
};

export default CategoryCard;
