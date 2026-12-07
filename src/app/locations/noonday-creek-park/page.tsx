import Link from "next/link";
import UpholsteryLocationPage, {
  upholsteryLocationMetadata,
  vproDrivingDirections,
} from "@/components/UpholsteryLocationPage";

const path = "/locations/noonday-creek-park";

export const metadata = upholsteryLocationMetadata(
  "Noonday Park Upholstery in Kennesaw",
  "V-Pro recovers furniture and vinyl seating near Noonday Park in Kennesaw, GA. We serve Lake Latimer and the Shallowford Road area. Request a free quote.",
  path,
);

export default function NoondayCreekParkPage() {
  return (
    <UpholsteryLocationPage
      path={path}
      areasServed={[
        "Lake Latimer, Kennesaw, GA",
        "Shiloh Hills, Kennesaw, GA",
        "Arden Lake, Kennesaw, GA",
        "Glenlake, Kennesaw, GA",
        "Shallowford Road near Woodstock, GA",
      ]}
      landmark="Noonday Park"
      city="Kennesaw"
      h1="Upholstery Near Noonday Park in Kennesaw, GA"
      intro="V-Pro Vinyl and Leather Repair provides furniture and vinyl upholstery near Noonday Park in Kennesaw, GA. We serve homes in Lake Latimer, Shiloh Hills, Arden Lake, and Glenlake, and homes and businesses along Hawkins Store Road and Shallowford Road near Woodstock."
      services={[
        { name: "Custom Upholstery", href: "/upholstery", description: "Replace furniture coverings and restore cushion support." },
        { name: "Commercial Upholstery", href: "/upholstery/commercial-upholstery", description: "Recover vinyl and fabric seating in businesses." },
        { name: "Leather Furniture Restoration", href: "/leather-repair/leather-furniture-restoration", description: "Repair suitable scratches, tears, and worn finishes." },
      ]}
      directionsDescription="For a scheduled shop visit, come to 298 N Briar Ridge, Woodstock, GA 30189. We also travel to customers in the Kennesaw area for suitable work."
      directions={[
        "From the center of Noonday Park, follow the park access road north and turn left onto Shallowford Road Northeast.",
        "Continue west as it becomes Shallowford Road Northwest, then turn right onto Bells Ferry Road Northwest.",
        "Follow Bells Ferry Road north past Highway 92. Turn left onto Black Oak Trail.",
        "Turn left onto North Briar Ridge and continue to 298 N Briar Ridge.",
      ]}
      directionsUrl={vproDrivingDirections("34.0628029,-84.5353246")}
      nearbyLocations={[
        { name: "Chestnut Hill", href: "/locations/chestnut-hill" },
        { name: "Town Center at Cobb", href: "/locations/town-center-at-cobb" },
        { name: "Kennesaw State University", href: "/locations/kennesaw-state-university" },
        { name: "Woofstock Park", href: "/locations/woofstock-park" },
      ]}
      faqs={[
        {
          question: "Do you serve Lake Latimer and Shallowford Road?",
          answer: "Yes. We serve Lake Latimer and other neighborhoods near Noonday Park, including customers along Shallowford Road near Woodstock. We can travel to you for suitable work or arrange a shop visit.",
        },
        {
          question: "Can you replace soft or uneven recliner padding?",
          answer: "Yes. We can assess the padding and seat support and recommend replacement foam where appropriate. We also check the frame and can discuss recliner repairs if the mechanism is involved.",
        },
        {
          question: "Can you clean leather seating before I decide to recover it?",
          answer: "Yes. We clean and condition suitable leather. If the finish is worn or the surface is torn, we can assess whether leather repair or a replacement covering makes sense.",
        },
      ]}
      ctaTitle="Request an Upholstery Quote Near Noonday Park"
      ctaDescription="Tell us what needs work. Call (770) 592-4689 or request a free quote online."
    >
      <h2>Furniture Upholstery Around Lake Latimer and Shallowford Road</h2>
      <p>
        We recover sofas, chairs, recliners, and ottomans for customers around
        Noonday Park at 489 Hawkins Store Road. Our{" "}
        <Link href="/upholstery">furniture upholstery work</Link> can include new
        foam when the surface looks fine but the seat no longer feels even or
        supportive.
      </p>

      <h2>Recliner Cushions and Vinyl Business Seating</h2>
      <h3>Restore Support in a Favorite Seat</h3>
      <p>
        A sagging cushion can need new foam, work on the support beneath it, or
        both. We inspect the seat before making a recommendation. We offer{" "}
        <Link href="/furniture-repair/recliner-repair">recliner repairs</Link>,{" "}
        <Link href="/furniture-repair/furniture-regluing">frame regluing</Link>,
        and new coverings, including{" "}
        <Link href="/upholstery/dining-chair-upholstery">upholstery for dining chairs</Link>.
      </p>
      <h3>Recover Vinyl Reception Chairs and Benches</h3>
      <p>
        We provide{" "}
        <Link href="/upholstery/commercial-upholstery">commercial seating reupholstery</Link>{" "}
        for businesses near Shallowford and Bells Ferry roads. If vinyl has
        cracked at the corners or seams, we can replace the cover and check the
        cushion underneath. For leather waiting-room seating, we also offer{" "}
        <Link href="/leather-repair/commercial-leather-furniture-repair">commercial leather furniture repair</Link>.
      </p>

      <h2>Clean, Repair, or Replace the Covering</h2>
      <p>
        If the leather is intact and needs care, start with{" "}
        <Link href="/leather-repair/leather-cleaning">leather cleaning</Link>.
        We offer <Link href="/leather-repair/leather-scratch-repair">leather scratch repair</Link>{" "}
        and <Link href="/leather-repair/leather-furniture-restoration">furniture restoration</Link>{" "}
        for suitable finish wear or damage. Browse our{" "}
        <Link href="/leather-repair">other leather repair services</Link>{" "}
        or check <Link href="/locations">coverage in nearby communities</Link>.
      </p>
    </UpholsteryLocationPage>
  );
}
