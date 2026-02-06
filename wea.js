document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("search-btn").addEventListener("click", async () => {
        const apiKey = "8a4c7971e9104e32980152558251503";  // Replace with your actual WeatherAPI key
        const city = document.getElementById("city").value.trim();
        const resultDiv = document.getElementById("weather-data");

        // Clear previous results
        resultDiv.innerHTML = "";

        if (city === "") {
            resultDiv.innerHTML = `<p style="color:red;">❌ Please enter a city name.</p>`;
            return;
        }

        try {
            const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error.message);
            }

            // Display weather details
            resultDiv.innerHTML = `
                <h3>${data.location.name}, ${data.location.country}</h3>
                <p>🌡️ Temperature: ${data.current.temp_c}°C</p>
                <p>☁️ Condition: ${data.current.condition.text}</p>
                <img src="https:${data.current.condition.icon}" alt="Weather Icon">
            `;
        } catch (error) {
            resultDiv.innerHTML = `<p style="color:red;">❌ Error: ${error.message}</p>`;
        }
    });
});
