import { Slide } from "@/animated/Slide";
import Logo from "./Logo";

const Footer = () => {
	const year = new Date().getFullYear();

	return (
		<div className="bg-blue-100 text-black md:px-20 px-5 py-8 flex flex-col items-center">
			<div className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2 gap-8 mb-10 max-w-[110rem] w-full">
				<Slide className="col-span-2">
					<Logo />
					<p className="mt-3">
						At B-Auction, we believe that every adventure, big or small, deserves to be remembered and shared.
					</p>
				</Slide>

				<div>
					<h3 className="text-lg font-medium mb-4">About</h3>
					<ul className="flex flex-col space-y-3">
						<li>About Us</li>
						<li>Auctions</li>
						<li>Career</li>
					</ul>
				</div>

				<div>
					<h3 className="text-lg font-medium mb-4">Support</h3>
					<ul className="flex flex-col space-y-3">
						<li>Contact Us</li>
						<li>Return</li>
						<li>FAQ</li>
					</ul>
				</div>

				<div>
					<h3 className="text-lg font-medium mb-4">Get Updates</h3>

					<form>
						<input
							type="text"
							placeholder="Enter your email"
							className="border-b border-b-gray-700 p-1 bg-transparent focus-within:outline-none"
						/>
					</form>
					<div></div>
				</div>
			</div>

			<Slide towards="left" className="max-w-[110rem] w-full">
				&copy;{year} B-Auction. All rights reserved
			</Slide>
		</div>
	);
};

export default Footer;
