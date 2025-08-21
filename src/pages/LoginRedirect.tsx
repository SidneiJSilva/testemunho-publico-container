import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { callbackId, callbackOriginId, appId } from "@/constants/env";

const LoginRedirect = () => {
	const navigate = useNavigate();

	useEffect(() => {
		const pathToLogin = `/login?callBackUrl=${callbackId}&appId=${appId}&callBackOrigin=${callbackOriginId}`;

		navigate(pathToLogin, { replace: true });
	}, [navigate]);

	return null;
};

export default LoginRedirect;
