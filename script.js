function openModal(name, desc, price, img) {
    document.getElementById("popupModal").style.display = "block";
    document.getElementById("modalName").textContent = name;
    document.getElementById("modalDesc").textContent = desc;
    document.getElementById("modalPrice").textContent = price;
    document.getElementById("modalImg").src = img;
  }
  
  function closeModal() {
    document.getElementById("popupModal").style.display = "none";
  }
  
  // ✅ Age verification
  window.addEventListener("load", () => {
    const modal = document.getElementById("ageModal");
    const enterBtn = document.getElementById("enterBtn");
    const denyBtn = document.getElementById("denyBtn");
  
    modal.style.display = "flex";
  
    enterBtn.addEventListener("click", () => {
      modal.style.display = "none";
      localStorage.setItem("ageVerified", "true");
    });
  
    denyBtn.addEventListener("click", () => {
      alert("Access denied. You must be 18 or older to enter this site.");
      window.location.href = "https://www.google.com";
    });
  
    if (localStorage.getItem("ageVerified") === "true") {
      modal.style.display = "none";
    }
  });