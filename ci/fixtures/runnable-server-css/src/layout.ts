import "./layout.css";
import styles from "./layout.module.css";

export default function layout(content: string): string {
	return `<main class="${styles.main}">${content}</main>`;
}
