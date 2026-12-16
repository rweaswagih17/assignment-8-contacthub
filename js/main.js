
var contacts = [];
var editId = null;

var rowData = document.getElementById("rowData");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");
var searchInput = document.getElementById("searchInput");

var contactModal = new bootstrap.Modal(document.getElementById("addContactModal"));

var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");

var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var contactForm = document.getElementById("contactForm");

var defaultContacts = [
    {
        id: 1,
        name: "Alyssa Larsen",
        phone: "01050079305",
        email: "hevufohejy@mailinator.com",
        address: "Possimus veniam co",
        group: "other",
        notes: "",
        favorite: false,
        emergency: false
    },
    {
        id: 2,
        name: "Uta Salas",
        phone: "01050079307",
        email: "damuluvuca@mailinator.com",
        address: "Architecto omnis qui",
        group: "family",
        notes: "",
        favorite: true,
        emergency: true
    }
];

if (localStorage.getItem("contacts") == null) {
    contacts = defaultContacts;
    saveToLocalStorage();
} else {
    contacts = JSON.parse(localStorage.getItem("contacts"));
}

function saveToLocalStorage() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function renderContacts(list) {

    rowData.innerHTML = "";

    if (list.length == 0) {
        rowData.innerHTML = '<div class="col-12"><p class="empty-state">No contacts found</p></div>';
    }

    for (var i = 0; i < list.length; i++) {

        var contact = list[i];

        var initials = contact.name.trim().split(" ").map(function(word) {
            return word.charAt(0);
        }).join("").substring(0, 2).toUpperCase();

        var favoriteClass = contact.favorite ? "active" : "";
        var favoriteIcon = contact.favorite ? "fas" : "far";

        var emergencyClass = contact.emergency ? "active" : "";
        var emergencyIcon = contact.emergency ? "fas" : "far";

        rowData.innerHTML += `
        <div class="col-md-6">
            <div class="contact-card">

                <div class="contact-header">
                    <div class="contact-avatar bg-primary ${contact.favorite ? "favorite" : ""} ${contact.emergency ? "emergency" : ""}">
                        ${initials}
                    </div>

                    <div class="contact-info">
                        <h4>${escapeHTML(contact.name)}</h4>
                    </div>
                </div>

                <div class="contact-details">

                    <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${escapeHTML(contact.phone)}</span>
                    </div>

                    <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${escapeHTML(contact.email || "No email")}</span>
                    </div>

                    <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${escapeHTML(contact.address || "No address")}</span>
                    </div>

                </div>

                <div class="contact-tags">
                    <span class="tag ${escapeHTML(contact.group || "other")}">
                        ${escapeHTML(contact.group || "Other")}
                    </span>

                    ${contact.emergency ? '<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span>' : ""}
                </div>

                <div class="contact-actions">

                    <a class="contact-action call" title="Call" href="tel:${escapeHTML(contact.phone)}">
                        <i class="fas fa-phone"></i>
                    </a>

                    <a class="contact-action email" title="Email" href="mailto:${escapeHTML(contact.email || "")}">
                        <i class="fas fa-envelope"></i>
                    </a>

                    <button class="contact-action favorite ${favoriteClass}" title="Favorite" onclick="toggleFavorite(${contact.id})">
                        <i class="${favoriteIcon} fa-star"></i>
                    </button>

                    <button class="contact-action emergency ${emergencyClass}" title="Emergency" onclick="toggleEmergency(${contact.id})">
                        <i class="${emergencyIcon} fa-heart"></i>
                    </button>

                    <button class="contact-action" title="Edit" onclick="editContact(${contact.id})">
                        <i class="fas fa-edit"></i>
                    </button>

                    <button class="contact-action delete" title="Delete" onclick="deleteContact(${contact.id})">
                        <i class="fas fa-trash"></i>
                    </button>

                </div>

            </div>
        </div>`;
    }

    updateDashboard();
    renderSideLists();
}

function renderSideLists() {

    favoritesList.innerHTML = "";
    emergencyList.innerHTML = "";

    var favoriteContacts = contacts.filter(function(contact) {
        return contact.favorite;
    });

    var emergencyContacts = contacts.filter(function(contact) {
        return contact.emergency;
    });

    if (favoriteContacts.length == 0) {
        favoritesList.innerHTML = '<p class="empty-state">No favorite contacts</p>';
    }

    if (emergencyContacts.length == 0) {
        emergencyList.innerHTML = '<p class="empty-state">No emergency contacts</p>';
    }

    for (var i = 0; i < favoriteContacts.length; i++) {

        var contact = favoriteContacts[i];

        var initials = contact.name.trim().split(" ").map(function(word) {
            return word.charAt(0);
        }).join("").substring(0, 2).toUpperCase();

        favoritesList.innerHTML += `
        <div class="sidebar-contact-card">

            <div class="sidebar-contact-avatar" style="background: #3b82f6">
                ${initials}
            </div>

            <div class="sidebar-contact-info">
                <h5>${escapeHTML(contact.name)}</h5>
                <p>${escapeHTML(contact.phone)}</p>
            </div>

            <a class="sidebar-call-btn favorites-call" href="tel:${escapeHTML(contact.phone)}">
                <i class="fas fa-phone"></i>
            </a>

        </div>`;
    }

    for (var i = 0; i < emergencyContacts.length; i++) {

        var contact = emergencyContacts[i];

        var initials = contact.name.trim().split(" ").map(function(word) {
            return word.charAt(0);
        }).join("").substring(0, 2).toUpperCase();

        emergencyList.innerHTML += `
        <div class="sidebar-contact-card">

            <div class="sidebar-contact-avatar" style="background: #ef4444">
                ${initials}
            </div>

            <div class="sidebar-contact-info">
                <h5>${escapeHTML(contact.name)}</h5>
                <p>${escapeHTML(contact.phone)}</p>
            </div>

            <a class="sidebar-call-btn emergency-call" href="tel:${escapeHTML(contact.phone)}">
                <i class="fas fa-phone"></i>
            </a>

        </div>`;
    }
}

