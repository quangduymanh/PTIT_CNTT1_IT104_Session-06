abstract class Job {
    protected type: string;

    constructor(type: string) {
        this.type = type;
    }

    public printType(): void {
        console.log(`Loai cong viec: ${this.type}`);
    }

    public abstract calculateSalary(): number;
}

class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
    }

    public calculateSalary(): number {
        return 10000000;
    }
}

class ParttimeJob extends Job {
    private workingHour: number;

    constructor(workingHour: number) {
        super("Parttime");
        this.workingHour = workingHour;
    }

    public calculateSalary(): number {
        return this.workingHour * 30000;
    }
}

const fulltime = new FulltimeJob();
const parttime = new ParttimeJob(80);

fulltime.printType();
console.log(`Luong: ${fulltime.calculateSalary().toLocaleString()} VND`);

parttime.printType();
console.log(`Luong: ${parttime.calculateSalary().toLocaleString()} VND`);
