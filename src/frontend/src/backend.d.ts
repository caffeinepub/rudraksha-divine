import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    title: string;
    content: string;
    category: string;
}
export interface Consultation {
    name: string;
    message: string;
    phone: string;
}
export interface Product {
    name: string;
    description: string;
    benefits: string;
    price: bigint;
}
export interface Testimonial {
    review: string;
    rating: bigint;
    reviewer: string;
}
export interface backendInterface {
    addBlogPost(title: string, content: string, category: string): Promise<bigint>;
    addProduct(name: string, price: bigint, description: string, benefits: string): Promise<bigint>;
    addTestimonial(reviewer: string, rating: bigint, review: string): Promise<bigint>;
    getAllBlogPosts(): Promise<Array<[bigint, BlogPost]>>;
    getAllConsultations(): Promise<Array<[bigint, Consultation]>>;
    getAllProducts(): Promise<Array<[bigint, Product]>>;
    getAllTestimonials(): Promise<Array<[bigint, Testimonial]>>;
    getProduct(id: bigint): Promise<Product>;
    submitConsultation(name: string, phone: string, message: string): Promise<bigint>;
}
