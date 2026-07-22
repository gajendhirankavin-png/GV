// Welcome message
window.onload = function () {
    console.log("Smart Campus Portal Loaded Successfully!");
};

// Attendance progress
let attendance = 85;

document.getElementById("attendanceValue").innerText =
    attendance + "%";

document.getElementById("progressBar").style.width =
    attendance + "%";

document.getElementById("progressBar").innerText =
    attendance + "%";