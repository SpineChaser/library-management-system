
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList()

  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="section-label">YOUR COLLECTION</span>
        <h1>My Reading List</h1>
        <p>
          Keep track of the books you want to read.
        </p>
      </section>

      {readingList.length === 0 ? (
        <section className="empty-reading-list">
          <h2>Your reading list is empty</h2>
          <p>Add books from the library catalogue to see them here.</p>
          <Link to="/">Browse books</Link>
        </section>
      ) : (
        <section className="reading-list-section">
          <div className="reading-list-heading">
            <p>
              {readingList.length}{' '}
              {readingList.length === 1 ? 'book' : 'books'} saved
            </p>

            <button
              type="button"
              onClick={clearList}
              className="clear-reading-list-button"
            >
              Clear reading list
            </button>
          </div>

          <div className="book-grid">
            {readingList.map((book) => (
              <article className="book-card" key={book.id}>
                <div className="book-cover">
                  <span>
                    {book.title?.charAt(0).toUpperCase() || 'B'}
                  </span>
                  <small>LIBRARY COLLECTION</small>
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

                  <Link to={`/books/${book.id}`}>
                    View book details →
                  </Link>

                  <button
                    type="button"
                    className="reading-list-button"
                    onClick={() => removeBook(book.id)}
                  >
                    Remove from Reading List
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

export default ReadingListPage
