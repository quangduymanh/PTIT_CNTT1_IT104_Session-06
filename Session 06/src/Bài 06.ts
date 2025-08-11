class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }
}
let allStudents: Student[] = [];

class Classroom {
    students: Student[] = [];
    showStudents(): void {
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Name: ${s.getName()}`);
        });
    }
    addStudent(student: Student): void {
        this.students.push(student);
    }
    filterStudent(id: number): Student | undefined {
        return this.students.find(s => s.getId() === id);
    }
    addStudentInClass(id: number): void {
        const studentIndex = allStudents.findIndex(s => s.getId() === id);
        if (studentIndex !== -1) {
            this.students.push(allStudents[studentIndex]);
            allStudents.splice(studentIndex, 1);
        }
    }
}

allStudents.push(new Student(1, "Trang"));
allStudents.push(new Student(2, "Bềnh"));
allStudents.push(new Student(3, "Tuấn"));
allStudents.push(new Student(4, "Thành"));
allStudents.push(new Student(5, "Hòa"));
allStudents.push(new Student(6, "Lan"));

const classA = new Classroom();
const classB = new Classroom();

classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);

classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);

classA.showStudents();
classB.showStudents();
