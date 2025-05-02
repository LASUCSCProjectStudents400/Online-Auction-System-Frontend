import Link from "next/link";

const Logo = ({ size = "lg" }: { size?: "lg" | "sm" }) => {
	return (
		<Link
			href="/"
			className={`xl font-semibold
                 ${size === "lg" && "text-2xl"}
                 ${size === "sm" && "text-xl"}
            `}
		>
			<span>B-Auction</span>
		</Link>
	);
};

export default Logo;
