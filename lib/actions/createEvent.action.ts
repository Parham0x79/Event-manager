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
  let uploadedImagePublicId: string | undefined;

  try {
    await connectDB();

    const slug = createSlug(title);
    if (!slug) {
      throw new Error(
        "Event title must contain characters usable in a URL slug.",
      );
    }

    const eventData = {
      title,
      slug,
      description,
      overview,
      agenda,
      tags,
      venue,
      location,
      date: normalizeDate(date),
      time: normalizeTime(time),
      mode,
      audience,
      organizer,
    };

    await Event.validate(eventData, { pathsToSkip: ["image"] });

    const arrayBuffer = await image.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise<{
      secure_url: string;
      public_id: string;
    }>((resolve, reject) => {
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
    uploadedImagePublicId = uploadResult.public_id;

    await Event.create({ ...eventData, image: uploadResult.secure_url });

    return { success: true };
  } catch (e) {
    console.error("Event creation server action failed!", e);

    if (uploadedImagePublicId) {
      try {
        const cleanupResult =
          await cloudinary.uploader.destroy(uploadedImagePublicId);
        if (
          cleanupResult.result !== "ok" &&
          cleanupResult.result !== "not found"
        ) {
          console.error("Cloudinary did not delete the uploaded event image", {
            publicId: uploadedImagePublicId,
            result: cleanupResult.result,
          });
        }
      } catch (cleanupError) {
        console.error("Failed to clean up uploaded event image!", cleanupError);
      }
    }

    return { success: false, error: "Failed to create Event" };
  }
};
