abstract class Shape {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    public getName(): string {
        return this.name;
    }

    public abstract getSize(): void;
}

class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }

    public getSize(): void {
        console.log(`Chieu rong: ${this.width}, Chieu cao: ${this.height}`);
    }
}

const rect = new Rectangle("Hinh chu nhat", 10, 20);
console.log("Ten hinh: " + rect.getName());
rect.getSize();
