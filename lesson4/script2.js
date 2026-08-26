const waktu_main = [2, 2, 3, 3, 1, 4, 5];
const limit = 2;

let totalTime = 0;
let exceededCount = 0;

for (i = 0; i < waktu_main.length; i++) {
  totalTime += waktu_main[i];

  if (waktu_main[i] > limit) {
    exceededCount++;
  }
}

console.log("Total waktu bermain game: " + totalTime + " jam");
console.log("Jumlah kali melebihi batas waktu: " + exceededCount + " kali");
