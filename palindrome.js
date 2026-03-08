function isPalindrome (str){
let cleaned = ''
let loweStr = str.toLowerCase()

for (let i = 0; i < loweStr.length; i++){
    let char = loweStr[i]
    
    if((char>= 'a' && char<= 'z') || (char >= '0' && char <= '9')){
    cleaned += char
}
}
for (let i = 0; i < cleaned.length / 2; i++) {
    if (cleaned[i] !== cleaned[cleaned.length - 1 - i]) {
        return false;
    }
}
return true

}
console.log(isPalindrome("Racecar"));
console.log(isPalindrome("Hello"));