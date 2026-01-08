function removeDuplicateNumber(arr) {
    let unique = [];

    for (let i = 0; i < arr.length; i++) {
        let Duplicate = false;

        for (let j = 0; j < unique.length; j++) {
            if (arr[i] === unique[j]) {
                Duplicate = true;
                break; 
            }
        }

        if (!Duplicate) {
            unique.push(arr[i]);
        }
    }

    return unique;
}

console.log(removeDuplicateNumber([1, 2, 2, 3, 4, 4])); 
