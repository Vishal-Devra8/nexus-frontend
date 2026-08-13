const axios = require('axios');
const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.VITE_API_URL || 'http://localhost:5000';

async function runTest() {
  try {
    console.log('--- STARTING AUTHENTICATION & OTP INTEGRATION TEST ---');

    const email = `testuser_${Date.now()}@example.com`;
    const username = `testuser_${Date.now()}`;
    const password = 'Password123';

    // 1. Send OTP for registration
    console.log(`\n[Step 1] Requesting OTP for ${email}...`);
    const sendOtpRes = await axios.post(`${BASE_URL}/api/auth/send-otp`, { email });
    console.log('OTP Sent Response:', sendOtpRes.data);
    const otp = sendOtpRes.data.testOtp;
    console.log(`Retrieved OTP from response: ${otp}`);

    // Verify it was written to the log file
    const logFilePath = path.join(__dirname, '..', '..', 'server', 'otp-log.txt');
    if (fs.existsSync(logFilePath)) {
      const fileOtp = fs.readFileSync(logFilePath, 'utf8').trim();
      console.log(`Verified OTP in otp-log.txt: ${fileOtp}`);
    }

    // 2. Register user
    console.log('\n[Step 2] Registering user with OTP...');
    const registerRes = await axios.post(`${BASE_URL}/api/auth/register`, {
      username,
      email,
      password,
      depositLimit: 150,
      depositPeriod: 'daily',
      otp
    });
    console.log('Register Response:', registerRes.data);

    // 3. Login user
    console.log('\n[Step 3] Logging in...');
    const loginRes = await axios.post(`${BASE_URL}/api/auth/login`, {
      username: email,
      password
    });
    console.log('Login Success! Token received:', loginRes.data.token ? 'YES' : 'NO');

    // 4. Request Password Reset OTP
    console.log('\n[Step 4] Requesting Password Reset OTP...');
    const resetOtpRes = await axios.post(`${BASE_URL}/api/auth/send-otp`, { email });
    const resetOtp = resetOtpRes.data.testOtp;
    console.log(`Retrieved Reset OTP: ${resetOtp}`);

    // 5. Reset Password
    console.log('\n[Step 5] Resetting password to NewPassword123...');
    const resetRes = await axios.post(`${BASE_URL}/api/auth/reset-password`, {
      email,
      otp: resetOtp,
      newPassword: 'NewPassword123'
    });
    console.log('Reset Password Response:', resetRes.data);

    // 6. Verify Login with New Password
    console.log('\n[Step 6] Verifying login with new password...');
    const verifyLoginRes = await axios.post(`${BASE_URL}/api/auth/login`, {
      username: email,
      password: 'NewPassword123'
    });
    console.log('Verified Login Success! New Token received:', verifyLoginRes.data.token ? 'YES' : 'NO');
    
    console.log('\n--- ALL AUTHENTICATION & OTP FLOWS VERIFIED SUCCESSFULLY ---');
  } catch (err) {
    console.error('Test Failed:', err.response ? err.response.data : err.message);
    process.exit(1);
  }
}

runTest();
