import { TailSpin } from "react-loader-spinner";

function MiniSpinner({ color = "#fff", size }: { color?: "#fff" | "#2e5bff"; size?: string }) {
	return (
		<TailSpin
			visible={true}
			height={size || "20"}
			width={size || "20"}
			color={color}
			ariaLabel="tail-spin-loading"
			radius="1"
			wrapperStyle={{}}
		/>
	);
}

export default MiniSpinner;
