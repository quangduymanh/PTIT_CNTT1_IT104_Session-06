class Book {
    constructor(
        public id: number,
        public title: string,
        public author: string,
        public stock: number,
        public status: string
    ) {}
}

class Member {
    constructor(
        public id: number,
        public name: string,
        public contact: string,
        public lendedBooks: LendedBook[] = [],
        public status: string = "đang hoạt động"
    ) {}
}

class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: Date
    ) {}
}

class Library {
    books: Book[] = [];
    members: Member[] = [];
    addBook(book: Book): void {
        this.books.push(book);
        console.log(`Đã thêm sách: ${book.title} (ID: ${book.id})`);
    }

    showBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(
                `ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Tình trạng: ${b.status}`
            );
        });
    }

    addMember(member: Member): void {
        this.members.push(member);
        console.log(`Đã thêm thành viên: ${member.name} (ID: ${member.id})`);
    }
}

const library = new Library();

const book1 = new Book(1, "Lập trình TypeScript", "Nguyễn Văn Chương", 5, "có sẵn");
const book2 = new Book(2, "JavaScript Nâng Cao", "Trần Văn Bình", 2, "có sẵn");
const book3 = new Book(3, "Học OOP qua ví dụ", "Lê Văn Cường", 0, "hết hàng");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.showBooks();
