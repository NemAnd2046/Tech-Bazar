import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import AddProduct from "./components/AddProduct";

const myRouter = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			// Publikus útvonalak (mindenki láthatja)
			{ index: true, element: <Home /> },
			{ path: "products", element: <Products /> },
			{ path: "login", element: <Login /> },

			// Védett útvonalak (csak bejelentkezve érhető el)
			{
				element: <ProtectedRoute />,
				children: [
					{ path: "add-product", element: <AddProduct /> },
					// Ha később lesz több védett oldal (pl. profil), ide veheted fel őket
				],
			},
		],
	},
]);

function App() {
	return <RouterProvider router={myRouter} />;
}

export default App;
