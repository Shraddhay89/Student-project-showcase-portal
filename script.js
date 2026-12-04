/*LOGIN FORM*/

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();

        const password = document.getElementById("loginPassword").value.trim();


        if (email === "" || password === "") {

            alert("Please enter email and password.");

            return;
        }


        alert("Login successful!");

        window.location.href = "projects.html";

    });

}



/* REGISTER FORM */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("registerName").value.trim();

        const email =
            document.getElementById("registerEmail").value.trim();

        const password =
            document.getElementById("registerPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        if (
            name === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === ""
        ) {

            alert("Please fill all fields.");

            return;
        }


        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;
        }


        alert("Registration successful!");

        window.location.href = "login.html";

    });

}



/*SEARCH PROJECTS*/

function searchProjects() {

    const searchInput =
        document.getElementById("searchInput");

    if (!searchInput) {
        return;
    }


    const searchText =
        searchInput.value.toLowerCase().trim();


    const projects =
        document.querySelectorAll(".project-card");


    const noResult =
        document.getElementById("noResult");


    let found = false;


    projects.forEach(function(project) {

        const projectText =
            project.innerText.toLowerCase();


        if (projectText.includes(searchText)) {

            project.style.display = "block";

            found = true;

        } else {

            project.style.display = "none";

        }

    });


    if (found) {

        noResult.style.display = "none";

    } else {

        noResult.style.display = "block";

    }

}



/* DELETE PROJECT */

function deleteProject(button) {

    const confirmation =
        confirm("Are you sure you want to delete this project?");


    if (confirmation) {

        button.parentElement.remove();

        alert("Project deleted successfully.");

    }

}



/* VIEW PROJECT */

function showProjectMessage(event) {

    event.preventDefault();

    alert(
        "Project details can be displayed here in the frontend version."
    );

}



/* UPLOAD PROJECT */

const uploadForm =
    document.getElementById("uploadForm");


if (uploadForm) {

    uploadForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const title =
            document.getElementById("projectTitle").value.trim();

        const category =
            document.getElementById("projectCategory").value;

        const technology =
            document.getElementById("projectTechnology").value.trim();

        const description =
            document.getElementById("projectDescription").value.trim();

        const github =
            document.getElementById("githubLink").value.trim();


        if (
            title === "" ||
            category === "" ||
            technology === "" ||
            description === ""
        ) {

            alert("Please fill all required fields.");

            return;

        }


        alert("Project submitted successfully!");


        uploadForm.reset();


        window.location.href = "projects.html";

    });

}