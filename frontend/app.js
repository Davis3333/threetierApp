const API_URL = "http://<ALB-DNS>/data"; // Replace later

async function loadData() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        document.getElementById("output").innerText = JSON.stringify(data);
    } catch (err) {
        document.getElementById("output").innerText = "Error connecting to backend";
    }
}
