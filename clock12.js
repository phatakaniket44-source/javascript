function updateClock() {
  let now = new Date();
  
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  document.getElementById("clock").innerHTML =
    `${hours}:${minutes}:${seconds} ${ampm}`;

  document.getElementById("Date").innerHTML = `${now.toDateString()}`;
}

setInterval(updateClock, 1000);
updateClock();
