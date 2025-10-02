# Leelo's Adventure - Next.js Website

A modern, responsive Next.js website for Leelo's Adventure YouTube channel featuring MMA breakdowns, jiu-jitsu technique analysis, and epic anime fight sequences.

## 🚀 Live Demo

**Production URL:** https://leelos-adventure-nextjs-fnqx635zy-abrvchmedias-projects.vercel.app

## ✨ Features

- **Modern Next.js 15** with TypeScript and Tailwind CSS
- **Vercel Analytics Integration** - Real-time visitor tracking
- **Custom Event Tracking** - Track video clicks, newsletter signups, and user interactions
- **Responsive Design** - Works perfectly on all devices
- **YouTube Integration Ready** - Prepared for dynamic video content
- **Email Signup Modal** - Newsletter subscription functionality
- **Performance Optimized** - Built with Next.js best practices

## 📊 Analytics Features

- **Automatic Tracking**: Page views, sessions, performance metrics
- **Custom Events**: 
  - Video clicks with metadata
  - Newsletter signups
  - YouTube channel redirects
  - Section views
  - Email modal interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Analytics**: Vercel Analytics
- **Deployment**: Vercel
- **Fonts**: Geist Sans & Geist Mono

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/[your-username]/leelos-adventure-nextjs.git
cd leelos-adventure-nextjs

# Install dependencies
npm install

# Run development server
npm run dev
```

## 🚀 Deployment

This project is automatically deployed to Vercel. Any push to the main branch will trigger a new deployment.

### Manual Deployment

```bash
# Deploy to Vercel
npx vercel --prod
```

## 📈 Analytics Setup

The website includes Vercel Analytics with custom event tracking:

```typescript
import { trackVideoClick, trackNewsletterSignup } from '@/components/analytics';

// Track video interactions
trackVideoClick('video-id', 'Video Title');

// Track newsletter signups
trackNewsletterSignup('modal');
```

## 🎯 Channel Information

- **Channel**: [Leelo's Adventure](https://www.youtube.com/@LeelosAdventure)
- **Subscribers**: 26.5K+
- **Videos**: 875+
- **Total Views**: 25M+
- **Started**: March 20, 2021

## 📝 Content Focus

- MMA fight breakdowns and analysis
- Jiu-jitsu technique explanations
- Anime fight sequence analysis
- Combat sports insights and commentary

## 🔧 Customization

1. **YouTube API**: Set up YouTube Data API v3 for dynamic content
2. **Email Service**: Connect to Mailchimp, ConvertKit, or similar
3. **Custom Domain**: Configure in Vercel dashboard
4. **Content**: Update with latest videos and information

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Contact

- **Email**: leelosadventure@gmail.com
- **YouTube**: [@LeelosAdventure](https://www.youtube.com/@LeelosAdventure)
- **Website**: [Live Demo](https://leelos-adventure-nextjs-fnqx635zy-abrvchmedias-projects.vercel.app)

---

Built with ❤️ for the MMA and combat sports community