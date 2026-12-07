import Link from "next/link";
import UpholsteryLocationPage, {
  upholsteryLocationMetadata,
  vproDrivingDirections,
} from "@/components/UpholsteryLocationPage";

const path = "/locations/chestnut-hill";

export const metadata = upholsteryLocationMetadata(
  "Chestnut Hill Upholstery in Acworth",
  "V-Pro reupholsters furniture, restaurant booths, and boat seats near Chestnut Hill in Acworth, GA. We serve Bells Ferry Road and GA-92. Request a free quote.",
  path,
);

export default function ChestnutHillPage() {
  return (
    <UpholsteryLocationPage
      path={path}
      areasServed={["Chestnut Hill, Acworth, GA", "Bells Ferry Road and GA-92, Acworth, GA"]}
      landmark="Chestnut Hill"
      city="Acworth"
      h1="Upholstery Near Chestnut Hill in Acworth, GA"
      intro="V-Pro Vinyl and Leather Repair provides upholstery near Chestnut Hill in Acworth, GA. We recover furniture, restaurant seating, and boat cushions for customers around Mistflower Drive and Larkspur Boulevard and along Bells Ferry Road near Highway 92."
      services={[
        { name: "Custom Upholstery", href: "/upholstery", description: "Recover furniture or replace worn seat cushions." },
        { name: "Restaurant Seat Upholstery", href: "/upholstery/restaurant-seat-upholstery", description: "New covers and padding for booths, stools, and chairs." },
        { name: "Marine Upholstery", href: "/upholstery/marine-upholstery", description: "Marine-grade coverings for boat seats and cushions." },
      ]}
      directionsDescription="Our shop is at 298 N Briar Ridge, Woodstock, GA 30189. Call before bringing in a piece. We also travel to customers in Acworth for suitable jobs."
      directions={[
        "From central Chestnut Hill, head east on Mistflower Drive Northwest, then turn left onto Verbena Drive Northwest.",
        "Turn right onto Larkspur Boulevard Northwest, then left onto Bells Ferry Road Northwest.",
        "Follow Bells Ferry Road north past Highway 92 and turn left onto Black Oak Trail.",
        "Turn left onto North Briar Ridge and continue to 298 N Briar Ridge.",
      ]}
      directionsUrl={vproDrivingDirections("34.069821,-84.570766")}
      nearbyLocations={[
        { name: "Noonday Park", href: "/locations/noonday-creek-park" },
        { name: "Carmel Elementary School", href: "/locations/carmel-elementary-school" },
        { name: "Baker Elementary School", href: "/locations/baker-elementary-school" },
      ]}
      faqs={[
        {
          question: "Do you travel to Chestnut Hill and the Highway 92 corridor?",
          answer: "Yes. We serve homes in Chestnut Hill and businesses around the Bells Ferry Road and Highway 92 intersection. We can do suitable work on-site and schedule other jobs at our Woodstock shop.",
        },
        {
          question: "Can you recover only the worn booths in my restaurant?",
          answer: "Yes. We can quote the seats that need work and review material options if you want them to coordinate with the rest of the dining room. We can also check whether the worn seats need new foam.",
        },
        {
          question: "Can I bring in just the boat cushions?",
          answer: "If the cushions are removable, call to arrange to bring them to the Woodstock shop. We can assess the vinyl, padding, and seat backing there.",
        },
      ]}
      ctaTitle="Request an Upholstery Quote in Acworth"
      ctaDescription="Call (770) 592-4689 or request a free quote for your furniture, business seating, or boat cushions."
    >
      <h2>Furniture and Restaurant Seating Along Bells Ferry Road</h2>
      <p>
        Our <Link href="/upholstery">upholstery services</Link> cover household
        furniture and the seating you use to serve customers. We can recover
        individual items or a group of matching seats. If a seat has become
        uncomfortable, we check the padding and backing before fitting a new cover.
      </p>

      <h2>Booths, Dining Chairs, and Boat Cushions</h2>
      <h3>Recover Restaurant Booths and Stools</h3>
      <p>
        We provide{" "}
        <Link href="/upholstery/restaurant-seat-upholstery">restaurant booth and stool reupholstery</Link>{" "}
        for businesses near Bells Ferry Road and Highway 92. We can replace split
        vinyl and worn foam. We help you choose a covering that works with your
        cleaning routine and discuss whether we can recover the seats in groups
        around your opening hours.
      </p>
      <h3>Update Furniture at Home or on the Boat</h3>
      <p>
        We recover chairs, benches, sofas, and ottomans. If your table and chairs
        still work well together,{" "}
        <Link href="/upholstery/dining-chair-upholstery">new dining chair upholstery</Link>{" "}
        can refresh the seats while keeping the frames. For boats, we use
        materials made for sun and moisture and offer{" "}
        <Link href="/upholstery/marine-upholstery">marine upholstery for benches and sun pads</Link>.
      </p>

      <h2>On-Site and Shop Upholstery</h2>
      <p>
        Removable seats and cushions can often come to us separately. If you
        have fixed booths or a larger seating project, we can discuss what can
        be done on-site and what needs the shop. A seat count and a few photos
        help us start a quote. See the{" "}
        <Link href="/locations">areas we serve near Acworth and Woodstock</Link>.
      </p>
    </UpholsteryLocationPage>
  );
}
