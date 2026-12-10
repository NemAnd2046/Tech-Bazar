import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import { CategProvider } from "./context/CategContext.jsx";
import { ProductsProvider } from "./context/ProductsContext.jsx";

createRoot(document.getElementById("root")).render(
	<CategProvider>
		<ProductsProvider>
			<UserProvider>
				<App />
			</UserProvider>
		</ProductsProvider>
	</CategProvider>,
);
