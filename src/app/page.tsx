import AvailableAuctions from "@/components/AvailableAuctions";
import CustomLayout from "@/components/CustomLayout";
import HomeMain from "@/components/HomeMain";
import Products from "@/components/Products";
import Subscribe from "@/components/Subscribe";

const HomePage = () => {
	return (
		<CustomLayout>
			<div
				style={{
					background:
						"linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/home-main.jpg')",
					backgroundSize: "cover",
					backgroundPosition: "center",
				}}
			>
				<HomeMain />
			</div>

			<Products />
			<Subscribe />
			<AvailableAuctions />
		</CustomLayout>
	);
};

export default HomePage;
