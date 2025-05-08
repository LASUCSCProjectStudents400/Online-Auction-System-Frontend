import Image from "next/image";
import Link from "next/link";

const HomeMain = () => {
	return (
		<div className="lg:px-20 md:px-10 px-5 mt-10 flex items-center justify-between gap-x-5 gap-y-16 flex-col lg:flex-row md:text-start text-center md:h-[calc(100vh-7rem)]">
			<div className="w-full flex flex-col md:items-start items-center">
				<p className="md:text-lg text-sm text-primary mb-5 font-medium bg-blue-100 w-fit p-2 rounded-md items-center">
					Your Gateway to Rare Finds. Place Your Bids, Secure Your Wins.
				</p>

				<h1 className="md:text-5xl text-4xl font-extrabold mb-8">Auction Your Way to Unforgettable Deals.</h1>

				<Link href="/auctions" className="py-3 px-5 rounded-md bg-primary text-white md:self-start self-center">
					Browse Items
				</Link>
			</div>

			<div className="w-full flex lg:justify-end justify-center">
				<Image
					src="/images/home-main.jpg"
					alt="Home Main Image"
					width={500}
					height={500}
					className="rounded-full mt-5 md:h-[32rem] h-[25rem] md:w-[32rem] w-full object-cover"
					priority
				/>
			</div>
		</div>
	);
};

export default HomeMain;
