const API_BASE = "";

function showMessage(id, text, type) {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = text;
    element.className = "message " + type;
}

async function apiRequest(url, method = "GET", body = null) {
    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };
    if (body) {
        options.body = JSON.stringify(body);
    }
    const response = await fetch(API_BASE + url, options);
    const text = await response.text();
    let data = null;
    if (text) {
        try {
            data = JSON.parse(text);
        } catch (e) {
            data = text;
        }
    }
    if (!response.ok) {
        const message = data && data.message ? data.message : "Request failed";
        throw new Error(message);
    }
    return data;
}

function getLoggedInUser() {
    const user = localStorage.getItem("crowdfundingUser");
    return user ? JSON.parse(user) : null;
}

function setLoggedInUser(user) {
    localStorage.setItem("crowdfundingUser", JSON.stringify(user));
}

function logoutUser() {
    localStorage.removeItem("crowdfundingUser");
    window.location.href = "/login";
}

function fillUserInfo() {
    const user = getLoggedInUser();
    const element = document.getElementById("loggedInUser");
    if (element && user) {
        element.textContent = "Logged in as: " + user.firstName + " " + user.lastName + " (User ID: " + user.id + ")";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    fillUserInfo();

    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const body = {
                firstName: document.getElementById("firstName").value,
                lastName: document.getElementById("lastName").value,
                email: document.getElementById("email").value,
                password: document.getElementById("password").value,
                role: document.getElementById("role").value
            };
            try {
                const user = await apiRequest("/api/users/register", "POST", body);
                setLoggedInUser(user);
                showMessage("registerMessage", "Registration successful. Your user ID is " + user.id, "success");
            } catch (err) {
                showMessage("registerMessage", err.message, "error");
            }
        });
    }

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const body = {
                email: document.getElementById("email").value,
                password: document.getElementById("password").value
            };
            try {
                const user = await apiRequest("/api/users/login", "POST", body);
                setLoggedInUser(user);
                showMessage("loginMessage", "Login successful. Welcome " + user.firstName + "!", "success");
            } catch (err) {
                showMessage("loginMessage", err.message, "error");
            }
        });
    }

    const campaignForm = document.getElementById("campaignForm");
    if (campaignForm) {
        campaignForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const user = getLoggedInUser();
            const userId = user ? user.id : Number(document.getElementById("userId").value);
            const body = {
                title: document.getElementById("title").value,
                description: document.getElementById("description").value,
                targetAmount: Number(document.getElementById("targetAmount").value),
                endDate: document.getElementById("endDate").value,
                userId: userId
            };
            try {
                const campaign = await apiRequest("/api/campaigns", "POST", body);
                showMessage("campaignMessage", "Campaign created successfully with ID " + campaign.id + ". Status is PENDING.", "success");
                loadCampaigns();
            } catch (err) {
                showMessage("campaignMessage", err.message, "error");
            }
        });
    }

    const donationForm = document.getElementById("donationForm");
    if (donationForm) {
        donationForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const user = getLoggedInUser();
            const donorId = user ? user.id : Number(document.getElementById("donorId").value);
            const body = {
                donorId: donorId,
                campaignId: Number(document.getElementById("campaignId").value),
                amount: Number(document.getElementById("amount").value)
            };
            try {
                const donation = await apiRequest("/api/donations", "POST", body);
                showMessage("donationMessage", "Donation successful. Donation ID: " + donation.id, "success");
            } catch (err) {
                showMessage("donationMessage", err.message, "error");
            }
        });
    }

    if (document.getElementById("campaignTableBody")) {
        loadCampaigns();
    }

    if (document.getElementById("adminCampaignTableBody")) {
        loadAdminCampaigns();
    }
});

async function loadCampaigns() {
    const body = document.getElementById("campaignTableBody");
    if (!body) return;
    body.innerHTML = "<tr><td colspan='7'>Loading campaigns...</td></tr>";
    try {
        const campaigns = await apiRequest("/api/campaigns");
        body.innerHTML = "";
        if (!campaigns || campaigns.length === 0) {
            body.innerHTML = "<tr><td colspan='7'>No campaigns found.</td></tr>";
            return;
        }
        campaigns.forEach(c => {
            const progress = c.targetAmount > 0 ? ((c.raisedAmount / c.targetAmount) * 100).toFixed(2) : "0.00";
            body.innerHTML += `
                <tr>
                    <td>${c.id}</td>
                    <td>${c.title}</td>
                    <td>${c.targetAmount}</td>
                    <td>${c.raisedAmount}</td>
                    <td>${progress}%</td>
                    <td>${c.endDate}</td>
                    <td><span class="badge ${c.status}">${c.status}</span></td>
                </tr>
            `;
        });
    } catch (err) {
        body.innerHTML = "<tr><td colspan='7'>" + err.message + "</td></tr>";
    }
}

async function loadAdminCampaigns() {
    const body = document.getElementById("adminCampaignTableBody");
    if (!body) return;
    body.innerHTML = "<tr><td colspan='8'>Loading dashboard...</td></tr>";
    try {
        const campaigns = await apiRequest("/api/campaigns");
        body.innerHTML = "";
        if (!campaigns || campaigns.length === 0) {
            body.innerHTML = "<tr><td colspan='8'>No campaigns found.</td></tr>";
            return;
        }
        campaigns.forEach(c => {
            const progress = c.targetAmount > 0 ? ((c.raisedAmount / c.targetAmount) * 100).toFixed(2) : "0.00";
            body.innerHTML += `
                <tr>
                    <td>${c.id}</td>
                    <td>${c.title}</td>
                    <td>${c.targetAmount}</td>
                    <td>${c.raisedAmount}</td>
                    <td>${progress}%</td>
                    <td>${c.endDate}</td>
                    <td><span class="badge ${c.status}">${c.status}</span></td>
                    <td>
                        <button class="btn btn-green" onclick="updateCampaignStatus(${c.id}, 'APPROVED')">Approve</button>
                        <button class="btn btn-red" onclick="updateCampaignStatus(${c.id}, 'REJECTED')">Reject</button>
                    </td>
                </tr>
            `;
        });
    } catch (err) {
        body.innerHTML = "<tr><td colspan='8'>" + err.message + "</td></tr>";
    }
}

async function updateCampaignStatus(id, status) {
    try {
        await apiRequest("/api/campaigns/" + id + "/status?status=" + status, "PATCH");
        loadAdminCampaigns();
    } catch (err) {
        alert(err.message);
    }
}
