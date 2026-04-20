async function uploadResume() {
    const fileInput = document.getElementById("resumeFile");
    const jobDesc = document.getElementById("jobDesc").value;

    let formData = new FormData();
    formData.append("resume", fileInput.files[0]);
    formData.append("jobDesc", jobDesc);

    const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: formData
    });

    const data = await response.json();
    document.getElementById("result").innerText = "Match Score: " + data.score + "%";
}