const fs=require('fs');
let data=[{name:'Hussain',age:25},{name:'Bob',age:28}];
let s={name:'mallick',age:25};
data.push(s.name)
console.log(data);
fs.writeFileSync('data.json',JSON.stringify({data:data},null,2),);

const fileData=fs.readFileSync('data.json','utf-8');
const parsedData=JSON.parse(fileData);

const allData=parsedData.data.map(item=>{
    if(item.name==='Hussain'){
        console.log('Hussain is here');
    }
    else{
        console.log('Bob is here');
    }
})

console.log(__filename);