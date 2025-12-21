"use strict";
var StudentStatus;
(function (StudentStatus) {
    StudentStatus["Active"] = "Active";
    StudentStatus["Academic_Leave"] = "Academic_Leave";
    StudentStatus["Graduated"] = "Graduated";
    StudentStatus["Expelled"] = "Expelled";
})(StudentStatus || (StudentStatus = {}));
var CourseType;
(function (CourseType) {
    CourseType["Mandatory"] = "Mandatory";
    CourseType["Optional"] = "Optional";
    CourseType["Special"] = "Special";
})(CourseType || (CourseType = {}));
var Semester;
(function (Semester) {
    Semester["First"] = "First";
    Semester["Second"] = "Second";
})(Semester || (Semester = {}));
var Grade;
(function (Grade) {
    Grade[Grade["Excellent"] = 5] = "Excellent";
    Grade[Grade["Good"] = 4] = "Good";
    Grade[Grade["Satisfactory"] = 3] = "Satisfactory";
    Grade[Grade["Unsatisfactory"] = 2] = "Unsatisfactory";
})(Grade || (Grade = {}));
var Faculty;
(function (Faculty) {
    Faculty["Computer_Science"] = "Computer_Science";
    Faculty["Economics"] = "Economics";
    Faculty["Law"] = "Law";
    Faculty["Engineering"] = "Engineering";
})(Faculty || (Faculty = {}));
class UniversityManagementSystem {
    constructor() {
        this.students = [];
        this.courses = [];
        this.grades = [];
        this.registrations = [];
        this.currentStudentId = 1;
        this.currentCourseId = 1;
    }
    addCourse(course) {
        const newCourse = Object.assign(Object.assign({}, course), { id: this.currentCourseId++ });
        this.courses.push(newCourse);
        return newCourse;
    }
    enrollStudent(studentInfo) {
        const newStudent = Object.assign(Object.assign({}, studentInfo), { id: this.currentStudentId++ });
        this.students.push(newStudent);
        console.log(`Студента ${newStudent.fullName} зараховано на факультет ${newStudent.faculty}.`);
        return newStudent;
    }
    registerForCourse(studentId, courseId) {
        const student = this.students.find(s => s.id === studentId);
        const course = this.courses.find(c => c.id === courseId);
        if (!student || !course) {
            console.error("Помилка реєстрації: Студента або курс не знайдено.");
            return;
        }
        if (course.type === CourseType.Mandatory && student.faculty !== course.faculty) {
            console.error(`Помилка: Курс "${course.name}" доступний лише для факультету ${course.faculty}.`);
            return;
        }
        const currentRegistrations = this.registrations.filter(r => r.courseId === courseId).length;
        if (currentRegistrations >= course.maxStudents) {
            console.error(`Помилка: На курсі "${course.name}" немає вільних місць.`);
            return;
        }
        const alreadyRegistered = this.registrations.find(r => r.courseId === courseId && r.studentId === studentId);
        if (alreadyRegistered) {
            console.log(`Студент вже зареєстрований на курс "${course.name}".`);
            return;
        }
        this.registrations.push({ studentId, courseId });
        console.log(`Студент ${student.fullName} успішно зареєстрований на курс "${course.name}".`);
    }
    setGrade(studentId, courseId, grade) {
        const isRegistered = this.registrations.find(r => r.studentId === studentId && r.courseId === courseId);
        if (!isRegistered) {
            console.error(`Помилка: Неможливо поставити оцінку. Студент не зареєстрований на курс ID: ${courseId}.`);
            return;
        }
        const course = this.courses.find(c => c.id === courseId);
        if (!course)
            return;
        const newGrade = {
            studentId,
            courseId,
            grade,
            date: new Date(),
            semester: course.semester
        };
        this.grades.push(newGrade);
        console.log(`Оцінка ${grade} поставлена студенту ID:${studentId} за курс "${course.name}".`);
    }
    updateStudentStatus(studentId, newStatus) {
        const student = this.students.find(s => s.id === studentId);
        if (student) {
            if (student.status === StudentStatus.Expelled && newStatus === StudentStatus.Active) {
                console.warn(`Увага: Відновлення відрахованого студента ${student.fullName} потребує дозволу деканату.`);
            }
            student.status = newStatus;
            console.log(`Статус студента ${student.fullName} оновлено на: ${newStatus}`);
        }
        else {
            console.error("Студента не знайдено.");
        }
    }
    getStudentsByFaculty(faculty) {
        return this.students.filter(s => s.faculty === faculty);
    }
    getStudentGrades(studentId) {
        return this.grades.filter(g => g.studentId === studentId);
    }
    getAvailableCourses(faculty, semester) {
        return this.courses.filter(c => c.faculty === faculty && c.semester === semester);
    }
    calculateAverageGrade(studentId) {
        const studentGrades = this.getStudentGrades(studentId);
        if (studentGrades.length === 0)
            return 0;
        const sum = studentGrades.reduce((acc, curr) => acc + curr.grade, 0);
        return parseFloat((sum / studentGrades.length).toFixed(2));
    }
    getTopStudentsByFaculty(faculty) {
        const facultyStudents = this.getStudentsByFaculty(faculty);
        return facultyStudents.filter(student => {
            const avg = this.calculateAverageGrade(student.id);
            return avg >= 4.5;
        });
    }
}
console.log("--- START SYSTEM ---");
const system = new UniversityManagementSystem();
const courseJS = system.addCourse({
    name: "TypeScript Basics",
    type: CourseType.Mandatory,
    credits: 5,
    semester: Semester.First,
    faculty: Faculty.Computer_Science,
    maxStudents: 2
});
const courseEcon = system.addCourse({
    name: "Macroeconomics",
    type: CourseType.Mandatory,
    credits: 4,
    semester: Semester.First,
    faculty: Faculty.Economics,
    maxStudents: 30
});
const student1 = system.enrollStudent({
    fullName: "Klim Griazin",
    faculty: Faculty.Computer_Science,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date(),
    groupNumber: "CS-101"
});
const student2 = system.enrollStudent({
    fullName: "Ivan Petrenko",
    faculty: Faculty.Computer_Science,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date(),
    groupNumber: "CS-101"
});
const studentEcon = system.enrollStudent({
    fullName: "Maria Sydorova",
    faculty: Faculty.Economics,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date(),
    groupNumber: "EC-101"
});
console.log("\n--- REGISTRATION ---");
// 3. Реєстрація на курси
system.registerForCourse(student1.id, courseJS.id);
system.registerForCourse(student2.id, courseJS.id);
const student3 = system.enrollStudent({
    fullName: "Alex Test",
    faculty: Faculty.Computer_Science,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date(),
    groupNumber: "CS-101"
});
system.registerForCourse(student3.id, courseJS.id);
system.registerForCourse(student1.id, courseEcon.id);
console.log("\n--- GRADING ---");
system.setGrade(student1.id, courseJS.id, Grade.Excellent);
system.setGrade(student2.id, courseJS.id, Grade.Good);
system.setGrade(student3.id, courseJS.id, Grade.Satisfactory);
console.log("\n--- STATISTICS ---");
console.log(`Середній бал ${student1.fullName}:`, system.calculateAverageGrade(student1.id));
console.log(`Середній бал ${student2.fullName}:`, system.calculateAverageGrade(student2.id));
const topStudents = system.getTopStudentsByFaculty(Faculty.Computer_Science);
console.log("Відмінники Computer Science:", topStudents.map(s => s.fullName));
system.updateStudentStatus(student2.id, StudentStatus.Academic_Leave);
