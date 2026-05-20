const hariini = new Date();

let dd = hariini.getDate();
let mm = hariini.getMonth() + 1; 
const yyyy = hariini.getFullYear();

dd = dd < 10 ? '0' + dd : dd;
mm = mm < 10 ? '0' + mm : mm;


console.log(mm + "-" + dd + "-" + yyyy);
console.log(mm + "/" + dd + "/" + yyyy);
console.log(dd + "-" + mm + "-" + yyyy);
console.log(dd + "/" + mm + "/" + yyyy);
