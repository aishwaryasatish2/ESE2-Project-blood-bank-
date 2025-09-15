function showSection(id) {
    home.classList.remove("active");
    whyDonate.classList.remove("active");
    eligibility.classList.remove("active");
    donorForm.classList.remove("active");
    donorList.classList.remove("active");
    requestForm.classList.remove("active");
    document.getElementById(id).classList.add("active");
}

let donors = localStorage.getItem("donors") ? localStorage.getItem("donors").split("|") : [];

addDonorForm.onsubmit = function() {
    let donor = [
        Date.now(),
        name.value,
        age.value,
        blood_group.value,
        contact.value
    ].join(",");

    donors.push(donor);
    localStorage.setItem("donors", donors.join("|"));

    alert("Donor Added!");
    addDonorForm.reset();
    loadDonors();

    return false;
};

function loadDonors(list = donors) {
    donorTable.textContent = "";

    for (let i = 0; i < list.length; i++) {
        let parts = list[i].split(",");

        let row = document.createElement("tr");

        let tdName = document.createElement("td");
        tdName.textContent = parts[1];

        let tdAge = document.createElement("td");
        tdAge.textContent = parts[2];

        let tdBlood = document.createElement("td");
        tdBlood.textContent = parts[3];

        let tdContact = document.createElement("td");
        tdContact.textContent = parts[4];

        let tdActions = document.createElement("td");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = function() { editDonor(parts[0]); };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function() { deleteDonor(parts[0]); };

        tdActions.appendChild(editBtn);
        tdActions.appendChild(deleteBtn);

        row.appendChild(tdName);
        row.appendChild(tdAge);
        row.appendChild(tdBlood);
        row.appendChild(tdContact);
        row.appendChild(tdActions);

        donorTable.appendChild(row);
    }
}

loadDonors();

function deleteDonor(id) {
    let newDonors = [];

    for (let i = 0; i < donors.length; i++) {
        if (donors[i].split(",")[0] != id) {
            newDonors.push(donors[i]);
        }
    }

    donors = newDonors;
    localStorage.setItem("donors", donors.join("|"));
    loadDonors();
}

function editDonor(id) {
    for (let i = 0; i < donors.length; i++) {
        let parts = donors[i].split(",");

        if (parts[0] == id) {
            name.value = parts[1];
            age.value = parts[2];
            blood_group.value = parts[3];
            contact.value = parts[4];
            deleteDonor(id);
            showSection("donorForm");
            break;
        }
    }
}

filterGroup.onchange = function() {
    let group = filterGroup.value;

    if (group == "") {
        loadDonors();
    } else {
        let filtered = [];
        for (let i = 0; i < donors.length; i++) {
            if (donors[i].split(",")[3] == group) {
                filtered.push(donors[i]);
            }
        }
        loadDonors(filtered);
    }
};

bloodRequestForm.onsubmit = function() {
    let group = req_blood.value;
    let unitsNum = +units.value;
    let available = 0;

    for (let i = 0; i < donors.length; i++) {
        if (donors[i].split(",")[3] == group) {
            available++;
        }
    }

    requestResult.textContent =
        available >= unitsNum
            ? `✅ Request Approved. ${unitsNum} units of ${group} available.`
            : `❌ Only ${available} donors available for ${group}.`;

    bloodRequestForm.reset();
    return false;
};
