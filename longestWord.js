function findLongestWord(sentence){
    let words = sentence.split (" ")
let longest = words[0]

for (let i = 1; i < words.length; i++){
    if (words[i].length > longest.length){
longest= words[i]
}

}
return longest
}
console.log (findLongestWord("The quick brown fox jumps over the lazy dog"))