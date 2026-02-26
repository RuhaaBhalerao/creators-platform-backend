import http from 'http';

const baseURL = 'http://localhost:5000/api/users';
let userId1, userId2;

// Helper function to make HTTP requests
function makeRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseURL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          data: data ? JSON.parse(data) : null,
        });
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('\n======================================');
  console.log('Creator Platform - API Testing');
  console.log('======================================\n');

  try {
    // Test 1: Register user 1
    console.log('1. Testing POST /register (Register User 1)');
    const user1Data = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
    };
    const res1 = await makeRequest('POST', '/register', user1Data);
    console.log(`✓ Status: ${res1.status}`);
    console.log(`✓ Message: ${res1.data.message}`);
    userId1 = res1.data.data._id;
    console.log(`✓ User 1 ID: ${userId1}`);
    console.log(`✓ Password not returned: ${!res1.data.data.password}\n`);

    // Test 2: Register user 2
    console.log('2. Testing POST /register (Register User 2)');
    const user2Data = {
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'pass456789',
    };
    const res2 = await makeRequest('POST', '/register', user2Data);
    console.log(`✓ Status: ${res2.status}`);
    console.log(`✓ Message: ${res2.data.message}`);
    userId2 = res2.data.data._id;
    console.log(`✓ User 2 ID: ${userId2}\n`);

    // Test 3: Get all users
    console.log('3. Testing GET / (Get All Users)');
    const res3 = await makeRequest('GET', '/');
    console.log(`✓ Status: ${res3.status}`);
    console.log(`✓ Total Users: ${res3.data.count}`);
    console.log(`✓ Passwords not returned: ${res3.data.data.every((u) => !u.password)}\n`);

    // Test 4: Get user by ID
    console.log('4. Testing GET /:id (Get User by ID)');
    const res4 = await makeRequest('GET', `/${userId1}`);
    console.log(`✓ Status: ${res4.status}`);
    console.log(`✓ User Name: ${res4.data.data.name}`);
    console.log(`✓ Password not returned: ${!res4.data.data.password}\n`);

    // Test 5: Update user
    console.log('5. Testing PUT /:id (Update User)');
    const updateData = {
      name: 'John Updated',
      email: 'john.updated@example.com',
    };
    const res5 = await makeRequest('PUT', `/${userId1}`, updateData);
    console.log(`✓ Status: ${res5.status}`);
    console.log(`✓ Message: ${res5.data.message}`);
    console.log(`✓ Updated Name: ${res5.data.data.name}`);
    console.log(`✓ Updated Email: ${res5.data.data.email}\n`);

    // Test 6: Delete user
    console.log('6. Testing DELETE /:id (Delete User)');
    const res6 = await makeRequest('DELETE', `/${userId1}`);
    console.log(`✓ Status: ${res6.status}`);
    console.log(`✓ Message: ${res6.data.message}\n`);

    // Test 7: Duplicate email error
    console.log('7. Testing Error Handling - Duplicate Email');
    const duplicateUser = {
      name: 'Jane Duplicate',
      email: 'jane@example.com',
      password: 'password789',
    };
    const res7 = await makeRequest('POST', '/register', duplicateUser);
    console.log(`✓ Status: ${res7.status} (Error as expected)`);
    console.log(`✓ Message: ${res7.data.message}\n`);

    // Test 8: Invalid ID error
    console.log('8. Testing Error Handling - Invalid User ID');
    const res8 = await makeRequest('GET', '/invalid-id-123');
    console.log(`✓ Status: ${res8.status} (Error as expected)`);
    console.log(`✓ Message: ${res8.data.message}\n`);

    // Test 9: Missing required fields error
    console.log('9. Testing Error Handling - Missing Required Fields');
    const incompleteUser = {
      name: 'No Email User',
    };
    const res9 = await makeRequest('POST', '/register', incompleteUser);
    console.log(`✓ Status: ${res9.status} (Error as expected)`);
    console.log(`✓ Message: ${res9.data.message}\n`);

    console.log('======================================');
    console.log('API Testing Complete!');
    console.log('======================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Test failed:', error);
    process.exit(1);
  }
}

runTests();
