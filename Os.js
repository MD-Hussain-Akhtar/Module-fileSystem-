const os=require('os');
console.log(os.type());
console.log(os.platform());
console.log(os.arch());

console.log(os.freemem());
console.log(os.totalmem());
console.log(os.release());

console.log("cpum");
const coum=os.cpus();
coum.map((item)=>console.log(item.model));
console.log(os.networkInterfaces())