
function checkResume() {
    alert("Redirecting to Resume...");
    // window.location.href = 'resume.pdf'; // Uncomment to redirect
  }

  function viewCertificate(imageSrc) {
    // Open the certificate image in a new tab
    window.open(imageSrc, '_blank');
  }
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector("nav ul");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

