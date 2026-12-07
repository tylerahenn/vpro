import Link from "next/link";
import UpholsteryLocationPage, {
  upholsteryLocationMetadata,
  vproDrivingDirections,
} from "@/components/UpholsteryLocationPage";

const path = "/locations/dupree-park";

export const metadata = upholsteryLocationMetadata(
  "Upholstery Near Dupree Park",
  "V-Pro reupholsters sofas and dining chairs near Dupree Park in Woodstock, GA. We serve Colony Woods and Springfield with furniture, cushion, and leather repair.",
  path,
);

export default function DupreeParkPage() {
  return (
    <UpholsteryLocationPage
      path={path}
      areasServed={["Colony Woods, Woodstock, GA", "Springfield, Woodstock, GA", "Neese Road, Woodstock, GA"]}
      landmark="Dupree Park"
      city="Woodstock"
      h1="Upholstery Near Dupree Park in Woodstock, GA"
      intro="V-Pro Vinyl and Leather Repair provides furniture upholstery near Dupree Park in Woodstock, GA. We serve homes and businesses along Neese Road, around Independence Way in Colony Woods, and along Springfield Drive."
      services={[
        { name: "Custom Upholstery", href: "/upholstery", description: "New coverings and padding for furniture and seating." },
        { name: "Leather Furniture Restoration", href: "/leather-repair/leather-furniture-restoration", description: "Repair worn areas on leather furniture." },
        { name: "Furniture Regluing", href: "/furniture-repair/furniture-regluing", description: "Tighten loose chair joints and frames." },
      ]}
      directionsDescription="Our shop is at 298 N Briar Ridge, Woodstock, GA 30189. Call to arrange a shop visit. We also travel to customers for suitable repairs."
      directions={[
        "From Dupree Park at 513 Neese Road, take the park access road to Neese Road and turn right.",
        "Turn left onto Arnold Mill Road. Continue through downtown as it becomes Towne Lake Parkway.",
        "Take the second exit at the roundabout to stay on Towne Lake Parkway. Continue as the road becomes Eagle Drive.",
        "Turn right onto Bells Ferry Road, then left onto Black Oak Trail.",
        "Turn left onto North Briar Ridge and continue to 298 N Briar Ridge.",
      ]}
      directionsUrl={vproDrivingDirections("34.10476,-84.49293")}
      nearbyLocations={[
        { name: "Little River Falls", href: "/locations/little-river-falls" },
        { name: "Carmel Elementary School", href: "/locations/carmel-elementary-school" },
        { name: "Woofstock Park", href: "/locations/woofstock-park" },
      ]}
      faqs={[
        {
          question: "Do you serve Colony Woods and Springfield?",
          answer: "Yes. We serve both Woodstock neighborhoods, including Independence Way and Springfield Drive. We can travel to you for suitable repairs or arrange a visit to our Woodstock shop.",
        },
        {
          question: "Can you recover a dining set if the seats feel flat?",
          answer: "Yes. We can replace worn padding when we recover the seats. If a chair also wobbles, we can check the joints and include frame repair in the quote.",
        },
        {
          question: "Can you save the leather on my sofa?",
          answer: "We can often repair a scratch, small tear, or worn patch if the leather around it is sound. If the covering is worn across several panels, we can quote reupholstery.",
        },
      ]}
      ctaTitle="Request an Upholstery Quote"
      ctaDescription="Tell us what you want repaired or recovered. Call (770) 592-4689 or request a free quote online."
    >
      <h2>Furniture Reupholstery in Colony Woods and Springfield</h2>
      <p>
        We recover dining chairs, sofas, accent chairs, and ottomans. If a piece
        still fits your room and feels comfortable, new upholstery lets you
        keep it and change the look. Our <Link href="/upholstery">upholstery shop</Link> can
        also replace worn padding and repair loose joints while the piece is
        apart.
      </p>

      <h2>Dining Chairs, Sofas, and Leather Seating</h2>
      <h3>Recover a Dining Set</h3>
      <p>
        With <Link href="/upholstery/dining-chair-upholstery">dining chair reupholstery</Link>,
        we can give the whole set a consistent look and replace foam on seats
        that have flattened. Ask about fabrics suited to everyday spills and
        wipe-downs. We also offer{" "}
        <Link href="/furniture-repair/furniture-regluing">regluing for loose chair joints</Link>{" "}
        before fitting the new seats.
      </p>
      <h3>Repair a Worn Spot or Recover the Whole Piece</h3>
      <p>
        If you want to keep the original leather, we check whether the wear is
        limited to a spot such as an armrest or seat edge. Our{" "}
        <Link href="/leather-repair/leather-furniture-restoration">leather restoration work</Link>{" "}
        can address suitable scratches, tears, and finish wear. For a sofa with
        damage across several panels, we can discuss new upholstery, including
        keeping the original shape and changing the color or texture.
      </p>

      <h2>Furniture Checks Before Reupholstery</h2>
      <p>
        We look at the covering, cushion support, and frame before quoting.
        That helps us explain which parts we can keep and which need work.
        A photo of the piece and the worn area is enough to start the
        conversation. We also serve{" "}
        <Link href="/locations">other Woodstock neighborhoods and nearby communities</Link>.
      </p>
    </UpholsteryLocationPage>
  );
}
