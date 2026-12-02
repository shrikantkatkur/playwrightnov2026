let str12 = "hi hello hi world hello";
//... converts set into array
let output12= [...new Set(str12.split(" "))].join(" ");
console.log(output12);