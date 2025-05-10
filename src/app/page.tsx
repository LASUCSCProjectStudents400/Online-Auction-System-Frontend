import AvailableAuctions from "@/components/AvailableAuctions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeMain from "@/components/HomeMain";
import Products from "@/components/Products";
import Subscribe from "@/components/Subscribe";

const HomePage = () => {
	return (
		<div>
			<div
				style={{
					background:
						"linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/home-main.jpg')",
					backgroundSize: "cover",
					backgroundPosition: "center",
				}}
			>
				<Header />
				<HomeMain />
			</div>

			<Products />
			<Subscribe />
			<AvailableAuctions />
			<Footer />
		</div>
	);
};

export default HomePage;
