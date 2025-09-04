# 🔗 Frontend-Backend Connection Setup

## 📋 Prerequisites

1. **Backend Server Running**: Make sure your Express.js backend is running on port 5000
2. **MongoDB Running**: Ensure MongoDB is running and accessible
3. **Environment Variables**: Set up proper environment configuration

## 🚀 Quick Start

### 1. Start Backend Server
```bash
cd backend
npm install
npm run dev
```

### 2. Start Frontend Development Server
```bash
cd frontend
npm install
npm run dev
```

### 3. Verify Connection
- Frontend will run on `http://localhost:5173` (Vite default)
- Backend API will be available on `http://localhost:5000`
- Frontend will proxy API calls to backend

## 🔧 Configuration

### Backend Configuration
The backend is configured to:
- Listen on port 5000
- Connect to MongoDB
- Handle CORS (if needed)
- Process API requests

### Frontend Configuration
The frontend is configured to:
- Proxy API calls to `http://localhost:5000`
- Handle API responses and errors
- Manage state with React hooks
- Display real-time data from database

## 📡 API Endpoints

### Available Endpoints:
- `POST /api/url/shorten` - Create shortened URL
- `GET /api/url` - Fetch all URLs
- `DELETE /api/url/:shortUrl` - Delete specific URL
- `GET /:shortUrl` - Redirect to original URL

### API Response Format:
```json
{
  "shortUrl": "http://localhost:5000/abc123xyz"
}
```

## 🗄️ Database Connection

### MongoDB Schema:
```javascript
{
  originalUrl: String (required),
  shortUrl: String (unique),
  createdAt: Date (default: now)
}
```

### Database Operations:
- **Create**: Generate short URL and save to database
- **Read**: Fetch all URLs for display
- **Delete**: Remove URLs from database
- **Redirect**: Find original URL by short URL

## 🐛 Troubleshooting

### Common Issues:

1. **Backend Not Running**
   - Error: "Failed to fetch URLs from database"
   - Solution: Start backend server with `npm run dev`

2. **MongoDB Connection Failed**
   - Error: "Error connecting to database"
   - Solution: Check MongoDB service and connection string

3. **CORS Issues**
   - Error: "Cross-origin request blocked"
   - Solution: Add CORS middleware to backend

4. **Port Already in Use**
   - Error: "Port 5000 is already in use"
   - Solution: Change port in backend or kill existing process

### Debug Steps:
1. Check browser console for errors
2. Verify backend server status
3. Test API endpoints with Postman/curl
4. Check MongoDB connection
5. Verify environment variables

## 🔒 Security Considerations

- Input validation on both frontend and backend
- URL sanitization before database storage
- Rate limiting for API endpoints
- Error handling without exposing sensitive information

## 📱 Testing the Connection

1. **Create Short URL**: Enter a long URL and click "Shorten"
2. **View Statistics**: Check if stats update in real-time
3. **List URLs**: Verify URLs are fetched from database
4. **Delete URL**: Test delete functionality
5. **Copy to Clipboard**: Test copy functionality

## 🚀 Production Deployment

### Environment Variables:
```bash
REACT_APP_API_URL=https://your-backend-domain.com
NODE_ENV=production
```

### Build Commands:
```bash
# Frontend
npm run build

# Backend
npm start
```

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://reactjs.org/)
- [Axios Documentation](https://axios-http.com/)

---

🎉 **Your frontend is now connected to your backend and database!**
