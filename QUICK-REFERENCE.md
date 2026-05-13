# DSG Kudos App - Quick Reference Card

## 🚀 Quick Start Commands

```bash
# First time setup
npm install
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run with Docker
docker-compose up -d
```

## 🔑 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_STORE_ID=STORE001
NEXT_PUBLIC_MANAGER_PIN=1234
```

## 🗺️ Application Routes

| Route | Purpose | Authentication |
|-------|---------|---------------|
| `/` | Home page with navigation | None |
| `/give` | Give kudos flow | Soft (name search) |
| `/wall` | Live wall display | None |
| `/profile?id=xxx` | Teammate profile | Soft (name search) |
| `/manager` | Manager dashboard | PIN (default: 1234) |

## 🎯 Kudos Categories

| Icon | Category | Description |
|------|----------|-------------|
| 🏆 | Above & Beyond | Went the extra mile |
| 🤝 | Team Player | Always has the team's back |
| 💡 | Problem Solver | Found a creative fix |
| ❤️ | DSG Values | Embodied our mission |
| 🚀 | Customer First | Exceptional customer experience |

## 🏅 Badge System

| Badge | Criteria | Icon |
|-------|----------|------|
| Rising Star | First kudos received | ⭐ |
| Team Player | 5+ Team Player kudos | 🤝 |
| Customer Champion | 5+ Customer First kudos | 🚀 |
| Problem Solver | 3+ Problem Solver kudos | 💡 |
| Values Leader | Kudos in all 5 categories | 🏅 |
| Recognition Champion | Gave 10+ kudos | 🎖️ |

## 📊 Database Tables

| Table | Purpose |
|-------|---------|
| `teammates` | Employee records with points |
| `kudos` | Recognition records |
| `badges` | Badge awards per teammate |
| `reward_claims` | Reward redemptions |
| `daily_kudos_limits` | Daily sending limits |

## 🔒 Business Rules

- **Daily Limit**: 3 kudos per teammate per day
- **Points**: 1 point per kudos received
- **Leaderboard**: Resets Monday at midnight
- **Message Length**: 140 characters max
- **Spotlights**: Max 1 active at a time (24hr expiry)
- **Anonymous**: Allowed (optional)

## 🛠️ Common Tasks

### Add New Teammate
```sql
INSERT INTO teammates (first_name, last_initial, employee_number, department, store_id, avatar_url)
VALUES ('John', 'D', 'EMP123', 'Footwear', 'STORE001', 'https://api.dicebear.com/7.x/avataaars/svg?seed=John');
```

### Reset Daily Limits
```sql
DELETE FROM daily_kudos_limits WHERE date < CURRENT_DATE;
```

### View Top Recipients
```sql
SELECT 
  t.first_name, 
  t.last_initial, 
  COUNT(k.id) as kudos_count
FROM teammates t
JOIN kudos k ON k.recipient_id = t.id
WHERE k.created_at >= date_trunc('week', CURRENT_DATE)
GROUP BY t.id, t.first_name, t.last_initial
ORDER BY kudos_count DESC
LIMIT 10;
```

## 🐛 Troubleshooting

### Issue: "Missing required fields"
**Fix**: Check `.env.local` has correct Supabase credentials, restart dev server

### Issue: No teammates found
**Fix**: Run `supabase-seed.sql` or add teammates manually via Supabase Table Editor

### Issue: Real-time not working
**Fix**: Enable replication for `kudos` table in Supabase → Database → Replication

### Issue: Badges not awarding
**Fix**: Verify triggers exist by running:
```sql
SELECT * FROM pg_trigger WHERE tgname LIKE '%kudos%';
```

### Issue: Build fails
**Fix**: Ensure environment variables are set:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co \
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder \
npm run build
```

## 📈 Monitoring Endpoints

| Endpoint | Purpose |
|----------|---------|
| `/api/health` | Health check (returns JSON) |
| `/api/kudos?storeId=STORE001` | List recent kudos |
| `/api/leaderboard?storeId=STORE001` | Weekly leaderboard |
| `/api/kudos/limit?giverId=xxx` | Check remaining kudos |

## 🚢 Deployment Checklist

- [ ] Set up Supabase project
- [ ] Run database schema SQL
- [ ] Configure environment variables
- [ ] Test locally with `npm run dev`
- [ ] Build with `npm run build`
- [ ] Test production build with `npm start`
- [ ] Build Docker image
- [ ] Test Docker container
- [ ] Deploy to AKS/hosting
- [ ] Configure domain and SSL
- [ ] Enable monitoring

## 📞 API Examples

### Give Kudos
```javascript
POST /api/kudos
{
  "giverId": "uuid-or-null",
  "recipientId": "uuid",
  "category": "TEAM_PLAYER",
  "message": "Great job!",
  "storeId": "STORE001"
}
```

### Get Kudos
```javascript
GET /api/kudos?storeId=STORE001&limit=10
```

### Check Limit
```javascript
GET /api/kudos/limit?giverId=uuid
```

### Get Leaderboard
```javascript
GET /api/leaderboard?storeId=STORE001
```

## 🎨 Customization

### Change Colors
Edit `app/globals.css` to modify Tailwind theme

### Change Categories
Edit `lib/types.ts` → `KUDOS_CATEGORIES`

### Change Badge Criteria
Edit `supabase-schema.sql` → `check_and_award_badges()` function

### Change Daily Limit
Edit `lib/types.ts` → `MAX_KUDOS_PER_DAY`

### Change Manager PIN
Set `NEXT_PUBLIC_MANAGER_PIN` environment variable

## 📦 Package Dependencies

```json
{
  "next": "16.2.6",
  "react": "19.2.4",
  "typescript": "^5",
  "tailwindcss": "^4",
  "@supabase/supabase-js": "latest",
  "canvas-confetti": "latest",
  "date-fns": "latest",
  "lucide-react": "latest"
}
```

## 🔐 Security Notes

- ⚠️ Default PIN is `1234` - change for production!
- ⚠️ Supabase anon key is safe for public use
- ⚠️ Enable RLS policies for production
- ⚠️ Replace PIN auth with Azure AD for production
- ⚠️ Add rate limiting for production APIs

## 📚 Documentation Files

- `README.md` - Full project documentation
- `SETUP.md` - Step-by-step setup guide
- `IMPLEMENTATION.md` - Technical implementation details
- `.opencode/kudos-app-PRD.md` - Product requirements
- `supabase-schema.sql` - Database schema
- `QUICK-REFERENCE.md` - This file

---

**Need Help?** Check the full documentation in README.md or SETUP.md
