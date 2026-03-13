import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Event {
    id: bigint;
    title: string;
    date: bigint;
    description: string;
    category: EventCategory;
    location: string;
    partnerCompany: string;
}
export interface PartnershipInquiry {
    id: bigint;
    contactName: string;
    email: string;
    message: string;
    timestamp: bigint;
    companyName: string;
    phone: string;
    numEmployees: bigint;
}
export interface Speaker {
    id: bigint;
    bio: string;
    name: string;
    photoUrl: string;
    specialty: string;
}
export interface Testimonial {
    id: bigint;
    contactPerson: string;
    quote: string;
    eventTitle: string;
    companyName: string;
}
export enum EventCategory {
    upcoming = "upcoming",
    past = "past"
}
export interface backendInterface {
    addEvent(title: string, description: string, date: bigint, location: string, categoryText: string, partnerCompany: string): Promise<bigint>;
    addSpeaker(name: string, specialty: string, bio: string, photoUrl: string): Promise<bigint>;
    addTestimonial(companyName: string, quote: string, contactPerson: string, eventTitle: string): Promise<bigint>;
    getAllEvents(): Promise<Array<Event>>;
    getAllPartnershipInquiries(): Promise<Array<PartnershipInquiry>>;
    getAllSpeakers(): Promise<Array<Speaker>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    getEvent(id: bigint): Promise<Event>;
    getEventsByCategory(categoryText: string): Promise<Array<Event>>;
    getEventsByPartnerCompany(partnerCompany: string): Promise<Array<Event>>;
    getTestimonialsByCompanyName(companyName: string): Promise<Array<Testimonial>>;
    initData(): Promise<void>;
    submitPartnershipInquiry(companyName: string, contactName: string, email: string, phone: string, message: string, numEmployees: bigint, timestamp: bigint): Promise<bigint>;
}
