function CreateEvent() {
  return (
    <section id="create-event">
      <div className="create-event-container">
        <div className="create-event-header">
          <p className="create-event-eyebrow">Share it with the community</p>
          <h1>Create an event</h1>
          <p className="create-event-intro">
            Add the details below and bring your next developer gathering to
            life.
          </p>
        </div>

        <div className="create-event-card">
          <div className="create-event-body">
            <section className="create-event-section">
              <div className="create-event-section-heading">
                <p>01 / The basics</p>
                <h2>Event details</h2>
              </div>

              <div className="create-event-fields">
                <div className="create-event-field">
                  <label htmlFor="title">Event title</label>
                  <input
                    className="create-event-control"
                    id="title"
                    aria-label="title"
                    placeholder="e.g. Frontend Futures Meetup"
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="description">Short description</label>
                  <textarea
                    className="create-event-control"
                    id="description"
                    aria-label="short-description"
                    placeholder="What should people know about this event?"
                    rows={3}
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="overview">Event overview</label>
                  <textarea
                    className="create-event-control"
                    id="overview"
                    placeholder="Share a little more about what attendees can expect."
                    rows={4}
                  />
                </div>
              </div>
            </section>

            <section className="create-event-section create-event-divider">
              <div className="create-event-section-heading">
                <p>02 / Make it memorable</p>
                <h2>Visuals & agenda</h2>
              </div>

              <div className="create-event-fields">
                <div className="create-event-field">
                  <label htmlFor="image">Event cover image</label>
                  <input
                    className="create-event-control"
                    id="image"
                    type="file"
                    accept="image/*"
                  />
                  <p className="create-event-hint">
                    Choose an image to use as the event banner.
                  </p>
                </div>

                <div className="create-event-field">
                  <label htmlFor="agenda">Agenda</label>
                  <textarea
                    className="create-event-control"
                    id="agenda"
                    placeholder={
                      "Welcome & introductions\nLightning talks\nOpen networking"
                    }
                    rows={4}
                  />
                  <p className="create-event-hint">
                    Put each agenda item on a separate line.
                  </p>
                </div>

                <div className="create-event-field">
                  <label htmlFor="tags">Tags</label>
                  <input
                    className="create-event-control"
                    id="tags"
                    placeholder="Frontend, JavaScript, Networking"
                  />
                  <p className="create-event-hint">
                    Separate tags with commas.
                  </p>
                </div>
              </div>
            </section>

            <section className="create-event-section create-event-divider">
              <div className="create-event-section-heading">
                <p>03 / The where & when</p>
                <h2>Event logistics</h2>
              </div>

              <div className="create-event-grid">
                <div className="create-event-field">
                  <label htmlFor="venue">Venue</label>
                  <input
                    className="create-event-control"
                    id="venue"
                    placeholder="Venue name"
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="location">City</label>
                  <input
                    className="create-event-control"
                    id="location"
                    placeholder="City, country"
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="date">Date</label>
                  <input
                    className="create-event-control"
                    id="date"
                    type="date"
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="time">Start time</label>
                  <input
                    className="create-event-control"
                    id="time"
                    type="time"
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="mode">Event format</label>
                  <select
                    className="create-event-control"
                    id="mode"
                    defaultValue=""
                  >
                    <option disabled value="">
                      Choose a format
                    </option>
                    <option value="In-person">In-person</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>

                <div className="create-event-field">
                  <label htmlFor="audience">Who should attend?</label>
                  <input
                    className="create-event-control"
                    id="audience"
                    placeholder="e.g. Developers of all experience levels"
                  />
                </div>

                <div className="create-event-field create-event-wide">
                  <label htmlFor="organizer">Organizer</label>
                  <input
                    className="create-event-control"
                    id="organizer"
                    placeholder="Person or organization hosting the event"
                  />
                </div>
              </div>
            </section>

            <div className="create-event-footer">
              <p>Add the details your attendees need to know.</p>
              <button type="button">Create event</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreateEvent;
