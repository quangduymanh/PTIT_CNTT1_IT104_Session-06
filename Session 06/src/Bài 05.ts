interface changeSpeed {
    speedUp(amount: number): void;
    slowDown(amount: number): void;
    stop(): void;
}

class Vehicle implements changeSpeed {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        this.speed = initialSpeed;
    }

    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Tăng tốc lên ${this.speed} km/h`);
    }

    slowDown(amount: number): void {
        this.speed -= amount;
        if (this.speed < 0) this.speed = 0;
        console.log(`Giảm tốc xuống ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Dừng lại. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}

const myCar = new Vehicle();

myCar.speedUp(50);
myCar.slowDown(20);
myCar.stop();
