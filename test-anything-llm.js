const https = require('https');

// Test the new AnythingLLM instance with correct endpoint
const baseUrl = 'https://ahmad-gado.w5oak9.easypanel.host';
const endpoint = '/api/v1/auth';
const url = baseUrl + endpoint;
const apiKey = 'SVS633F-3ZVMPRV-QVV0YGN-ZCKB6GQ';

console.log('Testing AnythingLLM connection...');
console.log('Base URL:', baseUrl);
console.log('Endpoint:', endpoint);
console.log('Full URL:', url);
console.log('API Key:', apiKey);

const options = {
  headers: {
    'Authorization': `Bearer ${apiKey}`,
    'accept': 'application/json'
  }
};

https.get(url, options, (res) => {
  let data = '';
  
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers);
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response Data:', data);
    
    // Try to parse JSON
    try {
      const jsonData = JSON.parse(data);
      console.log('Parsed JSON:', jsonData);
    } catch (error) {
      console.log('Could not parse JSON - Response is likely HTML');
    }
  });
}).on('error', (err) => {
  console.log('Error:', err.message);
});