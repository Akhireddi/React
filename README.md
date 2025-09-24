CLASS BASES COMPONENTS => 
*Loading in class component means creating an instance of a class.
===>Representation of Classbased components :-
  class filename extends React.component{

  render()//returns a piece of JSX which will be displayed on the UI.
  }
* This makes react know its a class component  .

===>how to access props in class components
* we have something called as constructor.followed by super keyword.
       constructor(props){
       super(props);
  }
* To access those props in the class u have to use this keyword
 render(){
  const {props}
  return(
  <div>
    <h2>name : {this.props.name}</h2>
    <h3>location : {this.props.location}</h3>
  </div>
  )}

* Deconstructing of props to make it clean to access
     render(){
  const {name,location} = this.props;
  return(
  <div>
    <h2>name : {name}</h2>
    <h3>location : {location}</h3>
  </div>
  )}
===>How to create a state variable in class component
this.state = {
//ex count = 0;
}

* how to access it
     <h1>count : {this.state.count}</h1>

* deconstruct
     this.state = {
  count : 0
  }
  const {count} = this.state;
  <h1>count : {count}</h1>

  
===> How to create a two state variable in class component
  this.state = {
//ex count = 0;
     count1 = 1;
}
return(){
  this.state = {
  count : 0,
  count1 : 1
  }
  const {count,count1} = this.state;
  <h1>count : {count}</h1>
  <h1>count1 : {count}</h1>
  

