const API_URL = "http://localhost:8080/api/photographypackages";

const form = document.getElementById("packageForm");
const tableBody = document.getElementById("tableBody");

const packageId = document.getElementById("package_id");
const packageName = document.getElementById("package_name");
const eventType = document.getElementById("event_type");
const photographerName = document.getElementById("photographer_name");
const durationHours = document.getElementById("duration_hours");
const packagePrice = document.getElementById("package_price");
const editedPhotosCount = document.getElementById("edited_photos_count");
const packageDescription = document.getElementById("package_description");
const submitBtn = document.getElementById("submitBtn");

window.onload = () => {
    getAllPackages();
};

async function getAllPackages() {
    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        tableBody.innerHTML = "";

        data.forEach(p => {

            tableBody.innerHTML += `
            <tr>
                <td>${p.package_id}</td>
                <td>${p.package_name}</td>
                <td>${p.event_type}</td>
                <td>${p.photographer_name}</td>
                <td>${p.duration_hours}</td>
                <td>${p.package_price}</td>
                <td>${p.edited_photos_count}</td>
                <td>${p.package_description}</td>

                <td>

                    <button class="editBtn"
                    onclick="editPackage(${p.package_id})">
                    Edit
                    </button>

                    <button class="deleteBtn"
                    onclick="deletePackage(${p.package_id})">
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

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const packageData = {

        package_id: packageId.value
            ? Number(packageId.value)
            : null,

        package_name: packageName.value,
        event_type: eventType.value,
        photographer_name: photographerName.value,
        duration_hours: Number(durationHours.value),
        package_price: Number(packagePrice.value),
        edited_photos_count: Number(editedPhotosCount.value),
        package_description: packageDescription.value
    };

    let url = API_URL;
    let method = "POST";

    if (submitBtn.textContent === "Update Package") {
        url = API_URL + "/" + packageId.value;
        method = "PUT";
    }

    try {

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(packageData)
        });

        if (!response.ok) {
            throw new Error("Save Failed");
        }

        alert(
            method === "POST"
                ? "Package Added Successfully"
                : "Package Updated Successfully"
        );

        clearFields();
        getAllPackages();

    } catch (error) {
        console.error(error);
        alert("Operation Failed");
    }
});

async function editPackage(id) {

    try {

        const response =
            await fetch(API_URL + "/" + id);

        const p = await response.json();

        packageId.value = p.package_id;
        packageName.value = p.package_name;
        eventType.value = p.event_type;
        photographerName.value = p.photographer_name;
        durationHours.value = p.duration_hours;
        packagePrice.value = p.package_price;
        editedPhotosCount.value = p.edited_photos_count;
        packageDescription.value = p.package_description;

        submitBtn.textContent = "Update Package";

    } catch (error) {
        console.error(error);
        alert("Failed to load package");
    }
}

async function deletePackage(id) {

    if (!confirm("Do you want to delete this package?")) {
        return;
    }

    try {

        const response = await fetch(
            API_URL + "/" + id,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Delete Failed");
        }

        alert("Deleted Successfully");

        getAllPackages();

    } catch (error) {
        console.error(error);
        alert("Delete Failed");
    }
}

function clearFields() {

    form.reset();

    packageId.value = "";

    submitBtn.textContent = "Add Package";
}

document
    .getElementById("clearBtn")
    .addEventListener("click", clearFields);