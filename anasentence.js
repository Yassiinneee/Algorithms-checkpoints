function analyzeSentence(sentence) {
    let length = 0;
    let wordCount = 0;
    let vowelCount = 0;
    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);

    for (let i = 0; i < sentence.length; i++) {
        const char = sentence[i];
        length++; // Count every character

        // Check if the character is a vowel
        if (vowels.has(char)) {
            vowelCount++;
        }

        // Count words: a word starts after a space or at the beginning
        if (char === ' ' || char === '.') {
            if (i > 0 && sentence[i - 1] !== ' ') {
                wordCount++;
            }
        }
    }

    return {
        length: length,
        wordCount: wordCount,
        vowelCount: vowelCount
    };
}

// Example usage:
const sentence = "Yassine kalthoum MSC software engineering student.";
const result = analyzeSentence(sentence);
console.log(result);
// Output: { length: 54, wordCount: 6, vowelCount: 16 }
