var L = parseInt(prompt("Enter L:"));
var R = parseInt(prompt("Enter R:"));
var K = parseInt(prompt("Enter K:"));

function isPrime(n) {
    if (n < 2) return false;
    for (var i = 2; i <= Math.sqrt(n); i++) {
        if (n % i == 0) return false;
    }
    return true;
}

function digitSum(n) {
    var s = 0;
    while (n > 0) {
        s += n % 10;
        n = Math.floor(n / 10);
    }
    return s;
}

function hasZero(n) {
    while (n > 0) {
        if (n % 10 == 0) return true;
        n = Math.floor(n / 10);
    }
    return false;
}

var count = 0;

for (var x = L; x <= R; x++) {
    if (x % K != 0) continue;
    if (hasZero(x)) continue;
    if (!isPrime(digitSum(x))) continue;
    count++;
}

alert(count);
