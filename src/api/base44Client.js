/**
 * Local demo data adapter.
 *
 * This adapter is intentionally in-memory: inquiries are not persisted or
 * delivered to an inbox. Replace it with your authenticated production API
 * before publishing real listings or accepting customer enquiries.
 */
const MOCK_PROPERTIES = [
  {
    id: "1", title: "Azure Waterfront Mansion", price: 12500000,
    location: "Malibu, CA", bedrooms: 6, bathrooms: 8, sqft: 12000,
    property_type: "mansion", featured: true,
    images: ["https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=85"],
    description: "An architectural retreat with expansive ocean views, considered interiors and effortless indoor-outdoor living.",
    amenities: ["Swimming Pool", "Private Gym", "Wine Cellar", "Smart Home"],
    agent_name: "James Wellington", agent_phone: "+1 (234) 567-890", agent_email: "james@royalhaven.com",
  },
  {
    id: "2", title: "The Sterling Estate", price: 25000000,
    location: "Beverly Hills, CA", bedrooms: 8, bathrooms: 12, sqft: 22000,
    property_type: "estate", featured: true,
    images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85"],
    description: "A private estate defined by generous proportions, landscaped grounds and timeless architecture.",
    amenities: ["Security System", "Garage", "Garden", "Wine Cellar"],
  },
  {
    id: "3", title: "Skyline Penthouse", price: 8900000,
    location: "Manhattan, NY", bedrooms: 4, bathrooms: 5, sqft: 6500,
    property_type: "penthouse", featured: false,
    images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85"],
    description: "A light-filled city residence with elegant finishes and sweeping skyline views.",
    amenities: ["Smart Home", "Air Conditioning", "Private Gym"],
  },
];

const MOCK_TESTIMONIALS = [
  {
    id: "1", client_name: "Alexandra Sterling", client_title: "CEO, Sterling Industries",
    content: "Royal Haven exceeded all expectations. Their attention to detail is unparalleled.",
    rating: 5, client_image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160",
  },
];

const sortItems = (items, sort) => {
  if (sort === "-created_date") return [...items];
  if (sort === "created_date") return [...items].reverse();
  return [...items];
};

export const base44 = {
  entities: {
    Property: {
      list: async (sort = "-created_date", limit = 50) =>
        sortItems(MOCK_PROPERTIES, sort).slice(0, Math.max(0, Number(limit) || 0)),
      filter: async (criteria = {}, sort = "-created_date", limit = 50) => {
        let result = MOCK_PROPERTIES;
        if (criteria.id) result = result.filter((property) => property.id === String(criteria.id));
        if (typeof criteria.featured === "boolean") result = result.filter((property) => property.featured === criteria.featured);
        return sortItems(result, sort).slice(0, Math.max(0, Number(limit) || 0));
      },
    },
    Inquiry: {
      create: async (data) => {
        if (!data || typeof data !== "object") throw new TypeError("Inquiry details are required.");
        const name = String(data.name ?? "").trim();
        const email = String(data.email ?? "").trim();
        const message = String(data.message ?? "").trim();
        if (!name || !email || !message) throw new Error("Please provide your name, email and message.");
        // Demo-only response. No data is saved or transmitted by this adapter.
        await new Promise((resolve) => setTimeout(resolve, 350));
        return { status: "demo-only", data: { ...data, name, email, message } };
      },
    },
    Testimonial: {
      list: async (sort = "-created_date", limit = 6) =>
        sortItems(MOCK_TESTIMONIALS, sort).slice(0, Math.max(0, Number(limit) || 0)),
    },
  },
};
