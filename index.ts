import { Temporal } from "@js-temporal/polyfill"; 
import { Student, isStudent, parseStudent } from "./models/student.model";

function processStudent(raw: unknown) {
  if (isStudent(raw)) {
    const gpaDisplay =
      raw.gpa?.toFixed(2) ??
      "Not yet graded";

      console.log(
      `Student ${raw.name} GPA: ${gpaDisplay}`
    );

    } else {
    console.error(
      "Invalid student data received"
    );
}
}

const student: Student = {
  id: "STU-001",
  name: "Hana",
  enrollmentDate: Temporal.Now.instant()
};

//student.id = "STU-999"; checking compiler
//console.log(student.gpa.toFixed(2)); // checking compiler
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");


//Test 1
processStudent({
  id: "STU-001",
  name: "Hana",
  gpa: 3.7,
  //enrollmentDate: Temporal.Now.instant() //  later for enrollment
});


//Test 2
processStudent(42);

console.log(parseStudent({ id: "STU-001", name: "Hana" }));
//parseStudent({ id: 42, name: "Test" });




