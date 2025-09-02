# Railway Deployment Instructions

This anonymous chat application is now ready for deployment on Railway.app.

## Quick Deploy

1. **Connect to Railway**:
   - Go to [railway.app](https://railway.app)
   - Sign up or log in with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select this repository

2. **Railway will automatically**:
   - Detect this as a Node.js project
   - Run `npm install` to install dependencies  
   - Run `npm run build` to build the production version
   - Run `npm start` to start the server

## Configuration

The app is pre-configured with:
- ✅ **Port binding**: Uses `process.env.PORT` (Railway provides this)
- ✅ **Host binding**: Binds to `0.0.0.0` (required for Railway)  
- ✅ **Build process**: Builds frontend and backend for production
- ✅ **Static files**: Serves built frontend files correctly
- ✅ **WebSockets**: Works out-of-the-box on Railway
- ✅ **Node.js version**: Specified as v20 in `.nvmrc`

## Environment Variables

No additional environment variables are required for basic functionality. The app uses in-memory storage by default.

## After Deployment

Once deployed, your chat app will be available at your Railway app URL (e.g., `https://your-app-name.up.railway.app`). The chat room supports:

- Real-time messaging with WebSockets
- Anonymous users with auto-generated usernames
- User count and typing indicators
- Mobile-responsive design

## Optional: Custom Domain

In Railway dashboard, you can add a custom domain under the "Settings" tab if desired.