"use strict";
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, lendedBooks = [], status = "đang hoạt động") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks;
        this.status = status;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
        console.log(`Đã thêm sách: ${book.title} (ID: ${book.id})`);
    }
    showBooks() {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(`ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Tình trạng: ${b.status}`);
        });
    }
    addMember(member) {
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
