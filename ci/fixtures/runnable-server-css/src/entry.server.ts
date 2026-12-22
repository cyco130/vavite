import { createServer } from "node:http";
import homeRoute from "./routes/home";

const server = createServer((req, res) => {
	res.setHeader("Content-Type", "text/html; charset=utf-8");
	res.end(homeRoute());
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

server.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});

if (import.meta.hot) {
	import.meta.hot.accept();

	import.meta.hot.dispose(() => {
		server.close();
	});
}
