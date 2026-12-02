import type { SiteVideo } from "@/data/packages";

// Guest video reviews (December 2026), shown in the "Video Reviews" section of /testimonials.
export const videoTestimonials: SiteVideo[] = [
  {
    src: "/videos/guest-review-family.mp4",
    poster: "/videos/guest-review-family-poster.jpg",
    title: "A family shares their stay at Metro Club Resort",
    orientation: "landscape",
  },
  {
    src: "/videos/guest-review-friends.mp4",
    poster: "/videos/guest-review-friends-poster.jpg",
    title: "A group of friends talks about their day out",
    orientation: "landscape",
  },
];

export type Testimonial = {
  name: string;
  source: "Google" | "Booking.com";
  text: string;
  /** Shorter version for the rotating slider; the full `text` is shown in the review cards. */
  excerpt?: string;
};

// Reviews supplied by the client in "Website modifications.docx" (December 2026), in the client's order.
export const testimonialsData: Testimonial[] = [
  {
    name: "Sakthi Muruganantham",
    source: "Google",
    text: "We visited with our team, we enjoyed lot with their well prepared games. The lunch was really good. Thank you.",
  },
  {
    name: "Aravindhan P",
    source: "Google",
    text: "Good ambience, good hospitality. Very clean and neat. Food was very good in taste. Swimming pool was well maintained and neat. Had a very nice day out.",
  },
  {
    name: "Dinesh Raja",
    source: "Google",
    text: "The resort is relatively new and well-maintained, with premium-quality furniture and a spacious layout. The property includes a turf, swimming pool, kids’ play area, indoor games, restaurant, rain dance area, and bonfire area, all of which are kept in good condition. The staff were very supportive, courteous, and attentive throughout the stay. The food was of good quality and tasted excellent. Overall, the resort offers a peaceful and calm atmosphere, making it a great option for families looking for a short getaway.",
    excerpt:
      "The resort is relatively new and well-maintained, with premium-quality furniture and a spacious layout. … The staff were very supportive, courteous, and attentive throughout the stay.",
  },
  {
    name: "Mohammed Riyaz",
    source: "Google",
    text: "Excellent service, comfortable accommodations, delicious food, and enjoyable amenities, relaxing atmosphere.",
  },
  {
    name: "Dhiwakar Kumar",
    source: "Google",
    text: "Excellent service and it made our day memorable. 😄",
  },
];
