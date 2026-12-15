import React from "react";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const MyModal = ({ data, setIsOpen }) => {
	const { isLoggedIn } = useContext(UserContext);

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
				<h3 className="font-bold text-xl">{data.title}</h3>
				<p className="py-4 text-lg">{data.price} Ft</p>
				<p className="py-4">{data.desc}</p>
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
