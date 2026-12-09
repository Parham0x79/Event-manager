import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { Blocks } from "react-loader-spinner";
import Image from "next/image";
import BookEvent from "@/components/BookEvent";
import { getSimilarEventsBySlug } from "@/lib/actions/event.actions";
import { EventDocument } from "@/database/event.model";
import EventCard from "@/components/EventCard";
import { getEventBySlug } from "@/lib/data/events";

const EventDetailItem = ({
  icon,
  alt,
  label,
}: {
  icon: string;
  alt: string;
  label: string;
}) => (
  <div className="flex flex-row gap-2 items-center">
    <Image src={icon} alt={alt} width={17} height={17} />
    <p>{label}</p>
  </div>
);

const EventAgenda = ({ agendaItem }: { agendaItem: string[] }) => (
  <div className="agenda">
    <h1 className="text-5xl 2xl:text-7xl">Agenda</h1>

    <ul>
      {agendaItem.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-row gap-1.5">
    {tags.map((tag) => (
      <div className="pill" key={tag}>
        {tag}
      </div>
    ))}
  </div>
);

const EventContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  await connection();
  const event = await getEventBySlug(slug);
  if (!event) return notFound();

  const {
    _id,
    title,
    description,
    image,
    overview,
    date,
    time,
    location,
    mode,
    agenda,
    audience,
    tags,
    organizer,
  } = event;

  const bookings = 10;

  const similarEvents: EventDocument[] = await getSimilarEventsBySlug(slug);

  return (
    <section id="event">
      <div className="header">
        <h1>{title}</h1>

        <p className="p-4 font-schibsted-grotesk text-lg lg:text-xl">
          {description}
        </p>
      </div>

      <div className="details">
        <div className="content">
          <Image
            src={image}
            alt="Event Banner"
            width={800}
            height={800}
            className="banner"
          />

          <section className="flex-col gap-2">
            <h2>Overview</h2>
            <p className="p-2 font-schibsted-grotesk">{overview}</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2>Event Details</h2>

            <EventDetailItem
              icon="/icons/calendar.svg"
              alt="calandar"
              label={date}
            />
            <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
            <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
            <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
            <EventDetailItem
              icon="/icons/audience.svg"
              alt="audience"
              label={audience}
            />
          </section>

          <EventAgenda agendaItem={agenda} />

          <section className="flex flex-col gap-2">
            <h2>About the Organizer</h2>

            <p className="p-1">{organizer}</p>
          </section>

          <EventTags tags={tags} />
        </div>

        <aside className="booking">
          <div className="signup-card">
            <h2>Book Your Spot</h2>

            {bookings > 0 ? (
              <p className="text-sm">
                Join {bookings} people who already booked their spot
              </p>
            ) : (
              <p className="text-sm">Be the first to book a spot</p>
            )}

            <BookEvent eventID={_id} slug={slug} />
          </div>
        </aside>
      </div>

      <div className="flex w-full flex-col gap-4 pt-20">
        {similarEvents.length > 0 && <h2>Similar Events</h2>}
        <div className="events">
          {similarEvents.length > 0 &&
            similarEvents.map((event: EventDocument) => (
              <EventCard
                key={event.slug}
                title={event.title}
                image={event.image}
                slug={event.slug}
                location={event.location}
                date={event.date}
                time={event.time}
              />
            ))}
        </div>
      </div>
    </section>
  );
};

export default function EventDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <section id="event">
      <Suspense
        fallback={
          <div className="absolute left-1/2 right-1/2 max-md:left-1/3 mt-36">
            <Blocks
              height="200"
              width="200"
              color="#ff1493"
              ariaLabel="loading"
              wrapperStyle={{}}
              wrapperClass="blocks-wrapper"
              visible={true}
            />
          </div>
        }
      >
        <EventContent params={params} />
      </Suspense>
    </section>
  );
}
