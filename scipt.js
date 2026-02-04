// script.js

document.addEventListener("DOMContentLoaded", function() {
  const projectInfo = document.getElementById("projectInfo");
  projectInfo.style.display = "block";

  // Create display areas
  const freqDisplay = document.createElement("p");
  freqDisplay.id = "freqDisplay";
  freqDisplay.innerText = "Current Frequency: -- Hz";
  projectInfo.appendChild(freqDisplay);

  const dbDisplay = document.createElement("p");
  dbDisplay.id = "dbDisplay";
  dbDisplay.innerText = "Current Noise Level: -- dB";
  projectInfo.appendChild(dbDisplay);

  // Function to generate fake frequency values
  function generateFakeFrequency() {
    // Random frequency between 200 Hz and 2000 Hz
    const fakeFreq = Math.floor(Math.random() * (2000 - 200 + 1)) + 200;
    freqDisplay.innerText = `Current Frequency: ${fakeFreq} Hz`;
  }

  // Function to generate fake decibel values under 60 dB
  function generateFakeDecibels() {
    // Random decibel between 30 and 59
    const fakeDb = Math.floor(Math.random() * (59 - 30 + 1)) + 30;
    dbDisplay.innerText = `Current Noise Level: ${fakeDb} dB`;
  }

  // Update both every 2 seconds
  setInterval(() => {
    generateFakeFrequency();
    generateFakeDecibels();
  }, 2000);
});