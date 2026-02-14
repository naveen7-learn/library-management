import React, { useState } from "react";

function App() {
  const [books, setBooks] = useState([
    { title: "Atomic Habits", author: "James Clear" },
    { title: "The Psychology of Money", author: "Morgan Housel" },
    { title: "Deep Work", author: "Cal Newport" },
    { title: "The Alchemist", author: "Paulo Coelho" },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" }
  ]);

  const [search, setSearch] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  const addBook = () => {
    if (newTitle && newAuthor) {
      setBooks([...books, { title: newTitle, author: newAuthor }]);
      setNewTitle("");
      setNewAuthor("");
    }
  };

  const removeBook = (index) => {
    setBooks(books.filter((_, i) => i !== index));
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">📚 Modern Library Management</h1>

      <input
        className="search"
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="form">
        <input
          type="text"
          placeholder="Book Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author Name"
          value={newAuthor}
          onChange={(e) => setNewAuthor(e.target.value)}
        />

        <button onClick={addBook}>Add Book</button>
      </div>

      <div className="book-grid">
        {filteredBooks.map((book, index) => (
          <div className="book-card" key={index}>
            <h3>{book.title}</h3>
            <p>by {book.author}</p>
            <button className="remove" onClick={() => removeBook(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
