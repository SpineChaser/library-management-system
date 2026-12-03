
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function BookCard({ book }) {
  const [imageFailed, setImageFailed] = useState(false)

  const { readingList, addBook, removeBook } = useReadingList()

  const isInReadingList = readingList.some(
    (item) => item.id === book.id,
  )

  const coverUrl = book.isbn
    ? `https://covers.openlibrary.org/b/isbn/${encodeURIComponent(book.isbn)}-M.jpg?default=false`
    : null

  function handleReadingListClick() {
    if (isInReadingList) {
      removeBook(book.id)
    } else {
      addBook(book)
    }
  }

  return (
    <article className="book-card">
      <div className="book-cover">
        {coverUrl && !imageFailed ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <>
            <span>
              {book.title?.charAt(0).toUpperCase() || 'B'}
            </span>
            <small>LIBRARY COLLECTION</small>
          </>
        )}
      </div>

      <div className="book-card-content">
        <span className="book-genre">
          {book.genre?.name || 'General'}
        </span>

        <h3>{book.title}</h3>

        <p>
          <strong>Author:</strong> {book.author}
        </p>

        <p>
          <strong>ISBN:</strong> {book.isbn || 'Not available'}
        </p>

        <button
          type="button"
          className="reading-list-button"
          onClick={handleReadingListClick}
          aria-pressed={isInReadingList}
        >
          {isInReadingList
            ? 'Remove from Reading List'
            : 'Add to Reading List'}
        </button>

        <Link to={`/books/${book.id}`}>
          View book details →
        </Link>
      </div>
    </article>
  )
}

export default BookCard
