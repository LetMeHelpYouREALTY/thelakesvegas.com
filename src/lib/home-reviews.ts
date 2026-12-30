/** Homepage testimonial cards — shared by ReviewsSection and JSON-LD (no client hooks). */

export interface HomeReview {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  image?: string;
  date?: string;
}

// No reviews are listed until verified client reviews are added.
export const homepageTestimonials: HomeReview[] = [];
