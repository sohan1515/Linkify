# 🐛 Troubleshooting Guide

## Common Errors and Solutions

### 1. "urlsData.filter is not a function" Error

**Problem**: The API response is not returning an array as expected.

**Causes**:
- Backend server not running
- Database connection issues
- API endpoint returning wrong data structure
- CORS issues

**Solutions**:
1. **Check if backend is running**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Verify MongoDB connection**:
   - Check if MongoDB service is running
   - Verify connection string in backend

3. **Test API endpoint manually**:
   ```bash
   curl http://localhost:5000/api/url
   ```

4. **Check browser console** for detailed error messages

### 2. "urls.map is not a function" Error

**Problem**: The `urls` state variable is not an array.

**Causes**:
- Initial state not properly set
- API response not handled correctly
- State corruption

**Solutions**:
1. **Check component state**:
   - Verify `urls` is initialized as `[]`
   - Add console.log to debug state values

2. **Add safety checks**:
   ```jsx
   {Array.isArray(urls) && urls.map(...)}
   ```

3. **Reset state on errors**:
   ```jsx
   setUrls([]);
   updateStats([]);
   ```

### 3. Network Connection Errors

**Problem**: Cannot connect to backend server.

**Solutions**:
1. **Verify backend port**:
   - Backend should run on port 5000
   - Check if port is already in use

2. **Check firewall settings**:
   - Ensure port 5000 is not blocked

3. **Test backend directly**:
   ```bash
   curl http://localhost:5000/api/url
   ```

### 4. CORS Issues

**Problem**: Cross-origin requests blocked.

**Solutions**:
1. **Add CORS middleware to backend**:
   ```javascript
   import cors from 'cors';
   app.use(cors());
   ```

2. **Check proxy configuration** in frontend

### 5. Database Connection Issues

**Problem**: MongoDB connection failed.

**Solutions**:
1. **Check MongoDB service**:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

2. **Verify connection string** in backend

3. **Check MongoDB logs** for errors

## Debug Steps

### Step 1: Check Backend Status
```bash
cd backend
npm run dev
```
Look for:
- Server started message
- Database connection success
- No error messages

### Step 2: Test API Endpoints
Use the test script:
```bash
cd backend
node test-api.js
```

### Step 3: Check Browser Console
Look for:
- Network errors
- JavaScript errors
- API response data

### Step 4: Verify Environment
- Backend running on port 5000
- MongoDB service active
- Frontend proxy configured correctly

## Quick Fixes

### Immediate Solutions:
1. **Restart backend server**
2. **Clear browser cache**
3. **Check network tab** for failed requests
4. **Verify API endpoints** are correct

### Code Fixes:
1. **Add error boundaries** in React
2. **Implement proper loading states**
3. **Add data validation** before operations
4. **Use try-catch blocks** for all API calls

## Prevention

1. **Always validate API responses**
2. **Implement proper error handling**
3. **Add loading states** for better UX
4. **Test API endpoints** before frontend integration
5. **Use TypeScript** for better type safety

## Getting Help

If issues persist:
1. Check the console logs
2. Verify backend server status
3. Test API endpoints manually
4. Check database connection
5. Review error messages carefully

---

🔧 **Remember**: Most issues are related to backend connectivity or data structure mismatches. Start by verifying the backend is running and accessible.
