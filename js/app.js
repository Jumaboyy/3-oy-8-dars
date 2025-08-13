/// 1-misol ////
//Har bir so‘zni katta harf bilan yozish. ///

// 1. Bo‘sh joylardan bo‘lib so‘zlarga ajratamiz
// 2. Har bir so‘zni birinchi harfini katta qilib, qolganini kichik yozamiz
// 3. So‘zlarni yana bo‘sh joy bilan birlashtiramiz

// function capitalizeWords(str) {
//     let words = str.split(" ");

//     let kattawords = words.map(kattaword => {
//         if (kattaword.length === 0) return ""; 
//         return kattaword[0].toUpperCase() + kattaword.slice(1).toLowerCase();
//     });

//     return kattawords.join(" ");
// }

// let sinow = "salom qalesan nima bilan bandsan charchamayapsanmi ?";
// console.log(capitalizeWords(sinow));


/// 2-misol ////
// Massivdagi har bir ismni katta harfga o‘tkazing. ///

// 1. map() yordamida har bir ismdan yangi massiv yaratamiz
// 2. Har bir ismni toUpperCase() bilan yozamiz

// function toUpperNames(names) {
//     let name = names.map(ism => ism.toUpperCase()); 
//     return name;
// }
// let names = ["assalomu", "alaykum"];
// console.log(toUpperNames(names)); 


/// 3-misol ////
// Massivda nechta musbat son borligini toping //

// 1. filter() yordamida musbat sonlargina ajratib oling
// 2. filter() natijasining uzunligini qaytaring

// function countPositive(numbers) {
//     let number = numbers.filter(num => num > 0);
//     let lengths =number.length;
//     return lengths
// }
// son = [2,3,4,-4,-6,-8]
// console.log(countPositive(son));


/// 4-misol ////
// Stringdagi bo‘sh joylarni olib tashlang

// 1. trim() yordamida bosh va oxiridagi bo‘sh joylarni oling
// 2. replaceAll() bilan oradagi bo‘sh joylarni ham olib tashlang

// function removeSpaces(str) {
//     let start = str.trim();
//     let finish = start.replaceAll()
//     return finish
// }

// let word = '    Assalomu alaukum    '

// console.log(removeSpaces(word));


/// 5-misol ////
// Berilgan sonlar orasidan biror juft son bor-yo‘qligini tekshiring

// 1. some() yordamida bironta son juft ekanligini tekshiring

// function hasEvenNumber(arr) {
//     let couple = arr.some(son => son%2==0);
//     return couple
// }

// const sonlar = [1,2,3,4,5,6,]
// console.log(hasEvenNumber(sonlar));


/// 6-misol ////
// Massivdagi 0 qiymatli elementlarni olib tashlang

// 1. filter() yordamida faqat 0 ga teng bo‘lmagan qiymatlarni oling

// function removeZeros(arr) {
//     let result = arr.filter(res => res !== 0);
//     return result
// }
// let number =[0,2,0,25,40]
// console.log(removeZeros(number));


/// 7-misol ////
// Har bir so‘zni teskari qilib qaytaring

// 1. split() bilan so‘zlarga ajrating
// 2. map() orqali har bir so‘zni teskari qilib chiqing
// 3. So‘zlarni yana birlashtiring

// function reverseWords(text) {
//     let words = text.split(" ");
//     let reversedWords = words.map(word => word.split("").reverse().join(""));
//     return reversedWords.join(" ");
// }
// console.log(reverseWords("salom dunyo"));


/// 8-misol ////
// Faqat 3 harfli so‘zlarni qoldiring

// 1. filter() yordamida uzunligi 3 ga teng so‘zlarni ajrating

// function threeLetterWords(words) {
//     let result = words.filter(soz => soz.length ===3)
//     return result
// }
//  let soz =['ali', 'vali', 'Azizbek', 'azi']
//  console.log(threeLetterWords(soz));
 

/// 9-misol ////
// Massivdagi sonlarni 2 ga ko‘paytiring

// 1. map() yordamida har bir elementni 2 ga ko‘paytiring

