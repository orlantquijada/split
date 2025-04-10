import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "zbfor10dmg.ufs.sh",
				pathname: "/f/*",
				search: "",
			},
		],
	},
};

export default nextConfig;
