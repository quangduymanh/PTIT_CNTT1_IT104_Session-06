"use strict";
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
}
let allStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Name: ${s.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find(s => s.getId() === id);
    }
    addStudentInClass(id) {
        const studentIndex = allStudents.findIndex(s => s.getId() === id);
        if (studentIndex !== -1) {
            this.students.push(allStudents[studentIndex]);
            allStudents.splice(studentIndex, 1);
        }
    }
    removeStudent(id) {
        const index = this.students.findIndex(s => s.getId() === id);
        if (index !== -1) {
            const removed = this.students.splice(index, 1)[0];
            allStudents.push(removed);
            console.log(`Đã xóa học sinh ID: ${id} (${removed.getName()}) khỏi lớp`);
        }
        else {
            console.log(`Không tìm thấy học sinh ID: ${id} để xóa`);
        }
    }
    editStudent(id, newName) {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            student.setName(newName);
            console.log(`Đã sửa tên học sinh ID: ${id} thành "${newName}"`);
        }
        else {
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
