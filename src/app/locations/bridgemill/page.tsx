import Link from "next/link";
import UpholsteryLocationPage, {
  upholsteryLocationMetadata,
  vproDrivingDirections,
} from "@/components/UpholsteryLocationPage";

const path = "/locations/bridgemill";

export const metadata = upholsteryLocationMetadata(
  "BridgeMill Upholstery in Canton",
  "V-Pro reupholsters sofas, dining chairs, and boat seats near Blankets Creek in Canton, GA. We serve BridgeMill and Sixes Road from our Woodstock shop.",
  path,
);

export default function BridgeMillPage() {
  return (
    <UpholsteryLocationPage
      path={path}
      areasServed={["BridgeMill, Canton, GA", "Sixes Road, Canton, GA", "Lake Allatoona"]}
      landmark="Blankets Creek Trailhead"
      city="Canton"
      h1="Upholstery Near Blankets Creek Trailhead in Canton, GA"
      intro="V-Pro Vinyl and Leather Repair provides furniture and boat upholstery near the Blankets Creek trailhead in Canton, GA. We serve BridgeMill, including Cedar Woods Way and White Oak Way, and customers along Sixes Road."
      services={[
        { name: "Custom Upholstery", href: "/upholstery", description: "Reupholster furniture and replace worn padding." },
        { name: "Dining Chair Upholstery", href: "/upholstery/dining-chair-upholstery", description: "Fit new fabric and padding to a dining set." },
        { name: "Marine Upholstery", href: "/upholstery/marine-upholstery", description: "Recover boat seats, benches, and sun pads." },
      ]}
      directionsDescription="Our shop is at 298 N Briar Ridge, Woodstock, GA 30189. Call to schedule a visit. We also travel to customers in BridgeMill for suitable jobs."
      directions={[
        "From the Blankets Creek trailhead at 2261 Sixes Road, take the trailhead access road to Sixes Road and turn left.",
        "Turn left onto Ridge Road, then left onto Bells Ferry Road.",
        "Follow Bells Ferry Road south and turn right onto Black Oak Trail.",
        "Turn left onto North Briar Ridge and continue to 298 N Briar Ridge.",
      ]}
      directionsUrl={vproDrivingDirections("34.162113,-84.539483")}
      nearbyLocations={[
        { name: "Holly Springs Town Center", href: "/locations/holly-springs-town-center" },
        { name: "Sutallee", href: "/locations/sutallee" },
      ]}
      faqs={[
        {
          question: "Do you travel to homes in BridgeMill?",
          answer: "Yes. We serve BridgeMill and the Sixes Road area. We can do suitable repairs at your home and schedule work that needs shop equipment at our Woodstock location.",
        },
        {
          question: "Can I have new fabric fitted without making the seat firmer?",
          answer: "Yes, if the seat padding is still sound, we can discuss keeping it. If it needs replacement, tell us how you want the seat to feel so we can help choose the foam.",
        },
        {
          question: "Can you recover a set of pontoon seats?",
          answer: "Yes. We reupholster pontoon seats and benches with marine materials. We inspect the foam and the backing to see which parts can be reused.",
        },
      ]}
      ctaTitle="Request an Upholstery Quote in BridgeMill"
      ctaDescription="Call (770) 592-4689 or request a free quote for your furniture or boat seating."
    >
      <h2>Furniture and Boat Upholstery Along Sixes Road</h2>
      <p>
        From our Woodstock <Link href="/upholstery">upholstery shop</Link>,
        we recover furniture and boat seating for customers in the Sixes Road
        area. We look at the covering and the support underneath so you can
        choose what to replace and what to keep.
      </p>

      <h2>Recover Sofas, Dining Sets, and Boat Seats</h2>
      <h3>Keep Furniture That Fits Your Home</h3>
      <p>
        We reupholster sofas, accent chairs, and benches. If the seat sinks, we
        check the foam and support as part of the work. With{" "}
        <Link href="/upholstery/dining-chair-upholstery">dining chair recovery</Link>,
        we can fit new fabric and padding across a matching set while keeping
        frames that are still in good condition.
      </p>
      <h3>Replace Worn Marine Vinyl</h3>
      <p>
        For boats used on Lake Allatoona, our{" "}
        <Link href="/upholstery/marine-upholstery">boat seat upholstery</Link>{" "}
        covers cracked vinyl, worn benches, and sun pads. We use marine-grade
        materials and examine the padding and backing before fitting a cover.
        Ask about matching the existing colors if only some of the seats need work.
      </p>

      <h2>Choose the Covering and Cushion Support</h2>
      <p>
        If you like how the seat feels, we look at whether the existing
        padding can stay. If it has flattened, we can discuss foam choices
        for a firmer or softer seat. For a quote, tell us which pieces you
        want recovered and whether they have removable cushions. You can
        also see <Link href="/locations">our other Cherokee County service areas</Link>.
      </p>
    </UpholsteryLocationPage>
  );
}
