# 🌸 KyyChat - Your Kawaii AI Companion

<p align="center">
  <img src="public/kyychan-avatar.png" alt="KyyChan" width="120">
</p>

<p align="center">
  <strong>A cute, interactive AI chat application with a kawaii chibi theme! 💕</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">
  <img src="https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white">
</p>

---

## ✨ Features

### 🎨 Kawaii Design
- **Bubblegum pink** and **baby blue** pastel color palette
- Super rounded UI elements (30px+ border radius)
- Floating hearts, stars, and sparkles animations
- Custom "Fredoka" and "Nunito" fonts

### 👧 KyyChan - Your AI Companion
- Interactive chibi mascot with **eye tracking**
- Multiple expressions: default, happy, thinking, sad
- Blinking animation and hover reactions
- Floating animation with sparkle effects

### 💬 Chat Interface
- Beautiful gradient chat bubbles
- Typing indicators with animations
- Message copy functionality
- Auto-scroll to latest messages

### 🎮 KyyChan's Room (Mini Game)
- Interact with KyyChan: **Pet**, **Feed**, **Play**
- Friendship level system
- Unlock rewards as you level up
- Save progress to localStorage

### 🤖 Multiple AI Providers
- **Demo Mode**: Mock AI responses (no API key needed)
- **OpenAI GPT**: Add your API key for real AI
- **Google Gemini**: Alternative AI provider
- **Hugging Face**: Free tier option

### 🔧 Technical Features
- Full-stack with Express.js backend
- CORS proxy for API calls
- Rate limiting (10 req/min)
- Responsive design (mobile & desktop)
- PWA ready

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/kyychat.git
cd kyychat
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
# Terminal 1: Start the backend
npm run server

# Terminal 2: Start the frontend
npm run dev
```

4. **Open your browser**
```
http://localhost:5173
```

---

## 📝 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Optional - for using real AI providers
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
HUGGINGFACE_API_KEY=your_huggingface_api_key_here

# Server port (optional)
PORT=3001
```

### Using Custom API Keys

1. Click the **Settings** button (gear icon) in the header
2. Enable "Use Custom API Key"
3. Enter your API key
4. Click "Save API Key"

> **Note**: API keys are stored locally in your browser (base64 encoded).

---

## 🏗️ Build for Production

```bash
# Build the frontend
npm run build

# Start production server
npm start
```

The built files will be in the `dist/` directory.

---

## 🌐 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import project in Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

1. Push your code to GitHub
2. Connect repository in Netlify
3. Build settings will be auto-detected
4. Deploy!

### Self-Hosting

```bash
# Build the project
npm run build

# Start the server
npm run server

# Or use PM2 for production
pm2 start server.js --name kyychat
```

---

## 📁 Project Structure

```
kyychat/
├── public/                 # Static assets
│   ├── kyychan-default.png
│   ├── kyychan-happy.png
│   ├── kyychan-thinking.png
│   ├── kyychan-sad.png
│   ├── kyychan-avatar.png
│   └── ...
├── src/
│   ├── components/         # React components
│   │   ├── ParticleSystem.tsx
│   │   ├── KyyChanCharacter.tsx
│   │   ├── ChatMessage.tsx
│   │   ├── ConfettiEffect.tsx
│   │   └── KyyChanRoom.tsx
│   ├── App.tsx            # Main app component
│   ├── App.css            # App styles
│   ├── index.css          # Global styles
│   └── main.tsx           # Entry point
├── server.js              # Express backend
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

---

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Bubblegum Pink | `#FF9EB5` | Primary, user messages |
| Baby Blue | `#A2D2FF` | Secondary, AI messages |
| Lemon Yellow | `#FDFFB6` | Accent, highlights |
| Soft Cream | `#FFF5F5` | Background |
| Dark Purple | `#6C5CE7` | Text |

---

## 🔧 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/chat/openai` | POST | OpenAI GPT proxy |
| `/api/chat/gemini` | POST | Google Gemini proxy |
| `/api/chat/huggingface` | POST | Hugging Face proxy |
| `/api/chat/mock` | POST | Demo mode responses |

---

## 🐛 Troubleshooting

### Common Issues

**CORS errors**
- Make sure the backend server is running on port 3001
- Check that the proxy is configured in `vite.config.ts`

**API key not working**
- Verify your API key is valid
- Check browser console for error messages
- Ensure the key has the correct permissions

**Build fails**
- Make sure all dependencies are installed: `npm install`
- Check Node.js version (18+ required)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 💕 Acknowledgments

- Design inspired by kawaii culture and chibi anime art
- Built with love using React, Tailwind CSS, and Express
- Special thanks to the open-source community!

---

<p align="center">
  <strong>Made with 💖 by KyyChan</strong>
</p>

<p align="center">
  <img src="public/kyychan-happy.png" alt="KyyChan Happy" width="80">
</p>
