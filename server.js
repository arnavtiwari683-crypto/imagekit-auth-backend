const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const ImageKit = require('imagekit');  // ✅ Yeh sahi hai

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize ImageKit
const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

// 🔥 API endpoint to get upload signature
app.get('/get-upload-signature', (req, res) => {
    try {
        const signature = imagekit.getAuthenticationParameters();
        res.json({
            token: signature.token,
            expire: signature.expire,
            signature: signature.signature,
            publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        });
    } catch (error) {
        console.error('Error generating signature:', error);
        res.status(500).json({ error: 'Failed to generate signature' });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'ImageKit auth backend is running' });
});

app.listen(port, () => {
    console.log(`🚀 ImageKit auth backend running on http://localhost:${port}`);
    console.log(`📦 Public key: ${process.env.IMAGEKIT_PUBLIC_KEY}`);
    console.log(`🌐 Endpoint: ${process.env.IMAGEKIT_URL_ENDPOINT}`);
});
