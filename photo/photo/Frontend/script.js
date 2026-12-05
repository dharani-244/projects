
const API = "http://localhost:2020/api/photography-packages";

const form = document.getElementById("packageForm");
const table = document.getElementById("packageTable");

const packageId = document.getElementById("packageId");
const packageName = document.getElementById("packageName");
const price = document.getElementById("price");
const description = document.getElementById("description");
const submitBtn = document.getElementById("submitBtn");

// GET ALL PACKAGES
async function loadPackages() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch packages");
        }

        const data = await response.json();

        table.innerHTML = "";

        data.forEach(pkg => {
            table.innerHTML += `
                <tr>
                    <td>${pkg.packageId}</td>
                    <td>${pkg.packageName}</td>
                    <td>${pkg.price}</td>
                    <td>${pkg.description}</td>
                    <td>
                        <button class="editBtn"
                            onclick="editPackage(${pkg.packageId})">
                            Edit
                        </button>

                        <button class="deleteBtn"
                            onclick="deletePackage(${pkg.packageId})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        console.error(error);
        alert("Failed to load packages");
    }
}

// ADD AND UPDATE PACKAGE
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const pkg = {
        packageName: packageName.value,
        price: Number(price.value),
        description: description.value
    };

    let url = API;
    let method = "POST";

    if (packageId.value !== "") {
        url = API + "/" + packageId.value;
        method = "PUT";
    }

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(pkg)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText);
        }

        alert(method === "POST"
            ? "Package added successfully"
            : "Package updated successfully");

        clearForm();

        await loadPackages();

    } catch (error) {
        console.error(error);
        alert("Package not saved. Check backend.");
    }
});

// EDIT PACKAGE
async function editPackage(id) {

    try {
        const response = await fetch(API + "/" + id);

        if (!response.ok) {
            throw new Error("Package not found");
        }

        const pkg = await response.json();

        packageId.value = pkg.packageId;
        packageName.value = pkg.packageName;
        price.value = pkg.price;
        description.value = pkg.description;

        submitBtn.textContent = "Update Package";

    } catch (error) {
        console.error(error);
        alert("Failed to edit package");
    }
}

// DELETE PACKAGE
async function deletePackage(id) {

    if (!confirm("Do you want to delete this package?")) {
        return;
    }

    try {
        const response = await fetch(API + "/" + id, {
            method: "DELETE"
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result);
        }

        alert(result);

        await loadPackages();

    } catch (error) {
        console.error(error);
        alert("Delete failed");
    }
}

// CLEAR FORM
function clearForm() {

    form.reset();

    packageId.value = "";

    submitBtn.textContent = "Add Package";
}

// CLEAR BUTTON
document.getElementById("clearBtn")
    .addEventListener("click", clearForm);

// LOAD PACKAGES WHEN PAGE OPENS
loadPackages();
