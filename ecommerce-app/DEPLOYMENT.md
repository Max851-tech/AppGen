# Deployment Guide - E-Commerce Application

## 🚀 Deployment Options

### Backend Deployment Platforms

#### 1. **Heroku** (Recommended for beginners)
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
cd backend
heroku create your-app-name

# Set environment variables
heroku config:set REACT_APP_API_URL=https://your-app-name.herokuapp.com/api

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

#### 2. **Railway.app**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Set environment variables
railway variables set REACT_APP_API_URL=https://your-app.up.railway.app/api

# Deploy
railway up
```

#### 3. **Render**
1. Push code to GitHub
2. Connect repository to Render
3. Create new Web Service
4. Set environment variables
5. Deploy

#### 4. **AWS (EC2/Lambda)**
```bash
# Package as ZIP for Lambda
zip -r function.zip node_modules index.js database models routes controllers package.json

# Upload to Lambda
# Configure API Gateway
# Set environment variables
```

#### 5. **DigitalOcean App Platform**
1. Connect GitHub repository
2. Select backend directory
3. Set environment variables
4. Deploy

---

### Frontend Deployment Platforms

#### 1. **Vercel** (Recommended for React)
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd frontend
vercel

# Configure environment variables in Vercel dashboard
REACT_APP_API_URL=https://your-backend.herokuapp.com/api
```

#### 2. **Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd frontend
netlify deploy --prod --dir=build

# Or connect GitHub for auto-deploy
netlify init
```

#### 3. **GitHub Pages**
```bash
# Update package.json
"homepage": "https://yourusername.github.io/repo-name",

# Install gh-pages
npm install --save-dev gh-pages

# Add scripts to package.json
"predeploy": "npm run build",
"deploy": "gh-pages -d build",

# Deploy
npm run deploy
```

#### 4. **Firebase Hosting**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
npm run build
firebase deploy --only hosting
```

#### 5. **AWS S3 + CloudFront**
```bash
# Build React app
npm run build

# Sync to S3
aws s3 sync build/ s3://your-bucket-name

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

---

## Production Checklist

### Backend
- [ ] Environment variables configured
- [ ] Database backed up
- [ ] API keys secured
- [ ] CORS configured for production domain
- [ ] Error logging enabled
- [ ] Health check endpoint working
- [ ] Rate limiting configured
- [ ] Tests passing
- [ ] Security headers set
- [ ] HTTPS enabled

### Frontend
- [ ] Build optimized (`npm run build`)
- [ ] Environment variables set
- [ ] API URL pointing to production
- [ ] No console errors or warnings
- [ ] Lighthouse score > 90
- [ ] Mobile responsive verified
- [ ] All links working
- [ ] Robots.txt configured
- [ ] Sitemap.xml configured
- [ ] 404 page configured

---

## Environment Variables Production Setup

### Backend (.env)
```
NODE_ENV=production
PORT=5000
REACT_APP_API_URL=https://your-backend-domain.com/api
```

### Frontend (.env.production)
```
REACT_APP_API_URL=https://your-backend-domain.com/api
```

---

## Database Deployment

### SQLite to Production
```bash
# For small-scale: Use SQLite on server
# Backup regularly: cp ecommerce.db ecommerce.backup.db

# For large-scale: Migrate to PostgreSQL
```

### PostgreSQL Migration
```bash
# Install PostgreSQL
npm install pg

# Update db.js to use PostgreSQL
# Connection string: postgresql://user:pass@host:port/db

# Run migrations
npm run migrate

# Backup command
pg_dump -U user -h host -d database > backup.sql
```

---

## CI/CD Pipeline Example

### GitHub Actions Workflow
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm test
      - run: cd backend && npm test
      - run: cd frontend && npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to production
        run: |
          # Backend deployment
          cd backend
          npm install
          # Push to Heroku or Railway
          
          # Frontend deployment
          cd ../frontend
          npm install
          npm run build
          # Deploy to Vercel or Netlify
```

---

## Security Considerations

### Before Deployment

1. **Update Dependencies**
```bash
npm audit
npm audit fix
```

2. **Remove Sensitive Data**
- No API keys in code
- No passwords in git
- Use environment variables only

