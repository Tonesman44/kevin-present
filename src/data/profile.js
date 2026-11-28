import actionPhoto from "./kevin.jpg";
import headshot from "./kevin2.webp";

import laSalleLogo from "./lasalle-logo.png";
import marylandLogo from "./maryland-logo.png";
import sjuLogo from "./sju-logo.png";

// Every number on this site comes from the public sources listed at the bottom
// of this file (mainly Kevin's Saint Joseph's roster bio, which also carries his
// Maryland seasons).

export const themes = {
  lasalle: { accent: "#3d7dff", accent2: "#ffc72c" },
  maryland: { accent: "#e21833", accent2: "#ffd200" },
  sju: { accent: "#c5283d", accent2: "#b9bec7" },
};

export const profile = {
  firstName: "Kevin",
  lastName: "Forster",
  position: "Attack / Midfield",
  hometown: "Jenkintown, Pennsylvania",
  path: ["La Salle College HS", "Maryland", "Saint Joseph’s"],

  actionPhoto: { src: actionPhoto, alt: "Kevin Forster carrying the ball for Maryland, wearing number 27" },
  headshot: { src: headshot, alt: "Kevin Forster headshot" },

  ticker: [
    "2016 All-NEC First Team",
    "2011 Under Armour All-American",
    "89 career points",
    "2× Catholic League MVP",
    "2012 NCAA finalist",
    "No. 16 overall recruit",
    "2016 NEC All-Tournament Team",
    "ESPNHS All-American",
    "2015 All-NEC Second Team",
  ],

  bio: [
    { label: "Position", value: "Attack / Midfield" },
    { label: "Height", value: "6′1″" },
    { label: "Weight", value: "185 lb" },
    { label: "Hometown", value: "Jenkintown, PA" },
    { label: "Numbers", value: "#27 UMD · #26 SJU" },
    { label: "Major", value: "Sociology" },
  ],

  careerTotals: [
    { label: "Career points", value: 89 },
    { label: "Goals", value: 52 },
    { label: "Assists", value: 37 },
    { label: "Games played", value: 57 },
    { label: "2016 shooting pct, best in the NEC", value: 0.429, decimals: 3 },
  ],

  seasons: [
    { year: "2012", team: "Maryland", theme: "maryland", gp: 16, g: 3, a: 1, pts: 4 },
    { year: "2013", team: "Maryland", theme: "maryland", redshirt: true, gp: 0, g: 0, a: 0, pts: 0 },
    { year: "2014", team: "Maryland", theme: "maryland", gp: 9, g: 4, a: 2, pts: 6 },
    { year: "2015", team: "Saint Joseph’s", theme: "sju", gp: 17, g: 18, a: 17, pts: 35 },
    { year: "2016", team: "Saint Joseph’s", theme: "sju", gp: 15, g: 27, a: 17, pts: 44 },
  ],

  chapters: [
    {
      id: "lasalle",
      theme: "lasalle",
      years: "2007–2011",
      big: "’11",
      school: "La Salle College High School",
      place: "Wyndmoor, Pennsylvania",
      logo: { src: laSalleLogo, alt: "La Salle College High School logo" },
      lede: "A four-year varsity attackman who left as one of the top recruits in the country.",
      facts: [
        "2011 Under Armour All-American, with a goal and an assist for the South",
        "Two-time Catholic League MVP and ESPNHS All-American Second Team",
        "Helped La Salle win two state lacrosse titles",
        "Ranked the No. 16 overall recruit and No. 8 attackman by Inside Lacrosse",
        "Football captain on La Salle’s 2009 PIAA Class AAAA state champions",
      ],
      stat: { value: "#16", label: "overall recruit, class of 2011" },
    },
    {
      id: "maryland",
      theme: "maryland",
      years: "2012–2014",
      big: "’12",
      school: "University of Maryland",
      place: "College Park, Maryland",
      logo: { src: marylandLogo, alt: "University of Maryland logo" },
      lede: "Scored in his college debut, then again on the sport’s biggest stage as a freshman.",
      facts: [
        "Scored in his first college game, against Hartford",
        "Two goals and an assist against No. 3 Duke in the 2012 NCAA semifinal",
        "Part of the Maryland team that reached the 2012 national title game",
        "Redshirted in 2013, then returned with a goal and an assist against No. 2 Syracuse",
        "Played in the 2014 NCAA quarterfinal against Bryant",
      ],
      stat: { value: "31,774", label: "in the stands for his three-point Final Four game" },
    },
    {
      id: "sju",
      theme: "sju",
      years: "2015–2016",
      big: "’16",
      school: "Saint Joseph’s University",
      place: "Philadelphia, Pennsylvania",
      logo: { src: sjuLogo, alt: "Saint Joseph’s University logo" },
      lede: "Came home to Philadelphia, moved to midfield and became one of the best players in the conference.",
      facts: [
        "2016 All-NEC First Team and NEC All-Tournament Team",
        "2015 All-NEC Second Team in his first season with the Hawks",
        "79 points in 32 games: 45 goals and 34 assists",
        "Led the NEC in shooting percentage in 2016, 18th in the nation",
        "Scored the overtime goal that gave the Hawks their first ever win over Penn",
      ],
      stat: { value: "79", label: "points in two seasons on Hawk Hill" },
    },
  ],

  moments: [
    {
      date: "December 2009",
      theme: "lasalle",
      line: "24–7",
      title: "State champion in pads",
      text: "A captain on the La Salle football team that beat State College for the PIAA Class AAAA title.",
    },
    {
      date: "Summer 2011",
      theme: "lasalle",
      line: "1G 1A",
      title: "Under Armour All-America Game",
      text: "A goal and an assist for the South among the best high school seniors in the country.",
    },
    {
      date: "May 26, 2012",
      theme: "maryland",
      line: "2G 1A",
      title: "Final Four against Duke",
      text: "His first multi-goal college game came in the NCAA semifinal, a 16–10 win over No. 3 Duke at Gillette Stadium.",
    },
    {
      date: "April 4, 2015",
      theme: "sju",
      line: "8 PTS",
      title: "Eight points against Robert Morris",
      text: "Two goals and six assists, both the points and the assists a career high.",
    },
    {
      date: "April 26, 2016",
      theme: "sju",
      line: "9–8 OT",
      title: "The overtime winner at Penn",
      text: "Scored in overtime to give Saint Joseph’s its first win over Penn in program history.",
    },
    {
      date: "May 5, 2016",
      theme: "sju",
      line: "5G 1A",
      title: "Five goals in the NEC semifinal",
      text: "A career-high five goals and six points in a 14–7 win over Robert Morris to reach the title game.",
    },
  ],

  honors: [
    { year: "2016", title: "All-NEC First Team", org: "Northeast Conference" },
    { year: "2016", title: "NEC All-Tournament Team", org: "Northeast Conference" },
    { year: "2015", title: "All-NEC Second Team", org: "Northeast Conference" },
    { year: "2011", title: "Under Armour All-American", org: "Senior All-America Game" },
    { year: "2011", title: "ESPNHS All-American", org: "Second Team" },
    { year: "La Salle", title: "Catholic League MVP", org: "Two-time winner" },
    { year: "La Salle", title: "US Lacrosse All-American", org: "Two-time selection" },
    { year: "La Salle", title: "All-State", org: "Pennsylvania" },
  ],

  videos: [
    {
      title: "The five-goal game: NEC semifinal vs Robert Morris",
      sub: "May 5, 2016 · Saint Joseph’s",
      kind: "youtube",
      id: "aTfkiJDgoSU",
      poster: "https://i.ytimg.com/vi/aTfkiJDgoSU/hqdefault.jpg",
      link: "https://www.youtube.com/watch?v=aTfkiJDgoSU",
    },
    {
      title: "La Salle College HS highlights",
      sub: "Highlights · La Salle",
      kind: "vimeo",
      id: "7082115",
      poster: "https://vumbnail.com/7082115.jpg",
      link: "https://vimeo.com/7082115",
    },
  ],

  legacy: {
    intro:
      "Kevin is one of four brothers from Jenkintown who all played attack at La Salle and went on to Division I lacrosse. Their father, Ron, played at Drexel.",
    family: [
      {
        name: "Rob",
        school: "Penn State, 2006–09",
        note: "Led the Nittany Lions in scoring. Now an assistant coach at Penn.",
      },
      {
        name: "Jack",
        school: "Penn State, 2009–13",
        note: "104 career goals, second in Penn State history. 2013 All-America honorable mention. Named La Salle head coach in 2024.",
      },
      {
        name: "Randy",
        school: "Penn State",
        note: "More than 100 goals at La Salle and two straight state titles in 2008 and 2009.",
      },
      {
        name: "Kevin",
        school: "Maryland and Saint Joseph’s, 2012–16",
        note: "89 career points, a Final Four, and All-NEC First Team.",
        self: true,
      },
    ],
  },

  sources: [
    { label: "Saint Joseph’s roster bio", href: "https://sjuhawks.com/sports/mens-lacrosse/roster/kevin-forster/1023" },
    { label: "Maryland roster bio", href: "https://umterps.com/sports/mens-lacrosse/roster/kevin-forster/3116" },
    { label: "Inside Lacrosse: transfer report", href: "https://www.insidelacrosse.com/article/transfers-forster-to-st-joe-s-rafferty-to-loyola-forsberg-to-bryant/29387" },
    { label: "PhillyLacrosse: Maryland beats Duke, 2012", href: "https://phillylacrosse.com/2012/ncaa-division-i-semifinals-phillys-blye-forster-amato-murray-help-maryland-whip-duke-16-10-to-reach-finals-again/" },
    { label: "PhillyLacrosse: five goals in the NEC semifinal", href: "https://phillylacrosse.com/2016/sjuhawks_mlax-advances-ne-finals-forster-scores-5-goals/" },
    { label: "Daily Pennsylvanian: Penn falls to St. Joe’s", href: "https://thedp.com/article/2016/04/penn-mens-lax-falls-to-st-joes" },
    { label: "La Salle football 2009 recap (PDF)", href: "https://www.lschs.org/uploaded/life_at_lasalle/athletics/football/history/season-recaps/lsfb2009.pdf" },
    { label: "Penn State: Jack Forster bio", href: "https://gopsusports.com/sports/mens-lacrosse/roster/season/2008/player/jack-forster" },
    { label: "Penn State: Rob Forster bio", href: "https://gopsusports.com/sports/mens-lacrosse/roster/player/rob-forster" },
    { label: "Penn State: Randy Forster bio", href: "https://gopsusports.com/sports/mens-lacrosse/roster/player/randy-forster" },
    { label: "PhillyLacrosse: Jack Forster named La Salle head coach", href: "https://phillylacrosse.com/2024/ancs-forster-named-as-head-coach-at-alma-mater-la-salle" },
  ],
};
