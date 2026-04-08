var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));

function isPalindrome(n) {
    var str = n.toString();
    var rev = str.split("").reverse().join("");
    return str == rev;
}

var ans = -1;

for (var x = 0; x <= 100000; x++) {
    var val = N + x;
    if (isPalindrome(val) && val % K == 0) {
        ans = x;
        break;
    }
}

alert(ans);
