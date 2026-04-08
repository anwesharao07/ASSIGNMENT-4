var N = parseInt(prompt("Enter N:"));
var seed = parseInt(prompt("Enter seed:"));

var curr = N;

for (var i = 0; i < 3; i++) {
    if (curr % 2 == 0) {
        curr = curr / 2 + seed;
    } else {
        curr = curr * 3 - seed;
    }
}

var midDigit = Math.floor(curr / 10) % 10;

if (curr >= 100 && curr <= 999 && midDigit == seed) {
    alert("YES, " + curr);
} else {
    alert("NO, " + curr);
}
