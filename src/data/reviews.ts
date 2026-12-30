// Members' own words from Whop reviews. "…" marks where a longer review was cut.
export const REVIEWS: [name: string, words: string, date: string][] = [
  ["Steve DiMartino", "The community within the SharpMoney discord are building something special and I am greatly thankful to be a part of this community…", "Aug 2025"],
  ["Kyle DeLong", "…From day one, the community alone makes it worth joining — knowledgeable, welcoming, and genuinely supportive. Everyone wants to see each other win, and that kind of environment is rare.", "Feb 2026"],
  ["Peyton Rhodes", "Best service in the industry hands down. The owners and community have completely changed the way I see +EV betting.", "Jan 2026"],
  ["Hayden Newton", "Great owners that are very interactive with the community! Great tools and education to get yourself on great bets and beat the sports betting market!", "Feb 2026"],
  ["John Furcick", "…The discord also provides a fun community full of successful members willing to help share all of their experiences to help you grow as a bettor…", "Aug 2025"],
  ["Joshua Hughes", "…I’ve learned so much during this time & it has completely changed how I bet. I will definitely be a member for life!", "Feb 2026"],
];

/** The three on the front page. */
export const HOME_REVIEWS = REVIEWS.filter(([name]) => ["Peyton Rhodes", "Joshua Hughes", "Hayden Newton"].includes(name));
