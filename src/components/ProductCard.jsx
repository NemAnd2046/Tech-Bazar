import React from "react";

const ProductCard = ({ data }) => {
	const imageUrl = data.images?.[0]?.url || "ImagePlaceholder.png";

	return (
		<div className="card bg-base-100 w-full shadow-sm">
			<figure className="px-10 pt-10">
				<img src={imageUrl} alt={data.title} className="rounded-xl" />
			</figure>
			<div className="card-body items-center text-center">
				<h2 className="card-title">{data.title}</h2>
				<span>{data.desc}</span>
				<span>{data.price} Ft</span>
			</div>
		</div>
	);
};

export default ProductCard;
