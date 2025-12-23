const EventEmitter = require ("events") //importing event-emitter class 

//create instance of event-emitter
const emitter = new EventEmitter
//1. Define an event listener
emitter.on("greet",()=>{
    console.log("Jay Shree Krishna")
})
//2. Trigger(emit) the event
emitter.emit("greet")