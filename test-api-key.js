const https = require('https');

// Test the new AnythingLLM instance with the exact endpoint from documentation
const url = 'https://ahmad-gado.w5oak9.easypanel.host/api/v1/auth';
const apiKey = 'SVS633F-3ZVMPRV-QVV0YGN-ZCKB6GQ'; // Your provided API key

console.log('Testing AnythingLLM API key...');
console.log('URL:', url);
console.log('API Key:', apiKey);

const options = {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${apiKey}`,
    'accept': 'application/json'
  }
};

const req = https.request(url, options, (res) => {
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
      console.log('Could not parse JSON');
      console.log('Error:', error.message);
    }
  });
});

req.on('error', (err) => {
  console.log('Request Error:', err.message);
});

req.end();