enum StudentStatus {
    Active = "Active",
    Academic_Leave = "Academic_Leave",
    Graduated = "Graduated",
    Expelled = "Expelled"
}

enum CourseType {
    Mandatory = "Mandatory",
    Optional = "Optional",
    Special = "Special"
}

enum Semester {
    First = "First",
    Second = "Second"
}

enum Grade {
    Excellent = 5,
    Good = 4,
    Satisfactory = 3,
    Unsatisfactory = 2
}

enum Faculty {
    Computer_Science = "Computer_Science",
    Economics = "Economics",
    Law = "Law",
    Engineering = "Engineering"
}

interface Student {
    id: number;
    fullName: string;
    faculty: Faculty;
    year: number;
    status: StudentStatus;
    enrollmentDate: Date;
    groupNumber: string;
}

interface Course {
    id: number;
    name: string;
    type: CourseType;
    credits: number;
    semester: Semester;
    faculty: Faculty;
    maxStudents: number;
}

interface GradeEntry {
    studentId: number;
    courseId: number;
    grade: Grade; 
    date: Date;
    semester: Semester;
}

interface Registration {
    studentId: number;
    courseId: number;
}


class UniversityManagementSystem {
    private students: Student[] = [];
    private courses: Course[] = [];
    private grades: GradeEntry[] = [];
    private registrations: Registration[] = [];
    private currentStudentId = 1;
    private currentCourseId = 1;

    addCourse(course: Omit<Course, "id">): Course {
        const newCourse: Course = { ...course, id: this.currentCourseId++ };
        this.courses.push(newCourse);
        return newCourse;
    }

    enrollStudent(studentInfo: Omit<Student, "id">): Student {
        const newStudent: Student = {
            ...studentInfo,
            id: this.currentStudentId++
        };
        this.students.push(newStudent);
        console.log(`Студента ${newStudent.fullName} зараховано на факультет ${newStudent.faculty}.`);
        return newStudent;
    }

    registerForCourse(studentId: number, courseId: number): void {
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

    setGrade(studentId: number, courseId: number, grade: Grade): void {
        const isRegistered = this.registrations.find(r => r.studentId === studentId && r.courseId === courseId);
        
        if (!isRegistered) {
            console.error(`Помилка: Неможливо поставити оцінку. Студент не зареєстрований на курс ID: ${courseId}.`);
            return;
        }

        const course = this.courses.find(c => c.id === courseId);
        if (!course) return;

        const newGrade: GradeEntry = {
            studentId,
            courseId,
            grade,
            date: new Date(),
            semester: course.semester
        };

        this.grades.push(newGrade);
        console.log(`Оцінка ${grade} поставлена студенту ID:${studentId} за курс "${course.name}".`);
    }

    updateStudentStatus(studentId: number, newStatus: StudentStatus): void {
        const student = this.students.find(s => s.id === studentId);
        if (student) {
            if (student.status === StudentStatus.Expelled && newStatus === StudentStatus.Active) {
                console.warn(`Увага: Відновлення відрахованого студента ${student.fullName} потребує дозволу деканату.`);
            }
            student.status = newStatus;
            console.log(`Статус студента ${student.fullName} оновлено на: ${newStatus}`);
        } else {
            console.error("Студента не знайдено.");
        }
    }

    getStudentsByFaculty(faculty: Faculty): Student[] {
        return this.students.filter(s => s.faculty === faculty);
    }
    getStudentGrades(studentId: number): GradeEntry[] {
        return this.grades.filter(g => g.studentId === studentId);
    }

    getAvailableCourses(faculty: Faculty, semester: Semester): Course[] {
        return this.courses.filter(c => c.faculty === faculty && c.semester === semester);
    }

    calculateAverageGrade(studentId: number): number {
        const studentGrades = this.getStudentGrades(studentId);
        if (studentGrades.length === 0) return 0;

        const sum = studentGrades.reduce((acc, curr) => acc + curr.grade, 0);
        return parseFloat((sum / studentGrades.length).toFixed(2));
    }

    getTopStudentsByFaculty(faculty: Faculty): Student[] {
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