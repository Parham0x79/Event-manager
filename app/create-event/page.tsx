"use client";

import { createEvent } from "@/lib/actions/createEvent.action";
import posthog from "posthog-js/dist/module.no-external";
import { useState } from "react";

const MAX_IMAGE_SIZE_BYTES = 900_000;

function CreateEventPage() {
  const [submitted, setSubmitted] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    overview: "",
    agenda: [""],
    tags: [""],
    venue: "",
    location: "",
    date: "",
    slug: "",
    time: "",
    mode: "",
    audience: "",
    organizer: "",
  });

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setErrorMessage("");
    if (!image) {
      setErrorMessage("Please choose an event cover image.");
      return;
    }

    try {
      const newEvent = await createEvent({ ...eventForm, image });

      if (newEvent.success) {
        setSubmitted(true);

        const { title, organizer } = eventForm;
        posthog.capture("event_created", { title, organizer });
      } else {
        setErrorMessage("We couldn't create your event. Please try again.");
        console.error("Event creation failed");

        posthog.captureException("Event creation failed");
      }
    } catch (error) {
      setErrorMessage("We couldn't submit your event. Please try again.");
      console.error("Event creation request failed", error);
      posthog.captureException(error);
    }
  };

  const parseList = (
    text: string,
    separator = /[\n\r,]+/,
  ): string[] => {
    return text
      .split(separator)
      .map((item) => item.trim()) // remove surrounding spaces/tabs from each item
      .map((item) =>
        item.replace(/\s*(?:etc\.?|and so on|and more)?\.{2,}$/i, "").trim(),
      ) // strip trailing "etc...", "...", "and so on..."
      .filter((item) => item.length > 0); // drop empty entries (from ",," or trailing separators)
  };

  return submitted ? (
    <div className="create-event-container">
      <div className="create-event-card">
        <div className="create-event-body">
          <section className="create-event-section">
            <p className="create-event-eyebrow mb-4 underline">
              Submission received
            </p>
            <h1>Thank you for sharing your event!</h1>
          </section>
        </div>
      </div>
    </div>
  ) : (
    <form id="create-event" onSubmit={handleSubmit}>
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
                    required
                    placeholder="e.g. Frontend Futures Meetup"
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="description">Short description</label>
                  <textarea
                    className="create-event-control"
                    id="description"
                    aria-label="short-description"
                    required
                    placeholder="What should people know about this event?"
                    rows={3}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="overview">Event overview</label>
                  <textarea
                    className="create-event-control"
                    id="overview"
                    required
                    placeholder="Share a little more about what attendees can expect."
                    rows={4}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        overview: e.target.value,
                      }))
                    }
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
                    required
                    onChange={(e) => {
                      const selectedImage = e.currentTarget.files?.[0] ?? null;
                      if (
                        selectedImage &&
                        selectedImage.size > MAX_IMAGE_SIZE_BYTES
                      ) {
                        setImage(null);
                        e.currentTarget.value = "";
                        setErrorMessage(
                          "Choose an image that is 900 KB or smaller.",
                        );
                        return;
                      }

                      setImage(selectedImage);
                      setErrorMessage("");
                    }}
                  />
                  <p className="create-event-hint">
                    Choose an image to use as the event banner (900 KB max).
                  </p>
                </div>

                <div className="create-event-field">
                  <label htmlFor="agenda">Agenda</label>
                  <textarea
                    className="create-event-control"
                    id="agenda"
                    required
                    placeholder={
                      "Welcome & introductions\nLightning talks\nOpen networking"
                    }
                    rows={4}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        agenda: parseList(e.target.value, /[\n\r]+/),
                      }))
                    }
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
                    required
                    placeholder="Frontend, JavaScript, Networking"
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        tags: parseList(e.target.value),
                      }))
                    }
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
                    required
                    placeholder="Venue name"
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        venue: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="location">City</label>
                  <input
                    className="create-event-control"
                    id="location"
                    required
                    placeholder="City, country"
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="date">Date</label>
                  <input
                    className="create-event-control"
                    id="date"
                    type="date"
                    required
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        date: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="time">Start time</label>
                  <input
                    className="create-event-control"
                    id="time"
                    type="time"
                    required
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        time: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="create-event-field">
                  <label htmlFor="mode">Event format</label>
                  <select
                    className="create-event-control"
                    id="mode"
                    defaultValue=""
                    required
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        mode: e.target.value,
                      }))
                    }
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
                    required
                    placeholder="e.g. Developers of all experience levels"
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        audience: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="create-event-field create-event-wide">
                  <label htmlFor="organizer">Organizer</label>
                  <input
                    className="create-event-control"
                    id="organizer"
                    required
                    placeholder="Person or organization hosting the event"
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        organizer: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </section>

            <div className="create-event-footer">
              <p>Add the details your attendees need to know.</p>
              {errorMessage && (
                <p className="create-event-hint" role="alert">
                  {errorMessage}
                </p>
              )}
              <button type="submit">Create event</button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default CreateEventPage;
