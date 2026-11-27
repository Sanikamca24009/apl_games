// The six APL sports. To add the Chess link later, put its URL in `href`.
// Photographs are licensed stand-ins from Wikimedia Commons; swap the files in
// public/sports/ for your own event photos whenever you have them.

export type Sport = {
  name: string;
  href: string | null;
  image: string;
  alt: string;
  credit: { by: string; licence: string; licenceUrl: string; page: string };
};

export const sports: Sport[] = [
  {
    name: "BGMI",
    href: "https://battleground.alliancecompanies.in/",
    image: "/sports/bgmi.jpg",
    alt: "Two hands holding a phone sideways, a game on the screen",
    credit: {
      by: "Santeri Viinamäki",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      page: "https://commons.wikimedia.org/wiki/File:Playing_with_smartphone.jpg",
    },
  },
  {
    name: "Cricket",
    href: "https://cricket.alliancecompanies.in/",
    image: "/sports/cricket.jpg",
    alt: "A cricket match on a green field, players in whites",
    credit: {
      by: "PookieFugglestein",
      licence: "CC0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      page: "https://commons.wikimedia.org/wiki/File:Local_cricket_match,_Headingley,_Leeds.jpg",
    },
  },
  {
    name: "Badminton",
    href: "https://badminton.alliancecompanies.in/",
    image: "/sports/badminton.jpg",
    alt: "A feather shuttlecock resting on a wooden rail",
    credit: {
      by: "Ivan Radic",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Badminton_shuttlecock_close-up_(47541589452).jpg",
    },
  },
  {
    name: "Carrom",
    href: "https://carrom.alliancecompanies.in/",
    image: "/sports/carrom.jpg",
    alt: "A hand lining up a striker on a carrom board",
    credit: {
      by: "Thinktech86",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      page: "https://commons.wikimedia.org/wiki/File:Saudi_women_playing_Carrom_The_traditional_Carrom_game_in_the_Kingdom_of_Saudi_Arabia_was_an_entertainment_haven_during_the_Corona_pandemic.jpg",
    },
  },
  {
    name: "Football",
    href: "https://football.alliancecompanies.in/",
    image: "/sports/football.jpg",
    alt: "A football on the grass of a pitch",
    credit: {
      by: "Peter Glaser",
      licence: "CC0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      page: "https://commons.wikimedia.org/wiki/File:Adidas_soccer_ball_on_a_grass_pitch_(Unsplash).jpg",
    },
  },
  {
    name: "Chess",
    href: null,
    image: "/sports/chess.jpg",
    alt: "Wooden chess pieces standing on a board",
    credit: {
      by: "Aaaatu",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      page: "https://commons.wikimedia.org/wiki/File:Chess_pieces_close_up.jpg",
    },
  },
];
