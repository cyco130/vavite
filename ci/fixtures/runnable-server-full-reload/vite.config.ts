import { defineConfig } from "vite";
import { vavite } from "vavite";

// Regression fixture: a "runnable-server" entry that is not an HMR boundary,
// so every edit makes Vite's module runner reload in full. The runner calls
// no `dispose` handler then, which used to leave the old server on the port.
export default defineConfig({
	appType: "custom",
	plugins: [
		vavite({
			entries: [
				{
					type: "runnable-server",
					entry: "/src/entry.server",
					proxyOptions: {
						target: `http://localhost:${process.env.PORT || 3000}`,
					},
				},
			],
		}),
	],
});
