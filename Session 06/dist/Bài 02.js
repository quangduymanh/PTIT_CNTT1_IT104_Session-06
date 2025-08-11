"use strict";
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loai cong viec: ${this.type}`);
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
    }
    calculateSalary() {
        return 10000000;
    }
}
class ParttimeJob extends Job {
    constructor(workingHour) {
        super("Parttime");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return this.workingHour * 30000;
    }
}
const fulltime = new FulltimeJob();
const parttime = new ParttimeJob(80);
fulltime.printType();
console.log(`Luong: ${fulltime.calculateSalary().toLocaleString()} VND`);
parttime.printType();
console.log(`Luong: ${parttime.calculateSalary().toLocaleString()} VND`);
