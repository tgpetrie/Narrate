# 🎤 Narrated - BHABIT Audio Presentation

A modern, interactive audio presentation for BHABIT's financial innovation platform, featuring narrated slides with professional visualizations and seamless speech synthesis.

## ✨ Features

- **🎵 Audio Narration**: Full text-to-speech integration with voice selection
- **📊 Interactive Visualizations**: Professional charts and data visualizations
- **🎨 Modern UI**: Gradient borders, animations, and responsive design
- **⌨️ Keyboard Navigation**: Arrow keys, spacebar, and R for replay
- **📱 Responsive**: Works on desktop and mobile devices
- **🎭 14 Professional Slides**: Complete BHABIT platform presentation

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Modern web browser with speech synthesis support

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd narrated
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5174`

## 🎮 Usage

### Navigation
- **Left/Right Arrow Keys**: Navigate between slides
- **Spacebar**: Play/Pause audio narration
- **R Key**: Replay current slide narration
- **Click Buttons**: Use on-screen navigation controls

### Audio Features
- **Voice Selection**: Choose from available system voices
- **Voice Settings**: Adjust rate, pitch, and volume
- **Auto-play**: Automatic narration when navigating slides
- **Test Audio**: Built-in audio testing functionality

## 🏗️ Project Structure

```
narrated/
├── components/
│   ├── Presentation.tsx      # Main presentation controller
│   ├── Slide.tsx             # Individual slide renderer
│   ├── VoiceSettingsPanel.tsx # Audio settings interface
│   └── visuals/              # Slide visual components
├── constants/
│   └── slidesData.ts         # Slide content and narration
├── hooks/
│   └── useSpeechSynthesis.ts # Audio management hook
├── public/                   # Static assets
└── types.ts                  # TypeScript definitions
```

## 🎨 Slide Content

The presentation covers:

1. **BHABIT Introduction** - Platform overview
2. **Market Reality** - Mexican financial landscape
3. **Market Opportunity** - Growth potential analysis
4. **Platform Features** - Technical capabilities
5. **Merchant Experience** - User-focused design
6. **Cross-border Remittances** - International transfers
7. **Credit Solutions** - Financial inclusion tools
8. **Support Systems** - Customer service infrastructure
9. **Cultural Integration** - Community-focused approach
10. **Compliance & Security** - Regulatory alignment
11. **Implementation Strategy** - Rollout planning
12. **Value Proposition** - Business case summary
13. **Growth Projections** - Future outlook
14. **Conclusion** - Final thoughts

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Key Technologies

- **React 19** - Modern UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast build tool
- **Speech Synthesis API** - Browser-native TTS

## 🎯 Browser Compatibility

- ✅ Chrome/Chromium (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge

*Note: Speech synthesis requires browser support for the Web Speech API*

## 📝 License

This project is part of the BHABIT platform presentation materials.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test audio functionality
5. Submit a pull request

---

**Built with ❤️ for BHABIT's mission of financial inclusion**
