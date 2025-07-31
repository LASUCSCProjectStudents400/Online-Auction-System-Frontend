import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const CustomLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="bg-blue-50">
			<Header />
			{children}
			<Footer />
		</div>
	);
};

export default CustomLayout;
