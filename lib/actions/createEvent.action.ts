"use server";

import Event, {
  createSlug,
  normalizeDate,
  normalizeTime,
} from "@/database/event.model";
import connectDB from "../mongodb";
import { v2 as cloudinary } from "cloudinary";

interface createdEvent {
  title: string;
  description: string;
  overview: string;
  image: File;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
}

export const createEvent = async ({
  title,
  description,
  overview,
  image,
  agenda,
  tags,
  venue,
  location,
  date,
  time,
  mode,
  audience,
  organizer,
}: createdEvent) => {
  try {
    await connectDB();

    const arrayBuffer = await image.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "image",
            folder: "Event manager",
          },
          (error, results) => {
            if (error) return reject(error);
            if (!results) return reject(new Error("No image uploaded!"));

            resolve(results);
          },
        )
        .end(buffer);
    });

    const imageURL = (uploadResult as { secure_url: string }).secure_url;

    await Event.create({
      title,
      slug: createSlug(title),
      description,
      overview,
      image: imageURL,
      agenda,
      tags,
      venue,
      location,
      date: normalizeDate(date),
      time: normalizeTime(time),
      mode,
      audience,
      organizer,
    });

    return { success: true };
  } catch (e) {
    console.error("Event creation server action failed!", e);

    return { success: false, error: "Failed to create Event" };
  }
};
