class Book {
  id?: number;
  title?: string;
  author?: string;
  year?: number;

  constructor(id: number, title: string, author: string, year: number) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
  }
}

class Library<T> {
  private books: T[] = [];

  addBook(book: T): void {
    this.books.push(book);
  }

  getBookById(id: number): T | undefined {
    return this.books.find((book: T) => (book as Book).id === id);
  }

  removeBook(id: number) {
    this.books = this.books.filter((book: T) => (book as Book).id !== id);
  }

  updateBook(id: number | string, newBook: T) {
    const index = this.books.findIndex((book: T) => (book as Book).id === id);

    if (index !== -1) {
      this.books[index] = { ...newBook, id }; // Clone lại đối tượng
    }
  }

  listBooks(): T[] {
    return this.books;
  }

  findBooksByTitleOrAuthor(searchTerm: string): T[] {
    return this.books.filter(
      (book: T) =>
        (book as Book).title
          ?.toLowerCase()
          .includes(searchTerm.toLocaleLowerCase()) ||
        (book as Book).author
          ?.toLowerCase()
          .includes(searchTerm.toLocaleLowerCase())
    );
  }

  getTotalBooks(): number {
    return this.books.length;
  }

  findBooksByYear(year: number): T[] {
    return this.books.filter((book: T) => (book as Book).year === year);
  }
}

const library = new Library<Book>();

const book1 = new Book(1, "Sách 1", "Nguyễn Văn A", 2020);
const book2 = new Book(2, "Sách 2", "Nguyễn Văn B", 2020);
const book3 = new Book(3, "Sách 3", "Nguyễn Văn C", 2025);

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log("Danh sách các cuốn sách có trong thư viện: ", library.listBooks());
console.log("Cuốn sách có id = 1: ", library.getBookById(1));

const updateBookDto: Omit<Book, "id"> = {
  title: "Sách 4",
  author: "Lê Văn A",
  year: 2000,
};

// Cập nhật thông tin sách
library.updateBook(2, updateBookDto);

console.log("Cuốn sách có id = 2 sau khi cập nhật ", library.getBookById(2));
