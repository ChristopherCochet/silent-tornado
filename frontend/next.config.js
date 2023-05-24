/** @type {import('next').NextConfig} */

const securityHeaders = [
	{
		key: "Strict-Transport-Security",
		value: "max-age=31536000; includeSubDomains; preload",
	},
	{
		key: "Content-Security-Policy",
		value: "form-action 'self'",
	},
	{
		key: "X-Frame-Options",
		value: "SAMEORIGIN",
	},
	{
		key: "X-Content-Type-Options",
		value: "nosniff",
	},
	{
		key: "Referrer-Policy",
		value: "same-origin",
	},
	{
		key: "Permissions-Policy",
		value: "geolocation=(), camera=(), microphone=(), fullscreen=()",
	},
];

const withBundleAnalyzer = require("@next/bundle-analyzer")({
	enabled: process.env.ANALYZE === "true",
});

const nextConfig = withBundleAnalyzer({
	reactStrictMode: false,
	// async headers() {
	// 	return [
	// 		{
	// 			// Apply these headers to all routes in your application.
	// 			source: "/(.*)",
	// 			headers: securityHeaders,
	// 		},
	// 		{
	// 			// Apply these headers to all routes in your application.
	// 			source: "/",
	// 			headers: [
	// 				...securityHeaders,
	// 				{
	// 					key: "Content-Security-Policy",
	// 					value: "form-action 'self'; upgrade-insecure-requests",
	// 				},
	// 			],
	// 		},
	// 	];
	// },
	async redirects() {
		// Automatically redirect to /dashboard
		return [
			{
				source: "/",
				destination: "/dashboard",
				permanent: true,
			},
		];
	},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "storage.googleapis.com",
				port: "",
				pathname: "/leadspotr-develop/**",
			},
			{
				protocol: "https",
				hostname: "storage.googleapis.com",
				port: "",
				pathname: "/leadspotr-production/**",
			},
		],
	},
	output: "standalone",
});

module.exports = nextConfig;
