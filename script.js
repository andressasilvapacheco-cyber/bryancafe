document.addEventListener("DOMContentLoaded", () => {
  const footerText = document.getElementById("footer-text");
  if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.textContent = `© ${currentYear} Bryan's Café`;
  }

  const form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-message").textContent = "Your message has been sent.";
      form.reset();
    });
  }

  loadMenu();
  loadBranches();
});

function loadMenu() {
  const menuContainer = document.getElementById("menu-container");
  if (!menuContainer) return;

  fetch("menu.xml")
    .then(response => response.text())
    .then(data => {
      const parser = new DOMParser();
      const xml = parser.parseFromString(data, "application/xml");
      const items = xml.getElementsByTagName("item");

      for (let item of items) {
        const name = item.getElementsByTagName("name")[0].textContent;
        const description = item.getElementsByTagName("description")[0].textContent;
        const price = item.getElementsByTagName("price")[0].textContent;
        const image = item.getElementsByTagName("image")[0].textContent;

        menuContainer.innerHTML += `
          <div class="card">
            <img src="${image}" alt="${name}">
            <h3>${name}</h3>
            <p>${description}</p>
            <p><strong>${price}</strong></p>
          </div>
        `;
      }
    })
    .catch(error => console.log("Error loading menu XML:", error));
}

function loadBranches() {
  const branchesContainer = document.getElementById("branches-container");
  if (!branchesContainer) return;

  fetch("branches.xml")
    .then(response => response.text())
    .then(data => {
      const parser = new DOMParser();
      const xml = parser.parseFromString(data, "application/xml");
      const branches = xml.getElementsByTagName("branch");

      for (let branch of branches) {
        const address = branch.getElementsByTagName("address")[0].textContent;
        const phone = branch.getElementsByTagName("phone")[0].textContent;
        const hours = branch.getElementsByTagName("hours")[0].textContent;
        const map = branch.getElementsByTagName("map")[0].textContent;

        branchesContainer.innerHTML += `
          <div class="card">
            <h3>Branch</h3>
            <p><strong>Address:</strong> ${address}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Opening Hours:</strong> ${hours}</p>
            <p><a href="${map}" target="_blank">View on Google Maps</a></p>
          </div>
        `;
      }
    })
    .catch(error => console.log("Error loading branches XML:", error));
}