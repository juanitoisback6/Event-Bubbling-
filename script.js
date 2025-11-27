const outer= document.getElementById("outer");
const middle= document.getElementById("middle");
const inner= document.getElementById("inner");




inner.addEventListener("click", (e)=>{
          console.log("You clicked on:", e.currentTarget.id);
          changeColor(inner, "yellow")})

middle.addEventListener("click", (e)=>{
          console.log("You clicked on:", e.currentTarget.id);
          changeColor(middle, "blue")})

outer.addEventListener("click", (e)=>{
          console.log("You clicked on:", e.currentTarget.id);
          changeColor(outer, "red")})





function changeColor (cont, color) {
if(cont.style.backgroundColor === color){

cont.style.backgroundColor = "black";

}
else{
 cont.style.backgroundColor = color;
}


}