import Link from "next/link";

const HomeMain = () => {
	return (
		<div className="lg:px-20 md:px-10 px-5 mt-10 h-[calc(100vh-7rem)] flex flex-col items-center justify-center text-center">
			<p className="md:text-lg text-sm text-primary font-medium bg-blue-100 w-fit py-2 px-4 rounded-md items-center">
				Your Gateway to Rare Finds. Place Your Bids, Secure Your Wins.
			</p>

			<h1
				className="lg:text-6xl md:text-5xl text-4xl max-w-5xl font-extrabold pb-8 pt-5 text-white"
				style={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)" }}
			>
				Explore Exclusive Treasures. Claim Your Next Great Find.
			</h1>

			<Link href="/auctions" className="py-4 px-16 rounded-md bg-primary text-white">
				Browse Items
			</Link>
		</div>
	);
};

export default HomeMain;
