async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const messageDiv = document.getElementById('message') || createMessageDiv();

  // Validation
  if (!email || !password) {
    messageDiv.textContent = '❌ Email and password are required';
    messageDiv.className = 'message error';
    return;
  }

  try {
    messageDiv.textContent = '⏳ Logging in...';
    messageDiv.className = 'message info';

    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    localStorage.setItem('token', data.token);
    messageDiv.textContent = '✅ Login successful! Redirecting...';
    messageDiv.className = 'message success';

    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);

  } catch (error) {
    console.error('Login error:', error);
    messageDiv.textContent = `❌ Error: ${error.message}`;
    messageDiv.className = 'message error';
  }
}

function createMessageDiv() {
  const div = document.createElement('div');
  div.id = 'message';
  document.querySelector('.container').appendChild(div);
  return div;
}