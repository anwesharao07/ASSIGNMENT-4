var N = parseInt(prompt("Enter N:"));
var seed = parseInt(prompt("Enter seed:"));

var skip = seed + 2;
var total = 0;
var m = 0;

while (total < N) {
    m++;
    if (m % skip != 0) {
        total += m;
    }
}

alert(m + " " + total);
