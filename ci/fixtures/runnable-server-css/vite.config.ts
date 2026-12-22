import { defineConfig } from "vite";
import { vavite } from "vavite";

// Regression fixture: a "runnable-server" entry that statically reaches a
// plain CSS file and a CSS module. Vavite used to import such an entry
// before Vite had run `buildStart`, when Vite's CSS plugin has no caches yet.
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
