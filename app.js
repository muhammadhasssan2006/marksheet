// -------------------Marksheet-------------

let eng = +prompt("Enter Marks of English out of 100");
let math = +prompt("Enter Marks of Math out of 100");
let urdu = +prompt("Enter Marks of Urdu out of 100");

const totalMarks = 300;
const totalObj = eng + math + urdu;
const percentage = (totalObj * 100) / totalMarks;




let grade =
  percentage >= 90 && percentage <= 100
    ? "A+1"
    : percentage >= 80 && percentage < 90
    ? "A"
    : percentage >= 70 && percentage < 80
    ? "B"
    : percentage >= 60 && percentage < 70
    ? "C"
    : percentage >= 50 && percentage < 60
    ? "D"
    : "Fail";

document.write(`<table border="2" cellpadding="10">
    <tr><th colspan="4">MarkSheet</th></tr>
    <tr>
    <th>Subject</th>
    <th> Marks</th>
    <th>Obtained Marks</th>
    </tr>

    <tr>
    <td>English</td>
    <td>100</td>
    <td>${eng}</td>
    </tr>
  
    <tr>
    <td>Urdu</td>
    <td>100</td>
    <td>${urdu}</td>
    </tr>
  
    <tr>
    <td>Math</td>
    <td>100</td>
    <td>${math}</td>
    </tr>

    <tr>
    <td>Total Marks</td>
    <td>${totalMarks}</td>
    <td>${totalObj}</td>
    </tr>
    
    <tr>
    <td>Percentage</td>
    <td colspan="2">${percentage.toFixed(3)}</td>
    </tr>
  
    <tr>
    <td>Grade</td>
    <td colspan="2">${grade}</td>
    </tr>

    </table> <br>
    `);
    
    
