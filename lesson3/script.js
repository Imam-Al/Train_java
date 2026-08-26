var x = prompt("input x: ");
var y = prompt("input y: ");

if (x > 0 && y > 0) {
  console.log("The player is on the top right");
} else if (x < 0 && y < 0) {
  console.log("The player is at the bottom left");
} else if (x > 0 && y < 0) {
  console.log("The player is at the bottom right");
} else {
  console.log("The player is on the top left");
}
