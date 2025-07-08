import Link from "next/link";

const Logo = ({ size = "lg", href = "/" }: { size?: "lg" | "sm"; href?: string }) => {
	return (
		<Link
			href={href}
			className={`xl font-semibold text-primary
                 ${size === "lg" && "text-2xl"}
                 ${size === "sm" && "text-xl"}
            `}
		>
			<span>B-Auction</span>
		</Link>
	);
};

export default Logo;
