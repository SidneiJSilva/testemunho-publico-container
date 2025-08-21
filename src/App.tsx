import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginRedirect from "./pages/LoginRedirect";
import "./App.css";

const TpApp = lazy(() => import("tpApp/App"));
const LoginApp = lazy(() => import("loginApp/App"));

const MainLayout = () => (
	<div className="territories-layout">
		<TpApp />
	</div>
);

const LoginLayout = () => (
	<div className="login-layout">
		<LoginApp />
	</div>
);

const App = () => {
	return (
		<div>
			<BrowserRouter>
				<Routes>
					<Route path="/login/*" element={<LoginLayout />} />
					<Route path="/tp/*" element={<MainLayout />} />
					<Route path="*" element={<LoginRedirect />} />
				</Routes>
			</BrowserRouter>
		</div>
	);
};

export default App;
