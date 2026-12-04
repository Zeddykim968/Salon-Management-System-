// Real salon photography shipped with the site. The API still owns uploaded
// photos (site-assets, service.image_url, gallery); these are the house set
// the public pages fall back to so hair and nail cards never look empty.

export const HERO_PHOTO = "/images/hero.jpg";

const HAIR_FALLBACK = "/images/hair-braids.jpg";
const NAILS_FALLBACK = "/images/nails-gel.jpg";

const HAIR_RULES: { match: RegExp; src: string }[] = [
  { match: /cornrow|lines|feed[- ]?in|stitch/i, src: "/images/hair-cornrows.jpg" },
  { match: /silk|press|blow|straight|relax/i, src: "/images/hair-silk-press.jpg" },
  { match: /wig|frontal|closure|install|weave/i, src: "/images/hair-wig-install.jpg" },
  { match: /braid|twist|locs|dread/i, src: "/images/hair-braids.jpg" },
];

const NAIL_RULES: { match: RegExp; src: string }[] = [
  { match: /french|tip/i, src: "/images/nails-french.jpg" },
  { match: /art|chrome|design|ombre/i, src: "/images/nails-art.jpg" },
  { match: /acrylic|sculpt|extension|coffin|stiletto|gel[- ]?x|builder/i, src: "/images/nails-acrylic.jpg" },
  { match: /pedicure|toe|feet/i, src: "/images/nails-pedicure.jpg" },
  { match: /manicure|gel|polish|shellac/i, src: "/images/nails-gel.jpg" },
];

/** A photo for a service card: the uploaded one if there is one, else house art. */
export function servicePhoto(service: {
  name: string;
  category: string;
  image_url?: string | null;
}): string {
  if (service.image_url) return service.image_url;
  const nails = service.category === "nails";
  const rules = nails ? NAIL_RULES : HAIR_RULES;
  return rules.find((rule) => rule.match.test(service.name))?.src ?? (nails ? NAILS_FALLBACK : HAIR_FALLBACK);
}

export interface Look {
  src: string;
  caption: string;
}

/** The gallery strip shown until stylists upload their own work. */
export const LOOKBOOK: Look[] = [
  { src: "/images/hair-braids.jpg", caption: "Knotless braids · honey brown" },
  { src: "/images/hair-wig-install.jpg", caption: "Lace-front install · body wave" },
  { src: "/images/nails-acrylic.jpg", caption: "Almond acrylics · plum & gold" },
  { src: "/images/hair-silk-press.jpg", caption: "Silk press · glass shine" },
  { src: "/images/nails-french.jpg", caption: "French tips · almond" },
  { src: "/images/hair-cornrows.jpg", caption: "Stitch cornrows · gold cuffs" },
  { src: "/images/nails-art.jpg", caption: "Hand-painted nail art" },
  { src: "/images/nails-gel.jpg", caption: "Gel manicure · nude pink" },
  { src: "/images/nails-pedicure.jpg", caption: "Spa pedicure · coral" },
];
