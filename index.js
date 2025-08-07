
  // Simulate user login data from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const userNameEl = document.getElementById("user-name");
  const authButtons = document.getElementById("auth-buttons");
  const profileButtons = document.getElementById("profile-buttons");

  if (user && user.name) {
    userNameEl.textContent = `Welcome, ${user.name}`;
    authButtons.classList.add("hidden");
    profileButtons.classList.remove("hidden");
  }

  function logout() {
    localStorage.removeItem("user");
    location.reload();
  }

  window.onload = () => {
    const navPic = localStorage.getItem('profilePic');
    if (navPic) {
      document.getElementById('navProfile').src = navPic;
    }
  };

  window.onload = function () {
    // Check if user has already signed up (localStorage me "email" ya "password" ho to)
    const email = localStorage.getItem('email');
    const password = localStorage.getItem('password');

    if (!email || !password) {
      // Agar email/password nahi milay, to "Create Account" popup show karo
      document.getElementById('createAccountPopup').style.display = 'block';
    }
  };

