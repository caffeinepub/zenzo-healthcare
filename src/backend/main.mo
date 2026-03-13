import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type EventCategory = {
    #upcoming;
    #past;
  };

  type Event = {
    id : Nat;
    title : Text;
    description : Text;
    date : Nat; // timestamp in nanoseconds
    location : Text;
    category : EventCategory;
    partnerCompany : Text;
  };

  module Event {
    public func compareByDate(event1 : Event, event2 : Event) : Order.Order {
      Nat.compare(event1.date, event2.date);
    };

    public func compareByTitle(event1 : Event, event2 : Event) : Order.Order {
      Text.compare(event1.title, event2.title);
    };
  };

  type Testimonial = {
    id : Nat;
    companyName : Text;
    quote : Text;
    contactPerson : Text;
    eventTitle : Text;
  };

  module Testimonial {
    public func compareByCompanyName(testimonial1 : Testimonial, testimonial2 : Testimonial) : Order.Order {
      Text.compare(testimonial1.companyName, testimonial2.companyName);
    };
  };

  type Speaker = {
    id : Nat;
    name : Text;
    specialty : Text;
    bio : Text;
    photoUrl : Text;
  };

  module Speaker {
    public func compareByName(speaker1 : Speaker, speaker2 : Speaker) : Order.Order {
      Text.compare(speaker1.name, speaker2.name);
    };
  };

  type PartnershipInquiry = {
    id : Nat;
    companyName : Text;
    contactName : Text;
    email : Text;
    phone : Text;
    message : Text;
    numEmployees : Nat;
    timestamp : Nat; // Use nat timestamp instead of DateTime
  };

  module PartnershipInquiry {
    public func compareByTimestamp(inquiry1 : PartnershipInquiry, inquiry2 : PartnershipInquiry) : Order.Order {
      Nat.compare(inquiry1.timestamp, inquiry2.timestamp);
    };
  };

  let events = Map.empty<Nat, Event>();
  let testimonials = Map.empty<Nat, Testimonial>();
  let speakers = Map.empty<Nat, Speaker>();
  let partnershipInquiries = Map.empty<Nat, PartnershipInquiry>();

  var eventIdCounter = 1;
  var testimonialIdCounter = 1;
  var speakerIdCounter = 1;
  var inquiryIdCounter = 1;

  public func initData() : async () {
    events.add(
      1,
      {
        id = 1;
        title = "International Women's Day Health Session";
        description = "Health & wellness session for Flipkart employees in celebration of International Women's Day.";
        date = 1678267800000000000; //  2023-03-08 09:30:00 in timestamp nanos
        location = "Flipkart Bijwasan Office";
        category = #past;
        partnerCompany = "Flipkart";
      },
    );

    testimonials.add(
      1,
      {
        id = 1;
        companyName = "Flipkart";
        quote = "The International Women's Day Health Session was a huge success. Our employees found it extremely informative and valuable.";
        contactPerson = "Priya Sharma";
        eventTitle = "International Women's Day Health Session";
      },
    );

    speakers.add(
      1,
      {
        id = 1;
        name = "Dr. Anjali Kumar";
        specialty = "Women's Health Specialist";
        bio = "Dr. Kumar is a renowned expert in women's health, with over 20 years of experience in gynecology and wellness.";
        photoUrl = "https://example.com/dranjali.jpg";
      },
    );
  };

  public shared ({ caller }) func addEvent(title : Text, description : Text, date : Nat, location : Text, categoryText : Text, partnerCompany : Text) : async Nat {
    let category = switch (categoryText.toLower()) {
      case ("upcoming") { #upcoming };
      case ("past") { #past };
      case (_) { Runtime.trap("Invalid category. Use 'upcoming' or 'past'") };
    };

    let event : Event = {
      id = eventIdCounter;
      title;
      description;
      date;
      location;
      category;
      partnerCompany;
    };

    events.add(eventIdCounter, event);
    eventIdCounter += 1;
    eventIdCounter - 1;
  };

  public shared ({ caller }) func addTestimonial(companyName : Text, quote : Text, contactPerson : Text, eventTitle : Text) : async Nat {
    let testimonial : Testimonial = {
      id = testimonialIdCounter;
      companyName;
      quote;
      contactPerson;
      eventTitle;
    };

    testimonials.add(testimonialIdCounter, testimonial);
    testimonialIdCounter += 1;
    testimonialIdCounter - 1;
  };

  public shared ({ caller }) func addSpeaker(name : Text, specialty : Text, bio : Text, photoUrl : Text) : async Nat {
    let speaker : Speaker = {
      id = speakerIdCounter;
      name;
      specialty;
      bio;
      photoUrl;
    };

    speakers.add(speakerIdCounter, speaker);
    speakerIdCounter += 1;
    speakerIdCounter - 1;
  };

  public shared ({ caller }) func submitPartnershipInquiry(companyName : Text, contactName : Text, email : Text, phone : Text, message : Text, numEmployees : Nat, timestamp : Nat) : async Nat {
    let inquiry : PartnershipInquiry = {
      id = inquiryIdCounter;
      companyName;
      contactName;
      email;
      phone;
      message;
      numEmployees;
      timestamp;
    };

    partnershipInquiries.add(inquiryIdCounter, inquiry);
    inquiryIdCounter += 1;
    inquiryIdCounter - 1;
  };

  public query ({ caller }) func getEvent(id : Nat) : async Event {
    switch (events.get(id)) {
      case (null) { Runtime.trap("Event does not exist") };
      case (?event) { event };
    };
  };

  public query ({ caller }) func getAllEvents() : async [Event] {
    events.values().toArray();
  };

  public query ({ caller }) func getEventsByCategory(categoryText : Text) : async [Event] {
    let category = switch (categoryText.toLower()) {
      case ("upcoming") { #upcoming };
      case ("past") { #past };
      case (_) { Runtime.trap("Invalid category. Use 'upcoming' or 'past'") };
    };

    let filteredEvents = events.values().filter(func(event) { event.category == category });
    filteredEvents.toArray();
  };

  public query ({ caller }) func getEventsByPartnerCompany(partnerCompany : Text) : async [Event] {
    let filteredEvents = events.values().filter(func(event) { event.partnerCompany.contains(#text partnerCompany) });
    filteredEvents.toArray();
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    testimonials.values().toArray();
  };

  public query ({ caller }) func getTestimonialsByCompanyName(companyName : Text) : async [Testimonial] {
    let filteredTestimonials = testimonials.values().filter(func(testimonial) { testimonial.companyName.contains(#text companyName) });
    filteredTestimonials.toArray();
  };

  public query ({ caller }) func getAllSpeakers() : async [Speaker] {
    speakers.values().toArray();
  };

  public query ({ caller }) func getAllPartnershipInquiries() : async [PartnershipInquiry] {
    partnershipInquiries.values().toArray();
  };
};
