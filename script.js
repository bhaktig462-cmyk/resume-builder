function generateResume() {


    document.getElementById("showName").innerText =
        document.getElementById("name").value || "Your Name";

    document.getElementById("showEmail").innerText =
        document.getElementById("email").value || "Your Email";

    document.getElementById("showPhone").innerText =
        document.getElementById("phone").value || "Your Phone";

    document.getElementById("showObjective").innerText =
        document.getElementById("objective").value || "Your Objective";

    document.getElementById("showEducation").innerText =
        document.getElementById("education").value || "Your Education";

    document.getElementById("showSkills").innerText =
        document.getElementById("skills").value || "Your Skills";
}function downloadPDF() {
    const element = document.getElementById("resume");

    html2pdf().set({
        margin: 10,
        filename: "My-Resume.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { format: "a4", orientation: "portrait" }
    }).from(element).save();const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();

if (name === "" || email === "") {
    alert("Please enter your Name and Email!");
    return;
}
}const resumePhoto = document.getElementById("resumePhoto");
resumePhoto.src = reader.result;
document.getElementById("showProjects").innerText =
    document.getElementById("projects").value || "Your Projects";document.getElementById("showExperience").innerText =
    document.getElementById("experience").value || "Fresher";
    document.getElementById("showCertifications").innerText =
    document.getElementById("certifications").value || "No certifications added";

resumePhoto.style.display = "block";
function downloadPDF() {
    const element = document.getElementById("resume");

    html2pdf().set({
        margin: 10,
        filename: "My-Resume.pdf",
        html2canvas: { scale: 2 },
        jsPDF: {
            format: "a4",
            orientation: "portrait"
        }
    }).from(element).save();
}