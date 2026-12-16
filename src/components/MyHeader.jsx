import { NavLink, useNavigate } from "react-router";
import { MdLogin, MdLogout } from "react-icons/md";
import { GrTechnology } from "react-icons/gr";
import { UserContext } from "../context/UserContext";
import { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";

const MyHeader = () => {
	const { user, logoutUser, isLoggedIn } = useContext(UserContext);
	const { setSelectedCategory } = useContext(ProductsContext);

	const navigate = useNavigate();

	const navLinkClass = ({ isActive }) =>
		`${isActive ? "text-amber-500" : ""} flex items-center hover:text-amber-200`;

	const handleLogout = async () => {
		await logoutUser();
		navigate("/");
	};

	return (
		<header className="flex bg-slate-700 p-4 items-center justify-between">
			<span className="text-2xl">
				<GrTechnology />
			</span>
			<div className="flex gap-4 mr-2">
				<NavLink className={navLinkClass} to="/">
					Kezdőlap
				</NavLink>
				<NavLink
					className={navLinkClass}
					to="/products"
					onClick={() => setSelectedCategory("all")}
				>
					Termékek
				</NavLink>
				{isLoggedIn ? (
					<>
						<div className="w-40 gap-1 flex flex-row">
							<span>
								<NavLink className={navLinkClass} to="/add-product">
									Hirdetés feladása
								</NavLink>
							</span>
							<span>
								<img
									className="rounded-full"
									alt="user"
									src={user.photoURL.trim()}
								/>
							</span>
							<span className="text-[10px]">{user.displayName}</span>
						</div>
						<button onClick={handleLogout}>
							<MdLogout />
						</button>
					</>
				) : (
					<NavLink className={navLinkClass} to="/login">
						<MdLogin />
					</NavLink>
				)}
			</div>
		</header>
	);
};

export default MyHeader;
