/*
This is how we can create a nested structure using React.createElement


*/
const Parent = React.createElement(
    "div",
    { id: "Parent"} ,
    [
        React.createElement(
        "div", 
        { id: "child"}, 
        [ React.createElement("h1", {} , "I'm h1 tag" ) , 
          React.createElement("h2", {} , "I'm h2 tag" )
        ]),
    React.createElement(
        "div", 
        { id: "child"}, 
        [ React.createElement("h1", {} , "I'm h1 tag" ) , 
          React.createElement("h2", {} , "I'm h2 tag" )
        ]
    )
]);

//JSX

console.log(Parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(Parent);   