import type { ReactNode } from "react";
import "./Header.css";

interface HeaderProps {
	children?: ReactNode;
	name?: string;
	content?: ReactNode;
	toolbarAlign?: "spread" | "start";
}

export default function Header({ children, name, content, toolbarAlign = "spread" }: HeaderProps) {
	const hasHeaderContent = name !== undefined || (content !== undefined && content !== null);

	return (
		<header className="main--header">
			<div className={`main--toolbar${toolbarAlign === "start" ? " main--toolbar--start" : ""}`}>{children}</div>
			{hasHeaderContent && (
				<div className="main--header-content">
					{name !== undefined && <h2>{name}</h2>}
					{content}
				</div>
			)}
		</header>
	);
}
