"use strict";
class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    getBookById(id) {
        return this.books.find((book) => book.id === id);
    }
    removeBook(id) {
        this.books = this.books.filter((book) => book.id !== id);
    }
    updateBook(id, newBook) {
        const index = this.books.findIndex((book) => book.id === id);
        if (index !== -1) {
            this.books[index] = Object.assign(Object.assign({}, newBook), { id }); // Clone lại đối tượng
        }
    }
    listBooks() {
        return this.books;
    }
    findBooksByTitleOrAuthor(searchTerm) {
        return this.books.filter((book) => {
            var _a, _b;
            return ((_a = book.title) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(searchTerm.toLocaleLowerCase())) ||
                ((_b = book.author) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(searchTerm.toLocaleLowerCase()));
        });
    }
    getTotalBooks() {
        return this.books.length;
    }
    findBooksByYear(year) {
        return this.books.filter((book) => book.year === year);
    }
}
const library = new Library();
const book1 = new Book(1, "Sách 1", "Nguyễn Văn A", 2020);
const book2 = new Book(2, "Sách 2", "Nguyễn Văn B", 2020);
const book3 = new Book(3, "Sách 3", "Nguyễn Văn C", 2025);
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
console.log("Danh sách các cuốn sách có trong thư viện: ", library.listBooks());
console.log("Cuốn sách có id = 1: ", library.getBookById(1));
const updateBookDto = {
    title: "Sách 4",
    author: "Lê Văn A",
    year: 2000,
};
// Cập nhật thông tin sách
library.updateBook(2, updateBookDto);
console.log("Cuốn sách có id = 2 sau khi cập nhật ", library.getBookById(2));
