import { students } from "./data.js";
import withStatus from "./report.js";

const output = withStatus(students); 
const result =({ name, status }) => `${name} - ${status}`;

for (const student of output) 
  console.log(result(student));


//2nd bonus: to restore and discard changes we need to use git restore <file name> 