import React, { useState, useEffect } from 'react';

const initialBooks = [
  { id: 1, title: 'Война и мир', author: 'Л.Н. Толстой', description: '', read: false },
  { id: 2, title: 'Преступление и наказание', author: 'Ф.М. Достоевский', description: '', read: false },
  { id: 3, title: 'Отцы и дети', author: 'И.С. Тургенев', description: '', read: false },
  { id: 4, title: 'Капитанская дочка', author: 'А.С. Пушкин', description: '', read: false },
  { id: 5, title: 'Судьба человека', author: 'М.А. Шолохов', description: '', read: false },
];

const ReadingList = () => {
  const [books, setBooks] = useState([]);
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookAuthor, setNewBookAuthor] = useState('');

  useEffect(() => {
    const storedBooks = localStorage.getItem('books');
    if (storedBooks) {
      setBooks(JSON.parse(storedBooks));
    } else {
      setBooks(initialBooks);
    }
  }, []);

  useEffect(() => {
    if (books.length > 0) {
        localStorage.setItem('books', JSON.stringify(books));
    }
  }, [books]);

  const handleToggleRead = (id) => {
    const newBooks = books.map(book =>
      book.id === id ? { ...book, read: !book.read } : book
    );
    setBooks(newBooks);
  };

  const handleDescriptionChange = (id, description) => {
    const newBooks = books.map(book =>
      book.id === id ? { ...book, description } : book
    );
    setBooks(newBooks);
  };
  
  const handleAddBook = (e) => {
    e.preventDefault();
    if (!newBookTitle.trim() || !newBookAuthor.trim()) return;
    const newBook = {
      id: Date.now(),
      title: newBookTitle,
      author: newBookAuthor,
      description: '',
      read: false,
    };
    setBooks([...books, newBook]);
    setNewBookTitle('');
    setNewBookAuthor('');
  };

  return (
    <div>
      <h2>📚 Список литературы</h2>
      
      {books.map(book => (
        <div key={book.id} className="card border-secondary mb-3">
          <div className="card-body">
            <div className="d-flex justify-content-between">
                <h5 className="card-title">{book.title}</h5>
                <div className="form-check">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id={`book-${book.id}`}
                        checked={book.read}
                        onChange={() => handleToggleRead(book.id)}
                    />
                    <label className="form-check-label" htmlFor={`book-${book.id}`}>
                        Прочитано
                    </label>
                </div>
            </div>
            <h6 className="card-subtitle mb-2 text-muted">{book.author}</h6>
            
            <textarea
              className="form-control form-control-sm mt-2"
              placeholder="Добавьте ссылки или заметки..."
              value={book.description}
              onChange={(e) => handleDescriptionChange(book.id, e.target.value)}
              rows="2"
            />
          </div>
        </div>
      ))}

      <div className="card border-primary mt-4">
        <div className="card-header">Добавить новую книгу</div>
        <div className="card-body">
            <form onSubmit={handleAddBook}>
                <div className="mb-3">
                    <input 
                        type="text"
                        className="form-control"
                        placeholder="Название произведения"
                        value={newBookTitle}
                        onChange={(e) => setNewBookTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <input 
                        type="text"
                        className="form-control"
                        placeholder="Автор"
                        value={newBookAuthor}
                        onChange={(e) => setNewBookAuthor(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Добавить</button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default ReadingList;
