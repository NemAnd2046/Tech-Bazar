import { useState } from "react";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { CategContext } from "../context/CategContext";
import { useNavigate } from "react-router";
import {
	MdChevronLeft,
	MdChevronRight,
	MdOutlineEmail,
	MdPersonOutline,
} from "react-icons/md";
import { getSellerData } from "../api";

const MyModal = ({ data, setIsOpen }) => {
	const { isLoggedIn } = useContext(UserContext);
	const { conditions } = useContext(CategContext);

	const [showContact, setShowContact] = useState(false);
	const [sellerData, setSellerData] = useState(null);
	const [imageIndex, setImageIndex] = useState(0);

	const navigate = useNavigate();

	data = {
		condition: conditions.find((c) => c.id == data.conditionId).name,
		...data,
	};
	const images = data.images ?? [];

	const changeImage = (direction) => {
		setImageIndex(
			(currentIndex) =>
				(currentIndex + direction + images.length) % images.length,
		);
	};

	const handleContactClick = async () => {
		try {
			const userData = await getSellerData(data.uid);
			setSellerData(userData);
			setShowContact(true);
		} catch (error) {
			console.error("Failed to load seller data:", error);
		}
	};

	return (
		<dialog
			key={"modal"}
			ref={(dialog) => {
				if (dialog && !dialog.open) dialog.showModal();
			}}
			onCancel={() => setIsOpen(false)}
			onClose={() => setIsOpen(false)}
			className="modal modal-bottom sm:modal-middle"
		>
			<div className="modal-box">
				<div className="relative flex items-center justify-center">
					<img
						src={images[imageIndex]?.url ?? "ImagePlaceholder.png"}
						alt={data.title}
						className="max-h-96 w-full object-contain"
					/>
					{images.length > 1 && (
						<>
							<button
								type="button"
								aria-label="Előző kép"
								className="btn btn-circle btn-sm absolute left-2 top-1/2 -translate-y-1/2"
								onClick={() => changeImage(-1)}
							>
								<MdChevronLeft aria-hidden="true" />
							</button>
							<button
								type="button"
								aria-label="Következő kép"
								className="btn btn-circle btn-sm absolute right-2 top-1/2 -translate-y-1/2"
								onClick={() => changeImage(1)}
							>
								<MdChevronRight aria-hidden="true" />
							</button>
						</>
					)}
				</div>
				<h3 className="py-4 font-bold text-xl">{data.title}</h3>
				<div className="flex justify-around gap-4">
					<span>Kategória: {data.category}</span>
					<span>Állapot: {data.condition}</span>
				</div>
				<p className="py-4 text-lg">{data.price} Ft</p>
				<p className="py-4">{data.desc}</p>
				<div className="mt-4 flex flex-col items-center">
					{!showContact ? (
						<button className="btn btn-primary" onClick={handleContactClick}>
							Kapcsolatfelvétel
						</button>
					) : isLoggedIn ? (
						sellerData ? (
							<div className="rounded-box border border-base-300 p-3 text-sm">
								<p className="mb-1 text-xs">Az eladó adatai:</p>
								<p className="flex items-center gap-2 font-semibold">
									<MdOutlineEmail aria-hidden="true" />
									{sellerData.email}
								</p>
								<p className="flex items-center gap-2 font-semibold">
									<MdPersonOutline aria-hidden="true" />
									{sellerData.name}
								</p>
							</div>
						) : (
							<p>Az eladó adatai nem érhetők el.</p>
						)
					) : (
						navigate("/login")
					)}
				</div>
				<div className="modal-action">
					<form method="dialog">
						<button className="btn" onClick={() => setIsOpen(false)}>
							Bezár
						</button>
					</form>
				</div>
			</div>
		</dialog>
	);
};

export default MyModal;
