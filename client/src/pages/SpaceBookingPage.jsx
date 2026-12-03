
import { useState } from 'react'

const STORAGE_KEY = 'librarySpaceBookings'

function getSavedBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function SpaceBookingPage() {
  const [bookings, setBookings] = useState(getSavedBookings)

  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
    setMessage('')
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setError('')

    if (formData.startTime >= formData.endTime) {
      setError('End time must be later than start time.')
      return
    }

    const newBooking = {
      id: Date.now(),
      ...formData,
    }

    const updatedBookings = [...bookings, newBooking]

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedBookings),
    )

    setBookings(updatedBookings)

    setMessage('Your booking has been saved on this device.')

    setFormData({
      space: '',
      date: '',
      startTime: '',
      endTime: '',
    })
  }

  function removeBooking(id) {
    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id,
    )

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedBookings),
    )

    setBookings(updatedBookings)
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="section-label">LIBRARY FACILITIES</span>
        <h1>Book a Study Space</h1>
        <p>Choose a library space and select your preferred date and time.</p>

        {error && <div className="auth-error" role="alert">{error}</div>}

        {message && <div className="booking-success" role="status">{message}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="space">Choose a space</label>
          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
          >
            <option value="">Select a space</option>
            <option value="Reading Room">Reading Room</option>
            <option value="Group Study Room">Group Study Room</option>
            <option value="Computer Lab">Computer Lab</option>
            <option value="Quiet Study Area">Quiet Study Area</option>
          </select>

          <label htmlFor="date">Booking date</label>
          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toLocaleDateString('en-CA')}
            required
          />

          <label htmlFor="startTime">Start time</label>
          <input
            id="startTime"
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />

          <label htmlFor="endTime">End time</label>
          <input
            id="endTime"
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Booking</button>
        </form>

        <section className="my-bookings">
          <h2>My Bookings</h2>

          {bookings.length === 0 ? (
            <p>You have no saved bookings yet.</p>
          ) : (
            bookings.map((booking) => (
              <article className="booking-item" key={booking.id}>
                <h3>{booking.space}</h3>
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Start:</strong> {booking.startTime}</p>
                <p><strong>End:</strong> {booking.endTime}</p>
                <button
                  type="button"
                  onClick={() => removeBooking(booking.id)}
                >
                  Remove booking
                </button>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  )
}

export default SpaceBookingPage
