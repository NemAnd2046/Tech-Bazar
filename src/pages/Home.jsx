import { useState, useEffect } from "react";
import { getCategories } from "../api";
import CategoryCard from "../components/CategoryCard";

const Home = () => {
	const [categories, setCategories] = useState(null);

	useEffect(() => {
		getCategories().then(setCategories);
	}, []);

	categories && console.log(categories);

	return (
		<div className="m-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{categories &&
				categories.map((obj) => <CategoryCard key={obj.id} data={obj} />)}
		</div>
	);
};

export default Home;
