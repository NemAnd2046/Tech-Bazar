import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const ProductImages = ({ images = [] }) => {
	const [open, setOpen] = useState(false);
	const slides =
		images.length > 0
			? images.map((image) => ({ src: image.url }))
			: [{ src: "ImagePlaceholder.png" }];

	return (
		<>
			<img
				src={slides[0].src}
				alt="Termék képe"
				className="w-full h-full object-contain cursor-pointer p-2"
				onClick={() => setOpen(true)}
			/>
			<Lightbox
				open={open}
				close={() => setOpen(false)}
				slides={slides}
				styles={{
					container: {
						width: "90vw",
						height: "90vh",
						margin: "auto",
						borderRadius: "15px",
						background: "rgba(0, 0, 0, 0.9",
					},
				}}
			/>
		</>
	);
};

export default ProductImages;
