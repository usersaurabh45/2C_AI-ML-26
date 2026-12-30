const EventEmitter = require('events');
const ud=new EventEmitter()

ud.on('greet',(name)=>{
    console.log('Hello there 2B ${name}')
})
ud.on('exit',(num)=>{
    console.log('thanqu for visit ${num}')
})

ud.emit('greet',"Saurabh")
ud.emit('exit',100)


//
const EventEmitter = require("events");
class Button extends EventEmitter{
    click(){
        this.emit("click");
    }
}
const button = new Button();
button.on("click",()=>{
    console.log("Button Clicked");

});
button.click();

//
  
console.log("start")
setTimeout(()=>{
    console.log("Next tick")
})
console


// 
const fs = require('fs')
fs.writeFile("std.txt","Name:Saurabh",(err)=>{
    if(arr){
        console.log(err)
    } 
    else{
        console.log("file Created")
    }
})
fs.appendFile(

)