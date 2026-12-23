const userData = JSON.parse(localStorage.getItem("trustrouteUser"));
const selectedPlan = JSON.parse(localStorage.getItem("selectedPlan"));
const coverageActive = localStorage.getItem("coverageActive");

const userNameEl = document.getElementById("userName");
const userPlatformEl = document.getElementById("userPlatform");
const planNameEl = document.getElementById("planName");
const planCoverageEl = document.getElementById("planCoverage");
const coverageStatusEl = document.getElementById("coverageStatus");
const weatherCard = document.getElementById("weatherCard");
const locationEl = document.getElementById("location");
const conditionEl = document.getElementById("condition");
const lossText = document.getElementById("lossText");
const payoutText = document.getElementById("payoutText");
const progressCircle = document.getElementById("progressCircle");
const weekLabel = document.getElementById("weekLabel");
const premiumLabel = document.getElementById("premiumLabel");
const trustScoreEl = document.getElementById("trustScore");
const fraudStatusEl = document.getElementById("fraudStatus");
const claimDecisionEl = document.getElementById("claimDecision");

function loadUserData() {
    if (userData) {
        userNameEl.innerText = userData.name;
        userPlatformEl.innerText = userData.platform;
    }

    if (selectedPlan) {
        planNameEl.innerText = `${selectedPlan.name} (₹${selectedPlan.amount}/week)`;
        planCoverageEl.innerText = selectedPlan.coverage;
        premiumLabel.innerText = `₹${selectedPlan.amount}/week`;
    }

    if (coverageActive === "true") {
        coverageStatusEl.innerHTML = `Active ✅`;
    } else {
        coverageStatusEl.innerHTML = `Inactive`;
    }
}

function updateMonthlyPlanProgress() {
    const today = new Date();
    const date = today.getDate();

    let currentWeek = 1;
    if (date > 7 && date <= 14) currentWeek = 2;
    else if (date > 14 && date <= 21) currentWeek = 3;
    else if (date > 21) currentWeek = 4;

    const totalWeeks = 4;
    const circumference = 339.29;
    const progress = currentWeek / totalWeeks;
    const offset = circumference - circumference * progress;

    progressCircle.style.strokeDashoffset = offset;
    weekLabel.innerText = `Week ${currentWeek}/4`;
}

function detectLocation() {
    if (!navigator.geolocation) {
        locationEl.innerText = "Location not supported";
        conditionEl.innerText = "Unable to fetch live conditions";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        sendLocationToBackend,
        handleLocationError,
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

function handleLocationError(error) {
    console.error("Location error:", error);
    locationEl.innerText = "Location access denied";
    conditionEl.innerText = "Unable to fetch live conditions";
}

async function sendLocationToBackend(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    try {
        const conditionResponse = await fetch("http://127.0.0.1:8000/check-condition", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ lat, lon })
        });

        if (!conditionResponse.ok) {
            throw new Error("Failed to fetch condition data");
        }

        const conditionData = await conditionResponse.json();

        locationEl.innerText = conditionData.city || "Unknown Region";
        conditionEl.innerText = conditionData.message || "No live condition available";

        applyBackground(conditionData.conditionType);

        const payoutResponse = await fetch("http://127.0.0.1:8000/calculate-payout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId: "U101",
                conditionType: conditionData.conditionType
            })
        });

        if (!payoutResponse.ok) {
            throw new Error("Failed to fetch payout data");
        }

        const payoutData = await payoutResponse.json();

        lossText.innerHTML = `<strong>Loss:</strong> ₹${payoutData.loss}`;
        payoutText.innerHTML = `<strong>Payout:</strong> ₹${payoutData.payout}`;

        await fetchFraudCheck(conditionData.conditionType);

    } catch (error) {
        console.error("Backend error:", error);
        locationEl.innerText = "Location detected";
        conditionEl.innerText = "Backend connection failed";
    }
}

function applyBackground(conditionType) {
    weatherCard.className = "weather-card";

    if (conditionType === "rain") {
        weatherCard.classList.add("rain-bg");
    } else if (conditionType === "pollution") {
        weatherCard.classList.add("pollution-bg");
    } else if (conditionType === "curfew") {
        weatherCard.classList.add("curfew-bg");
    } else if (conditionType === "outage") {
        weatherCard.classList.add("outage-bg");
    } else {
        weatherCard.classList.add("clear-bg");
    }
}

async function fetchTrustScore() {
    try {
        const response = await fetch("http://127.0.0.1:8000/trust-score", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                income: userData?.income || 3000,
                city: userData?.city || "",
                platform: userData?.platform || ""
            })
        });

        if (!response.ok) {
            throw new Error("Failed to fetch trust score");
        }

        const result = await response.json();
        trustScoreEl.innerText = result.trustScore;
    } catch (error) {
        console.error("Trust score error:", error);
        trustScoreEl.innerText = "N/A";
    }
}

async function fetchFraudCheck(conditionType) {
    try {
        const trustScore = parseInt(trustScoreEl.innerText) || 0;

        const response = await fetch("http://127.0.0.1:8000/fraud-check", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                trustScore: trustScore,
                conditionType: conditionType
            })
        });

        if (!response.ok) {
            throw new Error("Failed to fetch fraud check");
        }

        const result = await response.json();

        fraudStatusEl.innerText = result.fraudRisk;
        claimDecisionEl.innerText = result.decision;
    } catch (error) {
        console.error("Fraud check error:", error);
        fraudStatusEl.innerText = "N/A";
        claimDecisionEl.innerText = "Unavailable";
    }
}

window.onload = async function () {
    loadUserData();
    updateMonthlyPlanProgress();
    await fetchTrustScore();
    detectLocation();
};