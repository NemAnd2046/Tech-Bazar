import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import React from "react";
import { auth } from "../firebase";
import { useNavigate } from "react-router";
import { saveUser } from "../api";

const provider = new GoogleAuthProvider();

const Login = () => {
	const navigate = useNavigate();

	const handleLogin = async () => {
		try {
			const result = await signInWithPopup(auth, provider);
			await saveUser(result.user);
			navigate("/");
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="p-4 text-center">
			<button className="btn btn-accent" onClick={handleLogin}>
				Bejelentkezés Google fiókkal
			</button>
		</div>
	);
};

export default Login;
