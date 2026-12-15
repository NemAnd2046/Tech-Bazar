import { useContext } from "react";
import { CategContext } from "../context/CategContext";

const Filter = ({ selectedCategory, onCategoryChange }) => {
	const { categories } = useContext(CategContext);

	return (
		<div className="flex flex-row justify-center gap-4 flex-wrap mt-5 text-xl">
			<div key="osszes" className="flex felx-row gap-2">
				<label htmlFor="osszes">Összes</label>
				<input
					type="radio"
					id="osszes"
					name="categs"
					value="all"
					checked={selectedCategory === "all"}
					onChange={() => onCategoryChange("all")}
				/>
			</div>

			{categories?.map((c) => (
				<div key={c.id} className="flex felx-row gap-2">
					<label htmlFor={c.id}>{c.name}</label>
					<input
						type="radio"
						id={c.id}
						name="categs"
						value={c.id}
						checked={selectedCategory === c.id}
						onChange={(e) => onCategoryChange(e.target.value)}
					/>
				</div>
			))}
		</div>
	);
};

export default Filter;
