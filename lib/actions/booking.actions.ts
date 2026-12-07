"use server";

import { Booking } from "@/database";
import connectDB from "../mongodb";

export const bookEvent = async ({
  eventID,
  email,
}: {
  eventID: string;
  email: string;
}) => {
  try {
    await connectDB();

    await Booking.create({ eventId: eventID, email });

    return { success: true };
  } catch (error) {
    console.error("Booking event failed:", error);
    return {
      success: false,
      error: "Unable to complete booking. Please try again.",
    };
  }
};
