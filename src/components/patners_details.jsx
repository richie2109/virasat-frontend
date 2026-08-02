function openModal(profile) {
    var modal = document.getElementById("profileModal");
    var modalDetails = document.getElementById("modal-details");
  
    var profiles = {
      ranjay: {
        title: "Ranjay Kumar",
        role: "President",
        details: "Detailed information about Ranjay Kumar."
      },
      janice: {
        title: "Janice C. Paker",
        role: "Chairperson Board of Directors",
        details: "Detailed information about Janice C. Paker."
      },
      thomas: {
        title: "Thomas Planera",
        role: "Legal Counselor and Partner",
        details: "Detailed information about Thomas Planera."
      },
      idea: {
        title: "Idea Gensys",
        role: "Technical Support Partner",
        details: "Detailed information about Idea Gensys."
      }
    };
  
    if (profiles[profile]) {
      modalDetails.innerHTML = `
        <h2>${profiles[profile].title}</h2>
        <p><strong>Role:</strong> ${profiles[profile].role}</p>
        <p>${profiles[profile].details}</p>
      `;
    }
  
    modal.style.display = "block";
  }
  
  function closeModal() {
    var modal = document.getElementById("profileModal");
    modal.style.display = "none";
  }
  
  window.onclick = function(event) {
    var modal = document.getElementById("profileModal");
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }