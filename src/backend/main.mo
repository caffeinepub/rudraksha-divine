import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";

actor {
  // Types
  type Product = {
    name : Text;
    price : Nat;
    description : Text;
    benefits : Text;
  };

  type Consultation = {
    name : Text;
    phone : Text;
    message : Text;
  };

  type Testimonial = {
    reviewer : Text;
    rating : Nat;
    review : Text;
  };

  type BlogPost = {
    title : Text;
    content : Text;
    category : Text;
  };

  // Storage
  let products = Map.empty<Nat, Product>();
  let consultations = Map.empty<Nat, Consultation>();
  let testimonials = Map.empty<Nat, Testimonial>();
  let blogPosts = Map.empty<Nat, BlogPost>();

  var nextProductId = 1;
  var nextConsultationId = 1;
  var nextTestimonialId = 1;
  var nextBlogPostId = 1;

  // Product Functions
  public shared ({ caller }) func addProduct(name : Text, price : Nat, description : Text, benefits : Text) : async Nat {
    let product : Product = {
      name;
      price;
      description;
      benefits;
    };
    products.add(nextProductId, product);
    nextProductId += 1;
    nextProductId - 1;
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [(Nat, Product)] {
    products.toArray();
  };

  // Consultation Functions
  public shared ({ caller }) func submitConsultation(name : Text, phone : Text, message : Text) : async Nat {
    let consultation : Consultation = {
      name;
      phone;
      message;
    };
    consultations.add(nextConsultationId, consultation);
    nextConsultationId += 1;
    nextConsultationId - 1;
  };

  public query ({ caller }) func getAllConsultations() : async [(Nat, Consultation)] {
    consultations.toArray();
  };

  // Testimonial Functions
  public shared ({ caller }) func addTestimonial(reviewer : Text, rating : Nat, review : Text) : async Nat {
    let testimonial : Testimonial = {
      reviewer;
      rating;
      review;
    };
    testimonials.add(nextTestimonialId, testimonial);
    nextTestimonialId += 1;
    nextTestimonialId - 1;
  };

  public query ({ caller }) func getAllTestimonials() : async [(Nat, Testimonial)] {
    testimonials.toArray();
  };

  // Blog Post Functions
  public shared ({ caller }) func addBlogPost(title : Text, content : Text, category : Text) : async Nat {
    let blogPost : BlogPost = {
      title;
      content;
      category;
    };
    blogPosts.add(nextBlogPostId, blogPost);
    nextBlogPostId += 1;
    nextBlogPostId - 1;
  };

  public query ({ caller }) func getAllBlogPosts() : async [(Nat, BlogPost)] {
    blogPosts.toArray();
  };
};
