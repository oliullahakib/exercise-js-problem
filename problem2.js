function double(numbers) {
    let newNumbers = [];
    for (const number of numbers) {
        if(typeof number !=="number" ){
            return "you need to give a array of number to work"
        }
        if(newNumbers.includes(number)){
            continue
        } else{
            newNumbers.push(number)
        }
    }
    let doubleNumber =[]
   for (const number of newNumbers) {
    doubleNumber.push(number*2) 
   }
    return doubleNumber
}
 let res = double(["apple", "banana" , 20, 10 , 5 , 8, 8, 20 ,5])
 console.log(res);
 