const getViewportWidth = () =>
  window.innerWidth || document.documentElement.clientWidth;
console.log(`Die Viewport-Breite beträgt ${getViewportWidth()} Pixel.`);

let percentage = (getViewportWidth() / screen.width) * 100;
console.log(percentage);
if (percentage < 30) {
    alert("Zu wenig Platz!");
}
