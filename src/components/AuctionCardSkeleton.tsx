import React from "react";

const AuctionCardSkeleton = () => {
	return (
		<div className="w-[27rem] bg-white mt-10 rounded-lg overflow-hidden shadow-lg animate-pulse">
			{/* Image skeleton */}
			<div className="relative">
				<div className="w-full h-[15rem] bg-blue-100" />
				{/* Category tag skeleton */}
				<div className="absolute top-2 left-2 bg-blue-100 h-6 w-24 rounded-full" />
				{/* Status tag skeleton */}
				<div className="absolute top-2 right-2 bg-blue-100 h-6 w-20 rounded-full" />
			</div>

			<div className="px-5">
				{/* Title skeleton */}
				<div className="h-8 bg-blue-100 rounded my-5" />

				<div className="flex items-center justify-between mb-5">
					{/* Price section skeleton */}
					<div>
						<div className="h-4 bg-blue-100 w-24 mb-2 rounded" />
						<div className="h-6 bg-blue-100 w-20 rounded" />
					</div>
					{/* Time section skeleton */}
					<div className="text-right">
						<div className="h-4 bg-blue-100 w-16 mb-2 rounded ml-auto" />
						<div className="flex items-center space-x-2">
							<div className="h-5 w-5 rounded-full bg-blue-100" />
							<div className="h-6 bg-blue-100 w-24 rounded" />
						</div>
					</div>
				</div>

				{/* Footer section skeleton */}
				<div className="flex items-center justify-between border-t border-blue-100 py-3">
					<div className="flex items-center space-x-2">
						<div className="rounded-full h-8 w-8 bg-blue-100" />
						<div className="h-5 bg-blue-100 w-32 rounded" />
					</div>
					<div className="flex items-center space-x-2">
						<div className="h-5 bg-blue-100 w-12 rounded" />
						<div className="h-5 w-5 rounded bg-blue-100" />
					</div>
				</div>
			</div>
		</div>
	);
};

export default AuctionCardSkeleton;
