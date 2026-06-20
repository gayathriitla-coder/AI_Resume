// =====================================
// GLOBAL VARIABLES
// =====================================

let profileImage = "";

// =====================================
// PHOTO UPLOAD
// =====================================

const photoInput = document.getElementById("photo");

if (photoInput) {

    photoInput.addEventListener("change", function (e) {

        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (event) {

            profileImage = event.target.result;

            generateResume();

        };

        reader.readAsDataURL(file);

    });

}

// =====================================
// GET FORM DATA
// =====================================

function getResumeData() {

    return {

        name: document.getElementById("name").value || "Your Name",

        email: document.getElementById("email").value || "",

        phone: document.getElementById("phone").value || "",

        address: document.getElementById("address").value || "",

        education: document.getElementById("education").value || "",

        skills: document.getElementById("skills").value || "",

        experience: document.getElementById("experience").value || "",

        projects: document.getElementById("projects").value || "",

        certifications: document.getElementById("certifications").value || "",

        languages: document.getElementById("languages").value || "",

        hobbies: document.getElementById("hobbies").value || ""

    };

}

// =====================================
// TEMPLATE SELECTOR
// =====================================

function selectTemplate(template) {

    document.getElementById("template").value = template;

    generateResume();

}

// =====================================
// GENERATE RESUME
// =====================================

function generateResume() {

    const data = getResumeData();

    const template =
        document.getElementById("template").value;

    const resume =
        document.getElementById("resumeContainer");

    switch (template) {

        case "classic":
            resume.innerHTML =
                getClassicTemplate(data);
            break;

        case "sidebar":
            resume.innerHTML =
                getSidebarTemplate(data);
            break;

        case "ats":
            resume.innerHTML =
                getATSTemplate(data);
            break;

        case "executive":
            resume.innerHTML =
                getExecutiveTemplate(data);
            break;

        case "developer":
            resume.innerHTML =
                getDeveloperTemplate(data);
            break;

        default:
            resume.innerHTML =
                getClassicTemplate(data);
    }

}

// =====================================
// CLASSIC TEMPLATE
// =====================================

function getClassicTemplate(data) {

    return `

    <div class="classic-template">

        <h1>${data.name}</h1>

        <p>
            ${data.email} |
            ${data.phone}
        </p>

        <p>${data.address}</p>

        <h2>Education</h2>
        <p>${data.education}</p>

        <h2>Skills</h2>
        <p>${data.skills}</p>

        <h2>Experience</h2>
        <p>${data.experience}</p>

        <h2>Projects</h2>
        <p>${data.projects}</p>

        <h2>Certifications</h2>
        <p>${data.certifications}</p>

        <h2>Languages</h2>
        <p>${data.languages}</p>

        <h2>Hobbies</h2>
        <p>${data.hobbies}</p>

    </div>

    `;
}

// =====================================
// SIDEBAR TEMPLATE
// =====================================

function getSidebarTemplate(data) {

    return `

    <div class="sidebar-template">

        <div class="left">

            <img
            src="${profileImage || 'assets/default-profile.png'}"
            class="profile-photo">

            <h3>Skills</h3>
            <p>${data.skills}</p>

            <h3>Languages</h3>
            <p>${data.languages}</p>

            <h3>Hobbies</h3>
            <p>${data.hobbies}</p>

        </div>

        <div class="right">

            <h1>${data.name}</h1>

            <p>${data.email}</p>

            <p>${data.phone}</p>

            <p>${data.address}</p>

            <h2>Education</h2>
            <p>${data.education}</p>

            <h2>Experience</h2>
            <p>${data.experience}</p>

            <h2>Projects</h2>
            <p>${data.projects}</p>

            <h2>Certifications</h2>
            <p>${data.certifications}</p>

        </div>

    </div>

    `;
}

// =====================================
// ATS TEMPLATE
// =====================================

function getATSTemplate(data) {

    return `

    <div class="ats-template">

        <h1>${data.name}</h1>

        <hr>

        <h2>Contact</h2>

        <p>${data.email}</p>
        <p>${data.phone}</p>
        <p>${data.address}</p>

        <h2>Education</h2>
        <p>${data.education}</p>

        <h2>Skills</h2>
        <p>${data.skills}</p>

        <h2>Experience</h2>
        <p>${data.experience}</p>

        <h2>Projects</h2>
        <p>${data.projects}</p>

        <h2>Certifications</h2>
        <p>${data.certifications}</p>

    </div>

    `;
}

