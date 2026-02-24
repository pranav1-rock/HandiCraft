const EventEmitter = require('events');//import the events module
const myEmitter = new EventEmitter();// create a new instance of evenemitter
myEmitter.on('greet',()=>//define an event and register a listener for that event
{
    console.log('Hello world!');

});
//emit the event
myEmitter.emit('greet');//output Hello world