"use client";

import { bookEvent } from "@/lib/actions/booking.actions";
import posthog from "posthog-js/dist/module.no-external";
import { useState } from "react";

function BookEvent({ eventID, slug }: { eventID: string; slug: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const result = await bookEvent({ eventID, email });

    if (result.success) {
      setSubmitted(true);

      posthog.capture("event_booked", { eventID, slug, email });
    } else {
      console.error("Booking event failed");

      posthog.captureException("Booking creation Failed");
    }
  };

  return (
    <div id="book-event">
      {submitted ? (
        <p className="text-lg italic">Thank you for signing up!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              value={email}
              id="email"
              placeholder="Enter your email address"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="button-submit">
            Submit
          </button>
        </form>
      )}
    </div>
  );
}

export default BookEvent;
