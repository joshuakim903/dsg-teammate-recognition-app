# Running DSG Kudos App Locally (No Supabase Required!)

The app now works completely locally using browser localStorage - no external database needed!

## Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Run the dev server:**
```bash
npm run dev
```

3. **Open your browser:**
Visit [http://localhost:3000](http://localhost:3000)

That's it! No environment variables, no database setup required.

## How It Works

The app now uses browser `localStorage` instead of Supabase:
- All data is stored in your browser
- Real-time updates using browser events
- Pre-loaded with 8 sample teammates
- All features work exactly as before

## Features That Work Locally

✅ **Give Kudos Flow**
- Search and identify yourself
- Find and select teammates
- Choose category and add message
- Celebration animation
- Daily limit tracking (3 per day)

✅ **Live Wall Display**
- Real-time kudos feed
- Auto-cycling recent kudos
- Weekly leaderboard
- Updates automatically when new kudos are added

✅ **Teammate Profiles**
- View kudos history
- See points and badges
- Track kudos given and received

✅ **Manager Dashboard**
- Login with PIN (default: 1234)
- View top recipients and givers
- Department statistics
- Spotlight kudos feature

✅ **Points & Badges**
- Automatic point awards
- Badge unlocking based on criteria
- All 6 badge types supported

## Sample Data

The app comes pre-loaded with 8 sample teammates:
1. Jordan T. - Footwear
2. Alex M. - Golf
3. Sam K. - Apparel
4. Riley P. - Equipment
5. Casey W. - Footwear
6. Morgan D. - Customer Service
7. Taylor B. - Golf
8. Jamie L. - Apparel

## Testing the App

### Test Give Kudos:
1. Go to home page
2. Click "Give Kudos"
3. Search for your name (e.g., "Jordan")
4. Select yourself as the giver
5. Search for a recipient (e.g., "Alex")
6. Choose a category
7. Add a message
8. Click "Send Kudos"
9. Watch the celebration!

### Test Live Wall:
1. Open two browser windows side by side
2. Window 1: Go to `/wall`
3. Window 2: Go to `/give`
4. Give a kudos in Window 2
5. Watch Window 1 update automatically!

### Test Profile:
1. Go to home page
2. Click "My Profile"
3. Search for "Jordan"
4. View their kudos history and badges

### Test Manager Dashboard:
1. Go to home page
2. Click "Manager Dashboard"
3. Enter PIN: `1234`
4. View analytics and spotlight kudos

## Data Persistence

- Data persists across page refreshes
- Data is unique to each browser
- Clear browser data to reset

### Reset All Data:
Open browser console and run:
```javascript
localStorage.clear()
location.reload()
```

## Troubleshooting

**Issue**: No teammates appear when searching
**Solution**: Refresh the page to initialize sample data

**Issue**: Real-time updates not working in Live Wall
**Solution**: Make sure both tabs are in the same browser (same localStorage)

**Issue**: Daily limit not resetting
**Solution**: The limit resets at midnight local time, or clear localStorage

## Development vs Production

**Local Development** (Current Setup):
- Uses browser localStorage
- No backend database
- Data per browser
- Perfect for demos and development

**Production** (With Supabase):
- Uses Supabase PostgreSQL
- Shared database across all users
- Real-time sync across devices
- See SETUP.md for Supabase configuration

## Building for Production

The app still builds correctly even without Supabase:

```bash
npm run build
npm start
```

## Architecture

```
┌─────────────┐
│   Browser   │
│             │
│ ┌─────────┐ │
│ │LocalStorage│ │  ← All data stored here
│ └─────────┘ │
│             │
│ ┌─────────┐ │
│ │  React  │ │  ← UI Components
│ │Components│ │
│ └─────────┘ │
└─────────────┘
```

All database operations happen client-side using these functions in `lib/local-storage.ts`:
- `searchTeammates()` - Find teammates
- `createKudos()` - Give kudos
- `getKudos()` - Fetch recent kudos
- `getLeaderboard()` - Get weekly rankings
- `getBadgesByTeammate()` - Fetch earned badges
- `getManagerStats()` - Dashboard analytics

## Migration to Supabase

When ready for production with Supabase:
1. Follow SETUP.md to configure Supabase
2. Set environment variables in `.env.local`
3. The app will automatically use Supabase instead of localStorage

No code changes needed - the app detects if Supabase is configured!

## Notes

- Manager PIN: `1234` (configurable in code)
- Daily kudos limit: 3 per teammate
- Points per kudos: 1
- Leaderboard resets: Monday at midnight
- Avatars use DiceBear API (requires internet)

## Enjoy!

The app is fully functional without any backend setup. Perfect for:
- Local development
- Demos and presentations
- Testing new features
- Hackathons
- Offline usage

---

**Ready to try it? Just run `npm run dev` and visit http://localhost:3000!**
