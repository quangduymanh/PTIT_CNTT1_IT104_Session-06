// Method => Khi bạn biết chính xác logic cần thực hiện và muốn viết ngay trong lớp.
// Abstract method => Khi bạn chỉ muốn định nghĩa còn chi tiết cách làm sẽ do các lớp con quyết định.

// Abstract class định nghĩa khuôn mẫu
abstract class Animal {
    // Abstract method (không có body)
    abstract makeSound(): void;

    // Method thường (có body)
    move(): void {
        console.log("Moving along...");
    }
}

// Class con bắt buộc phải implement makeSound()
class Dog extends Animal {
    makeSound(): void {
        console.log("Woof! Woof!");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Meow!");
    }
}

// Sử dụng
const animals: Animal[] = [new Dog(), new Cat()];
animals.forEach(animal => {
    animal.makeSound(); // Gọi method đã override
    animal.move();      // Gọi method thường từ lớp cha
});
