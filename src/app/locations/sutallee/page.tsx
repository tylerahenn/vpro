import Link from "next/link";
import UpholsteryLocationPage, {
  upholsteryLocationMetadata,
  vproDrivingDirections,
} from "@/components/UpholsteryLocationPage";

const path = "/locations/sutallee";

export const metadata = upholsteryLocationMetadata(
  "Sutallee Upholstery in White, GA",
  "V-Pro repairs leather furniture and reupholsters seating in Sutallee near Knox Bridge Highway in White, GA. Ask about mobile service or get a free quote.",
  path,
);

export default function SutalleePage() {
  return (
    <UpholsteryLocationPage
      path={path}
      areasServed={["Sutallee, Cherokee County, GA", "Knox Bridge Highway near Sutallee, White, GA"]}
      landmark="Sutallee Baptist Church"
      city="White"
      h1="Upholstery Near Sutallee Baptist Church in White, GA"
      intro="V-Pro Vinyl and Leather Repair provides furniture and boat upholstery near Sutallee Baptist Church in White, GA. We serve the Sutallee area of Cherokee County, including customers along Knox Bridge Highway and Sutallee Place."
      services={[
        { name: "Custom Upholstery", href: "/upholstery", description: "Recover worn sofas, chairs, benches, and cushions." },
        { name: "Leather Sofa Repair", href: "/leather-repair/leather-sofa-repair", description: "Repair suitable wear and damage on existing leather." },
        { name: "Marine Upholstery", href: "/upholstery/marine-upholstery", description: "Replace cracked boat vinyl and worn cushions." },
      ]}
      directionsDescription="Our shop is at 298 N Briar Ridge, Woodstock, GA 30189. Call to arrange a visit. We also travel to Sutallee customers for suitable repairs."
      directions={[
        "From Sutallee Baptist Church at 895 Knox Bridge Highway, follow the access drive and turn left onto Knox Bridge Highway (GA-20) toward Canton.",
        "Turn right onto Butterworth Road, then right onto Bells Ferry Road.",
        "Follow Bells Ferry Road south and turn right onto Black Oak Trail.",
        "Turn left onto North Briar Ridge and continue to 298 N Briar Ridge.",
      ]}
      directionsUrl={vproDrivingDirections("34.217013,-84.643579")}
      nearbyLocations={[
        { name: "BridgeMill and Blankets Creek", href: "/locations/bridgemill" },
        { name: "Holly Springs Town Center", href: "/locations/holly-springs-town-center" },
      ]}
      faqs={[
        {
          question: "Can you come to my home in Sutallee?",
          answer: "Yes. We serve the Sutallee area around Knox Bridge Highway. We can do suitable leather and vinyl repairs at your home and arrange work that needs our Woodstock shop.",
        },
        {
          question: "Can you repair one torn area on a leather sofa?",
          answer: "We can often repair localized damage if the surrounding leather is sound. We assess the tear and the condition of the finish before recommending a repair or a replacement cover.",
        },
        {
          question: "Do you work on boats that are on trailers?",
          answer: "Yes. We can discuss suitable work on a trailered boat at your property or arrange a visit to our Woodstock shop. Removable seating can often be handled separately.",
        },
      ]}
      ctaTitle="Request an Upholstery Quote in Sutallee"
      ctaDescription="Call (770) 592-4689 or request a free quote for your furniture or boat seating."
    >
      <h2>Furniture Upholstery Along Knox Bridge Highway</h2>
      <p>
        We recover sofas, chairs, ottomans, and benches for customers around
        Sutallee. Our <Link href="/upholstery">custom upholstery service</Link>{" "}
        can include replacement foam and work on the frame, so the seat feels
        right when you get it back.
      </p>

      <h2>Leather Repairs at Home and Upholstery for Boats</h2>
      <h3>Repair the Leather You Already Have</h3>
      <p>
        If most of your sofa is in good shape and the damage is confined to
        one spot, ask about our{" "}
        <Link href="/leather-repair/leather-sofa-repair">leather sofa repair service</Link>.
        We look at tears, scratches, and worn color to see which repairs can
        keep the original covering. When the leather is failing across the
        piece, we can discuss a new covering.
      </p>
      <h3>Recover Boat Seats and Removable Cushions</h3>
      <p>
        Our <Link href="/upholstery/marine-upholstery">marine upholstery service</Link>{" "}
        replaces worn vinyl on boat seats, benches, and sun pads. We check
        whether the foam and backing can stay and use coverings made for sun
        and moisture. If the seats are removable, call to ask about bringing
        them in without the boat.
      </p>

      <h2>Mobile Repairs and Scheduled Shop Visits</h2>
      <p>
        Tell us what needs work and how the item is assembled. A small leather
        repair may be suitable for a home visit. Replacing a whole covering
        can require shop time, so we discuss how the work will be handled
        before scheduling it. See <Link href="/locations">our nearby service areas</Link>{" "}
        for more coverage.
      </p>
    </UpholsteryLocationPage>
  );
}
