const userList = document.getElementById("userList");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const errorMsg = document.getElementById("errorMsg");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let users = [];
let filteredUsers = [];
let currentPage = 1;
const itemsPerPage = 4;

// =====================
// FETCH DATA
// =====================

async function fetchUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        users = await response.json();
        filteredUsers = [...users];
        renderUsers();

    } catch (error) {
        errorMsg.textContent =
            "Unable to load users. Please try again later.";
        console.error(error);
    }
}

// =====================
// RENDER USERS
// =====================

function renderUsers() {
    userList.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const paginatedUsers = filteredUsers.slice(start, end);

    paginatedUsers.forEach(user => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        userList.appendChild(card);
    });

    updatePaginationInfo();
}

// =====================
// FILTERING
// =====================

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();

    filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(query)
    );

    currentPage = 1;
    renderUsers();
});

// =====================
// SORTING
// =====================

sortSelect.addEventListener("change", () => {
    const sortBy = sortSelect.value;

    if (sortBy) {
        filteredUsers.sort((a, b) =>
            a[sortBy].localeCompare(b[sortBy])
        );
    }

    renderUsers();
});

// =====================
// PAGINATION
// =====================

function updatePaginationInfo() {
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
}

prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderUsers();
    }
});

nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        renderUsers();
    }
});

// =====================
// INIT
// =====================

fetchUsers();
