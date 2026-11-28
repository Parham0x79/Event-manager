import { notFound } from "next/navigation";
import { Suspense } from "react";

const EventContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const request = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/events/${slug}`,
  );

  const { event } = await request.json();

  if (!event) return notFound();

  return (
    <h1>
      Event Details: <br />
      {slug}
    </h1>
  );
};

export default function EventDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <section id="event">
      <Suspense fallback={<p>Loading Event...</p>}>
        <EventContent params={params} />
      </Suspense>
    </section>
  );
}
