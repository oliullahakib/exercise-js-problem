function magicalHat(arr){
    for (const name of arr) {
        if(name.length < 6){
            console.log(`${name} Got Gryffindor`);
            
        } else if(name.length < 8){
            console.log(`${name} Got Hufflepuff`);
            
        } else if(name.length < 12){
            console.log(`${name} Got Ravenclaw`);
            
        } else{
            console.log(`${name} Got Slytherin`);
            
        }
    }
}
let student =["shubh", "anajali", "shivani", "shivanghi", "annapurna", "shubham", "krishnanandu", "ravindernathaam", "shivesh", "kaif", "emanual"]
magicalHat(student)