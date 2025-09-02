//1.creating an element
const name = React.createElement(
    "div",
    {},
    "i am Akhila"
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(name);



//2.creating nested elements
/**
 * <div id:"main">
 *    <div id:"sub">
 *         <h1>i am Akhila</h1>
 *         <h2>i am working on React</h1>
 *     </div>
 *    <div id:"sub1">
 *         <h1>i am siri</h1>
 *         <h2>i am VLSI</h1>
 *     </div>
 * </div>
 */

const nested = React.createElement(
    "div",
    {id:"main"},
      [
    React.createElement(
      "div",
      { id: "sub" },
      [
        React.createElement("h1", {}, "i am Akhila"),
        React.createElement("h2", {}, "i am working on React")
      ]
    ),
    React.createElement(
      "div",
      { id: "sub1" },
      [
        React.createElement("h1", {}, "i am Siri"),
        React.createElement("h2", {}, "i am working in VLSI")
      ]
    )
  ]
);
console.log(nested);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(nested);