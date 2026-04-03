async function sendSOS() {
  const token = localStorage.getItem('token');

  if (!token) {
    alert('❌ Please login first before sending SOS');
    window.location.href = 'login.html';
    return;
  }

  try {
    if (!navigator.geolocation) {
      throw new Error('Geolocation is not supported by your browser');
    }

    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const location = `${pos.coords.latitude},${pos.coords.longitude}`;

        const response = await fetch('http://localhost:5000/api/emergency/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ location })
        });

        if (!response.ok) {
          throw new Error('Failed to send emergency alert');
        }

        alert('🚨 Emergency Alert Sent Successfully!\nLocation: ' + location);

      } catch (error) {
        console.error('Error sending SOS:', error);
        alert('❌ Error: ' + error.message);
      }
    }, (error) => {
      console.error('Geolocation error:', error);
      alert('❌ Could not get your location. Please enable location services.');
    });

  } catch (error) {
    console.error('SOS error:', error);
    alert('❌ Error: ' + error.message);
  }
}