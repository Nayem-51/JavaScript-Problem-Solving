function capitalWord(s) {
    let words = s.split(" ");
    let res = [];

    for (let word of words) {
        let capitalized =
            word.charAt(0).toUpperCase() + word.slice(1);
        res.push(capitalized);
    }
    return res.join(" ");
}

console.log(capitalWord("hello world"));

