import React from "react";
import MyHeader from "./MyHeader";
import { Outlet } from "react-router";

const Layout = () => {
	return (
		<div>
			<MyHeader />
			<main>
				<Outlet />
			</main>
		</div>
	);
};

export default Layout;
