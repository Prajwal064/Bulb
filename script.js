let bulb  = document.querySelector("#on")
let button = document.querySelector("#btn")

let flag = 0;


function colorGenerator(){
    const red = Math.floor(Math.random()*256);
    const green = Math.floor(Math.random()*256);
    const blue = Math.floor(Math.random()*256);

    let color = `rgb(${red},${green},${blue})`
    return color;
}


button.addEventListener("click", function(){

    
    if(flag ==0  ){
        let color = colorGenerator();
        bulb.style.backgroundColor = color;
        console.log("clicked");
        
        flag = 1
    }else{
        bulb.style.backgroundColor= "white";
        console.log("click again");
        flag  = 0;
    }
    
})