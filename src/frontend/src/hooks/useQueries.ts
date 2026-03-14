import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { BlogPost, Product, Testimonial } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[bigint, Product]>>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[bigint, Testimonial]>>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllBlogPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[bigint, BlogPost]>>({
    queryKey: ["blogposts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitConsultation() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      phone,
      message,
    }: {
      name: string;
      phone: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitConsultation(name, phone, message);
    },
  });
}

export function useSeedData() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["seed"],
    queryFn: async () => {
      if (!actor) return null;

      const [products, testimonials, blogPosts] = await Promise.all([
        actor.getAllProducts(),
        actor.getAllTestimonials(),
        actor.getAllBlogPosts(),
      ]);

      const seeds: Promise<unknown>[] = [];

      if (products.length === 0) {
        seeds.push(
          actor.addProduct(
            "1 Mukhi Rudraksha",
            15000n,
            "The rarest and most powerful Rudraksha, symbolizing Lord Shiva himself.",
            "Enlightenment, Liberation, Supreme Consciousness, Removes all sins",
          ),
          actor.addProduct(
            "5 Mukhi Rudraksha",
            1500n,
            "The most common yet powerful bead, represents Lord Shiva Kalagni Rudra.",
            "Peace of mind, Health, Memory power, Protection from evil",
          ),
          actor.addProduct(
            "7 Mukhi Rudraksha",
            3500n,
            "Represents Goddess Mahalaxmi and brings wealth and prosperity.",
            "Wealth, Prosperity, Business growth, Removes poverty",
          ),
          actor.addProduct(
            "9 Mukhi Rudraksha",
            8500n,
            "Represents Goddess Durga with nine forms of divine feminine energy.",
            "Power, Fearlessness, Protection, Success in all endeavors",
          ),
          actor.addProduct(
            "11 Mukhi Rudraksha",
            12000n,
            "Represents Lord Hanuman and the eleven Rudras, bestows wisdom.",
            "Wisdom, Courage, Adventure, Protection from accidents",
          ),
          actor.addProduct(
            "14 Mukhi Rudraksha",
            25000n,
            "The Deva Mani — represents Lord Hanuman, rarest and most powerful.",
            "Intuition, Third eye awakening, Success, Divine protection",
          ),
          actor.addProduct(
            "Original Nepali Rudraksha",
            5000n,
            "Sourced from the sacred forests of Nepal, large and potent beads.",
            "Authentic energy, Stronger vibrations, Faster manifestation, Holy grail",
          ),
          actor.addProduct(
            "Indonesian Rudraksha",
            800n,
            "Smaller, smoother beads from Indonesia, perfect for daily wear malas.",
            "Daily protection, Stress relief, Meditation aid, Affordable divinity",
          ),
        );
      }

      if (testimonials.length === 0) {
        seeds.push(
          actor.addTestimonial(
            "Rajesh Sharma",
            5n,
            "After wearing 7 Mukhi Rudraksha, my business transformed completely. Income doubled within 3 months. Truly divine!",
          ),
          actor.addTestimonial(
            "Priya Menon",
            5n,
            "I was suffering from anxiety for years. The 5 Mukhi bead from Rudraksha Divine gave me instant peace. Certified and energized properly.",
          ),
          actor.addTestimonial(
            "Swami Anandamayi",
            5n,
            "As a spiritual practitioner for 30 years, I can vouch these are 100% original Nepali Rudraksha. The energy is unmistakable.",
          ),
          actor.addTestimonial(
            "Ankit Verma",
            5n,
            "Got my 14 Mukhi for my career struggles. Within weeks I got promoted. The certificate of authenticity gave me full confidence.",
          ),
        );
      }

      if (blogPosts.length === 0) {
        seeds.push(
          actor.addBlogPost(
            "Top 5 Benefits of Wearing Rudraksha Daily",
            "Rudraksha beads have been worn by yogis, saints and seekers for thousands of years. These sacred seeds carry the divine energy of Lord Shiva and provide protection, healing, and spiritual growth to the wearer.",
            "Benefits",
          ),
          actor.addBlogPost(
            "Which Rudraksha is Best for Money and Wealth?",
            "If you seek financial abundance, the 7 Mukhi Rudraksha ruled by Goddess Lakshmi is your answer. This sacred bead removes all obstacles to prosperity and invites wealth from all directions.",
            "Wealth",
          ),
          actor.addBlogPost(
            "Best Rudraksha for Job and Career Growth",
            "Career obstacles can be overcome with the right Rudraksha. The 6 Mukhi helps in focus, while the 14 Mukhi Deva Mani opens doors of opportunity and removes professional blockages.",
            "Career",
          ),
          actor.addBlogPost(
            "Rudraksha for Health: A Complete Guide",
            "The healing power of Rudraksha is backed by both ancient texts and modern science. Studies show that Rudraksha beads have electromagnetic properties that regulate blood pressure and reduce stress.",
            "Health",
          ),
        );
      }

      if (seeds.length > 0) {
        await Promise.all(seeds);
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["products"] }),
          queryClient.invalidateQueries({ queryKey: ["testimonials"] }),
          queryClient.invalidateQueries({ queryKey: ["blogposts"] }),
        ]);
      }

      return true;
    },
    enabled: !!actor && !isFetching,
  });
}
