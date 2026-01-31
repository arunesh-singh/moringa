/** @type {import('next').NextConfig} */
const path = require('path')

module.exports = {
    outputFileTracingRoot: path.join(__dirname, '../../'),
    serverExternalPackages: ['@prisma/client', 'pg'],
    turbopack: {},
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    async redirects() {
        return [
            {
                source: '/product',
                destination: '/products',
                permanent: true,
            },
        ]
    },
}
