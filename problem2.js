function countVowels(s) {
    let num = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < s.length; i++) {
        if (vowels.includes(s[i])) {
            num++;
        }
    }
    return num;
}

console.log(countVowels("programming")); 
