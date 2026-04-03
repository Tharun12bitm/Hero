async function register() {
  const fullName = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const messageDiv = document.getElementById('message');

  // Validation
  if (!fullName || !email || !password || !confirmPassword) {
    messageDiv.textContent = '❌ All fields are required';
    messageDiv.className = 'message error';
    return;
  }

  if (password !== confirmPassword) {
    messageDiv.textContent = '❌ Passwords do not match';
    messageDiv.className = 'message error';
    return;
  }

  if (password.length < 6) {
    messageDiv.textContent = '❌ Password must be at least 6 characters';
    messageDiv.className = 'message error';
    return;
  }

  try {
    messageDiv.textContent = '⏳ Registering...';
    messageDiv.className = 'message info';

    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: fullName,
        email: email,
        password: password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }

    messageDiv.textContent = '✅ Registration successful! Redirecting to login...';
    messageDiv.className = 'message success';

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);

  } catch (error) {
    console.error('Registration error:', error);
    messageDiv.textContent = `❌ Error: ${error.message}`;
    messageDiv.className = 'message error';
  }
}

// Handle form submission
document.getElementById('registerForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  register();
});
