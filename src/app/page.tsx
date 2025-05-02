import Link from "next/link";

const HomePage = () => {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen p-4">
			<h1 className="text-4xl font-bold">Welcome to the Auction Platform</h1>
			<p className="mt-4 text-lg">Buy and sell items in a modern auction environment.</p>
			<div className="mt-8">
				<Link href="/auctions" className="px-4 py-2 text-white">
					Explore Auctions
				</Link>
			</div>
		</div>
	);
};

export default HomePage;
