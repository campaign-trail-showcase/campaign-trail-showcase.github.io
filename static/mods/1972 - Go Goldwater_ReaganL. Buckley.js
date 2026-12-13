// =====================================================================
//  1972: GO WITH GOLDWATER  —  CODE 2
//  Format classique New Campaign Trail (modèle : The Heir)
//  Ce code est exécuté APRÈS le choix du candidat et du colistier :
//  on construit donc la liste de questions selon le camp choisi.
// =====================================================================
(() => {
const e = campaignTrail_temp;

e.states_json = [
 {
  "model": "campaign_trail.state",
  "pk": 1000,
  "fields": {
   "name": "Alabama",
   "abbr": "AL",
   "electoral_votes": 9,
   "popular_votes": 1051188,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1001,
  "fields": {
   "name": "Alaska",
   "abbr": "AK",
   "electoral_votes": 3,
   "popular_votes": 123312,
   "poll_closing_time": 420,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1002,
  "fields": {
   "name": "Arizona",
   "abbr": "AZ",
   "electoral_votes": 6,
   "popular_votes": 597017,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1003,
  "fields": {
   "name": "Arkansas",
   "abbr": "AR",
   "electoral_votes": 6,
   "popular_votes": 669097,
   "poll_closing_time": 150,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1004,
  "fields": {
   "name": "California",
   "abbr": "CA",
   "electoral_votes": 45,
   "popular_votes": 7432786,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1005,
  "fields": {
   "name": "Colorado",
   "abbr": "CO",
   "electoral_votes": 7,
   "popular_votes": 999783,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1006,
  "fields": {
   "name": "Connecticut",
   "abbr": "CT",
   "electoral_votes": 8,
   "popular_votes": 1319843,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1007,
  "fields": {
   "name": "Delaware",
   "abbr": "DE",
   "electoral_votes": 3,
   "popular_votes": 229819,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1008,
  "fields": {
   "name": "Florida",
   "abbr": "FL",
   "electoral_votes": 17,
   "popular_votes": 2777256,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1009,
  "fields": {
   "name": "Georgia",
   "abbr": "GA",
   "electoral_votes": 12,
   "popular_votes": 1434011,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1010,
  "fields": {
   "name": "Hawaii",
   "abbr": "HI",
   "electoral_votes": 4,
   "popular_votes": 258666,
   "poll_closing_time": 360,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1011,
  "fields": {
   "name": "Idaho",
   "abbr": "ID",
   "electoral_votes": 4,
   "popular_votes": 341723,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1012,
  "fields": {
   "name": "Illinois",
   "abbr": "IL",
   "electoral_votes": 26,
   "popular_votes": 4701651,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1013,
  "fields": {
   "name": "Indiana",
   "abbr": "IN",
   "electoral_votes": 13,
   "popular_votes": 2269082,
   "poll_closing_time": 0,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1014,
  "fields": {
   "name": "Iowa",
   "abbr": "IA",
   "electoral_votes": 8,
   "popular_votes": 1262966,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1015,
  "fields": {
   "name": "Kansas",
   "abbr": "KS",
   "electoral_votes": 7,
   "popular_votes": 977698,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1016,
  "fields": {
   "name": "Kentucky",
   "abbr": "KY",
   "electoral_votes": 9,
   "popular_votes": 1166650,
   "poll_closing_time": 0,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1017,
  "fields": {
   "name": "Louisiana",
   "abbr": "LA",
   "electoral_votes": 10,
   "popular_votes": 1039873,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1018,
  "fields": {
   "name": "Maine",
   "abbr": "ME",
   "electoral_votes": 4,
   "popular_votes": 478593,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1019,
  "fields": {
   "name": "Maryland",
   "abbr": "MD",
   "electoral_votes": 10,
   "popular_votes": 1444251,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1020,
  "fields": {
   "name": "Massachusetts",
   "abbr": "MA",
   "electoral_votes": 14,
   "popular_votes": 2458354,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1021,
  "fields": {
   "name": "Michigan",
   "abbr": "MI",
   "electoral_votes": 21,
   "popular_votes": 4446630,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1022,
  "fields": {
   "name": "Minnesota",
   "abbr": "MN",
   "electoral_votes": 10,
   "popular_votes": 1954656,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1023,
  "fields": {
   "name": "Mississippi",
   "abbr": "MS",
   "electoral_votes": 7,
   "popular_votes": 682105,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1024,
  "fields": {
   "name": "Missouri",
   "abbr": "MO",
   "electoral_votes": 12,
   "popular_votes": 2232053,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1025,
  "fields": {
   "name": "Montana",
   "abbr": "MT",
   "electoral_votes": 4,
   "popular_votes": 376820,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1026,
  "fields": {
   "name": "Nebraska",
   "abbr": "NE",
   "electoral_votes": 5,
   "popular_votes": 573059,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1027,
  "fields": {
   "name": "Nevada",
   "abbr": "NV",
   "electoral_votes": 3,
   "popular_votes": 203033,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1028,
  "fields": {
   "name": "New Hampshire",
   "abbr": "NH",
   "electoral_votes": 4,
   "popular_votes": 427606,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1029,
  "fields": {
   "name": "New Jersey",
   "abbr": "NJ",
   "electoral_votes": 17,
   "popular_votes": 3243371,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1030,
  "fields": {
   "name": "New Mexico",
   "abbr": "NM",
   "electoral_votes": 4,
   "popular_votes": 375824,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1031,
  "fields": {
   "name": "New York",
   "abbr": "NY",
   "electoral_votes": 41,
   "popular_votes": 7229385,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1032,
  "fields": {
   "name": "North Carolina",
   "abbr": "NC",
   "electoral_votes": 13,
   "popular_votes": 1833936,
   "poll_closing_time": 90,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1033,
  "fields": {
   "name": "North Dakota",
   "abbr": "ND",
   "electoral_votes": 3,
   "popular_votes": 275951,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1034,
  "fields": {
   "name": "Ohio",
   "abbr": "OH",
   "electoral_votes": 25,
   "popular_votes": 4800081,
   "poll_closing_time": 90,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1035,
  "fields": {
   "name": "Oklahoma",
   "abbr": "OK",
   "electoral_votes": 8,
   "popular_votes": 1071380,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1036,
  "fields": {
   "name": "Oregon",
   "abbr": "OR",
   "electoral_votes": 6,
   "popular_votes": 1014231,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1037,
  "fields": {
   "name": "Pennsylvania",
   "abbr": "PA",
   "electoral_votes": 27,
   "popular_votes": 4616622,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1038,
  "fields": {
   "name": "Rhode Island",
   "abbr": "RI",
   "electoral_votes": 4,
   "popular_votes": 435343,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1039,
  "fields": {
   "name": "South Carolina",
   "abbr": "SC",
   "electoral_votes": 8,
   "popular_votes": 724884,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1040,
  "fields": {
   "name": "South Dakota",
   "abbr": "SD",
   "electoral_votes": 4,
   "popular_votes": 340387,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1041,
  "fields": {
   "name": "Tennessee",
   "abbr": "TN",
   "electoral_votes": 11,
   "popular_votes": 1435204,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1042,
  "fields": {
   "name": "Texas",
   "abbr": "TX",
   "electoral_votes": 26,
   "popular_votes": 3599450,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1043,
  "fields": {
   "name": "Utah",
   "abbr": "UT",
   "electoral_votes": 4,
   "popular_votes": 447634,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1044,
  "fields": {
   "name": "Vermont",
   "abbr": "VT",
   "electoral_votes": 3,
   "popular_votes": 195654,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1045,
  "fields": {
   "name": "Virginia",
   "abbr": "VA",
   "electoral_votes": 12,
   "popular_votes": 1553365,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1046,
  "fields": {
   "name": "Washington",
   "abbr": "WA",
   "electoral_votes": 9,
   "popular_votes": 1515096,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1047,
  "fields": {
   "name": "Washington DC",
   "abbr": "DC",
   "electoral_votes": 3,
   "popular_votes": 163350,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1048,
  "fields": {
   "name": "West Virginia",
   "abbr": "WV",
   "electoral_votes": 6,
   "popular_votes": 870163,
   "poll_closing_time": 90,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1049,
  "fields": {
   "name": "Wisconsin",
   "abbr": "WI",
   "electoral_votes": 11,
   "popular_votes": 1847358,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 1050,
  "fields": {
   "name": "Wyoming",
   "abbr": "WY",
   "electoral_votes": 3,
   "popular_votes": 151053,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 }
];

e.issues_json = [
 {
  "model": "campaign_trail.issue",
  "pk": 100,
  "fields": {
   "name": "Goldwater's Legacy ",
   "description": "Barry Goldwater’s two terms (1965–1973) reshaped America as a fiercely anti-communist, libertarian-conservative experiment. His policies curtailed federal power, slashed taxes, and escalated Cold War brinkmanship, while rolling back civil rights enforcement and social welfare programs. Supporters credit him with restoring “constitutional governance” and global deterrence; critics blame him for deepening racial divides, emboldening segregationist states, and destabilizing foreign relations. By 1972, his legacy is a polarizing litmus test for voters.",
   "stance_1": "Heroic Defender",
   "stance_desc_1": "",
   "stance_2": "Cold Warrior Pragmatist",
   "stance_desc_2": "",
   "stance_3": "Halfway Reformer",
   "stance_desc_3": "",
   "stance_4": "Moderate Critic",
   "stance_desc_4": "",
   "stance_5": "Divider-in-Chief",
   "stance_desc_5": "",
   "stance_6": "Reactionary Villain",
   "stance_desc_6": "",
   "stance_7": "",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 101,
  "fields": {
   "name": "Federal Programs ",
   "description": "Goldwater’s presidency aggressively privatized or terminated federal programs he deemed “socialist overreach.” Social Security was partially privatized, Medicare expansion blocked, Amtrak sold off, and agencies like HUD (Housing and Urban Development) and the EPA defunded. Supporters hail this as restoring fiscal responsibility and individual liberty; critics argue it collapsed public services, deepened inequality, and empowered corporations.",
   "stance_1": "Free-Market Enthusiasts",
   "stance_desc_1": "",
   "stance_2": " Fiscally Cautious Moderates",
   "stance_desc_2": "",
   "stance_3": "Ambivalent Independents",
   "stance_desc_3": "",
   "stance_4": "Working-Class Skeptics",
   "stance_desc_4": "",
   "stance_5": "Crisis-Hit Families",
   "stance_desc_5": "",
   "stance_6": " Radicalized Activists ",
   "stance_desc_6": "",
   "stance_7": "",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 102,
  "fields": {
   "name": "Vietnam",
   "description": "Goldwater’s presidency transformed Vietnam into a brutal, existential Cold War battleground. Rejecting containment, he escalated the conflict with massive troop surges (500,000+ by 1967), unrestricted bombing campaigns (“Operation Firestorm,” 1966–1971), and tacit nuclear brinkmanship (threatening Hanoi with “tactical options” in 1968). The war has killed 75,000+ U.S. soldiers and 2 million+ Vietnamese civilians, while inflaming domestic unrest. By 1972, the conflict is a stalemate: North Vietnam clings to the 17th parallel, propped up by Soviet arms, while Saigon’s corrupt regime survives only via U.S. occupation. Critics call it “Goldwater’s Folly”; supporters claim he “saved Asia from the red tide.”",
   "stance_1": "Triumphalist Hawks",
   "stance_desc_1": "",
   "stance_2": "Patriotic Realists",
   "stance_desc_2": "",
   "stance_3": "Ambivalent Middle",
   "stance_desc_3": "",
   "stance_4": "Anti-War Moderates",
   "stance_desc_4": "",
   "stance_5": "Radicalized Doves",
   "stance_desc_5": "",
   "stance_6": "Defeatist Left ",
   "stance_desc_6": "",
   "stance_7": "",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 103,
  "fields": {
   "name": "Social Issues",
   "description": "Goldwater’s presidency championed “states’ rights” and “traditional values,” rolling back federal civil rights enforcement, opposing school integration, and empowering conservative states to legislate on issues like abortion, voting rights, and LGBTQ+ discrimination. His alliance with Southern Dixiecrats revived segregationist policies (e.g., “Birmingham Accord” allowing literacy tests for voting), while his veto of the Equal Rights Amendment (ERA) in 1970 galvanized feminist backlash. By 1972, America is divided between a reactionary “silent majority” and insurgent movements for racial, gender, and sexual liberation.",
   "stance_1": "Traditionalist Right ",
   "stance_desc_1": "",
   "stance_2": "Libertarian Conservatives",
   "stance_desc_2": "",
   "stance_3": "Moderate Pragmatists ",
   "stance_desc_3": "",
   "stance_4": "Liberal Integrationists",
   "stance_desc_4": "",
   "stance_5": "Radical Progressives",
   "stance_desc_5": "",
   "stance_6": "Revolutionary Left",
   "stance_desc_6": "",
   "stance_7": "",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 104,
  "fields": {
   "name": "Economics",
   "description": "Goldwater’s libertarian economics massive corporate tax cuts, union-busting \"Right-to-Work\" laws, and abolition of federal welfare programs—fueled a divided, unequal recovery. Sunbelt states with oil, defense, and tech industries thrived; Rust Belt manufacturing and agrarian states collapsed into poverty. By 1972, unemployment averages 4% in Texas but 15% in Michigan. Critics blame his policies for monopolies, inflation, and a two-tiered economy; supporters credit him with \"freeing job creators\" from Big Government.",
   "stance_1": "Sunbelt Prosperity",
   "stance_desc_1": "",
   "stance_2": "Energy & Defense Havens",
   "stance_desc_2": "",
   "stance_3": " Rural Mixed Bag",
   "stance_desc_3": "",
   "stance_4": "Rust Belt Collapse ",
   "stance_desc_4": "",
   "stance_5": "Southern Exploitation",
   "stance_desc_5": "",
   "stance_6": "Urban Crisis Zones ",
   "stance_desc_6": "",
   "stance_7": "",
   "stance_desc_7": "",
   "election": 20
  }
 }
];

e.state_issue_score_json = [
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10001,
  "fields": {
   "state": 1000,
   "issue": 100,
   "state_issue_score": -0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10002,
  "fields": {
   "state": 1000,
   "issue": 101,
   "state_issue_score": -0.81,
   "weight": 0.99
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10003,
  "fields": {
   "state": 1000,
   "issue": 102,
   "state_issue_score": -0.86,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10004,
  "fields": {
   "state": 1000,
   "issue": 103,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10005,
  "fields": {
   "state": 1000,
   "issue": 104,
   "state_issue_score": 0.27,
   "weight": 1.03
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10006,
  "fields": {
   "state": 1001,
   "issue": 100,
   "state_issue_score": -0.12,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10007,
  "fields": {
   "state": 1001,
   "issue": 101,
   "state_issue_score": -0.5,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10008,
  "fields": {
   "state": 1001,
   "issue": 102,
   "state_issue_score": -0.47,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10009,
  "fields": {
   "state": 1001,
   "issue": 103,
   "state_issue_score": -0.59,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10010,
  "fields": {
   "state": 1001,
   "issue": 104,
   "state_issue_score": -0.6,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10011,
  "fields": {
   "state": 1002,
   "issue": 100,
   "state_issue_score": -0.8,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10012,
  "fields": {
   "state": 1002,
   "issue": 101,
   "state_issue_score": -0.63,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10013,
  "fields": {
   "state": 1002,
   "issue": 102,
   "state_issue_score": -0.61,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10014,
  "fields": {
   "state": 1002,
   "issue": 103,
   "state_issue_score": -0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10015,
  "fields": {
   "state": 1002,
   "issue": 104,
   "state_issue_score": -0.8,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10016,
  "fields": {
   "state": 1003,
   "issue": 100,
   "state_issue_score": -0.75,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10017,
  "fields": {
   "state": 1003,
   "issue": 101,
   "state_issue_score": -0.36,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10018,
  "fields": {
   "state": 1003,
   "issue": 102,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10019,
  "fields": {
   "state": 1003,
   "issue": 103,
   "state_issue_score": -0.82,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10020,
  "fields": {
   "state": 1003,
   "issue": 104,
   "state_issue_score": 0.27,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10021,
  "fields": {
   "state": 1004,
   "issue": 100,
   "state_issue_score": 0.24,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10022,
  "fields": {
   "state": 1004,
   "issue": 101,
   "state_issue_score": -0.6,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10023,
  "fields": {
   "state": 1004,
   "issue": 102,
   "state_issue_score": 0.23,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10024,
  "fields": {
   "state": 1004,
   "issue": 103,
   "state_issue_score": -0.16,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10025,
  "fields": {
   "state": 1004,
   "issue": 104,
   "state_issue_score": -0.81,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10026,
  "fields": {
   "state": 1005,
   "issue": 100,
   "state_issue_score": -0.19,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10027,
  "fields": {
   "state": 1005,
   "issue": 101,
   "state_issue_score": -0.5,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10028,
  "fields": {
   "state": 1005,
   "issue": 102,
   "state_issue_score": -0.12,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10029,
  "fields": {
   "state": 1005,
   "issue": 103,
   "state_issue_score": -0.2,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10030,
  "fields": {
   "state": 1005,
   "issue": 104,
   "state_issue_score": -0.36,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10031,
  "fields": {
   "state": 1006,
   "issue": 100,
   "state_issue_score": 0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10032,
  "fields": {
   "state": 1006,
   "issue": 101,
   "state_issue_score": 0.45,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10033,
  "fields": {
   "state": 1006,
   "issue": 102,
   "state_issue_score": 0.3,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10034,
  "fields": {
   "state": 1006,
   "issue": 103,
   "state_issue_score": 0.33,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10035,
  "fields": {
   "state": 1006,
   "issue": 104,
   "state_issue_score": 0.53,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10036,
  "fields": {
   "state": 1007,
   "issue": 100,
   "state_issue_score": 0.375,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10037,
  "fields": {
   "state": 1007,
   "issue": 101,
   "state_issue_score": 0.57,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10038,
  "fields": {
   "state": 1007,
   "issue": 102,
   "state_issue_score": 0.47,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10039,
  "fields": {
   "state": 1007,
   "issue": 103,
   "state_issue_score": 0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10040,
  "fields": {
   "state": 1007,
   "issue": 104,
   "state_issue_score": 0.63,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10041,
  "fields": {
   "state": 1008,
   "issue": 100,
   "state_issue_score": -0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10042,
  "fields": {
   "state": 1008,
   "issue": 101,
   "state_issue_score": -0.8,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10043,
  "fields": {
   "state": 1008,
   "issue": 102,
   "state_issue_score": -0.63,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10044,
  "fields": {
   "state": 1008,
   "issue": 103,
   "state_issue_score": -0.75,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10045,
  "fields": {
   "state": 1008,
   "issue": 104,
   "state_issue_score": -0.74,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10046,
  "fields": {
   "state": 1009,
   "issue": 100,
   "state_issue_score": -0.74,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10047,
  "fields": {
   "state": 1009,
   "issue": 101,
   "state_issue_score": -0.81,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10048,
  "fields": {
   "state": 1009,
   "issue": 102,
   "state_issue_score": -0.88,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10049,
  "fields": {
   "state": 1009,
   "issue": 103,
   "state_issue_score": -0.94,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10050,
  "fields": {
   "state": 1009,
   "issue": 104,
   "state_issue_score": 0.42,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10051,
  "fields": {
   "state": 1010,
   "issue": 100,
   "state_issue_score": 0.45,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10052,
  "fields": {
   "state": 1010,
   "issue": 101,
   "state_issue_score": 0.6,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10053,
  "fields": {
   "state": 1010,
   "issue": 102,
   "state_issue_score": 0.6,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10054,
  "fields": {
   "state": 1010,
   "issue": 103,
   "state_issue_score": 0.23,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10055,
  "fields": {
   "state": 1010,
   "issue": 104,
   "state_issue_score": -0.74,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10056,
  "fields": {
   "state": 1011,
   "issue": 100,
   "state_issue_score": -0.8,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10057,
  "fields": {
   "state": 1011,
   "issue": 101,
   "state_issue_score": -0.72,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10058,
  "fields": {
   "state": 1011,
   "issue": 102,
   "state_issue_score": -0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10059,
  "fields": {
   "state": 1011,
   "issue": 103,
   "state_issue_score": -0.92,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10060,
  "fields": {
   "state": 1011,
   "issue": 104,
   "state_issue_score": -0.42,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10061,
  "fields": {
   "state": 1012,
   "issue": 100,
   "state_issue_score": 0.43,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10062,
  "fields": {
   "state": 1012,
   "issue": 101,
   "state_issue_score": 0.25,
   "weight": 0.75
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10063,
  "fields": {
   "state": 1012,
   "issue": 102,
   "state_issue_score": 0.38,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10064,
  "fields": {
   "state": 1012,
   "issue": 103,
   "state_issue_score": 0.1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10065,
  "fields": {
   "state": 1012,
   "issue": 104,
   "state_issue_score": 0.1,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10066,
  "fields": {
   "state": 1013,
   "issue": 100,
   "state_issue_score": -0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10067,
  "fields": {
   "state": 1013,
   "issue": 101,
   "state_issue_score": -0.25,
   "weight": 0.75
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10068,
  "fields": {
   "state": 1013,
   "issue": 102,
   "state_issue_score": -0.54,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10069,
  "fields": {
   "state": 1013,
   "issue": 103,
   "state_issue_score": -0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10070,
  "fields": {
   "state": 1013,
   "issue": 104,
   "state_issue_score": -0.33,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10071,
  "fields": {
   "state": 1014,
   "issue": 100,
   "state_issue_score": -0.23,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10072,
  "fields": {
   "state": 1014,
   "issue": 101,
   "state_issue_score": -0.12,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10073,
  "fields": {
   "state": 1014,
   "issue": 102,
   "state_issue_score": -0.59,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10074,
  "fields": {
   "state": 1014,
   "issue": 103,
   "state_issue_score": -0.48,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10075,
  "fields": {
   "state": 1014,
   "issue": 104,
   "state_issue_score": -0.3,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10076,
  "fields": {
   "state": 1015,
   "issue": 100,
   "state_issue_score": -0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10077,
  "fields": {
   "state": 1015,
   "issue": 101,
   "state_issue_score": -0.55,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10078,
  "fields": {
   "state": 1015,
   "issue": 102,
   "state_issue_score": -0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10079,
  "fields": {
   "state": 1015,
   "issue": 103,
   "state_issue_score": -0.68,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10080,
  "fields": {
   "state": 1015,
   "issue": 104,
   "state_issue_score": -0.26,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10081,
  "fields": {
   "state": 1016,
   "issue": 100,
   "state_issue_score": -0.34,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10082,
  "fields": {
   "state": 1016,
   "issue": 101,
   "state_issue_score": -0.02,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10083,
  "fields": {
   "state": 1016,
   "issue": 102,
   "state_issue_score": -0.74,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10084,
  "fields": {
   "state": 1016,
   "issue": 103,
   "state_issue_score": -0.59,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10085,
  "fields": {
   "state": 1016,
   "issue": 104,
   "state_issue_score": 0.24,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10086,
  "fields": {
   "state": 1017,
   "issue": 100,
   "state_issue_score": -0.92,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10087,
  "fields": {
   "state": 1017,
   "issue": 101,
   "state_issue_score": -0.78,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10088,
  "fields": {
   "state": 1017,
   "issue": 102,
   "state_issue_score": -0.89,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10089,
  "fields": {
   "state": 1017,
   "issue": 103,
   "state_issue_score": -0.82,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10090,
  "fields": {
   "state": 1017,
   "issue": 104,
   "state_issue_score": 0.32,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10091,
  "fields": {
   "state": 1018,
   "issue": 100,
   "state_issue_score": 0.25,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10092,
  "fields": {
   "state": 1018,
   "issue": 101,
   "state_issue_score": 0.2,
   "weight": 0.75
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10093,
  "fields": {
   "state": 1018,
   "issue": 102,
   "state_issue_score": 0.1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10094,
  "fields": {
   "state": 1018,
   "issue": 103,
   "state_issue_score": 0.2,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10095,
  "fields": {
   "state": 1018,
   "issue": 104,
   "state_issue_score": -0.4,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10096,
  "fields": {
   "state": 1019,
   "issue": 100,
   "state_issue_score": 0.7,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10097,
  "fields": {
   "state": 1019,
   "issue": 101,
   "state_issue_score": 0.06,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10098,
  "fields": {
   "state": 1019,
   "issue": 102,
   "state_issue_score": 0.16,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10099,
  "fields": {
   "state": 1019,
   "issue": 103,
   "state_issue_score": 0.17,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10100,
  "fields": {
   "state": 1019,
   "issue": 104,
   "state_issue_score": 0.68,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10101,
  "fields": {
   "state": 1020,
   "issue": 100,
   "state_issue_score": 0.7,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10102,
  "fields": {
   "state": 1020,
   "issue": 101,
   "state_issue_score": 0.33,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10103,
  "fields": {
   "state": 1020,
   "issue": 102,
   "state_issue_score": 0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10104,
  "fields": {
   "state": 1020,
   "issue": 103,
   "state_issue_score": 0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10105,
  "fields": {
   "state": 1020,
   "issue": 104,
   "state_issue_score": 0.6,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10106,
  "fields": {
   "state": 1021,
   "issue": 100,
   "state_issue_score": 0.7,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10107,
  "fields": {
   "state": 1021,
   "issue": 101,
   "state_issue_score": 0.4,
   "weight": 2
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10108,
  "fields": {
   "state": 1021,
   "issue": 102,
   "state_issue_score": 0.59,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10109,
  "fields": {
   "state": 1021,
   "issue": 103,
   "state_issue_score": 0.39,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10110,
  "fields": {
   "state": 1021,
   "issue": 104,
   "state_issue_score": -0.06,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10111,
  "fields": {
   "state": 1022,
   "issue": 100,
   "state_issue_score": 0.44,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10112,
  "fields": {
   "state": 1022,
   "issue": 101,
   "state_issue_score": 0.63,
   "weight": 0.75
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10113,
  "fields": {
   "state": 1022,
   "issue": 102,
   "state_issue_score": 0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10114,
  "fields": {
   "state": 1022,
   "issue": 103,
   "state_issue_score": 0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10115,
  "fields": {
   "state": 1022,
   "issue": 104,
   "state_issue_score": 0.05,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10116,
  "fields": {
   "state": 1023,
   "issue": 100,
   "state_issue_score": -0.88,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10117,
  "fields": {
   "state": 1023,
   "issue": 101,
   "state_issue_score": -0.96,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10118,
  "fields": {
   "state": 1023,
   "issue": 102,
   "state_issue_score": -0.78,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10119,
  "fields": {
   "state": 1023,
   "issue": 103,
   "state_issue_score": -0.88,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10120,
  "fields": {
   "state": 1023,
   "issue": 104,
   "state_issue_score": 0.17,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10121,
  "fields": {
   "state": 1024,
   "issue": 100,
   "state_issue_score": -0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10122,
  "fields": {
   "state": 1024,
   "issue": 101,
   "state_issue_score": -0.3,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10123,
  "fields": {
   "state": 1024,
   "issue": 102,
   "state_issue_score": -0.54,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10124,
  "fields": {
   "state": 1024,
   "issue": 103,
   "state_issue_score": -0.29,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10125,
  "fields": {
   "state": 1024,
   "issue": 104,
   "state_issue_score": -0.21,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10126,
  "fields": {
   "state": 1025,
   "issue": 100,
   "state_issue_score": -0.6,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10127,
  "fields": {
   "state": 1025,
   "issue": 101,
   "state_issue_score": -0.5,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10128,
  "fields": {
   "state": 1025,
   "issue": 102,
   "state_issue_score": 0.1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10129,
  "fields": {
   "state": 1025,
   "issue": 103,
   "state_issue_score": -0.21,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10130,
  "fields": {
   "state": 1025,
   "issue": 104,
   "state_issue_score": -0.2,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10131,
  "fields": {
   "state": 1026,
   "issue": 100,
   "state_issue_score": -0.7,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10132,
  "fields": {
   "state": 1026,
   "issue": 101,
   "state_issue_score": -0.72,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10133,
  "fields": {
   "state": 1026,
   "issue": 102,
   "state_issue_score": -0.78,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10134,
  "fields": {
   "state": 1026,
   "issue": 103,
   "state_issue_score": -0.58,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10135,
  "fields": {
   "state": 1026,
   "issue": 104,
   "state_issue_score": -0.25,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10136,
  "fields": {
   "state": 1027,
   "issue": 100,
   "state_issue_score": -0.49,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10137,
  "fields": {
   "state": 1027,
   "issue": 101,
   "state_issue_score": -0.75,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10138,
  "fields": {
   "state": 1027,
   "issue": 102,
   "state_issue_score": -0.61,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10139,
  "fields": {
   "state": 1027,
   "issue": 103,
   "state_issue_score": -0.52,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10140,
  "fields": {
   "state": 1027,
   "issue": 104,
   "state_issue_score": -0.95,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10141,
  "fields": {
   "state": 1028,
   "issue": 100,
   "state_issue_score": 0.1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10142,
  "fields": {
   "state": 1028,
   "issue": 101,
   "state_issue_score": 0.27,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10143,
  "fields": {
   "state": 1028,
   "issue": 102,
   "state_issue_score": -0.04,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10144,
  "fields": {
   "state": 1028,
   "issue": 103,
   "state_issue_score": 0.1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10145,
  "fields": {
   "state": 1028,
   "issue": 104,
   "state_issue_score": -0.28,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10146,
  "fields": {
   "state": 1029,
   "issue": 100,
   "state_issue_score": 0.35,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10147,
  "fields": {
   "state": 1029,
   "issue": 101,
   "state_issue_score": 0.29,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10148,
  "fields": {
   "state": 1029,
   "issue": 102,
   "state_issue_score": 0.03,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10149,
  "fields": {
   "state": 1029,
   "issue": 103,
   "state_issue_score": 0,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10150,
  "fields": {
   "state": 1029,
   "issue": 104,
   "state_issue_score": 0.65,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10151,
  "fields": {
   "state": 1030,
   "issue": 100,
   "state_issue_score": -0.04,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10152,
  "fields": {
   "state": 1030,
   "issue": 101,
   "state_issue_score": -0.16,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10153,
  "fields": {
   "state": 1030,
   "issue": 102,
   "state_issue_score": -0.37,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10154,
  "fields": {
   "state": 1030,
   "issue": 103,
   "state_issue_score": -0.2,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10155,
  "fields": {
   "state": 1030,
   "issue": 104,
   "state_issue_score": -0.78,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10156,
  "fields": {
   "state": 1031,
   "issue": 100,
   "state_issue_score": 0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10157,
  "fields": {
   "state": 1031,
   "issue": 101,
   "state_issue_score": 0.33,
   "weight": 0.75
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10158,
  "fields": {
   "state": 1031,
   "issue": 102,
   "state_issue_score": 0.35,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10159,
  "fields": {
   "state": 1031,
   "issue": 103,
   "state_issue_score": 0.26,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10160,
  "fields": {
   "state": 1031,
   "issue": 104,
   "state_issue_score": 0.575,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10161,
  "fields": {
   "state": 1032,
   "issue": 100,
   "state_issue_score": -0.75,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10162,
  "fields": {
   "state": 1032,
   "issue": 101,
   "state_issue_score": -0.85,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10163,
  "fields": {
   "state": 1032,
   "issue": 102,
   "state_issue_score": -0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10164,
  "fields": {
   "state": 1032,
   "issue": 103,
   "state_issue_score": -0.92,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10165,
  "fields": {
   "state": 1032,
   "issue": 104,
   "state_issue_score": 0.39,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10166,
  "fields": {
   "state": 1033,
   "issue": 100,
   "state_issue_score": -0.475,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10167,
  "fields": {
   "state": 1033,
   "issue": 101,
   "state_issue_score": -0.74,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10168,
  "fields": {
   "state": 1033,
   "issue": 102,
   "state_issue_score": -0.48,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10169,
  "fields": {
   "state": 1033,
   "issue": 103,
   "state_issue_score": -0.59,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10170,
  "fields": {
   "state": 1033,
   "issue": 104,
   "state_issue_score": -0.4,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10171,
  "fields": {
   "state": 1034,
   "issue": 100,
   "state_issue_score": 0.36,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10172,
  "fields": {
   "state": 1034,
   "issue": 101,
   "state_issue_score": 0.25,
   "weight": 3
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10173,
  "fields": {
   "state": 1034,
   "issue": 102,
   "state_issue_score": -0.25,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10174,
  "fields": {
   "state": 1034,
   "issue": 103,
   "state_issue_score": -0.19,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10175,
  "fields": {
   "state": 1034,
   "issue": 104,
   "state_issue_score": -0.13,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10176,
  "fields": {
   "state": 1035,
   "issue": 100,
   "state_issue_score": -0.8,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10177,
  "fields": {
   "state": 1035,
   "issue": 101,
   "state_issue_score": -0.73,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10178,
  "fields": {
   "state": 1035,
   "issue": 102,
   "state_issue_score": -0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10179,
  "fields": {
   "state": 1035,
   "issue": 103,
   "state_issue_score": -0.75,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10180,
  "fields": {
   "state": 1035,
   "issue": 104,
   "state_issue_score": -0.4,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10181,
  "fields": {
   "state": 1036,
   "issue": 100,
   "state_issue_score": 0.18,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10182,
  "fields": {
   "state": 1036,
   "issue": 101,
   "state_issue_score": -0.15,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10183,
  "fields": {
   "state": 1036,
   "issue": 102,
   "state_issue_score": -0.08,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10184,
  "fields": {
   "state": 1036,
   "issue": 103,
   "state_issue_score": 0.19,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10185,
  "fields": {
   "state": 1036,
   "issue": 104,
   "state_issue_score": -0.26,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10186,
  "fields": {
   "state": 1037,
   "issue": 100,
   "state_issue_score": 0.2,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10187,
  "fields": {
   "state": 1037,
   "issue": 101,
   "state_issue_score": 0.25,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10188,
  "fields": {
   "state": 1037,
   "issue": 102,
   "state_issue_score": 0.03,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10189,
  "fields": {
   "state": 1037,
   "issue": 103,
   "state_issue_score": -0.03,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10190,
  "fields": {
   "state": 1037,
   "issue": 104,
   "state_issue_score": -0.03,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10191,
  "fields": {
   "state": 1038,
   "issue": 100,
   "state_issue_score": 0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10192,
  "fields": {
   "state": 1038,
   "issue": 101,
   "state_issue_score": 0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10193,
  "fields": {
   "state": 1038,
   "issue": 102,
   "state_issue_score": 0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10194,
  "fields": {
   "state": 1038,
   "issue": 103,
   "state_issue_score": 0.6,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10195,
  "fields": {
   "state": 1038,
   "issue": 104,
   "state_issue_score": 0.55,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10196,
  "fields": {
   "state": 1039,
   "issue": 100,
   "state_issue_score": -0.91,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10197,
  "fields": {
   "state": 1039,
   "issue": 101,
   "state_issue_score": -0.87,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10198,
  "fields": {
   "state": 1039,
   "issue": 102,
   "state_issue_score": -0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10199,
  "fields": {
   "state": 1039,
   "issue": 103,
   "state_issue_score": -0.96,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10200,
  "fields": {
   "state": 1039,
   "issue": 104,
   "state_issue_score": 0.35,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10201,
  "fields": {
   "state": 1040,
   "issue": 100,
   "state_issue_score": -0.26,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10202,
  "fields": {
   "state": 1040,
   "issue": 101,
   "state_issue_score": -0.26,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10203,
  "fields": {
   "state": 1040,
   "issue": 102,
   "state_issue_score": -0.58,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10204,
  "fields": {
   "state": 1040,
   "issue": 103,
   "state_issue_score": -0.32,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10205,
  "fields": {
   "state": 1040,
   "issue": 104,
   "state_issue_score": -0.19,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10206,
  "fields": {
   "state": 1041,
   "issue": 100,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10207,
  "fields": {
   "state": 1041,
   "issue": 101,
   "state_issue_score": -0.88,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10208,
  "fields": {
   "state": 1041,
   "issue": 102,
   "state_issue_score": -0.74,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10209,
  "fields": {
   "state": 1041,
   "issue": 103,
   "state_issue_score": -0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10210,
  "fields": {
   "state": 1041,
   "issue": 104,
   "state_issue_score": 0.35,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10211,
  "fields": {
   "state": 1042,
   "issue": 100,
   "state_issue_score": -0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10212,
  "fields": {
   "state": 1042,
   "issue": 101,
   "state_issue_score": -0.87,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10213,
  "fields": {
   "state": 1042,
   "issue": 102,
   "state_issue_score": -0.82,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10214,
  "fields": {
   "state": 1042,
   "issue": 103,
   "state_issue_score": -0.76,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10215,
  "fields": {
   "state": 1042,
   "issue": 104,
   "state_issue_score": -0.54,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10216,
  "fields": {
   "state": 1043,
   "issue": 100,
   "state_issue_score": -0.9,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10217,
  "fields": {
   "state": 1043,
   "issue": 101,
   "state_issue_score": -0.83,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10218,
  "fields": {
   "state": 1043,
   "issue": 102,
   "state_issue_score": -0.54,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10219,
  "fields": {
   "state": 1043,
   "issue": 103,
   "state_issue_score": -0.89,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10220,
  "fields": {
   "state": 1043,
   "issue": 104,
   "state_issue_score": -0.78,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10221,
  "fields": {
   "state": 1044,
   "issue": 100,
   "state_issue_score": 0.26,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10222,
  "fields": {
   "state": 1044,
   "issue": 101,
   "state_issue_score": -0.42,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10223,
  "fields": {
   "state": 1044,
   "issue": 102,
   "state_issue_score": 0.17,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10224,
  "fields": {
   "state": 1044,
   "issue": 103,
   "state_issue_score": 0.36,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10225,
  "fields": {
   "state": 1044,
   "issue": 104,
   "state_issue_score": -0.41,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10226,
  "fields": {
   "state": 1045,
   "issue": 100,
   "state_issue_score": -0.49,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10227,
  "fields": {
   "state": 1045,
   "issue": 101,
   "state_issue_score": -0.5,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10228,
  "fields": {
   "state": 1045,
   "issue": 102,
   "state_issue_score": -0.49,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10229,
  "fields": {
   "state": 1045,
   "issue": 103,
   "state_issue_score": -0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10230,
  "fields": {
   "state": 1045,
   "issue": 104,
   "state_issue_score": 0.36,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10231,
  "fields": {
   "state": 1046,
   "issue": 100,
   "state_issue_score": 0.4,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10232,
  "fields": {
   "state": 1046,
   "issue": 101,
   "state_issue_score": 0.23,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10233,
  "fields": {
   "state": 1046,
   "issue": 102,
   "state_issue_score": 0.31,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10234,
  "fields": {
   "state": 1046,
   "issue": 103,
   "state_issue_score": 0.09,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10235,
  "fields": {
   "state": 1046,
   "issue": 104,
   "state_issue_score": -0.28,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10236,
  "fields": {
   "state": 1047,
   "issue": 100,
   "state_issue_score": 0.69,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10237,
  "fields": {
   "state": 1047,
   "issue": 101,
   "state_issue_score": 0.5,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10238,
  "fields": {
   "state": 1047,
   "issue": 102,
   "state_issue_score": 0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10239,
  "fields": {
   "state": 1047,
   "issue": 103,
   "state_issue_score": 0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10240,
  "fields": {
   "state": 1047,
   "issue": 104,
   "state_issue_score": 0.5,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10241,
  "fields": {
   "state": 1048,
   "issue": 100,
   "state_issue_score": 0.29,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10242,
  "fields": {
   "state": 1048,
   "issue": 101,
   "state_issue_score": 0.32,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10243,
  "fields": {
   "state": 1048,
   "issue": 102,
   "state_issue_score": 0.36,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10244,
  "fields": {
   "state": 1048,
   "issue": 103,
   "state_issue_score": 0.64,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10245,
  "fields": {
   "state": 1048,
   "issue": 104,
   "state_issue_score": -0.625,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10246,
  "fields": {
   "state": 1049,
   "issue": 100,
   "state_issue_score": 0.16,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10247,
  "fields": {
   "state": 1049,
   "issue": 101,
   "state_issue_score": 0.31,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10248,
  "fields": {
   "state": 1049,
   "issue": 102,
   "state_issue_score": 0.22,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10249,
  "fields": {
   "state": 1049,
   "issue": 103,
   "state_issue_score": 0.2,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10250,
  "fields": {
   "state": 1049,
   "issue": 104,
   "state_issue_score": 0.07,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10251,
  "fields": {
   "state": 1050,
   "issue": 100,
   "state_issue_score": -0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10252,
  "fields": {
   "state": 1050,
   "issue": 101,
   "state_issue_score": -0.83,
   "weight": 0.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10253,
  "fields": {
   "state": 1050,
   "issue": 102,
   "state_issue_score": -0.79,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10254,
  "fields": {
   "state": 1050,
   "issue": 103,
   "state_issue_score": -0.82,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10255,
  "fields": {
   "state": 1050,
   "issue": 104,
   "state_issue_score": -0.27,
   "weight": 1.5
  }
 }
];

e.candidate_issue_score_json = [
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10256,
  "fields": {
   "candidate": 200,
   "issue": 100,
   "issue_score": -0.83
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10257,
  "fields": {
   "candidate": 200,
   "issue": 101,
   "issue_score": -0.94
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10258,
  "fields": {
   "candidate": 200,
   "issue": 102,
   "issue_score": -0.78
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10259,
  "fields": {
   "candidate": 200,
   "issue": 103,
   "issue_score": -0.88
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10260,
  "fields": {
   "candidate": 200,
   "issue": 104,
   "issue_score": -0.79
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10261,
  "fields": {
   "candidate": 201,
   "issue": 100,
   "issue_score": 0.72
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10262,
  "fields": {
   "candidate": 201,
   "issue": 101,
   "issue_score": 0.63
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10263,
  "fields": {
   "candidate": 201,
   "issue": 102,
   "issue_score": 0.64
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10264,
  "fields": {
   "candidate": 201,
   "issue": 103,
   "issue_score": 0.56
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10265,
  "fields": {
   "candidate": 201,
   "issue": 104,
   "issue_score": 0.56
  }
 }
];

e.running_mate_issue_score_json = [
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10266,
  "fields": {
   "candidate": 204,
   "issue": 100,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10267,
  "fields": {
   "candidate": 204,
   "issue": 101,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10268,
  "fields": {
   "candidate": 204,
   "issue": 102,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10269,
  "fields": {
   "candidate": 204,
   "issue": 103,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10270,
  "fields": {
   "candidate": 204,
   "issue": 104,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10271,
  "fields": {
   "candidate": 205,
   "issue": 100,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10272,
  "fields": {
   "candidate": 205,
   "issue": 101,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10273,
  "fields": {
   "candidate": 205,
   "issue": 102,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10274,
  "fields": {
   "candidate": 205,
   "issue": 103,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10275,
  "fields": {
   "candidate": 205,
   "issue": 104,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10276,
  "fields": {
   "candidate": 208,
   "issue": 100,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10277,
  "fields": {
   "candidate": 208,
   "issue": 101,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10278,
  "fields": {
   "candidate": 208,
   "issue": 102,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10279,
  "fields": {
   "candidate": 208,
   "issue": 103,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10280,
  "fields": {
   "candidate": 208,
   "issue": 104,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10281,
  "fields": {
   "candidate": 211,
   "issue": 100,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10282,
  "fields": {
   "candidate": 211,
   "issue": 101,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10283,
  "fields": {
   "candidate": 211,
   "issue": 102,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10284,
  "fields": {
   "candidate": 211,
   "issue": 103,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10285,
  "fields": {
   "candidate": 211,
   "issue": 104,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10286,
  "fields": {
   "candidate": 209,
   "issue": 100,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10287,
  "fields": {
   "candidate": 209,
   "issue": 101,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10288,
  "fields": {
   "candidate": 209,
   "issue": 102,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10289,
  "fields": {
   "candidate": 209,
   "issue": 103,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10290,
  "fields": {
   "candidate": 209,
   "issue": 104,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10291,
  "fields": {
   "candidate": 210,
   "issue": 100,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10292,
  "fields": {
   "candidate": 210,
   "issue": 101,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10293,
  "fields": {
   "candidate": 210,
   "issue": 102,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10294,
  "fields": {
   "candidate": 210,
   "issue": 103,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10295,
  "fields": {
   "candidate": 210,
   "issue": 104,
   "issue_score": 0
  }
 }
];

e.candidate_state_multiplier_json = [
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10296,
  "fields": {
   "candidate": 200,
   "state": 1000,
   "state_multiplier": 1.19
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10297,
  "fields": {
   "candidate": 201,
   "state": 1000,
   "state_multiplier": 2.5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10298,
  "fields": {
   "candidate": 200,
   "state": 1001,
   "state_multiplier": 0.96
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10299,
  "fields": {
   "candidate": 201,
   "state": 1001,
   "state_multiplier": 1.08
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10300,
  "fields": {
   "candidate": 200,
   "state": 1002,
   "state_multiplier": 0.37
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10301,
  "fields": {
   "candidate": 201,
   "state": 1002,
   "state_multiplier": 0.75
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10302,
  "fields": {
   "candidate": 200,
   "state": 1003,
   "state_multiplier": 0.96
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10303,
  "fields": {
   "candidate": 201,
   "state": 1003,
   "state_multiplier": 1.4
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10304,
  "fields": {
   "candidate": 200,
   "state": 1004,
   "state_multiplier": 1.28
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10305,
  "fields": {
   "candidate": 201,
   "state": 1004,
   "state_multiplier": 1.42
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10306,
  "fields": {
   "candidate": 200,
   "state": 1005,
   "state_multiplier": 1.23
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10307,
  "fields": {
   "candidate": 201,
   "state": 1005,
   "state_multiplier": 0.8
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10308,
  "fields": {
   "candidate": 200,
   "state": 1006,
   "state_multiplier": 2.19
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10309,
  "fields": {
   "candidate": 201,
   "state": 1006,
   "state_multiplier": 0.884
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10310,
  "fields": {
   "candidate": 200,
   "state": 1007,
   "state_multiplier": 3.14
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10311,
  "fields": {
   "candidate": 201,
   "state": 1007,
   "state_multiplier": 0.915
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10312,
  "fields": {
   "candidate": 200,
   "state": 1008,
   "state_multiplier": 1.22
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10313,
  "fields": {
   "candidate": 201,
   "state": 1008,
   "state_multiplier": 3.3
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10314,
  "fields": {
   "candidate": 200,
   "state": 1009,
   "state_multiplier": 3.28
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10315,
  "fields": {
   "candidate": 201,
   "state": 1009,
   "state_multiplier": 4.97
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10316,
  "fields": {
   "candidate": 200,
   "state": 1010,
   "state_multiplier": 1.1
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10317,
  "fields": {
   "candidate": 201,
   "state": 1010,
   "state_multiplier": 1.285
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10318,
  "fields": {
   "candidate": 200,
   "state": 1011,
   "state_multiplier": 0.26
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10319,
  "fields": {
   "candidate": 201,
   "state": 1011,
   "state_multiplier": 0.528
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10320,
  "fields": {
   "candidate": 200,
   "state": 1012,
   "state_multiplier": 2.31
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10321,
  "fields": {
   "candidate": 201,
   "state": 1012,
   "state_multiplier": 1.23
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10322,
  "fields": {
   "candidate": 200,
   "state": 1013,
   "state_multiplier": 0.96
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10323,
  "fields": {
   "candidate": 201,
   "state": 1013,
   "state_multiplier": 0.84
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10324,
  "fields": {
   "candidate": 200,
   "state": 1014,
   "state_multiplier": 0.89
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10325,
  "fields": {
   "candidate": 201,
   "state": 1014,
   "state_multiplier": 0.91
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10326,
  "fields": {
   "candidate": 200,
   "state": 1015,
   "state_multiplier": 0.52
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10327,
  "fields": {
   "candidate": 201,
   "state": 1015,
   "state_multiplier": 0.57
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10328,
  "fields": {
   "candidate": 200,
   "state": 1016,
   "state_multiplier": 1.17
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10329,
  "fields": {
   "candidate": 201,
   "state": 1016,
   "state_multiplier": 1.17
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10330,
  "fields": {
   "candidate": 200,
   "state": 1017,
   "state_multiplier": 1.19
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10331,
  "fields": {
   "candidate": 201,
   "state": 1017,
   "state_multiplier": 1.92
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10332,
  "fields": {
   "candidate": 200,
   "state": 1018,
   "state_multiplier": 1.34
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10333,
  "fields": {
   "candidate": 201,
   "state": 1018,
   "state_multiplier": 1.11
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10334,
  "fields": {
   "candidate": 200,
   "state": 1019,
   "state_multiplier": 4.08
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10335,
  "fields": {
   "candidate": 201,
   "state": 1019,
   "state_multiplier": 1.589
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10336,
  "fields": {
   "candidate": 200,
   "state": 1020,
   "state_multiplier": 3.78
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10337,
  "fields": {
   "candidate": 201,
   "state": 1020,
   "state_multiplier": 1.103
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10338,
  "fields": {
   "candidate": 200,
   "state": 1021,
   "state_multiplier": 5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10339,
  "fields": {
   "candidate": 201,
   "state": 1021,
   "state_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10340,
  "fields": {
   "candidate": 200,
   "state": 1022,
   "state_multiplier": 3.53
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10341,
  "fields": {
   "candidate": 201,
   "state": 1022,
   "state_multiplier": 1.34
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10342,
  "fields": {
   "candidate": 200,
   "state": 1023,
   "state_multiplier": 1.19
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10343,
  "fields": {
   "candidate": 201,
   "state": 1023,
   "state_multiplier": 2.08
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10344,
  "fields": {
   "candidate": 200,
   "state": 1024,
   "state_multiplier": 1.02
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10345,
  "fields": {
   "candidate": 201,
   "state": 1024,
   "state_multiplier": 0.99
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10346,
  "fields": {
   "candidate": 200,
   "state": 1025,
   "state_multiplier": 1.4
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10347,
  "fields": {
   "candidate": 201,
   "state": 1025,
   "state_multiplier": 1.08
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10348,
  "fields": {
   "candidate": 200,
   "state": 1026,
   "state_multiplier": 0.41
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10349,
  "fields": {
   "candidate": 201,
   "state": 1026,
   "state_multiplier": 0.53
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10350,
  "fields": {
   "candidate": 200,
   "state": 1027,
   "state_multiplier": 0.55
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10351,
  "fields": {
   "candidate": 201,
   "state": 1027,
   "state_multiplier": 1.21
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10352,
  "fields": {
   "candidate": 200,
   "state": 1028,
   "state_multiplier": 1.49
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10353,
  "fields": {
   "candidate": 201,
   "state": 1028,
   "state_multiplier": 0.977
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10354,
  "fields": {
   "candidate": 200,
   "state": 1029,
   "state_multiplier": 2.36
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10355,
  "fields": {
   "candidate": 201,
   "state": 1029,
   "state_multiplier": 1.004
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10356,
  "fields": {
   "candidate": 200,
   "state": 1030,
   "state_multiplier": 0.93
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10357,
  "fields": {
   "candidate": 201,
   "state": 1030,
   "state_multiplier": 0.97
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10358,
  "fields": {
   "candidate": 200,
   "state": 1031,
   "state_multiplier": 2.94
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10359,
  "fields": {
   "candidate": 201,
   "state": 1031,
   "state_multiplier": 1.12
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10360,
  "fields": {
   "candidate": 200,
   "state": 1032,
   "state_multiplier": 0.49
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10361,
  "fields": {
   "candidate": 201,
   "state": 1032,
   "state_multiplier": 0.71
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10362,
  "fields": {
   "candidate": 200,
   "state": 1033,
   "state_multiplier": 0.8
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10363,
  "fields": {
   "candidate": 201,
   "state": 1033,
   "state_multiplier": 0.81
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10364,
  "fields": {
   "candidate": 200,
   "state": 1034,
   "state_multiplier": 4.52
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10365,
  "fields": {
   "candidate": 201,
   "state": 1034,
   "state_multiplier": 0.39
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10366,
  "fields": {
   "candidate": 200,
   "state": 1035,
   "state_multiplier": 0.3
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10367,
  "fields": {
   "candidate": 201,
   "state": 1035,
   "state_multiplier": 0.485
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10368,
  "fields": {
   "candidate": 200,
   "state": 1036,
   "state_multiplier": 1.15
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10369,
  "fields": {
   "candidate": 201,
   "state": 1036,
   "state_multiplier": 0.83
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10370,
  "fields": {
   "candidate": 200,
   "state": 1037,
   "state_multiplier": 1.33
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10371,
  "fields": {
   "candidate": 201,
   "state": 1037,
   "state_multiplier": 0.984
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10372,
  "fields": {
   "candidate": 200,
   "state": 1038,
   "state_multiplier": 5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10373,
  "fields": {
   "candidate": 201,
   "state": 1038,
   "state_multiplier": 0.55
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10374,
  "fields": {
   "candidate": 200,
   "state": 1039,
   "state_multiplier": 0.49
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10375,
  "fields": {
   "candidate": 201,
   "state": 1039,
   "state_multiplier": 0.87
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10376,
  "fields": {
   "candidate": 200,
   "state": 1040,
   "state_multiplier": 0.73
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10377,
  "fields": {
   "candidate": 201,
   "state": 1040,
   "state_multiplier": 0.74
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10378,
  "fields": {
   "candidate": 200,
   "state": 1041,
   "state_multiplier": 0.49
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10379,
  "fields": {
   "candidate": 201,
   "state": 1041,
   "state_multiplier": 0.71
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10380,
  "fields": {
   "candidate": 200,
   "state": 1042,
   "state_multiplier": 0.36
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10381,
  "fields": {
   "candidate": 201,
   "state": 1042,
   "state_multiplier": 0.9
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10382,
  "fields": {
   "candidate": 200,
   "state": 1043,
   "state_multiplier": 0.23
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10383,
  "fields": {
   "candidate": 201,
   "state": 1043,
   "state_multiplier": 0.656
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10384,
  "fields": {
   "candidate": 200,
   "state": 1044,
   "state_multiplier": 1.88
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10385,
  "fields": {
   "candidate": 201,
   "state": 1044,
   "state_multiplier": 1.487
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10386,
  "fields": {
   "candidate": 200,
   "state": 1045,
   "state_multiplier": 1.33
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10387,
  "fields": {
   "candidate": 201,
   "state": 1045,
   "state_multiplier": 1.079
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10388,
  "fields": {
   "candidate": 200,
   "state": 1046,
   "state_multiplier": 1.51
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10389,
  "fields": {
   "candidate": 201,
   "state": 1046,
   "state_multiplier": 1.13
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10390,
  "fields": {
   "candidate": 200,
   "state": 1047,
   "state_multiplier": 4.49
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10391,
  "fields": {
   "candidate": 201,
   "state": 1047,
   "state_multiplier": 13.948
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10392,
  "fields": {
   "candidate": 200,
   "state": 1048,
   "state_multiplier": 0.81
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10393,
  "fields": {
   "candidate": 201,
   "state": 1048,
   "state_multiplier": 0.597
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10394,
  "fields": {
   "candidate": 200,
   "state": 1049,
   "state_multiplier": 2.31
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10395,
  "fields": {
   "candidate": 201,
   "state": 1049,
   "state_multiplier": 0.97
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10396,
  "fields": {
   "candidate": 200,
   "state": 1050,
   "state_multiplier": 0.54
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10397,
  "fields": {
   "candidate": 201,
   "state": 1050,
   "state_multiplier": 0.92
  }
 }
];

e.answers_json = [
 {
  "model": "campaign_trail.answer",
  "pk": 5352,
  "fields": {
   "question": 1045,
   "description": "I'll double down on the war. I was against it before anyone else in this race, and I'll say so in every town: Humphrey waffled, Muskie wants peace with honor, I want peace."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5353,
  "fields": {
   "question": 1045,
   "description": "I'll run as the civil rights candidate, without apology. Black voters, young liberals, and the Northern moderates who are ashamed of what Goldwater did to the South."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5354,
  "fields": {
   "question": 1045,
   "description": "I'll take Muskie's moderates by promising them something real: a thousand dollars a year for every American, paid for by cutting the Pentagon. Muskie is a Wall Street Democrat. I'm not."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5355,
  "fields": {
   "question": 1045,
   "description": "I'll build something nobody has tried: students, Black voters, and the union men who are tired of their own bosses. Doorbells, not machines."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5356,
  "fields": {
   "question": 1046,
   "description": "From Portland to the Bronx, we all want fairness. I'll tax the war profiteers to pay for health care and Main Street. A future that works for everyone."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5357,
  "fields": {
   "question": 1046,
   "description": "Ed Muskie and I both fought for families, not factions. I'll end the war and rebuild Main Street with fair taxes, new jobs and honest government."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5358,
  "fields": {
   "question": 1046,
   "description": "John Lindsay proved a city can be a beacon of justice. I'll build schools, not jails; subways, not bombers. Every Main Street a fair street."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5359,
  "fields": {
   "question": 1047,
   "description": "Get me Hubert's people first thing tomorrow: his labor endorsements, his Midwest organizers. And draft a statement that isn't a victory lap. Make it about him, not me."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5350,
  "fields": {
   "question": 2042,
   "description": "Sarge built the <span class=\"gg-tip\">Peace Corps<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Peace_Corps_logo.svg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Peace Corps</b>John F. Kennedy's volunteer program, built from nothing by Sargent Shriver. The Goldwater Administration cut its budget in half; to Democrats, it's a symbol of everything they lost.</span></span> out of nothing. He's the best of liberal pragmatism: idealism with results. With him, we bring back the New Deal Democrats and the moderates who still believe government can do good."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5351,
  "fields": {
   "question": 2042,
   "description": "Sarge is a Catholic from the Midwest, and he talks like one. He'll lock down the Catholic vote in Pennsylvania, win me Ohio and Wisconsin, and soften my image in Reagan's Sun Belt."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5348,
  "fields": {
   "question": 2043,
   "description": "Shirley Chisholm isn't a symbol, she's a warrior. Racial justice, equality for women, economic fairness: she's fought for all of it, unbought and unbossed. Together, we'll prove this party belongs to the people."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5349,
  "fields": {
   "question": 2043,
   "description": "Shirley is the first Black woman in Congress, and the whole country knows her name. She'll turn out the cities from New York to Chicago, Black voters in the South, and the progressives I need in Michigan and Pennsylvania."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5346,
  "fields": {
   "question": 2044,
   "description": "Fritz Mondale is the workhorse of the Senate: labor, civil rights, health care. He's proof that this movement isn't just idealism. It delivers."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5347,
  "fields": {
   "question": 2044,
   "description": "Fritz locks down the Upper Midwest. The union halls from Detroit to Milwaukee love him, and he can win back the blue-collar Democrats Reagan is stealing in Ohio and Pennsylvania."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5360,
  "fields": {
   "question": 1048,
   "description": "Tonight we declare that America's soul is not for sale. We'll end this immoral war, tear down the walls of racism, and make health care a right. To those who say we're too bold, history does not bend toward caution."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5361,
  "fields": {
   "question": 1048,
   "description": "Patriotism isn't waving a flag. It's feeding a hungry child, healing a veteran, and paying your fair share. People over Pentagon contracts, workers over Wall Street."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5362,
  "fields": {
   "question": 1048,
   "description": "I make you this contract. Within one year, no child will go hungry, no American will die in Vietnam, and no millionaire will pay less tax than his secretary. Hold me to it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5363,
  "fields": {
   "question": 1049,
   "description": "I'll stay above the fight and send people they respect, governors, senators, Sarge or Fritz, to campaign with them. Unity is a moral duty."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5364,
  "fields": {
   "question": 1049,
   "description": "I'll give them something they can take home. Phased redeployment instead of immediate withdrawal, and an exemption in the wealth tax for small businesses."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5365,
  "fields": {
   "question": 1049,
   "description": "I'll admit I was too harsh in the primaries, and I'll meet each of them privately. From now on, every speech is about unity."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5366,
  "fields": {
   "question": 1049,
   "description": "I'll ignore them. I'll go straight to the unions, the students and the progressives with an even bolder message. Anyone who won't campaign for me is Reagan's silent ally."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5401,
  "fields": {
   "question": 1060,
   "description": "I wonder who he chose?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5402,
  "fields": {
   "question": 1060,
   "description": "I wonder who he chose?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5403,
  "fields": {
   "question": 1060,
   "description": "I wonder who he chose?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5367,
  "fields": {
   "question": 1050,
   "description": "We'll organize door to door: young voters, minorities, anti-war activists. Campus rallies and community meetings, not television ads."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5368,
  "fields": {
   "question": 1050,
   "description": "Pocketbook issues, every day: price controls, union jobs, tax reform. I'll talk about Vietnam only when asked, and I'll stand next to labor at every stop."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5369,
  "fields": {
   "question": 1050,
   "description": "This election is a choice between compassion and Reagan's cold conservatism. His record on civil rights, his Medicaid cuts, the way he talks about protesters. And my running mate stands for unity."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5370,
  "fields": {
   "question": 1050,
   "description": "Promises with deadlines, so people can trust them: out of Vietnam in 90 days, a wealth tax in 100 days, a million new jobs in the first year. Let Reagan explain what “morning in America” means."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5371,
  "fields": {
   "question": 1051,
   "description": "I'll go to Paris and meet the North Vietnamese delegation myself, to restart the talks Goldwater walked away from. Only one candidate in this race can end the war."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5372,
  "fields": {
   "question": 1051,
   "description": "I'll go to Jerusalem and Cairo. Peace in the Middle East takes courage, not bombs: Israel's right to exist, and the Palestinians' right to dignity."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5373,
  "fields": {
   "question": 1051,
   "description": "I'll go to Bonn, London and Berlin. Our allies are nervous about Reagan. At the <span class=\"gg-tip\">Berlin Wall<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Bundesarchiv_Bild_173-1321,_Berlin,_Mauerbau.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Berlin Wall</b>Built in 1961 to stop East Germans from fleeing west. In 1969, the Goldwater Administration nearly went to war over it.</span></span>, I'll promise partnership, not brinkmanship."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5374,
  "fields": {
   "question": 1051,
   "description": "I'll go to Santiago and meet President <span class=\"gg-tip\">Allende<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://hips.hearstapps.com/hmg-prod/images/gettyimages-515108060.jpg?resize=1200:*\" data-alt=\"https://th.bing.com/th/id/R.f9318f16471505bb019a4381aad0092c?rik=Y7%2bKeGw1BAnfnw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Salvador Allende</b>Chile's Marxist President since 1970. Washington under Goldwater has done everything short of invading to get rid of him.</span></span>, condemn our interference in Latin America, and promise that the United States will stop overthrowing governments it doesn't like."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5375,
  "fields": {
   "question": 1052,
   "description": "I'll restart the peace talks, withdraw in six months as the prisoners come home, and give asylum to the South Vietnamese who stood with us. No more blank checks for Saigon."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5376,
  "fields": {
   "question": 1052,
   "description": "Every American soldier home within 90 days of my inauguration. No more draft exemptions for the rich. Every dollar saved goes to veterans' hospitals and diplomacy."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5377,
  "fields": {
   "question": 1052,
   "description": "Our troops come home immediately. Aid to South Vietnam continues only if they hold free elections, end the corruption, and respect human rights. No more dictatorships on our dime."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5610,
  "fields": {
   "question": 1103,
   "description": "I'll repeal it on my first day, free every detainee who hasn't been charged with a real crime, and open the FBI files to a Senate investigation."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5611,
  "fields": {
   "question": 1103,
   "description": "We'll replace it with a law that works: warrants for every wiretap, a judge for every arrest, and real money for the police who need it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5612,
  "fields": {
   "question": 1103,
   "description": "I won't campaign on it. People are frightened, and I can't win this election defending rioters."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5378,
  "fields": {
   "question": 1053,
   "description": "This endorsement is overrated. I can reach the rank and file directly. My priority is <span class=\"gg-tip\">George Meany<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://thumbs.worthpoint.com/zoom/images1/1/0518/04/george-meany-inscribed-photo-afl-cio_1_feaf48233bf836d0b0214527ed36bf7c.jpg\" data-alt=\"https://th.bing.com/th/id/R.8942ad758d115e6a0ebc3676910ad643?rik=5Rd4PaA2l%2bWaWw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">George Meany</b>President of the AFL-CIO since 1955. A plumber from the Bronx who hates Communists, hippies and losing, in roughly that order.</span></span> himself, this fall, one man to another."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5379,
  "fields": {
   "question": 1053,
   "description": "We can't afford to lose them. Illinois depends on the unions, and Daley isn't lifting a finger. I'll meet the <span class=\"gg-tip\">AFL-CIO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flint_Sit-Down_Strike_window.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">AFL-CIO</b>The giant federation of American unions, led by the gruff, cigar-chomping George Meany. It has endorsed every Democrat since 1955, and has never been less sure it wants to.</span></span> leaders privately, and I'm ready to make real concessions."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5380,
  "fields": {
   "question": 1053,
   "description": "We can't afford to lose them. Illinois depends on the unions, and Daley isn't lifting a finger. I'll meet the <span class=\"gg-tip\">AFL-CIO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flint_Sit-Down_Strike_window.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">AFL-CIO</b>The giant federation of American unions, led by the gruff, cigar-chomping George Meany. It has endorsed every Democrat since 1955, and has never been less sure it wants to.</span></span> leaders privately, and I'm ready to make real concessions."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5381,
  "fields": {
   "question": 1053,
   "description": "We can't afford to lose them. Illinois depends on the unions, and Daley isn't lifting a finger. I'll meet the <span class=\"gg-tip\">AFL-CIO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flint_Sit-Down_Strike_window.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">AFL-CIO</b>The giant federation of American unions, led by the gruff, cigar-chomping George Meany. It has endorsed every Democrat since 1955, and has never been less sure it wants to.</span></span> leaders privately, and I'm ready to make real concessions."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5382,
  "fields": {
   "question": 1054,
   "description": "Absolutely. I'll talk to Mr. Staley myself. He'll find my farm policy does more for farmers than anything <span class=\"gg-tip\">Earl Butz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://www.walthercollection.com/files/artworks/_fullLg/ra-1929-051.jpg\" data-alt=\"https://th.bing.com/th/id/R.25ed50815cec81944f22eded66bb8e95?rik=EP4M3Awnr1wZjQ&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Earl Butz</b>President Goldwater's Secretary of Agriculture, who told farmers to “get big or get out.” A lot of them got out.</span></span> has done."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5383,
  "fields": {
   "question": 1054,
   "description": "The farm states won't decide this election. Let's spend the time in the industrial Midwest."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5384,
  "fields": {
   "question": 1054,
   "description": "Absolutely. I'll talk to Mr. Staley myself. He'll find my farm policy does more for farmers than anything <span class=\"gg-tip\">Earl Butz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://www.walthercollection.com/files/artworks/_fullLg/ra-1929-051.jpg\" data-alt=\"https://th.bing.com/th/id/R.25ed50815cec81944f22eded66bb8e95?rik=EP4M3Awnr1wZjQ&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Earl Butz</b>President Goldwater's Secretary of Agriculture, who told farmers to “get big or get out.” A lot of them got out.</span></span> has done."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5385,
  "fields": {
   "question": 1054,
   "description": "Absolutely. I'll talk to Mr. Staley myself. He'll find my farm policy does more for farmers than anything <span class=\"gg-tip\">Earl Butz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://www.walthercollection.com/files/artworks/_fullLg/ra-1929-051.jpg\" data-alt=\"https://th.bing.com/th/id/R.25ed50815cec81944f22eded66bb8e95?rik=EP4M3Awnr1wZjQ&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Earl Butz</b>President Goldwater's Secretary of Agriculture, who told farmers to “get big or get out.” A lot of them got out.</span></span> has done."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5387,
  "fields": {
   "question": 1055,
   "description": "Fritz Mondale isn't the enemy. Reagan is. Together we'll fight for health care, tax the rich, and end this war. Don't let perfect be the enemy of progress."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5388,
  "fields": {
   "question": 1055,
   "description": "This election isn't about who stands beside me. It's about who stands behind me: you. Stop nitpicking and start organizing. Our revolution can't wait."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5389,
  "fields": {
   "question": 1056,
   "description": "The campuses. Free tuition, an end to the draft, and Eleanor's teacher's voice. If anyone can make a parent trust a college kid, it's her."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5390,
  "fields": {
   "question": 1056,
   "description": "VA hospitals and Gold Star families. Bring them home and heal them: that's not anti-military, it's pro-soldier."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5391,
  "fields": {
   "question": 1056,
   "description": "The farm belt. Family farms in the Midwest and the Plains, the Save the Family Farm plan, and stories about growing up in South Dakota."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5392,
  "fields": {
   "question": 1056,
   "description": "Women voters: childcare, health care, equal pay. Town halls with working mothers, and Eleanor as one of them."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5393,
  "fields": {
   "question": 1057,
   "description": "The system is rigged for the powerful. The wealthy are going to pay their fair share, so working families can breathe."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5394,
  "fields": {
   "question": 1057,
   "description": "A thousand dollars a year for every American, paid for by taxing the top earners and the corporations. The end of poverty in this country."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5395,
  "fields": {
   "question": 1057,
   "description": "Bridges, not bombers. A green jobs corps to put Americans to work and clean up the air our children breathe."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5396,
  "fields": {
   "question": 1058,
   "description": "Every speech, every ad, every debate. Thirty-five missions over Germany. Reagan can explain where he was."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5397,
  "fields": {
   "question": 1058,
   "description": "Only when we talk about defense or veterans. The rest of the time, the economy and the war."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5398,
  "fields": {
   "question": 1059,
   "description": "I won't touch it. It's a partisan distraction, and I'm staying on message."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5399,
  "fields": {
   "question": 1059,
   "description": "Let's unpack Reagan's little rhyme. Amnesty? Compassion for young men forced into an immoral war. Abortion? Trusting women with their own health. Acid? Ending a failed drug war and treating addiction like the illness it is."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5400,
  "fields": {
   "question": 1059,
   "description": "While Reagan plays word games, your grocery bill keeps going up. Let's talk about inflation, corporate greed, and a thousand dollars back in your pocket."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5408,
  "fields": {
   "question": 1061,
   "description": "I'll expand the programs Goldwater gutted: universal childcare, job training, higher Social Security, all paid for by the top earners and the corporations."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5409,
  "fields": {
   "question": 1061,
   "description": "I'll replace means-tested welfare with a federal job guarantee at union wages for every able-bodied adult, and real support for the disabled and the elderly."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5410,
  "fields": {
   "question": 1062,
   "description": "I'll tone down the youth rhetoric and talk about issues everybody shares, and quietly expand draft exemptions and student loan relief."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5411,
  "fields": {
   "question": 1062,
   "description": "Campus organizing, free concerts, voter registration drives. End the draft, free college, and legal marijuana."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5412,
  "fields": {
   "question": 1062,
   "description": "I'll go all the way: legal marijuana, out of Vietnam now, and a cabinet adviser under thirty. Let the moderates complain."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5404,
  "fields": {
   "question": 1063,
   "description": "Absolutely. Let's take him on."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5405,
  "fields": {
   "question": 1063,
   "description": "Absolutely. Let's take him on."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5406,
  "fields": {
   "question": 1063,
   "description": "Absolutely. Let's take him on."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5407,
  "fields": {
   "question": 1063,
   "description": "No. I won't give him the spotlight."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5413,
  "fields": {
   "question": 1064,
   "description": "I'll take it to the <span class=\"gg-tip\">UN Security Council<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/UN-Sicherheitsrat_-_UN_Security_Council_-_New_York_City_-_2014_01_06.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">UN Security Council</b>The fifteen-member council that keeps the world's peace, at least on paper. Five permanent members hold a veto, and in 1972 Moscow uses it on everything about France.</span></span>: targeted sanctions on the extremists of every side, with humanitarian aid exempted."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5414,
  "fields": {
   "question": 1064,
   "description": "I'll send <span class=\"gg-tip\">Peace Corps<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Peace_Corps_logo.svg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Peace Corps</b>John F. Kennedy's volunteer program, built from nothing by Sargent Shriver. The Goldwater Administration cut its budget in half; to Democrats, it's a symbol of everything they lost.</span></span> volunteers, with UN approval, to deliver aid and rebuild in the neutral zones, and support the people trying to stop the killing."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5415,
  "fields": {
   "question": 1064,
   "description": "I'll broker a ceasefire through back channels, then demand internationally supervised elections, with amnesty for every faction that lays down its arms."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5613,
  "fields": {
   "question": 1104,
   "description": "Full sanctions: no trade, no loans, no uranium, and a UN arms embargo. America will not buy a naval base with the freedom of twenty million people."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5614,
  "fields": {
   "question": 1104,
   "description": "We cut off military aid and refuse recognition, but we keep talking to everyone, including the generals, to stop a bloodbath."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5615,
  "fields": {
   "question": 1104,
   "description": "It's an internal affair. I'm against intervention everywhere, and that has to include Africa."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5416,
  "fields": {
   "question": 1065,
   "description": "This invasion is a catastrophic betrayal of American lives. Goldwater is sacrificing thousands more young men to save his pride. I mourn the soldiers we lost in the ambush, and I'm furious at the men who sent them. I'll fight to cut off every dollar for this escalation and bring every soldier home."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5421,
  "fields": {
   "question": 1066,
   "description": "Your paycheck is shrinking because Reagan's friends pocket billions for bombs. I'll tax the war profiteers, cut your bills, and put you first. No more trickle-down: bottom-up."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5422,
  "fields": {
   "question": 1066,
   "description": "This election isn't left against right. It's right against wrong. We'll stop the bombs, bring our soldiers home, and finally confront the racism, the greed and the lies. Choose justice over chaos."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5423,
  "fields": {
   "question": 1066,
   "description": "Let's end the shouting. I see your struggles and I respect your values. An America where we argue without hate, fight poverty instead of each other, and honor service over cynicism."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5424,
  "fields": {
   "question": 1066,
   "description": "This is our last chance to save democracy from the oligarchs and the bigots. We'll end the war, guarantee health care, and put the polluters in jail. No more delays: join the revolution!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5417,
  "fields": {
   "question": 1067,
   "description": "Texas and Florida: the military towns, the Latino neighborhoods, the new suburbs."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5418,
  "fields": {
   "question": 1067,
   "description": "Philadelphia, Boston and Baltimore: diverse, anti-war, and full of union halls."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5419,
  "fields": {
   "question": 1067,
   "description": "The campuses, the research towns, and the coast: San Francisco, Seattle."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5420,
  "fields": {
   "question": 1067,
   "description": "The union halls, the factory towns and the farm country, battered by inflation and war spending."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5264,
  "fields": {
   "question": 1000,
   "description": "Law and order first. We'll expand the prisons, fund the police, and get the radical agitators off the campuses. And we'll cut regulations and taxes for working families. California will lead, and Washington will follow."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5265,
  "fields": {
   "question": 1000,
   "description": "Eight years of President Goldwater have taught Californians the value of freedom from federal interference. We'll keep standing for states' rights, safe neighborhoods, and no mandates from Washington."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5267,
  "fields": {
   "question": 1000,
   "description": "Education. We'll give parents a real voice, get the radical curricula out of our schools, and build vocational training. A skilled workforce will carry this economy, not handouts."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5266,
  "fields": {
   "question": 1007,
   "description": "Absolutely. The death penalty is a moral necessity for the worst crimes. I'll push a constitutional amendment through the legislature to overrule the court. California will lead the nation in restoring justice."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5268,
  "fields": {
   "question": 1007,
   "description": "Justice has to be firm and fair. I support capital punishment, but it must be applied without error and without bias. I'll appoint a bipartisan commission on sentencing and appeals, and until then, I'll respect the courts and ask them to respect the people."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5269,
  "fields": {
   "question": 1006,
   "description": "William Miller's decision clears the field. The presidency demands steady hands, not just ambition. We'll see what the people want."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5437,
  "fields": {
   "question": 1044,
   "description": "Why not both? They're two sides of the same coin: big government, no real reform, and the same obstacle to this nomination."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5438,
  "fields": {
   "question": 1044,
   "description": "I'll take on Nixon. Dick has always worn his ambition like a principle, and I don't trust it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5439,
  "fields": {
   "question": 1044,
   "description": "I'll take on Rockefeller. A man who preaches family values and can't hold his own family together shouldn't be trusted with the country."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5440,
  "fields": {
   "question": 1044,
   "description": "Why not go straight to the big man? I'll ask the President for his endorsement."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5270,
  "fields": {
   "question": 1001,
   "description": "This isn't about personalities, it's about principles. Rockefeller's taxes ruined New York, and Nixon's <span class=\"gg-tip\">détente<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Iconic_view_of_Moscow_Kremlin,_Moscow,_Russia.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Détente</b>The easing of Cold War tensions that Washington never tried under Goldwater. McGovern wants it badly; Reagan's base thinks the word is French for surrender.</span></span> risks another Yalta. I'll publish a ten-point plan: cut income taxes 25 percent, unleash American energy, and demand Hanoi's surrender."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5271,
  "fields": {
   "question": 1001,
   "description": "Rockefeller and Nixon are elitists who've lost touch with Main Street. I'll barnstorm the Midwest, where working Americans are sick of their backroom deals. Let them have their smoke-filled rooms. We'll win with the people!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5272,
  "fields": {
   "question": 1001,
   "description": "This party is divided, but our cause is too urgent for infighting. I'll honor Barry's legacy without his sharp edges. To Rockefeller's voters: I'll protect your wallets. To Nixon's: I'll protect your streets."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5273,
  "fields": {
   "question": 1019,
   "description": "The Midwest built this country, and I'll rebuild its paychecks. Tax cuts for factory workers, no more trade deals that send jobs overseas, and America's steel back at work. Rewards for the hardworking, not welfare for the idle."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5274,
  "fields": {
   "question": 1019,
   "description": "The South knows what Washington overreach feels like. I'll defend states' rights, uphold law and order, and make sure no bureaucrat forces busing on your children. The Republican Party will be home to every patriot who loves freedom and fears God."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5275,
  "fields": {
   "question": 1019,
   "description": "The Sun Belt is America's future. I'll cut the red tape on the oil fields and the ranches, secure the border, and keep your taxes low. No more meddling from Washington."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5276,
  "fields": {
   "question": 1019,
   "description": "California proved conservatism works: jobs, safety and freedom. I'll take our model national: no money for campus radicals, freedom for the new technology companies, and no federal zealots running our coastline."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5286,
  "fields": {
   "question": 1022,
   "description": "McGovern isn't just wrong, he's dangerous. Surrender in Vietnam, welfare handouts, and excuses for criminals: that's a road map to national decline. He's a radical dressed up as a moderate, and I stand with the <span class=\"gg-tip\">silent majority<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/1964_Barry_Goldwater_bumper_sticker.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The silent majority</b>Goldwater's name for the Americans who don't march, don't riot and don't write to the New York Times. They voted for him twice, and Reagan wants them a third time.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5287,
  "fields": {
   "question": 1022,
   "description": "Senator McGovern and I share a love for this country, but we have very different ideas about how to restore its promise. Disarming our military and taxing success would betray the American spirit. I'll debate him with respect. But America can't survive McGovernism."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5343,
  "fields": {
   "question": 1043,
   "description": "I wonder who he chose?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5344,
  "fields": {
   "question": 1043,
   "description": "I wonder who he chose?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5345,
  "fields": {
   "question": 1043,
   "description": "I wonder who he chose?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5277,
  "fields": {
   "question": 1008,
   "description": "Tonight, we stand at the edge of a dying era: weakness abroad, chaos at home. The left's answer is surrender. Not on our watch. We'll bomb Hanoi until they beg for peace, cut taxes until paychecks grow, and throw the radicals out of our schools. This November, we don't just win an election. We save a civilization!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5278,
  "fields": {
   "question": 1008,
   "description": "My friends, I don't see a divided nation. I see a sleeping giant. We'll wake it with conservative principles and compassion. We'll win the war and win the peace. We'll cut taxes and create jobs that lift every boat. And we'll defend freedom without abandoning the people at the margins."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5279,
  "fields": {
   "question": 1008,
   "description": "The choice is safety or surrender. While the left coddles criminals and apologizes to Communists, we'll fight back: the National Guard on every riot-torn street, the death penalty for every murderer, and no more Marxist lies in our schools. To the <span class=\"gg-tip\">silent majority<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/1964_Barry_Goldwater_bumper_sticker.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The silent majority</b>Goldwater's name for the Americans who don't march, don't riot and don't write to the New York Times. They voted for him twice, and Reagan wants them a third time.</span></span>: your time is now!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5284,
  "fields": {
   "question": 1011,
   "description": "George is the pragmatic heart of our party. He's a conservative who can work with the other side, on intelligence or on trade. In divided times, we need someone who respects principle and gets results."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5285,
  "fields": {
   "question": 1011,
   "description": "Texas is the future of this party. George brings me the oilmen, the ranchers and the New South. With him, we lock down 26 electoral votes and force McGovern to defend his own backyard."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5282,
  "fields": {
   "question": 1009,
   "description": "John Tower is a warrior. He stood with Barry in '64 when others ran. With him, we send a message: no compromise with socialism, no surrender to <span class=\"gg-tip\">détente<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Iconic_view_of_Moscow_Kremlin,_Moscow,_Russia.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Détente</b>The easing of Cold War tensions that Washington never tried under Goldwater. McGovern wants it badly; Reagan's base thinks the word is French for surrender.</span></span>. This ticket is the true heir to the Goldwater revolution."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5283,
  "fields": {
   "question": 1009,
   "description": "Texas is the crown jewel of the Sun Belt. John's roots run from the Dallas boardrooms to the ranches on the Rio Grande. We'll sweep the South and win Hispanic votes in the Valley."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5280,
  "fields": {
   "question": 1038,
   "description": "Jim Buckley proves conservatism isn't regional, it's rational. He's a New Yorker who has fought the union bosses and the welfare machine. Together, we'll show McGovern that even Brooklyn can reject radicalism."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5281,
  "fields": {
   "question": 1038,
   "description": "Jim puts New York in play. If we flip the Empire State, McGovern's campaign collapses. He'll bring the Catholics in Buffalo, the Italians in Brooklyn and the working men in the Bronx."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5288,
  "fields": {
   "question": 1020,
   "description": "Barry's mistake was restraint. I'll bomb Hanoi's power grid and send 100,000 more men. If Peking protests, let them. This war ends in an American victory, not a compromise."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5289,
  "fields": {
   "question": 1020,
   "description": "We'll stop the bombing if Hanoi pulls back behind the <span class=\"gg-tip\">17th Parallel<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/US-Army-troops-taking-break-while-on-patrol-in-Vietnam-War.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The 17th Parallel</b>The line dividing North and South Vietnam since 1954. For eight years, President Goldwater refused to cross it on the ground. For now.</span></span> and releases every prisoner. Let Moscow broker the talks. If they stall, the B-52s fly. Peace through strength, not surrender."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5425,
  "fields": {
   "question": 1020,
   "description": "We'll bring our boys home, but responsibly. South Vietnam has to defend its own future, and we'll stand by them with support, not troops. That's not retreat. That's leadership with honor."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5292,
  "fields": {
   "question": 1012,
   "description": "Zero tolerance. Mandatory minimums for drug crimes, the National Guard federalized in the riot zones, and the death penalty for every cop killer. You do the crime, you do the time."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5293,
  "fields": {
   "question": 1012,
   "description": "We'll back our police with every resource and go after the root causes: jobs in the inner cities, treatment instead of prison for addicts, and community patrols. Compassion and accountability."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5294,
  "fields": {
   "question": 1012,
   "description": "I'll create a national police force to break the drug gangs and the cartels. The local departments are overwhelmed. Only Washington can restore order."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5295,
  "fields": {
   "question": 1012,
   "description": "I'll extend the death penalty to drug kingpins, gang leaders and repeat violent offenders. If you sell poison or prey on the innocent, you deserve the ultimate penalty."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5296,
  "fields": {
   "question": 1030,
   "description": "Negotiations from strength. We keep our nuclear arsenal and seek arms control. Grain for Soviet oil, cultural exchanges, fewer travel bans. Trust, but verify."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5297,
  "fields": {
   "question": 1030,
   "description": "The Soviets only understand strength. <span class=\"gg-tip\">Pershing<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Launch_of_Pershing_IA_(26_Oct_1976).png?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Pershing missile</b>An American nuclear ballistic missile based in West Germany. Moscow wants it gone; Reagan wants more of them.</span></span> missiles in Europe, a blockade of the Cuban ports, and we outspend Moscow on nuclear weapons until they cry uncle. We win, they lose. Period."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5604,
  "fields": {
   "question": 1101,
   "description": "We'll recognize the new government. The Cape route and that uranium matter to the free world, and Moscow would love nothing more than chaos in Pretoria."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5605,
  "fields": {
   "question": 1101,
   "description": "No recognition, no military aid, and no arms sales until civilian rule is restored. We don't need the friendship of generals who shoot schoolchildren."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5606,
  "fields": {
   "question": 1101,
   "description": "Quiet diplomacy. No recognition yet, no sanctions either. We'll talk to everyone in Pretoria and make sure the Soviets don't get a foot in the door."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5298,
  "fields": {
   "question": 1027,
   "description": "Real equality grows out of stability. We'll fund the police to protect every community, build trade schools in the inner cities, and let the states write their own civil rights solutions. Progress comes from the grassroots, not the bureaucrats."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5299,
  "fields": {
   "question": 1027,
   "description": "The chaos in our streets and classrooms comes from a collapse of respect for authority. Rioters will face federal charges, agitators will be expelled, and any state that won't keep order loses its federal funding. Prayer back in schools, and patriotism in the curriculum."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5426,
  "fields": {
   "question": 1027,
   "description": "Read my lips: states' rights now, tomorrow and forever. The strength of this nation comes from the freedom of its people and the sovereignty of its states. We are not subjects of Washington."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5601,
  "fields": {
   "question": 1100,
   "description": "The Act stays, and we'll enforce every line of it. The men and women it protects are the ones who were afraid to send their children to school."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5602,
  "fields": {
   "question": 1100,
   "description": "We'll keep the surveillance powers, but every detention will need a federal judge's signature, and the whole Act expires in 1976 unless Congress renews it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5603,
  "fields": {
   "question": 1100,
   "description": "Detention without trial isn't conservative. It's what the Soviets do. I'll ask Congress to repeal the detention provisions on my first day."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5302,
  "fields": {
   "question": 1016,
   "description": "I was president of the <span class=\"gg-tip\">Screen Actors Guild<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Hollywood_Sign_(Zuschnitt).jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Screen Actors Guild</b>Hollywood's actors' union. Ronald Reagan was its president for six terms and helped purge the Communists from its ranks: the beginning of his long road from the Democratic Party.</span></span>. I fought for fair pay, protected our members from the studios, and helped keep the Communists out of Hollywood. Unions matter, but they must serve workers, not politicians. End the mob ties, secret ballots for strikes, and no public-sector unions holding taxpayers hostage."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5303,
  "fields": {
   "question": 1016,
   "description": "Forced unionism kills jobs and freedom. A national <span class=\"gg-tip\">right-to-work<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Right-to-work</b>Laws that let workers refuse to join or pay a union. Popular in the Sun Belt, hated in Detroit, and one of the few things the Chamber of Commerce and the Birchers agree on.</span></span> law, no more closed shops, and every worker free to negotiate for himself. If unions can't survive without government crutches, they don't deserve to."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5427,
  "fields": {
   "question": 1029,
   "description": "I won't abandon principle in a panic. This inflation is the storm of decades of big government. We'll ride it out with more deregulation and less spending, and let American enterprise right the ship. I won't tack left. I'll steer straight."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5428,
  "fields": {
   "question": 1029,
   "description": "Barry lit the torch of liberty. Now we carry it with clearer eyes. We'll keep faith in markets, and add real help for working Americans: tax cuts for families, investment in new industry, and incentives for manufacturing. It's not a U-turn. It's a course correction."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5429,
  "fields": {
   "question": 1029,
   "description": "Barry's vision was bold, but blind to the damage. I'll rein in Wall Street, protect American industry, and offer a new contract to the working class: a Republican New Deal, built on freedom and focused on fairness."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5307,
  "fields": {
   "question": 1021,
   "description": "Triple NASA's budget to six billion dollars, a permanent base on the Moon by 1980, and nuclear rockets built with Boeing. We'll beat the Soviets to Mars. This isn't just science. It's security and American destiny."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5309,
  "fields": {
   "question": 1021,
   "description": "We'll keep America first in space, not with blank checks but with smart investments: missions that count, partnerships with private industry, and technology with military and economic value."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5430,
  "fields": {
   "question": 1021,
   "description": "The Moon landing was a proud day, but we face a storm here at home. I'll pause the costly expansion and rebuild America first. We'll put our own house in order before we reach for new frontiers."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5431,
  "fields": {
   "question": 1014,
   "description": "Drugs are poisoning our children and fueling crime in our streets. McGovern wants to wave the white flag. I say no. Tougher enforcement, mandatory sentences, and a crackdown on trafficking. America needs stronger resolve, not weaker laws."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5432,
  "fields": {
   "question": 1014,
   "description": "We'll keep fighting drug crime, but we'll be smart, not just strict. Tough penalties for traffickers, and real money for treatment, education and mental health. That's not weakness. It's a war with a brain and a heart."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5433,
  "fields": {
   "question": 1014,
   "description": "Addiction isn't a crime, it's a tragedy. We'll uphold the law, with compassion. Faith, family and community must lead the healing, not just handcuffs. We'll fight the supply, and we'll rescue the souls lost to the demand."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5434,
  "fields": {
   "question": 1039,
   "description": "A rally in Sacramento called Liberty Under Fire. Charlton Heston opens with a dramatic reading of the Second Amendment, then a panel on law, order and American values. Flags everywhere."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5435,
  "fields": {
   "question": 1039,
   "description": "The Hollywood Bowl: a High Hopes Gala with Frank Sinatra. A few patriotic songs, “My Way” to close, then Frank and me talking about the American Dream, live to the swing states."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5436,
  "fields": {
   "question": 1039,
   "description": "The Frontier Freedom Caravan: John Wayne and me on a tour of the Midwest. Parades, farms, county fairs, and plain talk with rural Americans about grit, faith and tradition."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5313,
  "fields": {
   "question": 1025,
   "description": "We'll respect French sovereignty and France's veto of any UN intervention. We'll make sure their nuclear weapons are secure, and let Europeans solve European problems."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5314,
  "fields": {
   "question": 1025,
   "description": "We back the military government: arms, advisers and recognition. A strong Paris keeps <span class=\"gg-tip\">NATO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flag_of_NATO.svg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">NATO</b>The Western alliance against the Soviet Union since 1949. The French civil war has left it with a junta in Paris, a nuclear arsenal with no clear owner, and a lot of nervous allies.</span></span> stable, even if it's authoritarian."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5315,
  "fields": {
   "question": 1025,
   "description": "We support the democratic exiles: weapons airlifted to the southern rebels, the junta's assets frozen, and <span class=\"gg-tip\">NATO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flag_of_NATO.svg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">NATO</b>The Western alliance against the Soviet Union since 1949. The French civil war has left it with a junta in Paris, a nuclear arsenal with no clear owner, and a lot of nervous allies.</span></span> recognition for a Free France."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5316,
  "fields": {
   "question": 1025,
   "description": "<span class=\"gg-tip\">NATO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flag_of_NATO.svg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">NATO</b>The Western alliance against the Soviet Union since 1949. The French civil war has left it with a junta in Paris, a nuclear arsenal with no clear owner, and a lot of nervous allies.</span></span> troops will take Paris, disarm every faction, and hold France until there are elections. Weakness invites disaster, and I don't blink."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5320,
  "fields": {
   "question": 1026,
   "description": "No. We're ahead. There's no reason to risk it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5321,
  "fields": {
   "question": 1026,
   "description": "Of course. The American people deserve to hear from their candidates. Time to put the old charm to work."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5322,
  "fields": {
   "question": 1026,
   "description": "Of course. The American people deserve to hear from their candidates. Time to put the old charm to work."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5323,
  "fields": {
   "question": 1026,
   "description": "Of course. The American people deserve to hear from their candidates. Time to put the old charm to work."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5324,
  "fields": {
   "question": 1033,
   "description": "We keep the <span class=\"gg-tip\">gold standard<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Gold_price_in_USD.png?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The gold standard</b>The dollar is still pegged to gold, because President Goldwater refused to let it float when the rest of the world wanted out. Honest money to his fans; a straitjacket to everyone fighting inflation.</span></span> and the dollar's value. The inflation is the Democrats' fault. We'll cut welfare, raise interest rates, and sell federal gold to stabilize the currency."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5325,
  "fields": {
   "question": 1033,
   "description": "We'll suspend the <span class=\"gg-tip\">gold standard<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Gold_price_in_USD.png?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The gold standard</b>The dollar is still pegged to gold, because President Goldwater refused to let it float when the rest of the world wanted out. Honest money to his fans; a straitjacket to everyone fighting inflation.</span></span> for now and adopt Rockefeller's plan to free the Federal Reserve. We'll print strategically, fund job programs and stabilize prices."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5337,
  "fields": {
   "question": 1040,
   "description": "You don't negotiate with bullies by handing them your lunch money. I'll rebuild our military, rally our <span class=\"gg-tip\">NATO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flag_of_NATO.svg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">NATO</b>The Western alliance against the Soviet Union since 1949. The French civil war has left it with a junta in Paris, a nuclear arsenal with no clear owner, and a lot of nervous allies.</span></span> allies, and demand concessions from Moscow, not make them. Peace comes from strength."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5338,
  "fields": {
   "question": 1040,
   "description": "We'll talk to the Soviets, but only from unshakable strength. No recognition of Castro's tyranny, no retreat from free nations. McGovern's <span class=\"gg-tip\">détente<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Iconic_view_of_Moscow_Kremlin,_Moscow,_Russia.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Détente</b>The easing of Cold War tensions that Washington never tried under Goldwater. McGovern wants it badly; Reagan's base thinks the word is French for surrender.</span></span> is a one-way street to Communist expansion. America drives the bus."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5339,
  "fields": {
   "question": 1042,
   "description": "This is a terrible reminder that weakness invites aggression. I mourn the brave Americans we lost today. But we can't let Communist butchers dictate terms with blood. I'll end this war by winning it, with overwhelming force, not half-measures. McGovern's surrender would betray every man who fell."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5340,
  "fields": {
   "question": 1034,
   "description": "I'll fly to Saigon tomorrow. Our men need to know their next Commander in Chief won't hide behind a desk. I'll shake every hand and hear every story."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5341,
  "fields": {
   "question": 1034,
   "description": "While others obsess over wars abroad, I'm fighting for you. Let's rebuild Main Street, not waste billions in the jungle. McGovern's socialism won't fix inflation or crime. My New Prosperity Plan will."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5342,
  "fields": {
   "question": 1034,
   "description": "I'll call Barry myself. If Hanoi planned this ambush, the American people deserve to see the proof, and McGovern's naiveté will be there for the whole world to see."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5334,
  "fields": {
   "question": 1035,
   "description": "McGovern's plan: surrender to the Communists abroad, socialism in your paycheck, and subversion in your schools. That isn't reform, it's revolution. Keep America free."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5335,
  "fields": {
   "question": 1035,
   "description": "McGovern's radicals want to defund our police, disarm our military, and disrespect our values. I say: not here, not ever. America deserves better."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5336,
  "fields": {
   "question": 1035,
   "description": "McGovern's policies mean chaos in our streets, crime in our neighborhoods and a collapsing dollar. Is that the America you want? I'll bring back safety, stability and strength."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5330,
  "fields": {
   "question": 1036,
   "description": "McGovern's America is retreat, rationing and radicalism. Mine leads, invents and protects. We'll win the Cold War, beat inflation, and restore the values that made us the envy of the world. The choice is simple: strength or surrender."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5331,
  "fields": {
   "question": 1036,
   "description": "Inflation is eating your savings, and McGovern's plans will make it worse. I'll freeze federal spending, cut your taxes and put you back in control. This isn't about left or right. It's about your family."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5332,
  "fields": {
   "question": 1036,
   "description": "The riots, the crime, the disrespect for our flag: it stops now. I'll stand with the police, secure our borders, and put criminals in jail, not protesters on pedestals. Let's take back our streets, and our pride."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5333,
  "fields": {
   "question": 1036,
   "description": "We are not red states or blue states. We are the United States. Welfare that lifts people up, safe schools for every child, more money in every paycheck and dignity for every retiree. Together, we'll build, not divide."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5326,
  "fields": {
   "question": 1037,
   "description": "Florida, Texas and California. McGovern's coastal elitism, his defense cuts, and the military bases they'd close. I'm the candidate of growth, freedom and the space age."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5327,
  "fields": {
   "question": 1037,
   "description": "Michigan, Ohio and Pennsylvania. McGovern's welfare plans are inflation, and inflation is killing paychecks. Tariffs on foreign steel and tax breaks for the manufacturers."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5328,
  "fields": {
   "question": 1037,
   "description": "The suburbs of Illinois, New Jersey and Virginia. Crime, local control of the schools, and a warning to the mothers about McGovern's acid, amnesty and abortion crowd."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 5329,
  "fields": {
   "question": 1037,
   "description": "Chicago, Philadelphia and New York. My union background, and federal money for police and infrastructure, for the cities that root out welfare fraud."
  }
 }
];

e.answer_feedback_json = [
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10398,
  "fields": {
   "answer": 5352,
   "candidate": 201,
   "answer_feedback": "The college towns light up, and the kids start driving to New Hampshire in borrowed station wagons. The VFW halls and the defense plants don't. Meany calls me the candidate of the draft card burners."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10400,
  "fields": {
   "answer": 5353,
   "candidate": 201,
   "answer_feedback": "The Black churches of Detroit and Philadelphia fill up for me. In the border states, the white working men who voted for Kennedy start to look away. Every coalition has a price."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10405,
  "fields": {
   "answer": 5354,
   "candidate": 201,
   "answer_feedback": "It plays in the Rust Belt factory gates, and it terrifies the Chamber of Commerce. By Friday, the word “socialist” is attached to my name in three different newspapers."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10409,
  "fields": {
   "answer": 5355,
   "candidate": 201,
   "answer_feedback": "High risk, high reward. The kids carry Iowa and nearly carry New Hampshire. The union bosses don't trust the kids, and the kids don't trust the union bosses. I'm the only thing they have in common."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10411,
  "fields": {
   "answer": 5356,
   "candidate": 201,
   "answer_feedback": "Humphrey laughs all the way to the next primary and calls it McGovern's Fantasy Fair. Reagan, three thousand miles away, calls it socialism with a smiley face. Lindsay's voters decide Hubert is the safer liberal."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10419,
  "fields": {
   "answer": 5357,
   "candidate": 201,
   "answer_feedback": "Maine and New Hampshire are reassured. Humphrey calls me “Muskie without the muscle,” and the progressives in my own office ask me when I started watering down the war."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10424,
  "fields": {
   "answer": 5358,
   "candidate": 201,
   "answer_feedback": "Lindsay's people in Boston and Detroit come over. Reagan mocks me as the candidate of the coastal elites, and in the factory towns of Ohio, Hubert's union men call my plans unrealistic."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10429,
  "fields": {
   "answer": 5359,
   "candidate": 201,
   "answer_feedback": "The statement is gracious, and it doesn't read like a victory lap. I turn off the light and lie there in the dark. “Well, Eleanor,” I say. “God help us both.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10431,
  "fields": {
   "answer": 5350,
   "candidate": 201,
   "answer_feedback": "The donors relax and the swing voters nod. In the back of the hall, a few of my organizers grumble about Kennedy nostalgia. Sarge winks at them."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10433,
  "fields": {
   "answer": 5351,
   "candidate": 201,
   "answer_feedback": "A safe pick, and the reporters know it. Nobody's angry. Nobody's excited either. Reagan's people say Shriver fits neatly into their law-and-order commercials, as the nice man next to the radical."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10438,
  "fields": {
   "answer": 5348,
   "candidate": 201,
   "answer_feedback": "The base is electrified. Women and young Black voters line up around the block in Brooklyn and Atlanta. The Southern Democrats who still control half the party's machinery quietly stop answering my calls."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10449,
  "fields": {
   "answer": 5349,
   "candidate": 201,
   "answer_feedback": "The headlines are enormous. So is the backlash from the <span class=\"gg-tip\">AFL-CIO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flint_Sit-Down_Strike_window.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">AFL-CIO</b>The giant federation of American unions, led by the gruff, cigar-chomping George Meany. It has endorsed every Democrat since 1955, and has never been less sure it wants to.</span></span>, which hasn't forgotten what Shirley has said about <span class=\"gg-tip\">George Meany<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://thumbs.worthpoint.com/zoom/images1/1/0518/04/george-meany-inscribed-photo-afl-cio_1_feaf48233bf836d0b0214527ed36bf7c.jpg\" data-alt=\"https://th.bing.com/th/id/R.8942ad758d115e6a0ebc3676910ad643?rik=5Rd4PaA2l%2bWaWw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">George Meany</b>President of the AFL-CIO since 1955. A plumber from the Bronx who hates Communists, hippies and losing, in roughly that order.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10458,
  "fields": {
   "answer": 5346,
   "candidate": 201,
   "answer_feedback": "The unions and the moderates breathe out. Fritz is careful, decent, and very, very calm. On the campuses, my volunteers start asking who Walter Mondale is."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10460,
  "fields": {
   "answer": 5347,
   "candidate": 201,
   "answer_feedback": "A unifying pick. The papers say it's the most sensible thing I've done all year, which is a compliment I'm not sure I want."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10464,
  "fields": {
   "answer": 5360,
   "candidate": 201,
   "answer_feedback": "The hall is on its feet, and the Black delegations are singing. By morning, Reagan's people have a name for it, McGovern's radical sermon, and in Ohio and Florida the moderates think I was preaching at them."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10473,
  "fields": {
   "answer": 5361,
   "candidate": 201,
   "answer_feedback": "The union towns like it, and so do the veterans who are tired of Reagan's speeches about them. The Republicans answer with an ad of a burning flag and my face. Some things never change."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10475,
  "fields": {
   "answer": 5362,
   "candidate": 201,
   "answer_feedback": "A gamble, and the press loves it: clear promises, clear headlines. Reagan calls it McGovern's Christmas List. My staff starts a calendar on the wall of every deadline I just promised."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10478,
  "fields": {
   "answer": 5363,
   "candidate": 201,
   "answer_feedback": "The big names paper over the cracks in Massachusetts and Illinois. They can't paper over me. In the suburbs, the moderates still flinch when I come on television."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10480,
  "fields": {
   "answer": 5364,
   "candidate": 201,
   "answer_feedback": "The fiscal hawks come back, grumbling. Shirley Chisholm's wing does not: they call it a betrayal, and Reagan calls it a flip-flop on the same afternoon. A lose-lose, and I chose it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10487,
  "fields": {
   "answer": 5365,
   "candidate": 201,
   "answer_feedback": "Daley takes the meeting and lets me sweat for an hour first. The UAW comes around. The progressives call it capitulation, and Reagan's people run my primary speeches next to my apology."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10489,
  "fields": {
   "answer": 5366,
   "candidate": 201,
   "answer_feedback": "The activists are thrilled, and the youth turnout projections go up. So do the defections: the governors of Ohio and California stop pretending to support me, and Reagan's ads say I'm too radical even for Democrats."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10501,
  "fields": {
   "answer": 5401,
   "candidate": 201,
   "answer_feedback": "George Bush. The respectable one: Yale, Texas oil, a seat at the United Nations. <span class=\"gg-tip\">Mankiewicz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://th.bing.com/th/id/R.0fb1f721c1780eb7d3a2b12e115e6553?rik=rBea1A2VMqi2CA&riu=http%3a%2f%2fwww.thehistoryreader.com%2fwp-content%2fuploads%2f2016%2f02%2fFrank-Mankiewicz.png&ehk=RNq7omm3%2f8d76pIIlKxS5J5u2T8PWHDYlngkNAFCqzU%3d&risl=&pid=ImgRaw&r=0\" data-alt=\"https://www.thehistoryreader.com/wp-content/uploads/2016/02/Frank-Mankiewicz.png\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Frank Mankiewicz</b>McGovern's campaign director and Bobby Kennedy's old press secretary. The funniest man in the campaign, and the most worried.</span></span> smiles: “He's Reagan's fig leaf. His Wall Street friends and his CIA friends are our opening.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10503,
  "fields": {
   "answer": 5402,
   "candidate": 201,
   "answer_feedback": "James Buckley. The Conservative Party senator from New York, Bill Buckley's brother. <span class=\"gg-tip\">Mankiewicz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://th.bing.com/th/id/R.0fb1f721c1780eb7d3a2b12e115e6553?rik=rBea1A2VMqi2CA&riu=http%3a%2f%2fwww.thehistoryreader.com%2fwp-content%2fuploads%2f2016%2f02%2fFrank-Mankiewicz.png&ehk=RNq7omm3%2f8d76pIIlKxS5J5u2T8PWHDYlngkNAFCqzU%3d&risl=&pid=ImgRaw&r=0\" data-alt=\"https://www.thehistoryreader.com/wp-content/uploads/2016/02/Frank-Mankiewicz.png\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Frank Mankiewicz</b>McGovern's campaign director and Bobby Kennedy's old press secretary. The funniest man in the campaign, and the most worried.</span></span> is already writing: “A theocrat in a nice suit. He'll scare the hell out of women, workers, and anyone who likes the First Amendment.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10505,
  "fields": {
   "answer": 5403,
   "candidate": 201,
   "answer_feedback": "John Tower. The Pentagon's favorite senator. “He's never met a bomber contract he didn't love,” says <span class=\"gg-tip\">Mankiewicz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://th.bing.com/th/id/R.0fb1f721c1780eb7d3a2b12e115e6553?rik=rBea1A2VMqi2CA&riu=http%3a%2f%2fwww.thehistoryreader.com%2fwp-content%2fuploads%2f2016%2f02%2fFrank-Mankiewicz.png&ehk=RNq7omm3%2f8d76pIIlKxS5J5u2T8PWHDYlngkNAFCqzU%3d&risl=&pid=ImgRaw&r=0\" data-alt=\"https://www.thehistoryreader.com/wp-content/uploads/2016/02/Frank-Mankiewicz.png\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Frank Mankiewicz</b>McGovern's campaign director and Bobby Kennedy's old press secretary. The funniest man in the campaign, and the most worried.</span></span>, “or a school lunch program he did.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10507,
  "fields": {
   "answer": 5367,
   "candidate": 201,
   "answer_feedback": "The volunteers are magnificent, and youth registration breaks every record. Without television, though, the Midwest only sees Reagan's commercials, and the unions say nobody asked them anything."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10515,
  "fields": {
   "answer": 5368,
   "candidate": 201,
   "answer_feedback": "It plays in the Rust Belt. My base hates it: the candidate who built his campaign on the war won't talk about the war. The unions like the focus and want concrete promises."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10520,
  "fields": {
   "answer": 5369,
   "candidate": 201,
   "answer_feedback": "The progressives love it, and the headlines are good. The undecided voters find me preachy. Reagan changes the subject to crime and welfare, and the contrast gets muddy."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10522,
  "fields": {
   "answer": 5370,
   "candidate": 201,
   "answer_feedback": "The press loves the specifics, and Reagan loves them more: McGovern's Fantasy List, he calls it, and his people start counting the days before I've even won."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10524,
  "fields": {
   "answer": 5371,
   "candidate": 201,
   "answer_feedback": "The pictures are extraordinary: me across the table from <span class=\"gg-tip\">Le Duc Tho<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://www.historyhit.com/app/uploads/2020/07/le-duc-tho-VF-1.jpg\" data-alt=\"https://th.bing.com/th/id/R.d382a887aa67b58522992e20ef914f43?rik=Moc4tRF6caoVZw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Le Duc Tho</b>North Vietnam's chief negotiator in Paris. He has been waiting since 1968 for an American who wants to talk.</span></span>. Reagan says I'm negotiating with butchers, and in Ohio, the moderates wonder why I'm in Paris while their grocery bills go up."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10527,
  "fields": {
   "answer": 5372,
   "candidate": 201,
   "answer_feedback": "New York and Florida take notice. The Israeli ambassador snubs a lunch, and the photographs of the empty chair run longer than the speech."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10529,
  "fields": {
   "answer": 5373,
   "candidate": 201,
   "answer_feedback": "The German-American and Polish-American voters of the Midwest watch the Wall speech on the evening news. So do the defense hawks, who are pleasantly surprised."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10531,
  "fields": {
   "answer": 5374,
   "candidate": 201,
   "answer_feedback": "The progressive base and the Latino voters of the Southwest are thrilled. Reagan holds up the photograph at a rally in Houston: “McGovern loves Marxists!” The crowd boos for a full minute."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10534,
  "fields": {
   "answer": 5375,
   "candidate": 201,
   "answer_feedback": "The moderates who want peace with honor nod. The left of my party calls it a betrayal and asks why it takes six months to stop a war."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10539,
  "fields": {
   "answer": 5376,
   "candidate": 201,
   "answer_feedback": "The students and the activists are with me to the end. The Pentagon says it can't be done in 90 days, and the moderates who fear abandoning South Vietnam start to drift."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10541,
  "fields": {
   "answer": 5377,
   "candidate": 201,
   "answer_feedback": "It's not retreat, it's principled disengagement, and the human rights people say it better than I do. Even a few Republicans in the Senate admit it's clever."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10545,
  "fields": {
   "answer": 5610,
   "candidate": 201,
   "answer_feedback": "The campuses explode with joy, and the ACLU prints buttons. In Ohio and Pennsylvania, Reagan's ads ask who will protect your family when the rioters come back."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10553,
  "fields": {
   "answer": 5611,
   "candidate": 201,
   "answer_feedback": "The law professors approve, and so, surprisingly, do a few police chiefs. The kids wanted a crusade and got a bill."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10558,
  "fields": {
   "answer": 5612,
   "candidate": 201,
   "answer_feedback": "Nobody asks me about it for a week. Then a reporter from the Milwaukee Journal asks about my two volunteers, by name, on live television."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10560,
  "fields": {
   "answer": 5378,
   "candidate": 201,
   "answer_feedback": "Meany takes the meeting and keeps his hands in his pockets. If he goes to Reagan, the damage will be serious. I spend the month in union halls, shaking every hand Meany won't."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10562,
  "fields": {
   "answer": 5379,
   "candidate": 201,
   "answer_feedback": "It doesn't go as planned. The council endorses nobody, for the first time since 1955, and everybody knows what that means. I'll have to win the locals one hall at a time."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10567,
  "fields": {
   "answer": 5380,
   "candidate": 201,
   "answer_feedback": "It backfires. The <span class=\"gg-tip\">AFL-CIO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flint_Sit-Down_Strike_window.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">AFL-CIO</b>The giant federation of American unions, led by the gruff, cigar-chomping George Meany. It has endorsed every Democrat since 1955, and has never been less sure it wants to.</span></span> endorses Reagan, and by Monday the details of my private meeting are in the papers: everything I was willing to give away. The kids who believed in me read it too."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10581,
  "fields": {
   "answer": 5381,
   "candidate": 201,
   "answer_feedback": "It works. The <span class=\"gg-tip\">AFL-CIO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flint_Sit-Down_Strike_window.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">AFL-CIO</b>The giant federation of American unions, led by the gruff, cigar-chomping George Meany. It has endorsed every Democrat since 1955, and has never been less sure it wants to.</span></span> endorses me. Meany reads the statement in a voice like a man reading his own will, and the press notices."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10584,
  "fields": {
   "answer": 5382,
   "candidate": 201,
   "answer_feedback": "Staley likes me, to his own surprise. He won't endorse anybody, but he tells the farm papers exactly what Butz has done to the farm belt, and he tells them in detail."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10589,
  "fields": {
   "answer": 5383,
   "candidate": 201,
   "answer_feedback": "<span class=\"gg-tip\">Mankiewicz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://th.bing.com/th/id/R.0fb1f721c1780eb7d3a2b12e115e6553?rik=rBea1A2VMqi2CA&riu=http%3a%2f%2fwww.thehistoryreader.com%2fwp-content%2fuploads%2f2016%2f02%2fFrank-Mankiewicz.png&ehk=RNq7omm3%2f8d76pIIlKxS5J5u2T8PWHDYlngkNAFCqzU%3d&risl=&pid=ImgRaw&r=0\" data-alt=\"https://www.thehistoryreader.com/wp-content/uploads/2016/02/Frank-Mankiewicz.png\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Frank Mankiewicz</b>McGovern's campaign director and Bobby Kennedy's old press secretary. The funniest man in the campaign, and the most worried.</span></span> puts his head in his hands. “George, one day you're going to run out of bullets to shoot yourself in the foot with.” In Mitchell, South Dakota, they read about it in the paper."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10591,
  "fields": {
   "answer": 5384,
   "candidate": 201,
   "answer_feedback": "No endorsement. Staley tells the press I seem like an honest man, which, as he points out, doesn't get you very far in Washington."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10594,
  "fields": {
   "answer": 5385,
   "candidate": 201,
   "answer_feedback": "Staley won't even take the meeting. My people in Iowa hear he'll never endorse Reagan either. It could always be worse."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10596,
  "fields": {
   "answer": 5387,
   "candidate": 201,
   "answer_feedback": "Fritz's civil rights record calms the Black activists, and the caucus grudgingly gets back to work. The hard left still boycotts our rally in Madison."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10598,
  "fields": {
   "answer": 5388,
   "candidate": 201,
   "answer_feedback": "The young volunteers love it. The older activists, who were organizing when I was still a history professor, would like a little more respect."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10606,
  "fields": {
   "answer": 5389,
   "candidate": 201,
   "answer_feedback": "Eleanor's calm makes my youth policies sound like common sense to the parents in the back of the room. A father in Ann Arbor tells her she's the first politician he's believed in years."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10610,
  "fields": {
   "answer": 5390,
   "candidate": 201,
   "answer_feedback": "Eleanor is the wife of a bomber pilot, and the veterans know it. She sits with the families for hours. In the VFW halls, some of the men stop calling me a dove."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10614,
  "fields": {
   "answer": 5391,
   "candidate": 201,
   "answer_feedback": "Eleanor talks about drought and hail and grain prices like someone who has lived through them, because she has. Reagan's margins in Iowa, Wisconsin and Nebraska start to shrink."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10618,
  "fields": {
   "answer": 5392,
   "candidate": 201,
   "answer_feedback": "The suburban women of Pennsylvania and Michigan like her enormously. Reagan's people call it McGovern's Mommy Campaign and discover, too late, that the joke isn't landing."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10622,
  "fields": {
   "answer": 5393,
   "candidate": 201,
   "answer_feedback": "The Rust Belt likes it. The donors don't. Reagan stands in front of a factory in Toledo and says the words “class warfare” with real pleasure."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10624,
  "fields": {
   "answer": 5394,
   "candidate": 201,
   "answer_feedback": "The anti-poverty advocates are thrilled, and the economists spend a week arguing about the arithmetic on television. Reagan has one word for it, and it's “handout.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10634,
  "fields": {
   "answer": 5395,
   "candidate": 201,
   "answer_feedback": "The unions and the environmentalists, for once, applaud the same speech. Reagan calls it tree-hugger economics. I talk about jobs in Ohio and clean air for the kids, and I never say the word “climate.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10636,
  "fields": {
   "answer": 5396,
   "candidate": 201,
   "answer_feedback": "The bomber jacket polls beautifully with veterans and moderates. Reagan's “McGovern is a dove” line loses some of its bite, because doves don't fly B-24s."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10640,
  "fields": {
   "answer": 5397,
   "candidate": 201,
   "answer_feedback": "My staff thinks the record speaks for itself, and that too much of it would alienate the kids who distrust anything in uniform. They push my Senate work on veterans' benefits instead."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10642,
  "fields": {
   "answer": 5398,
   "candidate": 201,
   "answer_feedback": "I don't give it oxygen, and it doesn't need any. By October, half the country has heard the rhyme and none of my answer."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10650,
  "fields": {
   "answer": 5399,
   "candidate": 201,
   "answer_feedback": "The progressives and the young voters cheer, and the clip runs everywhere. Reagan's people are delighted: McGovern owns the radical label, they say. In the swing states, the moderates still flinch."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10655,
  "fields": {
   "answer": 5400,
   "candidate": 201,
   "answer_feedback": "The press keeps asking about the slogan anyway, and Reagan says I'm avoiding the question. Which, to be fair, I am."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10657,
  "fields": {
   "answer": 5408,
   "candidate": 201,
   "answer_feedback": "The working-class voters and the progressives like welfare as empowerment, not charity. Reagan calls it socialist overreach before I've finished the sentence."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10665,
  "fields": {
   "answer": 5409,
   "candidate": 201,
   "answer_feedback": "“Americans don't want a handout, they want a fair shot,” I tell a crowd in Gary, and for once the union men and the kids cheer the same line."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10667,
  "fields": {
   "answer": 5410,
   "candidate": 201,
   "answer_feedback": "The moderate kids and their parents are reassured. The activists, who expected a crusade, get a policy paper. Some of them stay home."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10669,
  "fields": {
   "answer": 5411,
   "candidate": 201,
   "answer_feedback": "Madison and Berkeley register record numbers. Older voters see the concert posters and think about their children. Reagan thinks about their votes."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10673,
  "fields": {
   "answer": 5412,
   "candidate": 201,
   "answer_feedback": "Youth turnout projections hit sixty percent. Suburban mothers and union men are terrified, and Reagan names it in one phrase: McGovern's Children's Crusade."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10683,
  "fields": {
   "answer": 5404,
   "candidate": 201,
   "answer_feedback": "I'm sharp, calm, and prepared. When Reagan reaches for his Hollywood smile, I ask him how many Americans died in Vietnam this month. He doesn't know. The staff erupts in applause, and the volunteers are clipping the moment before the broadcast ends."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10685,
  "fields": {
   "answer": 5405,
   "candidate": 201,
   "answer_feedback": "He eats me alive. Forty years in front of cameras against twenty in classrooms. My staff huddles in the hallway, drafting a statement about substance over style."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10687,
  "fields": {
   "answer": 5406,
   "candidate": 201,
   "answer_feedback": "Ninety minutes, no knockout, no disaster, no breakthrough. The pollsters call it a draw. The country goes back to its dinner."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10689,
  "fields": {
   "answer": 5407,
   "candidate": 201,
   "answer_feedback": "The press hammers me as afraid, and the polls agree: ducking a debate looks evasive, especially for the candidate who promised to be honest."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10691,
  "fields": {
   "answer": 5413,
   "candidate": 201,
   "answer_feedback": "It fits everything I've said about acting with others, not alone. The junta and the socialists both resent the interference, and Moscow and Peking are waiting with their vetoes."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10693,
  "fields": {
   "answer": 5414,
   "candidate": 201,
   "answer_feedback": "It answers Reagan's line that I'm weak with something concrete and good. It also puts young Americans in a war zone, and everyone in the room knows what happens if one of them is kidnapped."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10695,
  "fields": {
   "answer": 5415,
   "candidate": 201,
   "answer_feedback": "It makes me sound like the leader of the free world, which is the point. The junta rejects foreign-imposed elections in the same breath, and Reagan calls it nation-building naiveté."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10697,
  "fields": {
   "answer": 5613,
   "candidate": 201,
   "answer_feedback": "Harlem, Chicago's South Side and Baltimore light up for me. In South Carolina and Mississippi, the old Democrats call it meddling, and some of them call it worse."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10705,
  "fields": {
   "answer": 5614,
   "candidate": 201,
   "answer_feedback": "Principled and careful. Nobody's thrilled, and nobody can say I abandoned <span class=\"gg-tip\">Soweto<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Casspir_Sespir.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Soweto</b>The vast Black township outside Johannesburg. Under the new military government, it has been under curfew for a month.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10707,
  "fields": {
   "answer": 5615,
   "candidate": 201,
   "answer_feedback": "It's consistent, and it's a disaster. Shirley Chisholm hangs up on me, and the Black press asks whether non-intervention means looking away."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10711,
  "fields": {
   "answer": 5416,
   "candidate": 201,
   "answer_feedback": "I say it on the tarmac in Cleveland, in front of the cameras, and my voice breaks on the word “sons.” In the plane afterward, nobody talks. Eleanor holds my hand. “God help us,” I say, “and forgive us our sins.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10717,
  "fields": {
   "answer": 5421,
   "candidate": 201,
   "answer_feedback": "It works in the factory towns and with the women who balance the household checkbook. We run an ad cutting between a closed factory and a corporate jet."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10719,
  "fields": {
   "answer": 5422,
   "candidate": 201,
   "answer_feedback": "The anti-war voters and the Black churches are with me to the last word. Reagan calls it McGovern's Sermon, and in the suburbs, some people agree with him."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10721,
  "fields": {
   "answer": 5423,
   "candidate": 201,
   "answer_feedback": "The suburban parents and the veterans who don't trust Reagan hear a different George McGovern, calmer and kinder. Some of them decide they like this one."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10723,
  "fields": {
   "answer": 5424,
   "candidate": 201,
   "answer_feedback": "The kids go wild, and the moderates go home and lock the door."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10733,
  "fields": {
   "answer": 5417,
   "candidate": 201,
   "answer_feedback": "Reagan's soft spots, with the Latino voters and the military families tired of funerals. San Antonio turns out a crowd my advance man calls biblical."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10737,
  "fields": {
   "answer": 5418,
   "candidate": 201,
   "answer_feedback": "If the cities turn out, they can drown Reagan's rural margins. The crowds in North Philadelphia are the biggest of the year."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10741,
  "fields": {
   "answer": 5419,
   "candidate": 201,
   "answer_feedback": "The young voters get one last jolt, and the late-deciding liberals of the West Coast finally decide."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10748,
  "fields": {
   "answer": 5420,
   "candidate": 201,
   "answer_feedback": "The blue-collar workers and the anti-war veterans listen. If the unions deliver, the margins could be enough."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10752,
  "fields": {
   "answer": 5264,
   "candidate": 200,
   "answer_feedback": "Ed Meese has the crime package drafted by Christmas. The prison money will need federal grants that Barry's budget people may not give us, so we float a California Crime Initiative on state bonds and pair the tax cuts with a five percent cut in the bureaucracy."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10754,
  "fields": {
   "answer": 5265,
   "candidate": 200,
   "answer_feedback": "The libertarians and the rural counties love it. Unruh's people call it nullification with a smile, so I stop saying states' rights and start saying cooperative federalism, and I put my bipartisan water bill on every front page."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10757,
  "fields": {
   "answer": 5267,
   "candidate": 200,
   "answer_feedback": "I film a spot walking through a trade school in Fresno, and Charlton Heston records one with me. My staff takes the word “defund” out of every draft. We say “restore classical education” instead, and the Chronicle runs the photographs."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10759,
  "fields": {
   "answer": 5266,
   "candidate": 200,
   "answer_feedback": "The amendment can pass, but it needs Democratic votes. Justice Sullivan and the court conservatives owe me favors, and Meese bundles it all into a Public Safety Act with the police money to bring the moderate Democrats on board."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10761,
  "fields": {
   "answer": 5268,
   "candidate": 200,
   "answer_feedback": "The commission buys time, which is both its virtue and its problem. My district attorney friends get the seats, the recommendations come out the way I expected, and Meese quietly drafts expedited appeals for the cases nobody disputes."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10763,
  "fields": {
   "answer": 5269,
   "candidate": 200,
   "answer_feedback": "The papers call me Goldwater's heir without Goldwater's baggage, which is exactly right. With Romney fading, the conservatives are mine to unite. Now the real fight begins: Nixon and Rockefeller."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10765,
  "fields": {
   "answer": 5437,
   "candidate": 200,
   "answer_feedback": "It works. Every time Nixon and Rockefeller answer me, they sound like each other, and the <span class=\"gg-tip\">silent majority<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/1964_Barry_Goldwater_bumper_sticker.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The silent majority</b>Goldwater's name for the Americans who don't march, don't riot and don't write to the New York Times. They voted for him twice, and Reagan wants them a third time.</span></span> starts to understand that I'm the only one who'll protect what Barry built."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10767,
  "fields": {
   "answer": 5438,
   "candidate": 200,
   "answer_feedback": "Nixon takes the bait. He spends a month defending his record against me, and while the two of us trade punches, Nelson Rockefeller walks quietly past both of us to the front of the line."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10769,
  "fields": {
   "answer": 5439,
   "candidate": 200,
   "answer_feedback": "It drags us both into the mud. Rocky's divorce is front-page news again, my numbers fall with his, and Dick Nixon gathers the establishment behind him like a man who's been waiting ten years for this."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10771,
  "fields": {
   "answer": 5440,
   "candidate": 200,
   "answer_feedback": "Barry calls me back within the hour. “You're my boy, Ron.” The endorsement runs on every network, and the money starts pouring in from Phoenix to Dallas. My rivals spend the next week explaining why the President doesn't like them."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10773,
  "fields": {
   "answer": 5270,
   "candidate": 200,
   "answer_feedback": "The National Review crowd loves the ten points. The voters in Manchester want a steak, and I've served them a vegetable plate."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10776,
  "fields": {
   "answer": 5271,
   "candidate": 200,
   "answer_feedback": "The base is on fire, and the crowds in Peoria chant my name. Somewhere on Fifth Avenue, a few of the party's biggest donors put their checkbooks back in the drawer."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10779,
  "fields": {
   "answer": 5272,
   "candidate": 200,
   "answer_feedback": "The moderates warm up, and the purists grumble. So I ask Barry to stand next to me at a rally in Phoenix, and Deaver quietly lets Rockefeller's donors know that nobody's coming for their tax shelters."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10782,
  "fields": {
   "answer": 5273,
   "candidate": 200,
   "answer_feedback": "We film the ad in a Gary steel mill: me in a hard hat, sparks flying behind me, and one line on the screen. He fights for your job. The radio hosts in Cleveland and Pittsburgh do the rest."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10790,
  "fields": {
   "answer": 5274,
   "candidate": 200,
   "answer_feedback": "I preach at a church revival outside Jackson, and the footage runs for weeks. My advance team hands out bumper stickers that say “Heritage, Not Hate.” The papers up north write about what that's supposed to mean."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10798,
  "fields": {
   "answer": 5275,
   "candidate": 200,
   "answer_feedback": "I hold a rally on an oil rig outside Midland, in a Stetson, and it's the best picture of the campaign. The Spanish-language ads call McGovern a socialista. The Houston Chronicle runs a story about California's energy miracle."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10802,
  "fields": {
   "answer": 5276,
   "candidate": 200,
   "answer_feedback": "The men from Silicon Valley like the research tax credits. Walt Disney's old friends throw a fundraiser in Burbank where somebody calls me the original disruptor, and I pretend I know what that means."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10807,
  "fields": {
   "answer": 5286,
   "candidate": 200,
   "answer_feedback": "The conservatives eat it up. A few anti-war Republicans in Oregon and Vermont, who were thinking about crossing over to us, think again."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10810,
  "fields": {
   "answer": 5287,
   "candidate": 200,
   "answer_feedback": "The independents nod. My own people worry it's too polite: if I respect him, why shouldn't they vote for him?"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10812,
  "fields": {
   "answer": 5343,
   "candidate": 200,
   "answer_feedback": "Sargent Shriver. Camelot nostalgia for the Catholics, the unions and the internationalists. My writers already have the joke: Kennedy's leftovers. And Sarge spent four years running Lyndon's Great Society."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10814,
  "fields": {
   "answer": 5344,
   "candidate": 200,
   "answer_feedback": "Shirley Chisholm. She'll electrify Black voters, women and the young progressives. And she'll let us paint the whole ticket as radical to every Southern Democrat who never made peace with civil rights."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10816,
  "fields": {
   "answer": 5345,
   "candidate": 200,
   "answer_feedback": "Walter Mondale. He shores up the Midwest and reassures the moderates with his union ties. McGovern's progressives will call it a betrayal, and we'll be happy to help them say it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10818,
  "fields": {
   "answer": 5277,
   "candidate": 200,
   "answer_feedback": "The hall roars. In the presidential box, Barry doesn't. Everyone heard what I said about eight years of weakness, and he was President for all eight of them. Clif White corners me backstage: “Ron, you just shot your own foot off on live television.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10820,
  "fields": {
   "answer": 5278,
   "candidate": 200,
   "answer_feedback": "It's the best speech of my life, and the delegates know it. They're calling it the new conservatism, a kinder, gentler conservatism. Somewhere in Texas, a young National Guard pilot named George W. Bush watches on a black-and-white set and writes the phrase down."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10822,
  "fields": {
   "answer": 5279,
   "candidate": 200,
   "answer_feedback": "From the stage, I catch Barry's eye in the presidential box. He nods once. Eight years ago, I gave a speech for him called “A Time for Choosing.” Tonight, the most powerful man in the world is proud of me."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10824,
  "fields": {
   "answer": 5284,
   "candidate": 200,
   "answer_feedback": "We shake hands for the cameras, and something strange passes through me, as if this had all been written down somewhere a long time ago. I tell myself it's campaign fatigue. The feeling doesn't go away."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10826,
  "fields": {
   "answer": 5285,
   "candidate": 200,
   "answer_feedback": "Texas matters, but the reporters have already found George's prep school yearbook. Andover and Yale don't play in Lubbock."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10829,
  "fields": {
   "answer": 5282,
   "candidate": 200,
   "answer_feedback": "The base loves him, and the moderates are terrified. That's the deal: John will be the attack dog on the front lines, snarling at McGovern, while I play the statesman, calm and above the fray."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10837,
  "fields": {
   "answer": 5283,
   "candidate": 200,
   "answer_feedback": "Texas has only gotten redder since Lyndon fell. My people wonder why I'm spending a running mate on a state I already have."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10840,
  "fields": {
   "answer": 5280,
   "candidate": 200,
   "answer_feedback": "Jim plays well with the Reagan Democrats in Buffalo and Scranton. His record on the Civil Rights Act plays much worse in Harlem, and the Democrats are already reading it aloud."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10845,
  "fields": {
   "answer": 5281,
   "candidate": 200,
   "answer_feedback": "New York is a long shot, but even a five-point swing forces McGovern to spend money there. Jim starts by going after the Democrats' “limp diplomacy” in front of the ethnic clubs of Queens."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10847,
  "fields": {
   "answer": 5288,
   "candidate": 200,
   "answer_feedback": "My military advisers say Vietnam will become hell on earth, as if it weren't already. The Sino-Soviet split may help us. But somewhere in McGovern's headquarters, someone is digging out the old <span class=\"gg-tip\">Daisy ad<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Dr._Strangelove_-_Wing_Attack_Plan_R.png?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Daisy ad</b>The 1964 Johnson commercial of a little girl counting petals before a nuclear blast. It didn't stop Goldwater then. Democrats still dream about it.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10850,
  "fields": {
   "answer": 5289,
   "candidate": 200,
   "answer_feedback": "The moderates like it, and the base is restless. Henry <span class=\"gg-tip\">Kissinger<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://static01.nyt.com/images/2016/04/21/arts/kissinger-obit-16-web/kissinger-obit-16-web-superJumbo.jpg?quality=75&auto=webp\" data-alt=\"https://th.bing.com/th/id/R.75a96e64213f57628c4c161cdc9f688c?rik=MiHLcQyFiLm60w&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Henry Kissinger</b>The Harvard foreign policy professor who advises Rockefeller, then Reagan, then anyone who will listen. He believes in power, balance and Henry Kissinger.</span></span> calls the plan “serious,” and suddenly I'm the adult in the room."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10852,
  "fields": {
   "answer": 5425,
   "candidate": 200,
   "answer_feedback": "<span class=\"gg-tip\">Vietnamization<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Infantry_1-9_US_Cavalry_exiting_UH-1D.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnamization</b>The idea of handing the war to the South Vietnamese army and bringing Americans home. Popular with voters; never tried by President Goldwater.</span></span> polls beautifully with the country. The conservative base would keep fighting this war until Uncle Ho is finished, and they let me know it at every stop."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10854,
  "fields": {
   "answer": 5292,
   "candidate": 200,
   "answer_feedback": "The suburbs and the white South love it. In the cities, it lands like a fist, and McGovern's people run an ad with my speech over old footage of Bull Connor's dogs."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10856,
  "fields": {
   "answer": 5293,
   "candidate": 200,
   "answer_feedback": "The phones at headquarters light up. A Goldwater county chairman from Orange County is on the line: “Since when is Ronald Reagan a socialist?”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10858,
  "fields": {
   "answer": 5294,
   "candidate": 200,
   "answer_feedback": "The suburbs might buy it. The ranchers in Nevada hear jackbooted feds, and every reporter in the country plays my old speeches about Sacramento over Washington."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10860,
  "fields": {
   "answer": 5295,
   "candidate": 200,
   "answer_feedback": "Everybody likes to see the bad guys get what they deserve. The NAACP points out exactly who the bad guys will turn out to be."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10862,
  "fields": {
   "answer": 5296,
   "candidate": 200,
   "answer_feedback": "The Boeing lobbyists want to know what happened to the old Ronald Reagan. The voters like the iron fist in a velvet glove."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10865,
  "fields": {
   "answer": 5297,
   "candidate": 200,
   "answer_feedback": "It's what I've always said, and the country is split down the middle. Half would rather be dead than Red. The other half would rather be neither."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10867,
  "fields": {
   "answer": 5604,
   "candidate": 200,
   "answer_feedback": "The Navy is delighted. So is every segregationist in the country, which my opponents notice before I do."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10872,
  "fields": {
   "answer": 5605,
   "candidate": 200,
   "answer_feedback": "Even McGovern can't find anything to criticize. The Black churches of Chicago and Detroit notice that a Republican said it first."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10878,
  "fields": {
   "answer": 5606,
   "candidate": 200,
   "answer_feedback": "<span class=\"gg-tip\">Kissinger<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://static01.nyt.com/images/2016/04/21/arts/kissinger-obit-16-web/kissinger-obit-16-web-superJumbo.jpg?quality=75&auto=webp\" data-alt=\"https://th.bing.com/th/id/R.75a96e64213f57628c4c161cdc9f688c?rik=MiHLcQyFiLm60w&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Henry Kissinger</b>The Harvard foreign policy professor who advises Rockefeller, then Reagan, then anyone who will listen. He believes in power, balance and Henry Kissinger.</span></span> calls it the adult position. Nobody can quite remember what it was the next morning, which is the point."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10880,
  "fields": {
   "answer": 5298,
   "candidate": 200,
   "answer_feedback": "The Sun Belt suburbs and the parents afraid of riots nod along. In Atlanta, the Jet reporter writes down “let the states” and underlines it twice."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10882,
  "fields": {
   "answer": 5299,
   "candidate": 200,
   "answer_feedback": "The <span class=\"gg-tip\">silent majority<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/1964_Barry_Goldwater_bumper_sticker.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The silent majority</b>Goldwater's name for the Americans who don't march, don't riot and don't write to the New York Times. They voted for him twice, and Reagan wants them a third time.</span></span> is thrilled. So is McGovern's turnout operation, which reprints the speech in every Black newspaper in the country. My advance team books a Back the Blue rally in Birmingham, with me in front of a row of sheriffs."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10885,
  "fields": {
   "answer": 5426,
   "candidate": 200,
   "answer_feedback": "The phone rings that night. It's <span class=\"gg-tip\">George Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://1.bp.blogspot.com/-QzB1s70pfqE/U1hD4-x8Q2I/AAAAAAAAidc/voczDda3bb8/s1600/George+Wallace+OK.jpg\" data-alt=\"https://th.bing.com/th/id/R.782cf721cbdf425191e79e5bfb019569?rik=hbjd0gU9sd%2bsug&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">George Wallace</b>The former governor of Alabama who stood in the schoolhouse door in 1963 and won five Southern states in 1968. He is sitting out 1972, and both parties want his voters.</span></span>, calling from Montgomery to congratulate me. He says I'm a true patriotic Republican. Nancy watches me hang up and doesn't say a word."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10900,
  "fields": {
   "answer": 5601,
   "candidate": 200,
   "answer_feedback": "The sheriffs' association endorses me by Friday. The ACLU takes out a full page in the New York Times with the names of all four hundred detainees, and mine at the bottom."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10907,
  "fields": {
   "answer": 5602,
   "candidate": 200,
   "answer_feedback": "The law professors call it a fig leaf. The suburban parents call it reasonable, and there are more of them."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10913,
  "fields": {
   "answer": 5603,
   "candidate": 200,
   "answer_feedback": "Barry calls me from the White House and doesn't say hello. Bill Buckley writes a column defending me, which is somehow worse. In Oregon and Washington, the moderates start to listen."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10919,
  "fields": {
   "answer": 5302,
   "candidate": 200,
   "answer_feedback": "It sounds like a man who's been in the union halls, because I have. The union men in Ohio don't love me, but they listen."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10925,
  "fields": {
   "answer": 5303,
   "candidate": 200,
   "answer_feedback": "The libertarians and the donors are thrilled. The Teamsters announce a series of strikes, timed for the last weeks of the campaign."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10927,
  "fields": {
   "answer": 5427,
   "candidate": 200,
   "answer_feedback": "The Goldwater loyalists cheer: steady hands in a storm. In Youngstown, a man who just lost his job hears steady and thinks stubborn."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10929,
  "fields": {
   "answer": 5428,
   "candidate": 200,
   "answer_feedback": "I tell a crowd in Cincinnati that government is not the solution to our problem, government is the problem. They put it on a button. By Friday, everyone is wearing it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10931,
  "fields": {
   "answer": 5429,
   "candidate": 200,
   "answer_feedback": "It's historic, and the papers say so. A Republican New Deal could redefine the party, if I can put real specifics behind it before McGovern says I stole his idea. He's already saying it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10937,
  "fields": {
   "answer": 5307,
   "candidate": 200,
   "answer_feedback": "The engineers in Houston give me a standing ovation. America didn't plant its flag on the Moon to turn around now."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10940,
  "fields": {
   "answer": 5309,
   "candidate": 200,
   "answer_feedback": "The safe answer, and a good one. I'm not abandoning the stars, just balancing the checkbook. The swing voters approve."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10942,
  "fields": {
   "answer": 5430,
   "candidate": 200,
   "answer_feedback": "It makes sense in a budget crisis, and it plays with the war-weary voters. In Houston and Cape Canaveral, it plays like a funeral."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10944,
  "fields": {
   "answer": 5431,
   "candidate": 200,
   "answer_feedback": "The crowd in Birmingham loves it, and a man in the front row shouts something about discipline “like in the old days” that ends up in every Northern newspaper. My press secretary spends the evening explaining that the man doesn't speak for me."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10946,
  "fields": {
   "answer": 5432,
   "candidate": 200,
   "answer_feedback": "In the back of the room, a quiet man in a neat suit takes careful notes. His name is Gustavo Fring, a Chilean businessman just arrived in the United States. He seems inspired."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10948,
  "fields": {
   "answer": 5433,
   "candidate": 200,
   "answer_feedback": "The evangelical pastors in the audience are in tears. Billy Graham sends a telegram that I read at the next three stops."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10950,
  "fields": {
   "answer": 5434,
   "candidate": 200,
   "answer_feedback": "“Chuck, we want to remind people what liberty really means.”<br><br>Heston doesn't hesitate. “Then let me speak to it directly. The Constitution isn't a prop, it's a warning. I'll read it like scripture if that's what it takes.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10955,
  "fields": {
   "answer": 5435,
   "candidate": 200,
   "answer_feedback": "“Frank, you could really help us reach folks who aren't tuning in yet.”<br><br>Sinatra lights a cigarette. “Ron, I'll sing, I'll smile, but I won't sell. If I say something on that stage, it's gotta be real.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10962,
  "fields": {
   "answer": 5436,
   "candidate": 200,
   "answer_feedback": "“Duke, you think you're up for a few days on the trail?”<br><br>Wayne grins. “You bring the message, I'll bring the horse. Let's show these folks we still know what America's made of.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10968,
  "fields": {
   "answer": 5313,
   "candidate": 200,
   "answer_feedback": "The pacifists cheer, and Henry <span class=\"gg-tip\">Kissinger<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://static01.nyt.com/images/2016/04/21/arts/kissinger-obit-16-web/kissinger-obit-16-web-superJumbo.jpg?quality=75&auto=webp\" data-alt=\"https://th.bing.com/th/id/R.75a96e64213f57628c4c161cdc9f688c?rik=MiHLcQyFiLm60w&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Henry Kissinger</b>The Harvard foreign policy professor who advises Rockefeller, then Reagan, then anyone who will listen. He believes in power, balance and Henry Kissinger.</span></span> is furious. If a French warhead goes missing, I'm finished. Some of Barry's people threaten to boycott my rallies, and McGovern, of all people, praises my restraint."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10970,
  "fields": {
   "answer": 5314,
   "candidate": 200,
   "answer_feedback": "Raytheon and Lockheed will pay for ads calling me Churchill with a tan. If 60 Minutes ever films <span class=\"gg-tip\">Massu<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://s-media-cache-ak0.pinimg.com/564x/48/54/6e/48546e3f21c70c5ebac8156317462cfa.jpg\" data-alt=\"https://th.bing.com/th/id/R.7cd22c94ec57ccf74097a2fee2590f44?rik=BkDnNGDoi5wzeA&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">General Jacques Massu</b>The paratrooper general who seized power in Paris in 1968 “to save democracy from communism.” Four years later his junta rules most of France, and democracy is still waiting.</span></span>'s death squads with our rifles, McGovern will run it every hour. <span class=\"gg-tip\">Kissinger<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://static01.nyt.com/images/2016/04/21/arts/kissinger-obit-16-web/kissinger-obit-16-web-superJumbo.jpg?quality=75&auto=webp\" data-alt=\"https://th.bing.com/th/id/R.75a96e64213f57628c4c161cdc9f688c?rik=MiHLcQyFiLm60w&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Henry Kissinger</b>The Harvard foreign policy professor who advises Rockefeller, then Reagan, then anyone who will listen. He believes in power, balance and Henry Kissinger.</span></span> loves it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10973,
  "fields": {
   "answer": 5315,
   "candidate": 200,
   "answer_feedback": "A free French government in Brussels is a fine photograph. It is also three men and a telex machine. Brezhnev is massing tanks in East Germany, and <span class=\"gg-tip\">Le Monde<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Le Monde</b>France's newspaper of record, now published from exile in Brussels since the junta closed its Paris offices.</span></span> calls me “Reagan le Magnifique.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10975,
  "fields": {
   "answer": 5316,
   "candidate": 200,
   "answer_feedback": "Invading France. MacArthur turns in his grave. There are riots from Rome to Rotterdam, and the Soviets announce they may have to “secure” the French warheads themselves."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10977,
  "fields": {
   "answer": 5320,
   "candidate": 200,
   "answer_feedback": "Nobody understands why the great communicator won't communicate. McGovern says I'm hiding, and he says it every day."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10980,
  "fields": {
   "answer": 5321,
   "candidate": 200,
   "answer_feedback": "Ninety minutes, no knockout. The pundits call it a draw, and the polls don't move an inch."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10981,
  "fields": {
   "answer": 5322,
   "candidate": 200,
   "answer_feedback": "I stumble. Twice. A bad answer on Poland and a worse one on the price of bread, and McGovern pounces both times. Nancy is very quiet in the car."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10983,
  "fields": {
   "answer": 5323,
   "candidate": 200,
   "answer_feedback": "Lightning strikes twice. I hit McGovern on every issue that matters, he stumbles on the cost of his own programs, and when I shake my head and say “There you go again,” the audience laughs. That's the whole debate."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10985,
  "fields": {
   "answer": 5324,
   "candidate": 200,
   "answer_feedback": "The gold bugs start a fund for ads calling me the new Goldwater. The autoworkers in Michigan start counting the plants that will close."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10988,
  "fields": {
   "answer": 5325,
   "candidate": 200,
   "answer_feedback": "Floating the dollar could cut inflation in half by '73, or crash the currency. <span class=\"gg-tip\">Milton Friedman<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://alchetron.com/cdn/milton-friedman-c3cd7560-ec41-4301-b41f-b258f3dd3e4-resize-750.jpeg\" data-alt=\"https://th.bing.com/th/id/R.aa0769b2b9b26a55f6ea5393ea588ce9?rik=CcpgzIrpWLN5Ww&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Milton Friedman</b>The University of Chicago economist who thinks the gold standard is nonsense and the Federal Reserve is worse. He has advice for every candidate, and they all get it whether they asked or not.</span></span> will either endorse me or call me a moron, and probably both."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10990,
  "fields": {
   "answer": 5337,
   "candidate": 200,
   "answer_feedback": "The hawks love it, and McGovern now belongs to the blame-America-first crowd. The moderates still remember Cuba in '67 and wonder how close the edge is."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10992,
  "fields": {
   "answer": 5338,
   "candidate": 200,
   "answer_feedback": "Firm but reasonable. The voters who are tired of war and afraid of weakness hear exactly what they wanted."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10994,
  "fields": {
   "answer": 5339,
   "candidate": 200,
   "answer_feedback": "I manage to blame Hanoi and, quietly, the way Barry fought, in the same breath. McGovern calls me a Goldwater clone anyway, and in Bonn and London, the allies start asking how close we are to the edge. The Doomsday Clock has never been so close to midnight."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10997,
  "fields": {
   "answer": 5340,
   "candidate": 200,
   "answer_feedback": "The photographs of me in a helmet among the troops are tremendous. The other photographs, of the same jungle and the same coffins, are on page two."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11001,
  "fields": {
   "answer": 5341,
   "candidate": 200,
   "answer_feedback": "The Midwest likes the change of subject. The veterans, and the reporters, notice that I spent six months promising victory in Vietnam."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11007,
  "fields": {
   "answer": 5342,
   "candidate": 200,
   "answer_feedback": "Barry sends over a thick folder from the Pentagon. If it's solid, I can call the invasion necessary retaliation. If it leaks, or if it's thin, McGovern will call it the GOP's lies, and he'll have my fingerprints on it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11010,
  "fields": {
   "answer": 5334,
   "candidate": 200,
   "answer_feedback": "We cut the ad with Soviet tanks in Prague and shuttered factories in Ohio. Every Cold War nightmare in thirty seconds."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11012,
  "fields": {
   "answer": 5335,
   "candidate": 200,
   "answer_feedback": "The sheriffs and the American Legion record endorsements for the end of the spot. It's hard to argue with a man in uniform."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11014,
  "fields": {
   "answer": 5336,
   "candidate": 200,
   "answer_feedback": "Riot footage, empty shelves, a ticking clock. In the suburbs, people check that the door is locked."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11016,
  "fields": {
   "answer": 5330,
   "candidate": 200,
   "answer_feedback": "The conservatives and the anti-Communist Democrats are with me to the end. The undecided moderates find it a little harsh, so we close the broadcast with a sunrise over a California farm."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11020,
  "fields": {
   "answer": 5331,
   "candidate": 200,
   "answer_feedback": "Ohio and Illinois listen. Some of the older voters hear Goldwater's 1964 austerity all over again, so I talk about my father losing his job in the Depression."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11022,
  "fields": {
   "answer": 5332,
   "candidate": 200,
   "answer_feedback": "The Sun Belt suburbs and the blue-collar Democrats are with me. The college-educated women of the Philadelphia suburbs change the channel."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11024,
  "fields": {
   "answer": 5333,
   "candidate": 200,
   "answer_feedback": "Some of the hardliners grumble about compromise. The independents and the disillusioned Democrats hear a man they could vote for, and for thirty minutes, I'm the most optimistic person in America."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11029,
  "fields": {
   "answer": 5326,
   "candidate": 200,
   "answer_feedback": "The Sun Belt suburbs are full of families who moved there under Barry. If they turn out, that's 150 electoral votes in the bag."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11033,
  "fields": {
   "answer": 5327,
   "candidate": 200,
   "answer_feedback": "It could flip the union households that never forgave Barry's austerity. Wall Street hates the tariffs, and McGovern's labor ties run deep here."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11039,
  "fields": {
   "answer": 5328,
   "candidate": 200,
   "answer_feedback": "Suburbs decide elections, and it softens the cowboy. My press secretary begs me to leave abortion out of it and stick to crime."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11043,
  "fields": {
   "answer": 5329,
   "candidate": 200,
   "answer_feedback": "A long shot. But if I flip one big city's suburbs, I can flip a state."
  }
 }
];

e.answer_score_global_json = [
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10399,
  "fields": {
   "answer": 5352,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10401,
  "fields": {
   "answer": 5353,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10406,
  "fields": {
   "answer": 5354,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10410,
  "fields": {
   "answer": 5355,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10412,
  "fields": {
   "answer": 5356,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10420,
  "fields": {
   "answer": 5357,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10425,
  "fields": {
   "answer": 5358,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10430,
  "fields": {
   "answer": 5359,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10432,
  "fields": {
   "answer": 5350,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10439,
  "fields": {
   "answer": 5348,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10450,
  "fields": {
   "answer": 5349,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10459,
  "fields": {
   "answer": 5346,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10461,
  "fields": {
   "answer": 5347,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10465,
  "fields": {
   "answer": 5360,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10466,
  "fields": {
   "answer": 5360,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10474,
  "fields": {
   "answer": 5361,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10476,
  "fields": {
   "answer": 5362,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10477,
  "fields": {
   "answer": 5362,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": 0.01403
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10479,
  "fields": {
   "answer": 5363,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10481,
  "fields": {
   "answer": 5364,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10488,
  "fields": {
   "answer": 5365,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10490,
  "fields": {
   "answer": 5366,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10491,
  "fields": {
   "answer": 5366,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10502,
  "fields": {
   "answer": 5401,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10504,
  "fields": {
   "answer": 5402,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": -0.02662
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10506,
  "fields": {
   "answer": 5403,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": -0.01597
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10508,
  "fields": {
   "answer": 5367,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10516,
  "fields": {
   "answer": 5368,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10521,
  "fields": {
   "answer": 5369,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10523,
  "fields": {
   "answer": 5370,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10525,
  "fields": {
   "answer": 5371,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10526,
  "fields": {
   "answer": 5371,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": -0.02662
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10528,
  "fields": {
   "answer": 5372,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10530,
  "fields": {
   "answer": 5373,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10532,
  "fields": {
   "answer": 5374,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10533,
  "fields": {
   "answer": 5374,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10535,
  "fields": {
   "answer": 5375,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10540,
  "fields": {
   "answer": 5376,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10542,
  "fields": {
   "answer": 5377,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10546,
  "fields": {
   "answer": 5610,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10554,
  "fields": {
   "answer": 5611,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10559,
  "fields": {
   "answer": 5612,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10561,
  "fields": {
   "answer": 5378,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10563,
  "fields": {
   "answer": 5379,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10568,
  "fields": {
   "answer": 5380,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10569,
  "fields": {
   "answer": 5380,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10582,
  "fields": {
   "answer": 5381,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.055
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10590,
  "fields": {
   "answer": 5383,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10595,
  "fields": {
   "answer": 5385,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10597,
  "fields": {
   "answer": 5387,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10599,
  "fields": {
   "answer": 5388,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10611,
  "fields": {
   "answer": 5390,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10619,
  "fields": {
   "answer": 5392,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10623,
  "fields": {
   "answer": 5393,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10625,
  "fields": {
   "answer": 5394,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10635,
  "fields": {
   "answer": 5395,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.055
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10637,
  "fields": {
   "answer": 5396,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10641,
  "fields": {
   "answer": 5397,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10643,
  "fields": {
   "answer": 5398,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10651,
  "fields": {
   "answer": 5399,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10656,
  "fields": {
   "answer": 5400,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10658,
  "fields": {
   "answer": 5408,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10666,
  "fields": {
   "answer": 5409,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10668,
  "fields": {
   "answer": 5410,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10670,
  "fields": {
   "answer": 5411,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.045
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10674,
  "fields": {
   "answer": 5412,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10684,
  "fields": {
   "answer": 5404,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10686,
  "fields": {
   "answer": 5405,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10688,
  "fields": {
   "answer": 5406,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10690,
  "fields": {
   "answer": 5407,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10692,
  "fields": {
   "answer": 5413,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10694,
  "fields": {
   "answer": 5414,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10696,
  "fields": {
   "answer": 5415,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10698,
  "fields": {
   "answer": 5613,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10706,
  "fields": {
   "answer": 5614,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10708,
  "fields": {
   "answer": 5615,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10712,
  "fields": {
   "answer": 5416,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10713,
  "fields": {
   "answer": 5416,
   "candidate": 201,
   "affected_candidate": 200,
   "global_multiplier": -0.05325
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10718,
  "fields": {
   "answer": 5421,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10720,
  "fields": {
   "answer": 5422,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10722,
  "fields": {
   "answer": 5423,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10724,
  "fields": {
   "answer": 5424,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10742,
  "fields": {
   "answer": 5419,
   "candidate": 201,
   "affected_candidate": 201,
   "global_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10753,
  "fields": {
   "answer": 5264,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0187
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10755,
  "fields": {
   "answer": 5265,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10756,
  "fields": {
   "answer": 5265,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10758,
  "fields": {
   "answer": 5267,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.01403
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10760,
  "fields": {
   "answer": 5266,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10762,
  "fields": {
   "answer": 5268,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.01122
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10764,
  "fields": {
   "answer": 5269,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0187
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10766,
  "fields": {
   "answer": 5437,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10768,
  "fields": {
   "answer": 5438,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10770,
  "fields": {
   "answer": 5439,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.034
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10772,
  "fields": {
   "answer": 5440,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10774,
  "fields": {
   "answer": 5270,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0426
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10775,
  "fields": {
   "answer": 5270,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10777,
  "fields": {
   "answer": 5271,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10778,
  "fields": {
   "answer": 5271,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10780,
  "fields": {
   "answer": 5272,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10781,
  "fields": {
   "answer": 5272,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10808,
  "fields": {
   "answer": 5286,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10809,
  "fields": {
   "answer": 5286,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10811,
  "fields": {
   "answer": 5287,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10813,
  "fields": {
   "answer": 5343,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10815,
  "fields": {
   "answer": 5344,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.07
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10817,
  "fields": {
   "answer": 5345,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10819,
  "fields": {
   "answer": 5277,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0639
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10821,
  "fields": {
   "answer": 5278,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10823,
  "fields": {
   "answer": 5279,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10825,
  "fields": {
   "answer": 5284,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10830,
  "fields": {
   "answer": 5282,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0213
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10831,
  "fields": {
   "answer": 5282,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10839,
  "fields": {
   "answer": 5283,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.01597
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10841,
  "fields": {
   "answer": 5280,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10848,
  "fields": {
   "answer": 5288,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.07455
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10849,
  "fields": {
   "answer": 5288,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10851,
  "fields": {
   "answer": 5289,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10853,
  "fields": {
   "answer": 5425,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10855,
  "fields": {
   "answer": 5292,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10857,
  "fields": {
   "answer": 5293,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0639
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10859,
  "fields": {
   "answer": 5294,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.03195
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10861,
  "fields": {
   "answer": 5295,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.03273
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10863,
  "fields": {
   "answer": 5296,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10864,
  "fields": {
   "answer": 5296,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10866,
  "fields": {
   "answer": 5297,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.03195
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10868,
  "fields": {
   "answer": 5604,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10873,
  "fields": {
   "answer": 5605,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.014
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10879,
  "fields": {
   "answer": 5606,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.023
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10881,
  "fields": {
   "answer": 5298,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10883,
  "fields": {
   "answer": 5299,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10884,
  "fields": {
   "answer": 5299,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10886,
  "fields": {
   "answer": 5426,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.02662
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10901,
  "fields": {
   "answer": 5601,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.028
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10908,
  "fields": {
   "answer": 5602,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.019
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10914,
  "fields": {
   "answer": 5603,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.027
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10920,
  "fields": {
   "answer": 5302,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10921,
  "fields": {
   "answer": 5302,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10926,
  "fields": {
   "answer": 5303,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.01403
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10928,
  "fields": {
   "answer": 5427,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0639
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10930,
  "fields": {
   "answer": 5428,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.03195
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10932,
  "fields": {
   "answer": 5429,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10933,
  "fields": {
   "answer": 5429,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10938,
  "fields": {
   "answer": 5307,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0187
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10939,
  "fields": {
   "answer": 5307,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10941,
  "fields": {
   "answer": 5309,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0187
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10943,
  "fields": {
   "answer": 5430,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.02662
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10945,
  "fields": {
   "answer": 5431,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.01403
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10947,
  "fields": {
   "answer": 5432,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10949,
  "fields": {
   "answer": 5433,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.01403
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10954,
  "fields": {
   "answer": 5434,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10956,
  "fields": {
   "answer": 5435,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10963,
  "fields": {
   "answer": 5436,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.01403
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10969,
  "fields": {
   "answer": 5313,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.02662
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10971,
  "fields": {
   "answer": 5314,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10972,
  "fields": {
   "answer": 5314,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": -0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10974,
  "fields": {
   "answer": 5315,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.01403
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10976,
  "fields": {
   "answer": 5316,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.05325
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10978,
  "fields": {
   "answer": 5320,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0639
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10979,
  "fields": {
   "answer": 5320,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10982,
  "fields": {
   "answer": 5322,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10984,
  "fields": {
   "answer": 5323,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10986,
  "fields": {
   "answer": 5324,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0426
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10987,
  "fields": {
   "answer": 5324,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10989,
  "fields": {
   "answer": 5325,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10991,
  "fields": {
   "answer": 5337,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10993,
  "fields": {
   "answer": 5338,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.03273
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10995,
  "fields": {
   "answer": 5339,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.07455
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10996,
  "fields": {
   "answer": 5339,
   "candidate": 200,
   "affected_candidate": 201,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10998,
  "fields": {
   "answer": 5340,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11002,
  "fields": {
   "answer": 5341,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11008,
  "fields": {
   "answer": 5342,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11011,
  "fields": {
   "answer": 5334,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0187
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11013,
  "fields": {
   "answer": 5335,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11015,
  "fields": {
   "answer": 5336,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11017,
  "fields": {
   "answer": 5330,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11021,
  "fields": {
   "answer": 5331,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.0426
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11023,
  "fields": {
   "answer": 5332,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": -0.03728
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11025,
  "fields": {
   "answer": 5333,
   "candidate": 200,
   "affected_candidate": 200,
   "global_multiplier": 0.06545
  }
 }
];

e.answer_score_issue_json = [];

e.answer_score_state_json = [
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10402,
  "fields": {
   "answer": 5353,
   "state": 1048,
   "candidate": 201,
   "affected_candidate": 200,
   "state_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10403,
  "fields": {
   "answer": 5353,
   "state": 1016,
   "candidate": 201,
   "affected_candidate": 200,
   "state_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10404,
  "fields": {
   "answer": 5353,
   "state": 1024,
   "candidate": 201,
   "affected_candidate": 200,
   "state_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10407,
  "fields": {
   "answer": 5354,
   "state": 1014,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10408,
  "fields": {
   "answer": 5354,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10413,
  "fields": {
   "answer": 5356,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12792
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10414,
  "fields": {
   "answer": 5356,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0468
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10415,
  "fields": {
   "answer": 5356,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1261
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10416,
  "fields": {
   "answer": 5356,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0072
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10417,
  "fields": {
   "answer": 5356,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10418,
  "fields": {
   "answer": 5356,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.10608
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10421,
  "fields": {
   "answer": 5357,
   "state": 1018,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10422,
  "fields": {
   "answer": 5357,
   "state": 1028,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10423,
  "fields": {
   "answer": 5357,
   "state": 1044,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10426,
  "fields": {
   "answer": 5358,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.0024
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10427,
  "fields": {
   "answer": 5358,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10428,
  "fields": {
   "answer": 5358,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10434,
  "fields": {
   "answer": 5351,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10435,
  "fields": {
   "answer": 5351,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10436,
  "fields": {
   "answer": 5351,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10437,
  "fields": {
   "answer": 5351,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10440,
  "fields": {
   "answer": 5348,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.012
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10441,
  "fields": {
   "answer": 5348,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0702
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10442,
  "fields": {
   "answer": 5348,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.17712
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10443,
  "fields": {
   "answer": 5348,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.18
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10444,
  "fields": {
   "answer": 5348,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1455
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10445,
  "fields": {
   "answer": 5348,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10446,
  "fields": {
   "answer": 5348,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10447,
  "fields": {
   "answer": 5348,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10448,
  "fields": {
   "answer": 5348,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1326
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10451,
  "fields": {
   "answer": 5349,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11807999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10452,
  "fields": {
   "answer": 5349,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0429
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10453,
  "fields": {
   "answer": 5349,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11639999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10454,
  "fields": {
   "answer": 5349,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.13
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10455,
  "fields": {
   "answer": 5349,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.13
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10456,
  "fields": {
   "answer": 5349,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.10608
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10457,
  "fields": {
   "answer": 5349,
   "state": 1019,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10462,
  "fields": {
   "answer": 5347,
   "state": 1022,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10463,
  "fields": {
   "answer": 5347,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10467,
  "fields": {
   "answer": 5360,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12792
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10468,
  "fields": {
   "answer": 5360,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0468
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10469,
  "fields": {
   "answer": 5360,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11639999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10470,
  "fields": {
   "answer": 5360,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10471,
  "fields": {
   "answer": 5360,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10472,
  "fields": {
   "answer": 5360,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10482,
  "fields": {
   "answer": 5364,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.07
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10483,
  "fields": {
   "answer": 5364,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.08
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10484,
  "fields": {
   "answer": 5364,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.07
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10485,
  "fields": {
   "answer": 5364,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.07
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10486,
  "fields": {
   "answer": 5364,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.061880000000000004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10492,
  "fields": {
   "answer": 5366,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.18
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10493,
  "fields": {
   "answer": 5366,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.18
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10494,
  "fields": {
   "answer": 5366,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.18
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10495,
  "fields": {
   "answer": 5366,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15744
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10496,
  "fields": {
   "answer": 5366,
   "state": 1046,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10497,
  "fields": {
   "answer": 5366,
   "state": 1036,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12449999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10498,
  "fields": {
   "answer": 5366,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.16
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10499,
  "fields": {
   "answer": 5366,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1326
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10500,
  "fields": {
   "answer": 5366,
   "state": 1019,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10509,
  "fields": {
   "answer": 5367,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.13776000000000002
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10510,
  "fields": {
   "answer": 5367,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0507
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10511,
  "fields": {
   "answer": 5367,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1358
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10512,
  "fields": {
   "answer": 5367,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0078
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10513,
  "fields": {
   "answer": 5367,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10514,
  "fields": {
   "answer": 5367,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10517,
  "fields": {
   "answer": 5368,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.03936
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10518,
  "fields": {
   "answer": 5368,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0679
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10519,
  "fields": {
   "answer": 5368,
   "state": 1036,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0415
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10536,
  "fields": {
   "answer": 5375,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11807999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10537,
  "fields": {
   "answer": 5375,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.08729999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10538,
  "fields": {
   "answer": 5375,
   "state": 1018,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10543,
  "fields": {
   "answer": 5377,
   "state": 1036,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10544,
  "fields": {
   "answer": 5377,
   "state": 1046,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10547,
  "fields": {
   "answer": 5610,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10548,
  "fields": {
   "answer": 5610,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10549,
  "fields": {
   "answer": 5610,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10550,
  "fields": {
   "answer": 5610,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10551,
  "fields": {
   "answer": 5610,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0429
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10552,
  "fields": {
   "answer": 5610,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.10824
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10555,
  "fields": {
   "answer": 5611,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10556,
  "fields": {
   "answer": 5611,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10557,
  "fields": {
   "answer": 5611,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10564,
  "fields": {
   "answer": 5379,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10565,
  "fields": {
   "answer": 5379,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10566,
  "fields": {
   "answer": 5379,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10570,
  "fields": {
   "answer": 5380,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10571,
  "fields": {
   "answer": 5380,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0858
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10572,
  "fields": {
   "answer": 5380,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.21648
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10573,
  "fields": {
   "answer": 5380,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.22
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10574,
  "fields": {
   "answer": 5380,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.2134
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10575,
  "fields": {
   "answer": 5380,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.2
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10576,
  "fields": {
   "answer": 5380,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.2
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10577,
  "fields": {
   "answer": 5380,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.18
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10578,
  "fields": {
   "answer": 5380,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.2
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10579,
  "fields": {
   "answer": 5380,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1768
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10580,
  "fields": {
   "answer": 5380,
   "state": 1019,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.18
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10583,
  "fields": {
   "answer": 5381,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0097
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10585,
  "fields": {
   "answer": 5382,
   "state": 1014,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10586,
  "fields": {
   "answer": 5382,
   "state": 1042,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10587,
  "fields": {
   "answer": 5382,
   "state": 1035,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10588,
  "fields": {
   "answer": 5382,
   "state": 1026,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10592,
  "fields": {
   "answer": 5384,
   "state": 1014,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10593,
  "fields": {
   "answer": 5384,
   "state": 1026,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10600,
  "fields": {
   "answer": 5388,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.13
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10601,
  "fields": {
   "answer": 5388,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10602,
  "fields": {
   "answer": 5388,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10603,
  "fields": {
   "answer": 5388,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.10608
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10604,
  "fields": {
   "answer": 5388,
   "state": 1019,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10605,
  "fields": {
   "answer": 5388,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10607,
  "fields": {
   "answer": 5389,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10608,
  "fields": {
   "answer": 5389,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10609,
  "fields": {
   "answer": 5389,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10612,
  "fields": {
   "answer": 5390,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10613,
  "fields": {
   "answer": 5390,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10615,
  "fields": {
   "answer": 5391,
   "state": 1014,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10616,
  "fields": {
   "answer": 5391,
   "state": 1026,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10617,
  "fields": {
   "answer": 5391,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10620,
  "fields": {
   "answer": 5392,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10621,
  "fields": {
   "answer": 5392,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.0024
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10626,
  "fields": {
   "answer": 5394,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.14759999999999998
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10627,
  "fields": {
   "answer": 5394,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.05460000000000001
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10628,
  "fields": {
   "answer": 5394,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1455
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10629,
  "fields": {
   "answer": 5394,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0078
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10630,
  "fields": {
   "answer": 5394,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.14
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10631,
  "fields": {
   "answer": 5394,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.14
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10632,
  "fields": {
   "answer": 5394,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.13
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10633,
  "fields": {
   "answer": 5394,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.13
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10638,
  "fields": {
   "answer": 5396,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0492
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10639,
  "fields": {
   "answer": 5396,
   "state": 1028,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11724
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10644,
  "fields": {
   "answer": 5398,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10645,
  "fields": {
   "answer": 5398,
   "state": 1036,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.09129999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10646,
  "fields": {
   "answer": 5398,
   "state": 1046,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10647,
  "fields": {
   "answer": 5398,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10648,
  "fields": {
   "answer": 5398,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.09724000000000001
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10649,
  "fields": {
   "answer": 5398,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10652,
  "fields": {
   "answer": 5399,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10653,
  "fields": {
   "answer": 5399,
   "state": 1036,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0166
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10654,
  "fields": {
   "answer": 5399,
   "state": 1044,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10659,
  "fields": {
   "answer": 5408,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11807999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10660,
  "fields": {
   "answer": 5408,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0429
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10661,
  "fields": {
   "answer": 5408,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11639999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10662,
  "fields": {
   "answer": 5408,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10663,
  "fields": {
   "answer": 5408,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.09724000000000001
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10664,
  "fields": {
   "answer": 5408,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10671,
  "fields": {
   "answer": 5411,
   "state": 1036,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0415
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10672,
  "fields": {
   "answer": 5411,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0388
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10675,
  "fields": {
   "answer": 5412,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.17712
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10676,
  "fields": {
   "answer": 5412,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.062400000000000004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10677,
  "fields": {
   "answer": 5412,
   "state": 1049,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.17459999999999998
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10678,
  "fields": {
   "answer": 5412,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.0096
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10679,
  "fields": {
   "answer": 5412,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10680,
  "fields": {
   "answer": 5412,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10681,
  "fields": {
   "answer": 5412,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10682,
  "fields": {
   "answer": 5412,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12376000000000001
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10699,
  "fields": {
   "answer": 5613,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10700,
  "fields": {
   "answer": 5613,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10701,
  "fields": {
   "answer": 5613,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.0024
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10702,
  "fields": {
   "answer": 5613,
   "state": 1019,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10703,
  "fields": {
   "answer": 5613,
   "state": 1039,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.10439999999999999
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10704,
  "fields": {
   "answer": 5613,
   "state": 1023,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.12
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10709,
  "fields": {
   "answer": 5615,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10710,
  "fields": {
   "answer": 5615,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10714,
  "fields": {
   "answer": 5416,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10715,
  "fields": {
   "answer": 5416,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.01968
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10716,
  "fields": {
   "answer": 5416,
   "state": 1018,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10725,
  "fields": {
   "answer": 5424,
   "state": 1031,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.16
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10726,
  "fields": {
   "answer": 5424,
   "state": 1020,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.16
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10727,
  "fields": {
   "answer": 5424,
   "state": 1006,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1326
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10728,
  "fields": {
   "answer": 5424,
   "state": 1019,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10729,
  "fields": {
   "answer": 5424,
   "state": 1029,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10730,
  "fields": {
   "answer": 5424,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.14
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10731,
  "fields": {
   "answer": 5424,
   "state": 1012,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10732,
  "fields": {
   "answer": 5424,
   "state": 1046,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.13
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10734,
  "fields": {
   "answer": 5417,
   "state": 1042,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10735,
  "fields": {
   "answer": 5417,
   "state": 1030,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10736,
  "fields": {
   "answer": 5417,
   "state": 1008,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10738,
  "fields": {
   "answer": 5418,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10739,
  "fields": {
   "answer": 5418,
   "state": 1019,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10740,
  "fields": {
   "answer": 5418,
   "state": 1021,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10743,
  "fields": {
   "answer": 5419,
   "state": 1004,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10744,
  "fields": {
   "answer": 5419,
   "state": 1036,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.1328
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10745,
  "fields": {
   "answer": 5419,
   "state": 1046,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10746,
  "fields": {
   "answer": 5419,
   "state": 1018,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10747,
  "fields": {
   "answer": 5419,
   "state": 1044,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": -0.11
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10749,
  "fields": {
   "answer": 5420,
   "state": 1034,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10750,
  "fields": {
   "answer": 5420,
   "state": 1014,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10751,
  "fields": {
   "answer": 5420,
   "state": 1037,
   "candidate": 201,
   "affected_candidate": 201,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10783,
  "fields": {
   "answer": 5273,
   "state": 1034,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10784,
  "fields": {
   "answer": 5273,
   "state": 1021,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10785,
  "fields": {
   "answer": 5273,
   "state": 1012,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10786,
  "fields": {
   "answer": 5273,
   "state": 1049,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10787,
  "fields": {
   "answer": 5273,
   "state": 1037,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10788,
  "fields": {
   "answer": 5273,
   "state": 1013,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10789,
  "fields": {
   "answer": 5273,
   "state": 1048,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10791,
  "fields": {
   "answer": 5274,
   "state": 1000,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10792,
  "fields": {
   "answer": 5274,
   "state": 1003,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10793,
  "fields": {
   "answer": 5274,
   "state": 1017,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10794,
  "fields": {
   "answer": 5274,
   "state": 1023,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10795,
  "fields": {
   "answer": 5274,
   "state": 1009,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10796,
  "fields": {
   "answer": 5274,
   "state": 1039,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10797,
  "fields": {
   "answer": 5274,
   "state": 1032,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10799,
  "fields": {
   "answer": 5275,
   "state": 1042,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10800,
  "fields": {
   "answer": 5275,
   "state": 1002,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10801,
  "fields": {
   "answer": 5275,
   "state": 1030,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10803,
  "fields": {
   "answer": 5276,
   "state": 1046,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.2992
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10804,
  "fields": {
   "answer": 5276,
   "state": 1036,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10805,
  "fields": {
   "answer": 5276,
   "state": 1004,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10806,
  "fields": {
   "answer": 5276,
   "state": 1044,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10827,
  "fields": {
   "answer": 5285,
   "state": 1042,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10828,
  "fields": {
   "answer": 5285,
   "state": 1006,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10832,
  "fields": {
   "answer": 5282,
   "state": 1042,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10833,
  "fields": {
   "answer": 5282,
   "state": 1027,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10834,
  "fields": {
   "answer": 5282,
   "state": 1030,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10835,
  "fields": {
   "answer": 5282,
   "state": 1025,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10836,
  "fields": {
   "answer": 5282,
   "state": 1024,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10838,
  "fields": {
   "answer": 5283,
   "state": 1042,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10842,
  "fields": {
   "answer": 5280,
   "state": 1031,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10843,
  "fields": {
   "answer": 5280,
   "state": 1012,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10844,
  "fields": {
   "answer": 5280,
   "state": 1021,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10846,
  "fields": {
   "answer": 5281,
   "state": 1031,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10869,
  "fields": {
   "answer": 5604,
   "state": 1039,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10870,
  "fields": {
   "answer": 5604,
   "state": 1023,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10871,
  "fields": {
   "answer": 5604,
   "state": 1000,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10874,
  "fields": {
   "answer": 5605,
   "state": 1031,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10875,
  "fields": {
   "answer": 5605,
   "state": 1012,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10876,
  "fields": {
   "answer": 5605,
   "state": 1021,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10877,
  "fields": {
   "answer": 5605,
   "state": 1037,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.028
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10887,
  "fields": {
   "answer": 5426,
   "state": 1000,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10888,
  "fields": {
   "answer": 5426,
   "state": 1003,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10889,
  "fields": {
   "answer": 5426,
   "state": 1008,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10890,
  "fields": {
   "answer": 5426,
   "state": 1009,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10891,
  "fields": {
   "answer": 5426,
   "state": 1017,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10892,
  "fields": {
   "answer": 5426,
   "state": 1023,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10893,
  "fields": {
   "answer": 5426,
   "state": 1032,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10894,
  "fields": {
   "answer": 5426,
   "state": 1042,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10895,
  "fields": {
   "answer": 5426,
   "state": 1039,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10896,
  "fields": {
   "answer": 5426,
   "state": 1041,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10897,
  "fields": {
   "answer": 5426,
   "state": 1035,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10898,
  "fields": {
   "answer": 5426,
   "state": 1016,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10899,
  "fields": {
   "answer": 5426,
   "state": 1045,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10902,
  "fields": {
   "answer": 5601,
   "state": 1000,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.047
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10903,
  "fields": {
   "answer": 5601,
   "state": 1023,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.047
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10904,
  "fields": {
   "answer": 5601,
   "state": 1039,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.047
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10905,
  "fields": {
   "answer": 5601,
   "state": 1009,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10906,
  "fields": {
   "answer": 5601,
   "state": 1042,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10909,
  "fields": {
   "answer": 5602,
   "state": 1006,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10910,
  "fields": {
   "answer": 5602,
   "state": 1029,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10911,
  "fields": {
   "answer": 5602,
   "state": 1012,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10912,
  "fields": {
   "answer": 5602,
   "state": 1004,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.028
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10915,
  "fields": {
   "answer": 5603,
   "state": 1031,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.047
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10916,
  "fields": {
   "answer": 5603,
   "state": 1020,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.037
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10917,
  "fields": {
   "answer": 5603,
   "state": 1036,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.047
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10918,
  "fields": {
   "answer": 5603,
   "state": 1046,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.047
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10922,
  "fields": {
   "answer": 5302,
   "state": 1048,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10923,
  "fields": {
   "answer": 5302,
   "state": 1029,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10924,
  "fields": {
   "answer": 5302,
   "state": 1044,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10934,
  "fields": {
   "answer": 5429,
   "state": 1048,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.08415
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10935,
  "fields": {
   "answer": 5429,
   "state": 1029,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0935
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10936,
  "fields": {
   "answer": 5429,
   "state": 1034,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10951,
  "fields": {
   "answer": 5434,
   "state": 1004,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10952,
  "fields": {
   "answer": 5434,
   "state": 1036,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10953,
  "fields": {
   "answer": 5434,
   "state": 1046,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10957,
  "fields": {
   "answer": 5435,
   "state": 1012,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10958,
  "fields": {
   "answer": 5435,
   "state": 1037,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.02805
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10959,
  "fields": {
   "answer": 5435,
   "state": 1034,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10960,
  "fields": {
   "answer": 5435,
   "state": 1049,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10961,
  "fields": {
   "answer": 5435,
   "state": 1031,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10964,
  "fields": {
   "answer": 5436,
   "state": 1014,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10965,
  "fields": {
   "answer": 5436,
   "state": 1033,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10966,
  "fields": {
   "answer": 5436,
   "state": 1024,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10967,
  "fields": {
   "answer": 5436,
   "state": 1049,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10999,
  "fields": {
   "answer": 5340,
   "state": 1034,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11000,
  "fields": {
   "answer": 5340,
   "state": 1044,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11003,
  "fields": {
   "answer": 5341,
   "state": 1034,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11004,
  "fields": {
   "answer": 5341,
   "state": 1021,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11005,
  "fields": {
   "answer": 5341,
   "state": 1037,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11006,
  "fields": {
   "answer": 5341,
   "state": 1048,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11009,
  "fields": {
   "answer": 5342,
   "state": 1029,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11018,
  "fields": {
   "answer": 5330,
   "state": 1034,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11019,
  "fields": {
   "answer": 5330,
   "state": 1046,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11026,
  "fields": {
   "answer": 5333,
   "state": 1029,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0748
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11027,
  "fields": {
   "answer": 5333,
   "state": 1046,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11028,
  "fields": {
   "answer": 5333,
   "state": 1044,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.02338
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11030,
  "fields": {
   "answer": 5326,
   "state": 1008,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11031,
  "fields": {
   "answer": 5326,
   "state": 1042,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11032,
  "fields": {
   "answer": 5326,
   "state": 1004,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11034,
  "fields": {
   "answer": 5327,
   "state": 1021,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.06545
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11035,
  "fields": {
   "answer": 5327,
   "state": 1034,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0748
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11036,
  "fields": {
   "answer": 5327,
   "state": 1037,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0748
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11037,
  "fields": {
   "answer": 5327,
   "state": 1048,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11038,
  "fields": {
   "answer": 5327,
   "state": 1029,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11040,
  "fields": {
   "answer": 5328,
   "state": 1012,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11041,
  "fields": {
   "answer": 5328,
   "state": 1029,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0561
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11042,
  "fields": {
   "answer": 5328,
   "state": 1045,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11044,
  "fields": {
   "answer": 5329,
   "state": 1012,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11045,
  "fields": {
   "answer": 5329,
   "state": 1037,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.0374
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11046,
  "fields": {
   "answer": 5329,
   "state": 1031,
   "candidate": 200,
   "affected_candidate": 200,
   "state_multiplier": 0.04675
  }
 }
];

// ---------------------------------------------------------------------
//  Questions des deux camps. "rm" = n'apparaît qu'avec ce colistier (-1 = toujours)
// ---------------------------------------------------------------------
const GG68_QUESTIONS = {
 "200": [
  {
   "pk": 1000,
   "rm": -1,
   "description": "(November 1970)<br><br>Reelected. Nancy is crying, the band is playing \"California, Here I Come,\" and Jesse Unruh conceded with more grace than I expected. Four more years in Sacramento, and everyone in this ballroom knows it won't be four.<br><br>Barry leaves the White House in 1973. The movement needs somebody to carry it. But first, I have a state to run. Come January, what's my priority?"
  },
  {
   "pk": 1007,
   "rm": -1,
   "description": "(January 12, 1971)<br><br>The courts have frozen every execution in California. Sixty-odd men are sitting on death row at San Quentin, and the families of their victims write to me every week.<br><br>I signed Aaron Mitchell's death warrant in 1967. I didn't sleep that night. I'd sign it again. The question is how hard I fight for the next one."
  },
  {
   "pk": 1006,
   "rm": -1,
   "description": "(March 1971)<br><br>Vice President William Miller called this morning: he won't run in '72. He is going home to Lockport, and the conservative lane is wide open.<br><br>Nixon has already started calling donors. Rockefeller has already started buying them. Nancy doesn't need to ask what I'm thinking. A reporter in the Capitol hallway does."
  },
  {
   "pk": 1044,
   "rm": -1,
   "description": "(December 1971)<br><br>Eight years of Barry have left the Republican establishment exhausted. They want moderation, and they have two men to sell it: Dick Nixon, back from the dead and promising \"pragmatic stability,\" and Nelson Rockefeller, promising to \"broaden the party's appeal,\" which means dragging it back to Manhattan.<br><br>The primaries start in ten weeks, and my campaign can't fight everyone at once. Mike Deaver wants an answer tonight: who do we go after first?"
  },
  {
   "pk": 1001,
   "rm": -1,
   "description": "(February 1972)<br><br>I'm trailing Rockefeller in New Hampshire, and Nixon is surging in Florida. The press says I'm an actor who wandered into the wrong movie.<br><br>Mike Deaver has three speeches on the desk. I get to read one of them in Manchester tomorrow."
  },
  {
   "pk": 1019,
   "rm": -1,
   "description": "(June 1972)<br><br>It's over. Rockefeller conceded by telegram; Nixon called me himself, which was more than I expected. I'm the Republican nominee for President of the United States.<br><br>Nancy and I had one quiet hour. Now the map is on the table, and San Francisco is still two months away. Where do I go first?"
  },
  {
   "pk": 1022,
   "rm": -1,
   "description": "(July 1972)<br><br>Miami Beach. The Democrats nominated George McGovern at three in the morning, which tells you everything about how they run things.<br><br>A bomber pilot, a history professor, and the most liberal man to lead a major party ticket since Henry Wallace. The reporters at my door want my reaction for the morning papers."
  },
  {
   "pk": 1043,
   "rm": -1,
   "description": "(July 1972)<br><br>Let's see who's sharing the stage in Miami. McGovern is about to announce his running mate, and every television in the suite is tuned in."
  },
  {
   "pk": 1008,
   "rm": -1,
   "description": "(August 1972)<br><br>The Cow Palace, San Francisco. Barry hands me the gavel and whispers \"Don't screw it up, Ron.\" Twenty thousand people are on their feet. It's the same building where he took the nomination in 1964, and where I watched from the cheap seats.<br><br>Eight years ago, I gave a speech called \"A Time for Choosing.\" Tonight, I'm the choice."
  },
  {
   "pk": 1011,
   "rm": 205,
   "description": "(August 1972)<br><br>The morning after the convention, the press corps is crowded into the hotel ballroom, and the first question is about George Bush.<br><br>\"Governor, why him? What makes him the best choice?\""
  },
  {
   "pk": 1009,
   "rm": 204,
   "description": "(August 1972)<br><br>The morning after the convention, the press corps is crowded into the hotel ballroom, and the first question is about John Tower.<br><br>\"Governor, why him? What makes him the best choice?\""
  },
  {
   "pk": 1038,
   "rm": 208,
   "description": "(August 1972)<br><br>The morning after the convention, the press corps is crowded into the hotel ballroom, and the first question is about James Buckley.<br><br>\"Governor, why a Conservative Party senator from New York? What makes him the best choice?\""
  },
  {
   "pk": 1020,
   "rm": -1,
   "description": "(August 1972)<br><br>Thirty thousand Americans dead. <span class=\"gg-tip\">Rolling Thunder<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Bombs_from_B-52_Arc_Light_strike_exploding.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Operation Rolling Thunder</b>The bombing campaign over North Vietnam. President Goldwater expanded it to Laos and Cambodia after 1968. Four years later, the bombs are still falling and the war still isn't won.</span></span> expanded into Cambodia, half a million men in-country, the Paris talks rejected in 1968, and no victory in sight. McGovern calls it \"Goldwater's Quagmire.\" Barry calls it unfinished business.<br><br>I'll be the Commander in Chief who inherits it. What do I tell the country?"
  },
  {
   "pk": 1012,
   "rm": -1,
   "description": "(August 1972)<br><br>Violent crime is up twenty-five percent under Barry: riots in Newark, heroin in Harlem, a cop shot in Oakland last Tuesday. McGovern says it's poverty and racism. The women at my rallies say they're afraid to walk to their cars.<br><br>They want to hear what I'll do about it."
  },
  {
   "pk": 1030,
   "rm": -1,
   "description": "(September 1972)<br><br>Cuba in '67, Berlin in '69. Barry took us to the edge twice and somehow brought us back. McGovern wants <span class=\"gg-tip\">détente<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Iconic_view_of_Moscow_Kremlin,_Moscow,_Russia.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Détente</b>The easing of Cold War tensions that Washington never tried under Goldwater. McGovern wants it badly; Reagan's base thinks the word is French for surrender.</span></span>, arms reductions, grain sales to Moscow. The Soviet ambassador says he would \"welcome a more reasonable American president.\"<br><br>I'm not sure I'm what he has in mind."
  },
  {
   "pk": 1101,
   "rm": -1,
   "description": "(September 1972)<br><br>South Africa. Two weeks ago, the army moved against Prime Minister <span class=\"gg-tip\">Vorster<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://afrikanergeskiedenis.co.za/wp-content/uploads/2025/04/John-Vorster-2.jpg\" data-alt=\"https://th.bing.com/th/id/R.58fa80b47464cdb8369d7619ede7e069?rik=6WUms6wrnLv1Dw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">John Vorster</b>South Africa's Prime Minister until the army overthrew him in 1972, for daring to talk about loosening apartheid. Nobody expected him to be the moderate.</span></span>'s government in Pretoria, which had started to talk, very quietly, about loosening apartheid. The generals say they will \"preserve the nation.\" <span class=\"gg-tip\">Soweto<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Casspir_Sespir.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Soweto</b>The vast Black township outside Johannesburg. Under the new military government, it has been under curfew for a month.</span></span> is under curfew.<br><br>The new junta has offered us the naval base at <span class=\"gg-tip\">Simonstown<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Simonstown</b>The great naval base near Cape Town, guarding the sea route around Africa. The Pretoria junta is offering it to Washington, for a price.</span></span> and every ounce of uranium we want. Andrew Young is on television asking what America stands for."
  },
  {
   "pk": 1027,
   "rm": -1,
   "description": "(September 1972)<br><br>In 1965, Barry's executive orders gutted enforcement of the Civil Rights Act. The Southern states passed their \"freedom of association\" laws and resegregated the schools. Detroit burned in '67, and the National Guard put it out with bayonets. My own death penalty amendment has sent mostly Black men to the gas chamber: eighty percent of those executed since 1971.<br><br>A reporter from Jet magazine asks me a simple question in Atlanta. It isn't simple."
  },
  {
   "pk": 1100,
   "rm": -1,
   "description": "(September 1972)<br><br>The <span class=\"gg-tip\">Domestic Order Act<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Mounted_policemen_watch_a_Vietnam_War_protest_march_in_San_Francisco,_April_1967.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Domestic Order Act (1970)</b>Signed by President Goldwater after Kent State: FBI surveillance of campus groups, detention without bail for “riot organizers,” federal charges for crossing state lines to protest. Four hundred Americans are still held under it.</span></span>. Barry signed it in the summer of 1970, after <span class=\"gg-tip\">Kent State<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Vietnam_War_protestors_at_the_March_on_the_Pentagon.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Kent State</b>On May 4, 1970, Ohio National Guardsmen opened fire on students protesting the war, killing four. The country still can't agree on whose fault it was.</span></span> and the bombing in Madison: FBI surveillance of campus groups, detention without bail for \"riot organizers,\" federal charges for crossing state lines to protest. Four hundred people are still being held under it.<br><br>The ACLU wants me to promise repeal. The sheriffs want me to promise more. Ed Meese wants me to promise nothing."
  },
  {
   "pk": 1016,
   "rm": -1,
   "description": "(September 1972)<br><br>I was president of the <span class=\"gg-tip\">Screen Actors Guild<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Hollywood_Sign_(Zuschnitt).jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Screen Actors Guild</b>Hollywood's actors' union. Ronald Reagan was its president for six terms and helped purge the Communists from its ranks: the beginning of his long road from the Democratic Party.</span></span> for six terms. I've walked picket lines. I've also watched the Communists try to take over Hollywood's unions in the forties, and I'm the man who helped stop them.<br><br>The Teamsters want a meeting. So does the National Right to Work Committee. I can't make both of them happy."
  },
  {
   "pk": 1029,
   "rm": -1,
   "description": "(September 1972)<br><br>Inflation at nine percent. Factories shutting down from Youngstown to Flint, under Barry's deregulation. McGovern's \"New Deal 2.0\" sounds like salvation to a lot of frightened people. My polls are holding, thanks to the Sun Belt and the shopkeepers who don't trust the Democrats with their cash registers.<br><br>Barry's economics got me here. Do they get me to the White House?"
  },
  {
   "pk": 1021,
   "rm": -1,
   "description": "(September 1972)<br><br>July 20, 1969: Neil Armstrong on the Moon, Barry's finest hour, maybe his only one. Since then, <span class=\"gg-tip\">Salyut<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Salyut_1.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Salyut</b>The first Soviet space stations. While NASA's budget waits on the election, Moscow has two in orbit.</span></span> stations circle the Earth, Soviet probes reach for Mars, and Castro jokes on Havana radio about \"Yankee decline.\" McGovern wants to cut NASA to pay for his \"peace dividend.\"<br><br>The men in Houston have asked me to come and see them."
  },
  {
   "pk": 1014,
   "rm": -1,
   "description": "(September 1972)<br><br>Barry's war on drugs filled the prisons, and the heroin still fills the cities. Marijuana is in every high school in California. McGovern wants to decriminalize pot, treat addiction like a disease, and repeal the \"racist\" drug laws.<br><br>Nancy has strong views about this. So do I."
  },
  {
   "pk": 1039,
   "rm": -1,
   "description": "(October 1972)<br><br>McGovern has put <span class=\"gg-tip\">Jane Fonda<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://preview.redd.it/hanoi-jane-actress-jane-fonda-posing-on-a-north-vietnamese-v0-i32ydittgkna1.jpg?width=640&crop=smart&auto=webp&s=898687b795c1b3c36fbe1a9003e311375c342d9c\" data-alt=\"https://th.bing.com/th/id/R.66766f75e028c711d3980499381630d1?rik=R2tsekYIwRtJeQ&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Jane Fonda</b>Oscar-winning actress and the anti-war movement's most famous face. Reagan's people think putting her in charge of McGovern's celebrity outreach is a gift from God.</span></span> in charge of his celebrity outreach, which my people think is the best news we've had all month. They still want a Hollywood show of our own.<br><br>I know these people. I've worked with all of them. Who do I call?"
  },
  {
   "pk": 1025,
   "rm": -1,
   "description": "(October 1972)<br><br>France. The May uprising of 1968 became a civil war: General <span class=\"gg-tip\">Massu<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://s-media-cache-ak0.pinimg.com/564x/48/54/6e/48546e3f21c70c5ebac8156317462cfa.jpg\" data-alt=\"https://th.bing.com/th/id/R.7cd22c94ec57ccf74097a2fee2590f44?rik=BkDnNGDoi5wzeA&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">General Jacques Massu</b>The paratrooper general who seized power in Paris in 1968 “to save democracy from communism.” Four years later his junta rules most of France, and democracy is still waiting.</span></span>'s junta holds Paris and most of the country, Marxists and republicans fight on in the south, and nobody is quite sure who is guarding the <span class=\"gg-tip\">force de frappe<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Force de frappe</b>France's independent nuclear arsenal, built by de Gaulle. Since the civil war, nobody in NATO is completely sure who has the keys.</span></span>. McGovern calls it \"Europe's problem.\" The voters call it the Soviets' opportunity.<br><br>A reporter asks what President Reagan would do. The whole room goes quiet."
  },
  {
   "pk": 1026,
   "rm": -1,
   "description": "(October 1972)<br><br>Both parties want a debate. McGovern's people think it's their best shot. Mine remind me that I've been in front of cameras since 1937, and that I took apart Bobby Kennedy on CBS in 1967.<br><br>I'm ahead in the polls. Do I give him the stage?"
  },
  {
   "pk": 1033,
   "rm": -1,
   "description": "(October 1972)<br><br>Barry kept the dollar on gold when the rest of the world wanted out. Now the reserves are draining, the Fed has its hands tied, and McGovern calls the <span class=\"gg-tip\">gold standard<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Gold_price_in_USD.png?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The gold standard</b>The dollar is still pegged to gold, because President Goldwater refused to let it float when the rest of the world wanted out. Honest money to his fans; a straitjacket to everyone fighting inflation.</span></span> \"a relic strangling workers.\"<br><br><span class=\"gg-tip\">Milton Friedman<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://alchetron.com/cdn/milton-friedman-c3cd7560-ec41-4301-b41f-b258f3dd3e4-resize-750.jpeg\" data-alt=\"https://th.bing.com/th/id/R.aa0769b2b9b26a55f6ea5393ea588ce9?rik=CcpgzIrpWLN5Ww&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Milton Friedman</b>The University of Chicago economist who thinks the gold standard is nonsense and the Federal Reserve is worse. He has advice for every candidate, and they all get it whether they asked or not.</span></span> has written me a letter. So has every gold bug in Arizona."
  },
  {
   "pk": 1040,
   "rm": -1,
   "description": "(October 1972)<br><br>McGovern wants <span class=\"gg-tip\">détente<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Iconic_view_of_Moscow_Kremlin,_Moscow,_Russia.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Détente</b>The easing of Cold War tensions that Washington never tried under Goldwater. McGovern wants it badly; Reagan's base thinks the word is French for surrender.</span></span> with Moscow and diplomatic recognition for Castro. He calls it \"pragmatic diplomacy.\" The voters who lived through Cuba in '67 have another word for it.<br><br>I need to show them what the alternative is."
  },
  {
   "pk": 1042,
   "rm": -1,
   "description": "(October 1972)<br><br>The news comes over the radio in the campaign car on the way to Tulsa. An American patrol was ambushed and destroyed near the <span class=\"gg-tip\">17th Parallel<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/US-Army-troops-taking-break-while-on-patrol-in-Vietnam-War.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The 17th Parallel</b>The line dividing North and South Vietnam since 1954. For eight years, President Goldwater refused to cross it on the ground. For now.</span></span>, and an hour ago President Goldwater ordered a full-scale invasion of North Vietnam.<br><br>McGovern is already calling it \"Goldwater's Folly.\" The reporters are waiting at the airport."
  },
  {
   "pk": 1034,
   "rm": -1,
   "description": "(October 1972)<br><br>The invasion has the whole world in an uproar. Protests in forty cities, condemnation from London and Bonn, and McGovern is surging by calling us \"the party of endless war.\"<br><br>Barry is my party's President. This is my campaign. I need a plan by tonight."
  },
  {
   "pk": 1035,
   "rm": -1,
   "description": "(November 1972)<br><br>McGovern is closing. Our focus groups say the voters still don't trust him; they just don't trust us much more.<br><br>The closing ads go into production tomorrow. One line has to define him for the last week."
  },
  {
   "pk": 1036,
   "rm": -1,
   "description": "(November 1972)<br><br>A dead heat. McGovern has his anti-war crusade; the undecided voters have their grocery bills.<br><br>Tomorrow night I go on all three networks for thirty minutes. One last chance to close the sale."
  },
  {
   "pk": 1037,
   "rm": -1,
   "description": "(November 1972)<br><br>The last weekend. McGovern is strong on the coasts and in the college towns, and the Midwest is a coin toss.<br><br>The campaign plane can make one more big swing. Where do I spend it?"
  }
 ],
 "201": [
  {
   "pk": 1045,
   "rm": -1,
   "description": "(March 1972)<br><br>New Hampshire is three weeks away and I'm polling at five percent. Hubert has the unions, Ed Muskie has the newspapers, John Lindsay has the television cameras, and I have a few thousand college kids sleeping on church floors in Manchester.<br><br>Gary Hart says that's enough, if we use them right. Vietnam, civil rights, the economy: everybody in this race claims all three. I have to own one of them before the snow melts."
  },
  {
   "pk": 1046,
   "rm": -1,
   "description": "(May 1972)<br><br>Muskie cried in the snow in front of the Manchester Union Leader, and that was the end of Ed. Lindsay ran out of money in Florida. Two of my rivals are gone, and their voters are wandering the field: Maine moderates, Manhattan liberals, suburban mothers who liked Lindsay's smile.<br><br>I need them. I can't buy them with my soul."
  },
  {
   "pk": 1047,
   "rm": -1,
   "description": "(June 1972)<br><br>The call comes at two in the morning. Hubert collapsed in a hotel in Los Angeles; the doctors say his heart, and his campaign, are finished.<br><br>I'm the nominee. Nobody planned it like this, least of all me. Eleanor is sitting up in bed, waiting for me to say something."
  },
  {
   "pk": 2042,
   "rm": 209,
   "description": "(July 1972)<br><br>Miami Beach. The convention ran so late that I gave my acceptance speech at three in the morning, to an audience of insomniacs in Guam. The press spent a week on my running mate search instead of my ideas.<br><br>Now the first question of the morning: \"Senator, why Sargent Shriver?\""
  },
  {
   "pk": 2043,
   "rm": 211,
   "description": "(July 1972)<br><br>Miami Beach. The convention ran so late that I gave my acceptance speech at three in the morning, to an audience of insomniacs in Guam. The press spent a week on my running mate search instead of my ideas.<br><br>Now the first question of the morning: \"Senator, why Shirley Chisholm?\" Half the room is hostile. The other half is thrilled. Shirley is smiling at all of them."
  },
  {
   "pk": 2044,
   "rm": 210,
   "description": "(July 1972)<br><br>Miami Beach. The convention ran so late that I gave my acceptance speech at three in the morning, to an audience of insomniacs in Guam. The press spent a week on my running mate search instead of my ideas.<br><br>Now the first question of the morning: \"Senator, what made you want Walter Mondale on the ticket?\""
  },
  {
   "pk": 1048,
   "rm": -1,
   "description": "(July 1972)<br><br>Tonight is the acceptance speech, the real one, the one they'll replay. Eight years of <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img src=\"data:image/jpeg;base64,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 class=\"gg-tipimg\"><b class=\"gg-tipname\">Barry Goldwater</b>36th President of the United States (1965–1973). The Arizona senator who won in 1964 on “a choice, not an echo.” Eight years later: the Moon, the Cuban blockade, half a million men in Vietnam and nine percent inflation.</span></span> have left this party broken into pieces: the unions, the kids, the Black churches, the suburban liberals, and the old Southern Democrats who'd rather vote for Reagan than for me.<br><br>One theme has to hold all of them together. I have twenty minutes, and the networks have promised me prime time. This time."
  },
  {
   "pk": 1049,
   "rm": -1,
   "description": "(August 1972)<br><br>Mayor Daley won't campaign for me. Neither will <span class=\"gg-tip\">George Meany<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://thumbs.worthpoint.com/zoom/images1/1/0518/04/george-meany-inscribed-photo-afl-cio_1_feaf48233bf836d0b0214527ed36bf7c.jpg\" data-alt=\"https://th.bing.com/th/id/R.8942ad758d115e6a0ebc3676910ad643?rik=5Rd4PaA2l%2bWaWw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">George Meany</b>President of the AFL-CIO since 1955. A plumber from the Bronx who hates Communists, hippies and losing, in roughly that order.</span></span>, or half the governors I'll need in November. They say my primary speeches were too divisive. What they mean is that I beat them.<br><br>I can't win Illinois without Daley. I can't win anything without the people who sent me here."
  },
  {
   "pk": 1060,
   "rm": -1,
   "description": "(August 1972)<br><br>The Republicans are in San Francisco, and Ronald Reagan is about to name his running mate. Frank <span class=\"gg-tip\">Mankiewicz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://th.bing.com/th/id/R.0fb1f721c1780eb7d3a2b12e115e6553?rik=rBea1A2VMqi2CA&riu=http%3a%2f%2fwww.thehistoryreader.com%2fwp-content%2fuploads%2f2016%2f02%2fFrank-Mankiewicz.png&ehk=RNq7omm3%2f8d76pIIlKxS5J5u2T8PWHDYlngkNAFCqzU%3d&risl=&pid=ImgRaw&r=0\" data-alt=\"https://www.thehistoryreader.com/wp-content/uploads/2016/02/Frank-Mankiewicz.png\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Frank Mankiewicz</b>McGovern's campaign director and Bobby Kennedy's old press secretary. The funniest man in the campaign, and the most worried.</span></span> has three folders on the table: one for Bush, one for Buckley, one for Tower.<br><br>Whoever it is, we start attacking tomorrow morning."
  },
  {
   "pk": 1050,
   "rm": -1,
   "description": "(September 1972)<br><br>Labor Day. Ten weeks to go, Reagan is up nine points, and my campaign staff can't agree on what kind of campaign we're running.<br><br>The kids want doorbells. The unions want television. Gary Hart wants a plan. I want all three, and I have money for one."
  },
  {
   "pk": 1051,
   "rm": -1,
   "description": "(September 1972)<br><br>My advisors want me to go abroad: a trip to look presidential and contrast with Reagan's cowboy diplomacy. Ten days overseas, with inflation at nine percent, is a long time to be away from the voters.<br><br>If I go, it has to mean something. Where?"
  },
  {
   "pk": 1052,
   "rm": -1,
   "description": "(September 1972)<br><br>Vietnam. I've opposed this war since 1963, when it was lonely. Now half the country agrees with me, and the other half thinks I'd hand Saigon to Hanoi with a bow on it.<br><br>Thirty thousand Americans are dead under Goldwater. I owe their families a plan, not a slogan."
  },
  {
   "pk": 1103,
   "rm": -1,
   "description": "(September 1972)<br><br>The <span class=\"gg-tip\">Domestic Order Act<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Mounted_policemen_watch_a_Vietnam_War_protest_march_in_San_Francisco,_April_1967.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Domestic Order Act (1970)</b>Signed by President Goldwater after Kent State: FBI surveillance of campus groups, detention without bail for “riot organizers,” federal charges for crossing state lines to protest. Four hundred Americans are still held under it.</span></span>. Goldwater signed it after <span class=\"gg-tip\">Kent State<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Vietnam_War_protestors_at_the_March_on_the_Pentagon.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Kent State</b>On May 4, 1970, Ohio National Guardsmen opened fire on students protesting the war, killing four. The country still can't agree on whose fault it was.</span></span>: FBI files on every campus group, detention without bail for \"riot organizers.\" Four hundred Americans are still in federal custody under it, and two of them were my volunteers in Wisconsin.<br><br>Frank <span class=\"gg-tip\">Mankiewicz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://th.bing.com/th/id/R.0fb1f721c1780eb7d3a2b12e115e6553?rik=rBea1A2VMqi2CA&riu=http%3a%2f%2fwww.thehistoryreader.com%2fwp-content%2fuploads%2f2016%2f02%2fFrank-Mankiewicz.png&ehk=RNq7omm3%2f8d76pIIlKxS5J5u2T8PWHDYlngkNAFCqzU%3d&risl=&pid=ImgRaw&r=0\" data-alt=\"https://www.thehistoryreader.com/wp-content/uploads/2016/02/Frank-Mankiewicz.png\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Frank Mankiewicz</b>McGovern's campaign director and Bobby Kennedy's old press secretary. The funniest man in the campaign, and the most worried.</span></span> says the country is scared, and that the Act is popular in exactly the states I need."
  },
  {
   "pk": 1053,
   "rm": -1,
   "description": "(September 1972)<br><br>The <span class=\"gg-tip\">AFL-CIO<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Flint_Sit-Down_Strike_window.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">AFL-CIO</b>The giant federation of American unions, led by the gruff, cigar-chomping George Meany. It has endorsed every Democrat since 1955, and has never been less sure it wants to.</span></span> executive council votes next week: McGovern, Reagan, or no one. They've backed every Democrat since 1955. <span class=\"gg-tip\">George Meany<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://thumbs.worthpoint.com/zoom/images1/1/0518/04/george-meany-inscribed-photo-afl-cio_1_feaf48233bf836d0b0214527ed36bf7c.jpg\" data-alt=\"https://th.bing.com/th/id/R.8942ad758d115e6a0ebc3676910ad643?rik=5Rd4PaA2l%2bWaWw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">George Meany</b>President of the AFL-CIO since 1955. A plumber from the Bronx who hates Communists, hippies and losing, in roughly that order.</span></span> thinks I'm a hippie in a Brooks Brothers suit, and he says it to reporters.<br><br>Without labor, Illinois and Ohio slip away. With them, I might have to become someone I'm not."
  },
  {
   "pk": 1054,
   "rm": -1,
   "description": "(September 1972)<br><br>Oren Staley of the <span class=\"gg-tip\">National Farmers Organization<span class=\"gg-tiptext\"><b class=\"gg-tipname\">National Farmers Organization</b>A militant farm group famous for “holding actions,” dumping milk and keeping livestock off the market to push prices up. Its leader, Oren Lee Staley, hates the Agriculture Department with real passion.</span></span> won't endorse anybody, but he's been calling <span class=\"gg-tip\">Earl Butz<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://www.walthercollection.com/files/artworks/_fullLg/ra-1929-051.jpg\" data-alt=\"https://th.bing.com/th/id/R.25ed50815cec81944f22eded66bb8e95?rik=EP4M3Awnr1wZjQ&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">Earl Butz</b>President Goldwater's Secretary of Agriculture, who told farmers to “get big or get out.” A lot of them got out.</span></span>, the Agriculture Secretary, every name a farmer knows. The farm belt is angry, and nobody's asked it why.<br><br>I grew up in Mitchell, South Dakota. I know what a bad harvest sounds like at the dinner table."
  },
  {
   "pk": 1055,
   "rm": 210,
   "description": "(September 1972)<br><br>The progressive caucus is furious. They say I sold out the movement to put Fritz Mondale on the ticket: too cautious, too close to the unions, too much like Hubert.<br><br>They knocked on doors for me in the snow. I owe them an answer."
  },
  {
   "pk": 1056,
   "rm": -1,
   "description": "(September 1972)<br><br>Eleanor is the best campaigner in this family, and everybody knows it. Crowds trust her in places they won't trust me. Reagan is gaining in exactly those places.<br><br>She can go anywhere I send her. Where?"
  },
  {
   "pk": 1057,
   "rm": -1,
   "description": "(October 1972)<br><br>Inflation at nine percent, factories closing in Ohio, and my economists have four plans and one press release. The papers want to know what McGovernomics actually means.<br><br>One idea has to be the anchor. The rest is footnotes."
  },
  {
   "pk": 1058,
   "rm": -1,
   "description": "(October 1972)<br><br>Thirty-five missions over Germany in a B-24 called the Dakota Queen. A Distinguished Flying Cross. Reagan made training films in Culver City, and somehow I'm the one who's weak on defense.<br><br>My people want me in a bomber jacket on every channel. I've never liked talking about the war. My war."
  },
  {
   "pk": 1059,
   "rm": -1,
   "description": "(October 1972)<br><br>\"Acid, amnesty, and abortion.\" It started as an anonymous quote from a Democratic senator, and now it's on every Republican bumper sticker from Phoenix to Philadelphia.<br><br>Reagan says it with a smile at every stop. How do I answer a rhyme?"
  },
  {
   "pk": 1061,
   "rm": -1,
   "description": "(October 1972)<br><br>Welfare. Goldwater gutted the federal programs, sold off half the agencies, and the lines at the county offices are longer than ever. Reagan calls the people standing in them freeloaders.<br><br>I've met them. What do I promise them?"
  },
  {
   "pk": 1062,
   "rm": -1,
   "description": "(October 1972)<br><br>Eighteen-year-olds can vote this year for the first time, and most of them hate this war more than I do. Reagan's people are mocking my \"campus crusade.\"<br><br>If the kids turn out, I win. Kids don't turn out. That's the whole problem."
  },
  {
   "pk": 1063,
   "rm": -1,
   "description": "(October 1972)<br><br>Both campaigns are calling for a debate. My people think it's my best chance to reach voters who've only seen Reagan's commercials. His people remember that Ronald Reagan has been in front of cameras since 1937.<br><br>Do I stand next to him?"
  },
  {
   "pk": 1064,
   "rm": -1,
   "description": "(October 1972)<br><br>France. Four years after the May uprising, the country is still at war with itself: General <span class=\"gg-tip\">Massu<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://s-media-cache-ak0.pinimg.com/564x/48/54/6e/48546e3f21c70c5ebac8156317462cfa.jpg\" data-alt=\"https://th.bing.com/th/id/R.7cd22c94ec57ccf74097a2fee2590f44?rik=BkDnNGDoi5wzeA&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">General Jacques Massu</b>The paratrooper general who seized power in Paris in 1968 “to save democracy from communism.” Four years later his junta rules most of France, and democracy is still waiting.</span></span>'s junta in Paris, socialist guerrillas in the south, and the Communists waiting for Moscow's signal.<br><br>A reporter in Chicago asks the question the way they always ask it now: \"As President McGovern, what would you do?\""
  },
  {
   "pk": 1104,
   "rm": -1,
   "description": "(October 1972)<br><br>South Africa. The army has overthrown Prime Minister <span class=\"gg-tip\">Vorster<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://afrikanergeskiedenis.co.za/wp-content/uploads/2025/04/John-Vorster-2.jpg\" data-alt=\"https://th.bing.com/th/id/R.58fa80b47464cdb8369d7619ede7e069?rik=6WUms6wrnLv1Dw&pid=ImgRaw&r=0\" onerror=\"if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=&quot;&quot;}else{this.remove()}\"><b class=\"gg-tipname\">John Vorster</b>South Africa's Prime Minister until the army overthrew him in 1972, for daring to talk about loosening apartheid. Nobody expected him to be the moderate.</span></span> for being too soft on apartheid, which is a sentence I never expected to read. <span class=\"gg-tip\">Soweto<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/Casspir_Sespir.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Soweto</b>The vast Black township outside Johannesburg. Under the new military government, it has been under curfew for a month.</span></span> is under curfew, and the generals are offering Goldwater the <span class=\"gg-tip\">Simonstown<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Simonstown</b>The great naval base near Cape Town, guarding the sea route around Africa. The Pretoria junta is offering it to Washington, for a price.</span></span> naval base in exchange for recognition.<br><br>Shirley Chisholm is on the phone. So is the Navy League."
  },
  {
   "pk": 1065,
   "rm": -1,
   "description": "(October 1972)<br><br>Breaking news over the campaign plane's radio. A U.S. patrol was ambushed near the <span class=\"gg-tip\">17th Parallel<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://en.wikipedia.org/wiki/Special:FilePath/US-Army-troops-taking-break-while-on-patrol-in-Vietnam-War.jpg?width=200\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The 17th Parallel</b>The line dividing North and South Vietnam since 1954. For eight years, President Goldwater refused to cross it on the ground. For now.</span></span>, and an hour ago President Goldwater ordered a full-scale invasion of North Vietnam.<br><br>Everyone on the plane is looking at me. I have to say something before we land in Cleveland."
  },
  {
   "pk": 1066,
   "rm": -1,
   "description": "(November 1972)<br><br>Days left. The polls are tightening, and the people still deciding say they want authenticity, urgency, hope. I've given four thousand speeches this year.<br><br>One more. It has to be the one they remember."
  },
  {
   "pk": 1067,
   "rm": -1,
   "description": "(November 1972)<br><br>The last weekend. The plane can make one more big swing, and every staffer has a different map.<br><br>Where do we spend the last of it?"
  }
 ]
};

const GG68_TICKET = {
 "200": {
  "last": "Reagan",
  "img": "https://vignette.wikia.nocookie.net/althistory/images/9/9f/Governor_Ronald_Reagan_Press_Photo.png/revision/latest?cb=20160312021921",
  "state": 1004
 },
 "201": {
  "last": "McGovern",
  "img": "https://en.wikipedia.org/wiki/Special:FilePath/George_McGovern,_c_1972_(3x4).jpg?width=400",
  "state": 1040
 },
 "204": {
  "last": "Tower",
  "img": "data:image/jpeg;base64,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",
  "state": 1042
 },
 "205": {
  "last": "Bush",
  "img": "https://i.insider.com/5c02d5c7d78fe0300c0faf03?width=700",
  "state": 1042
 },
 "208": {
  "last": "Buckley",
  "img": "https://www.congress.gov/img/member/b001026.jpg",
  "state": 1031
 },
 "211": {
  "last": "Chisholm",
  "img": "https://en.wikipedia.org/wiki/Special:FilePath/Shirley_Chisholm.jpg?width=400",
  "state": 1031
 },
 "209": {
  "last": "Shriver",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Sargent_Shriver_1961_%28cropped_3x4%29.jpg/330px-Sargent_Shriver_1961_%28cropped_3x4%29.jpg",
  "state": 1019
 },
 "210": {
  "last": "Mondale",
  "img": "https://en.wikipedia.org/wiki/Special:FilePath/Mondale_as_Senator.jpg?width=400",
  "state": 1022
 }
};

const side = String(e.candidate_id);
const rm = Number(e.running_mate_id);

e.questions_json = GG68_QUESTIONS[side]
  .filter(q => q.rm === -1 || q.rm === rm)
  .map(q => ({ model: "campaign_trail.question", pk: q.pk,
               fields: { priority: 1, description: q.description, likelihood: 1 } }));

e.global_parameter_json[0].fields.question_count = e.questions_json.length;

const me = GG68_TICKET[side], mate = GG68_TICKET[String(rm)] || {};
e.candidate_image_url = me.img;
e.candidate_last_name = me.last;
e.running_mate_image_url = mate.img || "";
e.running_mate_last_name = mate.last || "";
// OSEG n'a pas de bonus d'État d'origine du colistier
e.running_mate_state_id = -1;

// Résultats « historiques » de 1972 dans cet univers (fichier d'origine)
try {
  HistHexcolour = ["#890b0b", "#0000FF", "#888888"];
  HistName = [" Ronald Reagan", " George McGovern", " Others"];
  HistEV = [389, 149, 0];
  HistPV = ["42,984,828", "34,853,514", "5,946,559"];
  HistPVP = ["51.3%", "41.6%", "7.1%"];
} catch (err) { console.warn("[1972] historical results", err); }


// Radio du camp choisi
if (window.GG68 && window.GG68.setStation) window.GG68.setStation("common");

// ---------------------------------------------------------------------
//  Calcul des sondages identique au moteur d'origine (OSEG)
// ---------------------------------------------------------------------
const GG68_OSEG = {
 "cands": {
  "200": {
   "scores": {
    "100": -0.83,
    "101": -0.94,
    "102": -0.78,
    "103": -0.88,
    "104": -0.79
   },
   "start": 1,
   "rm0": 204
  },
  "201": {
   "scores": {
    "100": 0.72,
    "101": 0.63,
    "102": 0.64,
    "103": 0.56,
    "104": 0.56
   },
   "start": 1,
   "rm0": 211
  },
  "204": {
   "scores": {},
   "start": 1,
   "rm0": null
  },
  "205": {
   "scores": {},
   "start": 1,
   "rm0": null
  },
  "208": {
   "scores": {},
   "start": -1,
   "rm0": null
  },
  "209": {
   "scores": {},
   "start": 1,
   "rm0": null
  },
  "210": {
   "scores": {},
   "start": 1,
   "rm0": null
  },
  "211": {
   "scores": {},
   "start": 1,
   "rm0": null
  }
 },
 "states": {
  "1000": {
   "issues": {
    "100": [
     -0.83,
     1
    ],
    "101": [
     -0.81,
     0.99
    ],
    "102": [
     -0.86,
     1
    ],
    "103": [
     -1,
     1
    ],
    "104": [
     0.27,
     1.03
    ]
   },
   "mods": {
    "200": 1.19,
    "201": 2.5
   }
  },
  "1001": {
   "issues": {
    "100": [
     -0.12,
     1
    ],
    "101": [
     -0.5,
     0.5
    ],
    "102": [
     -0.47,
     1
    ],
    "103": [
     -0.59,
     1
    ],
    "104": [
     -0.6,
     1.5
    ]
   },
   "mods": {
    "200": 0.96,
    "201": 1.08
   }
  },
  "1002": {
   "issues": {
    "100": [
     -0.8,
     1
    ],
    "101": [
     -0.63,
     0.5
    ],
    "102": [
     -0.61,
     1
    ],
    "103": [
     -0.65,
     1
    ],
    "104": [
     -0.8,
     1.5
    ]
   },
   "mods": {
    "200": 0.37,
    "201": 0.75
   }
  },
  "1003": {
   "issues": {
    "100": [
     -0.75,
     1
    ],
    "101": [
     -0.36,
     0.5
    ],
    "102": [
     -0.81,
     1
    ],
    "103": [
     -0.82,
     1
    ],
    "104": [
     0.27,
     1.5
    ]
   },
   "mods": {
    "200": 0.96,
    "201": 1.4
   }
  },
  "1004": {
   "issues": {
    "100": [
     0.24,
     1
    ],
    "101": [
     -0.6,
     0.5
    ],
    "102": [
     0.23,
     1
    ],
    "103": [
     -0.16,
     1
    ],
    "104": [
     -0.81,
     1.5
    ]
   },
   "mods": {
    "200": 1.28,
    "201": 1.42
   }
  },
  "1005": {
   "issues": {
    "100": [
     -0.19,
     1
    ],
    "101": [
     -0.5,
     0.5
    ],
    "102": [
     -0.12,
     1
    ],
    "103": [
     -0.2,
     1
    ],
    "104": [
     -0.36,
     1.5
    ]
   },
   "mods": {
    "200": 1.23,
    "201": 0.8
   }
  },
  "1006": {
   "issues": {
    "100": [
     0.5,
     1
    ],
    "101": [
     0.45,
     0.5
    ],
    "102": [
     0.3,
     1
    ],
    "103": [
     0.33,
     1
    ],
    "104": [
     0.53,
     1.5
    ]
   },
   "mods": {
    "200": 2.19,
    "201": 0.884
   }
  },
  "1007": {
   "issues": {
    "100": [
     0.375,
     1
    ],
    "101": [
     0.57,
     0.5
    ],
    "102": [
     0.47,
     1
    ],
    "103": [
     0.5,
     1
    ],
    "104": [
     0.63,
     1.5
    ]
   },
   "mods": {
    "200": 3.14,
    "201": 0.915
   }
  },
  "1008": {
   "issues": {
    "100": [
     -0.83,
     1
    ],
    "101": [
     -0.8,
     0.5
    ],
    "102": [
     -0.63,
     1
    ],
    "103": [
     -0.75,
     1
    ],
    "104": [
     -0.74,
     1.5
    ]
   },
   "mods": {
    "200": 1.22,
    "201": 3.3
   }
  },
  "1009": {
   "issues": {
    "100": [
     -0.74,
     1
    ],
    "101": [
     -0.81,
     0.5
    ],
    "102": [
     -0.88,
     1
    ],
    "103": [
     -0.94,
     1
    ],
    "104": [
     0.42,
     1.5
    ]
   },
   "mods": {
    "200": 3.28,
    "201": 4.97
   }
  },
  "1010": {
   "issues": {
    "100": [
     0.45,
     1
    ],
    "101": [
     0.6,
     0.5
    ],
    "102": [
     0.6,
     1
    ],
    "103": [
     0.23,
     1
    ],
    "104": [
     -0.74,
     1.5
    ]
   },
   "mods": {
    "200": 1.1,
    "201": 1.285
   }
  },
  "1011": {
   "issues": {
    "100": [
     -0.8,
     1
    ],
    "101": [
     -0.72,
     0.5
    ],
    "102": [
     -0.85,
     1
    ],
    "103": [
     -0.92,
     1
    ],
    "104": [
     -0.42,
     1.5
    ]
   },
   "mods": {
    "200": 0.26,
    "201": 0.528
   }
  },
  "1012": {
   "issues": {
    "100": [
     0.43,
     1
    ],
    "101": [
     0.25,
     0.75
    ],
    "102": [
     0.38,
     1
    ],
    "103": [
     0.1,
     1
    ],
    "104": [
     0.1,
     1.5
    ]
   },
   "mods": {
    "200": 2.31,
    "201": 1.23
   }
  },
  "1013": {
   "issues": {
    "100": [
     -0.55,
     1
    ],
    "101": [
     -0.25,
     0.75
    ],
    "102": [
     -0.54,
     1
    ],
    "103": [
     -0.65,
     1
    ],
    "104": [
     -0.33,
     1.5
    ]
   },
   "mods": {
    "200": 0.96,
    "201": 0.84
   }
  },
  "1014": {
   "issues": {
    "100": [
     -0.23,
     1
    ],
    "101": [
     -0.12,
     0.5
    ],
    "102": [
     -0.59,
     1
    ],
    "103": [
     -0.48,
     1
    ],
    "104": [
     -0.3,
     1.5
    ]
   },
   "mods": {
    "200": 0.89,
    "201": 0.91
   }
  },
  "1015": {
   "issues": {
    "100": [
     -0.65,
     1
    ],
    "101": [
     -0.55,
     0.5
    ],
    "102": [
     -0.55,
     1
    ],
    "103": [
     -0.68,
     1
    ],
    "104": [
     -0.26,
     1.5
    ]
   },
   "mods": {
    "200": 0.52,
    "201": 0.57
   }
  },
  "1016": {
   "issues": {
    "100": [
     -0.34,
     1
    ],
    "101": [
     -0.02,
     0.5
    ],
    "102": [
     -0.74,
     1
    ],
    "103": [
     -0.59,
     1
    ],
    "104": [
     0.24,
     1.5
    ]
   },
   "mods": {
    "200": 1.17,
    "201": 1.17
   }
  },
  "1017": {
   "issues": {
    "100": [
     -0.92,
     1
    ],
    "101": [
     -0.78,
     0.5
    ],
    "102": [
     -0.89,
     1
    ],
    "103": [
     -0.82,
     1
    ],
    "104": [
     0.32,
     1.5
    ]
   },
   "mods": {
    "200": 1.19,
    "201": 1.92
   }
  },
  "1018": {
   "issues": {
    "100": [
     0.25,
     1
    ],
    "101": [
     0.2,
     0.75
    ],
    "102": [
     0.1,
     1
    ],
    "103": [
     0.2,
     1
    ],
    "104": [
     -0.4,
     1.5
    ]
   },
   "mods": {
    "200": 1.34,
    "201": 1.11
   }
  },
  "1019": {
   "issues": {
    "100": [
     0.7,
     1
    ],
    "101": [
     0.06,
     0.5
    ],
    "102": [
     0.16,
     1
    ],
    "103": [
     0.17,
     1
    ],
    "104": [
     0.68,
     1.5
    ]
   },
   "mods": {
    "200": 4.08,
    "201": 1.589
   }
  },
  "1020": {
   "issues": {
    "100": [
     0.7,
     1
    ],
    "101": [
     0.33,
     0.5
    ],
    "102": [
     0.55,
     1
    ],
    "103": [
     0.65,
     1
    ],
    "104": [
     0.6,
     1.5
    ]
   },
   "mods": {
    "200": 3.78,
    "201": 1.103
   }
  },
  "1021": {
   "issues": {
    "100": [
     0.7,
     1
    ],
    "101": [
     0.4,
     2
    ],
    "102": [
     0.59,
     1
    ],
    "103": [
     0.39,
     1
    ],
    "104": [
     -0.06,
     1.5
    ]
   },
   "mods": {
    "200": 5,
    "201": 0.06
   }
  },
  "1022": {
   "issues": {
    "100": [
     0.44,
     1
    ],
    "101": [
     0.63,
     0.75
    ],
    "102": [
     0.66,
     1
    ],
    "103": [
     0.55,
     1
    ],
    "104": [
     0.05,
     1.5
    ]
   },
   "mods": {
    "200": 3.53,
    "201": 1.34
   }
  },
  "1023": {
   "issues": {
    "100": [
     -0.88,
     1
    ],
    "101": [
     -0.96,
     0.5
    ],
    "102": [
     -0.78,
     1
    ],
    "103": [
     -0.88,
     1
    ],
    "104": [
     0.17,
     1.5
    ]
   },
   "mods": {
    "200": 1.19,
    "201": 2.08
   }
  },
  "1024": {
   "issues": {
    "100": [
     -0.65,
     1
    ],
    "101": [
     -0.3,
     0.5
    ],
    "102": [
     -0.54,
     1
    ],
    "103": [
     -0.29,
     1
    ],
    "104": [
     -0.21,
     1.5
    ]
   },
   "mods": {
    "200": 1.02,
    "201": 0.99
   }
  },
  "1025": {
   "issues": {
    "100": [
     -0.6,
     1
    ],
    "101": [
     -0.5,
     0.5
    ],
    "102": [
     0.1,
     1
    ],
    "103": [
     -0.21,
     1
    ],
    "104": [
     -0.2,
     1.5
    ]
   },
   "mods": {
    "200": 1.4,
    "201": 1.08
   }
  },
  "1026": {
   "issues": {
    "100": [
     -0.7,
     1
    ],
    "101": [
     -0.72,
     0.5
    ],
    "102": [
     -0.78,
     1
    ],
    "103": [
     -0.58,
     1
    ],
    "104": [
     -0.25,
     1.5
    ]
   },
   "mods": {
    "200": 0.41,
    "201": 0.53
   }
  },
  "1027": {
   "issues": {
    "100": [
     -0.49,
     1
    ],
    "101": [
     -0.75,
     0.5
    ],
    "102": [
     -0.61,
     1
    ],
    "103": [
     -0.52,
     1
    ],
    "104": [
     -0.95,
     1.5
    ]
   },
   "mods": {
    "200": 0.55,
    "201": 1.21
   }
  },
  "1028": {
   "issues": {
    "100": [
     0.1,
     1
    ],
    "101": [
     0.27,
     1
    ],
    "102": [
     -0.04,
     1
    ],
    "103": [
     0.1,
     1
    ],
    "104": [
     -0.28,
     1.5
    ]
   },
   "mods": {
    "200": 1.49,
    "201": 0.977
   }
  },
  "1029": {
   "issues": {
    "100": [
     0.35,
     1
    ],
    "101": [
     0.29,
     0.5
    ],
    "102": [
     0.03,
     1
    ],
    "103": [
     0,
     1
    ],
    "104": [
     0.65,
     1.5
    ]
   },
   "mods": {
    "200": 2.36,
    "201": 1.004
   }
  },
  "1030": {
   "issues": {
    "100": [
     -0.04,
     1
    ],
    "101": [
     -0.16,
     0.5
    ],
    "102": [
     -0.37,
     1
    ],
    "103": [
     -0.2,
     1
    ],
    "104": [
     -0.78,
     1.5
    ]
   },
   "mods": {
    "200": 0.93,
    "201": 0.97
   }
  },
  "1031": {
   "issues": {
    "100": [
     0.5,
     1
    ],
    "101": [
     0.33,
     0.75
    ],
    "102": [
     0.35,
     1
    ],
    "103": [
     0.26,
     1
    ],
    "104": [
     0.575,
     1.5
    ]
   },
   "mods": {
    "200": 2.94,
    "201": 1.12
   }
  },
  "1032": {
   "issues": {
    "100": [
     -0.75,
     1
    ],
    "101": [
     -0.85,
     0.5
    ],
    "102": [
     -0.85,
     1
    ],
    "103": [
     -0.92,
     1
    ],
    "104": [
     0.39,
     1.5
    ]
   },
   "mods": {
    "200": 0.49,
    "201": 0.71
   }
  },
  "1033": {
   "issues": {
    "100": [
     -0.475,
     1
    ],
    "101": [
     -0.74,
     0.5
    ],
    "102": [
     -0.48,
     1
    ],
    "103": [
     -0.59,
     1
    ],
    "104": [
     -0.4,
     1.5
    ]
   },
   "mods": {
    "200": 0.8,
    "201": 0.81
   }
  },
  "1034": {
   "issues": {
    "100": [
     0.36,
     1
    ],
    "101": [
     0.25,
     3
    ],
    "102": [
     -0.25,
     1
    ],
    "103": [
     -0.19,
     1
    ],
    "104": [
     -0.13,
     1.5
    ]
   },
   "mods": {
    "200": 4.52,
    "201": 0.39
   }
  },
  "1035": {
   "issues": {
    "100": [
     -0.8,
     1
    ],
    "101": [
     -0.73,
     0.5
    ],
    "102": [
     -0.83,
     1
    ],
    "103": [
     -0.75,
     1
    ],
    "104": [
     -0.4,
     1.5
    ]
   },
   "mods": {
    "200": 0.3,
    "201": 0.485
   }
  },
  "1036": {
   "issues": {
    "100": [
     0.18,
     1
    ],
    "101": [
     -0.15,
     0.5
    ],
    "102": [
     -0.08,
     1
    ],
    "103": [
     0.19,
     1
    ],
    "104": [
     -0.26,
     1.5
    ]
   },
   "mods": {
    "200": 1.15,
    "201": 0.83
   }
  },
  "1037": {
   "issues": {
    "100": [
     0.2,
     1
    ],
    "101": [
     0.25,
     0.5
    ],
    "102": [
     0.03,
     1
    ],
    "103": [
     -0.03,
     1
    ],
    "104": [
     -0.03,
     1.5
    ]
   },
   "mods": {
    "200": 1.33,
    "201": 0.984
   }
  },
  "1038": {
   "issues": {
    "100": [
     0.55,
     1
    ],
    "101": [
     0.55,
     1
    ],
    "102": [
     0.66,
     1
    ],
    "103": [
     0.6,
     1
    ],
    "104": [
     0.55,
     1.5
    ]
   },
   "mods": {
    "200": 5,
    "201": 0.55
   }
  },
  "1039": {
   "issues": {
    "100": [
     -0.91,
     1
    ],
    "101": [
     -0.87,
     0.5
    ],
    "102": [
     -0.83,
     1
    ],
    "103": [
     -0.96,
     1
    ],
    "104": [
     0.35,
     1.5
    ]
   },
   "mods": {
    "200": 0.49,
    "201": 0.87
   }
  },
  "1040": {
   "issues": {
    "100": [
     -0.26,
     1
    ],
    "101": [
     -0.26,
     0.5
    ],
    "102": [
     -0.58,
     1
    ],
    "103": [
     -0.32,
     1
    ],
    "104": [
     -0.19,
     1.5
    ]
   },
   "mods": {
    "200": 0.73,
    "201": 0.74
   }
  },
  "1041": {
   "issues": {
    "100": [
     -0.81,
     1
    ],
    "101": [
     -0.88,
     0.5
    ],
    "102": [
     -0.74,
     1
    ],
    "103": [
     -0.83,
     1
    ],
    "104": [
     0.35,
     1.5
    ]
   },
   "mods": {
    "200": 0.49,
    "201": 0.71
   }
  },
  "1042": {
   "issues": {
    "100": [
     -0.65,
     1
    ],
    "101": [
     -0.87,
     0.5
    ],
    "102": [
     -0.82,
     1
    ],
    "103": [
     -0.76,
     1
    ],
    "104": [
     -0.54,
     1.5
    ]
   },
   "mods": {
    "200": 0.36,
    "201": 0.9
   }
  },
  "1043": {
   "issues": {
    "100": [
     -0.9,
     1
    ],
    "101": [
     -0.83,
     0.5
    ],
    "102": [
     -0.54,
     1
    ],
    "103": [
     -0.89,
     1
    ],
    "104": [
     -0.78,
     1.5
    ]
   },
   "mods": {
    "200": 0.23,
    "201": 0.656
   }
  },
  "1044": {
   "issues": {
    "100": [
     0.26,
     1
    ],
    "101": [
     -0.42,
     0.5
    ],
    "102": [
     0.17,
     1
    ],
    "103": [
     0.36,
     1
    ],
    "104": [
     -0.41,
     1.5
    ]
   },
   "mods": {
    "200": 1.88,
    "201": 1.487
   }
  },
  "1045": {
   "issues": {
    "100": [
     -0.49,
     1
    ],
    "101": [
     -0.5,
     0.5
    ],
    "102": [
     -0.49,
     1
    ],
    "103": [
     -0.66,
     1
    ],
    "104": [
     0.36,
     1.5
    ]
   },
   "mods": {
    "200": 1.33,
    "201": 1.079
   }
  },
  "1046": {
   "issues": {
    "100": [
     0.4,
     1
    ],
    "101": [
     0.23,
     0.5
    ],
    "102": [
     0.31,
     1
    ],
    "103": [
     0.09,
     1
    ],
    "104": [
     -0.28,
     1.5
    ]
   },
   "mods": {
    "200": 1.51,
    "201": 1.13
   }
  },
  "1047": {
   "issues": {
    "100": [
     0.69,
     1
    ],
    "101": [
     0.5,
     0.5
    ],
    "102": [
     0.5,
     1
    ],
    "103": [
     0.5,
     1
    ],
    "104": [
     0.5,
     1.5
    ]
   },
   "mods": {
    "200": 4.49,
    "201": 13.948
   }
  },
  "1048": {
   "issues": {
    "100": [
     0.29,
     1
    ],
    "101": [
     0.32,
     1
    ],
    "102": [
     0.36,
     1
    ],
    "103": [
     0.64,
     1
    ],
    "104": [
     -0.625,
     1.5
    ]
   },
   "mods": {
    "200": 0.81,
    "201": 0.597
   }
  },
  "1049": {
   "issues": {
    "100": [
     0.16,
     1
    ],
    "101": [
     0.31,
     1.5
    ],
    "102": [
     0.22,
     1
    ],
    "103": [
     0.2,
     1
    ],
    "104": [
     0.07,
     1.5
    ]
   },
   "mods": {
    "200": 2.31,
    "201": 0.97
   }
  },
  "1050": {
   "issues": {
    "100": [
     -0.85,
     1
    ],
    "101": [
     -0.83,
     0.5
    ],
    "102": [
     -0.79,
     1
    ],
    "103": [
     -0.82,
     1
    ],
    "104": [
     -0.27,
     1.5
    ]
   },
   "mods": {
    "200": 0.54,
    "201": 0.92
   }
  }
 },
 "fx": {
  "5352": [
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5353": [
   [
    "G",
    201,
    0,
    0.025
   ],
   [
    "S",
    200,
    1048,
    0.02805
   ],
   [
    "S",
    200,
    1016,
    0.02805
   ],
   [
    "S",
    200,
    1024,
    0.02805
   ]
  ],
  "5354": [
   [
    "G",
    201,
    0,
    -0.02
   ],
   [
    "S",
    201,
    1014,
    0.04
   ],
   [
    "S",
    201,
    1034,
    0.04
   ]
  ],
  "5355": [
   [
    "G",
    201,
    0,
    0.04
   ]
  ],
  "5356": [
   [
    "G",
    201,
    0,
    -0.05
   ],
   [
    "S",
    201,
    1037,
    -0.12792
   ],
   [
    "S",
    201,
    1034,
    -0.0468
   ],
   [
    "S",
    201,
    1049,
    -0.1261
   ],
   [
    "S",
    201,
    1021,
    -0.0072
   ],
   [
    "S",
    201,
    1029,
    -0.12
   ],
   [
    "S",
    201,
    1006,
    -0.10608
   ]
  ],
  "5357": [
   [
    "G",
    201,
    0,
    -0.015
   ],
   [
    "S",
    201,
    1018,
    0.04
   ],
   [
    "S",
    201,
    1028,
    0.04
   ],
   [
    "S",
    201,
    1044,
    0.04
   ]
  ],
  "5358": [
   [
    "G",
    201,
    0,
    -0.015
   ],
   [
    "S",
    201,
    1021,
    0.0024
   ],
   [
    "S",
    201,
    1037,
    0.04
   ],
   [
    "S",
    201,
    1034,
    0.04
   ]
  ],
  "5359": [
   [
    "G",
    201,
    0,
    0.04
   ]
  ],
  "5350": [
   [
    "G",
    201,
    0,
    0.02
   ]
  ],
  "5351": [
   [
    "S",
    201,
    1049,
    0.04
   ],
   [
    "S",
    201,
    1034,
    0.05
   ],
   [
    "S",
    201,
    1037,
    0.04
   ],
   [
    "S",
    201,
    1012,
    0.04
   ]
  ],
  "5348": [
   [
    "G",
    201,
    0,
    -0.05
   ],
   [
    "S",
    201,
    1021,
    -0.012
   ],
   [
    "S",
    201,
    1034,
    -0.0702
   ],
   [
    "S",
    201,
    1037,
    -0.17712
   ],
   [
    "S",
    201,
    1012,
    -0.18
   ],
   [
    "S",
    201,
    1049,
    -0.1455
   ],
   [
    "S",
    201,
    1029,
    -0.15
   ],
   [
    "S",
    201,
    1031,
    -0.15
   ],
   [
    "S",
    201,
    1020,
    -0.15
   ],
   [
    "S",
    201,
    1006,
    -0.1326
   ]
  ],
  "5349": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    201,
    1037,
    -0.11807999999999999
   ],
   [
    "S",
    201,
    1034,
    -0.0429
   ],
   [
    "S",
    201,
    1049,
    -0.11639999999999999
   ],
   [
    "S",
    201,
    1031,
    -0.13
   ],
   [
    "S",
    201,
    1020,
    -0.13
   ],
   [
    "S",
    201,
    1006,
    -0.10608
   ],
   [
    "S",
    201,
    1019,
    -0.12
   ]
  ],
  "5346": [
   [
    "G",
    201,
    0,
    0.025
   ]
  ],
  "5347": [
   [
    "G",
    201,
    0,
    0.02
   ],
   [
    "S",
    201,
    1022,
    0.07
   ],
   [
    "S",
    201,
    1049,
    0.04
   ]
  ],
  "5360": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "G",
    200,
    0,
    0.02338
   ],
   [
    "S",
    201,
    1037,
    -0.12792
   ],
   [
    "S",
    201,
    1034,
    -0.0468
   ],
   [
    "S",
    201,
    1049,
    -0.11639999999999999
   ],
   [
    "S",
    201,
    1004,
    -0.12
   ],
   [
    "S",
    201,
    1020,
    -0.12
   ],
   [
    "S",
    201,
    1031,
    -0.12
   ]
  ],
  "5361": [
   [
    "G",
    201,
    0,
    0.05
   ]
  ],
  "5362": [
   [
    "G",
    201,
    0,
    -0.025
   ],
   [
    "G",
    200,
    0,
    0.01403
   ]
  ],
  "5363": [
   [
    "G",
    201,
    0,
    0.035
   ]
  ],
  "5364": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    201,
    1031,
    -0.07
   ],
   [
    "S",
    201,
    1020,
    -0.08
   ],
   [
    "S",
    201,
    1012,
    -0.07
   ],
   [
    "S",
    201,
    1029,
    -0.07
   ],
   [
    "S",
    201,
    1006,
    -0.061880000000000004
   ]
  ],
  "5365": [
   [
    "G",
    201,
    0,
    -0.025
   ]
  ],
  "5366": [
   [
    "G",
    201,
    0,
    -0.05
   ],
   [
    "G",
    200,
    0,
    0.02805
   ],
   [
    "S",
    201,
    1004,
    -0.18
   ],
   [
    "S",
    201,
    1012,
    -0.18
   ],
   [
    "S",
    201,
    1031,
    -0.18
   ],
   [
    "S",
    201,
    1037,
    -0.15744
   ],
   [
    "S",
    201,
    1046,
    -0.15
   ],
   [
    "S",
    201,
    1036,
    -0.12449999999999999
   ],
   [
    "S",
    201,
    1020,
    -0.16
   ],
   [
    "S",
    201,
    1006,
    -0.1326
   ],
   [
    "S",
    201,
    1019,
    -0.15
   ]
  ],
  "5401": [
   [
    "G",
    200,
    0,
    0.02338
   ]
  ],
  "5402": [
   [
    "G",
    200,
    0,
    -0.02662
   ]
  ],
  "5403": [
   [
    "G",
    200,
    0,
    -0.01597
   ]
  ],
  "5367": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    201,
    1037,
    -0.13776000000000002
   ],
   [
    "S",
    201,
    1034,
    -0.0507
   ],
   [
    "S",
    201,
    1049,
    -0.1358
   ],
   [
    "S",
    201,
    1021,
    -0.0078
   ],
   [
    "S",
    201,
    1031,
    -0.12
   ],
   [
    "S",
    201,
    1020,
    -0.12
   ]
  ],
  "5368": [
   [
    "G",
    201,
    0,
    0.06
   ],
   [
    "S",
    201,
    1037,
    -0.03936
   ],
   [
    "S",
    201,
    1049,
    -0.0679
   ],
   [
    "S",
    201,
    1036,
    -0.0415
   ]
  ],
  "5369": [
   [
    "G",
    201,
    0,
    0.04
   ]
  ],
  "5370": [
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5371": [
   [
    "G",
    201,
    0,
    0.04
   ],
   [
    "G",
    200,
    0,
    -0.02662
   ]
  ],
  "5372": [
   [
    "G",
    201,
    0,
    0.025
   ]
  ],
  "5373": [
   [
    "G",
    201,
    0,
    0.03
   ]
  ],
  "5374": [
   [
    "G",
    201,
    0,
    -0.05
   ],
   [
    "G",
    200,
    0,
    0.02805
   ]
  ],
  "5375": [
   [
    "G",
    201,
    0,
    0.06
   ],
   [
    "S",
    201,
    1037,
    -0.11807999999999999
   ],
   [
    "S",
    201,
    1049,
    -0.08729999999999999
   ],
   [
    "S",
    201,
    1018,
    -0.02
   ]
  ],
  "5376": [
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5377": [
   [
    "G",
    201,
    0,
    0.04
   ],
   [
    "S",
    201,
    1036,
    0.05
   ],
   [
    "S",
    201,
    1046,
    0.04
   ]
  ],
  "5610": [
   [
    "G",
    201,
    0,
    0.03
   ],
   [
    "S",
    201,
    1031,
    0.04
   ],
   [
    "S",
    201,
    1004,
    0.04
   ],
   [
    "S",
    201,
    1020,
    0.04
   ],
   [
    "S",
    201,
    1049,
    0.04
   ],
   [
    "S",
    201,
    1034,
    -0.0429
   ],
   [
    "S",
    201,
    1037,
    -0.10824
   ]
  ],
  "5611": [
   [
    "G",
    201,
    0,
    0.02
   ],
   [
    "S",
    201,
    1012,
    0.04
   ],
   [
    "S",
    201,
    1029,
    0.04
   ],
   [
    "S",
    201,
    1037,
    0.04
   ]
  ],
  "5612": [
   [
    "G",
    201,
    0,
    -0.02
   ]
  ],
  "5378": [
   [
    "G",
    201,
    0,
    -0.04
   ]
  ],
  "5379": [
   [
    "G",
    201,
    0,
    0.025
   ],
   [
    "S",
    201,
    1034,
    0.05
   ],
   [
    "S",
    201,
    1021,
    0.003
   ],
   [
    "S",
    201,
    1037,
    0.04
   ]
  ],
  "5380": [
   [
    "G",
    201,
    0,
    -0.05
   ],
   [
    "G",
    200,
    0,
    0.0374
   ],
   [
    "S",
    201,
    1021,
    -0.015
   ],
   [
    "S",
    201,
    1034,
    -0.0858
   ],
   [
    "S",
    201,
    1037,
    -0.21648
   ],
   [
    "S",
    201,
    1012,
    -0.22
   ],
   [
    "S",
    201,
    1049,
    -0.2134
   ],
   [
    "S",
    201,
    1031,
    -0.2
   ],
   [
    "S",
    201,
    1029,
    -0.2
   ],
   [
    "S",
    201,
    1004,
    -0.18
   ],
   [
    "S",
    201,
    1020,
    -0.2
   ],
   [
    "S",
    201,
    1006,
    -0.1768
   ],
   [
    "S",
    201,
    1019,
    -0.18
   ]
  ],
  "5381": [
   [
    "G",
    201,
    0,
    0.055
   ],
   [
    "S",
    201,
    1049,
    -0.0097
   ]
  ],
  "5382": [
   [
    "S",
    201,
    1014,
    0.06
   ],
   [
    "S",
    201,
    1042,
    0.04
   ],
   [
    "S",
    201,
    1035,
    0.04
   ],
   [
    "S",
    201,
    1026,
    0.04
   ]
  ],
  "5383": [
   [
    "G",
    201,
    0,
    -0.05
   ]
  ],
  "5384": [
   [
    "S",
    201,
    1014,
    0.03
   ],
   [
    "S",
    201,
    1026,
    0.03
   ]
  ],
  "5385": [
   [
    "G",
    201,
    0,
    0.015
   ]
  ],
  "5387": [
   [
    "G",
    201,
    0,
    0.03
   ]
  ],
  "5388": [
   [
    "G",
    201,
    0,
    -0.025
   ],
   [
    "S",
    201,
    1031,
    -0.13
   ],
   [
    "S",
    201,
    1012,
    -0.12
   ],
   [
    "S",
    201,
    1020,
    -0.12
   ],
   [
    "S",
    201,
    1006,
    -0.10608
   ],
   [
    "S",
    201,
    1019,
    -0.12
   ],
   [
    "S",
    201,
    1029,
    -0.11
   ]
  ],
  "5389": [
   [
    "S",
    201,
    1049,
    0.04
   ],
   [
    "S",
    201,
    1020,
    0.03
   ],
   [
    "S",
    201,
    1004,
    0.03
   ]
  ],
  "5390": [
   [
    "G",
    201,
    0,
    0.035
   ],
   [
    "S",
    201,
    1037,
    0.04
   ],
   [
    "S",
    201,
    1034,
    0.04
   ]
  ],
  "5391": [
   [
    "S",
    201,
    1014,
    0.05
   ],
   [
    "S",
    201,
    1026,
    0.04
   ],
   [
    "S",
    201,
    1049,
    0.04
   ]
  ],
  "5392": [
   [
    "G",
    201,
    0,
    0.03
   ],
   [
    "S",
    201,
    1037,
    0.04
   ],
   [
    "S",
    201,
    1021,
    0.0024
   ]
  ],
  "5393": [
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5394": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    201,
    1037,
    -0.14759999999999998
   ],
   [
    "S",
    201,
    1034,
    -0.05460000000000001
   ],
   [
    "S",
    201,
    1049,
    -0.1455
   ],
   [
    "S",
    201,
    1021,
    -0.0078
   ],
   [
    "S",
    201,
    1029,
    -0.14
   ],
   [
    "S",
    201,
    1012,
    -0.14
   ],
   [
    "S",
    201,
    1031,
    -0.13
   ],
   [
    "S",
    201,
    1020,
    -0.13
   ]
  ],
  "5395": [
   [
    "G",
    201,
    0,
    0.055
   ]
  ],
  "5396": [
   [
    "G",
    201,
    0,
    0.04
   ],
   [
    "S",
    201,
    1037,
    -0.0492
   ],
   [
    "S",
    201,
    1028,
    -0.11724
   ]
  ],
  "5397": [
   [
    "G",
    201,
    0,
    -0.02
   ]
  ],
  "5398": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    201,
    1004,
    -0.12
   ],
   [
    "S",
    201,
    1036,
    -0.09129999999999999
   ],
   [
    "S",
    201,
    1046,
    -0.11
   ],
   [
    "S",
    201,
    1020,
    -0.12
   ],
   [
    "S",
    201,
    1006,
    -0.09724000000000001
   ],
   [
    "S",
    201,
    1031,
    -0.11
   ]
  ],
  "5399": [
   [
    "G",
    201,
    0,
    0.05
   ],
   [
    "S",
    201,
    1004,
    -0.01
   ],
   [
    "S",
    201,
    1036,
    -0.0166
   ],
   [
    "S",
    201,
    1044,
    -0.03
   ]
  ],
  "5400": [
   [
    "G",
    201,
    0,
    0.025
   ]
  ],
  "5408": [
   [
    "G",
    201,
    0,
    -0.025
   ],
   [
    "S",
    201,
    1037,
    -0.11807999999999999
   ],
   [
    "S",
    201,
    1034,
    -0.0429
   ],
   [
    "S",
    201,
    1049,
    -0.11639999999999999
   ],
   [
    "S",
    201,
    1029,
    -0.12
   ],
   [
    "S",
    201,
    1006,
    -0.09724000000000001
   ],
   [
    "S",
    201,
    1031,
    -0.11
   ]
  ],
  "5409": [
   [
    "G",
    201,
    0,
    0.04
   ]
  ],
  "5410": [
   [
    "G",
    201,
    0,
    -0.02
   ]
  ],
  "5411": [
   [
    "G",
    201,
    0,
    0.045
   ],
   [
    "S",
    201,
    1036,
    -0.0415
   ],
   [
    "S",
    201,
    1049,
    -0.0388
   ]
  ],
  "5412": [
   [
    "G",
    201,
    0,
    -0.05
   ],
   [
    "S",
    201,
    1037,
    -0.17712
   ],
   [
    "S",
    201,
    1034,
    -0.062400000000000004
   ],
   [
    "S",
    201,
    1049,
    -0.17459999999999998
   ],
   [
    "S",
    201,
    1021,
    -0.0096
   ],
   [
    "S",
    201,
    1029,
    -0.15
   ],
   [
    "S",
    201,
    1031,
    -0.15
   ],
   [
    "S",
    201,
    1020,
    -0.15
   ],
   [
    "S",
    201,
    1006,
    -0.12376000000000001
   ]
  ],
  "5404": [
   [
    "G",
    201,
    0,
    0.05
   ]
  ],
  "5405": [
   [
    "G",
    201,
    0,
    -0.025
   ]
  ],
  "5406": [
   [
    "G",
    201,
    0,
    0.015
   ]
  ],
  "5407": [
   [
    "G",
    201,
    0,
    -0.05
   ]
  ],
  "5413": [
   [
    "G",
    201,
    0,
    -0.02
   ]
  ],
  "5414": [
   [
    "G",
    201,
    0,
    0.03
   ]
  ],
  "5415": [
   [
    "G",
    201,
    0,
    -0.015
   ]
  ],
  "5613": [
   [
    "G",
    201,
    0,
    0.025
   ],
   [
    "S",
    201,
    1031,
    0.04
   ],
   [
    "S",
    201,
    1012,
    0.04
   ],
   [
    "S",
    201,
    1021,
    0.0024
   ],
   [
    "S",
    201,
    1019,
    0.04
   ],
   [
    "S",
    201,
    1039,
    -0.10439999999999999
   ],
   [
    "S",
    201,
    1023,
    -0.12
   ]
  ],
  "5614": [
   [
    "G",
    201,
    0,
    0.02
   ]
  ],
  "5615": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    201,
    1031,
    -0.11
   ],
   [
    "S",
    201,
    1012,
    -0.11
   ]
  ],
  "5416": [
   [
    "G",
    201,
    0,
    0.06
   ],
   [
    "G",
    200,
    0,
    -0.05325
   ],
   [
    "S",
    201,
    1004,
    -0.01
   ],
   [
    "S",
    201,
    1037,
    -0.01968
   ],
   [
    "S",
    201,
    1018,
    -0.01
   ]
  ],
  "5421": [
   [
    "G",
    201,
    0,
    0.04
   ]
  ],
  "5422": [
   [
    "G",
    201,
    0,
    0.05
   ]
  ],
  "5423": [
   [
    "G",
    201,
    0,
    0.03
   ]
  ],
  "5424": [
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    201,
    1031,
    -0.16
   ],
   [
    "S",
    201,
    1020,
    -0.16
   ],
   [
    "S",
    201,
    1006,
    -0.1326
   ],
   [
    "S",
    201,
    1019,
    -0.15
   ],
   [
    "S",
    201,
    1029,
    -0.15
   ],
   [
    "S",
    201,
    1004,
    -0.14
   ],
   [
    "S",
    201,
    1012,
    -0.15
   ],
   [
    "S",
    201,
    1046,
    -0.13
   ]
  ],
  "5417": [
   [
    "S",
    201,
    1042,
    0.05
   ],
   [
    "S",
    201,
    1030,
    0.05
   ],
   [
    "S",
    201,
    1008,
    0.04
   ]
  ],
  "5418": [
   [
    "S",
    201,
    1037,
    0.05
   ],
   [
    "S",
    201,
    1019,
    0.04
   ],
   [
    "S",
    201,
    1021,
    0.003
   ]
  ],
  "5419": [
   [
    "G",
    201,
    0,
    0.02
   ],
   [
    "S",
    201,
    1004,
    -0.025
   ],
   [
    "S",
    201,
    1036,
    -0.1328
   ],
   [
    "S",
    201,
    1046,
    0.05
   ],
   [
    "S",
    201,
    1018,
    -0.02
   ],
   [
    "S",
    201,
    1044,
    -0.11
   ]
  ],
  "5420": [
   [
    "S",
    201,
    1034,
    0.06
   ],
   [
    "S",
    201,
    1014,
    0.05
   ],
   [
    "S",
    201,
    1037,
    0.05
   ]
  ],
  "5264": [
   [
    "G",
    200,
    0,
    0.0187
   ]
  ],
  "5265": [
   [
    "G",
    200,
    0,
    0.02805
   ],
   [
    "G",
    201,
    0,
    -0.02
   ]
  ],
  "5267": [
   [
    "G",
    200,
    0,
    0.01403
   ]
  ],
  "5266": [
   [
    "G",
    200,
    0,
    0.02338
   ]
  ],
  "5268": [
   [
    "G",
    200,
    0,
    0.01122
   ]
  ],
  "5269": [
   [
    "G",
    200,
    0,
    0.0187
   ]
  ],
  "5437": [
   [
    "G",
    200,
    0,
    0.0374
   ]
  ],
  "5438": [
   [
    "G",
    200,
    0,
    0.03
   ]
  ],
  "5439": [
   [
    "G",
    200,
    0,
    0.034
   ]
  ],
  "5440": [
   [
    "G",
    200,
    0,
    0.04675
   ]
  ],
  "5270": [
   [
    "G",
    200,
    0,
    -0.0426
   ],
   [
    "G",
    201,
    0,
    0.025
   ]
  ],
  "5271": [
   [
    "G",
    200,
    0,
    0.04675
   ],
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5272": [
   [
    "G",
    200,
    0,
    0.0374
   ],
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5273": [
   [
    "S",
    200,
    1034,
    0.0561
   ],
   [
    "S",
    200,
    1021,
    0.0561
   ],
   [
    "S",
    200,
    1012,
    0.04675
   ],
   [
    "S",
    200,
    1049,
    0.0561
   ],
   [
    "S",
    200,
    1037,
    0.0561
   ],
   [
    "S",
    200,
    1013,
    0.04675
   ],
   [
    "S",
    200,
    1048,
    0.0374
   ]
  ],
  "5274": [
   [
    "S",
    200,
    1000,
    0.0561
   ],
   [
    "S",
    200,
    1003,
    0.0561
   ],
   [
    "S",
    200,
    1017,
    0.0561
   ],
   [
    "S",
    200,
    1023,
    0.0561
   ],
   [
    "S",
    200,
    1009,
    0.04675
   ],
   [
    "S",
    200,
    1039,
    0.04675
   ],
   [
    "S",
    200,
    1032,
    0.0561
   ]
  ],
  "5275": [
   [
    "S",
    200,
    1042,
    0.06545
   ],
   [
    "S",
    200,
    1002,
    0.0561
   ],
   [
    "S",
    200,
    1030,
    0.04675
   ]
  ],
  "5276": [
   [
    "S",
    200,
    1046,
    0.2992
   ],
   [
    "S",
    200,
    1036,
    0.06545
   ],
   [
    "S",
    200,
    1004,
    0.06545
   ],
   [
    "S",
    200,
    1044,
    0.02805
   ]
  ],
  "5286": [
   [
    "G",
    200,
    0,
    0.0561
   ],
   [
    "G",
    201,
    0,
    -0.04
   ]
  ],
  "5287": [
   [
    "G",
    200,
    0,
    0.02805
   ]
  ],
  "5343": [
   [
    "G",
    201,
    0,
    0.015
   ]
  ],
  "5344": [
   [
    "G",
    201,
    0,
    -0.07
   ]
  ],
  "5345": [
   [
    "G",
    201,
    0,
    0.025
   ]
  ],
  "5277": [
   [
    "G",
    200,
    0,
    -0.0639
   ]
  ],
  "5278": [
   [
    "G",
    200,
    0,
    0.02805
   ]
  ],
  "5279": [
   [
    "G",
    200,
    0,
    0.0561
   ]
  ],
  "5284": [
   [
    "G",
    200,
    0,
    0.02805
   ]
  ],
  "5285": [
   [
    "S",
    200,
    1042,
    0.06545
   ],
   [
    "S",
    200,
    1006,
    0.04675
   ]
  ],
  "5282": [
   [
    "G",
    200,
    0,
    -0.0213
   ],
   [
    "G",
    201,
    0,
    0.015
   ],
   [
    "S",
    200,
    1042,
    0.0561
   ],
   [
    "S",
    200,
    1027,
    0.0374
   ],
   [
    "S",
    200,
    1030,
    0.0374
   ],
   [
    "S",
    200,
    1025,
    0.0374
   ],
   [
    "S",
    200,
    1024,
    0.0374
   ]
  ],
  "5283": [
   [
    "S",
    200,
    1042,
    0.0561
   ],
   [
    "G",
    200,
    0,
    -0.01597
   ]
  ],
  "5280": [
   [
    "G",
    200,
    0,
    0.02805
   ],
   [
    "S",
    200,
    1031,
    0.0561
   ],
   [
    "S",
    200,
    1012,
    0.04675
   ],
   [
    "S",
    200,
    1021,
    0.0374
   ]
  ],
  "5281": [
   [
    "S",
    200,
    1031,
    0.0374
   ]
  ],
  "5288": [
   [
    "G",
    200,
    0,
    -0.07455
   ],
   [
    "G",
    201,
    0,
    0.05
   ]
  ],
  "5289": [
   [
    "G",
    200,
    0,
    0.0561
   ]
  ],
  "5425": [
   [
    "G",
    200,
    0,
    0.06545
   ]
  ],
  "5292": [
   [
    "G",
    200,
    0,
    0.0374
   ]
  ],
  "5293": [
   [
    "G",
    200,
    0,
    -0.0639
   ]
  ],
  "5294": [
   [
    "G",
    200,
    0,
    -0.03195
   ]
  ],
  "5295": [
   [
    "G",
    200,
    0,
    0.03273
   ]
  ],
  "5296": [
   [
    "G",
    200,
    0,
    0.0374
   ],
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5297": [
   [
    "G",
    200,
    0,
    -0.03195
   ]
  ],
  "5604": [
   [
    "G",
    200,
    0,
    -0.02
   ],
   [
    "S",
    200,
    1039,
    0.037
   ],
   [
    "S",
    200,
    1023,
    0.037
   ],
   [
    "S",
    200,
    1000,
    0.037
   ]
  ],
  "5605": [
   [
    "G",
    200,
    0,
    0.014
   ],
   [
    "S",
    200,
    1031,
    0.037
   ],
   [
    "S",
    200,
    1012,
    0.037
   ],
   [
    "S",
    200,
    1021,
    0.037
   ],
   [
    "S",
    200,
    1037,
    0.028
   ]
  ],
  "5606": [
   [
    "G",
    200,
    0,
    0.023
   ]
  ],
  "5298": [
   [
    "G",
    200,
    0,
    0.02805
   ]
  ],
  "5299": [
   [
    "G",
    200,
    0,
    0.0374
   ],
   [
    "G",
    201,
    0,
    -0.03
   ]
  ],
  "5426": [
   [
    "G",
    200,
    0,
    -0.02662
   ],
   [
    "S",
    200,
    1000,
    0.06545
   ],
   [
    "S",
    200,
    1003,
    0.06545
   ],
   [
    "S",
    200,
    1008,
    0.06545
   ],
   [
    "S",
    200,
    1009,
    0.0561
   ],
   [
    "S",
    200,
    1017,
    0.06545
   ],
   [
    "S",
    200,
    1023,
    0.06545
   ],
   [
    "S",
    200,
    1032,
    0.06545
   ],
   [
    "S",
    200,
    1042,
    0.06545
   ],
   [
    "S",
    200,
    1039,
    0.06545
   ],
   [
    "S",
    200,
    1041,
    0.06545
   ],
   [
    "S",
    200,
    1035,
    0.06545
   ],
   [
    "S",
    200,
    1016,
    0.06545
   ],
   [
    "S",
    200,
    1045,
    0.06545
   ]
  ],
  "5601": [
   [
    "G",
    200,
    0,
    0.028
   ],
   [
    "S",
    200,
    1000,
    0.047
   ],
   [
    "S",
    200,
    1023,
    0.047
   ],
   [
    "S",
    200,
    1039,
    0.047
   ],
   [
    "S",
    200,
    1009,
    0.037
   ],
   [
    "S",
    200,
    1042,
    0.037
   ]
  ],
  "5602": [
   [
    "G",
    200,
    0,
    0.019
   ],
   [
    "S",
    200,
    1006,
    0.037
   ],
   [
    "S",
    200,
    1029,
    0.037
   ],
   [
    "S",
    200,
    1012,
    0.037
   ],
   [
    "S",
    200,
    1004,
    0.028
   ]
  ],
  "5603": [
   [
    "G",
    200,
    0,
    -0.027
   ],
   [
    "S",
    200,
    1031,
    0.047
   ],
   [
    "S",
    200,
    1020,
    0.037
   ],
   [
    "S",
    200,
    1036,
    0.047
   ],
   [
    "S",
    200,
    1046,
    0.047
   ]
  ],
  "5302": [
   [
    "G",
    200,
    0,
    0.0374
   ],
   [
    "G",
    201,
    0,
    -0.03
   ],
   [
    "S",
    200,
    1048,
    0.0374
   ],
   [
    "S",
    200,
    1029,
    0.04675
   ],
   [
    "S",
    200,
    1044,
    0.02338
   ]
  ],
  "5303": [
   [
    "G",
    200,
    0,
    0.01403
   ]
  ],
  "5427": [
   [
    "G",
    200,
    0,
    -0.0639
   ]
  ],
  "5428": [
   [
    "G",
    200,
    0,
    -0.03195
   ]
  ],
  "5429": [
   [
    "G",
    200,
    0,
    0.06545
   ],
   [
    "G",
    201,
    0,
    -0.04
   ],
   [
    "S",
    200,
    1048,
    0.08415
   ],
   [
    "S",
    200,
    1029,
    0.0935
   ],
   [
    "S",
    200,
    1034,
    0.0561
   ]
  ],
  "5307": [
   [
    "G",
    200,
    0,
    0.0187
   ],
   [
    "G",
    201,
    0,
    -0.02
   ]
  ],
  "5309": [
   [
    "G",
    200,
    0,
    0.0187
   ]
  ],
  "5430": [
   [
    "G",
    200,
    0,
    -0.02662
   ]
  ],
  "5431": [
   [
    "G",
    200,
    0,
    0.01403
   ]
  ],
  "5432": [
   [
    "G",
    200,
    0,
    0.02338
   ]
  ],
  "5433": [
   [
    "G",
    200,
    0,
    0.01403
   ]
  ],
  "5434": [
   [
    "S",
    200,
    1004,
    0.0374
   ],
   [
    "S",
    200,
    1036,
    0.02805
   ],
   [
    "S",
    200,
    1046,
    0.02805
   ],
   [
    "G",
    201,
    0,
    -0.015
   ]
  ],
  "5435": [
   [
    "G",
    200,
    0,
    0.02338
   ],
   [
    "S",
    200,
    1012,
    0.0374
   ],
   [
    "S",
    200,
    1037,
    0.02805
   ],
   [
    "S",
    200,
    1034,
    0.0374
   ],
   [
    "S",
    200,
    1049,
    0.0374
   ],
   [
    "S",
    200,
    1031,
    0.0374
   ]
  ],
  "5436": [
   [
    "G",
    200,
    0,
    0.01403
   ],
   [
    "S",
    200,
    1014,
    0.04675
   ],
   [
    "S",
    200,
    1033,
    0.04675
   ],
   [
    "S",
    200,
    1024,
    0.04675
   ],
   [
    "S",
    200,
    1049,
    0.04675
   ]
  ],
  "5313": [
   [
    "G",
    200,
    0,
    -0.02662
   ]
  ],
  "5314": [
   [
    "G",
    200,
    0,
    0.0374
   ],
   [
    "G",
    201,
    0,
    -0.025
   ]
  ],
  "5315": [
   [
    "G",
    200,
    0,
    0.01403
   ]
  ],
  "5316": [
   [
    "G",
    200,
    0,
    -0.05325
   ]
  ],
  "5320": [
   [
    "G",
    200,
    0,
    -0.0639
   ],
   [
    "G",
    201,
    0,
    0.03
   ]
  ],
  "5322": [
   [
    "G",
    201,
    0,
    0.04
   ]
  ],
  "5323": [
   [
    "G",
    200,
    0,
    0.0561
   ]
  ],
  "5324": [
   [
    "G",
    200,
    0,
    -0.0426
   ],
   [
    "G",
    201,
    0,
    0.025
   ]
  ],
  "5325": [
   [
    "G",
    200,
    0,
    0.02805
   ]
  ],
  "5337": [
   [
    "G",
    200,
    0,
    0.0374
   ]
  ],
  "5338": [
   [
    "G",
    200,
    0,
    0.03273
   ]
  ],
  "5339": [
   [
    "G",
    200,
    0,
    -0.07455
   ],
   [
    "G",
    201,
    0,
    0.05
   ]
  ],
  "5340": [
   [
    "G",
    200,
    0,
    0.0561
   ],
   [
    "S",
    200,
    1034,
    0.0561
   ],
   [
    "S",
    200,
    1044,
    0.02338
   ]
  ],
  "5341": [
   [
    "G",
    200,
    0,
    0.0374
   ],
   [
    "S",
    200,
    1034,
    0.06545
   ],
   [
    "S",
    200,
    1021,
    0.0561
   ],
   [
    "S",
    200,
    1037,
    0.0561
   ],
   [
    "S",
    200,
    1048,
    0.0374
   ]
  ],
  "5342": [
   [
    "G",
    200,
    0,
    0.02805
   ],
   [
    "S",
    200,
    1029,
    0.0561
   ]
  ],
  "5334": [
   [
    "G",
    200,
    0,
    0.0187
   ]
  ],
  "5335": [
   [
    "G",
    200,
    0,
    0.0374
   ]
  ],
  "5336": [
   [
    "G",
    200,
    0,
    0.02805
   ]
  ],
  "5330": [
   [
    "G",
    200,
    0,
    0.0561
   ],
   [
    "S",
    200,
    1034,
    0.0374
   ],
   [
    "S",
    200,
    1046,
    0.0374
   ]
  ],
  "5331": [
   [
    "G",
    200,
    0,
    -0.0426
   ]
  ],
  "5332": [
   [
    "G",
    200,
    0,
    -0.03728
   ]
  ],
  "5333": [
   [
    "G",
    200,
    0,
    0.06545
   ],
   [
    "S",
    200,
    1029,
    0.0748
   ],
   [
    "S",
    200,
    1046,
    0.04675
   ],
   [
    "S",
    200,
    1044,
    0.02338
   ]
  ],
  "5326": [
   [
    "S",
    200,
    1008,
    0.0561
   ],
   [
    "S",
    200,
    1042,
    0.0561
   ],
   [
    "S",
    200,
    1004,
    0.0561
   ]
  ],
  "5327": [
   [
    "S",
    200,
    1021,
    0.06545
   ],
   [
    "S",
    200,
    1034,
    0.0748
   ],
   [
    "S",
    200,
    1037,
    0.0748
   ],
   [
    "S",
    200,
    1048,
    0.04675
   ],
   [
    "S",
    200,
    1029,
    0.04675
   ]
  ],
  "5328": [
   [
    "S",
    200,
    1012,
    0.04675
   ],
   [
    "S",
    200,
    1029,
    0.0561
   ],
   [
    "S",
    200,
    1045,
    0.04675
   ]
  ],
  "5329": [
   [
    "S",
    200,
    1012,
    0.0374
   ],
   [
    "S",
    200,
    1037,
    0.0374
   ],
   [
    "S",
    200,
    1031,
    0.04675
   ]
  ]
 },
 "opp": [
  200,
  201
 ]
};
// Formule d'origine (open-source-election-game, StateController.update) :
//   opinion = Σ [1.225 − |(c|c| − s|s|)·poids|]
//           + Σ modColistier · 0.5 · [1.225 − |(m|m| − s|s|)·poids|]   (si le colistier a des positions)
//   opinion × modificateurEtat × modificateurGlobal
// Le moteur classique calcule déjà le premier terme (vote_variable = 1.225,
// running_mate_issue_weight = 0). On lui fournit donc un facteur K par État
// qui ajoute la part du colistier, puis on remplace le calcul des
// modificateurs pour qu'ils évoluent exactement comme dans OSEG.
(function gg68Oseg() {
  const O = GG68_OSEG;
  const CANDS = O.opp;
  const player = Number(e.candidate_id);
  const mateOf = {};
  CANDS.forEach(c => { mateOf[c] = O.cands[c].rm0; });
  mateOf[player] = rm;

  const sq = x => x * Math.abs(x);
  function issuePart(scores, st) {
    let t = 0;
    for (const iss in st.issues) {
      if (!(iss in scores)) continue;
      const [s, w] = st.issues[iss];
      t += 1.225 - Math.abs((sq(scores[iss]) - sq(s)) * w);
    }
    return t;
  }

  // K[c][state] = (part candidat + part colistier) / part candidat
  const K = {}, MOD = {};
  CANDS.forEach(c => { K[c] = {}; MOD[c] = {}; });
  for (const sid in O.states) {
    const st = O.states[sid];
    for (const c of CANDS) {
      const I = issuePart(O.cands[c].scores, st);
      let R = 0;
      const m = mateOf[c];
      if (m != null && O.cands[m] && Object.keys(O.cands[m].scores).length) {
        const rmMod = st.mods[m] != null ? st.mods[m] : 1;
        R = rmMod * 0.5 * issuePart(O.cands[m].scores, st);
      }
      K[c][sid] = I > 0 ? (I + R) / I : 1;
      MOD[c][sid] = st.mods[c] != null ? st.mods[c] : 1;
    }
  }
  window.__gg68 = { K, MOD, O, player };

  // Valeurs de départ (utilisées telles quelles par New Campaign Trail)
  e.candidate_state_multiplier_json = [];
  let pk = 900000;
  for (const sid in O.states) {
    for (const c of CANDS) {
      e.candidate_state_multiplier_json.push({ model: "campaign_trail.candidate_state_multiplier", pk: pk++,
        fields: { candidate: c, state: Number(sid), state_multiplier: K[c][sid] * MOD[c][sid] } });
    }
  }
  e.answer_score_state_json.forEach(x => {
    const k = (K[x.fields.affected_candidate] || {})[x.fields.state];
    if (k) x.fields.state_multiplier *= k;
  });

  // Campaign Trail Showcase : remplace les deux étapes de calcul par la logique OSEG
  if (typeof window.calcGlobalAnsScores !== "function" || typeof window.applyBoosts !== "function") return;
  if (!window.__gg68Orig) {
    window.__gg68Orig = { g: window.calcGlobalAnsScores, b: window.applyBoosts };
  }
  const orig = window.__gg68Orig;
  const active = () => Number(campaignTrail_temp.election_id) === 20 && window.__gg68;
  // Même difficulté que le jeu d'origine : OSEG utilise des multiplicateurs plus marqués
  // (Normal = 1,0 au lieu de 0,97). Les 9 niveaux sont dans le même ordre.
  const OSEG_DIFF = { 1: 2.0, 2: 1.5, 3: 1.2, 4: 1.0, 5: 0.8, 6: 0.6, 7: 0.4, 8: 0.2, 9: 0.1 };
  function osegDifficulty(fallback) {
    const id = Number(campaignTrail_temp.difficulty_level_id);
    return OSEG_DIFF[id] != null ? OSEG_DIFF[id] : fallback;
  }
  const rnd = c => (typeof randomNormal === "function" ? randomNormal(c) : 0);

  window.calcGlobalAnsScores = function (ctx) {
    if (!active()) return orig.g(ctx);
    const G = window.__gg68;
    const out = ctx.cands.map(c => {
      const cand = O.cands[c];
      let g = cand ? cand.start : 1;
      if (c === G.player) g = Math.max(0, g * osegDifficulty(ctx.difficultyMult));
      // Plancher national du joueur : jamais sous 25 % de son point de départ (sinon 0 % partout)
      const gFloor = c === G.player ? 0.25 * g : 0;
      for (const a of ctx.playerAnswers) {
        for (const f of (O.fx[a] || [])) {
          if (f[0] === "G" && f[1] === c) g = Math.max(gFloor, g + f[3]);
        }
      }
      return { candidate: c, global_multiplier: g * (1 + rnd(c) * ctx.variance) };
    });
    ctx.__gg68Globals = out;
    return out;
  };

  window.applyBoosts = function (ctx) {
    if (!active()) return orig.b(ctx);
    const G = window.__gg68;
    const globals = ctx.__gg68Globals || [];
    ctx.cands.forEach((c, idx) => {
      const gm = globals[idx] ? globals[idx].global_multiplier : 1;
      ctx.candsStateMults[idx].state_multipliers.forEach(mult => {
        const sid = String(mult.state);
        let m = (G.MOD[c] || {})[sid];
        if (m == null) m = 1;
        // Plancher : un candidat ne tombe jamais sous 30 % de son multiplicateur de départ dans un État
        // (sinon 0 % de voix et 100 % pour l'adversaire, ex. McGovern au Michigan)
        const floor = 0.3 * m;
        for (const a of ctx.playerAnswers) {
          for (const f of (O.fx[a] || [])) {
            if (f[0] === "S" && f[1] === c && String(f[2]) === sid) m = Math.max(floor, m + f[3]);
          }
        }
        if (c === G.player) {
          const v = ctx.visitCountByState.get(mult.state) || 0;
          m = Math.max(0, m + 0.02 * v);
        }
        const k = (G.K[c] || {})[sid] || 1;
        mult.state_multiplier = k * m * gm;
      });
    });
  };
})();


// ---------------------------------------------------------------------
//  Succès (ancien onAnswerPicked de logic.js)
// ---------------------------------------------------------------------
e.cyoa = true;
window.__gg68LastKey = null;
cyoAdventure = function (question) {
  const pa = campaignTrail_temp.player_answers || [];
  if (!pa.length) return;
  const ans = Number(pa[pa.length - 1]);
  const key = pa.length + ":" + ans;
  if (window.__gg68LastKey === key) return;
  window.__gg68LastKey = key;
  const player = Number(campaignTrail_temp.candidate_id);
  // Primaires perdues (logic.js d'origine) : la partie s'arrête et un autre républicain prend la tête du ticket
  const LOSER = { 5438: ["Nelson", "Rockefeller", "https://th.bing.com/th/id/OIP.UI7vpCnJcAfgdJR7N1bM1gHaKB?cb=iwp2&rs=1&pid=ImgDetMain", "George", "Romney", "https://th.bing.com/th/id/OIP.OIspsXbwZ3ii9vXhowCfHAHaEO?cb=iwp2&rs=1&pid=ImgDetMain"],
                   5439: ["Richard", "Nixon", "data:image/webp;base64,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", "Spiro", "Agnew", "data:image/webp;base64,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"] };
  if (player === 200 && LOSER[ans]) {
    const [fn, ln, img, rfn, rln, rimg] = LOSER[ans];
    window.GG72_PRIMARY = ans === 5438 ? "rockefeller" : "nixon";
    const me = (campaignTrail_temp.candidate_json || []).find(x => Number(x.pk) === 200);
    if (me) { me.fields.first_name = fn; me.fields.last_name = ln; me.fields.image_url = img; }
    const mate = (campaignTrail_temp.candidate_json || []).find(x => Number(x.pk) === Number(campaignTrail_temp.running_mate_id));
    if (mate) { mate.fields.first_name = rfn; mate.fields.last_name = rln; mate.fields.image_url = rimg; }
    campaignTrail_temp.candidate_last_name = ln; campaignTrail_temp.candidate_image_url = img;
    campaignTrail_temp.running_mate_last_name = rln; campaignTrail_temp.running_mate_image_url = rimg;
    // passer directement à l'élection
    campaignTrail_temp.question_number = campaignTrail_temp.questions_json.length - 1;
  }
};
})();

// =====================================================================
//  Soirée électorale dynamique (reprise de The Heir, d'après The Political Process)
// =====================================================================
(function () {
  //if (!window.campaignTrail_temp?.dynamicEN) return;

  const oldElectionNight = window.electionNight;
  var originalNextQuestion = window.nextQuestion;

  // Una partida terminada no puede volver al formulario por un clic pendiente.
  if (typeof originalNextQuestion === "function" && !originalNextQuestion.__heirEndGuard) {
    window.nextQuestion = function (...args) {
      const limit = Number(campaignTrail_temp.global_parameter_json?.[0]?.fields?.question_count);
      if (limit > 0 && Number(campaignTrail_temp.question_number) >= limit) {
        campaignTrail_temp.question_number = limit;
        return false;
      }
      return originalNextQuestion.apply(this, args);
    };
    window.nextQuestion.__heirEndGuard = true;
  }

  if (typeof oldElectionNight !== "function") return;
  // configure time increment if desired, defaults to 3 for high-frequency ticks. old was 15
  var timeIncrement = window.campaignTrail_temp?.en_time_increment ?? 3; // minutes per tick
  var isPaused = false;
  var tickRate = 300; // default MS per tick. old was 1000

  var activeStateAbbr = null;
  var stateBiases = {};
  var currentTickState = {};

  var stateNextUpdate = {};

  window.electionNight = function (type = 'general', timestep = 10, states = []) {
  const props = typeof PROPS === "undefined" ? null : PROPS;
  const s = props?.ELECTIONS?.get?.(String(campaignTrail_temp.election_id));
  const candidates = props?.CANDIDATES;

  if (!s || !candidates?.get || typeof getSortedCands !== "function" ||
      typeof mapPkToFields !== "function" || typeof showOutcomePopup !== "function" ||
      typeof handleFinalResults !== "function" || typeof m !== "function" ||
      typeof $ !== "function" || typeof $.fn?.usmap !== "function") {
    return oldElectionNight.apply(this, arguments);
  }
    const isGeneral = type === 'general';
    const wasAutoplay = isGeneral && (
      document.getElementById("cheatIndicator")?.dataset.autoplayActive === "1" ||
      (typeof autoplayHandle !== "undefined" && autoplayHandle !== null)
    );
    if (wasAutoplay && typeof window.stopAutoplay === "function") {
      window.stopAutoplay();
    }
    const globalParam = campaignTrail_temp.global_parameter_json ? campaignTrail_temp.global_parameter_json[0].fields : {};

    // initialize data
    if (campaignTrail_temp.final_state_results.length > 0 && campaignTrail_temp.final_state_results[0].result) {
      campaignTrail_temp.final_overall_results = campaignTrail_temp.final_state_results[0].result.map((f) => ({
        candidate: f.candidate,
        electoral_votes: 0,
        popular_votes: 0,
      }));
    }

    const sortedCands = getSortedCands();
    const activeStates = isGeneral ? campaignTrail_temp.states_json : states;
    const someStatesHaveEVs = activeStates.some((f) => f.fields.electoral_votes > 0);
    const stateMap = mapPkToFields(activeStates);

    // reset simulation vars
    activeStateAbbr = null;
    isPaused = false;
    tickRate = 300;
    currentTickState = {};
    stateBiases = {};
    stateNextUpdate = {};

    // mirages!
    // for every state, we decide *how* it reports (e.g. urban dump, rural mirage, steady)
    activeStates.forEach(s => {
      const resData = campaignTrail_temp.final_state_results.find(r => r.state === s.pk);
      if (!resData) return;

      // find actual winner and runner up
      let sortedRes = [...resData.result].sort((a, b) => b.votes - a.votes);
      let winner = sortedRes[0].candidate;
      let runnerUp = sortedRes.length > 1 ? sortedRes[1].candidate : winner;

      // randomly pick a scenario
      let rand = Math.random();
      let biasCand = winner;
      let strength = 0;

      if (rand < 0.35) {
        // mirage (loser leads early)
        biasCand = runnerUp;
        strength = 0.15 + (Math.random() * 0.25);
      } else if (rand < 0.65) {
        // dominance (winner leads even more early)
        biasCand = winner;
        strength = 0.10 + (Math.random() * 0.15);
      } else {
        // balanced (roughly accurate from start)
        strength = 0.02;
      }

      stateBiases[s.pk] = {
        biasCandidate: biasCand,
        biasStrength: strength,
        // random reporting curve speed (0.8 = fast start, 1.2 = slow start)
        reportingSpeed: 0.8 + (Math.random() * 0.4),
        lastDisplayedProgress: 0,
        stagnationTicks: 0,
        // jitter the call time by +/- 15 minutes so it's not totally predictable
        callTimeJitter: Math.floor(Math.random() * 30) - 15
      };
    });
    const winningEV = s.winning_electoral_vote_number;
    const evsToWin = `${someStatesHaveEVs ? `</br>${formatNumbers(winningEV)} to win` : ""}`;
    const footerText = isGeneral ? 'Final results' : 'Back to questions';

    // remove old windows
    $("#election_night_overlay, #election_night_window").remove();

    // build HTML
    $("#game_window").html(`
    <div class="game_header">${window.corrr}</div>
    <div id="main_content_area">
      <div id="map_container"></div>
      <div id="menu_container">
        <div id="overall_result_container">
          <div id="overall_result">
            <h3>${isGeneral ? 'ELECTORAL VOTES' : 'DELEGATES'}</h3>
            <ul id="top_bar_list">
            </ul>
            <p id="progress_text">
              <span id="sim_clock" style="display: inline; font-weight:bold; color:#555;">--</span><br/>
              0% reporting
              ${evsToWin}
            </p>
          </div>
        </div>
        <div id="state_result_container">
          <div id="state_result">
            <h3>STATE RESULTS</h3>
            <p id="state_hover_info">Hover or click a state to view live returns.</p>
          </div>
        </div>
      </div>
    </div>
    <div id="map_footer">
       <div style="display:flex; align-items:center; justify-content:center; gap: 15px; margin-bottom: 8px; padding-top: 5px; border-top: 1px solid #ccc;">
            <button id="pause_play_btn" style="width: 80px; font-weight:bold;">PAUSE</button>

            <label style="font-size: 12px; font-weight:bold;">Speed:</label>
            <select id="speed_selector">
                <option value="600">Very Slow</option>
                <option value="400">Slow</option>
                <option value="300" selected>Default</option>
                <option value="200">Vanilla</option>
                <option value="150">Fast</option>
                <option value="100">Very Fast</option>
                <option value="0">Instant</option>
            </select>
			<button id="final_result_button">${footerText}</button>
       </div>
    </div>

    <div class="overlay" id="election_night_overlay"></div>
    <div class="overlay_window" id="election_night_window">
        <div class="overlay_window_content" id="election_night_content">
          <h3>Advisor Feedback</h3>
          <img src="${s.advisor_url}" width="208" height="128"/>
          <p>${isGeneral ? campaignTrail_temp.ElectionPopup : 'One of many election nights has arrived. Winning the delegates in these races will be vital to your primary victory.'}</p>
        </div>
      <div class="overlay_buttons" id="election_night_buttons">
        <button id="ok_button">OK</button><br>
      </div>
    </div>
  `);

    // map config
    const initialStyles = {};
    activeStates.forEach(st => {
      initialStyles[st.fields.abbr] = {
        fill: globalParam.default_map_color_hex,
        "fill-opacity": campaignTrail_temp.stateOpacity
      };
    });

    const hoverHandler = (e, data) => {
      activeStateAbbr = data.name;
      updateStateSidebar(activeStateAbbr);
    };

    $("#map_container").usmap({
      stateStyles: { fill: "transparent" },
      stateHoverStyles: { fill: "transparent" },
      stateSpecificStyles: initialStyles,
      stateSpecificHoverStyles: initialStyles,
      click: hoverHandler,
      mouseover: hoverHandler
    });

    // pre-calc data
    campaignTrail_temp.final_state_results.forEach((f) => {
      const stateObj = stateMap.get(String(f.state));
      const biasData = stateBiases[f.state];
      let rawCallTime = marginTime(f.result, stateObj.poll_closing_time);
      f.result_time = Math.max(stateObj.poll_closing_time + 1, rawCallTime + (biasData ? biasData.callTimeJitter : 0));
      f.total_votes_final = f.result.reduce((a, b) => a + b.votes, 0);

      let topV = -1;
      let win = null;
      f.result.forEach(r => { if (r.votes > topV) { topV = r.votes; win = r.candidate; } });
      f.final_winner = win;
    });

    // En autoplay ya tenemos los votos finales: omitir solo la animacion.
    if (wasAutoplay) {
      handleFinalResults(10000);
      m();
      return;
    }

    // interaction handlers
    $("#ok_button").click(() => {
      $("#election_night_overlay, #election_night_window").remove();
      // initialize clock view on start
      $("#sim_clock").text(formatClock(time));
      window.results_timeout = setTimeout(loop, 1000);
    });

    $("#pause_play_btn").click(function () {
      isPaused = !isPaused;
      $(this).text(isPaused ? "PLAY" : "PAUSE");
      if (!isPaused) loop();
    });

    $("#speed_selector").change(function () {
      tickRate = parseInt($(this).val());
      if (tickRate === 0 && !isPaused) {
        time = 10000;
      }
    });

    $("#final_result_button").click(() => {
      clearTimeout(window.results_timeout);
      $("#map_footer").html("<i>Processing results...</i>");
      if (isGeneral) {
        handleFinalResults(10000);
        m();
      } else {
        campaignTrail_temp.question_number++;
        nextQuestion();
      }
    });

    // formats the in-game 'time' integer into a readable clock
    function formatClock(t) {
        // default: time=0 is 7:00 PM (19:00). this can be overridden
        let baseHour = window.campaignTrail_temp?.en_base_hour ?? 19;
        let currentMinutes = (baseHour * 60) + t;

        while(currentMinutes < 0) currentMinutes += 24 * 60;

        let h = Math.floor(currentMinutes / 60);
        let m = currentMinutes % 60;

        let ampm = h % 24 >= 12 ? "PM" : "AM";
        let displayH = h % 12 || 12;
        let displayM = m.toString().padStart(2, '0');

        return `${displayH}:${displayM} ${ampm} EST`;
    }

    // calc snapshot for a state
    function calculateStateSnapshot(resData, currTime, closeTime, callTime, prevSnapshot) {
      if (currTime < closeTime) {
        return {
          pk: resData.state,
          isReporting: false,
          isCalled: false,
          justCalled: false,
          flashTicks: 0,
          pctReporting: 0,
          votes: resData.result.map(r => ({ ...r, sim_votes: 0 })),
          leader: null,
          marginPercent: 0
        };
      }

      const isCalled = (currTime >= callTime);
      let wasCalledLastTick = prevSnapshot ? prevSnapshot.isCalled : false;
      let justCalled = isCalled && !wasCalledLastTick;

      // give called states a brief flash time to attract the eye (about 1 second at default speed)
      let flashTicks = prevSnapshot ? prevSnapshot.flashTicks : 0;
      if (justCalled) flashTicks = 4;
      if (flashTicks > 0) flashTicks--;

      // reporting %
      // we use a curve so it starts slow and speeds up (or vice versa based on random speed)
      let rawProgress = (currTime - closeTime) / (callTime - closeTime);
      if (isCalled) rawProgress = 1.0;

      const biasData = stateBiases[resData.state];
      // reporting speed variance
      let adjustedProgress = Math.pow(rawProgress, biasData.reportingSpeed);
      if (adjustedProgress > 1) adjustedProgress = 1;
      if (adjustedProgress < 0) adjustedProgress = 0;

      // vote dumping logic
      // states occasionally stall and don't update their reported progress, then dump a batch
      if (!isCalled) {
        if (biasData.stagnationTicks > 0) {
            biasData.stagnationTicks--;
            adjustedProgress = biasData.lastDisplayedProgress;
        } else if (Math.random() < 0.15 && adjustedProgress < 0.95) {
            // chance to stall for 3-10 ticks (since ticks are fast)
            biasData.stagnationTicks = Math.floor(Math.random() * 8) + 3;
            adjustedProgress = biasData.lastDisplayedProgress;
        } else {
            biasData.lastDisplayedProgress = adjustedProgress;
        }
      } else {
        biasData.lastDisplayedProgress = 1.0;
      }

      // total votes counted so far
      const totalCounted = Math.floor(resData.total_votes_final * adjustedProgress);

      // vote shares with bias
      // if progress is low, bias strength is high. as progress -> 1, bias -> 0
      let decay = Math.pow(1 - adjustedProgress, 2);

      let simResults = resData.result.map(r => {
        // get actual final percentage
        let finalShare = r.votes / resData.total_votes_final;
        if (isNaN(finalShare)) finalShare = 0;

        let currentShare = finalShare;

        if (!isCalled) {
          // apply mirage
          if (r.candidate === biasData.biasCandidate) {
            currentShare += (biasData.biasStrength * decay);
          }

          // random noise (high noise early, low noise late)
          let noise = (Math.random() - 0.5) * 0.05 * decay;
          currentShare += noise;

          if (currentShare < 0) currentShare = 0;
        } else {
          currentShare = finalShare; // exact match when called
        }

        return {
          candidate: r.candidate,
          share: currentShare,
          final_votes: r.votes
        };
      });

      // normalize shares
      let totalShare = simResults.reduce((a, b) => a + b.share, 0);
      if (totalShare === 0) totalShare = 1;

      let finalSimulatedVotes = simResults.map(r => {
        let normalizedShare = r.share / totalShare;
        let votes = Math.floor(totalCounted * normalizedShare);

        // cap at final votes so a small candidate can't exceed their total
        if (votes > r.final_votes) {
          votes = r.final_votes;
        }

        // ensure votes don't go down from previous tick
        if (prevSnapshot) {
          let prevData = prevSnapshot.votes.find(p => p.candidate === r.candidate);
          if (prevData && votes < prevData.sim_votes) {
            votes = prevData.sim_votes;
          }
        }

        return {
          candidate: r.candidate,
          sim_votes: votes,
          percent: (normalizedShare * 100)
        };
      });

      // find leader
      let sortedByVotes = [...finalSimulatedVotes].sort((a,b) => b.sim_votes - a.sim_votes);
      let leader = sortedByVotes.length > 0 ? sortedByVotes[0].candidate : null;

      // calculate active margin for map shading
      let marginPct = 0;
      if (sortedByVotes.length >= 2 && totalCounted > 0) {
          marginPct = (sortedByVotes[0].sim_votes - sortedByVotes[1].sim_votes) / totalCounted;
      }

      return {
        pk: resData.state,
        isReporting: true,
        isCalled: isCalled,
        justCalled: justCalled,
        flashTicks: flashTicks,
        pctReporting: Math.floor(adjustedProgress * 100),
        votes: finalSimulatedVotes,
        leader: leader,
        marginPercent: marginPct,
        final_winner: resData.final_winner
      };
    }

    // sidebar update
    function updateStateSidebar(abbr) {
      if (!abbr) return;
      const stateObj = activeStates.find(s => s.fields.abbr === abbr);
      if (!stateObj) return;

      // read from snapshot
      const snapshot = currentTickState[stateObj.pk];
      if (!snapshot) return;

      let content = `<h3>${stateObj.fields.name}</h3>`;

      if (!snapshot.isReporting) {
        const closingTime = stateObj.fields.poll_closing_time;
        content += `<p>Polls close in ${Math.max(0, closingTime - time)} minutes.</p>`;
      } else {
        let sortedVotes = [...snapshot.votes].sort((a, b) => b.sim_votes - a.sim_votes);
        let statusMsg = `<p>${snapshot.pctReporting}% reporting</p>`;

        // too close to call status
        if (snapshot.isCalled) {
          const w = sortedCands.find(c => c.candidate === snapshot.final_winner);
          statusMsg = `<p style="font-weight:bold;">Projected winner: ${w ? w.last_name : "Unknown"} <span style='color:green'>&#10003;</span></p>`;
        } else if (snapshot.pctReporting > 85 && snapshot.marginPercent < 0.02) {
          statusMsg += `<p style="color:#d9534f; font-weight:bold; font-size: 0.9em;">TOO CLOSE TO CALL</p>`;
        } else {
          statusMsg += `<p>Counting...</p>`;
        }
        content += statusMsg;

        content += `<table style="width:100%; font-size:0.9em; margin-top:5px;">`;

        // sort by current simulated votes
        sortedVotes.forEach(row => {
          const cand = sortedCands.find(c => c.candidate === row.candidate);
          const col = cand ? cand.color : "#ccc";
          const name = cand ? cand.last_name : "Other";
          const p = row.percent.toFixed(1);

          content += `
                    <tr>
                        <td style="width:10px;"><div style="width:10px; height:10px; background-color:${col}; border-radius:30%;"></div></td>
                        <td>${name}</td>
                        <td style="text-align:right;">${formatNumbers(row.sim_votes)}</td>
                        <td style="text-align:right; font-weight:bold;">${p}%</td>
                    </tr>
                 `;
        });
        content += `</table>`;

        // raw margin tracker
        if (sortedVotes.length > 1 && sortedVotes[0].sim_votes > 0) {
            let marginVotes = sortedVotes[0].sim_votes - sortedVotes[1].sim_votes;
            content += `<p style="font-size: 0.8em; font-style: italic; margin-top: 6px;">Lead: +${formatNumbers(marginVotes)} votes</p>`;
        }

        content += `<p style="margin-top:5px; font-size:0.8em; border-top:1px solid #ddd; padding-top:2px;">${stateObj.fields.electoral_votes} Electoral Votes</p>`;
      }
      $("#state_result").html(content);
    }

    // ability to set specific start times (defaults to -60, or 6:00 PM EST)
    let enStartTime = window.campaignTrail_temp?.en_start_time ?? -60;
    let time = enStartTime;
    let winnerDeclared = false;

    // main loop
    function loop() {
      if (isPaused) return;
      if (tickRate === 0) time = 10000;

      let currentEVs = {};
      let currentPVs = {};
      let totalNationwide = 0;
      sortedCands.forEach(c => { currentEVs[c.candidate] = 0; currentPVs[c.candidate] = 0; });

      let mapStyles = {};
      let statesCalled = 0;

      // calculate snapshot for all states
      campaignTrail_temp.final_state_results.forEach(st => {
        const stateObj = stateMap.get(String(st.state));
        const abbr = stateObj.abbr;

        const snapshot = calculateStateSnapshot(st, time, stateObj.poll_closing_time, st.result_time, currentTickState[st.state]);
        currentTickState[st.state] = snapshot;

        // aggregates
        if (snapshot.isReporting) {
          snapshot.votes.forEach(r => {
            if (currentPVs[r.candidate] !== undefined) currentPVs[r.candidate] += r.sim_votes;
            totalNationwide += r.sim_votes;
          });

          // map coloring
          if (snapshot.isCalled) {
            statesCalled++;
            if (currentEVs[st.final_winner] !== undefined) currentEVs[st.final_winner] += stateObj.electoral_votes;

            const candObj = candidates.get(String(st.final_winner));
            const c = candObj ? candObj.color_hex : "#ccc";

            // flash state brightly if it was just called
            //if (snapshot.flashTicks > 0) {
            //    mapStyles[abbr] = { fill: "#ffffff", "fill-opacity": 0.8 };
            //} else {
                mapStyles[abbr] = { fill: c, "fill-opacity": campaignTrail_temp.stateOpacity };
            //}

          } else {
            if (snapshot.leader) {
              const candObj = candidates.get(String(snapshot.leader));
              const c = candObj ? candObj.color_hex : "#ccc";

              // dynamic opacity scaling based on margin
              let dynamicOpacity = Math.min(campaignTrail_temp.stateOpacity, 0.3 + (snapshot.marginPercent * 4.5));
              mapStyles[abbr] = { fill: c, "fill-opacity": dynamicOpacity };
            } else {
              mapStyles[abbr] = { fill: globalParam.default_map_color_hex, "fill-opacity": campaignTrail_temp.stateOpacity };
            }
          }
        } else {
          mapStyles[abbr] = { fill: globalParam.default_map_color_hex, "fill-opacity": campaignTrail_temp.stateOpacity };
        }
      });

      // top bar
      const topBarHTML = sortedCands.map(f => {
        let ev = currentEVs[f.candidate];
        let pvPct = totalNationwide > 0 ? ((currentPVs[f.candidate] / totalNationwide) * 100).toFixed(1) : "0.0";
        return `
              <li>
                <span style="color:${f.color}; background-color:${f.color}">--</span>
                ${f.last_name}: ${someStatesHaveEVs ? `${ev} / ` : ""}${pvPct}%
              </li>
            `;
      }).join("");
      $("#top_bar_list").html(topBarHTML);

      // map
      updateMapViews(mapStyles);

      // sidebar
      if (activeStateAbbr) updateStateSidebar(activeStateAbbr);

      // progress
      let maxProgressTime = 560;
      let prog = Math.max(0, Math.min(100, Math.floor(((time - enStartTime) / maxProgressTime) * 100)));
      if (statesCalled === activeStates.length) prog = 100;

      $("#progress_text").html(`
          <span id="sim_clock" style="display: inline; font-weight:bold; color:#555;">${formatClock(time)}</span><br/>
          ${prog}% reporting ${evsToWin}
      `);

      // winner check
      if (!winnerDeclared && isGeneral) {
        let winnerId = null;
        for (let cid in currentEVs) {
          if (currentEVs[cid] >= winningEV) winnerId = cid;
        }
        if (winnerId) {
          winnerDeclared = true;
          isPaused = true;
          $("#pause_play_btn").text("PLAY");

          let tempRes = [];
          for (let cid in currentEVs) tempRes.push({ candidate: Number(cid), electoral_votes: currentEVs[cid] });
          tempRes.sort((a, b) => b.electoral_votes - a.electoral_votes);
          showOutcomePopup(campaignTrail_temp.election_id, tempRes);

          $("#ok_button").off('click').click(() => {
            $("#election_night_overlay, #election_night_window").remove();
            isPaused = false;
            $("#pause_play_btn").text("PAUSE");
            loop();
          });
          return;
        }
      }

      // advance
      if (statesCalled < activeStates.length && time < 10000) {

        let currentTickRate = tickRate;
        // top of the hour linger. if time lands exactly on an hour mark, slow down
		// the tick rate heavily to process the flood of poll closings
        if (time >= 0 && time % 60 === 0 && tickRate > 0) {
            currentTickRate = tickRate * 5;
        }

        window.results_timeout = setTimeout(() => {
          time += timeIncrement;
          loop();
        }, currentTickRate);
      } else {
        $("#progress_text").html(`
          <span id="sim_clock" style="display: inline; font-weight:bold; color:#555;">${formatClock(time)}</span><br/>
          100% reporting ${evsToWin}
        `);
        handleFinalResults(10000);
      }
    }

    // map update helper
    function updateMapViews(styles) {
      const $map = $("#map_container");
      const plugin = $map.data("plugin-usmap");
      if (!plugin) return;

      plugin.options.stateSpecificStyles = styles;
      plugin.options.stateSpecificHoverStyles = styles;

      for (let abbr in styles) {
        if (plugin.stateShapes[abbr]) {
          plugin.stateShapes[abbr].attr(styles[abbr]);
        }
      }
    }
  };

  function marginTime(results, time) {
    results = [...results].sort((a, b) => b.votes - a.votes);
    if (results.length < 2) return time;
    const margin = (results[0].votes - results[1].votes) / (results[0].votes + results[1].votes);
    if (margin < 0.0025) return 480;
    if (margin < 0.005) return 460;
    if (margin < 0.01) return time > 200 ? 440 : time + 240;
    if (margin < 0.015) return time > 260 ? 440 : time + 180;
    if (margin < 0.03) return time > 270 ? 420 : time + 150;
    if (margin < 0.045) return time > 300 ? 420 : time + 120;
    if (margin < 0.066) return time > 330 ? 420 : time + 90;
    if (margin < 0.085) return time > 340 ? 420 : time + 80;
    if (margin < 0.1) return time > 350 ? 420 : time + 70;
    if (margin < 0.12) return time > 360 ? 420 : time + 60;
    if (margin < 0.14) return time > 370 ? 420 : time + 50;
    if (margin < 0.16) return time > 380 ? 420 : time + 40;
    if (margin < 0.18) return time > 390 ? 420 : time + 30;
    if (margin < 0.2) return time > 400 ? 420 : time + 20;
    if (margin < 0.25) return time > 410 ? 420 : time + 10;
    return time;
  }
})();


// =====================================================================
//  Visualiseur de la carte finale (reprise de The Heir, d'après 2012LBM / routevenus)
// =====================================================================
(function () {
  const VISUALIZATION_MODES = {
    SOLID: 'solid', MARGINS: 'margins', VOTE_SHARE: 'vote_share',
    CANDIDATE_STRENGTH: 'candidate_strength', COMPETITIVENESS: 'competitiveness',
    TURNOUT_CHANGE: 'turnout_change', TIPPING_POINT: 'tipping_point',
    ISSUE_STANCE: 'issue_stance', ISSUE_WEIGHT: 'issue_weight',
    CANDIDATE_ISSUE_ALIGNMENT: 'candidate_issue_alignment', COALITION_BUILDER: 'coalition_builder',
    CANDIDATE_COMBINER: 'candidate_combiner', SENATE_RACES: 'senate_races',
    HOUSE_COMPOSITION: 'house_composition'
  };

  const SENATE_INCUMBENT_PARTIES = {
    'AZ': 'R', 'CA': 'D', 'CT': 'I', 'DE': 'D', 'FL': 'D', 'HI': 'D', 'IN': 'R', 'ME': 'R',
    'MD': 'D', 'MA': 'R', 'MI': 'D', 'MN': 'D', 'MS': 'R', 'MO': 'D', 'MT': 'D', 'NE': 'D',
    'NV': 'R', 'NJ': 'D', 'NM': 'D', 'NY': 'D', 'ND': 'D', 'OH': 'D', 'PA': 'D', 'RI': 'D',
    'TN': 'R', 'TX': 'R', 'UT': 'R', 'VT': 'I', 'VA': 'D', 'WA': 'D', 'WV': 'D', 'WI': 'D', 'WY': 'R'
  };

  let currentMode = VISUALIZATION_MODES.SOLID, selectedCandidateIndex = 0, candidatePerformanceMode = 'absolute';
  let styleCache = {}, isInitialized = false, candidateMaxPercentages = {}, stateDataCache = {};
  let selectedIssueIndex = 0, selectedAlignmentCandidateIndex = 0, alignmentComparisonMode = 'single';
  let selectedComparisonCandidates = [0, 1, 2, 3], coalitionCandidateIndex = 0, coalitionVoteShare = 0.5;
  let coalitionMode = 'solid', coalitionResults = {}, candidates = [], coalitionTargetState = 'National', coalitionStateOverrides = {};
  let combinedCandidateIndex1 = 0, combinedCandidateIndex2 = 2, combinedCandidateIndex3 = -1, combinerMode = 'two', combinerResults = {};
  let showAverageIssueStance = false, headToHeadMode = false, headToHeadTeam1Index1 = 0, headToHeadTeam1Index2 = 1;
  let headToHeadTeam2Index1 = 2, headToHeadTeam2Index2 = 3, headToHeadResults = {}, legendPosition = null, legendMoved = false;

  const colorCache = {}, stateUpdateQueue = [];
  let animationFrameRequested = false;

  const dragState = { isDragging: false, currentElement: null, startX: 0, startY: 0, startLeft: 0, startTop: 0 };

  function cr(tag, props = {}, style = {}, children = []) {
    const el = document.createElement(tag);
    Object.assign(el, props);
    Object.assign(el.style, style);
    children.forEach(c => {
      if (c != null) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }

  function makeLegendTable(items, extraRowCallback = null) {
    const table = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    items.forEach(item => {
      const tr = table.insertRow();
      const colorCell = tr.insertCell();
      Object.assign(colorCell.style, { width: '14px', height: '12px', backgroundColor: item.color, border: '1px solid #ddd' });
      const labelCell = tr.insertCell();
      labelCell.innerHTML = item.label;
      Object.assign(labelCell.style, { paddingLeft: '6px', fontSize: '10px' });
      if (extraRowCallback) extraRowCallback(tr, item);
    });
    return table;
  }

  function makeDraggable(element, handle = null) {
    const dragHandle = handle || element;
    dragHandle.style.cursor = 'move';
    if (!handle) element.style.borderTop = '3px solid #007acc';
    else {
      handle.style.background = 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)';
      handle.style.borderBottom = '1px solid #ccc';
    }

    const drag = (e) => {
      if (!dragState.isDragging || dragState.currentElement !== element) return;
      e.preventDefault();
      const deltaX = e.clientX - dragState.startX;
      const deltaY = e.clientY - dragState.startY;
      const newLeft = Math.max(0, Math.min(dragState.startLeft + deltaX, window.innerWidth - element.offsetWidth));
      const newTop = Math.max(0, Math.min(dragState.startTop + deltaY, window.innerHeight - element.offsetHeight));
      element.style.left = newLeft + 'px';
      element.style.top = newTop + 'px';
    };

    const stopDrag = (e) => {
      if (!dragState.isDragging || dragState.currentElement !== element) return;
      dragState.isDragging = false;
      dragState.currentElement = null;
      element.style.zIndex = '1000';
      element.style.opacity = '1';
      document.removeEventListener('mousemove', drag);
      document.removeEventListener('mouseup', stopDrag);
      document.body.style.userSelect = '';

      if (['map_legend', 'map_controls'].includes(element.id)) {
        const rect = element.getBoundingClientRect();
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        if (element.id === 'map_legend') {
          legendPosition = { left: rect.left, top: rect.top + scrollTop };
          legendMoved = true;
        }
      }
    };

    const startDrag = (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragState.isDragging = true;
      dragState.currentElement = element;
      const rect = element.getBoundingClientRect();
      dragState.startX = e.clientX;
      dragState.startY = e.clientY;
      dragState.startLeft = rect.left;
      dragState.startTop = rect.top;

      Object.assign(element.style, {
        position: 'absolute', left: rect.left + 'px', top: rect.top + 'px',
        right: 'auto', bottom: 'auto', zIndex: '10001', opacity: '0.9'
      });

      document.addEventListener('mousemove', drag);
      document.addEventListener('mouseup', stopDrag);
      document.body.style.userSelect = 'none';
    };

    dragHandle.addEventListener('mousedown', startDrag);
    dragHandle.addEventListener('touchstart', e => startDrag(new MouseEvent('mousedown', { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY })));
    document.addEventListener('touchmove', e => dragState.isDragging && dragState.currentElement === element && drag(new MouseEvent('mousemove', { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY })) && e.preventDefault(), { passive: false });
    document.addEventListener('touchend', e => dragState.isDragging && dragState.currentElement === element && stopDrag(new MouseEvent('mouseup', {})));
  }

  function getActiveCandidates() {
    if (candidates.length) return candidates;
    const res = campaignTrail_temp.final_state_results[0]?.result || [];
    candidates = res.map(r => campaignTrail_temp.candidate_json.find(c => c.pk === r.candidate)).filter(Boolean);
    return candidates;
  }

  function hexToRgb(hex) {
    const norm = hex.replace(/^#/, '');
    if (colorCache[norm]?.rgb) return colorCache[norm].rgb;
    const num = parseInt(norm, 16);
    const rgb = [(num >> 16) & 0xff, (num >> 8) & 0xff, num & 0xff];
    colorCache[norm] = { rgb };
    return rgb;
  }

  function rgbToHex(r, g, b) {
    r = Math.max(0, Math.min(255, Math.round(r)));
    g = Math.max(0, Math.min(255, Math.round(g)));
    b = Math.max(0, Math.min(255, Math.round(b)));
    const key = `${r},${g},${b}`;
    if (colorCache[key]?.hex) return colorCache[key].hex;
    const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    colorCache[key] = { hex };
    return hex;
  }

  function interpolateColor(c1, c2, factor = 0.5) {
    if (factor <= 0) return c1;
    if (factor >= 1) return c2;
    return c1.map((v, i) => Math.round(v + factor * (c2[i] - v)));
  }

  function varyHexColor(hex, variationFrac = 0.05) {
    return rgbToHex(...hexToRgb(hex).map(c => Math.max(0, Math.min(255, Math.round(c + (Math.random() * 2 - 1) * variationFrac * 255)))));
  }

  function darkenColor(color, amount = 30) {
    const key = `dark_${color}_${amount}`;
    if (colorCache[key]) return colorCache[key];
    return colorCache[key] = rgbToHex(...hexToRgb(color).map(v => Math.max(0, v - amount)));
  }

  function blendMarginColor(baseColor, margin) {
    const key = `margin_${baseColor}_${(margin * 1000 | 0)}`;
    if (colorCache[key]) return colorCache[key];
    let factor = margin < 0.01 ? 0.15 :
                 margin < 0.05 ? 0.15 + (margin - 0.01) * 8 :
                 margin < 0.10 ? 0.47 + (margin - 0.05) * 5 :
                 margin < 0.15 ? 0.72 + (margin - 0.10) * 3 :
                 0.87 + Math.min((margin - 0.15) * 1.3, 0.13);
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], hexToRgb(baseColor), factor));
  }

  function blendPerformanceColor(baseColor, percent, data) {
    const key = `perf_${baseColor}_${percent.toFixed(4)}_${data.max.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];

    const baseRGB = hexToRgb(baseColor);
    const hasEVs = campaignTrail_temp.final_overall_results.find(r => r.candidate == data.pk)?.electoral_votes > 0;
    let targetRGB, intensity;

    if (!hasEVs || data.max <= 0.15) {
      const norm = percent / Math.max(data.max, 0.001);
      if (norm > 0.85) { targetRGB = baseRGB; intensity = 0.9; }
      else if (norm > 0.70) { targetRGB = baseRGB.map(c => Math.min(255, c + 15)); intensity = 0.75; }
      else if (norm > 0.55) { targetRGB = baseRGB.map(c => Math.min(255, c + 35)); intensity = 0.60; }
      else if (norm > 0.40) { targetRGB = baseRGB.map(c => Math.min(255, c + 60)); intensity = 0.45; }
      else if (norm > 0.25) { targetRGB = baseRGB.map(c => Math.min(255, c + 90)); intensity = 0.35; }
      else if (norm > 0.10) { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.25; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 150)); intensity = 0.18; }
    } else if (data.max > 0.75 && data.max - data.p90 > 0.15) {
      if (percent > data.p90) { targetRGB = baseRGB; intensity = 0.95; }
      else if (percent > data.avg) { targetRGB = baseRGB.map(c => Math.min(255, c + 30)); intensity = 0.6 + ((percent - data.avg) / (data.p90 - data.avg || 1) * 0.3); }
      else if (percent > data.p10) { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.3 + ((percent - data.p10) / (data.avg - data.p10 || 1) * 0.25); }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.2 + (data.p10 > 0 ? (percent / data.p10) * 0.15 : 0); }
    } else if (data.max > 0.40) {
      const norm = percent / data.max;
      if (norm > 0.8) { targetRGB = baseRGB; intensity = 0.85 + (norm - 0.8) * 0.75; }
      else if (norm > 0.6) { targetRGB = baseRGB.map(c => Math.min(255, c + 20)); intensity = 0.7 + (norm - 0.6) * 0.75; }
      else if (norm > 0.4) { targetRGB = baseRGB.map(c => Math.min(255, c + 50)); intensity = 0.5 + (norm - 0.4) * 1.0; }
      else if (norm > 0.2) { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.3 + (norm - 0.2) * 1.0; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 110)); intensity = 0.2 + norm * 0.5; }
    } else if (data.max > 0.15) {
      const exp = Math.pow(percent / data.max, 0.7);
      if (exp > 0.7) { targetRGB = baseRGB.map(c => Math.min(255, c + 10)); intensity = 0.7 + (exp - 0.7) * 0.8; }
      else if (exp > 0.4) { targetRGB = baseRGB.map(c => Math.min(255, c + 40)); intensity = 0.45 + (exp - 0.4) * 0.8; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.25 + exp * 0.5; }
    }
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], targetRGB, intensity));
  }

  function blendRelativePerformanceColor(baseColor, relPct, avg) {
    const key = `rel_perf_${baseColor}_${relPct.toFixed(4)}_${avg.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];
    const baseRGB = hexToRgb(baseColor);
    let targetRGB, intensity;

    if (avg < 0.10) {
      const ratio = avg > 0 ? (relPct + avg) / avg : 1;
      if (ratio > 2.0) { targetRGB = baseRGB.map(c => Math.max(0, c - 30)); intensity = 0.95; }
      else if (ratio > 1.5) { targetRGB = baseRGB.map(c => Math.max(0, c - 20)); intensity = 0.85; }
      else if (ratio > 1.2) { targetRGB = baseRGB; intensity = 0.75; }
      else if (ratio > 0.8) { targetRGB = baseRGB.map(c => Math.min(255, c + 30)); intensity = 0.60; }
      else if (ratio > 0.5) { targetRGB = baseRGB.map(c => Math.min(255, c + 60)); intensity = 0.45; }
      else if (ratio > 0.2) { targetRGB = baseRGB.map(c => Math.min(255, c + 90)); intensity = 0.30; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.20; }
    } else {
      if (relPct > 0.15) { targetRGB = baseRGB.map(c => Math.max(0, c - 30)); intensity = 0.95; }
      else if (relPct > 0.10) { targetRGB = baseRGB.map(c => Math.max(0, c - 20)); intensity = 0.90; }
      else if (relPct > 0.05) { targetRGB = baseRGB.map(c => Math.max(0, c - 10)); intensity = 0.85; }
      else if (relPct > 0.02) { targetRGB = baseRGB; intensity = 0.80; }
      else if (relPct > -0.02) { targetRGB = baseRGB.map(c => Math.min(255, c + 20)); intensity = 0.65; }
      else if (relPct > -0.05) { targetRGB = baseRGB.map(c => Math.min(255, c + 40)); intensity = 0.50; }
      else if (relPct > -0.10) { targetRGB = baseRGB.map(c => Math.min(255, c + 70)); intensity = 0.35; }
      else if (relPct > -0.15) { targetRGB = baseRGB.map(c => Math.min(255, c + 100)); intensity = 0.25; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 130)); intensity = 0.15; }
    }
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], targetRGB, intensity));
  }

  function getCompetitivenessColor(margin) {
    const m = margin;
    return m < 0.01 ? "#FF0000" : m < 0.025 ? "#FF3300" : m < 0.05 ? "#FF6600" :
           m < 0.075 ? "#FF9900" : m < 0.10 ? "#FFCC00" : m < 0.15 ? "#FFFF00" :
           m < 0.20 ? "#AADD00" : m < 0.30 ? "#55BB00" : "#0000FF";
  }

  function getTurnoutChangeColor(c) {
    return c <= -10 ? "#8B0000" : c <= -7.5 ? "#B22222" : c <= -5 ? "#FF0000" :
           c <= -2.5 ? "#FF6347" : c <= -1 ? "#FFA07A" : c < 1 ? "#F5F5F5" :
           c < 2.5 ? "#90EE90" : c < 5 ? "#3CB371" : c < 7.5 ? "#2E8B57" :
           c < 10 ? "#228B22" : "#006400";
  }

  function getStanceNumber(val) {
    const params = campaignTrail_temp.global_parameter_json?.[0]?.fields;
    if (params) {
      if (val <= params.issue_stance_1_max) return 1;
      if (val <= params.issue_stance_2_max) return 2;
      if (val <= params.issue_stance_3_max) return 3;
      if (val <= params.issue_stance_4_max) return 4;
      if (val <= params.issue_stance_5_max) return 5;
      if (val <= params.issue_stance_6_max) return 6;
      return 7;
    }
    return val <= -0.71 ? 1 : val <= -0.42 ? 2 : val <= -0.13 ? 3 : val <= 0.16 ? 4 : val <= 0.45 ? 5 : val <= 0.74 ? 6 : 7;
  }

  function getIssueStanceColor(val) {
    return ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][getStanceNumber(val) - 1];
  }

  function getIssueWeightRange(idx) {
    const issue = campaignTrail_temp.issues_json?.[idx];
    if (!issue) return null;
    let min = Infinity, max = -Infinity, has = false;
    campaignTrail_temp.final_state_results.forEach(r => {
      const data = campaignTrail_temp.state_issue_score_json?.find(s => s.fields.state === r.state && s.fields.issue === issue.pk);
      if (data) { min = Math.min(min, data.fields.weight); max = Math.max(max, data.fields.weight); has = true; }
    });
    return has ? { min, max } : null;
  }

  function getIssueWeightColor(weight, idx) {
    const range = getIssueWeightRange(idx);
    if (!range) return "#F8F8FF";
    if (range.min === range.max) return "#C9C9C9";
    if ((range.max - range.min) <= 0.15) {
      const w = Math.min(weight, 1.0);
      return w < 0.1 ? "#F8F8FF" : w < 0.25 ? "#E6E6FA" : w < 0.4 ? "#B0C4DE" :
             w < 0.55 ? "#87CEEB" : w < 0.7 ? "#4682B4" : w < 0.85 ? "#1E90FF" : "#0000CD";
    }
    return rgbToHex(...interpolateColor([248, 248, 255], [0, 0, 205], Math.max(0, Math.min(1, (weight - range.min) / (range.max - range.min)))));
  }

  function getCandidateIssueAlignment(sScore, cScore) {
    const a = Math.abs(sScore - cScore);
    return a < 0.2 ? "#006400" : a < 0.4 ? "#228B22" : a < 0.6 ? "#32CD32" :
           a < 0.8 ? "#FFD700" : a < 1.0 ? "#FF8C00" : a < 1.2 ? "#FF4500" : "#8B0000";
  }

  function blendVoteShareColor(baseColor, voteShare) {
    const key = `voteshare_${baseColor}_${voteShare.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];
    const [r, g, b] = hexToRgb(baseColor).map(c => c / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b), diff = max - min;
    let h = 0, s = 0, l = (max + min) / 2;
    if (diff !== 0) {
      s = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);
      h = (max === r ? (g - b) / diff + (g < b ? 6 : 0) : max === g ? (b - r) / diff + 2 : (r - g) / diff + 4) / 6;
    }
    const h2r = (p, q, t) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const rgbFn = (h, s, l) => {
      if (s === 0) return [l * 255, l * 255, l * 255];
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
      return [h2r(p, q, h + 1 / 3) * 255, h2r(p, q, h) * 255, h2r(p, q, h - 1 / 3) * 255];
    };
    let nL, nS;
    if (voteShare < 0.10) { nL = 0.97; nS = Math.min(s * 0.15, 0.1); }
    else if (voteShare < 0.20) { nL = 0.95; nS = Math.min(s * 0.25, 0.2); }
    else if (voteShare < 0.30) { nL = 0.92; nS = Math.min(s * 0.4, 0.35); }
    else if (voteShare < 0.40) { nL = 0.88; nS = Math.min(s * 0.6, 0.5); }
    else if (voteShare < 0.50) { nL = 0.82; nS = Math.min(s * 0.8, 0.7); }
    else if (voteShare < 0.60) { nL = 0.72; nS = Math.min(s * 1.0, 0.85); }
    else if (voteShare < 0.70) { nL = 0.60; nS = Math.min(s * 1.1, 0.95); }
    else if (voteShare < 0.80) { nL = 0.48; nS = Math.min(s * 1.15, 1.0); }
    else if (voteShare < 0.90) { nL = 0.35; nS = Math.min(s * 1.2, 1.0); }
    else { nL = 0.25; nS = Math.min(s * 1.25, 1.0); }
    return colorCache[key] = rgbToHex(...rgbFn(h, nS, nL));
  }

  function calculatePercentile(values, p) {
    if (!values?.length) return 0;
    const s = [...values].sort((a, b) => a - b);
    return s[Math.floor(s.length * (p / 100))];
  }

  function getTurnoutChangeData() {
    const out = {};
    campaignTrail_temp.states_json.forEach(state => {
      let v = 0;
      const res = campaignTrail_temp.final_state_results.find(r => r.state === state.pk);
      if (res?.result) res.result.forEach(c => v += c.votes || 0);
      else v = state.fields.popular_votes;
      const orig = campaignTrail_temp.TurnoutSystem?.originalTurnouts?.[state.pk] || state.fields.popular_votes;
      out[state.pk] = orig > 0 ? ((v - orig) / orig) * 100 : 0;
    });
    return out;
  }

  function analyzePerformanceData() {
    candidateMaxPercentages = {};
    getActiveCandidates().forEach(c => {
      candidateMaxPercentages[c.pk] = { max: 0, min: 1, avg: 0, median: 0, counts: 0, percentiles: [], pk: c.pk, hasElectoralVotes: false };
    });
    campaignTrail_temp.final_state_results.forEach(s => {
      if (s.abbr === "DC") return;
      s.result.forEach(r => {
        const d = candidateMaxPercentages[r.candidate];
        if (d) { d.max = Math.max(d.max, r.percent); d.min = Math.min(d.min, r.percent); d.avg += r.percent; d.counts++; d.percentiles.push(r.percent); }
      });
    });
    Object.values(candidateMaxPercentages).forEach(d => {
      if (d.counts > 0) {
        d.avg /= d.counts;
        d.percentiles.sort((a, b) => a - b);
        d.median = d.percentiles[Math.floor(d.percentiles.length / 2)];
        d.p10 = calculatePercentile(d.percentiles, 10);
        d.p90 = calculatePercentile(d.percentiles, 90);
        d.p95 = calculatePercentile(d.percentiles, 95);
      }
    });
  }

  function getPerformanceThresholds(pk) {
    const d = candidateMaxPercentages[pk];
    if (!d || d.counts === 0) return [0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.05];
    let max = d.max, thresholds;
    const hasEV = campaignTrail_temp.final_overall_results.find(r => r.candidate == pk)?.electoral_votes > 0;
    const dcRes = campaignTrail_temp.final_state_results.find(r => r.abbr === "DC")?.result.find(c => c.candidate === pk);
    if (dcRes && dcRes.percent === max && max > d.p90 * 1.3 && d.p90 > 0.10) max = d.p90 * 1.1;

    if (!hasEV || max <= 0.15) {
      if (max > 0.08) thresholds = [max, max * 0.85, max * 0.7, max * 0.55, max * 0.4, max * 0.25, max * 0.12];
      else if (max > 0.03) thresholds = [max, max * 0.8, max * 0.6, max * 0.4, max * 0.25, max * 0.1];
      else { const inc = max / 5; thresholds = [max, max - inc * 0.8, max - inc * 1.8, max - inc * 2.9, max - inc * 4.1]; }
    } else if (max > 0.50) {
      if (max - d.p90 > 0.20) thresholds = [max, Math.max(d.p90, max * 0.88), Math.max(d.avg + (d.p90 - d.avg) * 0.6, max * 0.75), Math.max(d.avg, max * 0.62), Math.max(d.avg * 0.7, max * 0.45), Math.max(d.p10, max * 0.28), Math.max(d.min, max * 0.15)];
      else thresholds = [max, max * 0.85, max * 0.7, max * 0.55, max * 0.4, max * 0.25, max * 0.12];
    } else if (max > 0.25) thresholds = [max, max * 0.82, max * 0.65, max * 0.48, max * 0.32, max * 0.18, max * 0.08];
    else { const base = Math.pow(max, 1 / 6); thresholds = [max, Math.pow(base, 5), Math.pow(base, 4.2), Math.pow(base, 3.5), Math.pow(base, 2.8), Math.pow(base, 2), Math.pow(base, 1.2)]; }

    thresholds = thresholds.filter(v => v > 0).filter((v, i, a) => i === 0 || v < a[i - 1] * 0.9);
    if (thresholds.length < 4) { const st = max / 4; thresholds = [max, max - st, max - st * 2, max - st * 3].filter(v => v > 0); }
    return thresholds;
  }

  function getCoalitionPerformanceThresholds(d) {
    if (!d || d.max === d.min) return [0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.05];
    const max = Math.max(d.max, 0.01);
    if (max > 0.75 && max - d.p90 > 0.15) return max > d.p90 ? [max, d.p90 + (max - d.p90) * 0.5, d.p90, d.avg + (d.p90 - d.avg) * 0.5, d.avg, d.p10, d.min].filter((v, i, a) => i === 0 || v < a[i - 1] * 0.95) : [max, d.p90, d.avg, d.p10, d.min];
    else if (max > 0.40) return [1, 0.95, 0.9, 0.8, 0.65, 0.5, 0.3].map(s => Math.max(max * s, max - (0.04 * (1 - s) * 10)));
    else if (max > 0.10) return [max, max * 0.8, max * 0.6, max * 0.4, max * 0.25, max * 0.15];
    else if (max > 0.03) return [max, max * 0.75, max * 0.5, max * 0.25, max * 0.1];
    else { const st = max / 4; return [max, max - st, max - st * 2, max - st * 3, 0].filter(v => v > 0); }
  }

  function applyColorVariations() {
    if (window._colorVariationsApplied) return;
    campaignTrail_temp.candidate_json.forEach(c => {
      const f = c.fields;
      f._original_color_hex = f._original_color_hex || f.color_hex;
      f._original_secondary_color_hex = f._original_secondary_color_hex || f.secondary_color_hex || f.color_hex;
      f.color_hex = varyHexColor(f._original_color_hex, 0.05);
      f.secondary_color_hex = f.secondary_color_hex ? varyHexColor(f._original_secondary_color_hex, 0.05) : rgbToHex(...interpolateColor(hexToRgb(f.color_hex), [255, 255, 255], 0.7));
    });
    if (window.HistHexcolour?.map) window.HistHexcolour = window.HistHexcolour.map(h => varyHexColor(h, 0.05));
    window._colorVariationsApplied = true;
  }

  function getTopCandidates(limit = 5) {
    let tot = 0, cands = campaignTrail_temp.final_overall_results.map(r => {
      tot += r.popular_votes;
      return { pk: r.candidate, candidate: campaignTrail_temp.candidate_json.find(c => c.pk === r.candidate), electoral_votes: r.electoral_votes, popular_votes: r.popular_votes };
    }).filter(c => c.candidate);
    const win = cands.filter(c => c.electoral_votes > 0).sort((a, b) => b.electoral_votes !== a.electoral_votes ? b.electoral_votes - a.electoral_votes : b.popular_votes - a.popular_votes);
    return win.length ? win.slice(0, limit) : cands.filter(c => c.popular_votes / tot > 0.05).sort((a, b) => b.popular_votes - a.popular_votes).slice(0, limit);
  }

  function getSenateRaceData() {
    const d = window.campaignTrail_temp?.__congress2012?.senateDetails?.byState;
    if (!d) return null;
    const m = new Map((window.campaignTrail_temp.states_json || []).map(s => [s.fields.name, s.fields.abbr]));
    const out = {};
    for (const n in d) {
      const abbr = m.get(n);
      if (!abbr) continue;
      let dem = 0, rep = 0, trd = 0;
      d[n].results.forEach(c => { const p = c.party.toLowerCase(); if (p.includes('dem')) dem += c.pct; else if (p.includes('rep')) rep += c.pct; else trd += c.pct; });
      out[abbr] = { dem, rep, trd };
    }
    return out;
  }

  function getHouseCompositionData() {
    const E = window.campaignTrail_temp || window.e;
    const con = E.__congress2012;
    if (!con?.house) return { _totals: { dem: 0, rep: 0, ind: 0, total: 435 } };
    const tDem = con.house.dem, pool = [];
    let dId, rId, cDem = 0;
    E.candidate_json.forEach(c => { const p = (c.fields.party || "").toLowerCase(); if (p.includes("dem")) dId = c.pk; if (p.includes("rep")) rId = c.pk; });
    (E.states_json || []).forEach(s => {
      const abbr = s.fields.abbr, m = window.HOUSE_2012_DATA?.[abbr] || { seats: 0, bias: 0 };
      if (m.seats === 0) return;
      const res = E.final_state_results.find(r => r.state === s.pk);
      const dV = res?.result.find(r => r.candidate === dId)?.percent || 0.5, rV = res?.result.find(r => r.candidate === rId)?.percent || 0.5;
      const p = dV / (dV + rV || 1), iS = (abbr === "OH" && rV < 0.46) ? 1 : 0;
      let dS = Math.round((m.seats - iS) * Math.max(0, Math.min(1, p + m.bias)));
      pool.push({ abbr, seats: m.seats, iS, dS, p, bias: m.bias, score: p + m.bias });
      cDem += dS;
    });
    for (let safe = 0; cDem !== tDem && safe < 1000; safe++) {
      const step = tDem > cDem ? 1 : -1;
      pool.sort((a, b) => step === 1 ? b.score - a.score : a.score - b.score);
      for (const s of pool) {
        if (step === 1 && s.dS < s.seats - s.iS) { s.dS++; cDem++; break; }
        if (step === -1 && s.dS > 0) { s.dS--; cDem--; break; }
      }
    }
    const out = { _totals: { dem: tDem, rep: 435 - tDem - (con.house.ind || 0), ind: con.house.ind || 0, total: 435 } };
    pool.forEach(s => {
      const rS = s.seats - s.iS - s.dS, dPct = (s.dS / s.seats) * 100, rPct = (rS / s.seats) * 100;
      let c = "#E6E6E6";
      if (s.iS > 0 && s.abbr === "OH") c = "#FFDE3A";
      else if (dPct > 50) c = dPct >= 100 ? "#0000AA" : dPct >= 80 ? "#2b6cb8" : dPct >= 70 ? "#0487E6" : dPct >= 60 ? "#3A9FE0" : "#9DCDF3";
      else if (rPct > 50) c = rPct >= 100 ? "#880000" : rPct >= 80 ? "#c12525" : rPct >= 70 ? "#DD2929" : rPct >= 60 ? "#FF3333" : "#FF9999";
      else if (dPct === 50 && rPct === 50) c = "#D896FF";
      out[s.abbr] = { demSeats: s.dS, repSeats: rS, indSeats: s.iS, seats: s.seats, color: c, demShare: s.p };
    });
    return out;
  }

  function prepareStyles() {
    if (Object.keys(styleCache).length > 0) return;
    applyColorVariations();
    analyzePerformanceData();
    const tChange = getTurnoutChangeData();
    styleCache = { solid: {}, margins: {}, candidate_strength: {}, competitiveness: {}, turnout_change: {}, vote_share: {}, issue_stance: {}, issue_weight: {}, candidate_issue_alignment: {}, tipping_point: {}, coalition_builder: {}, candidate_combiner: {}, senate_races: {}, house_composition: {} };
    if (!getActiveCandidates().length) return;

    const sD = getSenateRaceData();
    if (sD) Object.keys(sD).forEach(abbr => {
      const r = sD[abbr];
      let winC = "#C9C9C9", m = 0;
      if (r.dem > r.rep && r.dem > (r.trd || 0)) { winC = "#0487E6"; m = r.dem - Math.max(r.rep, r.trd || 0); }
      else if (r.rep > r.dem && r.rep > (r.trd || 0)) { winC = "#DD2929"; m = r.rep - Math.max(r.dem, r.trd || 0); }
      else if ((r.trd || 0) > 0) { winC = "#FFDE3A"; m = r.trd - Math.max(r.dem, r.rep); }
      const hm = blendMarginColor(winC, m), hg = (winC === "#C9C9C9") ? "#CCCCCC" : (
        ['D','R','I'][['#0487E6','#DD2929','#FFDE3A'].indexOf(winC)] === SENATE_INCUMBENT_PARTIES[abbr]
          ? {'D':'#92C5DE','R':'#F48882','I':'#999999'} : {'D':'#0671B0','R':'#CA0120','I':'#666666'}
      )[['D','R','I'][['#0487E6','#DD2929','#FFDE3A'].indexOf(winC)]];
      styleCache.senate_races[abbr] = { solidFill: winC, solidHoverFill: darkenColor(winC), marginFill: hm, marginHoverFill: darkenColor(hm), holdsGainsFill: hg, holdsGainsHoverFill: darkenColor(hg) };
    });

    const hD = getHouseCompositionData();
    Object.keys(hD).forEach(a => { if (a !== '_totals') styleCache.house_composition[a] = { fill: hD[a].color, hoverFill: hD[a].color }; });

    campaignTrail_temp.final_state_results.forEach(sr => {
      const abbr = sr.abbr, id = sr.state;
      stateDataCache[abbr] = { id, results: sr.result, turnoutChange: tChange[id] || 0 };
      if (sr.result_time <= 500 && sr.result.length) {
        const winId = sr.result[0].candidate, win = getActiveCandidates().find(c => c.pk === winId);
        if (win) {
          const m = sr.result.length >= 2 ? sr.result[0].percent - sr.result[1].percent : 1;
          const mc = blendMarginColor(win.fields.color_hex, m);
          styleCache.solid[abbr] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) };
          styleCache.margins[abbr] = { fill: mc, hoverFill: darkenColor(mc) };
          const cc = getCompetitivenessColor(m);
          styleCache.competitiveness[abbr] = { fill: cc, hoverFill: darkenColor(cc) };
          const tc = getTurnoutChangeColor(tChange[id] || 0);
          styleCache.turnout_change[abbr] = { fill: tc, hoverFill: darkenColor(tc) };
          const vc = blendVoteShareColor(win.fields.color_hex, sr.result[0].percent);
          styleCache.vote_share[abbr] = { fill: vc, hoverFill: darkenColor(vc) };

          if (campaignTrail_temp.issues_json && campaignTrail_temp.state_issue_score_json) {
            styleCache.issue_stance[abbr] = { stanceValues: [] }; styleCache.issue_weight[abbr] = {}; styleCache.candidate_issue_alignment[abbr] = {};
            campaignTrail_temp.issues_json.forEach((iss, iIdx) => {
              const sid = campaignTrail_temp.state_issue_score_json.find(si => si.fields.state === id && si.fields.issue === iss.pk);
              if (sid) {
                const ss = sid.fields.state_issue_score, w = sid.fields.weight, sc = getIssueStanceColor(ss);
                styleCache.issue_stance[abbr][iIdx] = { fill: sc, hoverFill: darkenColor(sc), stanceValue: ss };
                styleCache.issue_stance[abbr].stanceValues.push(ss);
                const wc = getIssueWeightColor(w, iIdx);
                styleCache.issue_weight[abbr][iIdx] = { fill: wc, hoverFill: darkenColor(wc) };
                styleCache.candidate_issue_alignment[abbr][iIdx] = {};
                getActiveCandidates().forEach((cand, cIdx) => {
                  const cid = campaignTrail_temp.candidate_issue_score_json?.find(ci => ci.fields.candidate === cand.pk && ci.fields.issue === iss.pk);
                  const alignC = cid ? getCandidateIssueAlignment(ss, cid.fields.issue_score) : "#C9C9C9";
                  styleCache.candidate_issue_alignment[abbr][iIdx][cIdx] = { fill: alignC, hoverFill: darkenColor(alignC), alignment: cid ? Math.abs(ss - cid.fields.issue_score) : 999 };
                });
              }
            });
            if (styleCache.issue_stance[abbr].stanceValues.length) {
              const avg = styleCache.issue_stance[abbr].stanceValues.reduce((a, b) => a + b, 0) / styleCache.issue_stance[abbr].stanceValues.length;
              const ac = getIssueStanceColor(avg);
              styleCache.issue_stance[abbr].average = { fill: ac, hoverFill: darkenColor(ac), stanceValue: avg };
              styleCache.candidate_issue_alignment[abbr].average = {};
              getActiveCandidates().forEach((cand, cIdx) => {
                let t = 0, c = 0;
                campaignTrail_temp.issues_json.forEach(iss => {
                  const cid = campaignTrail_temp.candidate_issue_score_json?.find(ci => ci.fields.candidate === cand.pk && ci.fields.issue === iss.pk);
                  if (cid) { t += cid.fields.issue_score; c++; }
                });
                const cavg = c > 0 ? t / c : 0;
                const alignC = c > 0 ? getCandidateIssueAlignment(avg, cavg) : "#C9C9C9";
                styleCache.candidate_issue_alignment[abbr].average[cIdx] = { fill: alignC, hoverFill: darkenColor(alignC), alignment: c > 0 ? Math.abs(avg - cavg) : 999 };
              });
            }
          }

          styleCache.tipping_point[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
          styleCache.coalition_builder[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
          styleCache.candidate_strength[abbr] = {};
          const tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
          getActiveCandidates().forEach((cand, idx) => {
            const cr = sr.result.find(r => r.candidate === cand.pk), cd = candidateMaxPercentages[cand.pk];
            const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === cand.pk);
            const nAvg = nr && tot > 0 ? nr.popular_votes / tot : 0;
            if (cr) {
              const pc = blendPerformanceColor(cand.fields.color_hex, cr.percent, cd);
              const rpc = blendRelativePerformanceColor(cand.fields.color_hex, cr.percent - nAvg, nAvg);
              styleCache.candidate_strength[abbr][idx] = { fill: pc, hoverFill: darkenColor(pc), relativeFill: rpc, relativeHoverFill: darkenColor(rpc) };
            } else styleCache.candidate_strength[abbr][idx] = { fill: "#EEEEEE", hoverFill: "#DDDDDD", relativeFill: "#EEEEEE", relativeHoverFill: "#DDDDDD" };
          });
        }
      } else {
        ['solid', 'margins', 'competitiveness', 'turnout_change', 'vote_share', 'coalition_builder'].forEach(k => styleCache[k][abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" });
        styleCache.candidate_strength[abbr] = {}; getActiveCandidates().forEach((_, i) => styleCache.candidate_strength[abbr][i] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" });
      }
      styleCache.candidate_combiner[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
    });
  }

  function processStateUpdateQueue() {
    if (!stateUpdateQueue.length) return;
    if (window._isExporting) {
        stateUpdateQueue.forEach(u => u.shape.attr('fill', u.fill));
        stateUpdateQueue.length = 0;
        return;
    }
    if (animationFrameRequested) return;
    animationFrameRequested = true;
    requestAnimationFrame(() => {
      stateUpdateQueue.forEach(u => {
        u.shape.attr('fill', u.fill);
        if (typeof u.shape.data === 'function') { u.shape.data('originalFill', u.fill); u.shape.data('hoverFill', u.hoverFill); }
      });
      stateUpdateQueue.length = 0; animationFrameRequested = false;
    });
  }

  function calculateTippingPointPath() {
    const cand = getActiveCandidates()[selectedCandidateIndex];
    if (!cand) return null;
    const thresh = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    const cEV = campaignTrail_temp.final_overall_results.find(r => r.candidate === cand.pk)?.electoral_votes || 0;
    if (cEV >= thresh) return null;
    const needed = thresh - cEV;
    const avail = campaignTrail_temp.final_state_results.filter(sr => sr.result_time <= 500 && sr.result.length >= 2 && sr.result[0].candidate !== cand.pk).map(sr => {
      const st = campaignTrail_temp.states_json.find(s => s.pk === sr.state);
      const def = sr.result[0].percent - (sr.result.find(r => r.candidate === cand.pk)?.percent || 0);
      return st ? { abbr: sr.abbr, stateId: sr.state, electoralVotes: st.fields.electoral_votes, deficit: def } : null;
    }).filter(Boolean).sort((a, b) => a.deficit - b.deficit);

    let run = 0, path = [], tip = null;
    for (const s of avail) {
      if (run >= needed) break;
      s.pathPosition = path.length + 1; s.isRequired = true; path.push(s); run += s.electoralVotes;
      if (run >= needed && !tip) tip = s.abbr;
    }
    return { candidate: cand, path, currentEVs: cEV, neededEVs: needed, totalPathEVs: run, tippingPointState: tip };
  }

  function getTippingPointColor(pos, req, def, len, hex) {
    const [r, g, b] = hexToRgb(hex);
    const p = r > Math.max(g, b) + 50 ? ["#8B0000", "#B22222", "#DC143C", "#FF4500", "#FF6347", "#FFA500", "#FFD700"] :
            b > Math.max(r, g) + 50 ? ["#000080", "#0000CD", "#4169E1", "#6A5ACD", "#8A2BE2", "#DA70D6", "#DDA0DD"] :
            g > Math.max(r, b) + 50 ? ["#006400", "#228B22", "#32CD32", "#00CED1", "#40E0D0", "#48D1CC", "#AFEEEE"] :
            ["#4B0082", "#800080", "#9932CC", "#BA55D3", "#DA70D6", "#DDA0DD", "#E6E6FA"];
    let idx = len <= 5 ? Math.min(pos - 1, 4) : len <= 10 ? Math.min(Math.floor((pos - 1) * (6 / (len - 1))), 6) :
            pos <= 3 ? pos - 1 : pos <= Math.ceil(len * 0.3) ? 3 : pos <= Math.ceil(len * 0.6) ? 4 : pos <= Math.ceil(len * 0.8) ? 5 : 6;
    return p[idx];
  }

  function updateMapStyles() {
    const map = $('#map_container').data('plugin-usmap');
    if (!map?.stateShapes) return;
    let s = {};
    const cands = getActiveCandidates();
    switch (currentMode) {
      case VISUALIZATION_MODES.MARGINS: s = styleCache.margins; break;
      case VISUALIZATION_MODES.CANDIDATE_STRENGTH:
        for (const a in styleCache.candidate_strength) {
          const d = styleCache.candidate_strength[a][selectedCandidateIndex];
          s[a] = d ? { fill: candidatePerformanceMode === 'relative' ? d.relativeFill : d.fill, hoverFill: candidatePerformanceMode === 'relative' ? d.relativeHoverFill : d.hoverFill } : { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
        } break;
      case VISUALIZATION_MODES.COMPETITIVENESS: s = styleCache.competitiveness; break;
      case VISUALIZATION_MODES.TURNOUT_CHANGE: s = styleCache.turnout_change; break;
      case VISUALIZATION_MODES.VOTE_SHARE: s = styleCache.vote_share; break;
      case VISUALIZATION_MODES.ISSUE_STANCE:
        for (const a in styleCache.issue_stance) s[a] = styleCache.issue_stance[a][showAverageIssueStance ? 'average' : selectedIssueIndex] || { fill: "#EEEEEE", hoverFill: "#DDDDDD" }; break;
      case VISUALIZATION_MODES.ISSUE_WEIGHT:
        for (const a in styleCache.issue_weight) s[a] = showAverageIssueStance ? { fill: "#C9C9C9", hoverFill: "#AAAAAA" } : (styleCache.issue_weight[a][selectedIssueIndex] || { fill: "#EEEEEE", hoverFill: "#DDDDDD" }); break;
      case VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT:
        for (const a in styleCache.candidate_issue_alignment) {
          if (alignmentComparisonMode === 'comparison') {
            let bA = 999, bC = -1, bHex = "#EEEEEE";
            selectedComparisonCandidates.forEach(i => {
              const d = styleCache.candidate_issue_alignment[a]?.[showAverageIssueStance ? 'average' : selectedIssueIndex]?.[i];
              if (d && d.alignment < bA) { bA = d.alignment; bC = i; bHex = cands[i].fields.color_hex; }
            });
            if (bC !== -1) {
              const c = rgbToHex(...interpolateColor(hexToRgb(bHex), [255, 255, 255], 0.1 + Math.min(bA / 2.0, 1.0) * 0.8));
              s[a] = { fill: c, hoverFill: darkenColor(c) };
            } else s[a] = { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
          } else {
            const d = styleCache.candidate_issue_alignment[a]?.[showAverageIssueStance ? 'average' : selectedIssueIndex]?.[selectedAlignmentCandidateIndex];
            s[a] = d && d.alignment < 999 ? d : { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
          }
        } break;
      case VISUALIZATION_MODES.TIPPING_POINT:
        const tp = calculateTippingPointPath();
        for (const a in styleCache.tipping_point) s[a] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" };
        if (tp) {
          campaignTrail_temp.final_state_results.forEach(r => { if (r.result_time <= 500 && r.result[0]?.candidate === tp.candidate.pk) s[r.abbr] = { fill: tp.candidate.fields.color_hex, hoverFill: darkenColor(tp.candidate.fields.color_hex) }; });
          tp.path.forEach(st => { const c = getTippingPointColor(st.pathPosition, st.isRequired, st.deficit, tp.path.length, tp.candidate.fields.color_hex); if (c) s[st.abbr] = { fill: c, hoverFill: darkenColor(c) }; });
        } else s = styleCache.solid; break;
      case VISUALIZATION_MODES.COALITION_BUILDER:
        coalitionResults = calculateCoalitionResults(coalitionCandidateIndex, coalitionVoteShare);
        for (const a in coalitionResults.states) {
          const d = coalitionResults.states[a], win = cands.find(c => c.pk === d.newWinner);
          if (win) {
            const m = d.newResults.length >= 2 ? d.newResults[0].percent - d.newResults[1].percent : d.newResults[0].percent;
            if (coalitionMode === 'solid') s[a] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) };
            else if (coalitionMode === 'margins') { const mc = blendMarginColor(win.fields.color_hex, m); s[a] = { fill: mc, hoverFill: darkenColor(mc) }; }
            else { const t = cands[coalitionCandidateIndex], tr = d.newResults.find(r => r.candidate === t.pk), pc = blendPerformanceColor(t.fields.color_hex, tr ? tr.percent : 0, candidateMaxPercentages[t.pk]); s[a] = { fill: pc, hoverFill: darkenColor(pc) }; }
          } else s[a] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" };
        } break;
      case VISUALIZATION_MODES.CANDIDATE_COMBINER:
        if (headToHeadMode) {
          headToHeadResults = calculateHeadToHeadResults(headToHeadTeam1Index1, headToHeadTeam1Index2, headToHeadTeam2Index1, headToHeadTeam2Index2);
          campaignTrail_temp.final_state_results.forEach(r => {
            const d = headToHeadResults.states[r.abbr];
            if (d) { const c = blendMarginColor(cands[d.team1Wins ? headToHeadTeam1Index1 : headToHeadTeam2Index1].fields.color_hex, d.margin); s[r.abbr] = { fill: c, hoverFill: darkenColor(c) }; }
            else s[r.abbr] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" };
          });
        } else {
          combinerResults = calculateCombinerResults(combinedCandidateIndex1, combinedCandidateIndex2, combinedCandidateIndex3);
          campaignTrail_temp.final_state_results.forEach(r => {
            const d = combinerResults.states[r.abbr];
            if (d?.newWinner) { const win = cands.find(c => c.pk === d.newWinner); if (win) { const mc = blendMarginColor(win.fields.color_hex, d.projectedMargin); s[r.abbr] = { fill: mc, hoverFill: darkenColor(mc) }; } }
            else { const win = cands.find(c => c.pk === r.result[0]?.candidate); if (win) s[r.abbr] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) }; }
          });
        } break;
      case VISUALIZATION_MODES.SENATE_RACES:
        const sm = window.currentSenateMode || 'solid';
        for (const a in styleCache.senate_races) {
          const d = styleCache.senate_races[a];
          s[a] = sm === 'margins' ? { fill: d.marginFill, hoverFill: d.marginHoverFill } : sm === 'holds_gains' ? { fill: d.holdsGainsFill, hoverFill: d.holdsGainsHoverFill } : { fill: d.solidFill, hoverFill: d.solidHoverFill };
        }
        for (const a in styleCache.solid) if (!s[a]) s[a] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" }; break;
      case VISUALIZATION_MODES.HOUSE_COMPOSITION: s = styleCache.house_composition; break;
      default: s = styleCache.solid;
    }

    stateUpdateQueue.length = 0;
    for (const a in s) if (map.stateShapes[a]) stateUpdateQueue.push({ shape: map.stateShapes[a], fill: s[a]?.fill || "#C9C9C9", hoverFill: s[a]?.hoverFill || darkenColor(s[a]?.fill || "#C9C9C9") });
    processStateUpdateQueue();
  }

  function createSolidLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Winner' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const items = getTopCandidates().map(c => ({
      color: c.candidate.fields.color_hex,
      label: c.candidate.fields.last_name
    }));
    f.appendChild(makeLegendTable(items));
    return cr('div', {}, {}, [f]);
  }

  function createMarginLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Margin of victory' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    const ranges = [{ l: ">15% (Safe)", m: 0.20 }, { l: "10-15% (Solid)", m: 0.12 }, { l: "5-10% (Likely)", m: 0.07 }, { l: "1-5% (Lean)", m: 0.03 }, { l: "<1% (Tossup)", m: 0.005 }];
    const tops = getTopCandidates();
    tops.forEach(({ candidate: c, pk }, idx) => {
      const nr = t.insertRow(), nc = nr.insertCell(); nc.colSpan = 2; nc.style.padding = '5px 3px';
      nc.appendChild(cr('span', {}, { display: 'inline-block', width: '12px', height: '12px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999', verticalAlign: 'bottom' }));
      nc.appendChild(document.createTextNode(c.fields.last_name)); nc.style.fontWeight = 'bold';
      ranges.forEach(r => {
        const row = t.insertRow(), cc = row.insertCell(); Object.assign(cc.style, { width: '14px', height: '12px', backgroundColor: blendMarginColor(c.fields.color_hex, r.m), border: '1px solid #ddd' });
        const lc = row.insertCell(); lc.textContent = r.l; Object.assign(lc.style, { paddingLeft: '6px', fontSize: '10px' });
      });
      if (idx !== tops.length - 1) { const sr = t.insertRow(), sc = sr.insertCell(); sc.colSpan = 2; sc.style.height = '5px'; }
    });
    f.appendChild(t);
    return cr('div', {}, { paddingRight: '5px' }, [f]);
  }

  function createPerformanceLegend(cIdx) {
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    const d = candidateMaxPercentages[c.pk]; if (!d) return null;
    const th = getPerformanceThresholds(c.pk), f = document.createDocumentFragment(), fmt = v => v >= 0.01 ? Math.round(v * 100) + '%' : (v * 100).toFixed(1) + '%';
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} performance` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: `Best: ${fmt(d.max)} | Avg: ${fmt(d.avg)}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(cr('div', { textContent: 'Darker = higher performance | Lighter = lower performance' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#777', fontStyle: 'italic' }));
    const t = makeLegendTable(th.map((v, i) => ({
      color: blendPerformanceColor(c.fields.color_hex, i === 0 ? v : i === th.length - 1 ? v * 0.5 : (v + th[i - 1]) / 2, d),
      label: i === 0 ? `${fmt(v)}+` : i === th.length - 1 ? `Up to ${fmt(th[i - 1])}` : `${fmt(v)} - ${fmt(th[i - 1])}`
    })));
    f.appendChild(t);
    const dcRes = campaignTrail_temp.final_state_results.find(r => r.abbr === "DC")?.result.find(r => r.candidate === c.pk);
    if (dcRes) f.appendChild(cr('div', { textContent: `DC is ignored (${(dcRes.percent * 100).toFixed(1)}%)` }, { fontSize: '9px', marginTop: '5px', textAlign: 'center', color: '#777', fontStyle: 'italic' }));
    return cr('div', {}, {}, [f]);
  }

  function createRelativePerformanceLegend(cIdx) {
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} vs National average` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === c.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
    const avg = nr && tot > 0 ? nr.popular_votes / tot : 0;
    f.appendChild(cr('div', { textContent: `National average: ${(avg * 100).toFixed(1)}%` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    let b = -1, w = 1, bS = '', wS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const cr = r.result.find(x => x.candidate === c.pk);
      if (cr) { const rel = cr.percent - avg; if (rel > b) { b = rel; bS = r.abbr; } if (rel < w) { w = rel; wS = r.abbr; } }
    });
    f.appendChild(cr('div', { textContent: `Best: ${bS} (+${(b * 100).toFixed(1)}%) | Worst: ${wS} (${(w * 100).toFixed(1)}%)` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#666' }));
    const ranges = avg < 0.10 ? [
      { l: "2x+ national avg", r: avg * 2.0 }, { l: "1.5-2x national", r: avg * 0.75 }, { l: "1.2-1.5x national", r: avg * 0.35 },
      { l: "0.8-1.2x national", r: 0 }, { l: "0.5-0.8x national", r: -avg * 0.4 }, { l: "0.2-0.5x national", r: -avg * 0.7 }, { l: "<0.2x national", r: -avg * 0.9 }
    ] : [
      { l: "+15%+", r: 0.18 }, { l: "+10 to +15%", r: 0.125 }, { l: "+5 to +10% ", r: 0.075 }, { l: "+2 to +5%", r: 0.035 },
      { l: "-2 to +2%", r: 0 }, { l: "-2 to -5%", r: -0.035 }, { l: "-5 to -10%", r: -0.075 }, { l: "-10 to -15%", r: -0.125 }, { l: "-15%+", r: -0.18 }
    ];
    f.appendChild(makeLegendTable(ranges.map(r => ({ color: blendRelativePerformanceColor(c.fields.color_hex, r.r, avg), label: r.l }))));
    return cr('div', {}, {}, [f]);
  }

  function createCompetitivenessLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Race competitiveness' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let mC = { state: '', m: 1 }, lC = { state: '', m: 0 };
    campaignTrail_temp.final_state_results.forEach(r => {
      if (r.result_time <= 500 && r.result.length >= 2) {
        const m = r.result[0].percent - r.result[1].percent;
        if (m < mC.m) mC = { state: r.abbr, m };
        if (m > lC.m) lC = { state: r.abbr, m };
      }
    });
    f.appendChild(cr('div', { textContent: `Most competitive: ${mC.state} | Least: ${lC.state}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([
      { color: "#FF0000", label: "<1% (Tossup)" }, { color: "#FF3300", label: "1-2.5% (Very Close)" }, { color: "#FF6600", label: "2.5-5% (Close)" },
      { color: "#FF9900", label: "5-7.5% (Lean)" }, { color: "#FFCC00", label: "7.5-10% (Likely)" }, { color: "#FFFF00", label: "10-15% (Safe)" },
      { color: "#AADD00", label: "15-20% (Very Safe)" }, { color: "#55BB00", label: "20-30% (Solid)" }, { color: "#0000FF", label: ">30% (Landslide)" }
    ]));
    return cr('div', {}, {}, [f]);
  }

  function createTurnoutChangeLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Turnout change' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: campaignTrail_temp.TurnoutSystem ? '(% change from baseline turnout)' : '(estimated from results)' }, { fontSize: '9px', marginBottom: '5px', color: '#777', textAlign: 'center' }));
    f.appendChild(makeLegendTable([
      { color: "#006400", label: ">10% (Major increase)" }, { color: "#228B22", label: "7.5-10% (Large increase)" }, { color: "#2E8B57", label: "5-7.5% (Significant)" },
      { color: "#3CB371", label: "2.5-5% (Moderate)" }, { color: "#90EE90", label: "1-2.5% (Minor increase)" }, { color: "#F5F5F5", label: "±1% (Minimal change)" },
      { color: "#FFA07A", label: "-1 to -2.5% (Minor drop)" }, { color: "#FF6347", label: "-2.5 to -5% (Moderate)" }, { color: "#FF0000", label: "-5 to -7.5% (Significant)" },
      { color: "#B22222", label: "-7.5 to -10% (Large drop)" }, { color: "#8B0000", label: ">10% (Major decrease)" }
    ]));
    return cr('div', {}, {}, [f]);
  }

  function createCoalitionBuilderLegend() {
    if (!coalitionResults?.states) return null;
    const c = getActiveCandidates()[coalitionCandidateIndex]; if (!c) return null;
    const f = document.createDocumentFragment();
    const oCnt = coalitionResults.overrideCount || 0;
    const nTxt = oCnt > 0 ? `Natl: ${(coalitionResults.newNatPct * 100).toFixed(1)}% (${oCnt} override${oCnt > 1 ? 's' : ''})` : `Natl: ${Math.round(coalitionVoteShare * 100)}%`;
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} coalition - ${nTxt}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));

    const tEV = coalitionResults.totalElectoralVotes, win = tEV >= (campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270);
    let fS = 0, lS = 0, fmt = v => v >= 0.01 ? Math.round(v * 100) + '%' : (v * 100).toFixed(1) + '%';
    for (const a in coalitionResults.states) {
      const d = coalitionResults.states[a], oW = campaignTrail_temp.final_state_results.find(r => r.abbr === a)?.result[0]?.candidate;
      if (d.wouldWin && oW !== c.pk) fS++; else if (!d.wouldWin && oW === c.pk) lS++;
    }
    f.appendChild(cr('div', { textContent: `Electoral votes: ${tEV}/${campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270}${fS > 0 ? ` | Flipped: ${fS}` : ''}${lS > 0 ? ` | Lost: ${lS}` : ''}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: win ? '#006400' : '#8B0000', fontWeight: 'bold' }));
    const net = Object.values(coalitionResults.states).filter(s => s.wouldWin).length - campaignTrail_temp.final_state_results.filter(r => r.result_time <= 500 && r.result[0]?.candidate === c.pk).length;
    f.appendChild(cr('div', { textContent: net > 0 ? `Flips ${net} states from current results` : net < 0 ? `Loses ${Math.abs(net)} currently won states` : 'Same states as current results' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));

    if (coalitionMode === 'performance') {
      const pVs = Object.values(coalitionResults.states).map(s => s.newVoteShare);
      const cD = { max: Math.max(...pVs), min: Math.min(...pVs), avg: pVs.reduce((a, b) => a + b, 0) / pVs.length, p10: calculatePercentile(pVs, 10), p90: calculatePercentile(pVs, 90), percentiles: pVs.sort((a, b) => a - b) };
      const th = getCoalitionPerformanceThresholds(cD);
      f.appendChild(cr('div', { textContent: `Coalition best: ${fmt(cD.max)} | Avg: ${fmt(cD.avg)}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
      f.appendChild(makeLegendTable(th.map((v, i) => ({ color: blendPerformanceColor(c.fields.color_hex, v, cD), label: i === 0 ? `${fmt(v)}+` : i === th.length - 1 ? `Up to ${fmt(v)}` : `${fmt(v)} - ${fmt(th[i - 1])}` }))));
    } else if (coalitionMode === 'solid') {
      f.appendChild(makeLegendTable([{ color: c.fields.color_hex, label: `${c.fields.last_name} wins` }]));
    } else {
      f.appendChild(makeLegendTable([
        { color: blendMarginColor(c.fields.color_hex, 0.20), label: ">15% (Safe)" }, { color: blendMarginColor(c.fields.color_hex, 0.12), label: "10-15% (Solid)" },
        { color: blendMarginColor(c.fields.color_hex, 0.07), label: "5-10% (Likely)" }, { color: blendMarginColor(c.fields.color_hex, 0.03), label: "1-5% (Lean)" },
        { color: blendMarginColor(c.fields.color_hex, 0.005), label: "<1% (Tossup)" }, { color: "#E0E0E0", label: "Does not win" }
      ]));
    }
    return cr('div', {}, {}, [f]);
  }

  function createVoteShareLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Winner vote share' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let tV = 0, cV = 0, wW = { s: 1.0, st: '' };
    const cvs = {};
    campaignTrail_temp.final_state_results.forEach(r => {
      if (r.result_time <= 500 && r.result.length > 0) {
        const v = r.result[0].percent, c = r.result[0].candidate;
        tV += v; cV++;
        if (v < wW.s) wW = { s: v, st: r.abbr };
        (cvs[c] = cvs[c] || []).push(v);
      }
    });
    f.appendChild(cr('div', { textContent: cV > 0 ? `Average winner share: ${Math.round(tV / cV * 100)}% | Weakest win: ${wW.st} (${Math.round(wW.s * 100)}%)` : 'No results' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    const ranges = [{ min: 0.9, max: 1, l: "90-100%", m: 0.95 }, { min: 0.8, max: 0.9, l: "80-90%", m: 0.85 }, { min: 0.7, max: 0.8, l: "70-80%", m: 0.75 }, { min: 0.6, max: 0.7, l: "60-70%", m: 0.65 }, { min: 0.5, max: 0.6, l: "50-60%", m: 0.55 }, { min: 0.4, max: 0.5, l: "40-50%", m: 0.45 }, { min: 0.3, max: 0.4, l: "30-40%", m: 0.35 }, { min: 0.2, max: 0.3, l: "20-30%", m: 0.25 }, { min: 0.1, max: 0.2, l: "10-20%", m: 0.15 }, { min: 0, max: 0.1, l: "0-10%", m: 0.05 }];
    const tops = getTopCandidates();
    tops.forEach(({ candidate: c, pk }, idx) => {
      if (!cvs[pk]?.length) return;
      const nr = t.insertRow(), nc = nr.insertCell(); nc.colSpan = 2; nc.style.padding = '4px 0 2px';
      nc.appendChild(cr('span', {}, { display: 'inline-block', width: '12px', height: '12px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999', verticalAlign: 'bottom' }));
      nc.appendChild(document.createTextNode(c.fields.last_name)); nc.style.fontWeight = 'bold';
      ranges.filter(r => cvs[pk].some(s => r.max === 1 ? s >= r.min : s >= r.min && s < r.max)).forEach(r => {
        const row = t.insertRow(), cc = row.insertCell(); Object.assign(cc.style, { width: '14px', height: '12px', backgroundColor: blendVoteShareColor(c.fields.color_hex, r.m), border: '1px solid #ddd' });
        const lc = row.insertCell(); lc.textContent = r.l; Object.assign(lc.style, { paddingLeft: '6px', fontSize: '10px' });
      });
      if (idx !== tops.length - 1) { const sr = t.insertRow(), sc = sr.insertCell(); sc.colSpan = 2; sc.style.height = '5px'; }
    });
    f.appendChild(t);
    return cr('div', {}, { paddingRight: '5px' }, [f]);
  }

  function getLegendNode(mode) {
    const lFn = {
      [VISUALIZATION_MODES.SOLID]: createSolidLegend,
      [VISUALIZATION_MODES.MARGINS]: createMarginLegend,
      [VISUALIZATION_MODES.CANDIDATE_STRENGTH]: () => candidatePerformanceMode === 'relative' ? createRelativePerformanceLegend(selectedCandidateIndex) : createPerformanceLegend(selectedCandidateIndex),
      [VISUALIZATION_MODES.COMPETITIVENESS]: createCompetitivenessLegend,
      [VISUALIZATION_MODES.TURNOUT_CHANGE]: createTurnoutChangeLegend,
      [VISUALIZATION_MODES.VOTE_SHARE]: createVoteShareLegend,
      [VISUALIZATION_MODES.ISSUE_STANCE]: () => createIssueStanceLegend(selectedIssueIndex),
      [VISUALIZATION_MODES.ISSUE_WEIGHT]: () => createIssueWeightLegend(selectedIssueIndex),
      [VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT]: () => alignmentComparisonMode === 'comparison' ? createComparisonAlignmentLegend(selectedIssueIndex) : createCandidateIssueAlignmentLegend(selectedIssueIndex, selectedAlignmentCandidateIndex),
      [VISUALIZATION_MODES.COALITION_BUILDER]: createCoalitionBuilderLegend,
      [VISUALIZATION_MODES.CANDIDATE_COMBINER]: () => headToHeadMode ? createHeadToHeadLegend() : createCandidateCombinerLegend(),
      [VISUALIZATION_MODES.TIPPING_POINT]: createTippingPointLegend,
      [VISUALIZATION_MODES.SENATE_RACES]: createSenateRacesLegend,
      [VISUALIZATION_MODES.HOUSE_COMPOSITION]: createHouseCompositionLegend
    }[mode];
    return lFn ? lFn() : null;
  }

  function openExportDialog() {
    if (document.getElementById('export_modal')) return;

    const modal = cr('div', { id: 'export_modal' }, { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', zIndex: '10005', width: '300px' });
    modal.appendChild(cr('h3', { textContent: 'Export map(s)' }, { marginTop: '0', textAlign: 'center', fontFamily: 'sans-serif' }));
    modal.appendChild(cr('p', { textContent: 'Select map modes to combine into a single image grid:' }, { fontSize: '13px', color: '#555', marginBottom: '10px', fontFamily: 'sans-serif' }));

    const opts = [
      { v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Margin of victory' },
      { v: 'vote_share', t: 'Winner vote share' }, { v: 'candidate_strength', t: 'Candidate performance' },
      { v: 'competitiveness', t: 'Race competitiveness' }, { v: 'turnout_change', t: 'Turnout change' }
    ];

    const checks = [];
    opts.forEach(o => {
      const lbl = cr('label', {}, { display: 'block', marginBottom: '4px', fontSize: '13px', cursor: 'pointer', fontFamily: 'sans-serif' });
      const cb = cr('input', { type: 'checkbox', value: o.v, checked: true }, { marginRight: '6px' });
      lbl.appendChild(cb);
      lbl.appendChild(document.createTextNode(o.t));
      checks.push({ cb, ...o });
      modal.appendChild(lbl);
    });

    const btnContainer = cr('div', {}, { display: 'flex', justifyContent: 'space-between', marginTop: '15px' });
    const cancelBtn = cr('button', { textContent: 'Cancel' }, { padding: '6px 10px', cursor: 'pointer', background: '#ccc', border: 'none', borderRadius: '3px' });
    cancelBtn.addEventListener('click', () => modal.remove());

    const startBtn = cr('button', { textContent: 'Generate grid' }, { padding: '6px 10px', cursor: 'pointer', background: '#007acc', color: 'white', border: 'none', borderRadius: '3px', fontWeight: 'bold' });
    startBtn.addEventListener('click', async () => {
      const selected = checks.filter(c => c.cb.checked);
      if (!selected.length) { alert('Please select at least one map mode.'); return; }
      startBtn.textContent = 'Generating...';
      startBtn.disabled = true;
      cancelBtn.disabled = true;
      await runExport(selected);
      modal.remove();
    });

    btnContainer.appendChild(cancelBtn);
    btnContainer.appendChild(startBtn);
    modal.appendChild(btnContainer);

    document.body.appendChild(modal);
  }

  async function runExport(selectedModes) {
    if (!window.html2canvas) {
      await new Promise(res => {
        const s = document.createElement('script');
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
        s.onload = res;
        document.head.appendChild(s);
      });
    }

    const origMode = currentMode;
    const n = selectedModes.length;
    let cols = 1;
    if (n === 2 || n === 4) cols = 2;
    else if (n >= 3) cols = 3;

    const exportStage = cr('div', { id: 'export_stage' }, {
      position: 'absolute', top: '-9999px', left: '-9999px',
      display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: '30px', background: '#eaeaea', padding: '30px', zIndex: -1
    });
    document.body.appendChild(exportStage);

    window._isExporting = true;

    for (let i = 0; i < selectedModes.length; i++) {
      const mode = selectedModes[i];
      currentMode = mode.v;

      updateMapStyles();
      updateLegend();

      const cell = cr('div', {}, {
        background: 'white', padding: '20px', borderRadius: '8px',
        boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'sans-serif'
      });

      cell.appendChild(cr('h2', { textContent: mode.t }, { margin: '0 0 15px 0', fontSize: '22px', color: '#333' }));

      const row = cr('div', {}, { display: 'flex', gap: '0px', alignItems: 'center' });

      const origMap = document.getElementById('map_container');
      const cloneMap = origMap.cloneNode(true);
      cloneMap.id = '';
      Object.assign(cloneMap.style, { width: '700px', height: '450px', position: 'relative', margin: '0', padding: '0' });
      row.appendChild(cloneMap);

      const legWrap = cr('div', {}, { position: 'relative', zIndex: '100', width: '200px', background: '#fcfcfc', border: '1px solid #ddd', padding: '12px', borderRadius: '4px', boxSizing: 'border-box' });
      const spec = getLegendNode(mode.v);
      if (spec) legWrap.appendChild(spec);
      row.appendChild(legWrap);

      cell.appendChild(row);
      exportStage.appendChild(cell);
    }

    await new Promise(r => setTimeout(r, 100));

    const canvas = await html2canvas(exportStage, { scale: 2, useCORS: true, logging: false, backgroundColor: '#eaeaea' });

    const link = document.createElement('a');
    link.download = `Election_Maps_Grid_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    exportStage.remove();
    window._isExporting = false;
    currentMode = origMode;
    const sel = document.getElementById('visualization_mode');
    if (sel) sel.value = origMode;

    updateControls();
    updateMapStyles();
    updateLegend();
  }

  function updateControls() {
    let ctrl = document.getElementById('map_controls');

	if (ctrl && !document.getElementById('grid_export_btn')) {
      ctrl.remove();
      ctrl = null;
    }

    if (ctrl) {
      const t = (id, cond) => { const el = document.getElementById(id); if (el) el.style.display = cond ? 'block' : 'none'; };
      t('senate_controls_container', currentMode === VISUALIZATION_MODES.SENATE_RACES);
      t('candidate_selector_container', currentMode === VISUALIZATION_MODES.CANDIDATE_STRENGTH);
      t('coalition_controls_container', currentMode === VISUALIZATION_MODES.COALITION_BUILDER);
      t('combiner_controls_container', currentMode === VISUALIZATION_MODES.CANDIDATE_COMBINER);
      t('tipping_point_controls_container', currentMode === VISUALIZATION_MODES.TIPPING_POINT);
      const isIss = ['issue_stance', 'issue_weight', 'candidate_issue_alignment'].includes(currentMode);
      t('issue_selector_container', isIss);
      if (isIss) { t('alignment_candidate_container', currentMode === VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT); t('single_alignment_container', alignmentComparisonMode === 'single'); t('comparison_alignment_container', alignmentComparisonMode === 'comparison'); }
      const ms = document.getElementById('visualization_mode'); if (ms && ms.value !== currentMode) ms.value = currentMode;
      return;
    }

    ctrl = cr('div', { id: 'map_controls' }, { position: 'absolute', background: 'rgba(255, 255, 255, 0.92)', border: '1px solid #aaa', padding: '8px', borderRadius: '4px', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', zIndex: '1000', width: '180px' });
    const cont = document.querySelector('.container'), mapC = document.getElementById('map_container');
    const sT = document.documentElement.scrollTop || document.body.scrollTop;
    if (cont && mapC) { const cR = cont.getBoundingClientRect(), mR = mapC.getBoundingClientRect(); ctrl.style.left = Math.max(20, cR.left - 200) + 'px'; ctrl.style.top = (mR.top + sT) + 'px'; }
    else if (cont) { const cR = cont.getBoundingClientRect(); ctrl.style.left = Math.max(20, cR.left - 200) + 'px'; ctrl.style.top = Math.max(20, cR.top + sT + 200) + 'px'; }
    else { ctrl.style.top = '200px'; ctrl.style.left = '20px'; }

    const frag = document.createDocumentFragment();
    const hnd = cr('div', {}, { height: '20px', marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)', borderBottom: '1px solid #ccc', cursor: 'move', marginLeft: '-8px', marginRight: '-8px', marginTop: '-8px', borderRadius: '4px 4px 0 0' }, [cr('span', { textContent: '⋮⋮' }, { color: '#999', fontSize: '12px', letterSpacing: '2px' })]);
    frag.appendChild(hnd);

    let tO; const tU = (d = 10) => { clearTimeout(tO); tO = setTimeout(() => { updateMapStyles(); updateLegend(); }, d); };
    const sel = (id, opts, val, cb) => {
      const s = cr('select', { id }, { width: '100%', padding: '4px', marginBottom: '4px' });
      opts.forEach(o => s.appendChild(cr('option', { value: o.v, textContent: o.t, selected: o.v === val })));
      s.addEventListener('change', cb); return s;
    };

    frag.appendChild(sel('visualization_mode', [
      { v: 'solid', t: 'Solid colors' }, /*{ v: 'senate_races', t: 'Senate results' }, { v: 'house_composition', t: 'House results' },*/
      { v: 'margins', t: 'Margin of victory' }, { v: 'vote_share', t: 'Winner vote share' }, { v: 'candidate_strength', t: 'Candidate performance' },
      { v: 'competitiveness', t: 'Race competitiveness' }, { v: 'turnout_change', t: 'Turnout change' }, { v: 'tipping_point', t: 'Tipping point path' },
      { v: 'issue_stance', t: 'Issue stance' }, { v: 'issue_weight', t: 'Issue importance' }, { v: 'candidate_issue_alignment', t: 'Issue alignment' },
      { v: 'coalition_builder', t: 'Coalition builder' }, { v: 'candidate_combiner', t: 'Candidate combiner' }
    ], currentMode, function () { currentMode = this.value; updateControls(); tU(); }));

    const senDiv = cr('div', { id: 'senate_controls_container' }, { display: 'none', marginBottom: '8px' });
    senDiv.appendChild(sel('senate_mode_selector', [{ v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Show margins' }, { v: 'holds_gains', t: 'Holds & gains' }], window.currentSenateMode || 'solid', function () { window.currentSenateMode = this.value; tU(); }));
    frag.appendChild(senDiv);

    const cands = getActiveCandidates();
    const candOpts = cands.map((c, i) => ({ v: i, t: c.fields.last_name }));

    const candDiv = cr('div', { id: 'candidate_selector_container' }, { display: 'none' });
    candDiv.appendChild(sel('candidate_selector', candOpts, selectedCandidateIndex, function () { selectedCandidateIndex = parseInt(this.value); tU(); }));
    const pBtn = cr('button', { textContent: candidatePerformanceMode === 'absolute' ? 'Show relative to national' : 'Show absolute performance' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px', width: '100%', marginTop: '4px' });
    pBtn.addEventListener('click', function () { candidatePerformanceMode = candidatePerformanceMode === 'absolute' ? 'relative' : 'absolute'; this.textContent = candidatePerformanceMode === 'absolute' ? 'Show relative to national' : 'Show absolute performance'; tU(); });
    candDiv.appendChild(pBtn); frag.appendChild(candDiv);

    const coalDiv = cr('div', { id: 'coalition_controls_container' }, { display: 'none', marginBottom: '8px' });
    const cSel = sel('coalition_candidate_selector', candOpts, coalitionCandidateIndex, function () {
      coalitionCandidateIndex = parseInt(this.value);
      coalitionStateOverrides = {};
      const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === cands[coalitionCandidateIndex]?.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
      coalitionVoteShare = nr && tot > 0 ? nr.popular_votes / tot : 0.35;
      uVL(); tU();
    });

    const stateOpts = [{ v: 'National', t: 'National Swing' }];
    (campaignTrail_temp.states_json || []).sort((a,b) => a.fields.abbr.localeCompare(b.fields.abbr)).forEach(s => stateOpts.push({ v: s.fields.abbr, t: `${s.fields.abbr} - ${s.fields.name}` }));
    const stSel = sel('coalition_state_selector', stateOpts, coalitionTargetState, function() {
      coalitionTargetState = this.value; uVL();
    });

    const slLbl = cr('div', {}, { fontSize: '11px', marginBottom: '3px', textAlign: 'center' });
    const uVL = () => {
      const c = cands[coalitionCandidateIndex];
      const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === c?.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0), actNat = nr && tot > 0 ? nr.popular_votes / tot : 0.35;
      let curV, actV, pre = '';

      if (coalitionTargetState === 'National') {
        if (Math.abs(coalitionVoteShare - 0.5) < 0.01 && !window._coalitionVoteShareSet) { coalitionVoteShare = actNat; window._coalitionVoteShareSet = true; }
        curV = coalitionVoteShare; actV = actNat; pre = 'National';
      } else {
        const sr = campaignTrail_temp.final_state_results.find(r => r.abbr === coalitionTargetState);
        actV = sr ? (sr.result.find(x => x.candidate === c?.pk)?.percent || 0) : 0;
        curV = coalitionStateOverrides[coalitionTargetState] ?? coalitionResults?.states?.[coalitionTargetState]?.newVoteShare ?? actV;
        pre = coalitionTargetState;
      }

      if (vS) vS.value = curV;
      slLbl.innerHTML = `${pre} vote share: `;
      const vD = cr('span', { innerHTML: `${(curV * 100).toFixed(1)}%` }, { cursor: 'pointer', textDecoration: 'underline', color: '#0066cc' });

      vD.addEventListener('click', function (e) {
        e.stopPropagation();
        const inp = cr('input', { type: 'number', min: '0', max: '100', step: '0.1', value: (curV * 100).toFixed(1) }, { width: '50px', fontSize: '11px', textAlign: 'center', position: 'absolute', zIndex: '1001', left: this.getBoundingClientRect().left + 'px', top: this.getBoundingClientRect().top + 'px' });
        document.body.appendChild(inp); inp.focus(); inp.select(); this.style.visibility = 'hidden';
        const fin = (save) => {
          if (save) {
            let v = parseFloat(inp.value);
            if (!isNaN(v)) {
              v = Math.max(0, Math.min(100, v)) / 100;
              if (coalitionTargetState === 'National') { coalitionVoteShare = v; coalitionStateOverrides = {}; }
              else { coalitionStateOverrides[coalitionTargetState] = v; }
              if (vS) vS.value = v;
              uVL(); tU(50);
            }
          }
          vD.style.visibility = 'visible'; if (inp.parentNode) inp.parentNode.removeChild(inp);
        };
        inp.addEventListener('blur', () => fin(true)); inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') fin(true); if (ev.key === 'Escape') fin(false); });
      });
      slLbl.appendChild(vD); slLbl.appendChild(cr('span', { textContent: ` (Actual: ${(actV * 100).toFixed(1)}%)` }));
    };

    const vS = cr('input', { type: 'range', min: '0', max: '1', step: '0.001', value: coalitionVoteShare }, { width: '100%', marginBottom: '4px' });
    vS.addEventListener('input', function () {
      const v = parseFloat(this.value);
      if (coalitionTargetState === 'National') { coalitionVoteShare = v; coalitionStateOverrides = {}; }
      else { coalitionStateOverrides[coalitionTargetState] = v; }
      uVL(); tU(50);
    });

    coalDiv.appendChild(cSel); coalDiv.appendChild(stSel); coalDiv.appendChild(cr('div', {}, { marginBottom: '4px' }, [slLbl])); coalDiv.appendChild(vS);
    coalDiv.appendChild(sel('coalition_mode_selector', [{ v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Projected margins' }, { v: 'performance', t: 'Candidate performance' }], coalitionMode, function () { coalitionMode = this.value; tU(); }));
    frag.appendChild(coalDiv);

    const cmbDiv = cr('div', { id: 'combiner_controls_container' }, { display: 'none', marginBottom: '8px' });
    if (cands.length >= 4) {
      const hBtn = cr('button', { textContent: headToHeadMode ? 'Switch to Single Team' : 'Head-to-Head Mode' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: headToHeadMode ? '#e6f3ff' : '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px', width: '100%', marginBottom: '6px' });
      hBtn.addEventListener('click', function () { headToHeadMode = !headToHeadMode; this.textContent = headToHeadMode ? 'Switch to Single Team' : 'Head-to-Head Mode'; this.style.backgroundColor = headToHeadMode ? '#e6f3ff' : '#f0f0f0'; document.getElementById('single_team_container').style.display = headToHeadMode ? 'none' : 'block'; document.getElementById('head_to_head_container').style.display = headToHeadMode ? 'block' : 'none'; tU(); });
      cmbDiv.appendChild(hBtn);
    }
    const sTDiv = cr('div', { id: 'single_team_container' }, { display: headToHeadMode ? 'none' : 'block' });
    const cmBtn = cr('button', { textContent: combinerMode === 'two' ? 'Combine 3 candidates' : 'Combine 2 candidates' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px', width: '100%', marginBottom: '6px' });
    cmBtn.addEventListener('click', function () {
      combinerMode = combinerMode === 'two' ? 'three' : 'two'; this.textContent = combinerMode === 'two' ? 'Combine 3 candidates' : 'Combine 2 candidates'; document.getElementById('combiner_third_container').style.display = combinerMode === 'three' ? 'block' : 'none';
      if (combinerMode === 'two') combinedCandidateIndex3 = -1; else if (combinedCandidateIndex3 === -1) { for (let i = 0; i < cands.length; i++) if (i !== combinedCandidateIndex1 && i !== combinedCandidateIndex2) { combinedCandidateIndex3 = i; document.getElementById('combiner_candidate_selector3').value = i; break; } }
      tU();
    });
    sTDiv.appendChild(cmBtn);
    const lbl = t => cr('div', { textContent: t }, { fontSize: '11px', marginBottom: '3px' });
    sTDiv.appendChild(lbl('Primary candidate:')); sTDiv.appendChild(sel('combiner_candidate_selector1', candOpts, combinedCandidateIndex1, function () { combinedCandidateIndex1 = parseInt(this.value); tU(); }));
    sTDiv.appendChild(lbl('Combine with:')); sTDiv.appendChild(sel('combiner_candidate_selector2', candOpts, combinedCandidateIndex2, function () { combinedCandidateIndex2 = parseInt(this.value); tU(); }));
    const tCDiv = cr('div', { id: 'combiner_third_container' }, { display: combinerMode === 'three' ? 'block' : 'none' }, [lbl('Also combine with:'), sel('combiner_candidate_selector3', candOpts, combinedCandidateIndex3, function () { combinedCandidateIndex3 = parseInt(this.value); tU(); })]);
    sTDiv.appendChild(tCDiv); cmbDiv.appendChild(sTDiv);
    const h2hDiv = cr('div', { id: 'head_to_head_container' }, { display: headToHeadMode ? 'block' : 'none' }, [
      lbl('Team 1:'), sel('head_to_head_team1_candidate1', candOpts, headToHeadTeam1Index1, function () { headToHeadTeam1Index1 = parseInt(this.value); tU(); }), sel('head_to_head_team1_candidate2', candOpts, headToHeadTeam1Index2, function () { headToHeadTeam1Index2 = parseInt(this.value); tU(); }),
      lbl('Team 2:'), sel('head_to_head_team2_candidate1', candOpts, headToHeadTeam2Index1, function () { headToHeadTeam2Index1 = parseInt(this.value); tU(); }), sel('head_to_head_team2_candidate2', candOpts, headToHeadTeam2Index2, function () { headToHeadTeam2Index2 = parseInt(this.value); tU(); })
    ]);
    cmbDiv.appendChild(h2hDiv); frag.appendChild(cmbDiv);

    const tpDiv = cr('div', { id: 'tipping_point_controls_container' }, { display: 'none', marginBottom: '8px' });
    tpDiv.appendChild(cr('label', { textContent: 'Perspective: ' }, { marginRight: '5px', fontSize: '11px' }));
    tpDiv.appendChild(sel('tipping_point_candidate_selector', candOpts, selectedCandidateIndex, function () { selectedCandidateIndex = parseInt(this.value); tU(); }));
    frag.appendChild(tpDiv);

    const issDiv = cr('div', { id: 'issue_selector_container' }, { display: 'none', marginBottom: '8px' });
    const issOpts = (campaignTrail_temp.issues_json || []).map((iss, i) => ({ v: i, t: iss.fields.name }));
    issOpts.push({ v: 'average', t: 'Average of all issues' });
    issDiv.appendChild(sel('issue_selector', issOpts, showAverageIssueStance ? 'average' : selectedIssueIndex, function () { if (this.value === 'average') { showAverageIssueStance = true; selectedIssueIndex = 0; } else { showAverageIssueStance = false; selectedIssueIndex = parseInt(this.value); } tU(); }));

    const aCDiv = cr('div', { id: 'alignment_candidate_container' }, { display: 'none' });
    const aBtn = cr('button', { textContent: alignmentComparisonMode === 'single' ? 'Compare multiple' : 'Single view' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px' });
    aBtn.addEventListener('click', function () { alignmentComparisonMode = alignmentComparisonMode === 'single' ? 'comparison' : 'single'; this.textContent = alignmentComparisonMode === 'single' ? 'Compare multiple' : 'Single view'; document.getElementById('single_alignment_container').style.display = alignmentComparisonMode === 'single' ? 'block' : 'none'; document.getElementById('comparison_alignment_container').style.display = alignmentComparisonMode === 'comparison' ? 'block' : 'none'; tU(); });
    aCDiv.appendChild(cr('div', {}, { marginBottom: '4px', textAlign: 'center' }, [aBtn]));
    aCDiv.appendChild(cr('div', { id: 'single_alignment_container' }, { display: alignmentComparisonMode === 'single' ? 'block' : 'none' }, [sel('alignment_candidate_selector', cands.map((c, i) => ({ v: i, t: c.fields.last_name + ' alignment' })), selectedAlignmentCandidateIndex, function () { selectedAlignmentCandidateIndex = parseInt(this.value); tU(); })]));

    const cmpDiv = cr('div', { id: 'comparison_alignment_container' }, { display: alignmentComparisonMode === 'comparison' ? 'block' : 'none', fontSize: '10px' }, [cr('div', { textContent: `Select candidates (max ${Math.min(cands.length, 8)}):` }, { marginBottom: '3px', fontWeight: 'bold' })]);
    selectedComparisonCandidates = selectedComparisonCandidates.filter(i => i < cands.length);
    if (!selectedComparisonCandidates.length && cands.length > 0) selectedComparisonCandidates = [0, 1].filter(i => i < cands.length);
    cands.forEach((c, i) => {
      const cb = cr('input', { type: 'checkbox', id: `cand_check_${i}`, value: i, checked: selectedComparisonCandidates.includes(i) }, { marginRight: '4px' });
      cb.addEventListener('change', function () { const max = Math.min(cands.length, 8); if (this.checked) { if (selectedComparisonCandidates.length < max) selectedComparisonCandidates.push(i); else { this.checked = false; alert(`Maximum ${max} candidates can be compared`); } } else { if (selectedComparisonCandidates.length > 1) selectedComparisonCandidates = selectedComparisonCandidates.filter(x => x !== i); else this.checked = true; } tU(); });
      const lb = cr('label', { htmlFor: `cand_check_${i}`, textContent: c.fields.last_name }, { cursor: 'pointer' });
      cmpDiv.appendChild(cr('div', {}, { marginBottom: '2px' }, [cb, lb]));
    });
    aCDiv.appendChild(cmpDiv); issDiv.appendChild(aCDiv); frag.appendChild(issDiv);

    const expDiv = cr('div', {}, { marginTop: '8px', borderTop: '1px solid #ccc', paddingTop: '8px' });
    const expBtn = cr('button', { id: 'grid_export_btn', textContent: 'Export map(s)' }, { fontSize: '11px', padding: '4px', width: '100%', cursor: 'pointer', backgroundColor: '#e6ffe6', border: '1px solid #aaa', borderRadius: '3px', fontWeight: 'bold' });
    expBtn.addEventListener('click', openExportDialog);
    expDiv.appendChild(expBtn);
    frag.appendChild(expDiv);

    ctrl.appendChild(frag); document.body.appendChild(ctrl);
    makeDraggable(ctrl, hnd);
    updateControls();
  }

  function createIssueStanceLegend(iIdx) {
    const f = document.createDocumentFragment();
    if (showAverageIssueStance) {
      f.appendChild(cr('div', { textContent: 'Average issue stance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
      f.appendChild(cr('div', { textContent: 'Assumes 1 is most conservative and 7 is most liberal. It might not be true for some mods!' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#666' }));
      f.appendChild(makeLegendTable(["1: Very Conservative", "2: Conservative", "3: Somewhat Conservative", "4: Moderate", "5: Somewhat Liberal", "6: Liberal", "7: Very Liberal"].map((l, i) => ({ color: ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][i], label: l }))));
    } else {
      const iss = campaignTrail_temp.issues_json?.[iIdx]; if (!iss) return null;
      f.appendChild(cr('div', { textContent: iss.fields.name + ' stance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
      const items = [];
      for (let s = 1; s <= 7; s++) if (iss.fields[`stance_${s}`]) items.push({ color: ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][s - 1], label: `${s}: ${iss.fields[`stance_${s}`]}` });
      f.appendChild(makeLegendTable(items));
    }
    return cr('div', {}, {}, [f]);
  }

  function createTippingPointLegend() {
    const tp = calculateTippingPointPath(), f = document.createDocumentFragment();
    if (!tp) return cr('div', {}, {}, [cr('div', { textContent: 'No path to victory' }, { fontWeight: 'bold', textAlign: 'center' }), cr('div', { textContent: 'This candidate has already won!' }, { fontSize: '10px', color: '#666', textAlign: 'center', marginTop: '5px' })]);
    f.appendChild(cr('div', { textContent: `${tp.candidate.fields.last_name} path to victory` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: `Current: ${tp.currentEVs} EVs | Needs: ${tp.neededEVs} more | Path total: ${tp.totalPathEVs}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    if (tp.tippingPointState) f.appendChild(cr('div', { textContent: `Tipping point state: ${tp.tippingPointState}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#d63384', fontWeight: 'bold' }));
    const cH = cr('div', {}, { fontWeight: 'bold', margin: '2px 0' });
    cH.innerHTML = `<span style="display:inline-block;width:12px;height:12px;background:${tp.candidate.fields.color_hex};border:1px solid #999;margin-right:4px;vertical-align:bottom;"></span>Currently won`;
    f.appendChild(cr('div', {}, { fontSize: '10px', marginBottom: '8px', padding: '3px', backgroundColor: '#f9f9f9', border: '1px solid #ddd' }, [cH]));

    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse', marginTop: '5px' });
    const hR = t.insertRow(); hR.style.backgroundColor = '#f0f0f0';
    [{ t: 'State', a: 'left' }, { t: 'EVs', a: 'center' }, { t: 'Gap', a: 'center' }].forEach(h => { const c = hR.insertCell(); c.textContent = h.t; Object.assign(c.style, { fontWeight: 'bold', fontSize: '9px', padding: '2px 4px', textAlign: h.a }); });
    tp.path.forEach(s => {
      const r = t.insertRow(), sC = r.insertCell(); sC.style.fontSize = '9px'; sC.style.padding = '2px 4px';
      sC.appendChild(cr('span', {}, { display: 'inline-block', width: '8px', height: '8px', backgroundColor: getTippingPointColor(s.pathPosition, s.isRequired, s.deficit, tp.path.length, tp.candidate.fields.color_hex), marginRight: '3px', border: '1px solid #999', verticalAlign: 'middle' }));
      sC.appendChild(document.createTextNode(s.abbr === tp.tippingPointState ? `${s.pathPosition}. ${s.abbr} ★` : `${s.pathPosition}. ${s.abbr}`));
      if (s.abbr === tp.tippingPointState) { sC.style.fontWeight = 'bold'; sC.style.color = '#d63384'; }
      const eV = r.insertCell(); eV.textContent = s.electoralVotes; Object.assign(eV.style, { fontSize: '9px', padding: '2px 4px', textAlign: 'center' });
      const dV = r.insertCell(); dV.textContent = `${(s.deficit * 100).toFixed(1)}%`; Object.assign(dV.style, { fontSize: '9px', padding: '2px 4px', textAlign: 'center' });
    });
    f.appendChild(t);
    f.appendChild(cr('div', { textContent: '★ = Tipping point | Darker = Higher priority' }, { fontSize: '9px', marginTop: '5px', color: '#666', textAlign: 'center' }));
    return cr('div', {}, {}, [f]);
  }

  function calculateCombinerResults(idx1, idx2, idx3 = -1) {
    const cands = getActiveCandidates(), vIdxs = idx3 !== -1 ? [idx1, idx2, idx3] : [idx1, idx2];
    if (new Set(vIdxs).size !== vIdxs.length || vIdxs.some(i => i >= cands.length || i < 0)) return {};
    const c1 = cands[idx1], c2 = cands[idx2], c3 = idx3 !== -1 ? cands[idx3] : null, res = {}; let tEV = 0;
    campaignTrail_temp.final_state_results.forEach(r => {
      const eV = campaignTrail_temp.states_json.find(s => s.pk === r.state)?.fields.electoral_votes || 0;
      const o1 = r.result.find(x => x.candidate === c1.pk), o2 = r.result.find(x => x.candidate === c2.pk), o3 = c3 ? r.result.find(x => x.candidate === c3.pk) : null;
      const v1 = o1?.percent || 0, v2 = o2?.percent || 0, v3 = o3?.percent || 0, cV = v1 + v2 + v3;
      const nRes = r.result.filter(x => ![c1.pk, c2.pk, c3?.pk].includes(x.candidate)).map(x => ({ ...x }));
      nRes.push({ candidate: c1.pk, percent: cV, votes: (o1?.votes || 0) + (o2?.votes || 0) + (o3?.votes || 0) });
      nRes.sort((a, b) => b.percent - a.percent);
      const wWin = nRes[0].candidate === c1.pk;
      res[r.abbr] = { wouldWin: wWin, electoralVotes: eV, combinedVoteShare: cV, originalCandidate1Votes: v1, originalCandidate2Votes: v2, originalCandidate3Votes: v3, projectedMargin: nRes.length >= 2 ? nRes[0].percent - nRes[1].percent : nRes[0].percent, newWinner: nRes[0].candidate, newResults: nRes };
      if (wWin) tEV += eV;
    });
    return { states: res, totalElectoralVotes: tEV, candidate1Index: idx1, candidate2Index: idx2, candidate3Index: idx3, candidate1: c1, candidate2: c2, candidate3: c3 };
  }

  function calculateHeadToHeadResults(t1i1, t1i2, t2i1, t2i2) {
    const c = getActiveCandidates(), t1c1 = c[t1i1], t1c2 = c[t1i2], t2c1 = c[t2i1], t2c2 = c[t2i2];
    if (!t1c1 || !t1c2 || !t2c1 || !t2c2) return {};
    const res = {}; let ev1 = 0, ev2 = 0;
    campaignTrail_temp.final_state_results.forEach(r => {
      const eV = campaignTrail_temp.states_json.find(s => s.pk === r.state)?.fields.electoral_votes || 0;
      const v1 = (r.result.find(x => x.candidate === t1c1.pk)?.percent || 0) + (r.result.find(x => x.candidate === t1c2.pk)?.percent || 0);
      const v2 = (r.result.find(x => x.candidate === t2c1.pk)?.percent || 0) + (r.result.find(x => x.candidate === t2c2.pk)?.percent || 0);
      const w1 = v1 > v2;
      res[r.abbr] = { team1Wins: w1, team2Wins: !w1, electoralVotes: eV, team1VoteShare: v1, team2VoteShare: v2, margin: Math.abs(v1 - v2), winner: w1 ? 'team1' : 'team2' };
      if (w1) ev1 += eV; else ev2 += eV;
    });
    return { states: res, team1ElectoralVotes: ev1, team2ElectoralVotes: ev2, team1Candidate1: t1c1, team1Candidate2: t1c2, team2Candidate1: t2c1, team2Candidate2: t2c2 };
  }

  function calculateCoalitionResults(idx, targetV) {
    const c = getActiveCandidates()[idx]; if (!c) return {};
    const res = {}, stByM = []; let tEV = 0, simNat = 0, totAll = 0;
    const nV = campaignTrail_temp.final_overall_results.find(r => r.candidate === c.pk)?.popular_votes || 0;
    const nTot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
    const actNat = nTot > 0 ? nV / nTot : 0, nSw = targetV - actNat;

    campaignTrail_temp.final_state_results.forEach(r => {
      const sD = campaignTrail_temp.states_json.find(s => s.pk === r.state);
      const eV = sD?.fields.electoral_votes || 0;
      let sV = 0; r.result.forEach(x => sV += x.votes || 0);
      if (sV === 0) sV = sD?.fields.popular_votes || 0;
      totAll += sV;

      const cV = r.result.find(x => x.candidate === c.pk)?.percent || 0;
      let nTV = coalitionStateOverrides[r.abbr];

      if (nTV === undefined) {
        const cM = r.result.length >= 2 ? r.result[0].percent - r.result[1].percent : 1;
        const mod = cM < 0.05 ? 1.4 : cM < 0.10 ? 1.2 : cM < 0.20 ? 1.0 : 0.7;
        nTV = Math.max(0, Math.min(1, cV + nSw * mod));
      }
      simNat += nTV * sV;

      const oT = r.result.filter(x => x.candidate !== c.pk).reduce((s, x) => s + x.percent, 0);
      const rem = 1 - nTV;
      const nRes = r.result.map(x => x.candidate === c.pk ? { ...x, percent: nTV } : { ...x, percent: rem * (oT > 0 ? x.percent / oT : 0) }).sort((a, b) => b.percent - a.percent);
      const wW = nRes[0].candidate === c.pk, nM = nRes.length >= 2 ? nRes[0].percent - nRes[1].percent : nRes[0].percent;
      res[r.abbr] = { wouldWin: wW, electoralVotes: eV, currentVoteShare: cV, newVoteShare: nTV, projectedMargin: wW ? nM : 0, newWinner: nRes[0].candidate, newResults: nRes, swing: nTV - cV };
      if (wW) tEV += eV;
      stByM.push({ abbr: r.abbr, margin: wW ? nM : -nM, electoralVotes: eV, wouldWin: wW });
    });

    let tip = null, rEV = 0; const tThresh = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    stByM.filter(s => s.wouldWin).sort((a, b) => a.margin - b.margin).forEach(s => { rEV += s.electoralVotes; if (rEV >= tThresh && !tip) tip = s.abbr; });
    return { states: res, totalElectoralVotes: tEV, tippingPointState: tip, candidateIndex: idx, targetVoteShare: targetV, newNatPct: totAll > 0 ? simNat / totAll : targetV, overrideCount: Object.keys(coalitionStateOverrides).length };
  }

  function createIssueWeightLegend(iIdx) {
    if (showAverageIssueStance) return cr('div', {}, {}, [cr('div', { textContent: 'No data' }, { fontWeight: 'bold', textAlign: 'center' }), cr('p', { textContent: 'The "Average of all issues" view is not applicable to Issue importance. Please select a specific issue from the dropdown.' }, { fontSize: '10px', textAlign: 'center', margin: '5px 0 0 0', color: '#555' })]);
    const iss = campaignTrail_temp.issues_json?.[iIdx]; if (!iss) return null;
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: iss.fields.name + ' Importance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let hW = -1, lW = 999, hS = '', lS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const w = campaignTrail_temp.state_issue_score_json?.find(s => s.fields.state === r.state && s.fields.issue === iss.pk)?.fields.weight;
      if (w != null) { if (w > hW) { hW = w; hS = r.abbr; } if (w < lW) { lW = w; lS = r.abbr; } }
    });
    f.appendChild(cr('div', { textContent: hS && lS ? (hW === lW ? `All states uniform` : `Highest priority: ${hS} (${hW.toFixed(2)}) | Lowest: ${lS} (${lW.toFixed(2)})`) : 'No weight data available' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    const rng = getIssueWeightRange(iIdx);
    if (rng && rng.min === rng.max) {
      f.appendChild(makeLegendTable([{ color: "#C9C9C9", label: `Uniform importance (${rng.min.toFixed(2)})` }]));
    } else if (rng && (rng.max - rng.min) > 0.15) {
      const sz = (rng.max - rng.min) / 5, items = [];
      for (let i = 4; i >= 0; i--) {
        const mn = rng.min + (i * sz), mx = i === 4 ? rng.max : rng.min + ((i + 1) * sz);
        items.push({ color: getIssueWeightColor((mn + mx) / 2, iIdx), label: i === 4 ? `${mn.toFixed(2)}+ (Highest)` : i === 0 ? `${mn.toFixed(2)}-${mx.toFixed(2)} (Lowest)` : `${mn.toFixed(2)}-${mx.toFixed(2)}` });
      }
      f.appendChild(makeLegendTable(items));
    } else {
      f.appendChild(makeLegendTable([{ color: "#0000CD", label: "0.85+ (Critical)" }, { color: "#1E90FF", label: "0.70-0.85 (Very High)" }, { color: "#4682B4", label: "0.55-0.70 (High)" }, { color: "#87CEEB", label: "0.40-0.55 (Moderate)" }, { color: "#B0C4DE", label: "0.25-0.40 (Low)" }, { color: "#E6E6FA", label: "0.10-0.25 (Very Low)" }, { color: "#F8F8FF", label: "<0.10 (Minimal)" }]));
    }
    return cr('div', {}, {}, [f]);
  }

  function createCandidateCombinerLegend() {
    if (!combinerResults?.states) return null;
    const f = document.createDocumentFragment(), { candidate1: c1, candidate2: c2, candidate3: c3, totalElectoralVotes: tEV } = combinerResults;
    f.appendChild(cr('div', { textContent: `${c1.fields.last_name} + ${c2.fields.last_name}${c3 ? ` + ${c3.fields.last_name}` : ''}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const thresh = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    const oEV1 = campaignTrail_temp.final_overall_results.find(r => r.candidate === c1.pk)?.electoral_votes || 0;
    const oEV2 = campaignTrail_temp.final_overall_results.find(r => r.candidate === c2.pk)?.electoral_votes || 0;
    const oEV3 = c3 ? (campaignTrail_temp.final_overall_results.find(r => r.candidate === c3.pk)?.electoral_votes || 0) : 0;
    const chg = tEV - (oEV1 + oEV2 + oEV3);
    f.appendChild(cr('div', { textContent: `Combined EVs: ${tEV}/${thresh}${chg !== 0 ? ` (${chg > 0 ? '+' : ''}${chg} vs separate)` : ''}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: tEV >= thresh ? '#006400' : '#8B0000', fontWeight: 'bold' }));
    let tV = 0, t1 = 0, t2 = 0, t3 = 0, c = 0;
    for (const a in combinerResults.states) { const s = combinerResults.states[a]; tV += s.combinedVoteShare; t1 += s.originalCandidate1Votes; t2 += s.originalCandidate2Votes; t3 += s.originalCandidate3Votes || 0; c++; }
    if (c > 0) f.appendChild(cr('div', { textContent: `Avg vote share: ${(tV / c * 100).toFixed(1)}% (${(t1 / c * 100).toFixed(1)}% + ${(t2 / c * 100).toFixed(1)}%${c3 ? ` + ${(t3 / c * 100).toFixed(1)}%` : ''})` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([{ color: blendMarginColor(c1.fields.color_hex, 0.20), label: ">15% margin (Safe)" }, { color: blendMarginColor(c1.fields.color_hex, 0.12), label: "10-15% (Solid)" }, { color: blendMarginColor(c1.fields.color_hex, 0.07), label: "5-10% (Likely)" }, { color: blendMarginColor(c1.fields.color_hex, 0.03), label: "1-5% (Lean)" }, { color: blendMarginColor(c1.fields.color_hex, 0.005), label: "<1% (Tossup)" }, { color: "#E0E0E0", label: "Does not win" }]));
    const flips = [];
    for (const a in combinerResults.states) {
      const oW = campaignTrail_temp.final_state_results.find(r => r.abbr === a)?.result[0]?.candidate, nW = combinerResults.states[a].newWinner;
      if (oW !== nW && nW === c1.pk) flips.push({ abbr: a, ev: combinerResults.states[a].electoralVotes, m: combinerResults.states[a].projectedMargin });
    }
    if (flips.length) {
      const fL = flips.sort((a, b) => a.m - b.m).map(s => `${s.abbr} (${s.ev} EVs, +${(s.m * 100).toFixed(1)}%)`);
      f.appendChild(cr('div', {}, { marginTop: '8px', padding: '4px', backgroundColor: '#f9f9f9', border: '1px solid #ddd', borderRadius: '3px' }, [
        cr('div', { textContent: `States flipped (${flips.length})` }, { fontWeight: 'bold', fontSize: '10px', marginBottom: '3px', textAlign: 'center' }),
        cr('div', { textContent: fL.length > 3 ? Array.from({ length: Math.ceil(fL.length / 3) }, (_, i) => fL.slice(i * 3, i * 3 + 3).join(', ')).join('\n') : fL.join(', ') }, { fontSize: '9px', textAlign: 'center', lineHeight: '1.2', whiteSpace: fL.length > 3 ? 'pre-line' : 'normal' })
      ]));
    } else f.appendChild(cr('div', { textContent: 'No states flipped by combination' }, { marginTop: '8px', fontSize: '9px', textAlign: 'center', color: '#666', fontStyle: 'italic' }));
    return cr('div', {}, {}, [f]);
  }

  function createHeadToHeadLegend() {
    if (!headToHeadResults?.states) return null;
    const f = document.createDocumentFragment(), r = headToHeadResults;
    f.appendChild(cr('div', { textContent: 'Head-to-Head Results' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const tDiv = cr('div', {}, { fontSize: '9px', marginBottom: '8px', textAlign: 'center' });
    const t1 = cr('div', {}, { marginBottom: '2px' }); t1.innerHTML = `<span style="display:inline-block;width:12px;height:12px;background:${r.team1Candidate1.fields.color_hex};border:1px solid #999;margin-right:4px;vertical-align:middle;"></span>Team 1: ${r.team1Candidate1.fields.last_name} + ${r.team1Candidate2.fields.last_name}`;
    const t2 = cr('div'); t2.innerHTML = `<span style="display:inline-block;width:12px;height:12px;background:${r.team2Candidate1.fields.color_hex};border:1px solid #999;margin-right:4px;vertical-align:middle;"></span>Team 2: ${r.team2Candidate1.fields.last_name} + ${r.team2Candidate2.fields.last_name}`;
    tDiv.appendChild(t1); tDiv.appendChild(t2); f.appendChild(tDiv);
    const th = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    f.appendChild(cr('div', { textContent: r.team1ElectoralVotes >= th ? `Team 1 wins! ${r.team1ElectoralVotes}-${r.team2ElectoralVotes}` : r.team2ElectoralVotes >= th ? `Team 2 wins! ${r.team2ElectoralVotes}-${r.team1ElectoralVotes}` : `No majority: ${r.team1ElectoralVotes}-${r.team2ElectoralVotes}` }, { fontSize: '10px', marginBottom: '8px', textAlign: 'center', fontWeight: 'bold', color: r.team1ElectoralVotes >= th ? '#006400' : r.team2ElectoralVotes >= th ? '#8B0000' : '#666' }));
    f.appendChild(makeLegendTable([{ color: blendMarginColor(r.team1Candidate1.fields.color_hex, 0.20), label: "Team 1 >15%" }, { color: blendMarginColor(r.team1Candidate1.fields.color_hex, 0.07), label: "Team 1 5-15%" }, { color: blendMarginColor(r.team1Candidate1.fields.color_hex, 0.005), label: "Team 1 <5%" }, { color: blendMarginColor(r.team2Candidate1.fields.color_hex, 0.005), label: "Team 2 <5%" }, { color: blendMarginColor(r.team2Candidate1.fields.color_hex, 0.07), label: "Team 2 5-15%" }, { color: blendMarginColor(r.team2Candidate1.fields.color_hex, 0.20), label: "Team 2 >15%" }]));
    return cr('div', {}, {}, [f]);
  }

  function createSenateRacesLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'U.S. Senate' }, { fontWeight: 'bold', fontSize: '14px', marginBottom: '8px', textAlign: 'center' }));
    let dS = 0, rS = 0, iS = 0, sD = getSenateRaceData();
    if (sD && Object.keys(sD).length > 0) {
      dS = Math.round((100 - Object.keys(sD).length) * 0.45); rS = 100 - Object.keys(sD).length - dS;
      Object.values(sD).forEach(r => { if (r.dem > r.rep && r.dem > (r.trd || 0)) dS++; else if (r.rep > r.dem && r.rep > (r.trd || 0)) rS++; else if ((r.trd || 0) > 0) iS++; });
    } else { dS = 51; rS = 49; iS = 0; }
    const sDiv = cr('div', {}, { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', padding: '6px', backgroundColor: '#f8f8f8', border: '1px solid #ddd', borderRadius: '3px' });
    sDiv.innerHTML = `<span style="color: #0487E6; font-weight: bold;">DEM: ${dS}</span><span style="color: #FFDE3A; font-weight: bold;">IND: ${iS}</span><span style="color: #DD2929; font-weight: bold;">REP: ${rS}</span>`;
    f.appendChild(sDiv);
    const sm = window.currentSenateMode || 'solid';
    const items = sm === 'holds_gains' ? [{ color: '#92C5DE', label: 'Democratic hold' }, { color: '#0671B0', label: 'Democratic gain' }, { color: '#F48882', label: 'Republican hold' }, { color: '#CA0120', label: 'Republican gain' }] :
                  sm === 'margins' ? [{ color: '#0487E6', label: 'Democratic wins' }, { color: '#DD2929', label: 'Republican wins' }] :
                  [{ color: '#0487E6', label: 'Democratic win' }, { color: '#DD2929', label: 'Republican win' }, { color: '#FFDE3A', label: 'Independent win' }, { color: '#E0E0E0', label: 'No election' }];
    f.appendChild(makeLegendTable(items));
    return cr('div', {}, { width: '100%', fontSize: '11px' }, [f]);
  }

  function createHouseCompositionLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'U.S. House' }, { fontWeight: 'bold', fontSize: '14px', marginBottom: '8px', textAlign: 'center' }));
    const hD = getHouseCompositionData(), t = hD._totals || { dem: 0, rep: 0, ind: 0, total: 435 };
    const sDiv = cr('div', {}, { display: 'flex', justifyContent: 'space-around', marginBottom: '8px', padding: '6px', backgroundColor: '#f8f8f8', border: '1px solid #ddd', borderRadius: '3px' });
    sDiv.innerHTML = `<span style="color: #0487E6; font-weight: bold;">DEM: ${t.dem}</span>${t.ind > 0 ? ` <span style="color: #D4AF37; font-weight: bold;">IND: ${t.ind}</span>` : ''} <span style="color: #DD2929; font-weight: bold;">REP: ${t.rep}</span>`;
    f.appendChild(sDiv);
    const uC = new Set(Object.keys(hD).filter(a => a !== '_totals' && hD[a].color).map(a => hD[a].color.toUpperCase()));
    const items = [{ color: '#0000AA', label: 'All Democratic (100%)' }, { color: '#2b6cb8', label: 'Strong Dem (80-99%)' }, { color: '#0487E6', label: 'Likely Dem (70-79%)' }, { color: '#3A9FE0', label: 'Lean Dem (60-69%)' }, { color: '#9DCDF3', label: 'Slight Dem (51-59%)' }, { color: '#D896FF', label: 'Split Delegation (50%)' }, { color: '#FF9999', label: 'Slight Rep (51-59%)' }, { color: '#FF3333', label: 'Lean Rep (60-69%)' }, { color: '#DD2929', label: 'Likely Rep (70-79%)' }, { color: '#c12525', label: 'Strong Rep (80-99%)' }, { color: '#880000', label: 'All Republican (100%)' }, { color: '#FFDE3A', label: 'Independent Member' }].filter(i => uC.has(i.color.toUpperCase()));
    f.appendChild(makeLegendTable(items));
    f.appendChild(cr('div', { textContent: 'Colors represent seat share within state delegation' }, { fontSize: '9px', marginTop: '8px', color: '#666', textAlign: 'center', fontStyle: 'italic' }));
    return cr('div', {}, { width: '100%', fontSize: '11px' }, [f]);
  }

  function createCandidateIssueAlignmentLegend(iIdx, cIdx) {
    if (!campaignTrail_temp.issues_json || (iIdx >= campaignTrail_temp.issues_json.length && !showAverageIssueStance)) return null;
    const isA = showAverageIssueStance, iss = isA ? { fields: { name: "Average of all issues" } } : campaignTrail_temp.issues_json[iIdx];
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    let cS = 0, cN = 1;
    if (isA) {
      let t = 0, ct = 0; campaignTrail_temp.issues_json.forEach(i => { const d = campaignTrail_temp.candidate_issue_score_json?.find(x => x.fields.candidate === c.pk && x.fields.issue === i.pk); if (d) { t += d.fields.issue_score; ct++; } });
      cS = ct > 0 ? t / ct : 0; cN = getStanceNumber(cS);
    } else {
      const d = campaignTrail_temp.candidate_issue_score_json?.find(x => x.fields.candidate === c.pk && x.fields.issue === iss.pk);
      if (!d) return null; cS = d.fields.issue_score; cN = getStanceNumber(cS);
    }
    let bA = 2, wA = 0, bS = '', wS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      let a = 999;
      if (isA) a = styleCache.candidate_issue_alignment[r.abbr]?.average?.[cIdx]?.alignment ?? 999;
      else { const d = campaignTrail_temp.state_issue_score_json?.find(x => x.fields.state === r.state && x.fields.issue === iss.pk); if (d) a = Math.abs(d.fields.state_issue_score - cS); }
      if (a < 999) { if (a < bA) { bA = a; bS = r.abbr; } if (a > wA) { wA = a; wS = r.abbr; } }
    });
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} - ${iss.fields.name}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { innerHTML: `Candidate stance: ${isA ? `${cN}: ${["Very Conservative", "Conservative", "Somewhat Conservative", "Moderate", "Somewhat Liberal", "Liberal", "Very Liberal"][cN - 1]}` : (iss.fields[`stance_${cN}`] || `Stance ${cN}`)} (${cS.toFixed(2)})` }, { fontSize: '9px', marginBottom: '3px', textAlign: 'center', color: '#333', fontWeight: 'bold' }));
    f.appendChild(cr('div', { textContent: `Best: ${bS} (${bA.toFixed(2)}) | Worst: ${wS} (${wA.toFixed(2)})` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([{ color: "#006400", label: "Perfect Sync (0-0.2)" }, { color: "#228B22", label: "Well Aligned (0.2-0.4)" }, { color: "#32CD32", label: "Generally Aligned (0.4-0.6)" }, { color: "#FFD700", label: "Somewhat Off (0.6-0.8)" }, { color: "#FF8C00", label: "Misaligned (0.8-1.0)" }, { color: "#FF4500", label: "Very Misaligned (1.0-1.2)" }, { color: "#8B0000", label: "Completely Opposed (1.2+)" }]));
    return cr('div', {}, {}, [f]);
  }

  function createComparisonAlignmentLegend(iIdx) {
    if (!campaignTrail_temp.issues_json || (iIdx >= campaignTrail_temp.issues_json.length && !showAverageIssueStance)) return null;
    const isA = showAverageIssueStance, iss = isA ? { fields: { name: "Average of all issues" } } : campaignTrail_temp.issues_json[iIdx], cands = getActiveCandidates();
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `Alignment comparison - ${iss.fields.name}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse', marginBottom: '8px' });
    const hR = t.insertRow(); hR.style.backgroundColor = '#f0f0f0';
    [{ t: 'Candidate', a: 'left' }, { t: 'Best match', a: 'center' }].forEach(h => { const c = hR.insertCell(); c.textContent = h.t; Object.assign(c.style, { fontWeight: 'bold', fontSize: '9px', padding: '3px', textAlign: h.a }); });
    selectedComparisonCandidates.filter(i => i < cands.length).forEach(i => {
      const c = cands[i], r = t.insertRow(); let cS = 0;
      if (isA) { let tS = 0, ct = 0; campaignTrail_temp.issues_json.forEach(iss2 => { const d = campaignTrail_temp.candidate_issue_score_json?.find(x => x.fields.candidate === c.pk && x.fields.issue === iss2.pk); if (d) { tS += d.fields.issue_score; ct++; } }); cS = ct > 0 ? tS / ct : 0; }
      else cS = campaignTrail_temp.candidate_issue_score_json?.find(x => x.fields.candidate === c.pk && x.fields.issue === iss.pk)?.fields.issue_score || 0;
      const nC = r.insertCell(); nC.style.fontSize = '9px'; nC.style.padding = '3px';
      nC.appendChild(cr('span', {}, { display: 'inline-block', width: '10px', height: '10px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999' }));
      nC.appendChild(document.createTextNode(`${c.fields.last_name} (${cS.toFixed(2)})`));
      let bA = 999, bS = '';
      campaignTrail_temp.final_state_results.forEach(sr => { const a = styleCache.candidate_issue_alignment[sr.abbr]?.[isA ? 'average' : iIdx]?.[i]?.alignment ?? 999; if (a < bA) { bA = a; bS = sr.abbr; } });
      const bsC = r.insertCell(); bsC.textContent = bS ? `${bS} (${bA.toFixed(2)})` : 'N/A'; Object.assign(bsC.style, { fontSize: '9px', padding: '3px', textAlign: 'center' });
    });
    f.appendChild(t);
    f.appendChild(cr('div', {}, { fontSize: '9px', marginTop: '5px' }, [cr('div', { textContent: 'Map shows best-aligned candidate per state' }, { fontWeight: 'bold', marginBottom: '3px', textAlign: 'center' })]));
    return cr('div', {}, {}, [f]);
  }

  function updateLegend() {
    let leg = document.getElementById('map_legend');
    if (currentMode === VISUALIZATION_MODES.SOLID && !window._isExporting) { if (leg) leg.style.display = 'none'; return; }
    let cCont;
    if (!leg) {
      leg = cr('div', { id: 'map_legend' }, { position: 'absolute', background: 'rgba(252, 252, 252, 0.92)', border: '1px solid #aaa', padding: '8px', borderRadius: '4px', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', zIndex: '1000', fontSize: '11px' });
      const hnd = cr('div', {}, { height: '20px', marginBottom: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)', borderBottom: '1px solid #ccc', cursor: 'move', marginLeft: '-8px', marginRight: '-8px', marginTop: '-8px', borderRadius: '4px 4px 0 0' }, [cr('span', { textContent: '⋮⋮' }, { color: '#999', fontSize: '12px', letterSpacing: '2px' })]);
      leg.appendChild(hnd);
      cCont = cr('div', { id: 'map_legend_content' }); leg.appendChild(cCont);
      if (legendMoved && legendPosition) { leg.style.left = legendPosition.left + 'px'; leg.style.top = legendPosition.top + 'px'; document.body.appendChild(leg); }
      else {
        const ctrl = document.getElementById('map_controls'), sT = document.documentElement.scrollTop || document.body.scrollTop;
        if (ctrl) {
          leg.style.visibility = 'hidden'; document.body.appendChild(leg);
          const r = ctrl.getBoundingClientRect();
          if ((r.bottom + 15 + leg.offsetHeight) < window.innerHeight) { leg.style.top = (r.bottom + sT + 15) + 'px'; leg.style.left = r.left + 'px'; }
          else if ((r.right + 15 + leg.offsetWidth) < window.innerWidth) { leg.style.top = (r.top + sT) + 'px'; leg.style.left = (r.right + 15) + 'px'; }
          else { leg.style.top = Math.max(sT + 10, r.top + sT - leg.offsetHeight - 15) + 'px'; leg.style.left = r.left + 'px'; }
          leg.style.visibility = 'visible';
        } else { leg.style.top = '350px'; leg.style.left = '20px'; document.body.appendChild(leg); }
      }
      makeDraggable(leg, hnd);
    } else { leg.style.display = 'block'; cCont = document.getElementById('map_legend_content'); }
    leg.style.width = currentMode === VISUALIZATION_MODES.CANDIDATE_COMBINER && headToHeadMode ? '200px' : '180px';

    const spec = getLegendNode(currentMode);
    if (spec) cCont.replaceChildren(spec);
    else cCont.replaceChildren();
  }

  function isInElectionMapView() { return document.getElementById('map_container') && document.getElementById('final_election_map_button')?.disabled === true; }

  function initVisualization() {
    if (!isInElectionMapView()) return;
    if (isInitialized) { if (!document.getElementById('map_controls')) { updateControls(); updateLegend(); } return; }
    prepareStyles(); updateControls(); currentMode = VISUALIZATION_MODES.SOLID; updateMapStyles(); updateLegend();
    const map = $('#map_container').data('plugin-usmap');
    if (map && !map._customHoverAttached) {
      map.options.mouseover = function (e, d) { d.shape.attr({ fill: d.shape.data('hoverFill') || "#AAAAAA" }); if (map.options.click) map.options.click(e, d); return false; };
      map.options.mouseout = function (e, d) { d.shape.attr({ fill: d.shape.data('originalFill') || "#C9C9C9" }); return false; };
      map._customHoverAttached = true;
      for (const a in map.stateShapes) if (map.stateShapes[a]?.data) { map.stateShapes[a].data('originalFill', map.stateShapes[a].attr('fill')); map.stateShapes[a].data('hoverFill', darkenColor(map.stateShapes[a].attr('fill'))); }
    }
    isInitialized = true;
  }

  function hookMapButton() {
    const btn = document.getElementById('final_election_map_button');
    if (btn && !btn._marginHooked) {
      const oClk = btn.onclick;
      btn.onclick = function (e) { if (oClk) oClk.call(this, e); isInitialized = false; styleCache = {}; setTimeout(initVisualization, 200); };
      btn._marginHooked = true;
    }
  }

  hookMapButton();
  if (isInElectionMapView()) initVisualization();

  window.dataVisualizer = {
    refreshVisualization: function () { hookMapButton(); if (isInElectionMapView() && !isInitialized) initVisualization(); },
    forceReset: function () { isInitialized = false; styleCache = {}; }
  };
})();


// =====================================================================
//  Endings Code embarqué (utile quand le mod est enregistré dans le lanceur)
// =====================================================================
try {
  important_info = "// =====================================================================\n//  1972: GO WITH GOLDWATER  —  ENDINGS CODE\n//  Fins d'origine (logic.js), en plusieurs diapositives\n// =====================================================================\nconst END = {\n \"primary_rockefeller\": [\n  {\n   \"endingHeader\": \"You Lost the Primary — Nelson Rockefeller is the Republican Nominee.\",\n   \"imageUrl\": \"https://preview.redd.it/governors-reagan-and-rockefeller-in-1972-v0-1j9ztbzmh2ea1.jpg?width=640&crop=smart&auto=webp&s=239db3a8b6d5ea86a08f6147c2252d23f85effc7\",\n   \"endingText\": \"<p>Sacramento, November 8, 1972 — Late Evening</p><p>Reagan watches Nelson Rockefeller's victory speech on a twelve-inch television in the Governor's study. The man is beaming. Flanked by his wife Happy, surrounded by the Manhattan donor class, he looks every inch the president Reagan was supposed to become.</p><p><em>\\\"You know what Nelson Rockefeller is?\\\"</em> Reagan says to nobody in particular. <em>\\\"He's what they want when they say they want a Republican. Presentable. Moderate. Safe. A Democrat in a better suit.\\\"</em></p><p>He turns off the television before the speech is over.</p><p><em>\\\"Goldwater gave us a movement. A real one. And the party handed it to a man who thinks government is the answer to everything, just — politely.\\\"</em> He stands, straightens his jacket. <em>\\\"Let him have his four years. The country will remember what conservatism actually looks like. And when it does, we'll be ready.\\\"</em></p><p>He was right about one thing. He was wrong about the four years.</p>\"\n  },\n  {\n   \"endingHeader\": \"The Rockefeller Republic — Election Night, November 7, 2000\",\n   \"imageUrl\": \"https://media.istockphoto.com/id/488507962/fr/vectoriel/%C3%A2ne-%C3%A9l%C3%A9phant-r%C3%A9publicain-d%C3%A9mocrate-vs.jpg?s=612x612&w=0&k=20&c=HsjpOG_m5s-LlH2qH8qi6iupgHtSyuitD3uUifurI_0=\",\n   \"endingText\": \"<p><strong>THE NEW YORK TIMES — Wednesday, November 8, 2000</strong></p><p><strong>ROCKEFELLER DEFEATS MILLER IN HARD-FOUGHT RACE; REPUBLICAN HOLDS WHITE HOUSE FOR THIRD TIME IN DYNASTY</strong></p><p><em>Georgia Senator Concedes Shortly After Midnight; Electoral Map Holds Familiar Shape</em></p><p><strong>NEW YORK</strong> — Nelson Aldrich Rockefeller IV was elected the forty-fourth President of the United States Tuesday night, defeating Senator Zell Miller of Georgia in a contest that exposed deep and perhaps permanent fault lines within the American electorate — between the moderate Republican tradition his family has embodied for three decades and a resurgent Southern conservatism that has nowhere else to go.</p><p>The race, called by NBC at 11:47 PM Eastern after Ohio fell to Rockefeller, was far closer than either campaign had publicly admitted. The Northeast, the Great Lakes states, and the Pacific Coast delivered for the Republican nominee, while Miller swept the Deep South and held his native Georgia by nearly twelve points.</p><p>Senator Miller, 68, conceded from Atlanta shortly after midnight. <em>\\\"I have spent sixty years believing that a Democrat from Georgia could speak to every American,\\\"</em> he said. <em>\\\"Tonight tells me something about America I will need time to understand.\\\"</em> The ballroom behind him was very quiet.</p><p>Nelson IV ran a campaign his advisers described as deliberately post-ideological. Miller's campaign invoked the ghost of Ronald Reagan repeatedly — the California governor who never became president, who spent his post-Sacramento years on the lecture circuit warning that the party had abandoned its principles. Reagan died in 1995. His memoirs, published posthumously under the title <em>Where Was I?</em>, spent fourteen weeks on the bestseller list and are widely credited with fueling the conservative resurgence that made Miller's nomination possible.</p><p><em>\\\"Reagan was right,\\\"</em> Miller told a crowd in Birmingham two weeks before the election. <em>\\\"He was just thirty years early.\\\"</em></p><p>Whether that argument will animate a future challenger remains to be seen. For now, Nelson Rockefeller IV will take the oath of office on January 20th, 2001, in a capital where his grandfather's portrait hangs in the West Wing corridor, next to a framed letter from Dwight Eisenhower dated June 1960: <em>\\\"Nelson — the party needs men like you. Don't let it forget that.\\\"</em></p><p>He hasn't.</p><p><strong>— R. Apple Jr., E. Bumiller / New York Times Staff Writers</strong></p>\"\n  }\n ],\n \"primary_nixon\": [\n  {\n   \"endingHeader\": \"You Lost the Primary — Richard Nixon is the Republican Nominee.\",\n   \"imageUrl\": \"https://static01.nyt.com/images/2019/07/31/us/politics/31xp-reagan/31xp-reagan-jumbo.jpg?quality=75&auto=webp\",\n   \"endingText\": \"<p>Sacramento, November 8, 1972 — Late Evening</p><p>The phone rings at the Governor's mansion. The networks have called it for Nixon. A landslide. Reagan pours himself a bourbon and stares at the television set, silent. His aide Mike Deaver tries to say something consoling. Reagan cuts him off.</p><p><em>\\\"Dick Nixon. Of all people. He'll govern like a moderate — make deals with the Democrats, open China, shake hands with Brezhnev — and the base will applaud because he's wearing a red tie. Goldwater built something real, and Nixon will hollow it out and call it pragmatism.\\\"</em></p><p>He swirls his glass slowly. <em>\\\"The worst part? He'll probably win again in '76. And we'll smile and clap like we're supposed to.\\\"</em></p><p>Deaver says nothing. Outside, fireworks light up the Sacramento sky for someone else's victory.</p>\"\n  },\n  {\n   \"endingHeader\": \"Some Things Are Inevitable — The Mayflower Affair, 1978\",\n   \"imageUrl\": \"https://tse3.mm.bing.net/th/id/OIP.Mp8BrJpTdAhBIXCFOttnqAHaEk?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3\",\n   \"endingText\": \"<p><strong>THE WASHINGTON POST — Thursday, October 19, 1978</strong></p><p><strong>FEDERAL AGENTS ARREST FOUR MEN IN COVERT SURVEILLANCE OPERATION TARGETING DEMOCRATIC OFFICES</strong></p><p><em>White House Political Unit Implicated; President Denies Knowledge</em></p><p><strong>WASHINGTON D.C.</strong> — Four men were arrested last month in connection with an illegal bugging operation targeting Democratic National Committee offices on the third floor of the Mayflower Hotel, federal investigators confirmed Wednesday. The men have been linked to a clandestine White House political intelligence unit known internally as \\\"the Plumbers,\\\" raising questions that senior lawmakers say cannot go unanswered.</p><p>The arrests came after a hotel security guard named Roy Simmons noticed unusual activity in a service corridor near the DNC offices in the early hours of September 23rd and alerted police. Among those detained: two former military intelligence officers, a private contractor with a history of government security work, and a former Justice Department official who served briefly in the Nixon administration before resigning quietly in 1974. All four retained counsel within hours and have declined to comment publicly.</p><p>The case might have remained obscure had investigative reporters Carl Bernstein and Bob Woodward not traced a series of payments through three shell companies back to a discretionary fund controlled by a senior official in the Republican National Committee's political operations division. That official has not appeared at his office since Monday.</p><p>On Capitol Hill, the reaction was swift and bipartisan. Senator Howard Baker of Tennessee, a Republican and longtime Nixon ally, asked the question that has since dominated Washington conversation: <em>\\\"What did the President know, and when did he know it?\\\"</em></p><p>White House spokesman Gerald Warren told the press briefing room Thursday that the President had no knowledge of and no connection to any surveillance operation. President Nixon, departing for Camp David Thursday morning, paused briefly on the South Lawn. He looked composed. He said the truth would vindicate him. He did not look back at the cameras as he boarded the helicopter.</p><p>The Senate Judiciary Committee has announced emergency hearings beginning next week. Subpoenas for White House communications records have been issued. Legal scholars noted that no court has ever ruled on the limits of executive privilege in a criminal investigation. That ruling, if it comes, will be made for the first time.</p><p><em>\\\"Some things,\\\"</em> said one senior Democratic senator, speaking without attribution in a Capitol corridor, <em>\\\"seem to find their way back no matter what.\\\"</em></p><p><strong>— B. Woodward, C. Bernstein / Washington Post Staff Writers</strong></p>\"\n  }\n ],\n \"reagan_win\": [\n  {\n   \"endingHeader\": \"Congratulations! You have won the 1972 election.\",\n   \"imageUrl\": \"https://cdn.britannica.com/12/3712-004-00766B9B/Ronald-Reagan.jpg\",\n   \"endingText\": \"<p>In spite of a hard-fought challenge from George McGovern whose radical platform of \\\"peace at any price,\\\" universal basic income, and amnesty for draft dodgers electrified the New Left you have stunned the nation with a landslide victory, shattering the Democratic Party's New Deal coalition.<p> On the political front, you wield the bully pulpit with the fervor of Goldwater's base behind you, but Congress remains a minefield: Democrats retain narrow control of the House, and Senate Republicans are split between your libertarian firebrands and wary moderates still scarred by Goldwater's polarizing wars and economic turbulence.<p> Will you double down on orthodox conservatism, demanding sweeping tax cuts, a military surge in Vietnam, and the dismantling of Great Society programs? Or will you pivot toward pragmatism, compromising on spending to tame stagflation and woo disaffected blue-collar Democrats? <p>The world watches as you choose between cementing Goldwater's revolution or reshaping it.</p>\"\n  },\n  {\n   \"endingHeader\": \"Notebook of PFC Jack Callahan — 1st Battalion, 9th Marines — Quảng Trị Province, Occupied North Vietnam\",\n   \"imageUrl\": \"https://th.bing.com/th/id/OIP.-yH_rlFBCciIxvZWPTEFmQHaJS?rs=1&pid=ImgDetMain\",\n   \"endingText\": \"<p>March 17, 1974 Day 89 of Advisory Deployment Monsoons again. Rice paddies turned to swamps, and the locals still eye us like we're the plague. HQ says we're here to \\\"stabilize the peace.\\\" Stabilize what? Found a Viet Cong flag stashed in a schoolhouse today. Kids laughed when we burned it. Sgt. Briggs says, \\\"They'll thank us later.\\\" Doubt it.<p>April 2, 1974 Day 105 Ambush near the old Khe Sanh base. Charlie's using Soviet RPGs now courtesy of Uncle Ho's friends in Moscow. Doc Martinez got hit bad. Evac took forever. Brass insists we're \\\"winning hearts and minds.\\\" Hearts and minds don't bleed out in the mud.<p>April 22, 1974 Day 125 Mail finally arrived. Jenny's letter says protests are exploding back home. Students chanting \\\"Goldwater's War, Reagan's Lies!\\\" Mom sent a TIME magazine clipping: \\\"Vietnamization Complete — Saigon in Control.\\\" Tell that to the ARVN guys who ran from a firefight yesterday.<p>May 11, 1974 Day 144 Met an ARVN captain who spat, \\\"You Yanks lost this war in '73. Now you're just ghosts with guns.\\\" Found graffiti on a bunker: \\\"French 1954, Americans 1974 who's next?\\\" History's a bad joke here.<p>June 7, 1974 Day 171 Monsoon washed out the camp. Lost a Jeep and a crate of ammo to the river. Intel says NVA regulars are massing near Laos. Brass says it's \\\"propaganda.\\\" Tell that to the guys on patrol who haven't come back.<p>July 4, 1974 Day 198 \\\"Independence Day.\\\" They air-dropped Budweiser and frozen burgers. Ate mine in the rain while listening to AFVN radio play Born in the USA. Jenkins cracked, \\\"We're the ones born to die for this shithole.\\\" No one laughed.<p>August 30, 1974 Day 235 Sniper tagged my shoulder near Đông Hà. Medevac to Da Nang. Nurse handed me morphine and whispered, \\\"Go home, lính Mỹ. Your war is over.\\\" Saw a Stars and Stripes headline: \\\"Reagan Vows Total Victory by '76!\\\" Sure. And I'll win Miss America next year.\"\n  }\n ],\n \"reagan_tie\": [\n  {\n   \"imageUrl\": \"https://th.bing.com/th/id/OIP.5NSQW_Bhi_C0jRWkKAJF6gHaFj?rs=1&pid=ImgDetMain\",\n   \"endingHeader\": \"You tied\",\n   \"endingText\": \"The last Electoral College tie occurred in 1824, when Andrew Jackson won the popular vote but lost the presidency to John Quincy Adams in a House vote.<p>A Democratic-controlled House would likely elect McGovern, while the Senate would choose his VP. Reagan's fate hinges on backroom deals with Southern Democrats.<p>Reagan to advisors, slamming a fist on the desk: \\\"They're gonna hand it to that peacenik pansy because a bunch of D.C. snakes can't stomach a real American winning. Goldwater warned me this city's rotten to the core.\\\" Pacing, muttering to himself: \\\"I won the people. They won the backrooms. Hell, maybe we burn it all down. Let McGovern try to govern a country that hates his guts.\\\"\"\n  }\n ],\n \"reagan_loss\": [\n  {\n   \"endingHeader\": \"Sorry! You have lost the 1972 election.\",\n   \"imageUrl\": \"https://argosybooks.cdn.bibliopolis.com/pictures/217160.jpg?width=768&height=1000&fit=bounds&auto=webp&v=1400871562\",\n   \"endingText\": \"<p>My fellow Americans, tonight the people have chosen a different path. I congratulate Senator McGovern and vow to uphold the peaceful transition that defines our democracy. This loss is mine to bear, not yours. I believed deeply in our cause liberty, strength, and government held to account but I failed to sway enough hearts. Our challenges remain: inflation strangles prosperity, war divides us, and distrust poisons unity. Yet do not lose faith. This nation has endured greater trials. To my supporters: your fight matters. Our principles limited government, individual freedom are not defeated. They endure. To my party: unite. Reflect, rebuild, and ready yourselves. The left may claim a mandate, but when their promises collide with reality, America will remember who stood firm. I remain an optimist. That shining city on a hill still beckons. Tonight is not an end, but a bend in the road. Together, we press on. God bless you all, and God bless America.</p>\"\n  },\n  {\n   \"endingHeader\": \"Chapter 12: Fractured Union — The McGovern Presidency and the Crisis of Legitimacy (1973–1976)\",\n   \"imageUrl\": \"https://www.thenation.com/wp-content/uploads/2020/05/national-guard-kent-state-gt-img.jpg\",\n   \"endingText\": \"<p>The Year of Lead (1973–1974):<p>The streets of America erupted into a battleground of ideologies. President McGovern's swift withdrawal from Vietnam and proposals to slash Pentagon funding coupled with sweeping welfare expansions and draft amnesties ignited a powder keg. Far-left groups like the Weather Underground hailed him as a \\\"revolutionary saint,\\\" staging occupations of college campuses and federal buildings, while right-wing militias, bankrolled by shadowy donors, stockpiled arms and declared \\\"open season on traitors.\\\" Bombs detonated in IRS offices and draft boards; sniper fire rang out during May Day rallies in D.C. The Black Panthers and KKK clashed in shootouts across the Rust Belt, and Goldwater's silent majority, now Reagan's \\\"Voiceless Patriots,\\\" marched under Confederate and Gadsden flags, chanting \\\"1776 Again!\\\" The FBI, stretched thin, resorted to COINTELPRO-style crackdowns, further radicalizing both sides. Inflation hit 12%, gas lines snarled cities, and McGovern's approval sank to 28% as Time declared: \\\"The Center Did Not Hold.<p>The Southern Secession Crisis:<p> By summer 1974, the backlash crystallized in Dixie. Governors George Wallace (AL), Lester Maddox (GA), and John Bell Williams (MS) refused to enforce McGovern's orders to integrate schools \\\"under Yankee bayonets\\\" or disband \\\"states' rights militias.\\\" Wallace thundered at a Montgomery rally: \\\"If Washington can crown a king without the people's consent, we ain't obliged to kneel!\\\" Texas lawmakers floated a referendum to \\\"reassess our Union status,\\\" while South Carolina's legislature revived the Palmetto Sovereignty Act, nullifying federal civil rights mandates. McGovern, desperate to avoid another Fort Sumter, ordered the 101st Airborne to escort Black students into Ole Miss only to face a wall of state troopers and pickup trucks armed with hunting rifles. The standoff aired live on CBS, tanks idling on Highway 6 as Wallace dared McGovern: \\\"Send your boys in, George. We'll see who's president here.\\\" Behind closed doors, McGovern's cabinet debated invoking the Insurrection Act, while Reagan, barnstorming the Sun Belt, smirked to donors: \\\"The South's about to finish what Goldwater started.\\\"\"\n  }\n ],\n \"mcgovern_win\": [\n  {\n   \"endingHeader\": \"Congratulations! You have won the 1972 election.\",\n   \"imageUrl\": \"https://media.npr.org/assets/img/2012/10/21/obit-mcgovern1_custom-8cef599de943a6169e027b6278e12acf6529426e.jpg?s=1100&c=50&f=jpeg\",\n   \"endingText\": \"<p>In a stunning upset that defied polls and punditry, George McGovern defeats Ronald Reagan to become the 37th President of the United States, capitalizing on a nation exhausted by eight years of Goldwater-era stagflation, Vietnam quagmire, and civil unrest. McGovern's coalition — youth activists, union defectors, and anti-war Republicans — his promises of immediate Vietnam withdrawal, a universal basic income pilot, and détente with the Soviet Union galvanize progressives while terrifying conservatives, who label his agenda \\\"McGovernism\\\": a radical lurch toward socialism. Yet challenges loom. Democrats retain the Senate but fall short of a House majority, leaving McGovern reliant on uneasy alliances with moderate Republicans and Dixiecrats skeptical of his anti-war fervor. Goldwater's deregulatory policies now blamed for 9% inflation and energy shortages tie McGovern's hands, forcing him to temper his economic agenda. Meanwhile, Reagan's shell-shocked base fumes. Libertarians blame his \\\"weak\\\" defense of Goldwater's legacy, while moderates accuse him of alienating suburban voters with hardline rhetoric.</p>\"\n  },\n  {\n   \"endingHeader\": \"Welcome to the Union of Sovereign States (USS): A Traveler's Primer\",\n   \"imageUrl\": \"https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/df5bf485-f390-439d-80d8-f9ab225eedaa/dag3tm3-963ee2cd-cd67-4d35-b5a8-0190a0837f76.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2RmNWJmNDg1LWYzOTAtNDM5ZC04MGQ4LWY5YWIyMjVlZWRhYVwvZGFnM3RtMy05NjNlZTJjZC1jZDY3LTRkMzUtYjVhOC0wMTkwYTA4MzdmNzYucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.yJPfixdvF1RtNrGjhe-K50Jsq-9EEMjP9NUfCa3NxOc\",\n   \"endingText\": \"<p>For the curious American tourist, the USS offers a blend of monumental grandeur, untamed wilderness, and a unique cultural tapestry. Once a closed federation, this union of independent republics now welcomes visitors to explore its rich history and evolving identity.</p><p><strong>Top Experiences</strong></p><p><strong>Red Square Reimagined (Moskograd):</strong> Marvel at the <strong>Unity Spire</strong>, a 300-meter titanium monument symbolizing the federation's cohesion, and explore the State Archives of Cultural Heritage, showcasing art from across the republics.</p><p><strong>The Siberian Circuit:</strong> Cruise Lake Baikal's crystalline waters or trek the Altai Mountains, staying in cozy Soviet-era hiking huts offering communal camaraderie.</p><p><strong>Caucasian Crossroads (Tbilisov):</strong> Sip <em>chacha</em> (pear brandy) in sunlit plazas while local polyphonic choirs perform under mosaics blending traditional and Soviet motifs.</p><p><strong>Cultural Flavors</strong></p><p><strong>Eat:</strong> Join a <em>zastolye</em> (feast) in a collective dining hall, savoring beetroot salad, <em>pelmeni</em> dumplings, and honey cake.</p><p><strong>Celebrate:</strong> Visit during <strong>Unity Day (December 8)</strong>, marked by parades of folk dancers, regional crafts, and historical reenactments.</p><p><strong>Need to Know</strong></p><p><strong>Visa:</strong> Apply for a <strong>Tourist Accord Permit</strong> ($75) online; processing takes 2–3 weeks.</p><p><strong>Currency:</strong> The <strong>Sovereign Ruble (SR)</strong> is pegged to the dollar (1 USD = 5 SR). Cash is preferred outside cities.</p><p><strong>Language:</strong> Russian is widely spoken, but younger generations often know basic English. Learn <em>спасибо</em> (thank you) and <em>друг</em> (friend).</p><p><strong>Etiquette Essentials</strong></p><p><strong>Gifts:</strong> Bring American magazines or vintage vinyl — locals adore pop culture relics from the West.</p><p><strong>Photos:</strong> Always ask permission before photographing people. Avoid military sites or government buildings.</p><p><strong>Insider Tip</strong></p><p>Ride the <strong>Trans-Sovereign Express</strong> overnight train from Moskograd to Volgagrad. Sleeper cars include samovar tea, board games, and breathtaking views of the Urals at sunrise.</p><p><strong>Final Thought</strong></p><p>The USS is a land of contrasts — proudly traditional yet cautiously modern. Pack curiosity, an open mind, and a readiness to embrace the unexpected!</p><p><em>Safe travels, друг!</em> 🌍</p>\"\n  }\n ],\n \"mcgovern_tie\": [\n  {\n   \"imageUrl\": \"https://upload.wikimedia.org/wikipedia/en/thumb/f/f8/Old-Glory-Jackson-State-May-1970.jpg/960px-Old-Glory-Jackson-State-May-1970.jpg?20250311205902\",\n   \"endingHeader\": \"You tied\",\n   \"endingText\": \"The last Electoral College tie occurred in 1824, when Andrew Jackson won the popular vote but lost the presidency to John Quincy Adams in a House vote.<p>A Democratic-controlled House would likely elect McGovern, while the Senate would choose his VP. Reagan's fate hinges on backroom deals with Southern Democrats.<p>To his wife, Eleanor, over whiskey at midnight: \\\"Christ, Eleanor — they'll say I crawled into the Oval Office through a sewer. How do I lead a country that thinks I stole this?\\\"\"\n  }\n ],\n \"mcgovern_loss\": [\n  {\n   \"endingHeader\": \"Sorry! You have lost the 1972 election.\",\n   \"imageUrl\": \"https://www.theglobeandmail.com/resizer/v2/4I25SIW2HRF7TCZPAIYKJBGLTQ?auth=cda7901f523708097bc0455ef38c79e8d30a3988c67230f04acc169479d9d2ad&width=1200&height=800&quality=80&smart=true\",\n   \"endingText\": \"<p>In a crushing blow to the New Left, George McGovern's anti-war, progressive crusade collapses against Ronald Reagan's \\\"silent majority\\\" coalition, handing Republicans a third consecutive term and cementing Goldwaterism as America's governing creed. McGovern's loss leaves Democrats shattered. Many supporters weep openly at campaign headquarters, while left-wing factions erupt in fury, accusing the party establishment of sabotaging their revolution by forcing McGovern to \\\"tone down\\\" his platform to appease moderates. \\\"We sold out our ideals for nothing,\\\" charges a Young Democrats leader, as protests erupt outside DNC offices in Chicago.</p>\"\n  },\n  {\n   \"endingHeader\": \"FRANCE VOTES IN LANDMARK ELECTION: A TRIUMPH OF DEMOCRACY OR RETURN TO THE PAST? — Le Monde, May 24, 1993\",\n   \"imageUrl\": \"https://images.rtl.fr/~c/2000v2000/rtl/www/1253226-des-affiches-de-jacques-chirac-et-jean-marie-le-pen-sur-un-mur-du-consulat-francais-au-bresil-en-2002.jpg\",\n   \"endingText\": \"PARIS<p>Twenty-five years after General Jacques Massu's coup ended France's Fifth Republic in the name of \\\"saving democracy from communism,\\\" voters flooded polling stations Sunday in the nation's first free elections since 1968. The historic vote, marking the birth of the Sixth Republic, pitted three candidates against one another each embodying starkly different chapters of France's turbulent past: Jean-Marie Le Pen the authoritarian legacy of the Silent Republic, Jacques Chirac the exiled democrats' dream of restoration, and Lionel Jospin the socialist resistance's cry for revolution.<p>A Nation's Reckoning<p>The election unfolded as a visceral referendum on France's 25-year military regime (1968–1993), which began when Massu dissolved Parliament amid the chaos of the May 1968 protests. Backed by Cold War-era U.S. support, the junta imposed draconian censorship, jailed dissidents, and prioritized military spending over social welfare. By 1992, youth unemployment hit 27%, and a generation of French citizens had fled abroad.<p>The Campaign: Shadows of the Silent Republic<p>The election laid bare France's fractured psyche. In Toulouse, Le Pen's rallies featured DSI veterans as \\\"security volunteers,\\\" while Jospin's events displayed photos of disappeared dissidents. Chirac, meanwhile, courted middle-class voters weary of extremism, pledging to \\\"heal, not divide.\\\" Public sentiment swung between hope and fear. \\\"Le Pen talks order, but I remember the torture chambers,\\\" said Marseille dockworker Alain Durand, 56, a Jospin supporter. In contrast, retired nurse Élodie Bernard, 68, sighed: \\\"Under the generals, the trains ran on time. Today, we have chaos.\\\"\"\n  }\n ],\n \"reagan_landslide\": [\n  {\n   \"endingHeader\": \"Congratulations! You have won the 1972 election.\",\n   \"imageUrl\": \"https://en.wikipedia.org/wiki/Special:FilePath/Campaign_event_in_California_-_NARA_-_194741.jpg\",\n   \"endingText\": \"\\n<p><b>A MANDATE FROM SEA TO SHINING SEA</b></p>\\n<p>It isn't a victory. It's a landslide. By ten o'clock Eastern, the networks have stopped calling states one by one and started listing the ones McGovern might still keep. Massachusetts, perhaps. The District of Columbia, certainly. The rest of the map is red.</p>\\n<p>In the Century Plaza ballroom, Nancy holds my arm so tightly it hurts. Barry calls from the White House and can't stop laughing: \\\"Ron, you just did what I never could. You made them like us.\\\"</p>\\n<p>The Democrats will spend four years asking how the party of Roosevelt lost the factory towns, the Catholic parishes and the Sun Belt suburbs in a single night. I already know the answer. They stopped listening, and I didn't.</p>\\n<p>Congress is still theirs, the war is still Barry's, and inflation is still everyone's. But on January 20, 1973, I'll stand on the Capitol steps with the largest mandate a Republican has ever carried. The sleeping giant is awake. Now it has to be fed.</p>\"\n  },\n  {\n   \"endingHeader\": \"The Globe and Mail (Toronto) — August 19, 1994\",\n   \"imageUrl\": \"https://en.wikipedia.org/wiki/Special:FilePath/Vancouver_firemen_responding_to_a_fire_alarm.jpg\",\n   \"endingText\": \"\\n<p><b>THE AMERICAN WHO STAYED: VANCOUVER'S BRAVEST TURNS 48</b></p>\\n<p>VANCOUVER — Captain Bill Clinton of Fire Hall No. 2 will celebrate his 48th birthday today the way he has celebrated most of them since 1974: on shift, with a cake his crew pretends not to have bought, and a saxophone he pretends not to have brought.</p>\\n<p>Clinton, a former Rhodes Scholar from Hope, Arkansas, crossed the border at Blaine in March 1973, two weeks after President Reagan's \\\"Final Victory\\\" draft call reached his number. \\\"I had a letter from my draft board and a letter from Georgetown,\\\" he told The Globe in 1989. \\\"I chose the one that let me keep arguing.\\\" He has never been back. Washington's amnesty, promised by two Democratic candidates, never came.</p>\\n<p>He joined the Vancouver Fire Department in 1976, after two years teaching civics at a night school in Burnaby. He is remembered for the Granville Street hotel fire of 1987, when he went back into the building three times and carried out fourteen people, and for the speech he gave at the funeral of the two firefighters who did not come out. The speech ran 41 minutes. Nobody left.</p>\\n<p>His wife, Hillary Rodham, a Toronto constitutional lawyer, was elected to the House of Commons last year. Asked whether he ever thinks about the life he might have had in American politics, Captain Clinton laughed. \\\"Every day. Then the bell rings.\\\"</p>\"\n  }\n ],\n \"reagan_narrow\": [\n  {\n   \"endingHeader\": \"Sorry! You have lost the 1972 election.\",\n   \"imageUrl\": \"https://en.wikipedia.org/wiki/Special:FilePath/Campaign_event_in_California_-_NARA_-_194741.jpg\",\n   \"endingText\": \"\\n<p><b>SO CLOSE</b></p>\\n<p>Ohio goes at 2:40 in the morning, by eleven thousand votes. Then Illinois, where Mayor Daley's precincts report last, as they always do. By dawn, George McGovern is President-elect of the United States.</p>\\n<p>It was close enough to hurt everywhere: a few thousand votes in Cook County, a few more in Philadelphia, a debate answer I'd give anything to take back. My staff wants recounts in four states. Nancy wants me to sleep. Barry calls and says what everyone is thinking: \\\"We'll get the bastards in '76.\\\"</p>\\n<p>I tell the cameras that the people have spoken, and that I accept their judgment with gratitude. Then I go back to Sacramento, where I still have two years as Governor and a movement that didn't get the President it wanted, but got the leader it needed. Close isn't the end. It's an address on the map.</p>\"\n  },\n  {\n   \"endingHeader\": \"The Times (London) — October 14, 1975\",\n   \"imageUrl\": \"https://en.wikipedia.org/wiki/Special:FilePath/1973_Yom_Kippur_War_-_Golan_heights_theater.jpg\",\n   \"endingText\": \"\\n<p><b>ISRAEL FIGHTS WITH ITS BACK TO THE SEA</b></p>\\n<p>HAIFA — For the ninth day running, the guns of the Arab League's Unified Command can be heard from the terraces of Mount Carmel. Egyptian armour holds the Mitla and Gidi passes; Syrian and Iraqi divisions, having retaken the whole of the Golan, are pressing down the Hula valley towards the Sea of Galilee. Jordanian artillery shells the outskirts of Netanya. Israel, a country of three million people, is now fighting on a front less than fifteen miles from its own coastline.</p>\\n<p>The war began, as the last one did, on a holy day. What has changed is the sky. In 1973, an American airlift kept the Israeli Air Force flying. This spring, President McGovern ended the emergency arms programme and asked Congress for \\\"a policy of even-handed restraint.\\\" Soviet transports, meanwhile, land in Damascus every four hours.</p>\\n<p>In Tel Aviv, Prime Minister Rabin has called up every man and woman under fifty-five. Schools are field hospitals. At the American embassy, a queue of dual citizens stretches around the block, and the ambassador has stopped answering questions about whether the Sixth Fleet will move.</p>\\n<p>At the United Nations, the Security Council meets tonight for the fourth time this week. A senior Arab diplomat, asked whether the League would accept a ceasefire on the current lines, smiled and looked at his watch.</p>\"\n  }\n ],\n \"mcgovern_landslide\": [\n  {\n   \"endingHeader\": \"Congratulations! You have won the 1972 election.\",\n   \"imageUrl\": \"https://en.wikipedia.org/wiki/Special:FilePath/George_McGovern,_c_1972.jpg\",\n   \"endingText\": \"\\n<p><b>COME HOME, AMERICA</b></p>\\n<p>Nobody predicted it. Not Gallup, not Harris, not my own pollster, who is weeping openly in the corner of the Sioux Falls Coliseum. Ohio, Illinois, Pennsylvania, Michigan, California, Texas: the states fall one after another, and by midnight the networks are running out of superlatives.</p>\\n<p>Eight years of Barry Goldwater ended tonight, and so did the Reagan revolution, before it began. The kids who slept on church floors in New Hampshire, the union men who ignored George Meany, the Black churches, the farm wives, the veterans who'd had enough: they all came home at once.</p>\\n<p>Eleanor is the first to say it out loud, in the car, very quietly: \\\"George, they're going to expect everything.\\\" She's right. The war has to end in ninety days, the prisoners have to come home, and every promise I made in four thousand speeches is now a debt.</p>\\n<p>But tonight, for one night, I let myself believe what I've been telling them all year. America isn't finished. It just needed to be asked.</p>\"\n  },\n  {\n   \"endingHeader\": \"TIME — December 16, 1974\",\n   \"imageUrl\": \"\",\n   \"pong\": true,\n   \"endingText\": \"\\n<p><b>THE WAR IS OVER. LET'S PLAY.</b></p>\\n<p class=\\\"gg-pong-hint\\\">▶ Click the television screen to play Tele-Pong. Mouse or arrow keys; first to 7 wins.</p>\\n<p>SUNNYVALE, Calif. — Two years ago, Dave Kessler designed guidance computers for Lockheed's missile division. Then President McGovern cut the Pentagon's budget by a third, and Kessler, like eleven thousand other engineers in Santa Clara County, got a pink slip and a handshake. Today he runs a forty-man company in a converted orange-packing shed, and his product sits in every bar, bowling alley and pizza parlor in America. It is a television set that plays tennis.</p>\\n<p>The industry has a name for what happened: the Joystick Dividend. Atari, a tiny Sunnyvale firm that sold its first coin-operated table tennis game in 1972, now has three thousand employees and a waiting list of former defense contractors. A rival, Peacetime Electronics, sells a home version called <i>Tele-Pong</i> that plugs into the family TV. It is the most requested Christmas present in the country, ahead of the Pet Rock and well ahead of anything with a gun.</p>\\n<p>Not everyone is amused. The Republican minority leader calls the games \\\"a generation of children rotting in front of a screen while the Soviets build submarines.\\\" The Surgeon General has opened a study on \\\"televised tennis elbow.\\\" But in Sunnyvale, where the missile plants are quiet and the parking lots of the game companies are full, the mood is closer to a gold rush. \\\"We used to make machines that could hit a target on the other side of the world,\\\" Kessler says. \\\"Now we make one that hits a little white square. Honestly? I sleep better.\\\"</p>\"\n  }\n ],\n \"mcgovern_narrow\": [\n  {\n   \"endingHeader\": \"Sorry! You have lost the 1972 election.\",\n   \"imageUrl\": \"https://en.wikipedia.org/wiki/Special:FilePath/George_McGovern,_c_1972.jpg\",\n   \"endingText\": \"\\n<p><b>WHAT MIGHT HAVE BEEN</b></p>\\n<p>It came down to the last precincts of Ohio and Illinois, and it didn't come down our way. At four in the morning, Frank Mankiewicz turns off the television and says, to no one in particular, \\\"We were one good week away.\\\"</p>\\n<p>One good week. One fewer bad headline about my running mate search, one more debate, one more swing through Cleveland. Ronald Reagan will be the third Republican President in a row, and he'll inherit Barry's war with a smile on his face.</p>\\n<p>I go downstairs to thank the volunteers. Some of them are crying, and some are angry, and a few are already talking about 1976. I tell them the truth: that a movement that came this close isn't a movement that lost. That the war will end, because they made it impossible to pretend otherwise. That they should go home, sleep, and never let anyone tell them they were naïve.</p>\\n<p>Then Eleanor and I fly home to Mitchell, where the people who knew me before any of this are waiting at the airport with a banner that says simply: WELCOME HOME, GEORGE.</p>\"\n  },\n  {\n   \"endingHeader\": \"Variety — May 25, 1983\",\n   \"imageUrl\": \"https://en.wikipedia.org/wiki/Special:FilePath/Tampa_Theatre_Sign--7237.jpg\",\n   \"endingText\": \"\\n<p><b>LUCAS'S DARKEST CHAPTER BREAKS EVERY RECORD</b></p>\\n<p>HOLLYWOOD — <i>Star Wars: Episode VI — The Fall of the Republic</i> took $34 million in its first weekend, the biggest opening in the history of the motion picture business, and the most argued-about one.</p>\\n<p>Gone is the happy ending audiences were promised after <i>The Empire Strikes Back</i>. In its place: a long jungle war on a forest moon, where the Rebel Alliance fights a \\\"pacification campaign\\\" of bombing runs and burned villages; an Emperor who addresses his troops in a reasonable, sunny voice about \\\"finishing the job\\\"; and a final hour that sends half the audience out of theaters in tears. Our hero does not redeem his father. He buries his friends.</p>\\n<p>Lucas, who has never hidden that the saga began as a story about the Vietnam War, has been unusually blunt this time. \\\"When I started, I thought the war would be over by the third film,\\\" he told reporters at the Cannes press conference. \\\"It wasn't over by the sixth.\\\" The war in Indochina, now entering its nineteenth year under the third Republican Administration in a row, needs no introduction to anyone who bought a ticket.</p>\\n<p>The White House has declined to comment. The Pentagon, which had planned to call its new missile defense program \\\"Star Wars,\\\" has quietly renamed it.</p>\"\n  }\n ]\n};\nconst CLIPS = [{\"ids\": [5288, 5339], \"paper\": \"The Washington Post, 1973\", \"win\": \"OPERATION FINAL VICTORY: Reagan sends 100,000 more men north of the 17th Parallel. Hanoi evacuated.\", \"loss\": \"President McGovern signs the Geneva withdrawal accords; Reagan calls them “a receipt for surrender.”\"}, {\"ids\": [5425, 5289], \"paper\": \"TIME, 1974\", \"win\": \"VIETNAMIZATION COMPLETE: the last American combat brigade leaves Saigon to a ticker-tape parade in San Diego.\", \"loss\": \"Historians still debate whether Reagan's “peace with honor” plan would have ended the war sooner than McGovern's.\"}, {\"ids\": [5307], \"paper\": \"Aviation Week, 1975\", \"win\": \"NASA's budget triples; construction begins on the first permanent lunar habitat.\", \"loss\": \"NASA cuts its last Apollo flight. Reagan, on the radio: “We left a flag on the Moon. Someday we'll go back for it.”\"}, {\"ids\": [5430], \"paper\": \"The Houston Chronicle, 1974\", \"win\": \"Space center layoffs reach 9,000 as the President's “America First” budget pauses the Moon program.\", \"loss\": \"Houston remembers that Reagan, too, would have cut NASA.\"}, {\"ids\": [5314], \"paper\": \"Le Monde, 1974\", \"win\": \"LES ARMES AMÉRICAINES ARRIVENT À PARIS: the junta parades Pershing-escorted convoys down the Champs-Élysées.\", \"loss\": \"Washington freezes the junta's assets. General Massu calls the American President “a pacifist in cowboy boots.”\"}, {\"ids\": [5315], \"paper\": \"The Guardian, 1974\", \"win\": \"FREE FRANCE recognized by NATO; the southern rebels take Marseille with American rifles.\", \"loss\": \"The Free France government-in-exile closes its Brussels office for lack of funds.\"}, {\"ids\": [5316], \"paper\": \"The New York Times, 1973\", \"win\": \"NATO TROOPS IN PARIS. The occupation enters its sixth month; riots in Rome, Brussels and Amsterdam.\", \"loss\": \"Asked about his plan to occupy France, Reagan says only that “it was a different time.”\"}, {\"ids\": [5429], \"paper\": \"Fortune, 1975\", \"win\": \"THE REPUBLICAN NEW DEAL: two million jobs, a Wall Street in revolt, and a party that no longer knows what it believes.\", \"loss\": \"Economists still argue about Reagan's “Republican New Deal,” the most-quoted program never enacted.\"}, {\"ids\": [5427, 5324], \"paper\": \"The Wall Street Journal, 1974\", \"win\": \"Gold holds, the dollar holds, and Detroit doesn't: the Big Three close eleven plants in eighteen months.\", \"loss\": \"McGovern takes the dollar off gold. The gold bugs blame him for everything that follows, accurately or not.\"}, {\"ids\": [5426], \"paper\": \"The Birmingham News, 1973\", \"win\": \"Governor Wallace hails the new Administration as “the best friend the South has had since Jefferson Davis.”\", \"loss\": \"“Read my lips” enters the dictionary of political phrases nobody should ever say.\"}, {\"ids\": [5601], \"paper\": \"The Nation, 1974\", \"win\": \"The Domestic Order Act, extended to 1980, now holds 1,100 Americans without trial.\", \"loss\": \"President McGovern frees the last Domestic Order Act detainees on the steps of the Justice Department.\"}, {\"ids\": [5603], \"paper\": \"Newsweek, 1973\", \"win\": \"Congress repeals the detention provisions of the Domestic Order Act, at the President's request. Goldwater does not attend the signing.\", \"loss\": \"Reagan's call to repeal the Domestic Order Act is remembered as the moment conservatives began to split.\"}, {\"ids\": [5604], \"paper\": \"The Johannesburg Star, 1973\", \"win\": \"Washington recognizes the Pretoria junta; the U.S. Navy arrives at Simonstown.\", \"loss\": \"Under American sanctions, the Pretoria generals announce “a period of national reflection.”\"}, {\"ids\": [5605], \"paper\": \"Ebony, 1973\", \"win\": \"A Republican President's arms embargo on South Africa wins praise in Soweto and silence in Mississippi.\", \"loss\": \"Even in defeat, Reagan's stand against the Pretoria junta is remembered in Soweto.\"}, {\"ids\": [5376, 5416], \"paper\": \"The New York Times, 1973\", \"win\": \"THE LAST HELICOPTER: Ninety days after his inauguration, President McGovern welcomes the final troop ship home in San Francisco.\", \"loss\": \"President Reagan's divisions cross the Red River. McGovern, from the Senate floor: “I said this would happen. I take no pleasure in it.”\"}, {\"ids\": [5375, 5377], \"paper\": \"TIME, 1974\", \"win\": \"PEACE, SLOWLY: Elections in South Vietnam, the prisoners home, and Saigon still standing, for now.\", \"loss\": \"McGovern's withdrawal plan becomes required reading at the State Department, two years too late.\"}, {\"ids\": [5371], \"paper\": \"Le Figaro, 1973\", \"win\": \"Le Duc Tho and President McGovern sign the Paris accords in the Hall of Mirrors.\", \"loss\": \"The photograph of McGovern across from Le Duc Tho becomes a Republican campaign poster for a decade.\"}, {\"ids\": [5394], \"paper\": \"The Economist, 1975\", \"win\": \"THE DEMOGRANT: twelve million Americans lifted above the poverty line, and a deficit that terrifies Bonn.\", \"loss\": \"Economists still argue about McGovern's thousand-dollar plan, the most-mocked idea of 1972, now quietly studied.\"}, {\"ids\": [5395], \"paper\": \"Popular Mechanics, 1974\", \"win\": \"The Green Jobs Corps opens its 500th camp; the Cuyahoga River is declared fishable.\", \"loss\": \"Bridges, not bombers: the slogan outlives the campaign on a million bumper stickers.\"}, {\"ids\": [5409], \"paper\": \"The Detroit Free Press, 1974\", \"win\": \"The federal job guarantee hires its millionth worker at union wages.\", \"loss\": \"The UAW endorses the job guarantee plan for 1976. McGovern says he's flattered.\"}, {\"ids\": [5374], \"paper\": \"El Mercurio, 1973\", \"win\": \"President Allende visits Washington; the CIA station in Santiago is closed.\", \"loss\": \"In Santiago, the army moves against President Allende. McGovern's photograph with him circulates again.\"}, {\"ids\": [5412, 5411], \"paper\": \"Rolling Stone, 1974\", \"win\": \"Eighteen-year-olds sit on the President's Youth Council. Mitchell, S.D., becomes a pilgrimage site.\", \"loss\": \"The class of '72 goes back to campus, and then, slowly, into law school, city councils and Congress.\"}, {\"ids\": [5610], \"paper\": \"The Nation, 1973\", \"win\": \"DAY ONE: President McGovern repeals the Domestic Order Act and opens the FBI files. Four hundred detainees walk free.\", \"loss\": \"Under President Reagan, the Domestic Order Act is extended to 1980.\"}, {\"ids\": [5613], \"paper\": \"Ebony, 1973\", \"win\": \"UN arms embargo on South Africa passes with American support; the Pretoria junta begins secret talks.\", \"loss\": \"President Reagan recognizes the Pretoria junta. McGovern's sanctions bill dies in committee.\"}, {\"ids\": [5413], \"paper\": \"Le Monde, 1974\", \"win\": \"UN sanctions on every faction in France; the junta and the rebels meet in Geneva.\", \"loss\": \"The UN's French resolution dies under a Soviet veto.\"}];\nconst player = Number(campaignTrail_temp.candidate_id);\nif (window.GG68 && window.GG68.checkEnd) window.GG68.checkEnd(out, quickstats);\n\n// Coupures de presse selon les choix du joueur (5 au plus)\nfunction clippings(won) {\n  const chosen = new Set((campaignTrail_temp.player_answers || []).map(Number));\n  const list = CLIPS.filter(c => c.ids.some(id => chosen.has(id))).slice(0, 5);\n  if (!list.length) return \"\";\n  return '<div class=\"gg-clips\"><p class=\"gg-clips-title\">In the years that followed</p>' +\n    list.map(c => '<div class=\"gg-clip\"><span class=\"gg-clip-paper\">' + c.paper + '</span>' +\n                  (won ? c.win : c.loss) + '</div>').join(\"\") + '</div>';\n}\n\nfunction fallback() {\n  const c = (campaignTrail_temp.candidate_json || []).find(x => Number(x.pk) === player);\n  return c ? String(c.fields.image_url).replace(/\"/g, \"%22\") : \"\";\n}\nfunction show(key, clipsWon) {\n  const S = END[key] || [];\n  const n = S.length;\n  const nav = (k) => n < 2 ? \"\" : '<div class=\"gg-slide-nav\">' +\n      (k > 0 ? '<button type=\"button\" class=\"gg-slide-back\">&#9664; Back</button>' : '') +\n      '<span>' + (k + 1) + ' / ' + n + '</span>' +\n      (k < n - 1 ? '<button type=\"button\" class=\"gg-slide-next\">Next &#9654;</button>' : '') + '</div>';\n  return '<div class=\"gg-slides\">' + S.map((s, k) =>\n    '<div class=\"gg-ending gg-slide gg-slide' + (k + 1) + '\">' +\n      '<h3 class=\"gg-ending-title\">' + (s.endingHeader || \"\") + '</h3>' +\n      (s.pong ? '<div class=\"gg-ending-img gg-pong\" title=\"Click to play\"><canvas></canvas></div>' :\n       s.imageUrl ? '<img class=\"gg-ending-img\" data-fallback=\"' + fallback() + '\" src=\"' + s.imageUrl + '\" onerror=\"this.onerror=null;this.src=this.dataset.fallback\">' : '') +\n      '<div class=\"gg-ending-text\">' + (String(s.endingText || \"\").trim().charAt(0) === \"<\" ? s.endingText : '<p>' + (s.endingText || \"\") + '</p>') +\n        (k === 0 && clipsWon !== undefined ? clippings(clipsWon) : \"\") + nav(k) + '</div>' +\n    '</div>').join(\"\") + '</div>';\n}\n\nif (window.GG72_PRIMARY) return show(\"primary_\" + window.GG72_PRIMARY);\nconst side = player === 201 ? \"mcgovern\" : \"reagan\";\nconst ev = Number(quickstats && quickstats[0]) || 0;\nif (out === \"tie\") return show(side + \"_tie\");\nif (out === \"win\") return show(side + (ev >= 400 ? \"_landslide\" : \"_win\"), true);\nreturn show(side + (ev >= 200 ? \"_narrow\" : \"_loss\"), false);\n";
  campaignTrail_temp.multiple_endings = true;
} catch (err) { console.warn("[1968] endings", err); }
window.GG_CREDIT_TITLE = "1972: Go With Goldwater";

// =====================================================================
//  Crédits de l'auteur — affichés dans la page Further Reading
// =====================================================================
(function () {
  const TXT = "Created by Beneficial-Material2 (u/Beneficial-Material2) & Petite Loutre";
  const HTML = '<span class="gg-credit-star">★</span> ' + (window.GG_CREDIT_TITLE || "") +
    ' — created by <b>Beneficial-Material2</b> (<a href="https://www.reddit.com/user/Beneficial-Material2/" target="_blank" rel="noopener" style="color:#ffb347!important;text-decoration:underline">u/Beneficial-Material2</a>) &amp; <b>Petite Loutre</b> <span class="gg-credit-star">★</span>';
  function put() {
    try {
      const old = document.getElementById("gg-credit"); if (old) old.remove();
      // Également dans la page Further Reading
      const rd = document.querySelector(".gg-reading");
      if (rd && !rd.querySelector(".gg-reading-credit")) {
        const p = document.createElement("p");
        p.className = "gg-reading-credit";
        p.innerHTML = "<b>" + TXT.replace("Created by", "This mod was created by") + ".</b>";
        rd.insertBefore(p, rd.firstChild);
      }
    } catch (e) {}
  }
  put();
  setInterval(put, 1500);
})();
