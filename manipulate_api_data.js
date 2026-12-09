
const urlLink = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function manipulateData() {
    try {
        // Fetch the API data
        const response = await fetch(urlLink);

        if (!response.ok) {
            throw new Error("Something went wrong with the request!");
        }

        const data = await response.json();

        const books = data.books;
        const authors = data.authors;
        const loans = data.loans;


// TODO: Fetch all books and use filter() to keep only the Fantasy books

const fantasyBooks = books.filter(book => book.genre === "Fantasy");

console.log("Fantasy Books:", fantasyBooks);

// TODO: Use sort() to order the books by rating, highest first

const sortedBooks = [...books].sort((a, b) => b.rating - a.rating);

console.log("Books sorted by rating:", sortedBooks);

// TODO: Use find() to get the first book published before 1950

const oldBook = books.find(book => book.year < 1950);

console.log("First book published before 1950:", oldBook);

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
        
const totalPages = books.reduce((total, book) => {
    return total + book.pages;
    }, 0);

const averagePages = (totalPages / books.length).toFixed(1);

console.log("Average number of pages:", averagePages);

// TODO: Fetch the authors and add an authorName property to each book using its authorId

const booksWithAuthors = books.map(book => {
const author = authors.find(author => author.id === book.authorId);
    return {
            ...book,
            authorName: author.name
            };
        });
console.log("Books with author names:", booksWithAuthors);

// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote

const selectedAuthor = authors.find(author => author.id === 6);

const authorsBooks = books.filter(book => book.authorId === 6);

console.log("Selected author:", selectedAuthor.name);
console.log("Books written by author:", authorsBooks.map(book => book.title));

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed

const memberLoans = loans.filter(loan => loan.memberId === 1);

console.log("Number of books borrowed:", memberLoans.length);
    } catch (error) {
        console.log("Error:", error.message);
    }
}
manipulateData();
