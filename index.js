const moment = require("moment");
const eshmat = require("../eshmat/calculate");

const time = moment().format("YYYY-MM-DD HH:mm:ss"); // HH 24 soatlik hh 12 soatlik
const result = eshmat(20, 10); // CALL
console.log("time:", time);
console.log("result:", result);

console.log("New console");
