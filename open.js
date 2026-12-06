const locButton = document.getElementById("locBtn");

function onSuccess(position) {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;

  const mapLink = "https://www.google.com/maps?q=" + latitude + "," + longitude;

  window.open(mapLink);
}
function onError() {
  alert("Please allow location access.");
}
function findLocation() {
  navigator.geolocation.getCurrentPosition(onSuccess, onError);
}
locButton.addEventListener("click", findLocation);
