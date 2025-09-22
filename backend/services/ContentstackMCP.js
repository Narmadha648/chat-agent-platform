// backend/services/ContentstackMCP.js
class ContentstackMCPClient {
  constructor(apiKey, deliveryToken, environment = 'development') {
    this.baseURL = 'https://api.contentstack.io/v3';
    this.apiKey = apiKey;
    this.deliveryToken = deliveryToken;
    this.environment = environment;
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  async fetchContent(contentType, filters = {}, includeReferences = false) {
    // Implementation from the backend code
    // ... (copy from the complete backend code)
  }
}

module.exports = ContentstackMCPClient;