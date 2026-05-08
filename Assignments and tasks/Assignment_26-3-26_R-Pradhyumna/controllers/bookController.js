// In-memory mock data
let books = [
  { id: 1, title: "1984", genre: "Dystopian", authorId: 1 },
  { id: 2, title: "Animal Farm", genre: "Political Satire", authorId: 1 },
  { id: 3, title: "Dune", genre: "Sci-Fi", authorId: 2 },
];

export const getAllBooks = (req, res) => {
  res.status(200).json({ success: true, data: books });
};

export const getBookById = (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  res.status(200).json({ success: true, data: book });
};

export const createBook = (req, res) => {
  const { title, genre, authorId } = req.body;

  if (!title || !genre || !authorId) {
    return res.status(400).json({
      success: false,
      message: "Please provide title, genre, and authorId",
    });
  }

  const newBook = {
    id: books.length + 1,
    title,
    genre,
    authorId,
  };

  books.push(newBook);
  res.status(201).json({ success: true, data: newBook });
};
