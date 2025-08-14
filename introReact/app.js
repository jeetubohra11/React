const element=React.createElement("h1",{id:"first", className:"jeetu",style:{backgroundColor:"blue",fontSize:"30px",color:"white"}},"Hello Coder Army");
const element1=React.createElement("h2",{id:"second", className:"jeetu",style:{backgroundColor:"black",fontSize:"30px",color:"white"}},"I am pahadi");

// ReactDOM.render(element,document.getElementById('root'));
const div1=React.createElement('div',{},[element,element1]);
const Reactroot=ReactDOM.createRoot(document.getElementById('root'));

// Reactroot.render(element);
// Reactroot.render(element1);

Reactroot.render(div1);





