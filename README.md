# DSG Teammate Recognition — Kudos App

A lightweight, in-store recognition platform that lets Dick's Sporting Goods teammates recognize each other in under 60 seconds.

## 🚀 Quick Start

The app uses **browser localStorage** - perfect for development, demos, and kiosk deployment!

```bash
npm install
npm run dev
# Visit http://localhost:3000
```

That's it! No database setup required. See [LOCAL-SETUP.md](LOCAL-SETUP.md) for details.

## Features

- **Give Kudos Flow**: Identify yourself, choose a teammate, select a category, and send recognition
- **Live Wall Display**: Real-time kudos feed with weekly leaderboard
- **Teammate Profiles**: View kudos history, points balance, and earned badges
- **Manager Dashboard**: Insights on team recognition with spotlight feature
- **Points & Badges System**: Automatic rewards for receiving and giving kudos
- **Daily Limits**: Maximum 3 kudos per teammate per day
- **Real-time Updates**: Uses browser events for instant updates across tabs

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Storage**: Browser localStorage
- **Real-time**: Browser storage events
- **Deployment**: Docker-ready for Azure Kubernetes Service (AKS)

## Getting Started

### Prerequisites

- Node.js 20+ (currently using v21.3.0)
- npm or pnpm

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd dsg-teammate-recognition-app
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Configure environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` to customize:
```
NEXT_PUBLIC_STORE_ID=STORE001
NEXT_PUBLIC_MANAGER_PIN=1234
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Application Routes

- `/` - Home page with navigation to all features
- `/give` - Give kudos kiosk flow
- `/wall` - Live wall display (auto-updating)
- `/profile` - Teammate profile lookup and view
- `/manager` - Manager dashboard (requires PIN: 1234)

## Docker Deployment

Build and run with Docker:

```bash
# Build the image
docker build -t dsg-kudos-app .

# Run the container
docker run -p 3000:3000 dsg-kudos-app
```

Or use Docker Compose:

```bash
docker-compose up -d
```

## Data Storage

### localStorage Structure
- `dsg_teammates` - Store employee information
- `dsg_kudos` - Recognition records
- `dsg_badges` - Earned badges per teammate
- `dsg_daily_limits` - Daily sending limits

### Sample Data
The app includes 8 pre-loaded sample teammates from different departments for testing.

## Kudos Categories

1. **Above & Beyond** 🏆 - Went the extra mile
2. **Team Player** 🤝 - Always has the team's back
3. **Problem Solver** 💡 - Found a creative fix
4. **DSG Values** ❤️ - Embodied our mission
5. **Customer First** 🚀 - Delivered exceptional customer experience

## Badge System

- **Rising Star** ⭐ - Received first kudos
- **Team Player** 🤝 - Received 5+ kudos in Team Player category
- **Customer Champion** 🚀 - Received 5+ kudos in Customer First category
- **Problem Solver** 💡 - Received 3+ kudos in Problem Solver category
- **Values Leader** 🏅 - Received kudos in all 5 categories
- **Recognition Champion** 🎖️ - Gave 10+ kudos

## Production Considerations

For production deployment:

1. **Authentication**: Replace hardcoded PIN with Azure AD / Entra ID integration
2. **Data Persistence**: Migrate from localStorage to a proper database (PostgreSQL, Cosmos DB)
3. **Secrets Management**: Use Azure Key Vault for sensitive data
4. **CI/CD**: Set up GitHub Actions for automated builds and deployments
5. **Monitoring**: Add application insights and logging
6. **Rate Limiting**: Implement API rate limiting for production traffic

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Brand Colors

This app uses Dick's Sporting Goods official brand colors:
- **Primary Green**: #007A3D
- **White**: #FFFFFF
- **Gold/Yellow**: #FFB81C

## License

Built for Dick's Sporting Goods Hackathon 2026

## Support

For questions or issues, please contact the development team.
