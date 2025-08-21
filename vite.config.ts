import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		federation({
			name: "tp-container",
			filename: "remoteEntry.js",
			remotes: {
				tpApp: {
					name: "tpApp",
					entry: "http://localhost:5001/remoteEntry.js",
					type: "esm",
				},
				loginApp: {
					name: "loginApp",
					entry: "https://login-plum-chi.vercel.app/remoteEntry.js",
					type: "esm",
				},
			},
			shared: ["react", "react-dom", "react-router-dom"],
		}),
	],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
	server: {
		port: 5000,
	},
});
