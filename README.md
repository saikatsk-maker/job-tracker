1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
   getElementById()
   ID দিয়ে element select করে।
   getElementsByClassName()
   Class দিয়ে element select করে।
   querySelector()
   First Matching CSS selector ব্যবহার করে।
   querySelectorAll()
   All matching CSS selector ব্যবহার করে।
2. How do you create and insert a new element into the DOM?
   createElement() দিয়ে নতুন element তৈরি করি।
   innerText বা innerHTML দিয়ে content দেই।
   appendChild() বা append() দিয়ে DOM এ insert করি।
3. What is Event Bubbling? And how does it work?
   Event Bubbling মাধ্যমে event নিচের element থেকে উপরের parent element এ উঠা।
4. What is Event Delegation in JavaScript? Why is it useful?
   Event Delegation হলো parent element এ event listener বসানো। কারণ code কম লেখা লাগে and performance ভালো হয়।
5. What is the difference between preventDefault() and stopPropagation() methods?
  preventDefault()   Default behaviour বন্ধ করে 
  stopPropagation()  Event উপরে যাওয়া বন্ধ করে  