// function doubleNumbers(numbers) {
//     return numbers.map(natija => natija *2)
    
// }
// let sonlar = [2,3,5,6]
// console.log(doubleNumbers(sonlar));


/// 10-misol ////
// Matndagi har bir harfni alohida massivga oling

// 1. split('') orqali harflarga bo‘ling

// function splitChars(str) {
//     return str.split("")
// }
// let words='Jumaboy'
// console.log(splitChars(words));


/// 11-misol ////
// Massivdagi butun sonlarni saqlang

// 1. filter() yordamida Number.isInteger bilan tekshiring

// function onlyIntegers(arr) {
//     return arr.filter(Number.isInteger)
// }

// const sonlar = [1.5, 2, 3.1, 4]
// console.log(onlyIntegers(sonlar));


/// 12-misol ////
// Massivdagi har bir elementga uning indexini qo‘shing

// 1. map() yordamida qiymatga uning indeksini qo‘shing

// function addIndex(arr) {
//     return arr.map((value, index) => value+index )
// }

// let sonlar =[20,40,60,80,100]
// console.log(addIndex(sonlar));


/// 13-misol ////
// Stringda nechta 'a' harfi borligini sanang

// 1. toLowerCase() qiling
// 2. split() bilan harflarga bo‘ling
// 3. filter() orqali faqat 'a' harflarini oling va uzunligini toping

// function countA(str) {
//     let lower = str.toLowerCase();
//     let letters = lower.split("");
//     let count = letters.filter(harf => harf === 'a').length;
//     return count;
// }
// let matn = "Assalomu Alaykum";
// console.log(countA(matn)); 


/// 14-misol ////
// Har bir so‘zdan faqat birinchi harfni oling

// 1. split() orqali so‘zlarga bo‘ling
// 2. map() orqali har bir so‘zdan faqat birinchi harfni oling
// 3. join('') bilan birlashtiring

// function getInitials(str) {
//     let splitt= str.split(" ")
//     let mapp = splitt.map(words => words[0])
//     let joinn = mapp.join('')
//     return joinn
// }

// let worss="Assalomu Alaykum"
// console.log(getInitials(worss));


/// 15-misol ////
// Ichma-ich massivlarni tekislashtiring

// 1. flat() metodidan foydalaning

// function flattenArray(arr) {
//     let result = arr.flat()
//     return result
// }
// console.log(flattenArray([1, [2, 3], [4, 5]]));


/// 17-misol ////
// Stringdagi raqamlarni sonlarga aylantiring

// 1. split('') bilan harflarga bo‘ling
// 2. filter() bilan faqat raqamlar ajrating
// 3. map() bilan ularni Number ga aylantiring

// function extractNumbers(str) {
//     let splitt= str.split('');
//     let filterr= splitt.filter(char => !isNaN(char) && char !== ' ')
//     let mapp = filterr.map(num => Number(num))
//     return mapp
// }
// console.log(extractNumbers("ab1c3d2"));


/// 18-misol ////
// Har bir so‘zni teskari qilib, oxirgi so‘zni katta harf bilan qaytaring

// 1. split() orqali so‘zlarga bo‘ling
// 2. map() orqali har birini teskari qiling
// 3. oxirgi so‘zni toUpperCase() qiling

// function specialReverse(str) {
//     let words = str.split(" "); 
//      words = words.map(word => word.split("").reverse().join(""));
//     words[words.length - 1] = words[words.length - 1].toUpperCase();
//     return words.join(" "); 
// }
// console.log(specialReverse("salom dunyo js"));


/// 19-misol ////
// 2-qavatgacha bo‘lgan ichki massivlarni flatten qiling (flatMap bilan)

// 1. flatMap() yordamida birinchi qatlamni yoying
// 2. Ichidagi yana bitta massiv bo‘lsa, uni ham yoying


/// 20-misol ////
// Massivda barcha qiymatlar son ekanligini tekshiring

// 1. every() yordamida typeof qiymat 'number' ekanligini tekshiring

// function allNumbers(arr) {
//   return arr.every(item => typeof item === 'number');
// }
// console.log(allNumbers([1, 2, 3]));