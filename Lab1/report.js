import { students } from "./data.js";
const withStatus = (students) => 
{
    const studentsWG = [];
        for (const student of students)
        {
        const studentWG = {...student,status: student.grade > 55 ? "pass" : "fail",};
        studentsWG.push(studentWG);
        }
        return studentsWG;
};
export default withStatus;
