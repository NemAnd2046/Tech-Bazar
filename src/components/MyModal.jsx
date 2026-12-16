import React, { useState } from "react";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { CategContext } from "../context/CategContext";
import { useNavigate } from "react-router";
import { MdOutlineEmail, MdPersonOutline } from "react-icons/md";

const MyModal = ({ data, setIsOpen }) => {
	const { user, isLoggedIn } = useContext(UserContext);
	const { conditions } = useContext(CategContext);

	const [showContact, setShowContact] = useState(false);

	const navigate = useNavigate();

	data = {
		condition: conditions.find((c) => c.id == data.conditionId).name,
		...data,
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
				<img src={data.images[0].url} alt={data.title} />
				<h3 className="py-4 font-bold text-xl">{data.title}</h3>
				<div className="flex justify-around gap-4">
					<span>Kategória: {data.category}</span>
					<span>Állapot: {data.condition}</span>
				</div>
				<p className="py-4 text-lg">{data.price} Ft</p>
				<p className="py-4">{data.desc}</p>
				<div className="mt-4 flex flex-col items-center">
					{!showContact ? (
						<button
							className="btn btn-primary"
							onClick={() => setShowContact(true)}
						>
							Kapcsolatfelvétel
						</button>
					) : isLoggedIn ? (
						<div className="rounded-box border border-base-300 p-3 text-sm">
							<p className="mb-1 text-xs">Az eladó adatai:</p>
							<p className="flex items-center gap-2 font-semibold">
								<MdOutlineEmail aria-hidden="true" />
								{user.email}
							</p>
							<p className="flex items-center gap-2 font-semibold">
								<MdPersonOutline aria-hidden="true" />
								{user.displayName}
							</p>
						</div>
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
