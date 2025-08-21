function mirror(str) {
    let name = str.split("");
    let reverse = name.reverse()
    let jointName = reverse.join("")
    console.log(str.concat(jointName));  
}
mirror("akib")