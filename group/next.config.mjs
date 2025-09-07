/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: ['@a33/ui'],
	reactStrictMode: true,
	pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
	typescript: {
		// !! WARN !!
		// Dangerously allow production builds to successfully complete even if
		// your project has type errors.
		// !! WARN !!
		ignoreBuildErrors: true,
	},
}

export default nextConfig
