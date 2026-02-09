let previousResult = "";
function flipCoin() {
  return new Promise((resolve) => {
    const delay = 1000 + Math.random() * 1000;
    setTimeout(() => {
        let result = "";
        if(Math.random() < 0.5){
             result = "Heads!"
        }else{
             result = "Tails!"
        };
        
        if(result == previousResult){
            console.log("Lucky streak!")
        }
        previousResult = result;
        resolve(result);
    }, delay);
});
}
flipCoin().then((res) => {
    console.log(res)
    return flipCoin()
})
.then((res) => {
    console.log(res)
    return flipCoin()
}).then((res) => {
    console.log(res)
    return flipCoin()
}).then((res) => {
    console.log(res)
})
