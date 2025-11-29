 
// Prompt the user for values
var Productivity = Number(prompt("(100-0) Enter the first value:"));
var Commitment = Number(prompt("(100-0) Enter the second value:"));
var teamWork = Number(prompt("(100-0) Enter the third value:"));

// Calculate the average
var avg = (Productivity + Commitment + teamWork);
let finalScore = avg / 3;

// Prepare performance message based on average
var message;
if (avg >= 90) {
    message = "ممتاز جدًا ✔️";
    document.write (`
        <style>
        
        
    .average {
             color: green;
  }
        
        </style>
        
        
        
        `
    )
} else if (avg >= 75) {
    message = "جيد جدًا 👨🏽‍💻";
} else if (avg >= 60) {
    message = "مقبول 😊";
} else if (avg >= 50) {
    message = "ضعيف 🤔";
} else if (avg === 50) {
    message = "راسب 😣";
        document.write (`
    <style>
    .average {
             color: red;
  
             }
    </style>
        `
    )
}
 else {
    message = "راسب بسبب ضعف في أحد الجوانب ❌";
            document.write (`
    <style>
    .average {
             color: rgba(228, 0, 0, 1);
  
             }
    </style>
        `
    )
}


// Write HTML and CSS with document.write() and concatenation
document.write(`
<style>
  body {
    font-family: Arial, sans-serif;
    background-color: #f0f4f8;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
  }
    
  .container {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    padding: 20px;
    text-align: center;
  }
  .average {
    font-size: 24px;
    margin-top: 20px;
  }
  .message {
    font-size: 18px;
    margin-top: 10px;
    color: #333;
  }
</style>

<div class="container">
  <h1>نتائج التقييم</h1>
  <div class="all-hed">
<div class="first">
<h1>Productivity</h1>
<div>${Productivity}</div>
</div>
<div class="socond">
<h1>Commitment</h1>
<div>${Commitment}</div>
</div>
<div class="therd">
<h1>Tscwt</h1>
<div>${teamWork}</div>
</div>
</div>
  <div class="average">المعدل: ${avg.toFixed(2)}</div>
  <div class="message">${message}</div>
</div>
`);