import PageSchema from "@/components/brand/PageSchema";
import RelatedGuides from "@/components/brand/RelatedGuides";
import ReferenceExtension from "@/components/brand/ReferenceExtension";
import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { ServiceSchema } from "@/components/brand/Schema";
export const metadata = getSEOTags({
  title: "Extension Builders London | House Extensions, Real Prices",
  description:
    "Extension builders in London. Rear, side return and wraparound, with a recent E17 job at £88,900 + VAT in 12 weeks. One named contact, 10-year guarantee.",
  canonicalUrlRelative: "/house-extension",
  openGraph: {
    title: "Extension Builders London | House Extensions, Real Prices",
    description:
    "Extension builders in London. Rear, side return and wraparound, with a recent E17 job at £88,900 + VAT in 12 weeks. One named contact, 10-year guarantee.",
    url: `https://${config.domainName}/house-extension`,
  },
  keywords: [
    "extension builders London",
    "house extension builders London",
    "house extension company London",
    "design and build extension London",
    "extension contractor London",
    "rear extension builders London",
  ],
});
export default function Page(){return <><PageSchema name="Extension builders in London" description="House extension builders in London, with real job prices, one named contact and a 10-year workmanship guarantee." path="/house-extension" /><ServiceSchema name="House extension building in London" path="/house-extension" description="Rear, side return, wraparound and double-storey house extensions in London, priced line by line and run by one named contact." /><ReferenceExtension relatedGuides={<RelatedGuides context="extension" />} /></>;}
