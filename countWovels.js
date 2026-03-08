function countWovels (str){
    let count = 0
    let wovels = "aeiou"

    str = str.toLowerCase()
for (let i = 0; i < str.length; i ++){
if (wovels.includes(str[i])){
    count ++
}
}
return count
}

console.log (countWovels("Hello World!"))