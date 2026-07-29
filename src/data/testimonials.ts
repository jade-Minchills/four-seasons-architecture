export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Four Seasons listened before they designed. The house feels like it was always meant to be there, on that hillside, in that light.",
    name: "Retha van der Merwe",
    role: "Client, Hollow Ridge House",
  },
  {
    quote: "They managed a complex adaptive reuse with real precision — on budget, on schedule, and without losing a single ounce of the building's character.",
    name: "Priya Naidoo",
    role: "Principal, Maboneng Collective",
  },
  {
    quote: "Every drawing was considered. Every material sample was justified. It's rare to work with a studio that sweats the details this much.",
    name: "Thabo Molefe",
    role: "Developer, Founders Row Partners",
  },
  {
    quote: "Our guests notice the building before they notice the view — and at a lodge in the Cederberg, that's saying something.",
    name: "Marius Botha",
    role: "Owner, Amber Canyon Resorts",
  },
  {
    quote: "They gave our town a library that feels generous rather than institutional. It's become the room the whole community gathers in.",
    name: "Councillor Nomvula Zulu",
    role: "Dihlabeng Municipal Library Board",
  },
];