function updateDashboard() {

    document.getElementById("totalContacts").innerText = contacts.length;

    document.getElementById("favoritesCount").innerText =
        contacts.filter(function(contact) {
            return contact.favorite;
        }).length;

    document.getElementById("emergencyCount").innerText =
        contacts.filter(function(contact) {
            return contact.emergency;
        }).length;

    document.getElementById("contactsCount").innerText = contacts.length;
}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];

    });
}

searchInput.addEventListener("input", function() {

    var searchValue = searchInput.value.toLowerCase().trim();

    var searchResults = contacts.filter(function(contact) {

        return contact.name.toLowerCase().includes(searchValue) ||
            contact.phone.toLowerCase().includes(searchValue) ||
            (contact.email && contact.email.toLowerCase().includes(searchValue));

    });

    renderContacts(searchResults);

});

document.getElementById("addContactBtn").addEventListener("click", function() {

    resetForm();

    document.getElementById("addContactModalLabel").innerText = "Add New Contact";

    saveContactBtn.classList.remove("d-none");
    updateContactBtn.classList.add("d-none");

});

function validateContact() {

    var nameValue = fullName.value.trim();
    var phoneValue = phoneNumber.value.trim();
    var emailValue = emailAddress.value.trim();

    if (nameValue.length < 3) {

        alert("Please enter a name with at least 3 characters.");

        fullName.focus();

        return false;
    }

    var phonePattern = /^(\+?[0-9]{8,15})$/;

    if (!phonePattern.test(phoneValue.replace(/[\s()-]/g, ""))) {

        alert("Please enter a valid phone number.");

        phoneNumber.focus();

        return false;
    }

    if (emailValue != "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {

        alert("Please enter a valid email address.");

        emailAddress.focus();

        return false;
    }

    return true;
}

function getFormData() {

    return {
        name: fullName.value.trim(),
        phone: phoneNumber.value.trim(),
        email: emailAddress.value.trim(),
        address: address.value.trim(),
        group: group.value || "other",
        notes: notes.value.trim(),
        favorite: isFavorite.checked,
        emergency: isEmergency.checked
    };

}

saveContactBtn.addEventListener("click", function() {

    if (validateContact() == false) {
        return;
    }

    var newContact = getFormData();

    newContact.id = Date.now();

    contacts.push(newContact);

    saveToLocalStorage();

    renderContacts(contacts);

    contactModal.hide();

    resetForm();

});

function editContact(id) {

    var contact = contacts.find(function(item) {
        return item.id == id;
    });

    if (contact == undefined) {
        return;
    }

    editId = id;

    fullName.value = contact.name;
    phoneNumber.value = contact.phone;
    emailAddress.value = contact.email;
    address.value = contact.address;
    group.value = contact.group;
    notes.value = contact.notes;

    isFavorite.checked = contact.favorite;
    isEmergency.checked = contact.emergency;

    document.getElementById("addContactModalLabel").innerText = "Update Contact";

    saveContactBtn.classList.add("d-none");
    updateContactBtn.classList.remove("d-none");

    contactModal.show();

}

updateContactBtn.addEventListener("click", function() {

    if (validateContact() == false) {
        return;
    }

    var updatedContact = getFormData();

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].id == editId) {

            updatedContact.id = editId;

            contacts[i] = updatedContact;

            break;
        }
    }

    saveToLocalStorage();

    renderContacts(contacts);

    contactModal.hide();

    resetForm();

});

function deleteContact(id) {

    if (confirm("Are you sure you want to delete this contact?")) {

        contacts = contacts.filter(function(contact) {
            return contact.id != id;
        });

        saveToLocalStorage();

        renderContacts(contacts);

    }

}

function toggleFavorite(id) {

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].id == id) {

            contacts[i].favorite = !contacts[i].favorite;

            break;
        }
    }

    saveToLocalStorage();

    applyCurrentSearch();

}

function toggleEmergency(id) {

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].id == id) {

            contacts[i].emergency = !contacts[i].emergency;

            break;
        }
    }

    saveToLocalStorage();

    applyCurrentSearch();

}

function applyCurrentSearch() {

    var searchValue = searchInput.value.toLowerCase().trim();

    var searchResults = contacts.filter(function(contact) {

        return contact.name.toLowerCase().includes(searchValue) ||
            contact.phone.toLowerCase().includes(searchValue) ||
            (contact.email && contact.email.toLowerCase().includes(searchValue));

    });

    renderContacts(searchResults);

}

function resetForm() {

    contactForm.reset();

    editId = null;

}

document.getElementById("addContactModal").addEventListener("hidden.bs.modal", function() {

    resetForm();

    saveContactBtn.classList.remove("d-none");

    updateContactBtn.classList.add("d-none");

});

renderContacts(contacts);