3. **Enable HTTPS**
- Get SSL certificate (free with Let's Encrypt)
- Redirect HTTP to HTTPS
- Set secure cookies

4. **Configure CORS**
```javascript
// Only allow your domain
cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
})
```

5. **Input Validation**
- Validate all user inputs
- Sanitize data
- Use prepared statements (already in place)

6. **Rate Limiting**
```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);
```

---

## Performance Optimization

### Frontend
```bash
# Analyze bundle size
npm install --save-dev webpack-bundle-analyzer

# Create optimized build
npm run build

# Result: /build directory ready for deployment
```

### Backend
```javascript
// Add caching headers
app.set('view cache', true);

// Compress responses
const compression = require('compression');
app.use(compression());

// Enable keep-alive
app.use((req, res, next) => {
  res.set('Connection', 'keep-alive');
  next();
});
```

---

## Monitoring & Logging

### Application Monitoring
```bash
npm install winston
```

### Error Tracking
- Sentry: https://sentry.io
- LogRocket: https://logrocket.com
- Rollbar: https://rollbar.com

### Performance Monitoring
- New Relic
- DataDog
- CloudWatch

---

## Backup & Recovery

### Database Backup
```bash
# SQLite backup
cp ecommerce.db ecommerce.backup.$(date +%Y%m%d).db

# Or use cloud backup service
# AWS S3, Google Cloud Storage, etc.
```

### Disaster Recovery Plan
1. Regular automated backups
2. Test restore procedures
3. Document recovery steps
4. Keep backups in multiple locations

---

## Scaling Considerations

### Phase 1: Current Setup
- Single backend server
- SQLite database
- Frontend on CDN
- Suitable for: 0-1,000 users

### Phase 2: Growth
- Load balancer
- Multiple backend instances
- PostgreSQL database
- Redis caching
- Suitable for: 1,000-10,000 users

### Phase 3: Enterprise
- Microservices architecture
- Database replication
- Message queues
- Advanced caching
- Suitable for: 10,000+ users

---

## Deployment Step-by-Step: Heroku Example

### Backend to Heroku
```bash
# 1. Create Heroku account (heroku.com)

# 2. Install Heroku CLI
npm install -g heroku

# 3. Login
heroku login

# 4. Create app
cd backend
heroku create your-ecommerce-api

# 5. Set environment variables
heroku config:set REACT_APP_API_URL=https://your-ecommerce-api.herokuapp.com/api

# 6. Create Procfile
echo "web: npm start" > Procfile

# 7. Deploy
git push heroku main

# 8. View logs
heroku logs --tail
```

### Frontend to Vercel
```bash
# 1. Create Vercel account (vercel.com)

# 2. Install Vercel CLI
npm install -g vercel

# 3. Deploy
cd frontend
vercel --prod

# 4. Configure environment
# In Vercel dashboard:
# Settings → Environment Variables
# Add: REACT_APP_API_URL=https://your-ecommerce-api.herokuapp.com/api

# 5. Connect GitHub for auto-deploy
# Push to main → Automatic deployment
```

---

## Testing Production Deployment

### Test Backend API
```bash
curl https://your-backend.herokuapp.com/api/health
curl https://your-backend.herokuapp.com/api/products
```

### Test Frontend
```bash
# Visit frontend URL
# Test catalog loading
# Test add to cart
# Test payment flow
```

### Monitor Performance
- Use Lighthouse
- Check Core Web Vitals
- Monitor API response times
- Check error rates

---

## Post-Deployment

### 1. Verify Everything Works
- [ ] Backend accessible
- [ ] Frontend loads
- [ ] Database queries working
- [ ] Payment simulation works

### 2. Set Up Monitoring
- [ ] Error tracking
- [ ] Performance monitoring
- [ ] User analytics

### 3. Configure Backups
- [ ] Database backups
- [ ] Code backups
- [ ] Asset backups

### 4. Document
- [ ] Create runbook
- [ ] Document emergency procedures
- [ ] Update DNS records if needed

---

## Troubleshooting Deployment

### Backend Won't Start
```bash
# Check logs
heroku logs --tail

# Common issues:
# - Missing environment variables
# - Wrong Node version
# - Missing dependencies

# Solutions:
heroku config  # View variables
heroku config:set KEY=value
npm install  # Install deps
```

### Frontend Not Loading
```bash
# Check console errors
# Verify API URL is correct
# Check CORS settings
```

### CORS Errors
```javascript
// Add to backend
const cors = require('cors');
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

### Database Connection Issues
```bash
# Verify database file exists
# Check permissions
# Monitor disk space
```

---

## Rollback Procedures

### If Something Goes Wrong

**Heroku Rollback**
```bash
heroku releases
heroku rollback v4
```

**Vercel Rollback**
- Go to Deployments
- Click on previous deployment
- Click "Redeploy"

**Manual Rollback**
- Keep previous version available
- Redeploy from git tag
- Restore database from backup

---

## Cost Estimation

### Monthly Costs (Approximate)
- Heroku Backend: $7-50/month
- Vercel Frontend: Free-$20/month
- Database: $0-50/month (depending on size)
- Domain: $10-15/year
- **Total: $17-120/month**

### Cost Optimization
- Use free tier services initially
- Scale as needed
- Monitor usage regularly
- Set up billing alerts

---

## Additional Resources

- [Heroku Deployment](https://devcenter.heroku.com/)
- [Vercel Deployment](https://vercel.com/docs)
- [Railway Deployment](https://docs.railway.app/)
- [AWS Deployment](https://aws.amazon.com/getting-started/)
- [Production Checklist](https://12factor.net/)

---

**Ready to go live!** 🎉

Choose your preferred platform and follow the steps above. Start with free tiers for testing, then upgrade as needed.
