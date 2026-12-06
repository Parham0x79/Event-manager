import { v2 as cloudinary } from "cloudinary";
import Event from "@/database/event.model";
import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    try {
      await connectDB();
    } catch (e) {
      return NextResponse.json(
        {
          message: "Database connection failed!",
          error: e instanceof Error ? e.message : "Unknow database Error!",
        },
        { status: 500 },
      );
    }

    const formData = await req.formData();
    let event;

    try {
      event = Object.fromEntries(formData.entries());
    } catch (e) {
      return NextResponse.json(
        { message: "Invalid Form Data" },
        { status: 400 },
      );
    }

    const file = formData.get("image") as File;

    if (!file || !(file instanceof File))
      return NextResponse.json(
        { message: "A valid image file is required!" },
        { status: 400 },
      );

    let tags = JSON.parse(formData.get("tags") as string);
    let agenda = JSON.parse(formData.get("agenda") as string);

    const arrayBuffer = await file.arrayBuffer();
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

    event.image = (uploadResult as { secure_url: string }).secure_url;

    const createdEvent = await Event.create({
      ...event,
      tags: tags,
      agenda: agenda,
    });

    return NextResponse.json(
      {
        message: "Event Created Successfully!",
        event: createdEvent,
      },
      { status: 201 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        message: "Event creation Failed",
        error: e instanceof Error ? e.message : "Unknown",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    try {
      await connectDB();
    } catch (e) {
      return NextResponse.json(
        { message: "MongoDB connection failed!", error: e },
        { status: 500 },
      );
    }

    const events = await Event.find().sort({ createdAt: -1 }).skip(0).limit(8);

    return NextResponse.json(
      { message: "Events fetched successfully", events },
      { status: 200 },
    );
  } catch (e) {
    return NextResponse.json(
      { message: "Event fetching failed", error: e },
      { status: 500 },
    );
  }
}
