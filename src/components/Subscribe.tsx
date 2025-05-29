import { Slide } from "@/animated/Slide";
import { FaPaperPlane } from "react-icons/fa";

const Subscribe = () => {
	return (
		<section className="bg-blue-100 lg:mt-20 mt-10 md:py-20 py-10 md:px-20 px-5 flex flex-col items-center">
			<div className="max-w-[110rem] w-full">
				<Slide
					className="bg-blue-500 rounded-lg flex flex-col items-center jusfify-center text-center text-white md:p-16 p-8 relative"
					style={{ backgroundImage: `url(/images/green_design.png)`, backgroundSize: "cover" }}
				>
					<div>
						<h3 className="sm:text-4xl text-3xl font-bold">Subscribe Our Newsletter</h3>
						<p className="md:py-5 py-3">Receive latest updates on our products and many other things every week.</p>
					</div>

					<form className="bg-white md:py-2 py-1 md:px-3 px-1 rounded-xl md:w-[25rem] w-full flex justify-between items-center space-x-3">
						<input
							type="email"
							placeholder="Enter Your Email Address"
							className="focus-within:outline-none w-full pl-2 text-black"
						/>
						<button className="bg-blue-500 hover:bg-primary p-3 rounded-md">
							<FaPaperPlane />
						</button>
					</form>
				</Slide>
			</div>
		</section>
	);
};

export default Subscribe;
