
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


        // QUESTION 1: Filter books by Fantasy genre

        const fantasyBooks = books.filter(book => book.genre === "Fantasy");

        console.log("Fantasy Books:", fantasyBooks);


        // QUESTION 2: Sort books by rating, highest first

        const sortedBooks = [...books].sort((a, b) => b.rating - a.rating);

        console.log("Books sorted by rating:", sortedBooks);


        // QUESTION 3: Find the first book published before 1950

        const oldBook = books.find(book => book.year < 1950);

        console.log("First book published before 1950:", oldBook);


        // QUESTION 4: Calculate the average number of pages

        const totalPages = books.reduce((total, book) => {
            return total + book.pages;
        }, 0);

        const averagePages = (totalPages / books.length).toFixed(1);

        console.log("Average number of pages:", averagePages);


        // QUESTION 5: Add authorName to each book

        const booksWithAuthors = books.map(book => {
            const author = authors.find(author => author.id === book.authorId);

            return {
                ...book,
                authorName: author.name
            };
        });

        console.log("Books with author names:", booksWithAuthors);


        // QUESTION 6: Find author with ID 6 and list their books

        const selectedAuthor = authors.find(author => author.id === 6);

        const authorsBooks = books.filter(book => book.authorId === 6);

        console.log("Selected author:", selectedAuthor.name);
        console.log("Books written by author:", authorsBooks.map(book => book.title));


        // QUESTION 7: Find loans belonging to member ID 1

        const memberLoans = loans.filter(loan => loan.memberId === 1);

        console.log("Number of books borrowed:", memberLoans.length);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

manipulateData();
