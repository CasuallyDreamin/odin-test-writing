const capitalize = (str) => {
    if (typeof str !== 'string' || str.length === 0) {
        return '';
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
};

const reverseString = (str) => {
    if (typeof str !== 'string') {
        return '';
    }
    return str.split('').reverse().join('');
};

const caesarCipher = (str, shift) => {
    if (typeof str !== 'string' || typeof shift !== 'number') {
        return '';
    }
    return str.split('').map(char => {
        const code = char.charCodeAt(0);
        if (code >= 65 && code <= 90) { // Uppercase letters
            return String.fromCharCode(((code - 65 + shift) % 26) + 65);
        } else if (code >= 97 && code <= 122) { // Lowercase letters
            return String.fromCharCode(((code - 97 + shift) % 26) + 97);
        }
        return char; // Non-alphabetic characters remain unchanged
    }).join('');
};

const analyzeArray = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
        return {};
    }
    const sum = arr.reduce((acc, val) => acc + val, 0);
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const avg = sum / arr.length;
    return { average: avg, min: min, max: max, length: arr.length };
};

const calcultor = () => {
    return {
        add: (a, b) => a + b,
        subtract: (a, b) => a - b,
        multiply: (a, b) => a * b,
        divide: (a, b) => b !== 0 ? a / b : 'Error: Division by zero'
    };  
}
module.exports = { capitalize, reverseString, caesarCipher, analyzeArray, calcultor };