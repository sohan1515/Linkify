// Simple test script to verify backend API endpoints
import axios from 'axios';

const BASE_URL = 'http://localhost:5000';

async function testAPI() {
  console.log('🧪 Testing Linkify Backend API...\n');

  try {
    // Test 1: GET all URLs
    console.log('1️⃣ Testing GET /api/url...');
    try {
      const response = await axios.get(`${BASE_URL}/api/url`);
      console.log('✅ GET /api/url successful');
      console.log('   Response status:', response.status);
      console.log('   Response data type:', typeof response.data);
      console.log('   Is array?', Array.isArray(response.data));
      console.log('   Data length:', Array.isArray(response.data) ? response.data.length : 'N/A');
      console.log('   Sample data:', response.data);
    } catch (error) {
      console.log('❌ GET /api/url failed:', error.message);
      if (error.response) {
        console.log('   Status:', error.response.status);
        console.log('   Data:', error.response.data);
      }
    }

    // Test 2: POST create short URL
    console.log('\n2️⃣ Testing POST /api/url/shorten...');
    try {
      const testUrl = 'https://www.example.com/very-long-url-that-needs-shortening';
      const response = await axios.post(`${BASE_URL}/api/url/shorten`, {
        originalUrl: testUrl
      });
      console.log('✅ POST /api/url/shorten successful');
      console.log('   Response status:', response.status);
      console.log('   Shortened URL:', response.data.shortUrl);
    } catch (error) {
      console.log('❌ POST /api/url/shorten failed:', error.message);
      if (error.response) {
        console.log('   Status:', error.response.status);
        console.log('   Data:', error.response.data);
      }
    }

    // Test 3: GET all URLs again to see if new URL was added
    console.log('\n3️⃣ Testing GET /api/url again...');
    try {
      const response = await axios.get(`${BASE_URL}/api/url`);
      console.log('✅ GET /api/url successful');
      console.log('   Total URLs now:', Array.isArray(response.data) ? response.data.length : 'N/A');
    } catch (error) {
      console.log('❌ GET /api/url failed:', error.message);
    }

  } catch (error) {
    console.log('❌ Test failed with error:', error.message);
  }

  console.log('\n🏁 API testing complete!');
}

// Run the test
testAPI();
