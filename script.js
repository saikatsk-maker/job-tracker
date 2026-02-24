const totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");
const tabCount = document.getElementById("tabCount");
const emptyMessage = document.getElementById("emptyMessage");
const tabButtons = document.querySelectorAll(".tabBtn");

let currentTab = "all";

function updateDashboard() {

  const allJobs = document.querySelectorAll(".jobCard");
  const interviewJobs = document.querySelectorAll('[data-status="interview"]');
  const rejectedJobs = document.querySelectorAll('[data-status="rejected"]');

  totalCount.innerText = allJobs.length;
  interviewCount.innerText = interviewJobs.length;
  rejectedCount.innerText = rejectedJobs.length;
}

function filterTab(tab) {

  const jobCards = document.querySelectorAll(".jobCard");
  let visibleCount = 0;

  jobCards.forEach(card => {

    if (tab === "all") {
      if (card.dataset.status === "all") {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    }

    else if (card.dataset.status === tab) {
      card.style.display = "block";
      visibleCount++;
    }

    else {
      card.style.display = "none";
    }

  });

  tabCount.innerText = visibleCount;

  emptyMessage.classList.toggle("hidden", visibleCount !== 0);

  currentTab = tab;
}


tabButtons.forEach(button => {

  button.addEventListener("click", function () {

    tabButtons.forEach(btn => {
      btn.classList.remove("bg-blue-600", "text-white");
      btn.classList.add("bg-gray-300");
    });

    this.classList.add("bg-blue-600", "text-white");
    this.classList.remove("bg-gray-300");

    filterTab(this.dataset.tab);

  });

});


// delegation

document.addEventListener("click", function (event) {

  const card = event.target.closest(".jobCard");
  if (!card) return;

  const badge = card.querySelector(".statusBadge");

  // interview
  if (event.target.classList.contains("interviewBtn")) {

    if (card.dataset.status === "interview") {
      card.dataset.status = "all";
      badge.innerText = "Not Applied";
      badge.className = "statusBadge inline-block px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-600 mt-2";
    } 
    else {
      card.dataset.status = "interview";
      badge.innerText = "Interview";
      badge.className = "statusBadge inline-block px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600 mt-2";
    }

  }

  // rejected
  if (event.target.classList.contains("rejectBtn")) {

    if (card.dataset.status === "rejected") {
      card.dataset.status = "all";
      badge.innerText = "Not Applied";
      badge.className = "statusBadge inline-block px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-600 mt-2";
    } 
    else {
      card.dataset.status = "rejected";
      badge.innerText = "Rejected";
      badge.className = "statusBadge inline-block px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600 mt-2";
    }

  }

  // delete
  if (event.target.closest(".deleteBtn")) {
    card.remove();
  }

  updateDashboard();
  filterTab(currentTab);

});

updateDashboard();
filterTab("all");