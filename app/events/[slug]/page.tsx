import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Blocks } from "react-loader-spinner";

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
