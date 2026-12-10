export interface Review {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  category: string;
  sample: boolean;
}

/**
 * No approved client testimonials have been supplied yet, so every entry below
 * is explicitly labelled sample content for layout preview. Replace these with
 * written, attributable client feedback before launch, and set `sample: false`.
 * The UI renders a visible "sample" badge whenever `sample` is true.
 */
export const reviews: Review[] = [
  {
    id: "sample-01",
    quote:
      "Sample testimonial for layout preview only. Replace this text with written client feedback that has been approved for publication, including the client's name, role and company.",
    author: "Sample Client",
    role: "Managing Director",
    company: "Consulting firm",
    category: "Corporate Websites",
    sample: true,
  },
  {
    id: "sample-02",
    quote:
      "Sample testimonial for layout preview only. A genuine review should describe the problem, the working relationship and the measurable outcome in the client's own words.",
    author: "Sample Client",
    role: "Head of Marketing",
    company: "Retail brand",
    category: "E-commerce",
    sample: true,
  },
  {
    id: "sample-03",
    quote:
      "Sample testimonial for layout preview only. Approved feedback is only published with the client's written consent and verified attribution.",
    author: "Sample Client",
    role: "Founder",
    company: "Design studio",
    category: "Portfolio Websites",
    sample: true,
  },
  {
    id: "sample-04",
    quote:
      "Sample testimonial for layout preview only. This card demonstrates how longer feedback reads at mobile width, where most reviews are actually seen.",
    author: "Sample Client",
    role: "Operations Lead",
    company: "Logistics provider",
    category: "Custom Web Applications",
    sample: true,
  },
  {
    id: "sample-05",
    quote:
      "Sample testimonial for layout preview only. Replace with a quote that names a specific improvement rather than a general compliment.",
    author: "Sample Client",
    role: "Programme Director",
    company: "Education provider",
    category: "Business Websites",
    sample: true,
  },
  {
    id: "sample-06",
    quote:
      "Sample testimonial for layout preview only. Keep four to six strong reviews; a long list of interchangeable praise reduces credibility.",
    author: "Sample Client",
    role: "Growth Manager",
    company: "Technology startup",
    category: "Landing Pages",
    sample: true,
  },
];

export const reviewPrinciples = [
  "We publish feedback only with written client consent.",
  "Reviews are attributed to a named person, role and company wherever possible.",
  "We do not edit a quote in a way that changes its meaning.",
  "We never present sample content as a real endorsement.",
];
