import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import Shuffle from "@/components/ui/Shuffle";
import { EventDocument } from "@/database/event.model";
import { Suspense } from "react";
import { Blocks } from "react-loader-spinner";

async function Page() {
  return (
    <section>
      <Shuffle
        className="font-black font-schibsted-grotesk text-2xl max-sm:text-3xl"
        text={`The Hub for Every Dev`}
        effect="slide"
        shuffleDirection="right"
        color="#999999"
        accentColor="#b40059"
        duration={0.65}
        animationMode="evenodd"
        shuffleTimes={1}
        ease="power3.out"
        stagger={0.03}
        threshold={0.1}
        triggerOnce={true}
        triggerOnHover
        hoverRadius={0}
        motionBlur={false}
        respectReducedMotion={true}
        maxDelay={0}
        scrambleCharset=""
        loop={true}
        loopDelay={3}
      />
      <Shuffle
        className="font-black font-schibsted-grotesk text-2xl max-sm:text-3xl sm:ml-19"
        text={`Event You Can't Miss`}
        effect="slide"
        shuffleDirection="right"
        color="#999999"
        accentColor="#b40059"
        duration={0.65}
        animationMode="evenodd"
        shuffleTimes={1}
        ease="power3.out"
        stagger={0.03}
        threshold={0.1}
        triggerOnce={true}
        triggerOnHover
        hoverRadius={0}
        motionBlur={false}
        respectReducedMotion={true}
        maxDelay={0}
        scrambleCharset=""
        loop={true}
        loopDelay={3.5}
      />

      <p className="mt-6 sm:m-12 text-sm sm:text-lg font-martian-mono font-extralight italic">
        Hackatons, Meetups and Conferences, All in one place
      </p>

      <ExploreBtn />

      <div className="mt-20 space-y-9" id="events">
        <h3>Featured Events</h3>
        <Suspense
          fallback={
            <div className="absolute left-1/2 right-1/2 max-md:left-1/3 mt-24">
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
          <FeaturedEvents />
        </Suspense>
      </div>
    </section>
  );
}

const FeaturedEvents = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/events`,
  );

  const { events } = await response.json();

  return (
    <ul className="events">
      {events &&
        events.length > 0 &&
        events.map((event: EventDocument) => (
          <EventCard key={event.slug} {...event} />
        ))}
    </ul>
  );
};

export default Page;
