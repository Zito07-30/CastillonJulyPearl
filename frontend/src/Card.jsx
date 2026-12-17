import './Card.css'

function Card(props) {
  const book = props.book
  const isAvailable = book.availableCopies > 0
  const status = isAvailable ? 'Available' : 'Out of stock'

  if (props.filter !== 'All' && props.filter !== status) {
    return null
  }

  return (
    <div className="book-card">
      <h2>{book.title}</h2>
      <p>Book ID: {book.id}</p>
      <p>{book.availableCopies} of {book.totalCopies} copies available</p>
      <p className={isAvailable ? 'available' : 'out-of-stock'}>{status}</p>

      <button onClick={() => props.onBorrow(book)}>Borrow</button>
      <button onClick={() => props.onReturn(book)}>Return</button>
    </div>
  )
}

export default Card
