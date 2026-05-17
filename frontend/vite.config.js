import react from '@vitejs/plugin-react';


export default {
	plugins: [react(), ],
	server: {
		port: 3000,
		// Proxy API requests to backend
		proxy: {
			'/api': {
				target: 'http://localhost:5000',
				changeOrigin: true,
			},
		},
	},
};
