// In-memory mock data
const authors = [
  { id: 1, name: "George Orwell", country: "UK" },
  { id: 2, name: "Frank Herbert", country: "USA" },
];

export const getAllAuthors = (req, res) => {
  res.status(200).json({ success: true, data: authors });
};

export const getAuthorById = (req, res) => {
  const authorId = parseInt(req.params.id);
  const author = authors.find((a) => a.id === authorId);

  if (!author) {
    return res
      .status(404)
      .json({ success: false, message: "Author not found" });
  }

  res.status(200).json({ success: true, data: author });
};
