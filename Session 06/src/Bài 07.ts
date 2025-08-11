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

    setName(newName: string): void {
        this.name = newName;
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

    removeStudent(id: number): void {
        const index = this.students.findIndex(s => s.getId() === id);
        if (index !== -1) {
            const removed = this.students.splice(index, 1)[0];
            allStudents.push(removed);
            console.log(`Đã xóa học sinh ID: ${id} (${removed.getName()}) khỏi lớp`);
        } else {
            console.log(`Không tìm thấy học sinh ID: ${id} để xóa`);
        }
    }

    editStudent(id: number, newName: string): void {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            student.setName(newName);
            console.log(`Đã sửa tên học sinh ID: ${id} thành "${newName}"`);
        } else {
            console.log(`Không tìm thấy học sinh ID: ${id} để sửa`);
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

console.log("\nTrước khi thay đổi");
classA.showStudents();
classB.showStudents();

console.log("\nXóa học sinh ID=2 khỏi lớp A");
classA.removeStudent(2);
classA.showStudents();

console.log("\nSửa tên học sinh ID=3 trong lớp A");
classA.editStudent(3, "Tuấn VIP");
classA.showStudents();

console.log("\nDanh sách allStudents");
allStudents.forEach(s => {
    console.log(`ID: ${s.getId()}, Name: ${s.getName()}`);
});
