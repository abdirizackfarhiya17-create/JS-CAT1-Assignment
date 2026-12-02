//JS CAT 1
 // QUESTION 2: STUDENT MARKS ANALYSER

 // STUDENT DATA
 const students = [
     { name: "Amina", marks: [78, 85, 90] },
     { name: "Brian", marks: [55, 60, 48] },
     { name: "Chebet", marks: [92, 88, 95] },
     { name: "David", marks: [40, 35, 50] },
     { name: "Esther", marks: [70, 68, 75] }
 ];

 // QUESTION 2 (a): AVERAGE MARKS

 function averageMarks(marks) {
     if (marks.length === 0) {
         return 0;
     }

     let total = marks.reduce(function(sum, mark) {
         return sum + mark;
     }, 0);

     let average = total / marks.length;

     return Number(average.toFixed(1));
 }

 console.log("= QUESTION 2(a) ==");
 console.log("Average of Amina's marks:");
 console.log(averageMarks([78, 85, 90]));
 console.log("Empty array:");
 console.log(averageMarks([]));


 // QUESTION 2 (b): GET STUDENT AVERAGES

 function getStudentAverages(studentList) {
     return studentList.map(function(student) {
         return {
             name: student.name,
             average: averageMarks(student.marks)
         };
     });
 }

 console.log("=== QUESTION 2(b)=== ");
 console.log("Student names and their averages:");
 console.table(getStudentAverages(students));


 // QUESTION 2 (c): GET PASSED STUDENTS

 function getPassed(studentList, passMark) {
     return studentList
         .filter(function(student) {
             return averageMarks(student.marks) >= passMark;
         })
         .map(function(student) {
             return student.name;
         });
 }

 console.log("== QUESTION 2(c)==");
 console.log("Students who passed:");
 console.log(getPassed(students, 50));


 // QUESTION 2 (d): FIND TOP STUDENT

 function findTopStudent(studentList) {
     if (studentList.length === 0) {
         return null;
     }

     let topStudent = studentList[0];

     for (let student of studentList) {
         if (averageMarks(student.marks) >
             averageMarks(topStudent.marks)) {
             topStudent = student;
         }
     }

     return {
         name: topStudent.name,
         average: averageMarks(topStudent.marks)
     };
 }
 console.log("== QUESTION 2(d) ==");
 console.log("Student with the highest average:");
 console.log(findTopStudent(students));


 // QUESTION 2 (e): GROUP STUDENTS BY GRADE

 function groupByGrade(studentList) {
     let grades = {
         A: [],
         B: [],
         C: [],
         F: []
     };

     studentList.forEach(function(student) {
         let average = averageMarks(student.marks);

         if (average >= 80) {
             grades.A.push(student.name);
         }
         else if (average >= 65) {
             grades.B.push(student.name);
         }
         else if (average >= 50) {
             grades.C.push(student.name);
         }
         else {
             grades.F.push(student.name);
         }
     });
       return grades;
 }
 console.log("==QUESTION 2(e) ===");
 console.log("Students grouped by grade:");
 console.log(groupByGrade(students));

 
   

