import { useContext } from "react";
import { CategContext } from "../context/CategContext";
import { UserContext } from "../context/UserContext";
import { useForm } from "react-hook-form";
import { addProduct } from "../api";
import Swal from "sweetalert2";
import { uploadImage } from "../utils/cloudinaryUtils";

const AddProduct = () => {
	const { categories, conditions } = useContext(CategContext);
	const { user } = useContext(UserContext);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
		resetField,
		watch,
	} = useForm();

	const addNewProduct = async (data) => {
		const imageFile = data.images?.[0];
		const uploadedImage = imageFile ? await uploadImage(imageFile) : null;
		console.log(data.images, imageFile, uploadedImage);
		const newProduct = {
			...data,
			uid: user.uid,
			images: [uploadedImage],
		};
		try {
			await addProduct(newProduct);
			console.log("Sikeres hozzáadás");
			Swal.fire("Sikeres hirdetés feladás!");
		} catch (error) {
			console.log(error);
			Swal.fire({
				icon: "error",
				title: "Oops...",
				text: "Something went wrong!",
			});
		}
	};

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-8">
			<h1 className="text-center">Hirdetés feladása</h1>
			<p className="text-center">Add meg a termék adatait</p>

			<form className="w-full" onSubmit={handleSubmit(addNewProduct)}>
				<fieldset className="fieldset">
					<label className="label" htmlFor="title">
						Termék neve *
					</label>
					<input
						type="text"
						className="input w-full"
						id="title"
						{...register("title", {
							required: "A termék nevének megadása kötelező!",
						})}
					/>
					{errors.title && (
						<p className="text-sm text-error">{errors.title.message}</p>
					)}
				</fieldset>

				<fieldset className="fieldset">
					<label className="label" htmlFor="categoryId">
						Kategória *
					</label>
					<select
						className="select w-full"
						id="categoryId"
						{...register("categoryId", {
							required: "Kategória választása kötelező!",
						})}
					>
						<option value="">Válassz kategóriát</option>
						{categories?.map((c) => (
							<option key={c.id} value={c.id}>
								{c.name}
							</option>
						))}
					</select>
					{errors.categoryId && (
						<p className="text-sm text-error">{errors.categoryId.message}</p>
					)}
				</fieldset>

				<fieldset className="fieldset">
					<label className="label" htmlFor="price">
						{"Ár (Ft) *"}
					</label>
					<input
						type="number"
						className="input w-full"
						id="price"
						{...register("price", {
							required: "A termék árának megadása kötelező!",
							min: {
								value: 1,
								message: "Az árnak legalább 1 Ft-nak kell lennie!",
							},
						})}
					/>
					{errors.price && (
						<p className="text-sm text-error">{errors.price.message}</p>
					)}
				</fieldset>

				<fieldset className="fieldset">
					<label className="label" htmlFor="conditionId">
						Állapot *
					</label>
					<select
						className="select w-full"
						id="conditionId"
						{...register("conditionId", {
							required: "Állapot választása kötelező!",
						})}
					>
						<option value="">Válassz állapotot</option>
						{conditions?.map((c) => (
							<option key={c.id} value={c.id}>
								{c.name}
							</option>
						))}
					</select>
					{errors.conditionId && (
						<p className="text-sm text-error">{errors.conditionId.message}</p>
					)}
				</fieldset>

				<fieldset className="fieldset">
					<label className="label" htmlFor="desc">
						Termék leírása *
					</label>
					<textarea
						type="textfield"
						className="textarea w-full"
						id="desc"
						{...register("desc", {
							required: "A termék leírásának megadása kötelező!",
							min: { value: 10, message: "Legalább 10 karaktert adj meg!" },
						})}
					/>
					{errors.desc && (
						<p className="text-sm text-error">{errors.desc.message}</p>
					)}
				</fieldset>

				<fieldset className="fieldset">
					<label className="label" htmlFor="images">
						Termékképek
					</label>
					<div className="flex flex-row h-15 gap-2">
						<input
							type="file"
							className="file-input w-full h-full"
							id="images"
							accept="image/*"
							{...register("images")}
						/>
						{watch("images")?.length > 0 && (
							<button
								className="btn btn-outline btn-error max-w-30 h-full"
								type="button"
								onClick={() => resetField("images")}
							>
								Kép törlése
							</button>
						)}
					</div>
					{errors.images && (
						<p className="text-sm text-error">{errors.images.message}</p>
					)}
				</fieldset>

				<div className="flex flex-wrap justify-center gap-3 p-2">
					<button
						className="btn btn-outline btn-secondary"
						type="button"
						onClick={() => reset()}
					>
						Űrlap törlése
					</button>
					<button className="btn btn-primary" type="submit">
						Hirdetés közzététele
					</button>
				</div>
			</form>
		</div>
	);
};

export default AddProduct;
