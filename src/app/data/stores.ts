export interface Store {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  distance: number;
  hours: string;
  isOpen: boolean;
}

export const STORES: Store[] = [
  {
    id: 1,
    name: "North Providence",
    address: "1919 Smith Street",
    city: "North Providence",
    state: "RI",
    zip: "02911",
    phone: "(401) 353-8822",
    distance: 2.1,
    hours: "Mon–Sat 8am–9pm · Sun 9am–7pm",
    isOpen: true,
  },
  {
    id: 2,
    name: "Warwick — Bald Hill Rd",
    address: "1276 Bald Hill Road",
    city: "Warwick",
    state: "RI",
    zip: "02886",
    phone: "(401) 821-0250",
    distance: 5.4,
    hours: "Mon–Sat 8am–9pm · Sun 9am–7pm",
    isOpen: false,
  },
  {
    id: 3,
    name: "Cranston",
    address: "150 Hillside Road",
    city: "Cranston",
    state: "RI",
    zip: "02920",
    phone: "(401) 943-4447",
    distance: 7.2,
    hours: "Mon–Sat 8am–9pm · Sun 9am–7pm",
    isOpen: false,
  },
  {
    id: 4,
    name: "Attleboro",
    address: "640 Newport Avenue",
    city: "Attleboro",
    state: "MA",
    zip: "02703",
    phone: "(508) 226-8831",
    distance: 12.8,
    hours: "Mon–Sat 8am–9pm · Sun 9am–7pm",
    isOpen: false,
  },
  {
    id: 5,
    name: "Fall River",
    address: "1600 Bay Street",
    city: "Fall River",
    state: "MA",
    zip: "02724",
    phone: "(508) 677-7112",
    distance: 18.3,
    hours: "Mon–Sat 8am–9pm · Sun 9am–7pm",
    isOpen: false,
  },
];
