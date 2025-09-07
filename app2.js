/**  1.creating nested header element using React.creteElement
const nested = React.createElement(
    "div",{class : "title"},
    [
     React.createElement("h1", {}, "hello i am akhila"),
     React.createElement("h2", {}, "i am currently learning React"),
     React.createElement("h3", {}, "This is the introduction to React")     
    ]
);
console.log(nested);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(nested);
*/ 
/** 
//3.creating nested header element using Functional component
const HeadingComponent = () => (
    <div className="Title">
        <h1>hello i am akhila</h1>
        <h2>i am currently learning React</h2>
        <h3>This is the introduction to React!</h3>
    </div>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
*/


//4.component composition
const add = () => (
    <h1>hello i am akhila</h1>
);

const HeadingComponent = () => (
   <div className="Title">
        <h2>i am currently learning React</h2>
        <h3>This is the introduction to React!</h3>
    </div>  
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);