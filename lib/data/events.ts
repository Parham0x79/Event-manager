import Event from "@/database/event.model";
import connectDB from "@/lib/mongodb";
import { cacheLife } from "next/cache";

export async function getFeaturedEvents() {
  "use cache";
  cacheLife("hours");

  await connectDB();

  const events = await Event.find()
    .sort({ createdAt: -1 })
    .skip(0)
    .limit(8)
    .lean()
    .exec();

  return events.map(({ _id, ...event }) => ({
    ...event,
    _id: _id.toString(),
  }));
}

export async function getEventBySlug(slug: string) {
  await connectDB();

  const event = await Event.findOne({
    slug: slug.trim().toLowerCase(),
  })
    .lean()
    .exec();

  if (!event) return null;

  const { _id, ...eventData } = event;
  return { ...eventData, _id: _id.toString() };
}
