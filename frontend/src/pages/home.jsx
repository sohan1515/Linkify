import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [stats, setStats] = useState({ total: 0, today: 0 });
  const [fetching, setFetching] = useState(true); // New state for fetching

  // Fetch URLs from backend on component mount
  useEffect(() => {
    fetchUrls();
  }, []);

  // Fetch all URLs from backend
  const fetchUrls = async () => {
    setFetching(true); // Set fetching to true when starting fetch
    try {
      const response = await axios.get('/api/url');
      
      // Debug: Log the response to understand the structure
      console.log('API Response:', response);
      console.log('Response data:', response.data);
      console.log('Response data type:', typeof response.data);
      console.log('Is array?', Array.isArray(response.data));
      
      // Handle different response structures
      let urlsData = [];
      
      if (Array.isArray(response.data)) {
        urlsData = response.data;
      } else if (response.data && typeof response.data === 'object') {
        // If response.data is an object, check if it has a data property
        urlsData = Array.isArray(response.data.data) ? response.data.data : [];
      } else if (response.data === null || response.data === undefined) {
        urlsData = [];
      }
      
      console.log('Processed URLs data:', urlsData);
      
      setUrls(urlsData);
      updateStats(urlsData);
    } catch (error) {
      console.error('Error fetching URLs:', error);
      
      // Check if it's a network error or server error
      if (error.code === 'ERR_NETWORK') {
        showMessage('Cannot connect to server. Please check if backend is running.', 'error');
      } else if (error.response?.status === 404) {
        showMessage('API endpoint not found. Please check backend configuration.', 'error');
      } else {
        showMessage('Failed to fetch URLs from database', 'error');
      }
      
      // Set empty array on error to prevent further errors
      setUrls([]);
      updateStats([]);
    } finally {
      setFetching(false); // Set fetching to false after fetch attempt
    }
  };

  // Update statistics based on URLs data
  const updateStats = (urlsData) => {
    // Ensure urlsData is an array
    if (!Array.isArray(urlsData)) {
      setStats({ total: 0, today: 0 });
      return;
    }
    
    const today = new Date().toDateString();
    const todayUrls = urlsData.filter(url => 
      url && url.createdAt && new Date(url.createdAt).toDateString() === today
    );
    setStats({ 
      total: urlsData.length, 
      today: todayUrls.length 
    });
  };

  // Handle form submission to shorten URL
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      showMessage('Please enter a valid URL', 'error');
      return;
    }

    setLoading(true);
    try {
      // Send request to backend API
      const response = await axios.post('/api/url/shorten', { 
        originalUrl: url 
      });
      
      setShortUrl(response.data.shortUrl);
      showMessage('URL shortened successfully!', 'success');
      setUrl('');
      
      // Refresh URLs list from database
      await fetchUrls();
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error shortening URL';
      showMessage(errorMessage, 'error');
      console.error('Error details:', error);
    } finally {
      setLoading(false);
    }
  };

  // Display success/error messages
  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 5000);
  };

  // Copy URL to clipboard
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showMessage('Copied to clipboard!', 'success');
    } catch (error) {
      showMessage('Failed to copy to clipboard', 'error');
    }
  };

  // Get full shortened URL
  const getFullShortUrl = (shortUrl) => {
    return `${window.location.origin}/${shortUrl}`;
  };

  // Format date for display
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Delete URL from database
  const deleteUrl = async (shortUrl) => {
    try {
      // Call backend API to delete URL
      await axios.delete(`/api/url/${shortUrl}`);
      
      // Remove from local state
      setUrls(prev => prev.filter(url => url.shortUrl !== shortUrl));
      
      // Update stats
      const updatedUrls = urls.filter(url => url.shortUrl !== shortUrl);
      updateStats(updatedUrls);
      
      showMessage('URL deleted successfully!', 'success');
    } catch (error) {
      showMessage('Failed to delete URL', 'error');
      console.error('Error deleting URL:', error);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Main Form Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Shorten Your URLs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transform long, unwieldy URLs into clean, shareable links with just one click
          </p>
        </div>

        {message && (
          <div className={`p-4 rounded-lg mb-6 ${
            messageType === 'success' 
              ? 'bg-green-100 border border-green-300 text-green-800' 
              : 'bg-red-100 border border-red-300 text-red-800'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <input
                type="url"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
                placeholder="Enter your long URL here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Shortening...</span>
                </div>
              ) : (
                'Shorten'
              )}
            </button>
          </div>
        </form>

        {shortUrl && (
          <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">Your Shortened URL</h3>
            <div className="bg-white rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <div className="text-indigo-600 font-semibold text-lg break-all">
                  {shortUrl}
                </div>
              </div>
              <button
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 flex items-center space-x-2"
                onClick={() => copyToClipboard(shortUrl)}
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total URLs</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg">
              <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Today</p>
              <p className="text-2xl font-bold text-gray-900">{stats.today}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-lg">
              <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">99.9%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent URLs */}
      {fetching ? (
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Loading URLs...</h3>
          <p className="text-gray-500">Please wait while we fetch your data</p>
        </div>
      ) : Array.isArray(urls) && urls.length > 0 ? (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent URLs</h2>
          <div className="space-y-4">
            {urls.map((urlItem) => (
              <div key={urlItem._id || urlItem.shortUrl} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-600 text-sm break-all mb-2">
                      {urlItem.originalUrl}
                    </div>
                    <div className="text-indigo-600 font-semibold text-base">
                      {getFullShortUrl(urlItem.shortUrl)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Created: {formatDate(urlItem.createdAt)}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 flex items-center space-x-2"
                      onClick={() => copyToClipboard(getFullShortUrl(urlItem.shortUrl))}
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      <span>Copy</span>
                    </button>
                    <button
                      className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 flex items-center space-x-2"
                      onClick={() => deleteUrl(urlItem.shortUrl)}
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
          <div className="text-6xl mb-4">🔗</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No URLs yet</h3>
          <p className="text-gray-500">Create your first shortened URL above!</p>
        </div>
      )}
    </main>
  );
}

export default Home;