// =====================================
// EXECUTIVE TEMPLATE
// =====================================

function getExecutiveTemplate(data) {

    return `

    <div class="executive-template">

        <div class="executive-header">

            <img
            src="${profileImage || 'assets/default-profile.png'}"
            class="profile-photo">

            <div>

                <h1>${data.name}</h1>

                <p>${data.email}</p>

                <p>${data.phone}</p>

                <p>${data.address}</p>

            </div>

        </div>

        <section>

            <h2>Professional Experience</h2>

            <p>${data.experience}</p>

        </section>

        <section>

            <h2>Projects</h2>

            <p>${data.projects}</p>

        </section>

        <section>

            <h2>Education</h2>

            <p>${data.education}</p>

        </section>

        <section>

            <h2>Certifications</h2>

            <p>${data.certifications}</p>

        </section>

    </div>

    `;
}

// =====================================
// DEVELOPER TEMPLATE
// =====================================

function getDeveloperTemplate(data) {

    const skillTags =
        data.skills
            .split(",")
            .filter(skill => skill.trim() !== "")
            .map(skill =>
                `<span>${skill.trim()}</span>`
            )
            .join("");

    return `

    <div class="developer-template">

        <h1>${data.name}</h1>

        <div class="developer-banner">

            SOFTWARE DEVELOPER

        </div>

        <p>${data.email}</p>
        <p>${data.phone}</p>
        <p>${data.address}</p>

        <h2>Technical Skills</h2>

        <div class="skill-tags">

            ${skillTags}

        </div>

        <h2>Projects</h2>

        <p>${data.projects}</p>

        <h2>Experience</h2>

        <p>${data.experience}</p>

        <h2>Education</h2>

        <p>${data.education}</p>

        <h2>Certifications</h2>

        <p>${data.certifications}</p>

    </div>

    `;
}

// =====================================
// DARK MODE
// =====================================

function toggleTheme() {

    document.body.classList.toggle("dark");

}

// =====================================
// SAVE RESUME
// =====================================

function saveResume() {

    const data = {

        ...getResumeData(),

        template:
        document.getElementById("template").value,

        photo:
        profileImage

    };

    localStorage.setItem(
        "AIResumeData",
        JSON.stringify(data)
    );

    alert("Resume Saved Successfully");

}

// =====================================
// LOAD RESUME
// =====================================

function loadResume() {

    const saved =
        localStorage.getItem("AIResumeData");

    if (!saved) {

        alert("No saved resume found");

        return;

    }

    const data =
        JSON.parse(saved);

    document.getElementById("name").value =
        data.name || "";

    document.getElementById("email").value =
        data.email || "";

    document.getElementById("phone").value =
        data.phone || "";

    document.getElementById("address").value =
        data.address || "";

    document.getElementById("education").value =
        data.education || "";

    document.getElementById("skills").value =
        data.skills || "";

    document.getElementById("experience").value =
        data.experience || "";

    document.getElementById("projects").value =
        data.projects || "";

    document.getElementById("certifications").value =
        data.certifications || "";

    document.getElementById("languages").value =
        data.languages || "";

    document.getElementById("hobbies").value =
        data.hobbies || "";

    document.getElementById("template").value =
        data.template || "classic";

    profileImage =
        data.photo || "";

    generateResume();

    alert("Resume Loaded Successfully");

}

// =====================================
// PDF DOWNLOAD
// =====================================

async function downloadPDF() {

    const resume =
        document.getElementById("resumeContainer");

    const canvas =
        await html2canvas(resume, {
            scale: 2,
            useCORS: true
        });

    const imgData =
        canvas.toDataURL("image/png");

    const { jsPDF } =
        window.jspdf;

    const pdf =
        new jsPDF("p", "mm", "a4");

    const pageWidth =
        pdf.internal.pageSize.getWidth();

    const pageHeight =
        (canvas.height * pageWidth) /
        canvas.width;

    pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        pageWidth,
        pageHeight
    );

    pdf.save("Resume.pdf");

}

// =====================================
// LIVE PREVIEW
// =====================================

document
.querySelectorAll(
    "input, textarea, select"
)
.forEach(field => {

    field.addEventListener(
        "input",
        generateResume
    );

    field.addEventListener(
        "change",
        generateResume
    );

});

// =====================================
// INITIAL LOAD
// =====================================

window.onload = function () {

    generateResume();

};