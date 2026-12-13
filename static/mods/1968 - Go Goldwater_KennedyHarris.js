// =====================================================================
//  1968: GO WITH GOLDWATER  —  CODE 2
//  Format classique New Campaign Trail (modèle : The Heir)
//  Ce code est exécuté APRÈS le choix du candidat et du colistier :
//  on construit donc la liste de questions selon le camp choisi.
// =====================================================================
(() => {
const e = campaignTrail_temp;

e.states_json = [
 {
  "model": "campaign_trail.state",
  "pk": 181,
  "fields": {
   "name": "Alabama",
   "abbr": "AL",
   "electoral_votes": 10,
   "popular_votes": 917413,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 182,
  "fields": {
   "name": "Alaska",
   "abbr": "AK",
   "electoral_votes": 3,
   "popular_votes": 88746,
   "poll_closing_time": 420,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 183,
  "fields": {
   "name": "Arizona",
   "abbr": "AZ",
   "electoral_votes": 5,
   "popular_votes": 458024,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 184,
  "fields": {
   "name": "Arkansas",
   "abbr": "AR",
   "electoral_votes": 6,
   "popular_votes": 639632,
   "poll_closing_time": 150,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 185,
  "fields": {
   "name": "California",
   "abbr": "CA",
   "electoral_votes": 40,
   "popular_votes": 7193311,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 186,
  "fields": {
   "name": "Colorado",
   "abbr": "CO",
   "electoral_votes": 6,
   "popular_votes": 804134,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 187,
  "fields": {
   "name": "Connecticut",
   "abbr": "CT",
   "electoral_votes": 8,
   "popular_votes": 1316202,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 188,
  "fields": {
   "name": "Delaware",
   "abbr": "DE",
   "electoral_votes": 3,
   "popular_votes": 204148,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 189,
  "fields": {
   "name": "Florida",
   "abbr": "FL",
   "electoral_votes": 14,
   "popular_votes": 2127852,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 190,
  "fields": {
   "name": "Georgia",
   "abbr": "GA",
   "electoral_votes": 12,
   "popular_votes": 1257479,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 191,
  "fields": {
   "name": "Hawaii",
   "abbr": "HI",
   "electoral_votes": 4,
   "popular_votes": 281810,
   "poll_closing_time": 360,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 192,
  "fields": {
   "name": "Idaho",
   "abbr": "ID",
   "electoral_votes": 4,
   "popular_votes": 331691,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 193,
  "fields": {
   "name": "Illinois",
   "abbr": "IL",
   "electoral_votes": 26,
   "popular_votes": 4804537,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 194,
  "fields": {
   "name": "Indiana",
   "abbr": "IN",
   "electoral_votes": 13,
   "popular_votes": 2242082,
   "poll_closing_time": 0,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 195,
  "fields": {
   "name": "Iowa",
   "abbr": "IA",
   "electoral_votes": 9,
   "popular_votes": 1285759,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 196,
  "fields": {
   "name": "Kansas",
   "abbr": "KS",
   "electoral_votes": 7,
   "popular_votes": 1001775,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 197,
  "fields": {
   "name": "Kentucky",
   "abbr": "KY",
   "electoral_votes": 9,
   "popular_votes": 1001775,
   "poll_closing_time": 0,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 198,
  "fields": {
   "name": "Louisiana",
   "abbr": "LA",
   "electoral_votes": 10,
   "popular_votes": 1097450,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 199,
  "fields": {
   "name": "Maine",
   "abbr": "ME",
   "electoral_votes": 4,
   "popular_votes": 499374,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 200,
  "fields": {
   "name": "Maryland",
   "abbr": "MD",
   "electoral_votes": 10,
   "popular_votes": 1397078,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 201,
  "fields": {
   "name": "Massachusetts",
   "abbr": "MA",
   "electoral_votes": 14,
   "popular_votes": 2554197,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 202,
  "fields": {
   "name": "Michigan",
   "abbr": "MI",
   "electoral_votes": 21,
   "popular_votes": 4213506,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 203,
  "fields": {
   "name": "Minnesota",
   "abbr": "MN",
   "electoral_votes": 10,
   "popular_votes": 1770954,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 204,
  "fields": {
   "name": "Mississippi",
   "abbr": "MS",
   "electoral_votes": 7,
   "popular_votes": 749711,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 205,
  "fields": {
   "name": "Missouri",
   "abbr": "MO",
   "electoral_votes": 12,
   "popular_votes": 2,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 206,
  "fields": {
   "name": "Montana",
   "abbr": "MT",
   "electoral_votes": 4,
   "popular_votes": 328645,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 207,
  "fields": {
   "name": "Nebraska",
   "abbr": "NE",
   "electoral_votes": 5,
   "popular_votes": 604,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 208,
  "fields": {
   "name": "Nevada",
   "abbr": "NV",
   "electoral_votes": 3,
   "popular_votes": 186127,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 209,
  "fields": {
   "name": "New Hampshire",
   "abbr": "NH",
   "electoral_votes": 4,
   "popular_votes": 349743,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 210,
  "fields": {
   "name": "New Jersey",
   "abbr": "NJ",
   "electoral_votes": 17,
   "popular_votes": 3060828,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 211,
  "fields": {
   "name": "New Mexico",
   "abbr": "NM",
   "electoral_votes": 4,
   "popular_votes": 386558,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 212,
  "fields": {
   "name": "New York",
   "abbr": "NY",
   "electoral_votes": 43,
   "popular_votes": 7104998,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 213,
  "fields": {
   "name": "North Carolina",
   "abbr": "NC",
   "electoral_votes": 13,
   "popular_votes": 1744859,
   "poll_closing_time": 90,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 214,
  "fields": {
   "name": "North Dakota",
   "abbr": "ND",
   "electoral_votes": 3,
   "popular_votes": 283590,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 215,
  "fields": {
   "name": "Ohio",
   "abbr": "OH",
   "electoral_votes": 26,
   "popular_votes": 4545027,
   "poll_closing_time": 90,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 216,
  "fields": {
   "name": "Oklahoma",
   "abbr": "OK",
   "electoral_votes": 8,
   "popular_votes": 1091023,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 217,
  "fields": {
   "name": "Oregon",
   "abbr": "OR",
   "electoral_votes": 6,
   "popular_votes": 790483,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 218,
  "fields": {
   "name": "Pennsylvania",
   "abbr": "PA",
   "electoral_votes": 29,
   "popular_votes": 4661193,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 219,
  "fields": {
   "name": "Rhode Island",
   "abbr": "RI",
   "electoral_votes": 4,
   "popular_votes": 461550,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 220,
  "fields": {
   "name": "South Carolina",
   "abbr": "SC",
   "electoral_votes": 8,
   "popular_votes": 797001,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 221,
  "fields": {
   "name": "South Dakota",
   "abbr": "SD",
   "electoral_votes": 4,
   "popular_votes": 325726,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 222,
  "fields": {
   "name": "Tennessee",
   "abbr": "TN",
   "electoral_votes": 11,
   "popular_votes": 1191969,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 223,
  "fields": {
   "name": "Texas",
   "abbr": "TX",
   "electoral_votes": 25,
   "popular_votes": 3019012,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 224,
  "fields": {
   "name": "Utah",
   "abbr": "UT",
   "electoral_votes": 4,
   "popular_votes": 447588,
   "poll_closing_time": 240,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 225,
  "fields": {
   "name": "Vermont",
   "abbr": "VT",
   "electoral_votes": 3,
   "popular_votes": 189948,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 226,
  "fields": {
   "name": "Virginia",
   "abbr": "VA",
   "electoral_votes": 12,
   "popular_votes": 2040710,
   "poll_closing_time": 60,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 227,
  "fields": {
   "name": "Washington",
   "abbr": "WA",
   "electoral_votes": 9,
   "popular_votes": 1438605,
   "poll_closing_time": 300,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 228,
  "fields": {
   "name": "Washington DC",
   "abbr": "DC",
   "electoral_votes": 3,
   "popular_votes": 144518,
   "poll_closing_time": 120,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 229,
  "fields": {
   "name": "West Virginia",
   "abbr": "WV",
   "electoral_votes": 7,
   "popular_votes": 916238,
   "poll_closing_time": 90,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 230,
  "fields": {
   "name": "Wisconsin",
   "abbr": "WI",
   "electoral_votes": 12,
   "popular_votes": 1812364,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 },
 {
  "model": "campaign_trail.state",
  "pk": 231,
  "fields": {
   "name": "Wyoming",
   "abbr": "WY",
   "electoral_votes": 3,
   "popular_votes": 159647,
   "poll_closing_time": 180,
   "winner_take_all_flg": 1,
   "election": 20
  }
 }
];

e.issues_json = [
 {
  "model": "campaign_trail.issue",
  "pk": 27,
  "fields": {
   "name": "Vietnam",
   "description": "",
   "stance_1": "Hawkish",
   "stance_desc_1": "",
   "stance_2": "Somewhat Hawkish",
   "stance_desc_2": "",
   "stance_3": "Moderate",
   "stance_desc_3": "",
   "stance_4": "Somewhat Dovish",
   "stance_desc_4": "",
   "stance_5": "Dovish",
   "stance_desc_5": "",
   "stance_6": "Peace Now",
   "stance_desc_6": "",
   "stance_7": "Very Liberal",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 28,
  "fields": {
   "name": "Civil Rights",
   "description": "",
   "stance_1": "Segregationist",
   "stance_desc_1": "",
   "stance_2": "Conservative",
   "stance_desc_2": "",
   "stance_3": "Conservative",
   "stance_desc_3": "",
   "stance_4": "Moderate",
   "stance_desc_4": "",
   "stance_5": "Liberal",
   "stance_desc_5": "",
   "stance_6": "Liberal",
   "stance_desc_6": "",
   "stance_7": "Very Liberal",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 29,
  "fields": {
   "name": "Law and Order",
   "description": "",
   "stance_1": "Very Conservative",
   "stance_desc_1": "",
   "stance_2": "Conservative",
   "stance_desc_2": "",
   "stance_3": "Conservative",
   "stance_desc_3": "",
   "stance_4": "Moderate",
   "stance_desc_4": "",
   "stance_5": "Liberal",
   "stance_desc_5": "",
   "stance_6": "Liberal",
   "stance_desc_6": "",
   "stance_7": "Very Liberal",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 30,
  "fields": {
   "name": "Goldwater's presidency",
   "description": "",
   "stance_1": "In your heart, you know he's right",
   "stance_desc_1": "",
   "stance_2": "Mr. Conservative",
   "stance_desc_2": "",
   "stance_3": "The Conscience of a Conservative",
   "stance_desc_3": "",
   "stance_4": "The Arizona Cowboy",
   "stance_desc_4": "",
   "stance_5": "Mad Bomber",
   "stance_desc_5": "",
   "stance_6": "Extremis",
   "stance_desc_6": "",
   "stance_7": "In your guts, you know he's nuts",
   "stance_desc_7": "",
   "election": 20
  }
 },
 {
  "model": "campaign_trail.issue",
  "pk": 31,
  "fields": {
   "name": "Limited Government",
   "description": "",
   "stance_1": "Very Unpopular",
   "stance_desc_1": "",
   "stance_2": "Unpopular",
   "stance_desc_2": "",
   "stance_3": "Unpopular",
   "stance_desc_3": "",
   "stance_4": "Neutral",
   "stance_desc_4": "",
   "stance_5": "Popular",
   "stance_desc_5": "",
   "stance_6": "Popular",
   "stance_desc_6": "",
   "stance_7": "Very Popular",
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
   "state": 181,
   "issue": 27,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10002,
  "fields": {
   "state": 181,
   "issue": 28,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10003,
  "fields": {
   "state": 181,
   "issue": 29,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10004,
  "fields": {
   "state": 181,
   "issue": 30,
   "state_issue_score": -0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10005,
  "fields": {
   "state": 181,
   "issue": 31,
   "state_issue_score": 0.7,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10006,
  "fields": {
   "state": 182,
   "issue": 27,
   "state_issue_score": -0.73,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10007,
  "fields": {
   "state": 182,
   "issue": 28,
   "state_issue_score": -0.4,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10008,
  "fields": {
   "state": 182,
   "issue": 29,
   "state_issue_score": -0.92,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10009,
  "fields": {
   "state": 182,
   "issue": 30,
   "state_issue_score": -0.32,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10010,
  "fields": {
   "state": 182,
   "issue": 31,
   "state_issue_score": 1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10011,
  "fields": {
   "state": 183,
   "issue": 27,
   "state_issue_score": -0.92,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10012,
  "fields": {
   "state": 183,
   "issue": 28,
   "state_issue_score": -0.3,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10013,
  "fields": {
   "state": 183,
   "issue": 29,
   "state_issue_score": -0.92,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10014,
  "fields": {
   "state": 183,
   "issue": 30,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10015,
  "fields": {
   "state": 183,
   "issue": 31,
   "state_issue_score": 0.72,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10016,
  "fields": {
   "state": 184,
   "issue": 27,
   "state_issue_score": -0.88,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10017,
  "fields": {
   "state": 184,
   "issue": 28,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10018,
  "fields": {
   "state": 184,
   "issue": 29,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10019,
  "fields": {
   "state": 184,
   "issue": 30,
   "state_issue_score": -0.53,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10020,
  "fields": {
   "state": 184,
   "issue": 31,
   "state_issue_score": 0.602,
   "weight": 1.5
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10021,
  "fields": {
   "state": 185,
   "issue": 27,
   "state_issue_score": 0.06,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10022,
  "fields": {
   "state": 185,
   "issue": 28,
   "state_issue_score": 0.35,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10023,
  "fields": {
   "state": 185,
   "issue": 29,
   "state_issue_score": -0.37,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10024,
  "fields": {
   "state": 185,
   "issue": 30,
   "state_issue_score": 0.33,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10025,
  "fields": {
   "state": 185,
   "issue": 31,
   "state_issue_score": -0.04,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10026,
  "fields": {
   "state": 186,
   "issue": 27,
   "state_issue_score": -0.27,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10027,
  "fields": {
   "state": 186,
   "issue": 28,
   "state_issue_score": -0.06,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10028,
  "fields": {
   "state": 186,
   "issue": 29,
   "state_issue_score": -0.48,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10029,
  "fields": {
   "state": 186,
   "issue": 30,
   "state_issue_score": -0.086,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10030,
  "fields": {
   "state": 186,
   "issue": 31,
   "state_issue_score": 0.17,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10031,
  "fields": {
   "state": 187,
   "issue": 27,
   "state_issue_score": 0.467,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10032,
  "fields": {
   "state": 187,
   "issue": 28,
   "state_issue_score": 0.567,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10033,
  "fields": {
   "state": 187,
   "issue": 29,
   "state_issue_score": 0.467,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10034,
  "fields": {
   "state": 187,
   "issue": 30,
   "state_issue_score": 0.467,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10035,
  "fields": {
   "state": 187,
   "issue": 31,
   "state_issue_score": -0.52,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10036,
  "fields": {
   "state": 188,
   "issue": 27,
   "state_issue_score": 0.278,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10037,
  "fields": {
   "state": 188,
   "issue": 28,
   "state_issue_score": 0.378,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10038,
  "fields": {
   "state": 188,
   "issue": 29,
   "state_issue_score": 0.03,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10039,
  "fields": {
   "state": 188,
   "issue": 30,
   "state_issue_score": 0.78,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10040,
  "fields": {
   "state": 188,
   "issue": 31,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10041,
  "fields": {
   "state": 189,
   "issue": 27,
   "state_issue_score": -0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10042,
  "fields": {
   "state": 189,
   "issue": 28,
   "state_issue_score": -0.75,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10043,
  "fields": {
   "state": 189,
   "issue": 29,
   "state_issue_score": -0.91,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10044,
  "fields": {
   "state": 189,
   "issue": 30,
   "state_issue_score": -0.63,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10045,
  "fields": {
   "state": 189,
   "issue": 31,
   "state_issue_score": 0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10046,
  "fields": {
   "state": 190,
   "issue": 27,
   "state_issue_score": -0.98,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10047,
  "fields": {
   "state": 190,
   "issue": 28,
   "state_issue_score": -0.93,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10048,
  "fields": {
   "state": 190,
   "issue": 29,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10049,
  "fields": {
   "state": 190,
   "issue": 30,
   "state_issue_score": -0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10050,
  "fields": {
   "state": 190,
   "issue": 31,
   "state_issue_score": 0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10051,
  "fields": {
   "state": 191,
   "issue": 27,
   "state_issue_score": -0.3,
   "weight": 0.3
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10052,
  "fields": {
   "state": 191,
   "issue": 28,
   "state_issue_score": 0.702,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10053,
  "fields": {
   "state": 191,
   "issue": 29,
   "state_issue_score": 0.06,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10054,
  "fields": {
   "state": 191,
   "issue": 30,
   "state_issue_score": 0.602,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10055,
  "fields": {
   "state": 191,
   "issue": 31,
   "state_issue_score": -0.41,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10056,
  "fields": {
   "state": 192,
   "issue": 27,
   "state_issue_score": -0.807,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10057,
  "fields": {
   "state": 192,
   "issue": 28,
   "state_issue_score": -0.36,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10058,
  "fields": {
   "state": 192,
   "issue": 29,
   "state_issue_score": -0.807,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10059,
  "fields": {
   "state": 192,
   "issue": 30,
   "state_issue_score": -0.45,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10060,
  "fields": {
   "state": 192,
   "issue": 31,
   "state_issue_score": 0.73,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10061,
  "fields": {
   "state": 193,
   "issue": 27,
   "state_issue_score": -0.07,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10062,
  "fields": {
   "state": 193,
   "issue": 28,
   "state_issue_score": 0.13,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10063,
  "fields": {
   "state": 193,
   "issue": 29,
   "state_issue_score": 0.05,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10064,
  "fields": {
   "state": 193,
   "issue": 30,
   "state_issue_score": 0.11,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10065,
  "fields": {
   "state": 193,
   "issue": 31,
   "state_issue_score": 0,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10066,
  "fields": {
   "state": 194,
   "issue": 27,
   "state_issue_score": -0.76,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10067,
  "fields": {
   "state": 194,
   "issue": 28,
   "state_issue_score": -0.31,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10068,
  "fields": {
   "state": 194,
   "issue": 29,
   "state_issue_score": -0.69,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10069,
  "fields": {
   "state": 194,
   "issue": 30,
   "state_issue_score": -0.35,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10070,
  "fields": {
   "state": 194,
   "issue": 31,
   "state_issue_score": 0.43,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10071,
  "fields": {
   "state": 195,
   "issue": 27,
   "state_issue_score": -0.48,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10072,
  "fields": {
   "state": 195,
   "issue": 28,
   "state_issue_score": -0.26,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10073,
  "fields": {
   "state": 195,
   "issue": 29,
   "state_issue_score": -0.37,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10074,
  "fields": {
   "state": 195,
   "issue": 30,
   "state_issue_score": 0.09,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10075,
  "fields": {
   "state": 195,
   "issue": 31,
   "state_issue_score": 0.46,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10076,
  "fields": {
   "state": 196,
   "issue": 27,
   "state_issue_score": -0.525,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10077,
  "fields": {
   "state": 196,
   "issue": 28,
   "state_issue_score": -0.6,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10078,
  "fields": {
   "state": 196,
   "issue": 29,
   "state_issue_score": -0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10079,
  "fields": {
   "state": 196,
   "issue": 30,
   "state_issue_score": -0.625,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10080,
  "fields": {
   "state": 196,
   "issue": 31,
   "state_issue_score": 0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10081,
  "fields": {
   "state": 197,
   "issue": 27,
   "state_issue_score": -0.45,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10082,
  "fields": {
   "state": 197,
   "issue": 28,
   "state_issue_score": -0.52,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10083,
  "fields": {
   "state": 197,
   "issue": 29,
   "state_issue_score": -0.45,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10084,
  "fields": {
   "state": 197,
   "issue": 30,
   "state_issue_score": -0.16,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10085,
  "fields": {
   "state": 197,
   "issue": 31,
   "state_issue_score": 0.7,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10086,
  "fields": {
   "state": 198,
   "issue": 27,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10087,
  "fields": {
   "state": 198,
   "issue": 28,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10088,
  "fields": {
   "state": 198,
   "issue": 29,
   "state_issue_score": -0.91,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10089,
  "fields": {
   "state": 198,
   "issue": 30,
   "state_issue_score": -0.68,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10090,
  "fields": {
   "state": 198,
   "issue": 31,
   "state_issue_score": 0.58,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10091,
  "fields": {
   "state": 199,
   "issue": 27,
   "state_issue_score": 0.12,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10092,
  "fields": {
   "state": 199,
   "issue": 28,
   "state_issue_score": 0.24,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10093,
  "fields": {
   "state": 199,
   "issue": 29,
   "state_issue_score": -0.33,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10094,
  "fields": {
   "state": 199,
   "issue": 30,
   "state_issue_score": 0.18,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10095,
  "fields": {
   "state": 199,
   "issue": 31,
   "state_issue_score": 0.16,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10096,
  "fields": {
   "state": 200,
   "issue": 27,
   "state_issue_score": 0.09,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10097,
  "fields": {
   "state": 200,
   "issue": 28,
   "state_issue_score": -0.06,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10098,
  "fields": {
   "state": 200,
   "issue": 29,
   "state_issue_score": -0.08,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10099,
  "fields": {
   "state": 200,
   "issue": 30,
   "state_issue_score": 0.73,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10100,
  "fields": {
   "state": 200,
   "issue": 31,
   "state_issue_score": -0.62,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10101,
  "fields": {
   "state": 201,
   "issue": 27,
   "state_issue_score": 0.79,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10102,
  "fields": {
   "state": 201,
   "issue": 28,
   "state_issue_score": 0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10103,
  "fields": {
   "state": 201,
   "issue": 29,
   "state_issue_score": 0.79,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10104,
  "fields": {
   "state": 201,
   "issue": 30,
   "state_issue_score": 0.79,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10105,
  "fields": {
   "state": 201,
   "issue": 31,
   "state_issue_score": -0.72,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10106,
  "fields": {
   "state": 202,
   "issue": 27,
   "state_issue_score": 0.14,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10107,
  "fields": {
   "state": 202,
   "issue": 28,
   "state_issue_score": 0.07,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10108,
  "fields": {
   "state": 202,
   "issue": 29,
   "state_issue_score": -0.13,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10109,
  "fields": {
   "state": 202,
   "issue": 30,
   "state_issue_score": 0.22,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10110,
  "fields": {
   "state": 202,
   "issue": 31,
   "state_issue_score": 0.383,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10111,
  "fields": {
   "state": 203,
   "issue": 27,
   "state_issue_score": 0.63,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10112,
  "fields": {
   "state": 203,
   "issue": 28,
   "state_issue_score": 0.317,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10113,
  "fields": {
   "state": 203,
   "issue": 29,
   "state_issue_score": 0.217,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10114,
  "fields": {
   "state": 203,
   "issue": 30,
   "state_issue_score": 0.89,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10115,
  "fields": {
   "state": 203,
   "issue": 31,
   "state_issue_score": -0.47,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10116,
  "fields": {
   "state": 204,
   "issue": 27,
   "state_issue_score": -0.94,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10117,
  "fields": {
   "state": 204,
   "issue": 28,
   "state_issue_score": -0.87,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10118,
  "fields": {
   "state": 204,
   "issue": 29,
   "state_issue_score": -0.73,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10119,
  "fields": {
   "state": 204,
   "issue": 30,
   "state_issue_score": -0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10120,
  "fields": {
   "state": 204,
   "issue": 31,
   "state_issue_score": 0.82,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10121,
  "fields": {
   "state": 205,
   "issue": 27,
   "state_issue_score": -0.48,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10122,
  "fields": {
   "state": 205,
   "issue": 28,
   "state_issue_score": -0.07,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10123,
  "fields": {
   "state": 205,
   "issue": 29,
   "state_issue_score": -0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10124,
  "fields": {
   "state": 205,
   "issue": 30,
   "state_issue_score": -0.09,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10125,
  "fields": {
   "state": 205,
   "issue": 31,
   "state_issue_score": 0.33,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10126,
  "fields": {
   "state": 206,
   "issue": 27,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10127,
  "fields": {
   "state": 206,
   "issue": 28,
   "state_issue_score": -0.56,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10128,
  "fields": {
   "state": 206,
   "issue": 29,
   "state_issue_score": -0.88,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10129,
  "fields": {
   "state": 206,
   "issue": 30,
   "state_issue_score": -0.33,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10130,
  "fields": {
   "state": 206,
   "issue": 31,
   "state_issue_score": 0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10131,
  "fields": {
   "state": 207,
   "issue": 27,
   "state_issue_score": -0.92,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10132,
  "fields": {
   "state": 207,
   "issue": 28,
   "state_issue_score": -0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10133,
  "fields": {
   "state": 207,
   "issue": 29,
   "state_issue_score": -0.625,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10134,
  "fields": {
   "state": 207,
   "issue": 30,
   "state_issue_score": -0.65,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10135,
  "fields": {
   "state": 207,
   "issue": 31,
   "state_issue_score": 0.58,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10136,
  "fields": {
   "state": 208,
   "issue": 27,
   "state_issue_score": -0.73,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10137,
  "fields": {
   "state": 208,
   "issue": 28,
   "state_issue_score": -0.12,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10138,
  "fields": {
   "state": 208,
   "issue": 29,
   "state_issue_score": -0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10139,
  "fields": {
   "state": 208,
   "issue": 30,
   "state_issue_score": -0.114,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10140,
  "fields": {
   "state": 208,
   "issue": 31,
   "state_issue_score": 0.57,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10141,
  "fields": {
   "state": 209,
   "issue": 27,
   "state_issue_score": -0.35,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10142,
  "fields": {
   "state": 209,
   "issue": 28,
   "state_issue_score": 0.1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10143,
  "fields": {
   "state": 209,
   "issue": 29,
   "state_issue_score": -0.46,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10144,
  "fields": {
   "state": 209,
   "issue": 30,
   "state_issue_score": 0.1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10145,
  "fields": {
   "state": 209,
   "issue": 31,
   "state_issue_score": 0.52,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10146,
  "fields": {
   "state": 210,
   "issue": 27,
   "state_issue_score": 0.337,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10147,
  "fields": {
   "state": 210,
   "issue": 28,
   "state_issue_score": 0.437,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10148,
  "fields": {
   "state": 210,
   "issue": 29,
   "state_issue_score": -0.02,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10149,
  "fields": {
   "state": 210,
   "issue": 30,
   "state_issue_score": 0.337,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10150,
  "fields": {
   "state": 210,
   "issue": 31,
   "state_issue_score": -0.16,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10151,
  "fields": {
   "state": 211,
   "issue": 27,
   "state_issue_score": -0.43,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10152,
  "fields": {
   "state": 211,
   "issue": 28,
   "state_issue_score": 0.03,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10153,
  "fields": {
   "state": 211,
   "issue": 29,
   "state_issue_score": -0.66,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10154,
  "fields": {
   "state": 211,
   "issue": 30,
   "state_issue_score": 0.05,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10155,
  "fields": {
   "state": 211,
   "issue": 31,
   "state_issue_score": 0.31,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10156,
  "fields": {
   "state": 212,
   "issue": 27,
   "state_issue_score": 0.654,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10157,
  "fields": {
   "state": 212,
   "issue": 28,
   "state_issue_score": 0.754,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10158,
  "fields": {
   "state": 212,
   "issue": 29,
   "state_issue_score": 0.35,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10159,
  "fields": {
   "state": 212,
   "issue": 30,
   "state_issue_score": 0.654,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10160,
  "fields": {
   "state": 212,
   "issue": 31,
   "state_issue_score": -0.79,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10161,
  "fields": {
   "state": 213,
   "issue": 27,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10162,
  "fields": {
   "state": 213,
   "issue": 28,
   "state_issue_score": -0.89,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10163,
  "fields": {
   "state": 213,
   "issue": 29,
   "state_issue_score": -0.89,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10164,
  "fields": {
   "state": 213,
   "issue": 30,
   "state_issue_score": -0.6,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10165,
  "fields": {
   "state": 213,
   "issue": 31,
   "state_issue_score": 0.24,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10166,
  "fields": {
   "state": 214,
   "issue": 27,
   "state_issue_score": -0.86,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10167,
  "fields": {
   "state": 214,
   "issue": 28,
   "state_issue_score": -0.6,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10168,
  "fields": {
   "state": 214,
   "issue": 29,
   "state_issue_score": -0.625,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10169,
  "fields": {
   "state": 214,
   "issue": 30,
   "state_issue_score": -0.61,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10170,
  "fields": {
   "state": 214,
   "issue": 31,
   "state_issue_score": 0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10171,
  "fields": {
   "state": 215,
   "issue": 27,
   "state_issue_score": -0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10172,
  "fields": {
   "state": 215,
   "issue": 28,
   "state_issue_score": 0.069,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10173,
  "fields": {
   "state": 215,
   "issue": 29,
   "state_issue_score": -0.56,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10174,
  "fields": {
   "state": 215,
   "issue": 30,
   "state_issue_score": -0.031,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10175,
  "fields": {
   "state": 215,
   "issue": 31,
   "state_issue_score": 0.141,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10176,
  "fields": {
   "state": 216,
   "issue": 27,
   "state_issue_score": -0.98,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10177,
  "fields": {
   "state": 216,
   "issue": 28,
   "state_issue_score": -0.53,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10178,
  "fields": {
   "state": 216,
   "issue": 29,
   "state_issue_score": -0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10179,
  "fields": {
   "state": 216,
   "issue": 30,
   "state_issue_score": -0.29,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10180,
  "fields": {
   "state": 216,
   "issue": 31,
   "state_issue_score": 0.58,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10181,
  "fields": {
   "state": 217,
   "issue": 27,
   "state_issue_score": 0.62,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10182,
  "fields": {
   "state": 217,
   "issue": 28,
   "state_issue_score": 0.32,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10183,
  "fields": {
   "state": 217,
   "issue": 29,
   "state_issue_score": -0.21,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10184,
  "fields": {
   "state": 217,
   "issue": 30,
   "state_issue_score": 0.217,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10185,
  "fields": {
   "state": 217,
   "issue": 31,
   "state_issue_score": -0.03,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10186,
  "fields": {
   "state": 218,
   "issue": 27,
   "state_issue_score": -0.27,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10187,
  "fields": {
   "state": 218,
   "issue": 28,
   "state_issue_score": -0.02,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10188,
  "fields": {
   "state": 218,
   "issue": 29,
   "state_issue_score": -0.39,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10189,
  "fields": {
   "state": 218,
   "issue": 30,
   "state_issue_score": 0.37,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10190,
  "fields": {
   "state": 218,
   "issue": 31,
   "state_issue_score": -0.29,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10191,
  "fields": {
   "state": 219,
   "issue": 27,
   "state_issue_score": 0.833,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10192,
  "fields": {
   "state": 219,
   "issue": 28,
   "state_issue_score": 0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10193,
  "fields": {
   "state": 219,
   "issue": 29,
   "state_issue_score": 0.833,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10194,
  "fields": {
   "state": 219,
   "issue": 30,
   "state_issue_score": 0.833,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10195,
  "fields": {
   "state": 219,
   "issue": 31,
   "state_issue_score": -0.86,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10196,
  "fields": {
   "state": 220,
   "issue": 27,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10197,
  "fields": {
   "state": 220,
   "issue": 28,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10198,
  "fields": {
   "state": 220,
   "issue": 29,
   "state_issue_score": -0.91,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10199,
  "fields": {
   "state": 220,
   "issue": 30,
   "state_issue_score": -0.55,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10200,
  "fields": {
   "state": 220,
   "issue": 31,
   "state_issue_score": 0.7,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10201,
  "fields": {
   "state": 221,
   "issue": 27,
   "state_issue_score": -0.82,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10202,
  "fields": {
   "state": 221,
   "issue": 28,
   "state_issue_score": -0.425,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10203,
  "fields": {
   "state": 221,
   "issue": 29,
   "state_issue_score": -0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10204,
  "fields": {
   "state": 221,
   "issue": 30,
   "state_issue_score": -0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10205,
  "fields": {
   "state": 221,
   "issue": 31,
   "state_issue_score": 0.53,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10206,
  "fields": {
   "state": 222,
   "issue": 27,
   "state_issue_score": -0.87,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10207,
  "fields": {
   "state": 222,
   "issue": 28,
   "state_issue_score": -0.2,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10208,
  "fields": {
   "state": 222,
   "issue": 29,
   "state_issue_score": -0.8,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10209,
  "fields": {
   "state": 222,
   "issue": 30,
   "state_issue_score": 0.11,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10210,
  "fields": {
   "state": 222,
   "issue": 31,
   "state_issue_score": 0.04,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10211,
  "fields": {
   "state": 223,
   "issue": 27,
   "state_issue_score": -0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10212,
  "fields": {
   "state": 223,
   "issue": 28,
   "state_issue_score": -0.425,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10213,
  "fields": {
   "state": 223,
   "issue": 29,
   "state_issue_score": -0.85,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10214,
  "fields": {
   "state": 223,
   "issue": 30,
   "state_issue_score": -0.13,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10215,
  "fields": {
   "state": 223,
   "issue": 31,
   "state_issue_score": 0.2,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10216,
  "fields": {
   "state": 224,
   "issue": 27,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10217,
  "fields": {
   "state": 224,
   "issue": 28,
   "state_issue_score": 0.23,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10218,
  "fields": {
   "state": 224,
   "issue": 29,
   "state_issue_score": -0.849,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10219,
  "fields": {
   "state": 224,
   "issue": 30,
   "state_issue_score": -0.63,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10220,
  "fields": {
   "state": 224,
   "issue": 31,
   "state_issue_score": 0.59,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10221,
  "fields": {
   "state": 225,
   "issue": 27,
   "state_issue_score": 0.389,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10222,
  "fields": {
   "state": 225,
   "issue": 28,
   "state_issue_score": 0.489,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10223,
  "fields": {
   "state": 225,
   "issue": 29,
   "state_issue_score": -0.28,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10224,
  "fields": {
   "state": 225,
   "issue": 30,
   "state_issue_score": 0.17,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10225,
  "fields": {
   "state": 225,
   "issue": 31,
   "state_issue_score": -0.5,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10226,
  "fields": {
   "state": 226,
   "issue": 27,
   "state_issue_score": -0.83,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10227,
  "fields": {
   "state": 226,
   "issue": 28,
   "state_issue_score": -0.25,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10228,
  "fields": {
   "state": 226,
   "issue": 29,
   "state_issue_score": -0.75,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10229,
  "fields": {
   "state": 226,
   "issue": 30,
   "state_issue_score": -0.19,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10230,
  "fields": {
   "state": 226,
   "issue": 31,
   "state_issue_score": 0.23,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10231,
  "fields": {
   "state": 227,
   "issue": 27,
   "state_issue_score": -0.89,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10232,
  "fields": {
   "state": 227,
   "issue": 28,
   "state_issue_score": 0.43,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10233,
  "fields": {
   "state": 227,
   "issue": 29,
   "state_issue_score": -0.23,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10234,
  "fields": {
   "state": 227,
   "issue": 30,
   "state_issue_score": 0.25,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10235,
  "fields": {
   "state": 227,
   "issue": 31,
   "state_issue_score": -0.52,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10236,
  "fields": {
   "state": 228,
   "issue": 27,
   "state_issue_score": 1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10237,
  "fields": {
   "state": 228,
   "issue": 28,
   "state_issue_score": 1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10238,
  "fields": {
   "state": 228,
   "issue": 29,
   "state_issue_score": 1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10239,
  "fields": {
   "state": 228,
   "issue": 30,
   "state_issue_score": 1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10240,
  "fields": {
   "state": 228,
   "issue": 31,
   "state_issue_score": -1,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10241,
  "fields": {
   "state": 229,
   "issue": 27,
   "state_issue_score": -0.69,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10242,
  "fields": {
   "state": 229,
   "issue": 28,
   "state_issue_score": 0,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10243,
  "fields": {
   "state": 229,
   "issue": 29,
   "state_issue_score": -0.42,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10244,
  "fields": {
   "state": 229,
   "issue": 30,
   "state_issue_score": 0.44,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10245,
  "fields": {
   "state": 229,
   "issue": 31,
   "state_issue_score": -0.99,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10246,
  "fields": {
   "state": 230,
   "issue": 27,
   "state_issue_score": -0.48,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10247,
  "fields": {
   "state": 230,
   "issue": 28,
   "state_issue_score": -0.03,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10248,
  "fields": {
   "state": 230,
   "issue": 29,
   "state_issue_score": -0.27,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10249,
  "fields": {
   "state": 230,
   "issue": 30,
   "state_issue_score": 0.13,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10250,
  "fields": {
   "state": 230,
   "issue": 31,
   "state_issue_score": -0.46,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10251,
  "fields": {
   "state": 231,
   "issue": 27,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10252,
  "fields": {
   "state": 231,
   "issue": 28,
   "state_issue_score": -0.71,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10253,
  "fields": {
   "state": 231,
   "issue": 29,
   "state_issue_score": -0.81,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10254,
  "fields": {
   "state": 231,
   "issue": 30,
   "state_issue_score": -0.46,
   "weight": 1
  }
 },
 {
  "model": "campaign_trail.state_issue_score",
  "pk": 10255,
  "fields": {
   "state": 231,
   "issue": 31,
   "state_issue_score": 0.55,
   "weight": 1
  }
 }
];

e.candidate_issue_score_json = [
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10256,
  "fields": {
   "candidate": 77,
   "issue": 27,
   "issue_score": -0.74
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10257,
  "fields": {
   "candidate": 77,
   "issue": 28,
   "issue_score": -0.45
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10258,
  "fields": {
   "candidate": 77,
   "issue": 29,
   "issue_score": -0.61
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10259,
  "fields": {
   "candidate": 77,
   "issue": 30,
   "issue_score": -0.49
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10260,
  "fields": {
   "candidate": 77,
   "issue": 31,
   "issue_score": 0.58
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10261,
  "fields": {
   "candidate": 78,
   "issue": 27,
   "issue_score": 0.25
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10262,
  "fields": {
   "candidate": 78,
   "issue": 28,
   "issue_score": 0.42
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10263,
  "fields": {
   "candidate": 78,
   "issue": 29,
   "issue_score": 0.33
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10264,
  "fields": {
   "candidate": 78,
   "issue": 30,
   "issue_score": 0.43
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10265,
  "fields": {
   "candidate": 78,
   "issue": 31,
   "issue_score": -0.27
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10266,
  "fields": {
   "candidate": 83,
   "issue": 27,
   "issue_score": -1
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10267,
  "fields": {
   "candidate": 83,
   "issue": 28,
   "issue_score": 0.36
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10268,
  "fields": {
   "candidate": 83,
   "issue": 29,
   "issue_score": -0.02
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10269,
  "fields": {
   "candidate": 83,
   "issue": 30,
   "issue_score": 1
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10270,
  "fields": {
   "candidate": 83,
   "issue": 31,
   "issue_score": -0.61
  }
 }
];

e.running_mate_issue_score_json = [
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10271,
  "fields": {
   "candidate": 81,
   "issue": 27,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10272,
  "fields": {
   "candidate": 81,
   "issue": 28,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10273,
  "fields": {
   "candidate": 81,
   "issue": 29,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10274,
  "fields": {
   "candidate": 81,
   "issue": 30,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10275,
  "fields": {
   "candidate": 81,
   "issue": 31,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10276,
  "fields": {
   "candidate": 82,
   "issue": 27,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10277,
  "fields": {
   "candidate": 82,
   "issue": 28,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10278,
  "fields": {
   "candidate": 82,
   "issue": 29,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10279,
  "fields": {
   "candidate": 82,
   "issue": 30,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10280,
  "fields": {
   "candidate": 82,
   "issue": 31,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10281,
  "fields": {
   "candidate": 85,
   "issue": 27,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10282,
  "fields": {
   "candidate": 85,
   "issue": 28,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10283,
  "fields": {
   "candidate": 85,
   "issue": 29,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10284,
  "fields": {
   "candidate": 85,
   "issue": 30,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10285,
  "fields": {
   "candidate": 85,
   "issue": 31,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10286,
  "fields": {
   "candidate": 86,
   "issue": 27,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10287,
  "fields": {
   "candidate": 86,
   "issue": 28,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10288,
  "fields": {
   "candidate": 86,
   "issue": 29,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10289,
  "fields": {
   "candidate": 86,
   "issue": 30,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10290,
  "fields": {
   "candidate": 86,
   "issue": 31,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10291,
  "fields": {
   "candidate": 87,
   "issue": 27,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10292,
  "fields": {
   "candidate": 87,
   "issue": 28,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10293,
  "fields": {
   "candidate": 87,
   "issue": 29,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10294,
  "fields": {
   "candidate": 87,
   "issue": 30,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10295,
  "fields": {
   "candidate": 87,
   "issue": 31,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10296,
  "fields": {
   "candidate": 88,
   "issue": 27,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10297,
  "fields": {
   "candidate": 88,
   "issue": 28,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10298,
  "fields": {
   "candidate": 88,
   "issue": 29,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10299,
  "fields": {
   "candidate": 88,
   "issue": 30,
   "issue_score": 0
  }
 },
 {
  "model": "campaign_trail.candidate_issue_score",
  "pk": 10300,
  "fields": {
   "candidate": 88,
   "issue": 31,
   "issue_score": 0
  }
 }
];

e.candidate_state_multiplier_json = [
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10301,
  "fields": {
   "candidate": 77,
   "state": 181,
   "state_multiplier": 5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10302,
  "fields": {
   "candidate": 78,
   "state": 181,
   "state_multiplier": 1.4
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10303,
  "fields": {
   "candidate": 83,
   "state": 181,
   "state_multiplier": 0.6
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10304,
  "fields": {
   "candidate": 77,
   "state": 182,
   "state_multiplier": 0.55
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10305,
  "fields": {
   "candidate": 78,
   "state": 182,
   "state_multiplier": 0.73
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10306,
  "fields": {
   "candidate": 83,
   "state": 182,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10307,
  "fields": {
   "candidate": 77,
   "state": 183,
   "state_multiplier": 1.18
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10308,
  "fields": {
   "candidate": 78,
   "state": 183,
   "state_multiplier": 0.985
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10309,
  "fields": {
   "candidate": 83,
   "state": 183,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10310,
  "fields": {
   "candidate": 77,
   "state": 184,
   "state_multiplier": 1.02
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10311,
  "fields": {
   "candidate": 78,
   "state": 184,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10312,
  "fields": {
   "candidate": 83,
   "state": 184,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10313,
  "fields": {
   "candidate": 77,
   "state": 185,
   "state_multiplier": 2.39
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10314,
  "fields": {
   "candidate": 78,
   "state": 185,
   "state_multiplier": 1.39
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10315,
  "fields": {
   "candidate": 83,
   "state": 185,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10316,
  "fields": {
   "candidate": 77,
   "state": 186,
   "state_multiplier": 1.8
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10317,
  "fields": {
   "candidate": 78,
   "state": 186,
   "state_multiplier": 0.9625
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10318,
  "fields": {
   "candidate": 83,
   "state": 186,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10319,
  "fields": {
   "candidate": 77,
   "state": 187,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10320,
  "fields": {
   "candidate": 78,
   "state": 187,
   "state_multiplier": 1.11
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10321,
  "fields": {
   "candidate": 83,
   "state": 187,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10322,
  "fields": {
   "candidate": 77,
   "state": 188,
   "state_multiplier": 2.19
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10323,
  "fields": {
   "candidate": 78,
   "state": 188,
   "state_multiplier": 0.985
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10324,
  "fields": {
   "candidate": 83,
   "state": 188,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10325,
  "fields": {
   "candidate": 77,
   "state": 189,
   "state_multiplier": 1.24
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10326,
  "fields": {
   "candidate": 78,
   "state": 189,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10327,
  "fields": {
   "candidate": 83,
   "state": 189,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10328,
  "fields": {
   "candidate": 77,
   "state": 190,
   "state_multiplier": 1.4
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10329,
  "fields": {
   "candidate": 78,
   "state": 190,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10330,
  "fields": {
   "candidate": 83,
   "state": 190,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10331,
  "fields": {
   "candidate": 77,
   "state": 191,
   "state_multiplier": 0.79
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10332,
  "fields": {
   "candidate": 78,
   "state": 191,
   "state_multiplier": 0.9625
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10333,
  "fields": {
   "candidate": 83,
   "state": 191,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10334,
  "fields": {
   "candidate": 77,
   "state": 192,
   "state_multiplier": 1.21
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10335,
  "fields": {
   "candidate": 78,
   "state": 192,
   "state_multiplier": 0.925
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10336,
  "fields": {
   "candidate": 83,
   "state": 192,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10337,
  "fields": {
   "candidate": 77,
   "state": 193,
   "state_multiplier": 1.68
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10338,
  "fields": {
   "candidate": 78,
   "state": 193,
   "state_multiplier": 0.99
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10339,
  "fields": {
   "candidate": 83,
   "state": 193,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10340,
  "fields": {
   "candidate": 77,
   "state": 194,
   "state_multiplier": 1.45
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10341,
  "fields": {
   "candidate": 78,
   "state": 194,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10342,
  "fields": {
   "candidate": 83,
   "state": 194,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10343,
  "fields": {
   "candidate": 77,
   "state": 195,
   "state_multiplier": 1.56
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10344,
  "fields": {
   "candidate": 78,
   "state": 195,
   "state_multiplier": 0.995
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10345,
  "fields": {
   "candidate": 83,
   "state": 195,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10346,
  "fields": {
   "candidate": 77,
   "state": 196,
   "state_multiplier": 1.34
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10347,
  "fields": {
   "candidate": 78,
   "state": 196,
   "state_multiplier": 0.975
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10348,
  "fields": {
   "candidate": 83,
   "state": 196,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10349,
  "fields": {
   "candidate": 77,
   "state": 197,
   "state_multiplier": 1.21
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10350,
  "fields": {
   "candidate": 78,
   "state": 197,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10351,
  "fields": {
   "candidate": 83,
   "state": 197,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10352,
  "fields": {
   "candidate": 77,
   "state": 198,
   "state_multiplier": 1.97
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10353,
  "fields": {
   "candidate": 78,
   "state": 198,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10354,
  "fields": {
   "candidate": 83,
   "state": 198,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10355,
  "fields": {
   "candidate": 77,
   "state": 199,
   "state_multiplier": 1.37
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10356,
  "fields": {
   "candidate": 78,
   "state": 199,
   "state_multiplier": 1.12
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10357,
  "fields": {
   "candidate": 83,
   "state": 199,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10358,
  "fields": {
   "candidate": 77,
   "state": 200,
   "state_multiplier": 1.69
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10359,
  "fields": {
   "candidate": 78,
   "state": 200,
   "state_multiplier": 0.985
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10360,
  "fields": {
   "candidate": 83,
   "state": 200,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10361,
  "fields": {
   "candidate": 77,
   "state": 201,
   "state_multiplier": 5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10362,
  "fields": {
   "candidate": 78,
   "state": 201,
   "state_multiplier": 4.01
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10363,
  "fields": {
   "candidate": 83,
   "state": 201,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10364,
  "fields": {
   "candidate": 77,
   "state": 202,
   "state_multiplier": 1.2
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10365,
  "fields": {
   "candidate": 78,
   "state": 202,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10366,
  "fields": {
   "candidate": 83,
   "state": 202,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10367,
  "fields": {
   "candidate": 77,
   "state": 203,
   "state_multiplier": 1.42
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10368,
  "fields": {
   "candidate": 78,
   "state": 203,
   "state_multiplier": 0.9625
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10369,
  "fields": {
   "candidate": 83,
   "state": 203,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10370,
  "fields": {
   "candidate": 77,
   "state": 204,
   "state_multiplier": 5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10371,
  "fields": {
   "candidate": 78,
   "state": 204,
   "state_multiplier": 1.4
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10372,
  "fields": {
   "candidate": 83,
   "state": 204,
   "state_multiplier": 0.2
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10373,
  "fields": {
   "candidate": 77,
   "state": 205,
   "state_multiplier": 1.5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10374,
  "fields": {
   "candidate": 78,
   "state": 205,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10375,
  "fields": {
   "candidate": 83,
   "state": 205,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10376,
  "fields": {
   "candidate": 77,
   "state": 206,
   "state_multiplier": 0.99
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10377,
  "fields": {
   "candidate": 78,
   "state": 206,
   "state_multiplier": 0.9625
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10378,
  "fields": {
   "candidate": 83,
   "state": 206,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10379,
  "fields": {
   "candidate": 77,
   "state": 207,
   "state_multiplier": 1.3
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10380,
  "fields": {
   "candidate": 78,
   "state": 207,
   "state_multiplier": 0.975
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10381,
  "fields": {
   "candidate": 83,
   "state": 207,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10382,
  "fields": {
   "candidate": 77,
   "state": 208,
   "state_multiplier": 1.24
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10383,
  "fields": {
   "candidate": 78,
   "state": 208,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10384,
  "fields": {
   "candidate": 83,
   "state": 208,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10385,
  "fields": {
   "candidate": 77,
   "state": 209,
   "state_multiplier": 1.2
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10386,
  "fields": {
   "candidate": 78,
   "state": 209,
   "state_multiplier": 0.86
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10387,
  "fields": {
   "candidate": 83,
   "state": 209,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10388,
  "fields": {
   "candidate": 77,
   "state": 210,
   "state_multiplier": 1.91
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10389,
  "fields": {
   "candidate": 78,
   "state": 210,
   "state_multiplier": 0.985
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10390,
  "fields": {
   "candidate": 83,
   "state": 210,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10391,
  "fields": {
   "candidate": 77,
   "state": 211,
   "state_multiplier": 1.47
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10392,
  "fields": {
   "candidate": 78,
   "state": 211,
   "state_multiplier": 0.975
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10393,
  "fields": {
   "candidate": 83,
   "state": 211,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10394,
  "fields": {
   "candidate": 77,
   "state": 212,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10395,
  "fields": {
   "candidate": 78,
   "state": 212,
   "state_multiplier": 0.79
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10396,
  "fields": {
   "candidate": 83,
   "state": 212,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10397,
  "fields": {
   "candidate": 77,
   "state": 213,
   "state_multiplier": 1.37
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10398,
  "fields": {
   "candidate": 78,
   "state": 213,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10399,
  "fields": {
   "candidate": 83,
   "state": 213,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10400,
  "fields": {
   "candidate": 77,
   "state": 214,
   "state_multiplier": 1.12
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10401,
  "fields": {
   "candidate": 78,
   "state": 214,
   "state_multiplier": 0.975
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10402,
  "fields": {
   "candidate": 83,
   "state": 214,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10403,
  "fields": {
   "candidate": 77,
   "state": 215,
   "state_multiplier": 1.61
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10404,
  "fields": {
   "candidate": 78,
   "state": 215,
   "state_multiplier": 0.985
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10405,
  "fields": {
   "candidate": 83,
   "state": 215,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10406,
  "fields": {
   "candidate": 77,
   "state": 216,
   "state_multiplier": 1.34
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10407,
  "fields": {
   "candidate": 78,
   "state": 216,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10408,
  "fields": {
   "candidate": 83,
   "state": 216,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10409,
  "fields": {
   "candidate": 77,
   "state": 217,
   "state_multiplier": 2.03
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10410,
  "fields": {
   "candidate": 78,
   "state": 217,
   "state_multiplier": 0.945
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10411,
  "fields": {
   "candidate": 83,
   "state": 217,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10412,
  "fields": {
   "candidate": 77,
   "state": 218,
   "state_multiplier": 1.31
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10413,
  "fields": {
   "candidate": 78,
   "state": 218,
   "state_multiplier": 0.78
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10414,
  "fields": {
   "candidate": 83,
   "state": 218,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10415,
  "fields": {
   "candidate": 77,
   "state": 219,
   "state_multiplier": 5
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10416,
  "fields": {
   "candidate": 78,
   "state": 219,
   "state_multiplier": 2.94
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10417,
  "fields": {
   "candidate": 83,
   "state": 219,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10418,
  "fields": {
   "candidate": 77,
   "state": 220,
   "state_multiplier": 3.73
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10419,
  "fields": {
   "candidate": 78,
   "state": 220,
   "state_multiplier": 1.4
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10420,
  "fields": {
   "candidate": 83,
   "state": 220,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10421,
  "fields": {
   "candidate": 77,
   "state": 221,
   "state_multiplier": 1.52
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10422,
  "fields": {
   "candidate": 78,
   "state": 221,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10423,
  "fields": {
   "candidate": 83,
   "state": 221,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10424,
  "fields": {
   "candidate": 77,
   "state": 222,
   "state_multiplier": 1.66
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10425,
  "fields": {
   "candidate": 78,
   "state": 222,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10426,
  "fields": {
   "candidate": 83,
   "state": 222,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10427,
  "fields": {
   "candidate": 77,
   "state": 223,
   "state_multiplier": 1.09
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10428,
  "fields": {
   "candidate": 78,
   "state": 223,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10429,
  "fields": {
   "candidate": 83,
   "state": 223,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10430,
  "fields": {
   "candidate": 77,
   "state": 224,
   "state_multiplier": 1.03
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10431,
  "fields": {
   "candidate": 78,
   "state": 224,
   "state_multiplier": 0.78
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10432,
  "fields": {
   "candidate": 83,
   "state": 224,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10433,
  "fields": {
   "candidate": 77,
   "state": 225,
   "state_multiplier": 1.21
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10434,
  "fields": {
   "candidate": 78,
   "state": 225,
   "state_multiplier": 0.74
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10435,
  "fields": {
   "candidate": 83,
   "state": 225,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10436,
  "fields": {
   "candidate": 77,
   "state": 226,
   "state_multiplier": 1.6
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10437,
  "fields": {
   "candidate": 78,
   "state": 226,
   "state_multiplier": 0.999
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10438,
  "fields": {
   "candidate": 83,
   "state": 226,
   "state_multiplier": 0.07
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10439,
  "fields": {
   "candidate": 77,
   "state": 227,
   "state_multiplier": 1.32
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10440,
  "fields": {
   "candidate": 78,
   "state": 227,
   "state_multiplier": 0.975
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10441,
  "fields": {
   "candidate": 83,
   "state": 227,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10442,
  "fields": {
   "candidate": 77,
   "state": 228,
   "state_multiplier": 0.175
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10443,
  "fields": {
   "candidate": 78,
   "state": 228,
   "state_multiplier": 0.9625
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10444,
  "fields": {
   "candidate": 83,
   "state": 228,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10445,
  "fields": {
   "candidate": 77,
   "state": 229,
   "state_multiplier": 2.88
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10446,
  "fields": {
   "candidate": 78,
   "state": 229,
   "state_multiplier": 2.55
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10447,
  "fields": {
   "candidate": 83,
   "state": 229,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10448,
  "fields": {
   "candidate": 77,
   "state": 230,
   "state_multiplier": 1.79
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10449,
  "fields": {
   "candidate": 78,
   "state": 230,
   "state_multiplier": 0.995
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10450,
  "fields": {
   "candidate": 83,
   "state": 230,
   "state_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10451,
  "fields": {
   "candidate": 77,
   "state": 231,
   "state_multiplier": 1.1
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10452,
  "fields": {
   "candidate": 78,
   "state": 231,
   "state_multiplier": 0.925
  }
 },
 {
  "model": "campaign_trail.candidate_state_multiplier",
  "pk": 10453,
  "fields": {
   "candidate": 83,
   "state": 231,
   "state_multiplier": 0
  }
 }
];

e.answers_json = [
 {
  "model": "campaign_trail.answer",
  "pk": 3566,
  "fields": {
   "question": 395,
   "description": "I, Barry Morris Goldwater, do solemnly swear..."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3493,
  "fields": {
   "question": 393,
   "description": "The federal government has grown fat on the sweat of free men. Today, we give power back to the people, and to the sovereign states where it belongs!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3494,
  "fields": {
   "question": 393,
   "description": "From the jungles of <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> to the halls of Harvard, communism threatens our liberty. We will meet this menace with unyielding resolve!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3503,
  "fields": {
   "question": 393,
   "description": "Let us heal as one nation, bound by the values we share: liberty, responsibility, and faith in the American people."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3405,
  "fields": {
   "question": 369,
   "description": "Not one more inch. Send a hundred thousand more men, and start bombing the North: <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span>, the railroads, and Haiphong harbor. Mine it if you have to."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3406,
  "fields": {
   "question": 369,
   "description": "Show them we mean business without setting the world on fire. Fifty thousand men to hold the bases, and hit the Ho Chi Minh Trail in Laos, not <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3407,
  "fields": {
   "question": 369,
   "description": "We are not going to fight another Korea. No more troops, the bombing stops, and we offer a ceasefire at the UN if the North pulls out of the South."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3393,
  "fields": {
   "question": 366,
   "description": "The federal government has no constitutional authority to dictate how a man runs his business or his town. I want this law repealed. All of it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3394,
  "fields": {
   "question": 366,
   "description": "I opposed this law, and I still do. But it is the law. I'm not going to spend my presidency relitigating 1964. My fight is economic freedom."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3395,
  "fields": {
   "question": 366,
   "description": "Washington cannot order a man to serve every customer who walks through his door. Repeal Title II, and let the states decide."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3396,
  "fields": {
   "question": 366,
   "description": "Repeal it, and replace it with something better: a voluntary system run by the states. Businesses that integrate get a tax break. Those that don't, don't."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900111,
  "fields": {
   "question": 900101,
   "description": "Veto Medicare, and send Congress a plan to make Social Security voluntary. A free man should be free to save for his own old age."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900112,
  "fields": {
   "question": 900101,
   "description": "Veto Medicare, but Social Security stays exactly where it is. I'll fight for a private health plan instead, with tax credits for families who buy their own."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900113,
  "fields": {
   "question": 900101,
   "description": "Sign it. The old folks of this country didn't vote for me to take away their doctors. And Social Security is off the table, for good."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3310,
  "fields": {
   "question": 343,
   "description": "This is an unconstitutional power grab, and I'll prove it in court. Have the Justice Department sue. The Tenth Amendment still means something."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3311,
  "fields": {
   "question": 343,
   "description": "Congress has betrayed the Constitution. If the governors of the South want to refuse this law, they'll find no federal marshal from me at their door."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3312,
  "fields": {
   "question": 343,
   "description": "The law is the law. I'm going to spend my energy where Americans are actually afraid: crime in the streets, and the right of the states to police them."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3313,
  "fields": {
   "question": 343,
   "description": "We'll enforce it. Slowly. Tell Justice to take its time funding the registrars, and to take even more time on those Southern lawsuits."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900114,
  "fields": {
   "question": 900102,
   "description": "Bill Buckley. The man founded National Review when nobody else would say what we believe. I'm not abandoning him to win a city that hates me anyway."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900115,
  "fields": {
   "question": 900102,
   "description": "John Lindsay. He's the Republican nominee, and the party needs to win big cities if it wants to survive me."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900116,
  "fields": {
   "question": 900102,
   "description": "I'm staying out of it. A President has no business picking the mayor of New York City."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900117,
  "fields": {
   "question": 900103,
   "description": "Sell it. All of it. The federal government has no business running a power company, and the taxpayers deserve their billion dollars back."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900118,
  "fields": {
   "question": 900103,
   "description": "Sell the fertilizer plants and the side businesses. Keep the dams and the power lines public. Let's trim it, not kill it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900119,
  "fields": {
   "question": 900103,
   "description": "I was wrong about the TVA. It works, and the people of the valley built their lives on it. It stays."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900120,
  "fields": {
   "question": 900104,
   "description": "Phase them all out over five years. Let the American farmer compete, the way he did before Washington got involved."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900121,
  "fields": {
   "question": 900104,
   "description": "Keep the price supports, but cap them for the big corporate farms. The family farmer gets help. The agribusiness in California doesn't need it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900122,
  "fields": {
   "question": 900104,
   "description": "Leave it alone. I've got enough wars to fight without starting one in Iowa."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3330,
  "fields": {
   "question": 348,
   "description": "This is judicial activism at its worst. I'm asking Congress for a constitutional amendment to give the police back their authority."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3331,
  "fields": {
   "question": 348,
   "description": "I disagree with the Court, but I respect it. Let the states write their own public-safety exceptions to the <span class=\"gg-tip\">Miranda<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Miranda v. Arizona</b>Ernesto Miranda confessed in a Phoenix police station without a lawyer, and the Supreme Court threw the confession out. \"You have the right to remain silent\": the President's home state gets the credit.</span></span> warning."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3332,
  "fields": {
   "question": 348,
   "description": "This ruling proves one thing: we need strict constitutionalists on the bench. I'm going to put them there, every seat I can."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3333,
  "fields": {
   "question": 349,
   "description": "Unleash American energy. Every federal restriction on drilling, mining and refining comes off, starting today."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3334,
  "fields": {
   "question": 349,
   "description": "Break the shackles. Deregulate the airlines and the railroads: lower fares, real competition, and tracks that don't look like 1910."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3335,
  "fields": {
   "question": 349,
   "description": "Free the airwaves. Get the FCC out of the way of television, radio, and those satellite communications the Russians are so proud of."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3336,
  "fields": {
   "question": 349,
   "description": "Unshackle Wall Street. The Depression-era banking rules go. Let free capital build the next American century."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3318,
  "fields": {
   "question": 345,
   "description": "The American people sent us here to shrink this government. Force the votes: real tax cuts, real defense money. Let them vote no on camera."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3319,
  "fields": {
   "question": 345,
   "description": "Let's pass what we can. Sit down with the Northern <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> on highways and crime, and show the voters we can get something done."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3320,
  "fields": {
   "question": 345,
   "description": "If they block us, we block them. Every Democratic bill gets my veto, and I'll tell the governors they don't have to follow federal mandates they can't afford."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3321,
  "fields": {
   "question": 345,
   "description": "Forget Congress. Talk to the country: the hippies, the draft dodgers, the moral rot. The Silent Majority is waiting for someone to say it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900123,
  "fields": {
   "question": 900105,
   "description": "Throw them out. No Bircher on a Republican ticket, no Bircher in my campaign, and I'll say why on national television."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900124,
  "fields": {
   "question": 900105,
   "description": "I'll denounce Welch and his crackpot theories. But the members are welcome, as long as they keep the conspiracies to themselves."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900125,
  "fields": {
   "question": 900105,
   "description": "I don't purge Americans for what they believe. If they work hard for this party, they're part of it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3322,
  "fields": {
   "question": 346,
   "description": "This tragedy will not stop American greatness. More money for NASA, every safety upgrade they need, and we land on the moon by 1969, as promised."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3323,
  "fields": {
   "question": 346,
   "description": "Lives come first. Ground every Apollo flight for a year, a full investigation, and a new spacecraft."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3324,
  "fields": {
   "question": 346,
   "description": "Get the CIA to leak what it knows about communist interference in the program. If Moscow wants to make propaganda out of our dead, let's see how they like it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3325,
  "fields": {
   "question": 346,
   "description": "Take the NASA money and put it in our own cities. Let the <span class=\"gg-tip\">Soviets<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Soviet_Union.svg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Soviet Union</b>Two hundred million people, a few thousand warheads, and a Politburo convinced that the American President is exactly as trigger-happy as the Daisy ad promised.</span></span> waste their rubles on the moon. We'll rebuild America."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900126,
  "fields": {
   "question": 900106,
   "description": "Do it. A commander on the Fulda Gap shouldn't have to wait for a lawyer in Washington to defend Europe. And the Russians should know it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900127,
  "fields": {
   "question": 900106,
   "description": "The weapons go to Germany, but the decision stays with me. One man, one button, the way the Constitution intended."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900128,
  "fields": {
   "question": 900106,
   "description": "Shelve it. Instead, I'll offer Moscow talks on limiting the weapons in Europe. Strength means you can afford to talk."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3326,
  "fields": {
   "question": 347,
   "description": "Law and order. Federalize the Michigan Guard, send in the 82nd Airborne, and looters will be shot."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3327,
  "fields": {
   "question": 347,
   "description": "Send the Guard to protect property, but nobody shoots unless they're shot at. Mediators to the Black community, and federal money to rebuild."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3328,
  "fields": {
   "question": 347,
   "description": "This isn't chaos, it's a cry for help. A federal jobs program, a law against redlining, and civilian review boards for the police."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3329,
  "fields": {
   "question": 347,
   "description": "This is a Marxist plot. Have the FBI round up the Panthers and the communist agitators, and freeze federal money to any group that's helping them."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3571,
  "fields": {
   "question": 397,
   "description": "Back the United Nations' land-for-peace plan. Two billion in aid and our best tanks for Israel, if they give back the Sinai and the Golan. And France and Britain lean on them with us."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3572,
  "fields": {
   "question": 397,
   "description": "Put two carriers off the coast of Israel, Phantoms at Tel Nof, and sign a defense treaty. Then tell <span class=\"gg-tip\">Kosygin<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Alexei_Kosygin_circa_1964.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Alexei Kosygin</b>Soviet Premier, the economist of the Kremlin. Polite, grey and very calm, which is precisely what makes Washington nervous.</span></span>, privately, that an attack on Israel is an attack on NATO."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3574,
  "fields": {
   "question": 397,
   "description": "Offer <span class=\"gg-tip\">Kosygin<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Alexei_Kosygin_circa_1964.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Alexei Kosygin</b>Soviet Premier, the economist of the Kremlin. Polite, grey and very calm, which is precisely what makes Washington nervous.</span></span> a deal in Geneva. Their influence in Syria and Iraq, ours in Israel and Jordan, and we don't object to their peacekeepers on the Suez Canal."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900129,
  "fields": {
   "question": 900107,
   "description": "Air strikes on every site, then a landing. This time we finish what Jack didn't. No more Soviet missiles ninety miles from Florida."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900130,
  "fields": {
   "question": 900107,
   "description": "A total naval blockade, and an ultimatum: the missiles go, or we take them out. And this time, no secret deal on Turkey."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900131,
  "fields": {
   "question": 900107,
   "description": "Back channel to Moscow. The missiles leave Cuba quietly, and we quietly look again at our missiles in Turkey and Italy."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3341,
  "fields": {
   "question": 351,
   "description": "These are traitors, and they threaten our security. Send in the 101st, arrest the leaders for sedition, and suspend habeas corpus for domestic enemies."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3342,
  "fields": {
   "question": 351,
   "description": "I hear them. Fifty thousand men home by '68, and peace talks with <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span>. But the protests end, today."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3343,
  "fields": {
   "question": 351,
   "description": "These radicals don't speak for America. Double the bombing, ignore the networks, and let the Silent Majority speak for itself: support our boys."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3504,
  "fields": {
   "question": 351,
   "description": "Take the peace issue away from them. A victory timeline for <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, and we stop calling it a war on communism: it's a fight for democracy."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3314,
  "fields": {
   "question": 344,
   "description": "Bill <span class=\"gg-tip\">Rehnquist<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/William_Rehnquist.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">William Rehnquist</b>Phoenix lawyer, your legal adviser back in '64, and a man who thinks Brown v. Board was decided by the wrong people. Young, brilliant, and in no hurry to leave the Court once he's on it.</span></span>. He advised me in '64, he knows the Constitution cold, and he's not afraid to say Brown was a grave error."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3315,
  "fields": {
   "question": 344,
   "description": "Potter <span class=\"gg-tip\">Stewart<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/US_Supreme_Court_Justice_Potter_Stewart_-_1976_official_portrait.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Potter Stewart</b>Ohio judge, Yale man, moderate by temperament and by conviction. The kind of nominee nobody loves and nobody can quite vote against.</span></span>. A federal judge with a spine and no enemies. He doesn't like judicial activism, but he upheld Brown, and nobody can call him an extremist."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3316,
  "fields": {
   "question": 344,
   "description": "Harrold <span class=\"gg-tip\">Carswell<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_Judge_G._Harrold_Carswell.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">G. Harrold Carswell</b>Florida judge whose rulings get overturned almost as fast as he writes them. In 1948 he told a crowd he believed in white supremacy. Today he says he has grown. The Senate has doubts.</span></span>. A Florida judge who isn't ashamed of the Southern way of life, and who ruled like it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3317,
  "fields": {
   "question": 344,
   "description": "Shirley <span class=\"gg-tip\">Hufstedler<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Shirley Hufstedler</b>California appellate judge and one of the sharpest legal minds in the West. A woman on the Supreme Court, in 1967? The Senate cloakroom is still laughing. The polls are not.</span></span>. A liberal, a Californian, and a woman. Let's see Bobby Kennedy top that."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3337,
  "fields": {
   "question": 350,
   "description": "This proves we need total victory. Two hundred thousand more men, bomb the dikes and the farmland of the North, and tell Peking that if they come in, we have the bomb."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3338,
  "fields": {
   "question": 350,
   "description": "<span class=\"gg-tip\">Tet<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/SaigonTet1968.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Tet Offensive</b>The Vietnamese New Year, 1968. The Viet Cong used the holiday truce to hit a hundred cities at once, the U.S. embassy in Saigon included. Militarily, a defeat for Hanoi. On television, a disaster for Washington.</span></span> was a victory, so let's call it one. A media blitz on our heroic troops, and then we change the subject: tax cuts and the moon."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3339,
  "fields": {
   "question": 350,
   "description": "Open a back channel to <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span> through Moscow. In public, we fight on. In private, a phased withdrawal for a coalition government."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3340,
  "fields": {
   "question": 350,
   "description": "The war can't be won the way we're fighting it. We hand it to Saigon, Vietnamization, and a hundred thousand men come home by '69."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3381,
  "fields": {
   "question": 362,
   "description": "Mobilize the Guard, suspend habeas corpus in the riot zones, and arrest the agitators. The Panthers lit this fire, and they'll answer for it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3382,
  "fields": {
   "question": 362,
   "description": "I'll go on television tonight and honor Dr. King. A federal jobs program, new protections against discrimination, and a plea for peace in the streets."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3383,
  "fields": {
   "question": 362,
   "description": "Leak the FBI reports tying the riots to Soviet-backed groups. Expand surveillance, arrest the subversives, and freeze the money going to civil rights organizations."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3562,
  "fields": {
   "question": 394,
   "description": "Secure the Franco-German border with our troops and NATO's. Refugee camps in Luxembourg and Belgium, screened for Soviet infiltrators, and an airlift for the zones we hold."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3563,
  "fields": {
   "question": 394,
   "description": "Arm Massu, quietly. Swiss banks and West German middlemen, guns shipped as Red Cross aid, CIA trainers for his loyalists, and air bases in Spain and Turkey."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3564,
  "fields": {
   "question": 394,
   "description": "Recognize the French Republican Council in exile. Freeze the junta's money in our banks, push NATO to expel Massu, and give the exiles our satellite intelligence."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3565,
  "fields": {
   "question": 394,
   "description": "We stay out of it. Abstain at NATO, back France's seat at the UN, condemn Moscow loudly, and reinforce our bases in West Germany in case the Warsaw Pact gets ideas."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3347,
  "fields": {
   "question": 353,
   "description": "America faces a choice: strength or surrender. I stand with the hardworking, law-abiding citizens who reject radicalism. We will win in <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, we will restore order in our cities, and we will defend the rights of the states. No compromises!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3348,
  "fields": {
   "question": 353,
   "description": "We are one America. Let's bridge our divides, bring an honorable peace in <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, and share our prosperity. My first term taught me that progress needs partners, not partisans."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3349,
  "fields": {
   "question": 353,
   "description": "My opponent stands with the rioters, the draft dodgers and the communists. I stand with you, the patriots who love this country. A vote for Kennedy is a vote for surrender!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3350,
  "fields": {
   "question": 353,
   "description": "My second term will be a revolution: Social Security in the hands of the people who earn it, school choice, and a flat tax. America, a beacon of freedom again!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3480,
  "fields": {
   "question": 388,
   "description": "William <span class=\"gg-tip\">Miller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://upload.wikimedia.org/wikipedia/commons/3/3b/William_E._Miller.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">William E. Miller</b>Congressman from Lockport, New York, former RNC chairman, and the Vice President nobody can quite picture. A sharp tongue and a loyal soldier.</span></span> stays. He's a conservative warrior, he'll defend our record, and he'll tear Kennedy apart. Changing horses now makes us look scared."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3425,
  "fields": {
   "question": 374,
   "description": "Kennedy's agenda is socialism in a nice suit. Tie him to the riots, the SDS and his soft-on-crime record: Kennedy's America means chaos at home and surrender abroad."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3426,
  "fields": {
   "question": 374,
   "description": "The country is hungry for change, and I'm going to feed it, steadily. A conservative New Deal: tax cuts for working people, police reform, and a dignified way out of <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3567,
  "fields": {
   "question": 396,
   "description": "So, who did he pick?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3568,
  "fields": {
   "question": 396,
   "description": "So, who did he pick?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3569,
  "fields": {
   "question": 396,
   "description": "So, who did he pick?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3570,
  "fields": {
   "question": 396,
   "description": "So, who did he pick?"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3374,
  "fields": {
   "question": 360,
   "description": "We stand at a crossroads: civilization or chaos. The rioters, looters and anarchists burning our cities will face the full force of the law. Federal troops, habeas corpus suspended, order restored. Whatever it takes."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3375,
  "fields": {
   "question": 360,
   "description": "Law and order must prevail. So must justice. We will protect our streets, and we will go after poverty, racism and the roots of this unrest. America can be safe and fair."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3376,
  "fields": {
   "question": 360,
   "description": "Law and order is not oppression. It is the foundation of freedom. We will protect our neighborhoods, honor our police, and defeat communism abroad. Together, we'll make America proud again!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3377,
  "fields": {
   "question": 360,
   "description": "The radicals want to burn your homes, brainwash your children and erase our way of life. I will build walls, real ones and the other kind, to protect decent Americans from the mob!"
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3420,
  "fields": {
   "question": 372,
   "description": "This act of cowardice only strengthens my resolve. We will not surrender to radicalism or to fear. America's future depends on law, order and victory in <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, now more than ever."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3355,
  "fields": {
   "question": 355,
   "description": "I'm not going to have America say <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span> was afraid of a Kennedy. Let's do it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3356,
  "fields": {
   "question": 355,
   "description": "I'm not going to have America say <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span> was afraid of a Kennedy. Let's do it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3357,
  "fields": {
   "question": 355,
   "description": "I'm not going to have America say <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span> was afraid of a Kennedy. Let's do it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3358,
  "fields": {
   "question": 355,
   "description": "I'm not going to give Kennedy a stage. We can beat him without one."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3474,
  "fields": {
   "question": 387,
   "description": "Draw the line: my resolve against his weakness. Flood the airwaves with the riots and the POWs, promise to restore American greatness, and rally the South and the farm states."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3475,
  "fields": {
   "question": 387,
   "description": "Soft-pedal the states' rights and the war. Bipartisan reforms, tax cuts for workers, a dignified exit from <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>. If he wants to heal the soul of America, I'll beat him to it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3476,
  "fields": {
   "question": 387,
   "description": "Show America who Kennedy really is: a puppet of the extremists. Run the ads, <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span>, the campus riots, the Panthers. And quote his brother's hawkish speeches back at him."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3477,
  "fields": {
   "question": 387,
   "description": "Leak a CIA report that <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span> is ready to negotiate, and I'll go on television in primetime: peace is at hand, stay the course. We'll sort out the details after the election."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3363,
  "fields": {
   "question": 357,
   "description": "Ohio. Cleveland and Cincinnati, the factory gates. Reinvestment, tax cuts and law and order, and let's see Kennedy explain to a steelworker why he's never worked a day in his life."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3364,
  "fields": {
   "question": 357,
   "description": "California. <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span>'s turf. Los Angeles and the valley: deregulation, Apollo, and Kennedy as the East Coast elite who forgot the West."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3365,
  "fields": {
   "question": 357,
   "description": "Texas. A States' Rights rally in Dallas, and I'll say it again: I never wanted the Voting Rights Act. Bring George <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> on stage with me."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3505,
  "fields": {
   "question": 357,
   "description": "Cape Canaveral. Pictures with the Apollo crews, and a new promise: the American flag on Mars by 1980. Kennedy can explain why he wants to cut NASA."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3506,
  "fields": {
   "question": 513339,
   "description": "Jack kept me alive after Dallas. But this isn't his campaign, it's mine. I'll say his name once, out of respect. Then I'll talk about the kids dying in <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, the farmworkers going hungry in California, the eight percent out of work. The New Frontier is over. This is about justice."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3507,
  "fields": {
   "question": 513339,
   "description": "I stood by Jack's grave and swore I'd finish what he started. I'm not going to hide from that. I'll remind this country what it lost, the hope, the dignity, and what Goldwater buried in the mud of <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>. Then we march forward."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3508,
  "fields": {
   "question": 513340,
   "description": "I'll go to Delano. I'll stand with Cesar and the UFW, back the grape boycott, and promise them what Jack promised: farm security, real collective bargaining, and a federal agency to protect migrant workers."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3509,
  "fields": {
   "question": 513340,
   "description": "I'll stand with Martin at the Lincoln Memorial. A March for Democracy: restore the Voting Rights Act, desegregate the schools, and prosecute every Southern official who defies a federal court."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3510,
  "fields": {
   "question": 513341,
   "description": "I'm going to say it on national television. Hubert sat at the table with the segregationists for twenty years. He has to disavow Goldwater's states' rights agenda, and he has to release his delegates."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3511,
  "fields": {
   "question": 513341,
   "description": "I'll go see Hubert myself. Secretary of State, or the next seat on the Supreme Court, his choice. In public, he's the bridge to unity. In private, he gives me his delegates."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3512,
  "fields": {
   "question": 513342,
   "description": "Get me Daley on the phone, and then get me the protest leaders. We drop the federal charges against the people arrested this week, they clear the streets, and the platform gets a <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> de-escalation plank and a task force on police reform."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3513,
  "fields": {
   "question": 513342,
   "description": "I'll go on television tonight and call this what it is: anarchy. Daley's police are keeping the peace, the radical planks come off the platform, and I'll keep the FBI watching domestic extremists."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3514,
  "fields": {
   "question": 513342,
   "description": "Cancel the speech. I'm going down to Grant Park. And I'm going to demand a real platform: out of <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> by 1969, federal money for Black communities, and an end to the Electoral College."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3515,
  "fields": {
   "question": 513343,
   "description": "Total withdrawal within twelve months. The bombing stops on my first day, and every dollar we save goes home: schools, hospitals, jobs. This war is Goldwater's graveyard of lies."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3516,
  "fields": {
   "question": 513343,
   "description": "A peace conference under the United Nations. A phased withdrawal, with a hundred thousand men staying as stabilizers until the South can stand on its own. Firm, flexible, the way Jack handled Cuba."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3517,
  "fields": {
   "question": 513343,
   "description": "Fifty thousand more men to secure the Mekong Delta, and then we negotiate from strength. We leave when <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span> agrees to free elections, and not a day before."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3518,
  "fields": {
   "question": 513343,
   "description": "A back channel to <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span>. Recognition and aid if they hold their fire until 1969. In public, I'll call for a ceasefire, and if Goldwater's intelligence has a bad month, so be it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3519,
  "fields": {
   "question": 513344,
   "description": "Tonight, I pledge to unite all of us under the banner of compassionate reform, and to build a future of equal opportunity for every American."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3520,
  "fields": {
   "question": 513344,
   "description": "I accept this nomination to heal the wounds of this nation, with leadership that honors what we cherish and dares to go somewhere new."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3521,
  "fields": {
   "question": 513344,
   "description": "I reject the politics of division that have torn this country apart, and I stand ready to lead a movement for justice, fairness and a nation united again."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3523,
  "fields": {
   "question": 513345,
   "description": "Because Teddy is the best campaigner in this family, and that includes me. He knows the Senate, he knows the working people of this country, and he'll fight for them as long as he lives."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3525,
  "fields": {
   "question": 513346,
   "description": "Because Ed <span class=\"gg-tip\">Muskie<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://4.bp.blogspot.com/-5szGymqRbIk/VrC93HyZxRI/AAAAAAAAGFM/QQkdiIDcsFM/s1600/me_1980_muskie.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Edmund Muskie</b>Senator from Maine: calm, careful, thoughtful. The safe choice, which in 1968 might be the most dangerous thing of all.</span></span> gets things done. He built the Democratic Party in Maine from nothing, he writes the laws the rest of the Senate just talks about, and he'll turn our ideals into real solutions."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3561,
  "fields": {
   "question": 513362,
   "description": "Because Nelson <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> knows how to build things, roads, universities, coalitions. He stood up for civil rights in his own party when it cost him everything. And because the country is bigger than any one party."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3526,
  "fields": {
   "question": 513347,
   "description": "Because Sam <span class=\"gg-tip\">Yorty<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Sam_Yorty%2C_1964.jpg/330px-Sam_Yorty%2C_1964.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Sam Yorty</b>Mayor of Los Angeles, a Democrat on paper and a conservative in practice. He hates Pat Brown, the hippies and the press, roughly in that order.</span></span> knows how to run a big American city, and he knows how to win the West. He's not a Kennedy, and the country needs to see that I'm not only running with my own."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900211,
  "fields": {
   "question": 900201,
   "description": "Because Fred Harris is a prairie populist who has spent his career fighting for the people nobody in Washington remembers: the farmer, the oil-field worker, the Native American. He sat on the Kerner Commission and told the truth about our cities. And he can talk to the people Goldwater thinks he owns."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3527,
  "fields": {
   "question": 513348,
   "description": "I'll tour the South with Russell Long. I'll talk about Southern dignity, leave the schools and the police to the states, and promise an Attorney General the South can work with."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3528,
  "fields": {
   "question": 513348,
   "description": "We fund <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span>. Quietly, through dummy committees, enough to keep his rallies full in Alabama and Mississippi. And somebody leaks Goldwater's old donor lists to the press."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3529,
  "fields": {
   "question": 513348,
   "description": "I'm going to Selma with John Lewis. Restore the Voting Rights Act, federalize every Southern police force that won't obey the law, and put the officials who defy the courts in jail."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3530,
  "fields": {
   "question": 513349,
   "description": "I'll federalize the National Guard in Alabama, Mississippi and Georgia. Justice will arrest every sheriff and mayor who defies a federal court. And on my first day, the Voting Rights Act comes back."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3531,
  "fields": {
   "question": 513349,
   "description": "A bipartisan Voter Access Task Force. We'll study the problem, phase in federal oversight by 1970, and talk with the Southern governors before we arrest anybody."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3532,
  "fields": {
   "question": 513349,
   "description": "If Washington won't protect the voters, we will. Money and training for the civil rights groups, voter protection squads led by retired generals, and I'll make Goldwater explain why he won't do it himself."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3578,
  "fields": {
   "question": 513364,
   "description": "George Romney. A Republican governor who stood up to Goldwater on civil rights in '64, and who walked out of his own convention for it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3579,
  "fields": {
   "question": 513364,
   "description": "Jacob <span class=\"gg-tip\">Javits<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Jacob_Javits_portrait.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Jacob Javits</b>Liberal Republican senator from New York and the President's most polite enemy. He votes for civil rights, against the White House, and still swears he's a Republican.</span></span>. The conscience of the Senate, and Goldwater's loudest critic in his own party."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3580,
  "fields": {
   "question": 513364,
   "description": "John Lindsay. He's young, he's a Republican, and New York loves him."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3581,
  "fields": {
   "question": 513364,
   "description": "Nobody. Nelson on the ticket is enough Republican for one campaign."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3533,
  "fields": {
   "question": 513350,
   "description": "A hundred billion dollars for jobs. Stronger laws for the unions, and a new WPA to rebuild this country's roads and bridges and schools with American hands, at union wages."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3534,
  "fields": {
   "question": 513350,
   "description": "A plan that pays for itself. Modest tax increases on the big corporations, some savings in the space program, and an expanded tax credit for working families. Help for the workers, without punishing success."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3535,
  "fields": {
   "question": 513350,
   "description": "A guaranteed income: a thousand dollars a year for every American, paid for by a tax on corporate profits. Public ownership of the utilities. And we break up the monopolies, starting with <span class=\"gg-tip\">Standard Oil<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/26_Broadway_%28Standard_Oil_Building%29_%287237072100%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Standard Oil</b>Broken up in 1911, it never really went away: Exxon, Mobil, Chevron and Amoco are all John D. Rockefeller's grandchildren. So is the Governor of New York. Funny how that works.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3536,
  "fields": {
   "question": 513350,
   "description": "Tax cuts for small business, tariffs on foreign goods, and I'll free the American worker from the union bosses. And Goldwater's defense contracts stay, because they're American jobs."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900212,
  "fields": {
   "question": 900202,
   "description": "All three. Mississippi, Kentucky, Pine Ridge. Five days, every network, and I'll tell this country what Goldwater's America looks like from the bottom."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900213,
  "fields": {
   "question": 900202,
   "description": "Appalachia. One day in Eastern Kentucky and West Virginia. The coal country voted for Jack in 1960, and they've lost everything since."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900214,
  "fields": {
   "question": 900202,
   "description": "Not now. The election is in the cities and the suburbs. I'll go back to Pine Ridge and the Delta as President, with a budget."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3585,
  "fields": {
   "question": 513366,
   "description": "The agencies we already have can do the job, if we let them. But I'll tell you this: no decent American can look at a river full of black sludge and say that's acceptable."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3586,
  "fields": {
   "question": 513366,
   "description": "A new federal agency would be one of the most dangerous ideas in Washington. It would cost jobs, hurt business, and lower the wages of the very people it claims to protect."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3587,
  "fields": {
   "question": 513366,
   "description": "Yes. We need it, and we need it now. Our rivers are dead, acid rain is falling on our forests, and there are cities where you can't see across the street for the smog."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3537,
  "fields": {
   "question": 513351,
   "description": "I'll invite Huey Newton and Bobby Seale to share the stage in Detroit. We legalize the community patrols, fund the breakfast programs, and drop the federal charges against the militants."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3538,
  "fields": {
   "question": 513351,
   "description": "No revolution burns brighter than justice. I'll say it in primetime: there's no place for armed groups in America, any of them, and I'll ban them."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3539,
  "fields": {
   "question": 513351,
   "description": "A Community Empowerment Act: schools, clinics and jobs in every Black and Latino neighborhood. Everything the Panthers are asking for, without the guns."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3544,
  "fields": {
   "question": 513352,
   "description": "I'll go on television. I'll admit I've made mistakes, like any man. Then I'll tell the country exactly what <span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> is doing: a dictator's tantrum. I'll fire him on my first day and open every one of his files."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3545,
  "fields": {
   "question": 513352,
   "description": "Tell him he can keep the FBI for as long as he lives. Nobody will touch COINTELPRO. And in return, he buries the files, and finds something on Goldwater's friends in Moscow."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3546,
  "fields": {
   "question": 513352,
   "description": "Tell <span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> that I have files too. The drinking, the photographs, and his friend Clyde. Let's see who blinks."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3582,
  "fields": {
   "question": 513365,
   "description": "This country has never had a shortage of brave men willing to volunteer. The time has come to say it: we don't need the draft anymore."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3583,
  "fields": {
   "question": 513365,
   "description": "If I'm elected, I'll abolish the draft. Personally. We've seen too many coffins come home from <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, and too many of them are poor boys, white, Black and Hispanic, who couldn't afford a deferment."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3584,
  "fields": {
   "question": 513365,
   "description": "The draft is still vital to our defense. We might look at some exemptions: boys with a high school diploma, or with a good steady job."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3547,
  "fields": {
   "question": 513353,
   "description": "I'll take our missiles out of Europe and Turkey within a year, and challenge Moscow to do the same. Goldwater's suicide pact ends with me, and the money goes to the children going hungry in Appalachia."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3548,
  "fields": {
   "question": 513353,
   "description": "A summit with Moscow: freeze missile production, and restart the test ban talks. But no concessions without inspections. On-site, in their silos."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3549,
  "fields": {
   "question": 513354,
   "description": "This is a moral question, and it belongs to the states. I'm running to fix the economy and end this war."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3550,
  "fields": {
   "question": 513354,
   "description": "I'll repeal Goldwater's law, and pass a Women's Health Equity Act. This is a decision for a woman and her doctor, not a politician."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3551,
  "fields": {
   "question": 513354,
   "description": "The Constitution already answers this question. After Griswold, there's a right to privacy, and I'll support the challenge to Goldwater's law in the Supreme Court."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3575,
  "fields": {
   "question": 513363,
   "description": "I'll go to the United Nations and the non-aligned countries for protected humanitarian zones inside France. No American troops. Save lives, and shine a light on what the <span class=\"gg-tip\">Soviets<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Soviet_Union.svg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Soviet Union</b>Two hundred million people, a few thousand warheads, and a Politburo convinced that the American President is exactly as trigger-happy as the Daisy ad promised.</span></span> are doing."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3576,
  "fields": {
   "question": 513363,
   "description": "Throw the junta out of NATO, recognize France's democratic resistance, and give them our intelligence to take their country back. Tyranny anywhere threatens freedom everywhere."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3577,
  "fields": {
   "question": 513363,
   "description": "Sanctions on every arms dealer feeding this war, and America's doors open to the French dissidents. Our strength is moral clarity, not endless war."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3552,
  "fields": {
   "question": 513356,
   "description": "I'll be at the rally. I'll stand with the draft resisters, promise to pardon every conscientious objector, and open the Pentagon's files so the country can see what Goldwater has been telling us about <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3553,
  "fields": {
   "question": 513356,
   "description": "No more speeches on <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>. We talk about prices, jobs and the family budget. And somebody tell the Mobe, quietly, that unity means staying home."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3558,
  "fields": {
   "question": 513358,
   "description": "More federal money for the police, mandatory sentences for rioting, and I'll support the Anti-Riot Act. These protests are chaos, and the people they hurt most are hardworking Americans."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3559,
  "fields": {
   "question": 513358,
   "description": "Repeal the Anti-Riot Act. Move police money into jobs and schools, and a federal commission to prosecute police brutality, wherever it happens."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3560,
  "fields": {
   "question": 513358,
   "description": "A National Peace Corps at home: hire young activists as community liaisons, and more training for the police. Tough on crime, and tougher on its causes."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900215,
  "fields": {
   "question": 900203,
   "description": "A national gun registry, a ban on mail-order sales, and a federal license for every gun owner in America. I've buried too many people to be polite about this."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900216,
  "fields": {
   "question": 900203,
   "description": "End the mail-order sales, and real background checks for anyone buying a handgun. A hunter in Montana has nothing to fear from me. The next assassin does."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 900217,
  "fields": {
   "question": 900203,
   "description": "This isn't the time. The country needs to talk about jobs and the war. I'll come back to it as President."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3540,
  "fields": {
   "question": 513359,
   "description": "Goldwater owes the American people a debate. Let's have it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3541,
  "fields": {
   "question": 513359,
   "description": "Goldwater owes the American people a debate. Let's have it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3542,
  "fields": {
   "question": 513359,
   "description": "Goldwater owes the American people a debate. Let's have it."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3543,
  "fields": {
   "question": 513359,
   "description": "I'm not going to risk a debate with Goldwater. We can beat him without one."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3554,
  "fields": {
   "question": 513360,
   "description": "I'm going to Phoenix. Ethel and Coretta come with me, the campaign stops for a day, and I'll say it plainly: violence has no place in this country, against anybody. Then I want the FBI looking at the gunman, not at every kid who ever carried a sign."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3555,
  "fields": {
   "question": 513361,
   "description": "The cities and the campuses of the Northeast. That's our base, and if they turn out, we win New Jersey, Pennsylvania, and maybe even Maine."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3556,
  "fields": {
   "question": 513361,
   "description": "The Rust Belt: Michigan, Wisconsin, Illinois, Ohio, and Indiana too. Black turnout in Detroit and Chicago, and the white workers in the factory towns before <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> gets to them."
  }
 },
 {
  "model": "campaign_trail.answer",
  "pk": 3557,
  "fields": {
   "question": 513361,
   "description": "The Southwest. South Texas and Southern California. Cesar's people have registered tens of thousands of new voters, and I want every one of them at the polls."
  }
 }
];

e.answer_feedback_json = [
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10454,
  "fields": {
   "answer": 3566,
   "candidate": 77,
   "answer_feedback": "...that I will faithfully execute the Office of President of the United States, and will, to the best of my ability, preserve, protect and defend the Constitution of the United States. So help me God. The cannons go off. Peggy is crying. And I'm the President."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10455,
  "fields": {
   "answer": 3493,
   "candidate": 77,
   "answer_feedback": "The Dixie delegations are on their feet before I finish the sentence. Behind me, I hear Nelson <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> stop clapping. By the evening papers, the Times has a name for my speech: “the second coming of Jefferson Davis.” I've been called worse by better men."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10471,
  "fields": {
   "answer": 3494,
   "candidate": 77,
   "answer_feedback": "The Joint Chiefs look like Christmas came early. McNamara corners me at the parade stand with a folder: thirty billion a year, minimum. “Something else will have to give, Mr. President.” Something else will. <span class=\"gg-tip\">Johnson<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/37_Lyndon_Johnson_3x4.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Lyndon B. Johnson</b>Master of the Senate, accidental President, and the first man to lose to Barry Goldwater. Back on the ranch, he tells anyone within earshot that the Great Society would have worked.</span></span>'s <span class=\"gg-tip\">Great Society<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Great Society</b>LBJ's war on poverty: Medicare, Head Start, food stamps. Only half of it passed before he lost. What's left is now on the chopping block.</span></span>, for a start."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10474,
  "fields": {
   "answer": 3503,
   "candidate": 77,
   "answer_feedback": "Polite applause. Very polite. Dean Burch catches my eye on the way down the steps: “That was mush, Barry. They came for red meat.” Still, for the first time in two years, <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> says something nice about me to TIME."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10476,
  "fields": {
   "answer": 3405,
   "candidate": 77,
   "answer_feedback": "<span class=\"gg-tip\">Westmoreland<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Gen_William_C_Westmoreland.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Gen. William Westmoreland</b>Commander of U.S. forces in Vietnam. Every month he asks for more troops, and every month he can see the light at the end of the tunnel.</span></span> actually thanks me. McNamara doesn't: there are Soviet freighters in Haiphong, and one stray bomb on a Russian deck is a world war. The Pentagon's own estimate is five thousand American dead this year. I sign the order anyway, and then I sit in the dark for a while."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10480,
  "fields": {
   "answer": 3406,
   "candidate": 77,
   "answer_feedback": "Cronkite praises my “responsible leadership,” the nicest words he has ever spent on me. Out in California, Ronald <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> tells a Rotary lunch that I'm “losing <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> by installments.” Can't please everybody. Can't, it turns out, please anybody."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10482,
  "fields": {
   "answer": 3407,
   "candidate": 77,
   "answer_feedback": "The Washington Post calls me a peacemaker. I read it twice to be sure. Gold Star mothers picket the White House gates by Friday. And Bobby Kennedy, who apparently can't let anybody else be the dove, calls for even deeper cuts to the Pentagon."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10485,
  "fields": {
   "answer": 3393,
   "candidate": 77,
   "answer_feedback": "<span class=\"gg-tip\">Dirksen<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Johnson-Dirksen.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Everett Dirksen</b>Senate Republican leader with a voice like warm syrup. He counts the votes, and he always knows exactly how many the President doesn't have.</span></span> comes to the Oval Office personally to tell me we don't have the votes. <span class=\"gg-tip\">Javits<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Jacob_Javits_portrait.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Jacob Javits</b>Liberal Republican senator from New York and the President's most polite enemy. He votes for civil rights, against the White House, and still swears he's a Republican.</span></span> will walk, half the Northern Republicans will walk, and the <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> will filibuster until Christmas. “This is political suicide, Barry.” Maybe. But the whole South heard me say it, and George <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> suddenly has nothing left to sell."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10500,
  "fields": {
   "answer": 3394,
   "candidate": 77,
   "answer_feedback": "<span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> calls to congratulate me, which makes me want to take it back. The party breathes again. But Russell and Eastland, my new Southern friends, remember what I promised them in '64, and my tax bill dies quietly in the Finance Committee."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10508,
  "fields": {
   "answer": 3395,
   "candidate": 77,
   "answer_feedback": "A compromise, and it feels like one. The South gets its lunch counters back, the rest of the law stays standing, and <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> grumbles on the radio but keeps his powder dry for now. In Greensboro, the sit-ins start again within the week."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10511,
  "fields": {
   "answer": 3396,
   "candidate": 77,
   "answer_feedback": "The Wall Street Journal loves it: “market-driven civil rights.” Jet magazine runs a photo essay called “Jim Crow 2.0,” and Martin King calls it “a poison pill dressed as a tax credit.” I have a feeling he's going to be a problem for the next four years."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10514,
  "fields": {
   "answer": 900111,
   "candidate": 77,
   "answer_feedback": "The veto holds by three votes. The plan goes nowhere, but everybody hears about it: the AARP takes out full-page ads, and in St. Petersburg, retirees picket the Federal Building with signs that say “HANDS OFF MY CHECK.” Hayek sends me a very nice letter."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10520,
  "fields": {
   "answer": 900112,
   "candidate": 77,
   "answer_feedback": "The veto holds, barely. The tax-credit plan gets a polite hearing and a quiet burial in committee. The seniors are angry about Medicare, but at least nobody's touching their checks. Kitchel calls it “losing slowly.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10524,
  "fields": {
   "answer": 900113,
   "candidate": 77,
   "answer_feedback": "The Freeman says I've betrayed everything I ever wrote. <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> gives a speech about the road to serfdom running through the Oval Office. But in Florida and Pennsylvania, a lot of seniors who never trusted me start to think again."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10531,
  "fields": {
   "answer": 3310,
   "candidate": 77,
   "answer_feedback": "<span class=\"gg-tip\">Rehnquist<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/William_Rehnquist.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">William Rehnquist</b>Phoenix lawyer, your legal adviser back in '64, and a man who thinks Brown v. Board was decided by the wrong people. Young, brilliant, and in no hurry to leave the Court once he's on it.</span></span> tells me we have a real case: the Court might strike Sections 4 and 5. On the Today show, Roy Wilkins says Jim Crow just got a federal lawyer. By Monday, there are pickets on the steps of every federal courthouse from Atlanta to Jackson."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10533,
  "fields": {
   "answer": 3311,
   "candidate": 77,
   "answer_feedback": "TIME puts a burning ballot box on its cover: “Goldwater's War on the Vote.” Barnett and <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> hold a joint press conference to thank me. The base is ecstatic. The independents in my own campaign polls drop like a stone."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10535,
  "fields": {
   "answer": 3312,
   "candidate": 77,
   "answer_feedback": "Burch says I just turned a defeat into a crime bill. The <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> still block everything else, but the Northern Republicans finally have something to campaign on: Barry is pragmatic. I'd like that word engraved on nothing."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10537,
  "fields": {
   "answer": 3313,
   "candidate": 77,
   "answer_feedback": "Red tape: the most powerful weapon in Washington, and nobody can photograph it. The registrars in Mississippi drag their feet, the NAACP lawsuits sink into the docket, and by the time anybody notices, it'll be somebody else's problem. Maybe."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10538,
  "fields": {
   "answer": 900114,
   "candidate": 77,
   "answer_feedback": "Buckley takes thirteen percent and Lindsay wins anyway. The conservative movement walks away with a hero and a mailing list. The <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> wing walks away with a grudge, and Lindsay walks into City Hall owing me nothing at all."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10543,
  "fields": {
   "answer": 900115,
   "candidate": 77,
   "answer_feedback": "Lindsay wins, and he thanks <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> in his victory speech. Buckley writes a column about me titled “Et tu, Barry?” The Northeast papers say I'm learning. The mail from the Midwest says I'm forgetting."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10549,
  "fields": {
   "answer": 900116,
   "candidate": 77,
   "answer_feedback": "Nobody believes it, but nobody can quote me either. Lindsay wins, Buckley gets his headlines, and both of them tell reporters I'm a coward. Kitchel calls that a successful week."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10551,
  "fields": {
   "answer": 900117,
   "candidate": 77,
   "answer_feedback": "The sale clears Congress by eight votes. In Tennessee and northern Alabama, electric bills go up eleven percent in six months, and a congressman from Memphis calls it “the Goldwater Tax.” The free-market economists are delighted. The valley isn't."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10558,
  "fields": {
   "answer": 900118,
   "candidate": 77,
   "answer_feedback": "Nobody's happy, which in Washington means it was the right call. The free-market crowd says I lost my nerve; the Tennessee papers say it's a start. Electricity stays cheap in the valley, and my approval there stops falling."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10561,
  "fields": {
   "answer": 900119,
   "candidate": 77,
   "answer_feedback": "Three words a President is never supposed to say: I was wrong. The Knoxville News-Sentinel runs them on the front page in letters two inches high. Tennessee loves me. The libertarians start a newsletter about how I've gone soft."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10566,
  "fields": {
   "answer": 900120,
   "candidate": 77,
   "answer_feedback": "The economists at Chicago hail the boldest farm reform since Lincoln. The Farm Bureau reads it as a death sentence. Grain prices drop eight percent on the rumor alone, and in Des Moines, somebody hangs my picture from a silo."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10574,
  "fields": {
   "answer": 900121,
   "candidate": 77,
   "answer_feedback": "The family farmers like it; the big operations in California and Texas don't. The Farm Bureau grumbles but doesn't declare war. In Iowa, the Register says common sense, the best review I've had there in a year."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10581,
  "fields": {
   "answer": 900122,
   "candidate": 77,
   "answer_feedback": "My book says one thing, my presidency says another, and the Farm Bureau sends a thank-you note. National Review notices. So does every Democrat who's been waiting for me to look like a regular politician."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10584,
  "fields": {
   "answer": 3330,
   "candidate": 77,
   "answer_feedback": "Thirty-eight states to ratify, and half of them have Democratic legislatures. It will take years, if it ever happens. But the police chiefs give me a standing ovation in Kansas City, and the Court has been put on notice."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10587,
  "fields": {
   "answer": 3331,
   "candidate": 77,
   "answer_feedback": "Texas and Alabama pass their laws within a month. The courts will strike them down, of course, but that takes years, and in the meantime the sheriffs are happy and nobody can say I defied the Supreme Court."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10592,
  "fields": {
   "answer": 3332,
   "candidate": 77,
   "answer_feedback": "Burch has the ad written by dinner: “Goldwater versus the Liberal Judges.” The base loves it. The suburbs, Kitchel warns me, might start to wonder what kind of judges a man like me picks."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10595,
  "fields": {
   "answer": 3333,
   "candidate": 77,
   "answer_feedback": "Texas, Alaska and the coal country of Appalachia are going to boom; the oil men are already calling it the Goldwater Gusher. The Sierra Club files suit before the ink dries, and somebody leaves a copy of Silent Spring on my desk without a note."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10601,
  "fields": {
   "answer": 3334,
   "candidate": 77,
   "answer_feedback": "O'Hare is going to become the crossroads of the world. Downstate Illinois, where the farmers ship their grain on those regulated railroads, is going to remember my name in November, and not fondly."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10603,
  "fields": {
   "answer": 3335,
   "candidate": 77,
   "answer_feedback": "The engineers at Hughes and RCA are giddy; we'll have satellites over every continent before the <span class=\"gg-tip\">Soviets<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Soviet_Union.svg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Soviet Union</b>Two hundred million people, a few thousand warheads, and a Politburo convinced that the American President is exactly as trigger-happy as the Daisy ad promised.</span></span> do. AT&T, I notice, is even giddier. Kitchel thinks I've just handed the whole sky to one phone company."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10605,
  "fields": {
   "answer": 3336,
   "candidate": 77,
   "answer_feedback": "Wall Street sends flowers. Literally, flowers. Up in Maine, the fishing towns that live on small-town credit are about to learn what a free market in debt looks like. Maine's four electoral votes just packed their bags."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10611,
  "fields": {
   "answer": 3318,
   "candidate": 77,
   "answer_feedback": "The Senate passes everything. The House kills everything. Good. Burch is cutting the 1968 ads already: a do-nothing Congress, and one man trying to save the country from it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10615,
  "fields": {
   "answer": 3319,
   "candidate": 77,
   "answer_feedback": "We get a highway bill and some police money; I have to drop the tax cut and swallow a dam in Louisiana I'll never see. On the radio in Montgomery, George <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> says the President has gone to Washington and Washington won."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10618,
  "fields": {
   "answer": 3320,
   "candidate": 77,
   "answer_feedback": "What's left of <span class=\"gg-tip\">Johnson<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/37_Lyndon_Johnson_3x4.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Lyndon B. Johnson</b>Master of the Senate, accidental President, and the first man to lose to Barry Goldwater. Back on the ranch, he tells anyone within earshot that the Great Society would have worked.</span></span>'s <span class=\"gg-tip\">Great Society<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Great Society</b>LBJ's war on poverty: Medicare, Head Start, food stamps. Only half of it passed before he lost. What's left is now on the chopping block.</span></span> starves to death on my desk. The <span class=\"gg-tip\">Southern states<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Map_of_USA_highlighting_South.png?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Solid South</b>Democratic since Reconstruction, until a senator from Arizona voted against the Civil Rights Act. Now the Deep South loves a Republican, and nobody in Atlanta is quite sure what that means yet.</span></span> turn down the Medicaid money, and the first people it hurts are the poor whites in the hollows who voted for me. Nobody puts that in the ads."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10621,
  "fields": {
   "answer": 3321,
   "candidate": 77,
   "answer_feedback": "It works, God help me. Burch's ads show Haight-Ashbury, burning flags, kids too stoned to stand. My numbers jump four points. <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> cheers on his radio show, and the <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> Republicans quietly stop returning my calls."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10628,
  "fields": {
   "answer": 900123,
   "candidate": 77,
   "answer_feedback": "Bill Buckley writes that it's the bravest thing I've done as President. Robert Welch calls me a tool of the international conspiracy. A few thousand volunteers in California and Texas tear up their membership cards. The suburbs start breathing easier."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10636,
  "fields": {
   "answer": 900124,
   "candidate": 77,
   "answer_feedback": "A half-measure, and everybody knows it. Welch is furious, the members shrug, and the papers run the story for two days and move on. Kitchel says it's what <span class=\"gg-tip\">Eisenhower<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Dwight D. Eisenhower</b>The general who won the war, then spent eight years trying very hard not to start another one. From his farm in Gettysburg, he watches the party he kept in the middle sprint to the right.</span></span> would have done. I'm not sure that's a compliment."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10639,
  "fields": {
   "answer": 900125,
   "candidate": 77,
   "answer_feedback": "The Birchers repay me with a thousand new precinct captains. The <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> repay me with a pamphlet: “The President and the Paranoids.” In the suburbs of Philadelphia and Cleveland, the mothers who read it look at me a little differently."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10648,
  "fields": {
   "answer": 3322,
   "candidate": 77,
   "answer_feedback": "Young people write me letters by the sackful; for once they like me. Bobby Kennedy says I'm gambling with lives to win a race against the Russians. He's not entirely wrong. Neither am I."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10651,
  "fields": {
   "answer": 3323,
   "candidate": 77,
   "answer_feedback": "It's the decent thing to do, and every engineer at Houston knows it. It also means the <span class=\"gg-tip\">Soviets<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Soviet_Union.svg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Soviet Union</b>Two hundred million people, a few thousand warheads, and a Politburo convinced that the American President is exactly as trigger-happy as the Daisy ad promised.</span></span> are about to pull ahead, and my moon by 1969 is gone. Moscow Radio says the cowboy got scared."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10654,
  "fields": {
   "answer": 3324,
   "candidate": 77,
   "answer_feedback": "“REDS MURDERED OUR HEROES,” screams the Chicago Tribune, on a story that isn't true. The defense budget sails through Congress. In London and Bonn, the allies politely ask whether the President of the United States has lost his mind."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10657,
  "fields": {
   "answer": 3325,
   "candidate": 77,
   "answer_feedback": "Martin King praises a Goldwater decision on television, a sentence that should not exist. Then the layoffs hit Houston and Cape Canaveral, and the aerospace towns that voted for me in '64 start hanging my picture upside down."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10661,
  "fields": {
   "answer": 900126,
   "candidate": 77,
   "answer_feedback": "Bonn is grateful. London is horrified, and the Labour government says so in public. Moscow moves two more divisions to East Germany, and the peace marchers in Washington carry signs with the Daisy girl's face. Lemnitzer sleeps better. I don't."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10668,
  "fields": {
   "answer": 900127,
   "candidate": 77,
   "answer_feedback": "A compromise that keeps the generals and the editorial pages roughly calm. The Germans are disappointed; the British are relieved. And the <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> lose their favorite talking point, which may be the best thing about it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10672,
  "fields": {
   "answer": 900128,
   "candidate": 77,
   "answer_feedback": "The Daisy ad dies quietly. <span class=\"gg-tip\">Kosygin<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Alexei_Kosygin_circa_1964.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Alexei Kosygin</b>Soviet Premier, the economist of the Kremlin. Polite, grey and very calm, which is precisely what makes Washington nervous.</span></span> accepts the talks within a week, which surprises everyone, including Kosygin. The hawks in my own party say I've gone soft. The women who decide elections in the suburbs say nothing, and keep listening."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10679,
  "fields": {
   "answer": 3326,
   "candidate": 77,
   "answer_feedback": "The paratroopers restore control in forty-eight hours. The photographs last forever: tanks on Twelfth Street, a dead boy on a sidewalk, Black mothers with their hands up. Le Monde runs it under the headline “L'Amérique de Goldwater.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10685,
  "fields": {
   "answer": 3327,
   "candidate": 77,
   "answer_feedback": "Roy Wilkins cautiously approves; Romney sends a handwritten thank-you. The Panthers sneer at “colonial pacification,” and King says it isn't nearly enough. In the middle of a fire, apparently, the middle is where everybody throws rocks at you."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10687,
  "fields": {
   "answer": 3328,
   "candidate": 77,
   "answer_feedback": "My base goes into open revolt. <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> announces a third-party run on the spot, and <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> calls me a traitor in front of a crowd of six thousand. But Jet magazine runs my photo with a question mark, and my pollster says Black support might hit twenty percent. No Republican has done that since <span class=\"gg-tip\">Eisenhower<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Dwight D. Eisenhower</b>The general who won the war, then spent eight years trying very hard not to start another one. From his farm in Gettysburg, he watches the party he kept in the middle sprint to the right.</span></span>."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10698,
  "fields": {
   "answer": 3329,
   "candidate": 77,
   "answer_feedback": "<span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> is thrilled; he's been waiting thirty years for a President to ask. His people will find evidence linking the riots to <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span>, whether or not it exists. The country believes it. For now."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10701,
  "fields": {
   "answer": 3571,
   "candidate": 77,
   "answer_feedback": "Eshkol's government collapses within the week. Moscow ships Scud missiles to Damascus anyway, and in Tel Aviv they're burning my effigy next to Nasser's. <span class=\"gg-tip\">Kosygin<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Alexei_Kosygin_circa_1964.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Alexei Kosygin</b>Soviet Premier, the economist of the Kremlin. Polite, grey and very calm, which is precisely what makes Washington nervous.</span></span> praises my “sensible gesture.” That's how I know I made a mistake."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10704,
  "fields": {
   "answer": 3572,
   "candidate": 77,
   "answer_feedback": "The Soviet ships turn around. It's the best night of my presidency. Then Saudi Arabia starts talking about an oil embargo, and Lemnitzer reminds me that every carrier in the Mediterranean is one not in the Gulf of Tonkin."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10707,
  "fields": {
   "answer": 3574,
   "candidate": 77,
   "answer_feedback": "It buys time. It also hands Moscow the world's most important canal, and when it leaks, the papers have a name for it: “a Yalta for the Arabs.” Henry Jackson, a Democrat, says it's the worst deal since Munich."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10708,
  "fields": {
   "answer": 900129,
   "candidate": 77,
   "answer_feedback": "Six days of fighting, four hundred American dead, and Castro is gone to Moscow. The <span class=\"gg-tip\">Soviets<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Soviet_Union.svg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Soviet Union</b>Two hundred million people, a few thousand warheads, and a Politburo convinced that the American President is exactly as trigger-happy as the Daisy ad promised.</span></span> don't fire; <span class=\"gg-tip\">Kosygin<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Alexei_Kosygin_circa_1964.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Alexei Kosygin</b>Soviet Premier, the economist of the Kremlin. Polite, grey and very calm, which is precisely what makes Washington nervous.</span></span>, it turns out, isn't Khrushchev. Miami dances in the streets. The rest of the world spends a week digging fallout shelters, and in Western Europe my approval falls to single digits."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10716,
  "fields": {
   "answer": 900130,
   "candidate": 77,
   "answer_feedback": "Eleven days. On the twelfth, the Soviet freighters turn around. The missiles come out under our cameras, and I give away nothing. The cowboy's finest hour, says the Herald Tribune. I spend the twelfth night alone in the Rose Garden, smoking."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10722,
  "fields": {
   "answer": 900131,
   "candidate": 77,
   "answer_feedback": "It works. It also leaks. My own party starts saying Munich, and the Cuban exiles in Miami burn my picture on Calle Ocho. <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> says I did exactly what I accused Jack Kennedy of doing. He's right, and he knows I know it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10728,
  "fields": {
   "answer": 3341,
   "candidate": 77,
   "answer_feedback": "Five hundred protesters charged with treason before breakfast. The courts will throw it all out, but the message lands: the left is terrified. Bobby calls me a dictator from the Senate floor. The base sends my office flowers."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10731,
  "fields": {
   "answer": 3342,
   "candidate": 77,
   "answer_feedback": "The suburbs of Ohio and Illinois exhale. My base doesn't: <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> starts meeting with donors about a primary, and Human Events calls me “Barry the Dove.” I've never felt more presidential, or more alone."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10735,
  "fields": {
   "answer": 3343,
   "candidate": 77,
   "answer_feedback": "The base loves it. Burch runs ads of POW wives reading their husbands' letters. My pollster comes in white-faced: north of the Mason-Dixon, I'm finished with anyone under forty."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10737,
  "fields": {
   "answer": 3504,
   "candidate": 77,
   "answer_feedback": "Burch stages a primetime address in front of Mount Rushmore and hires a Hollywood crew to film our boys building schools outside Saigon. It's risky. It's slick. And for one week, the doves don't know what to say."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10740,
  "fields": {
   "answer": 3314,
   "candidate": 77,
   "answer_feedback": "The Southern <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> vote yes, <span class=\"gg-tip\">Javits<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Jacob_Javits_portrait.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Jacob Javits</b>Liberal Republican senator from New York and the President's most polite enemy. He votes for civil rights, against the White House, and still swears he's a Republican.</span></span> and the Northern Republicans vote no, and <span class=\"gg-tip\">Rehnquist<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/William_Rehnquist.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">William Rehnquist</b>Phoenix lawyer, your legal adviser back in '64, and a man who thinks Brown v. Board was decided by the wrong people. Young, brilliant, and in no hurry to leave the Court once he's on it.</span></span> squeaks through 52 to 48. He'll be on that Court for thirty years. So will the grudges."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10743,
  "fields": {
   "answer": 3315,
   "candidate": 77,
   "answer_feedback": "Bobby can't lay a glove on him. Neither can my base, who have no idea who he is. The conservative clubs stop answering Burch's fundraising letters, and Kitchel warns me we'll pay for this in the Senate races."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10745,
  "fields": {
   "answer": 3316,
   "candidate": 77,
   "answer_feedback": "The South talks about building me a statue. Then the hearings start. Even <span class=\"gg-tip\">Dirksen<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Johnson-Dirksen.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Everett Dirksen</b>Senate Republican leader with a voice like warm syrup. He counts the votes, and he always knows exactly how many the President doesn't have.</span></span> calls <span class=\"gg-tip\">Carswell<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_Judge_G._Harrold_Carswell.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">G. Harrold Carswell</b>Florida judge whose rulings get overturned almost as fast as he writes them. In 1948 he told a crowd he believed in white supremacy. Today he says he has grown. The Senate has doubts.</span></span> “a mediocrity” on the record, and the Senate rejects him 45 to 55. The most humiliating day of my presidency, and it's on every channel."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10747,
  "fields": {
   "answer": 3317,
   "candidate": 77,
   "answer_feedback": "The country stops breathing for a day. Women's groups and college kids flood the White House switchboard. My own party isn't speaking to me, and George <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> announces that if this is what Republicans are now, he's running."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10762,
  "fields": {
   "answer": 3337,
   "candidate": 77,
   "answer_feedback": "<span class=\"gg-tip\">Westmoreland<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Gen_William_C_Westmoreland.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Gen. William Westmoreland</b>Commander of U.S. forces in Vietnam. Every month he asks for more troops, and every month he can see the light at the end of the tunnel.</span></span> gets everything he ever asked for. The Pentagon says twenty thousand American dead this year. Peking puts its army on alert, and for three days I sleep in the Situation Room."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10765,
  "fields": {
   "answer": 3338,
   "candidate": 77,
   "answer_feedback": "Cronkite takes our victory apart on CBS, frame by frame. But out in the small towns, where they don't trust Walter any more than I do, people believe me. The parade footage from Saigon, I'm told, was filmed in a parking lot."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10768,
  "fields": {
   "answer": 3339,
   "candidate": 77,
   "answer_feedback": "Kissinger, of all people, says his contacts think <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span> might bite. Then President Thieu hears about it and screams betrayal, and the CIA starts warning me about a coup in Saigon. Peace is a nasty business."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10770,
  "fields": {
   "answer": 3340,
   "candidate": 77,
   "answer_feedback": "The doves are stunned. The generals are worse than stunned: morale in the field collapses, and <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span> takes it as an invitation. If Saigon falls, every history book will say it fell on my watch."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10772,
  "fields": {
   "answer": 3381,
   "candidate": 77,
   "answer_feedback": "Black America takes it as a declaration of war. King's allies call a national strike for next week. My pollster tells me my share of the Black vote will stay at five percent for as long as I live. Then he tells me my numbers in the suburbs just went up."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10775,
  "fields": {
   "answer": 3382,
   "candidate": 77,
   "answer_feedback": "The best speech I ever gave, and I wrote most of it myself. The Northern Republicans applaud, and the Southern <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> kill every word of it in committee. <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> calls me a race traitor on the radio the next morning."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10787,
  "fields": {
   "answer": 3383,
   "candidate": 77,
   "answer_feedback": "The Washington Post: “Goldwater's Red Scare.” The Chicago Tribune: “Saving America from the Reds.” <span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> sends a bottle of Scotch to the White House with a card that just says “Finally.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10790,
  "fields": {
   "answer": 3562,
   "candidate": 77,
   "answer_feedback": "The 1st Armored Division closes the border, and the refugee flood slows to a trickle. But the camps are filling with angry young men, and Lemnitzer warns me they could turn into the next Palestinian camps. And every brigade in Lorraine is one less in the Mekong."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10792,
  "fields": {
   "answer": 3563,
   "candidate": 77,
   "answer_feedback": "American rifles and tanks start turning up in Lyon by way of Corsican smugglers. The junta holds. Then a Marxist paper in Paris publishes the serial numbers, traced back to a CIA depot in Virginia. Plausible deniability has a shelf life."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10794,
  "fields": {
   "answer": 3564,
   "candidate": 77,
   "answer_feedback": "It looks wonderful on paper: the cowboy defending democracy. In practice, the Council is a dozen old politicians and a few second-rate generals, and their army would last two weeks without us. Massu screams betrayal, and the communists in Paris thank me for the help."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10796,
  "fields": {
   "answer": 3565,
   "candidate": 77,
   "answer_feedback": "Cold feet, Burch calls it, and he's right. My base says I sold France to the Marxists. The anti-war crowd hates me anyway. A lose-lose, and I chose it with my eyes open."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10798,
  "fields": {
   "answer": 3347,
   "candidate": 77,
   "answer_feedback": "The South will march through hell for me. The money pours in from Dallas and Orange County. Burch looks at the map afterward and quietly crosses off Illinois and California."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10803,
  "fields": {
   "answer": 3348,
   "candidate": 77,
   "answer_feedback": "The ballroom doesn't know what to do with it. <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> and <span class=\"gg-tip\">Thurmond<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Strom_Thurmond%2C_c_1961_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Strom Thurmond</b>Dixiecrat in 1948, Republican since 1964, segregationist in every season. He switched parties to follow Barry Goldwater, and he expects to be paid back.</span></span> grumble to the press about betrayal. But the next morning, the Cleveland Plain Dealer and the Philadelphia Inquirer both say I deserve a second look."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10809,
  "fields": {
   "answer": 3349,
   "candidate": 77,
   "answer_feedback": "Red meat, and the room eats it raw. Burch already has the footage: Bobby with <span class=\"gg-tip\">Chavez<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Cesar_Chavez%2C_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">César Chávez</b>Farmworker, organizer, and the man who convinced America to stop eating grapes. He leads the United Farm Workers from Delano with fasts and boycotts instead of fists.</span></span>, Bobby with the anti-war kids. In the suburbs of Philadelphia, the mothers who watch it change the channel. They're not wrong either."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10811,
  "fields": {
   "answer": 3350,
   "candidate": 77,
   "answer_feedback": "Wall Street loves it, and the donations spike that night. So do the phone calls from Florida, where every retiree in Miami has just heard the word “privatize.” By Monday, Bobby's people have an ad with an old woman eating cat food."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10838,
  "fields": {
   "answer": 3480,
   "candidate": 77,
   "answer_feedback": "William nearly cries when I tell him. He's a fighter, and he'll do the job. But he can't give me New York, and he can't give me Illinois. The South stays loyal. Ohio is still a question mark."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10840,
  "fields": {
   "answer": 3425,
   "candidate": 77,
   "answer_feedback": "National Review runs “Goldwater versus the Mob” on the cover. TIME calls the campaign desperate. Bobby's people raise five million dollars off my speech in a week; I may be his best fundraiser."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10843,
  "fields": {
   "answer": 3426,
   "candidate": 77,
   "answer_feedback": "Burch ties the tax cuts to urban renewal and leaks a number: half a million jobs created by Goldwater. Bobby's economists tear it apart in two days. The headlines stick for two weeks."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10846,
  "fields": {
   "answer": 3567,
   "candidate": 77,
   "answer_feedback": "Ed <span class=\"gg-tip\">Muskie<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://4.bp.blogspot.com/-5szGymqRbIk/VrC93HyZxRI/AAAAAAAAGFM/QQkdiIDcsFM/s1600/me_1980_muskie.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Edmund Muskie</b>Senator from Maine: calm, careful, thoughtful. The safe choice, which in 1968 might be the most dangerous thing of all.</span></span>. Of course. Safe, gray, competent, the kind of man who reads the footnotes. Kitchel wins twenty dollars. We'll call it the same tired establishment in a new hat, and hope nobody notices Muskie is the most trusted man in New England."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10848,
  "fields": {
   "answer": 3568,
   "candidate": 77,
   "answer_feedback": "Sam <span class=\"gg-tip\">Yorty<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Sam_Yorty%2C_1964.jpg/330px-Sam_Yorty%2C_1964.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Sam Yorty</b>Mayor of Los Angeles, a Democrat on paper and a conservative in practice. He hates Pat Brown, the hippies and the press, roughly in that order.</span></span>? The Mayor of Los Angeles, the man who hates Pat Brown more than he hates me. Burch laughs so hard he spills his drink. A Kennedy and a weathervane: we'll make the ads tonight."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10850,
  "fields": {
   "answer": 3569,
   "candidate": 77,
   "answer_feedback": "Teddy. A Kennedy-Kennedy ticket. Nobody in the room says anything for five full seconds, and then everybody talks at once. Nepotism, dynasty, the royal family of Hyannis Port. My communications people haven't been this happy in four years."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10852,
  "fields": {
   "answer": 3570,
   "candidate": 77,
   "answer_feedback": "Nelson <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span>. That son of a bitch. He'll do anything to get within a heartbeat of this office, including joining the other party. I want him thrown out of the Republican Party by morning, and I want it on the front page."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10855,
  "fields": {
   "answer": 3374,
   "candidate": 77,
   "answer_feedback": "The hall roars. The Southern delegations wave their Goldwater '68 signs until the floor shakes. Two hours later, Bobby's people put Birmingham 1963 on the air, Bull Connor's dogs next to my face. Same old story."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10857,
  "fields": {
   "answer": 3375,
   "candidate": 77,
   "answer_feedback": "The moderates nod along, and a few editorial pages discover that I've grown. Bobby has one line for it the next morning: “Where was this empathy in Detroit?” I don't have a good answer, and he knows it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10860,
  "fields": {
   "answer": 3376,
   "candidate": 77,
   "answer_feedback": "Baroody's line works: we fight the Reds over there so we don't fight them here. The POW families come to the front of the hall, and there isn't a dry eye on the floor. Mine included."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10862,
  "fields": {
   "answer": 3377,
   "candidate": 77,
   "answer_feedback": "Fear sells; it always has. Gun shops in the suburbs run out of stock, and the retirees in Florida write checks with shaking hands. Somewhere in Alabama, George <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> is wondering why he bothered running."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10866,
  "fields": {
   "answer": 3420,
   "candidate": 77,
   "answer_feedback": "<span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span>'s people tie the shooter to the SDS before I'm even out of the hospital, true or not. Bobby has to denounce his own movement on national television. I go back on the trail with my arm in a sling, and the crowds are twice as big."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10868,
  "fields": {
   "answer": 3355,
   "candidate": 77,
   "answer_feedback": "I'm crisp, disciplined, prepared for once. I hammer him on <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> and the riots, and when they ask him what his programs cost, Bobby stumbles. I close with a line <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> gave me: “It can be morning in America, but only if we keep the lights on.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10871,
  "fields": {
   "answer": 3356,
   "candidate": 77,
   "answer_feedback": "A dead heat. I win on law and order, he wins on poverty, and the moderators call it a draw. Burch says a draw against a Kennedy on television is a win. Burch says a lot of things."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10872,
  "fields": {
   "answer": 3357,
   "candidate": 77,
   "answer_feedback": "He eats me alive. He has the charm and every number, and I fumble the first question on <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> and snap at the moderator on the second. Peggy doesn't say anything in the car. That's how I know."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10875,
  "fields": {
   "answer": 3358,
   "candidate": 77,
   "answer_feedback": "We boycott and blame the biased moderators. Bobby shows up anyway, alone on the stage, takes softball questions for an hour, and dedicates the night to “the Americans their President abandoned.” The empty chair gets better reviews than I would have."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10878,
  "fields": {
   "answer": 3474,
   "candidate": 77,
   "answer_feedback": "It lights up the base and locks down the South. The question is whether there's enough South left in the country to win it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10881,
  "fields": {
   "answer": 3475,
   "candidate": 77,
   "answer_feedback": "Burch reads the draft and throws it on the table: “This is Nixon's playbook, Barry. Stick to your principles or lose the base forever.” I keep the speech. I lose Burch for two days."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10883,
  "fields": {
   "answer": 3476,
   "candidate": 77,
   "answer_feedback": "Burch digs up every photo of Bobby with <span class=\"gg-tip\">Chavez<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Cesar_Chavez%2C_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">César Chávez</b>Farmworker, organizer, and the man who convinced America to stop eating grapes. He leads the United Farm Workers from Delano with fasts and boycotts instead of fists.</span></span> and Abbie Hoffman. The base sends millions. The independents smell desperation, and the women who decide elections in Columbus turn off their television sets."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10886,
  "fields": {
   "answer": 3477,
   "candidate": 77,
   "answer_feedback": "Behind closed doors, the Pentagon uses the word treason. The public believes it, and my numbers jump ten points overnight. If <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span> denies it, we'll call it communist lies. Peace is at hand. Probably."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10888,
  "fields": {
   "answer": 3363,
   "candidate": 77,
   "answer_feedback": "Twenty-six electoral votes, and probably the whole election. The crowds at the gates of Republic Steel are bigger than Kitchel expected. They're not cheering yet. They're listening."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10892,
  "fields": {
   "answer": 3364,
   "candidate": 77,
   "answer_feedback": "A Hail Mary. <span class=\"gg-tip\">Reagan<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Ronald-Reagan-governor-California_Crop.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Ronald Reagan</b>Former actor, General Electric pitchman, Governor of California since 1967. His 1964 speech for Goldwater made him a star. Now he thinks the President isn't conservative enough.</span></span> introduces me like a man who'd rather be the one on the ballot. We're twelve points down here; if it works, it's the greatest comeback since Truman. If it doesn't, I wasted the last weekend in America."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10894,
  "fields": {
   "answer": 3365,
   "candidate": 77,
   "answer_feedback": "Fifty thousand people in the Cotton Bowl, and <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> holding my hand up like a prizefighter. Texas was supposed to be safe. Then my man in San Antonio tells me Bobby's people are registering Mexican-American voters by the thousand."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10896,
  "fields": {
   "answer": 3505,
   "candidate": 77,
   "answer_feedback": "The Mars Pledge, the headlines say, and the retirees and the engineers in Florida love it. Burch puts the Earthrise photo in the ad: Goldwater's America reaches higher. It's ridiculous. It might work."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10898,
  "fields": {
   "answer": 3506,
   "candidate": 78,
   "answer_feedback": "Sorensen doesn't speak to me for two days. The kids in Indianapolis go wild, and the unions start calling. But a lot of the people who loved Jack wanted to hear Jack tonight, and they didn't. Dad, I'm told, turned off the television."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10900,
  "fields": {
   "answer": 3507,
   "candidate": 78,
   "answer_feedback": "I quote the torch line, and the crowd goes silent. Then I talk about tomorrow, and they're crying and cheering at the same time. Camelot, Act Two, says the Herald Tribune. Walinsky says it's a fine speech for 1963. He may be right, but tonight it works."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10902,
  "fields": {
   "answer": 3508,
   "candidate": 78,
   "answer_feedback": "The UAW and the Teamsters call before my plane even lands: Goldwater has vetoed every labor bill since '64, and they're itching for a fight. Cesar's grapes are on every front page. But Andrew Young's message is short and cold: “Tell Bobby we noticed.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10905,
  "fields": {
   "answer": 3509,
   "candidate": 78,
   "answer_feedback": "Under Lincoln's shadow, the picture is perfect: Martin and me, and two hundred thousand faces. By morning, Goldwater's people have an ad running in Ohio calling him “Ho Chi Minh's chaplain” and me his altar boy. Fine. Let them come."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10907,
  "fields": {
   "answer": 3510,
   "candidate": 78,
   "answer_feedback": "The speech is a bonfire. The kids on Michigan Avenue chant my name, and the unions start to wobble. Hubert cries in front of the cameras. I can't tell yet if that helps me or kills me. By midnight, half his delegates are mine, and the other half will never forgive me."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10910,
  "fields": {
   "answer": 3511,
   "candidate": 78,
   "answer_feedback": "Hubert takes State. He gives a lovely speech about passing the torch, and the old guard falls into line. The kids outside think I made a backroom deal, because I did. But there's no floor fight, and I'm the nominee."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10913,
  "fields": {
   "answer": 3512,
   "candidate": 78,
   "answer_feedback": "Nobody's happy, and nobody riots. Daley pulls his cops back by midnight, and the kids go home with a plank they'll complain about for the rest of the year. Fred Dutton says it's the best night's work of the campaign. It doesn't feel like one."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10915,
  "fields": {
   "answer": 3513,
   "candidate": 78,
   "answer_feedback": "Ohio and California hold their breath and like what they see. In Grant Park, they burn my effigy next to Daley's. Tom Hayden says on the air that Bobby Kennedy is just Goldwater with better teeth. I don't sleep that night."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10924,
  "fields": {
   "answer": 3514,
   "candidate": 78,
   "answer_feedback": "The networks show it all: me in the crowd, my sleeve torn, a cop's club six inches from my face. The kids will follow me anywhere now. Out in the suburbs of Columbus and Philadelphia, people turn off the set and decide they've seen enough of the Kennedys."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10926,
  "fields": {
   "answer": 3515,
   "candidate": 78,
   "answer_feedback": "The campuses explode with joy. The kids who went to Oregon for me will go anywhere now. The Pentagon leaks a memo calling my plan “a surrender with a timetable,” and the VFW halls in Ohio take down my posters."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10929,
  "fields": {
   "answer": 3516,
   "candidate": 78,
   "answer_feedback": "The moderates breathe easier: I'm not a pacifist after all. The left is furious, so I promise amnesty for the draft resisters to quiet them down. Goldwater sneers at a surrender in installments. I've heard worse from better."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10932,
  "fields": {
   "answer": 3517,
   "candidate": 78,
   "answer_feedback": "Coretta King calls my office personally. “My husband didn't march in Selma so you could send more Black boys to die in swamps.” The hawks in Texas are impressed. The kids who rang doorbells for me in New Hampshire tear up their buttons."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10935,
  "fields": {
   "answer": 3518,
   "candidate": 78,
   "answer_feedback": "It works, for now: the attacks slow down, and nobody knows why. Then a man at the CIA tells a man at the Washington Post that the Kennedy campaign has been talking to <span class=\"gg-tip\">Hanoi<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hanoi_POL_site_burning_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hanoi</b>Capital of North Vietnam and home of Uncle Ho. Bombed, mined and blockaded by the most powerful air force on Earth. Still there.</span></span>. If it gets printed, I'm finished. If it doesn't, Jack would be proud."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10938,
  "fields": {
   "answer": 3519,
   "candidate": 78,
   "answer_feedback": "Simple, warm, and it fits on a bumper sticker. The hall roars. The columnists say the line was a little soft for a Kennedy. The country, it turns out, wanted soft."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10940,
  "fields": {
   "answer": 3520,
   "candidate": 78,
   "answer_feedback": "The moderates nod, the progressives clap politely, and Scotty Reston uses the word “presidential.” No one chants it in the streets. No one burns it either."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10942,
  "fields": {
   "answer": 3521,
   "candidate": 78,
   "answer_feedback": "The kids in the back of the hall go wild, and the line leads every newscast. Goldwater's people clip it for an ad within the hour: “Kennedy's movement,” over pictures of the riots. Every sword, it turns out, has two edges."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10944,
  "fields": {
   "answer": 3523,
   "candidate": 78,
   "answer_feedback": "Vanocur doesn't buy it, and neither do the editorial pages: “The Kennedy Dynasty Rides Again.” But in Boston and in South Boston, in the Irish bars of Philadelphia and Chicago, the old pictures come back on the walls."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10946,
  "fields": {
   "answer": 3525,
   "candidate": 78,
   "answer_feedback": "Ed gives a quiet, sensible answer about clean water and the federal budget. The press room starts to fall asleep. The pollsters, who have been waiting for this, call New England safe."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10950,
  "fields": {
   "answer": 3561,
   "candidate": 78,
   "answer_feedback": "Half the room hears a masterstroke, the other half a betrayal. The Wall Street connections show up in Goldwater's ads by Friday. But <span class=\"gg-tip\">Javits<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Jacob_Javits_portrait.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Jacob Javits</b>Liberal Republican senator from New York and the President's most polite enemy. He votes for civil rights, against the White House, and still swears he's a Republican.</span></span> calls Nelson's office to say he's proud of him, and the suburbs of the Northeast start to listen."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10959,
  "fields": {
   "answer": 3526,
   "candidate": 78,
   "answer_feedback": "Sam gives a long, rambling answer about Los Angeles that's mostly about Sam. The reporters exchange looks. But California has forty electoral votes, and Sam has spent ten years learning exactly where they are."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10964,
  "fields": {
   "answer": 900211,
   "candidate": 78,
   "answer_feedback": "Fred gives a speech about the little guy that could have come from William Jennings Bryan, and the farm-state reporters start writing. Oklahoma and Kansas take a second look. The Eastern columnists call him an unknown. By November, Fred says, they'll know him."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10970,
  "fields": {
   "answer": 3527,
   "candidate": 78,
   "answer_feedback": "Texas and Florida start to warm up. Russell is very good at this. Coretta King resigns from the campaign by telegram, and the next morning, John Lewis tells the Times that Martin would have been ashamed of me. I read it twice."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10974,
  "fields": {
   "answer": 3528,
   "candidate": 78,
   "answer_feedback": "The plan works, for a while: Goldwater's people panic and split their Southern budget, and <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> climbs four points. Then a reporter in Montgomery starts asking where the money for Wallace's billboards came from. Every day I'm not on the front page is a good day."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10976,
  "fields": {
   "answer": 3529,
   "candidate": 78,
   "answer_feedback": "On the Edmund Pettus Bridge, John and I walk arm in arm, and nobody stops us this time. The South is gone; Larry O'Brien tells me so in a three-word memo. But in Harlem and on the South Side of Chicago, they're painting my face on walls."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10985,
  "fields": {
   "answer": 3530,
   "candidate": 78,
   "answer_feedback": "Georgia is gone. Alabama is gone. Not one person in my campaign pretends otherwise. But up North, the editorials hail the bravest civil rights stand since Lincoln, and for the first time, I lead in New York by double digits."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10989,
  "fields": {
   "answer": 3531,
   "candidate": 78,
   "answer_feedback": "Florida and Texas stay in play. The governors are pleased; I've promised them nothing they can't stall. John Lewis says it's a commission to study whether Black people should vote. He's not wrong, and I know it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10994,
  "fields": {
   "answer": 3532,
   "candidate": 78,
   "answer_feedback": "It lasts two weeks. Then a protection squad in Mississippi gets into a firefight with the Klan, and Goldwater goes on television to say I'm raising a private army. The Attorney General opens an investigation. I'm the investigation."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10996,
  "fields": {
   "answer": 3578,
   "candidate": 78,
   "answer_feedback": "Romney takes the meeting and turns me down flat: “I won't betray my party for Kennedy's ambition.” He's thinking about 1972. On his way out, I'm told, he warned Nelson that this is political suicide."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 10999,
  "fields": {
   "answer": 3579,
   "candidate": 78,
   "answer_feedback": "<span class=\"gg-tip\">Javits<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Jacob_Javits_portrait.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Jacob Javits</b>Liberal Republican senator from New York and the President's most polite enemy. He votes for civil rights, against the White House, and still swears he's a Republican.</span></span> endorses me on the steps of City Hall: “Principles over party, always.” The Northeast moderates follow him, and suddenly Goldwater is the extremist and I'm the candidate of respectable people. Nelson looks very pleased with himself."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11001,
  "fields": {
   "answer": 3580,
   "candidate": 78,
   "answer_feedback": "John is plotting his own future and knows a Democratic endorsement would end it. He offers me “policy alignment” and a handshake, and the papers notice exactly how warm it is. Not very."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11004,
  "fields": {
   "answer": 3581,
   "candidate": 78,
   "answer_feedback": "Sometimes doing nothing is the wise move. Nelson is disappointed. The Republicans who might have endorsed me are relieved, and the <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> who might have resented it don't notice."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11005,
  "fields": {
   "answer": 3533,
   "candidate": 78,
   "answer_feedback": "The UAW says it's the best thing a candidate has said since Roosevelt. In Flint and Youngstown, men who haven't worked in a year come to my rallies in their old work clothes. Goldwater's people do the arithmetic on television and ask where the money comes from."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11011,
  "fields": {
   "answer": 3534,
   "candidate": 78,
   "answer_feedback": "The suburbs of Florida and the boardrooms in Manhattan stay calm. I quote Jack's rising-tide line, and it works. Walinsky mutters that it's <span class=\"gg-tip\">Eisenhower<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Dwight D. Eisenhower</b>The general who won the war, then spent eight years trying very hard not to start another one. From his farm in Gettysburg, he watches the party he kept in the middle sprint to the right.</span></span>'s economics with a Kennedy accent."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11014,
  "fields": {
   "answer": 3535,
   "candidate": 78,
   "answer_feedback": "The left falls in love. The Chamber of Commerce runs ads of factories packing up for Canada, and the editorial pages call it socialism in a Brooks Brothers suit. In the Rust Belt, men who've lost their jobs listen very carefully."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11016,
  "fields": {
   "answer": 3536,
   "candidate": 78,
   "answer_feedback": "Walinsky resigns. The UAW denounces fascism with a smile. But in the steel towns where the unions are losing members every month, a few people start to wonder whether Bobby Kennedy is a different kind of Democrat."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11023,
  "fields": {
   "answer": 900212,
   "candidate": 78,
   "answer_feedback": "The photographs go around the world: a child in the Delta who hasn't eaten in two days, a miner's widow in Hazard. People in the suburbs of Ohio are crying in front of their televisions. Goldwater dismisses it as a publicity stunt. Five days is a long time not to campaign where the voters are."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11031,
  "fields": {
   "answer": 900213,
   "candidate": 78,
   "answer_feedback": "I spend a day in the hollows with the miners, and a night in a cabin in Harlan County. The United Mine Workers endorse me the next morning. It's a small trip, and it's a good one."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11036,
  "fields": {
   "answer": 900214,
   "candidate": 78,
   "answer_feedback": "Larry O'Brien is relieved. Peter Edelman takes the map down without a word. It's the right political decision, and everybody on the plane knows that's not the same as the right one."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11040,
  "fields": {
   "answer": 3585,
   "candidate": 78,
   "answer_feedback": "The man nods. The mill managers in the back nod too. A moderate answer, and nobody leaves the room angry, which in Cleveland counts as a victory."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11042,
  "fields": {
   "answer": 3586,
   "candidate": 78,
   "answer_feedback": "The businessmen applaud. The man from the mill doesn't. That night, the student volunteers at my headquarters in Cleveland ask whether they've been working for the wrong Kennedy."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11044,
  "fields": {
   "answer": 3587,
   "candidate": 78,
   "answer_feedback": "The young people in the room cheer, and the clip runs on the evening news across the country. Goldwater's people call me a tree hugger by Thursday. The man from the mill shakes my hand on the way out."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11047,
  "fields": {
   "answer": 3537,
   "candidate": 78,
   "answer_feedback": "Detroit's East Side has never seen anything like it. Neither has the rest of the country. By Friday, Goldwater has an ad with Newton's rifle and my face, and the suburbs of Philadelphia are calling my campaign office to ask if I've lost my mind."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11049,
  "fields": {
   "answer": 3538,
   "candidate": 78,
   "answer_feedback": "The moderates approve, and the police unions send a polite note. In Oakland and Watts, the response is cold. I sounded like a politician, and they've had four years of those."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11051,
  "fields": {
   "answer": 3539,
   "candidate": 78,
   "answer_feedback": "It steals their fire, and they know it. We don't say “<span class=\"gg-tip\">Panther<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Black_Panther_demonstration.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Black Panther Party</b>Founded in Oakland in 1966 with law books, shotguns and a ten-point program. Free breakfast for children in the morning, patrols of the police at night. Hoover calls them the greatest threat to the nation.</span></span>” anywhere near it; we call it Martin's Legacy, and add the rural poor of Appalachia to the bill. The Panthers cry co-optation. Their mothers call my office to say thank you."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11053,
  "fields": {
   "answer": 3544,
   "candidate": 78,
   "answer_feedback": "<span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> leaks the Monroe tapes by the weekend. The Catholic papers turn cold, and the Monroe story leads every newscast for a week. But the country has just watched a candidate stand up to J. Edgar Hoover, and a lot of people have been waiting forty years for that."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11055,
  "fields": {
   "answer": 3545,
   "candidate": 78,
   "answer_feedback": "<span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> agrees. Of course he agrees. He also keeps a copy of everything, including the tape of this phone call. I've just made a deal with the one man in Washington who never forgets one."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11057,
  "fields": {
   "answer": 3546,
   "candidate": 78,
   "answer_feedback": "<span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> blinks. He'll leave me alone, for now. But I've just told the most dangerous man in Washington that I'm exactly like him, and somewhere in the J. Edgar Hoover Building, a new file has my name on it."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11058,
  "fields": {
   "answer": 3582,
   "candidate": 78,
   "answer_feedback": "The moderates hear national defense, and the kids hear an end to the draft. Both of them are right, more or less. A good night."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11061,
  "fields": {
   "answer": 3583,
   "candidate": 78,
   "answer_feedback": "The moderates and the veterans' halls cool on me. But in the towns that have buried the most boys, families start holding up signs at my rallies: “Bobby will bring my boy home alive.” No other candidate in America gets signs like that."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11064,
  "fields": {
   "answer": 3584,
   "candidate": 78,
   "answer_feedback": "Walinsky stares at me. The kids in the audience boo, and a woman in the second row asks whether her son, who dropped out to support his family, is going to <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> for the boy who stayed in school. I don't have an answer."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11066,
  "fields": {
   "answer": 3547,
   "candidate": 78,
   "answer_feedback": "The peace movement is ecstatic, and so are the students. In Bonn, Chancellor Kiesinger feels abandoned and says so. Goldwater says unilateral disarmament, a phrase that does not poll well in Ohio."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11069,
  "fields": {
   "answer": 3548,
   "candidate": 78,
   "answer_feedback": "The way Jack did it in '63: peace through strength. The moderates love it. The peace movement calls it timid, and Goldwater, for once, has trouble finding anything to say."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11072,
  "fields": {
   "answer": 3549,
   "candidate": 78,
   "answer_feedback": "Jack never touched this one, and neither will I. The issue goes quiet in my speeches. The feminists in New York are furious, and the bishops are relieved."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11073,
  "fields": {
   "answer": 3550,
   "candidate": 78,
   "answer_feedback": "Goldwater's people call me a baby killer by morning, and the Catholic vote in Pennsylvania and Ohio starts to slip. But the women who come to my rallies now bring their daughters. And nobody in this race has ever said it out loud before."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11077,
  "fields": {
   "answer": 3551,
   "candidate": 78,
   "answer_feedback": "The Court is ready, my lawyers say; Douglas and Brennan see privacy as the next Brown. I don't have to put a bill on the floor, and I don't have to say the word abortion in Boston. Ethel doesn't bring it up at dinner."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11080,
  "fields": {
   "answer": 3575,
   "candidate": 78,
   "answer_feedback": "The anti-war crowd likes it. Moscow vetoes it within a week, as everyone expected. Goldwater mocks “UN fairy tales” and compares me to <span class=\"gg-tip\">Johnson<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/37_Lyndon_Johnson_3x4.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Lyndon B. Johnson</b>Master of the Senate, accidental President, and the first man to lose to Barry Goldwater. Back on the ranch, he tells anyone within earshot that the Great Society would have worked.</span></span> in the Dominican Republic."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11082,
  "fields": {
   "answer": 3576,
   "candidate": 78,
   "answer_feedback": "It sounds like Jack in Berlin, and the papers say so. NATO is split down the middle, and the State Department warns that the <span class=\"gg-tip\">Soviets<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Soviet_Union.svg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Soviet Union</b>Two hundred million people, a few thousand warheads, and a Politburo convinced that the American President is exactly as trigger-happy as the Daisy ad promised.</span></span> might start arming radicals here at home. Goldwater warns of “reckless brinkmanship.” Rich, coming from him."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11084,
  "fields": {
   "answer": 3577,
   "candidate": 78,
   "answer_feedback": "The human rights groups love it. The sanctions leak, as sanctions do. And the conservatives start calling the refugee flights “Marxist airlifts,” with pictures of Cuba in 1961."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11086,
  "fields": {
   "answer": 3552,
   "candidate": 78,
   "answer_feedback": "Three hundred thousand people chant my name on the Mall. That night, a woman in Ohio writes a letter that the Dayton Daily News prints on the front page: “My son died in <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>. Bobby Kennedy just spat on his grave for a few hippies.”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11089,
  "fields": {
   "answer": 3553,
   "candidate": 78,
   "answer_feedback": "Goldwater owns the war, and I talk about inflation. The suburbs are relieved. The kids aren't: the rally goes ahead without me, and somebody puts a sign on the stage that says “WHERE'S BOBBY?”"
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11091,
  "fields": {
   "answer": 3558,
   "candidate": 78,
   "answer_feedback": "The suburbs nod. Then they remember that the man who invented law and order is still on the ballot. Why vote for the copy when you can have the original? My Black volunteers in Chicago go home and don't come back."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11094,
  "fields": {
   "answer": 3559,
   "candidate": 78,
   "answer_feedback": "Black men are eleven percent of the country and thirty percent of the prisons, and I say so at every stop. The crowds in Harlem and Watts are enormous. The suburbs of Philadelphia and Chicago check the locks on their doors."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11097,
  "fields": {
   "answer": 3560,
   "candidate": 78,
   "answer_feedback": "The suburbs hear tough. The activists hear justice. Jack's New Frontier, reborn on the street corners of America, and for once everybody thinks they got what they wanted."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11099,
  "fields": {
   "answer": 900215,
   "candidate": 78,
   "answer_feedback": "The speech is the most personal of my life, and I don't use notes. In the cities, people stand up and cheer. In rural Texas, Montana and Pennsylvania deer country, the gun shops put my picture on the wall, upside down."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11109,
  "fields": {
   "answer": 900216,
   "candidate": 78,
   "answer_feedback": "It's a law most Americans already think exists. The NRA grumbles but doesn't declare war, and the police chiefs endorse it. A good, quiet day for the campaign."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11114,
  "fields": {
   "answer": 900217,
   "candidate": 78,
   "answer_feedback": "My sisters don't speak to me at dinner. The rural <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> in the West are relieved. The reporters write that Bobby Kennedy, of all people, flinched."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11119,
  "fields": {
   "answer": 3540,
   "candidate": 78,
   "answer_feedback": "He finally agrees, and he walks right into it. His line, “Bobby's too soft to lead,” lands like a slap in every living room with a woman in it. I close with Jack's grace under pressure, and my voice breaks on the last word. Ethel says she's never been prouder."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11122,
  "fields": {
   "answer": 3541,
   "candidate": 78,
   "answer_feedback": "He agrees, and he takes me apart. Thirty years of saying exactly what he thinks, and I stumble on the first question about the budget. In the car afterward, nobody says anything. Maybe it wasn't such a good idea."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11124,
  "fields": {
   "answer": 3542,
   "candidate": 78,
   "answer_feedback": "Ninety minutes of two men repeating their stump speeches at each other. The moderators look bored. So does the country. Boring, my pollster reminds me, is safe."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11125,
  "fields": {
   "answer": 3543,
   "candidate": 78,
   "answer_feedback": "The papers say I'm afraid of him. Maybe they're right. My people spin it as standing with the people the President abandoned, and some of the press buys it. A coin toss, and I'm not sure which side it landed on."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11127,
  "fields": {
   "answer": 3554,
   "candidate": 78,
   "answer_feedback": "Larry O'Brien begs me not to go; they'll photograph me shaking hands with the man who's calling me an accessory. I go anyway. Peggy Goldwater meets me in the hospital hallway and takes both my hands. Neither of us says anything for a while."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11129,
  "fields": {
   "answer": 3555,
   "candidate": 78,
   "answer_feedback": "Philadelphia, Newark, Boston, New Haven. The crowds are enormous, and the students are sleeping in the campaign offices. Larry O'Brien looks at the Midwest map, and doesn't say anything."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11133,
  "fields": {
   "answer": 3556,
   "candidate": 78,
   "answer_feedback": "Gary at the factory gates at six in the morning, Detroit's East Side by noon, Milwaukee by dinner. The steelworkers aren't cheering. They're listening, and after four years of Goldwater, that's a start."
  }
 },
 {
  "model": "campaign_trail.answer_feedback",
  "pk": 11139,
  "fields": {
   "answer": 3557,
   "candidate": 78,
   "answer_feedback": "East Los Angeles, San Antonio, the Rio Grande Valley. Cesar walks beside me in every town, and the crowds shout my name in Spanish. Goldwater's people didn't even know these voters existed until this weekend."
  }
 }
];

e.answer_score_global_json = [
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10458,
  "fields": {
   "answer": 3493,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10469,
  "fields": {
   "answer": 3493,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10470,
  "fields": {
   "answer": 3493,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": -0.7
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10472,
  "fields": {
   "answer": 3494,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10473,
  "fields": {
   "answer": 3494,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10475,
  "fields": {
   "answer": 3503,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10477,
  "fields": {
   "answer": 3405,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.055
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10478,
  "fields": {
   "answer": 3405,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10479,
  "fields": {
   "answer": 3405,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": -0.85
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10481,
  "fields": {
   "answer": 3406,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10483,
  "fields": {
   "answer": 3407,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10484,
  "fields": {
   "answer": 3407,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.00525
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10486,
  "fields": {
   "answer": 3393,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.08
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10498,
  "fields": {
   "answer": 3393,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10499,
  "fields": {
   "answer": 3393,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": -10
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10501,
  "fields": {
   "answer": 3394,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10502,
  "fields": {
   "answer": 3394,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10509,
  "fields": {
   "answer": 3395,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10510,
  "fields": {
   "answer": 3395,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": -0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10512,
  "fields": {
   "answer": 3396,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10513,
  "fields": {
   "answer": 3396,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10515,
  "fields": {
   "answer": 900111,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.012
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10521,
  "fields": {
   "answer": 900112,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10525,
  "fields": {
   "answer": 900113,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10532,
  "fields": {
   "answer": 3310,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10534,
  "fields": {
   "answer": 3311,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10536,
  "fields": {
   "answer": 3312,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10539,
  "fields": {
   "answer": 900114,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10544,
  "fields": {
   "answer": 900115,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10552,
  "fields": {
   "answer": 900117,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10562,
  "fields": {
   "answer": 900119,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10567,
  "fields": {
   "answer": 900120,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10575,
  "fields": {
   "answer": 900121,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10585,
  "fields": {
   "answer": 3330,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10590,
  "fields": {
   "answer": 3331,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0075
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10591,
  "fields": {
   "answer": 3331,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.00055
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10593,
  "fields": {
   "answer": 3332,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10594,
  "fields": {
   "answer": 3332,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10596,
  "fields": {
   "answer": 3333,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0255
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10597,
  "fields": {
   "answer": 3333,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.00125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10602,
  "fields": {
   "answer": 3334,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10604,
  "fields": {
   "answer": 3335,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10606,
  "fields": {
   "answer": 3336,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0625
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10610,
  "fields": {
   "answer": 3336,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10612,
  "fields": {
   "answer": 3318,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10613,
  "fields": {
   "answer": 3318,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.115
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10614,
  "fields": {
   "answer": 3318,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10616,
  "fields": {
   "answer": 3319,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10617,
  "fields": {
   "answer": 3319,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": 0.5
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10619,
  "fields": {
   "answer": 3320,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0045
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10620,
  "fields": {
   "answer": 3320,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": 0.19
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10625,
  "fields": {
   "answer": 3321,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10626,
  "fields": {
   "answer": 3321,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0075
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10627,
  "fields": {
   "answer": 3321,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": -1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10629,
  "fields": {
   "answer": 900123,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10637,
  "fields": {
   "answer": 900124,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10640,
  "fields": {
   "answer": 900125,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10649,
  "fields": {
   "answer": 3322,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10650,
  "fields": {
   "answer": 3322,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10652,
  "fields": {
   "answer": 3323,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10653,
  "fields": {
   "answer": 3323,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10655,
  "fields": {
   "answer": 3324,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10656,
  "fields": {
   "answer": 3324,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10660,
  "fields": {
   "answer": 3325,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10662,
  "fields": {
   "answer": 900126,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10669,
  "fields": {
   "answer": 900127,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10673,
  "fields": {
   "answer": 900128,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10680,
  "fields": {
   "answer": 3326,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10686,
  "fields": {
   "answer": 3327,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10688,
  "fields": {
   "answer": 3328,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10699,
  "fields": {
   "answer": 3329,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.00125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10700,
  "fields": {
   "answer": 3329,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -8e-05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10702,
  "fields": {
   "answer": 3571,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10703,
  "fields": {
   "answer": 3571,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10705,
  "fields": {
   "answer": 3572,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10706,
  "fields": {
   "answer": 3572,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10709,
  "fields": {
   "answer": 900129,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10717,
  "fields": {
   "answer": 900130,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.012
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10723,
  "fields": {
   "answer": 900131,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10729,
  "fields": {
   "answer": 3341,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10730,
  "fields": {
   "answer": 3341,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10734,
  "fields": {
   "answer": 3342,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": 2
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10736,
  "fields": {
   "answer": 3343,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0075
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10738,
  "fields": {
   "answer": 3504,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0085
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10739,
  "fields": {
   "answer": 3504,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10741,
  "fields": {
   "answer": 3314,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0145
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10742,
  "fields": {
   "answer": 3314,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": -0.2
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10744,
  "fields": {
   "answer": 3315,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10746,
  "fields": {
   "answer": 3316,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.08
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10749,
  "fields": {
   "answer": 3317,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10750,
  "fields": {
   "answer": 3317,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -2e-05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10754,
  "fields": {
   "answer": 3317,
   "candidate": 77,
   "affected_candidate": 83,
   "global_multiplier": 0.59
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10763,
  "fields": {
   "answer": 3337,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10764,
  "fields": {
   "answer": 3337,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10766,
  "fields": {
   "answer": 3338,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10767,
  "fields": {
   "answer": 3338,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10769,
  "fields": {
   "answer": 3339,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.021
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10771,
  "fields": {
   "answer": 3340,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10773,
  "fields": {
   "answer": 3381,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0013
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10774,
  "fields": {
   "answer": 3381,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0013
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10777,
  "fields": {
   "answer": 3382,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10788,
  "fields": {
   "answer": 3383,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10789,
  "fields": {
   "answer": 3383,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10791,
  "fields": {
   "answer": 3562,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10793,
  "fields": {
   "answer": 3563,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10795,
  "fields": {
   "answer": 3564,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10797,
  "fields": {
   "answer": 3565,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10799,
  "fields": {
   "answer": 3347,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10800,
  "fields": {
   "answer": 3347,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10804,
  "fields": {
   "answer": 3348,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10805,
  "fields": {
   "answer": 3348,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10810,
  "fields": {
   "answer": 3349,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0075
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10812,
  "fields": {
   "answer": 3350,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10837,
  "fields": {
   "answer": 3350,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10839,
  "fields": {
   "answer": 3480,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10841,
  "fields": {
   "answer": 3425,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.00555
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10842,
  "fields": {
   "answer": 3425,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10844,
  "fields": {
   "answer": 3426,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10845,
  "fields": {
   "answer": 3426,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10847,
  "fields": {
   "answer": 3567,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10849,
  "fields": {
   "answer": 3568,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10851,
  "fields": {
   "answer": 3569,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10853,
  "fields": {
   "answer": 3570,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10854,
  "fields": {
   "answer": 3570,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10856,
  "fields": {
   "answer": 3374,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10858,
  "fields": {
   "answer": 3375,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0035
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10859,
  "fields": {
   "answer": 3375,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10861,
  "fields": {
   "answer": 3376,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10863,
  "fields": {
   "answer": 3377,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10864,
  "fields": {
   "answer": 3377,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10867,
  "fields": {
   "answer": 3420,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.17
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10869,
  "fields": {
   "answer": 3355,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.09
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10870,
  "fields": {
   "answer": 3355,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10873,
  "fields": {
   "answer": 3357,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10874,
  "fields": {
   "answer": 3357,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10876,
  "fields": {
   "answer": 3358,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10877,
  "fields": {
   "answer": 3358,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10879,
  "fields": {
   "answer": 3474,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.0015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10880,
  "fields": {
   "answer": 3474,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": -0.00015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10882,
  "fields": {
   "answer": 3475,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.00025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10884,
  "fields": {
   "answer": 3476,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": -0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10885,
  "fields": {
   "answer": 3476,
   "candidate": 77,
   "affected_candidate": 78,
   "global_multiplier": 0.0075
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10887,
  "fields": {
   "answer": 3477,
   "candidate": 77,
   "affected_candidate": 77,
   "global_multiplier": 0.018
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10899,
  "fields": {
   "answer": 3506,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10901,
  "fields": {
   "answer": 3507,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10906,
  "fields": {
   "answer": 3509,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10908,
  "fields": {
   "answer": 3510,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10911,
  "fields": {
   "answer": 3511,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.0007
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10912,
  "fields": {
   "answer": 3511,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10914,
  "fields": {
   "answer": 3512,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.00125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10916,
  "fields": {
   "answer": 3513,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.0225
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10917,
  "fields": {
   "answer": 3513,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10925,
  "fields": {
   "answer": 3514,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.085
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10927,
  "fields": {
   "answer": 3515,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10928,
  "fields": {
   "answer": 3515,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10930,
  "fields": {
   "answer": 3516,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10931,
  "fields": {
   "answer": 3516,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.011
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10933,
  "fields": {
   "answer": 3517,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10934,
  "fields": {
   "answer": 3517,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10936,
  "fields": {
   "answer": 3518,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10937,
  "fields": {
   "answer": 3518,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10939,
  "fields": {
   "answer": 3519,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10941,
  "fields": {
   "answer": 3520,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10943,
  "fields": {
   "answer": 3521,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10945,
  "fields": {
   "answer": 3523,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10951,
  "fields": {
   "answer": 3561,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10965,
  "fields": {
   "answer": 900211,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10971,
  "fields": {
   "answer": 3527,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.0012
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10975,
  "fields": {
   "answer": 3528,
   "candidate": 78,
   "affected_candidate": 83,
   "global_multiplier": 2
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10977,
  "fields": {
   "answer": 3529,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10986,
  "fields": {
   "answer": 3530,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10990,
  "fields": {
   "answer": 3531,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.00125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10991,
  "fields": {
   "answer": 3531,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10995,
  "fields": {
   "answer": 3532,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.25
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10997,
  "fields": {
   "answer": 3578,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 10998,
  "fields": {
   "answer": 3578,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11000,
  "fields": {
   "answer": 3579,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11002,
  "fields": {
   "answer": 3580,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11003,
  "fields": {
   "answer": 3580,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11006,
  "fields": {
   "answer": 3533,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.00225
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11012,
  "fields": {
   "answer": 3534,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11015,
  "fields": {
   "answer": 3535,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.15
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11017,
  "fields": {
   "answer": 3536,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11024,
  "fields": {
   "answer": 900212,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11032,
  "fields": {
   "answer": 900213,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11041,
  "fields": {
   "answer": 3585,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11043,
  "fields": {
   "answer": 3586,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11045,
  "fields": {
   "answer": 3587,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.0015
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11046,
  "fields": {
   "answer": 3587,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11048,
  "fields": {
   "answer": 3537,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11050,
  "fields": {
   "answer": 3538,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11052,
  "fields": {
   "answer": 3539,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11054,
  "fields": {
   "answer": 3544,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.35
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11056,
  "fields": {
   "answer": 3545,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11059,
  "fields": {
   "answer": 3582,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11060,
  "fields": {
   "answer": 3582,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11062,
  "fields": {
   "answer": 3583,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11063,
  "fields": {
   "answer": 3583,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.006
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11065,
  "fields": {
   "answer": 3584,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11067,
  "fields": {
   "answer": 3547,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.00125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11068,
  "fields": {
   "answer": 3547,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11070,
  "fields": {
   "answer": 3548,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11071,
  "fields": {
   "answer": 3548,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11074,
  "fields": {
   "answer": 3550,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11075,
  "fields": {
   "answer": 3550,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11076,
  "fields": {
   "answer": 3550,
   "candidate": 78,
   "affected_candidate": 83,
   "global_multiplier": 0.09
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11078,
  "fields": {
   "answer": 3551,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11079,
  "fields": {
   "answer": 3551,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.001
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11081,
  "fields": {
   "answer": 3575,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11083,
  "fields": {
   "answer": 3576,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11085,
  "fields": {
   "answer": 3577,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.003
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11087,
  "fields": {
   "answer": 3552,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.00125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11088,
  "fields": {
   "answer": 3552,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.0005
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11090,
  "fields": {
   "answer": 3553,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.00125
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11092,
  "fields": {
   "answer": 3558,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11093,
  "fields": {
   "answer": 3558,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11095,
  "fields": {
   "answer": 3559,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11096,
  "fields": {
   "answer": 3559,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11098,
  "fields": {
   "answer": 3560,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11100,
  "fields": {
   "answer": 900215,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11110,
  "fields": {
   "answer": 900216,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11115,
  "fields": {
   "answer": 900217,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.002
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11120,
  "fields": {
   "answer": 3540,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": -0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11121,
  "fields": {
   "answer": 3540,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11123,
  "fields": {
   "answer": 3541,
   "candidate": 78,
   "affected_candidate": 77,
   "global_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11126,
  "fields": {
   "answer": 3543,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_global",
  "pk": 11128,
  "fields": {
   "answer": 3554,
   "candidate": 78,
   "affected_candidate": 78,
   "global_multiplier": -0.1
  }
 }
];

e.answer_score_issue_json = [];

e.answer_score_state_json = [
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10456,
  "fields": {
   "answer": 3493,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.045
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10457,
  "fields": {
   "answer": 3493,
   "state": 202,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10459,
  "fields": {
   "answer": 3493,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10460,
  "fields": {
   "answer": 3493,
   "state": 184,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10461,
  "fields": {
   "answer": 3493,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10462,
  "fields": {
   "answer": 3493,
   "state": 198,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10463,
  "fields": {
   "answer": 3493,
   "state": 190,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10464,
  "fields": {
   "answer": 3493,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10465,
  "fields": {
   "answer": 3493,
   "state": 213,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10466,
  "fields": {
   "answer": 3493,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10467,
  "fields": {
   "answer": 3493,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10468,
  "fields": {
   "answer": 3493,
   "state": 226,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10487,
  "fields": {
   "answer": 3393,
   "state": 184,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10488,
  "fields": {
   "answer": 3393,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10489,
  "fields": {
   "answer": 3393,
   "state": 190,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10490,
  "fields": {
   "answer": 3393,
   "state": 198,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10491,
  "fields": {
   "answer": 3393,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10492,
  "fields": {
   "answer": 3393,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.6
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10493,
  "fields": {
   "answer": 3393,
   "state": 213,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.6
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10494,
  "fields": {
   "answer": 3393,
   "state": 226,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10495,
  "fields": {
   "answer": 3393,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10496,
  "fields": {
   "answer": 3393,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.39
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10497,
  "fields": {
   "answer": 3393,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.2
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10503,
  "fields": {
   "answer": 3394,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 0.08
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10504,
  "fields": {
   "answer": 3394,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10505,
  "fields": {
   "answer": 3394,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10506,
  "fields": {
   "answer": 3394,
   "state": 190,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10507,
  "fields": {
   "answer": 3394,
   "state": 198,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 0.1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10516,
  "fields": {
   "answer": 900111,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10517,
  "fields": {
   "answer": 900111,
   "state": 183,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10518,
  "fields": {
   "answer": 900111,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10519,
  "fields": {
   "answer": 900111,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10522,
  "fields": {
   "answer": 900112,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10523,
  "fields": {
   "answer": 900112,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10526,
  "fields": {
   "answer": 900113,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10527,
  "fields": {
   "answer": 900113,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10528,
  "fields": {
   "answer": 900113,
   "state": 183,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10529,
  "fields": {
   "answer": 900113,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10530,
  "fields": {
   "answer": 900113,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10540,
  "fields": {
   "answer": 900114,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10541,
  "fields": {
   "answer": 900114,
   "state": 210,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10542,
  "fields": {
   "answer": 900114,
   "state": 183,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10545,
  "fields": {
   "answer": 900115,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10546,
  "fields": {
   "answer": 900115,
   "state": 210,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10547,
  "fields": {
   "answer": 900115,
   "state": 187,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10548,
  "fields": {
   "answer": 900115,
   "state": 216,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10550,
  "fields": {
   "answer": 900116,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10553,
  "fields": {
   "answer": 900117,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.08
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10554,
  "fields": {
   "answer": 900117,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10555,
  "fields": {
   "answer": 900117,
   "state": 197,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10556,
  "fields": {
   "answer": 900117,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10557,
  "fields": {
   "answer": 900117,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10559,
  "fields": {
   "answer": 900118,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10560,
  "fields": {
   "answer": 900118,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10563,
  "fields": {
   "answer": 900119,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10564,
  "fields": {
   "answer": 900119,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10565,
  "fields": {
   "answer": 900119,
   "state": 197,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10568,
  "fields": {
   "answer": 900120,
   "state": 195,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.05
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10569,
  "fields": {
   "answer": 900120,
   "state": 196,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10570,
  "fields": {
   "answer": 900120,
   "state": 207,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10571,
  "fields": {
   "answer": 900120,
   "state": 214,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10572,
  "fields": {
   "answer": 900120,
   "state": 221,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10573,
  "fields": {
   "answer": 900120,
   "state": 203,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10576,
  "fields": {
   "answer": 900121,
   "state": 195,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10577,
  "fields": {
   "answer": 900121,
   "state": 196,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10578,
  "fields": {
   "answer": 900121,
   "state": 207,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10579,
  "fields": {
   "answer": 900121,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10580,
  "fields": {
   "answer": 900121,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10582,
  "fields": {
   "answer": 900122,
   "state": 195,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10583,
  "fields": {
   "answer": 900122,
   "state": 207,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10586,
  "fields": {
   "answer": 3330,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10588,
  "fields": {
   "answer": 3331,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10589,
  "fields": {
   "answer": 3331,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10598,
  "fields": {
   "answer": 3333,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10599,
  "fields": {
   "answer": 3333,
   "state": 182,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10600,
  "fields": {
   "answer": 3333,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.0001
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10607,
  "fields": {
   "answer": 3336,
   "state": 225,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.79
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10608,
  "fields": {
   "answer": 3336,
   "state": 199,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10609,
  "fields": {
   "answer": 3336,
   "state": 209,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10622,
  "fields": {
   "answer": 3321,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.65
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10623,
  "fields": {
   "answer": 3321,
   "state": 202,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.65
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10624,
  "fields": {
   "answer": 3321,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.66
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10630,
  "fields": {
   "answer": 900123,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10631,
  "fields": {
   "answer": 900123,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10632,
  "fields": {
   "answer": 900123,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10633,
  "fields": {
   "answer": 900123,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10634,
  "fields": {
   "answer": 900123,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10635,
  "fields": {
   "answer": 900123,
   "state": 210,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10638,
  "fields": {
   "answer": 900124,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10641,
  "fields": {
   "answer": 900125,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10642,
  "fields": {
   "answer": 900125,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10643,
  "fields": {
   "answer": 900125,
   "state": 183,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10644,
  "fields": {
   "answer": 900125,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10645,
  "fields": {
   "answer": 900125,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10646,
  "fields": {
   "answer": 900125,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10647,
  "fields": {
   "answer": 900125,
   "state": 193,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10658,
  "fields": {
   "answer": 3325,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10659,
  "fields": {
   "answer": 3325,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1.5
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10663,
  "fields": {
   "answer": 900126,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10664,
  "fields": {
   "answer": 900126,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10665,
  "fields": {
   "answer": 900126,
   "state": 201,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10666,
  "fields": {
   "answer": 900126,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10667,
  "fields": {
   "answer": 900126,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10670,
  "fields": {
   "answer": 900127,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10671,
  "fields": {
   "answer": 900127,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10674,
  "fields": {
   "answer": 900128,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10675,
  "fields": {
   "answer": 900128,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10676,
  "fields": {
   "answer": 900128,
   "state": 193,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10677,
  "fields": {
   "answer": 900128,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10678,
  "fields": {
   "answer": 900128,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10681,
  "fields": {
   "answer": 3326,
   "state": 193,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10682,
  "fields": {
   "answer": 3326,
   "state": 202,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.035
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10683,
  "fields": {
   "answer": 3326,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10684,
  "fields": {
   "answer": 3326,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": -0.015
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10689,
  "fields": {
   "answer": 3328,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 26
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10690,
  "fields": {
   "answer": 3328,
   "state": 184,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 10
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10691,
  "fields": {
   "answer": 3328,
   "state": 190,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 10
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10692,
  "fields": {
   "answer": 3328,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 21.99
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10693,
  "fields": {
   "answer": 3328,
   "state": 198,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 10
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10694,
  "fields": {
   "answer": 3328,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 10
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10695,
  "fields": {
   "answer": 3328,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10696,
  "fields": {
   "answer": 3328,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 2.5
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10697,
  "fields": {
   "answer": 3328,
   "state": 213,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 10
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10710,
  "fields": {
   "answer": 900129,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10711,
  "fields": {
   "answer": 900129,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10712,
  "fields": {
   "answer": 900129,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10713,
  "fields": {
   "answer": 900129,
   "state": 201,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10714,
  "fields": {
   "answer": 900129,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10715,
  "fields": {
   "answer": 900129,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10718,
  "fields": {
   "answer": 900130,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10719,
  "fields": {
   "answer": 900130,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10720,
  "fields": {
   "answer": 900130,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10721,
  "fields": {
   "answer": 900130,
   "state": 210,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10724,
  "fields": {
   "answer": 900131,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.06
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10725,
  "fields": {
   "answer": 900131,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10726,
  "fields": {
   "answer": 900131,
   "state": 212,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10727,
  "fields": {
   "answer": 900131,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10732,
  "fields": {
   "answer": 3342,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.5
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10733,
  "fields": {
   "answer": 3342,
   "state": 193,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.4
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10748,
  "fields": {
   "answer": 3317,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10751,
  "fields": {
   "answer": 3317,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10752,
  "fields": {
   "answer": 3317,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10753,
  "fields": {
   "answer": 3317,
   "state": 184,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 4
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10755,
  "fields": {
   "answer": 3317,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10756,
  "fields": {
   "answer": 3317,
   "state": 190,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 4
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10757,
  "fields": {
   "answer": 3317,
   "state": 213,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10758,
  "fields": {
   "answer": 3317,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10759,
  "fields": {
   "answer": 3317,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10760,
  "fields": {
   "answer": 3317,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 1
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10761,
  "fields": {
   "answer": 3317,
   "state": 198,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10776,
  "fields": {
   "answer": 3382,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10778,
  "fields": {
   "answer": 3382,
   "state": 184,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10779,
  "fields": {
   "answer": 3382,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10780,
  "fields": {
   "answer": 3382,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10781,
  "fields": {
   "answer": 3382,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10782,
  "fields": {
   "answer": 3382,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 9.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10783,
  "fields": {
   "answer": 3382,
   "state": 213,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10784,
  "fields": {
   "answer": 3382,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 8
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10785,
  "fields": {
   "answer": 3382,
   "state": 198,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10786,
  "fields": {
   "answer": 3382,
   "state": 181,
   "candidate": 77,
   "affected_candidate": 83,
   "state_multiplier": 9
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10801,
  "fields": {
   "answer": 3347,
   "state": 193,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.062
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10802,
  "fields": {
   "answer": 3347,
   "state": 193,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.062
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10806,
  "fields": {
   "answer": 3348,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10807,
  "fields": {
   "answer": 3348,
   "state": 218,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.025
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10808,
  "fields": {
   "answer": 3348,
   "state": 197,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.09
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10813,
  "fields": {
   "answer": 3350,
   "state": 190,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10814,
  "fields": {
   "answer": 3350,
   "state": 192,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10815,
  "fields": {
   "answer": 3350,
   "state": 194,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10816,
  "fields": {
   "answer": 3350,
   "state": 196,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10817,
  "fields": {
   "answer": 3350,
   "state": 196,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10818,
  "fields": {
   "answer": 3350,
   "state": 197,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10819,
  "fields": {
   "answer": 3350,
   "state": 198,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10820,
  "fields": {
   "answer": 3350,
   "state": 204,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10821,
  "fields": {
   "answer": 3350,
   "state": 205,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10822,
  "fields": {
   "answer": 3350,
   "state": 206,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10823,
  "fields": {
   "answer": 3350,
   "state": 207,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10824,
  "fields": {
   "answer": 3350,
   "state": 207,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10825,
  "fields": {
   "answer": 3350,
   "state": 208,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10826,
  "fields": {
   "answer": 3350,
   "state": 211,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10827,
  "fields": {
   "answer": 3350,
   "state": 213,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10828,
  "fields": {
   "answer": 3350,
   "state": 214,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10829,
  "fields": {
   "answer": 3350,
   "state": 216,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10830,
  "fields": {
   "answer": 3350,
   "state": 220,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10831,
  "fields": {
   "answer": 3350,
   "state": 221,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10832,
  "fields": {
   "answer": 3350,
   "state": 222,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10833,
  "fields": {
   "answer": 3350,
   "state": 223,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10834,
  "fields": {
   "answer": 3350,
   "state": 224,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10835,
  "fields": {
   "answer": 3350,
   "state": 225,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10836,
  "fields": {
   "answer": 3350,
   "state": 226,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": -0.0333
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10865,
  "fields": {
   "answer": 3377,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.005
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10889,
  "fields": {
   "answer": 3363,
   "state": 193,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.0115
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10890,
  "fields": {
   "answer": 3363,
   "state": 194,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10891,
  "fields": {
   "answer": 3363,
   "state": 215,
   "candidate": 77,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10893,
  "fields": {
   "answer": 3364,
   "state": 185,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.016
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10895,
  "fields": {
   "answer": 3365,
   "state": 211,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10897,
  "fields": {
   "answer": 3505,
   "state": 189,
   "candidate": 77,
   "affected_candidate": 77,
   "state_multiplier": 0.032
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10903,
  "fields": {
   "answer": 3508,
   "state": 185,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.0015
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10904,
  "fields": {
   "answer": 3508,
   "state": 211,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.0025
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10909,
  "fields": {
   "answer": 3510,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 77,
   "state_multiplier": 0.0045
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10918,
  "fields": {
   "answer": 3513,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10919,
  "fields": {
   "answer": 3513,
   "state": 185,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.0125
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10920,
  "fields": {
   "answer": 3513,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10921,
  "fields": {
   "answer": 3513,
   "state": 217,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10922,
  "fields": {
   "answer": 3513,
   "state": 230,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10923,
  "fields": {
   "answer": 3513,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.007
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10947,
  "fields": {
   "answer": 3525,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10948,
  "fields": {
   "answer": 3525,
   "state": 199,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10949,
  "fields": {
   "answer": 3525,
   "state": 229,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10952,
  "fields": {
   "answer": 3561,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10953,
  "fields": {
   "answer": 3561,
   "state": 212,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10954,
  "fields": {
   "answer": 3561,
   "state": 209,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10955,
  "fields": {
   "answer": 3561,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10956,
  "fields": {
   "answer": 3561,
   "state": 230,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10957,
  "fields": {
   "answer": 3561,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10958,
  "fields": {
   "answer": 3561,
   "state": 205,
   "candidate": 78,
   "affected_candidate": 77,
   "state_multiplier": 0.004
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10960,
  "fields": {
   "answer": 3526,
   "state": 185,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10961,
  "fields": {
   "answer": 3526,
   "state": 227,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10962,
  "fields": {
   "answer": 3526,
   "state": 217,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10963,
  "fields": {
   "answer": 3526,
   "state": 208,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10966,
  "fields": {
   "answer": 900211,
   "state": 216,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10967,
  "fields": {
   "answer": 900211,
   "state": 196,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10968,
  "fields": {
   "answer": 900211,
   "state": 211,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10969,
  "fields": {
   "answer": 900211,
   "state": 183,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10972,
  "fields": {
   "answer": 3527,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10973,
  "fields": {
   "answer": 3527,
   "state": 189,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10978,
  "fields": {
   "answer": 3529,
   "state": 181,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10979,
  "fields": {
   "answer": 3529,
   "state": 184,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10980,
  "fields": {
   "answer": 3529,
   "state": 198,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10981,
  "fields": {
   "answer": 3529,
   "state": 204,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10982,
  "fields": {
   "answer": 3529,
   "state": 190,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10983,
  "fields": {
   "answer": 3529,
   "state": 220,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -3
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10984,
  "fields": {
   "answer": 3529,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10987,
  "fields": {
   "answer": 3530,
   "state": 185,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10988,
  "fields": {
   "answer": 3530,
   "state": 212,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10992,
  "fields": {
   "answer": 3531,
   "state": 189,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 10993,
  "fields": {
   "answer": 3531,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11007,
  "fields": {
   "answer": 3533,
   "state": 202,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11008,
  "fields": {
   "answer": 3533,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11009,
  "fields": {
   "answer": 3533,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11010,
  "fields": {
   "answer": 3533,
   "state": 230,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11013,
  "fields": {
   "answer": 3534,
   "state": 189,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11018,
  "fields": {
   "answer": 3536,
   "state": 202,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11019,
  "fields": {
   "answer": 3536,
   "state": 193,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11020,
  "fields": {
   "answer": 3536,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11021,
  "fields": {
   "answer": 3536,
   "state": 230,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11022,
  "fields": {
   "answer": 3536,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11025,
  "fields": {
   "answer": 900212,
   "state": 197,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11026,
  "fields": {
   "answer": 900212,
   "state": 229,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11027,
  "fields": {
   "answer": 900212,
   "state": 221,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11028,
  "fields": {
   "answer": 900212,
   "state": 204,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11029,
  "fields": {
   "answer": 900212,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11030,
  "fields": {
   "answer": 900212,
   "state": 193,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11033,
  "fields": {
   "answer": 900213,
   "state": 229,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.04
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11034,
  "fields": {
   "answer": 900213,
   "state": 197,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11035,
  "fields": {
   "answer": 900213,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11037,
  "fields": {
   "answer": 900214,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11038,
  "fields": {
   "answer": 900214,
   "state": 210,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11039,
  "fields": {
   "answer": 900214,
   "state": 229,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11101,
  "fields": {
   "answer": 900215,
   "state": 212,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11102,
  "fields": {
   "answer": 900215,
   "state": 210,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11103,
  "fields": {
   "answer": 900215,
   "state": 201,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11104,
  "fields": {
   "answer": 900215,
   "state": 185,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11105,
  "fields": {
   "answer": 900215,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11106,
  "fields": {
   "answer": 900215,
   "state": 206,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.03
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11107,
  "fields": {
   "answer": 900215,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11108,
  "fields": {
   "answer": 900215,
   "state": 229,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.02
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11111,
  "fields": {
   "answer": 900216,
   "state": 212,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11112,
  "fields": {
   "answer": 900216,
   "state": 193,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11113,
  "fields": {
   "answer": 900216,
   "state": 210,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11116,
  "fields": {
   "answer": 900217,
   "state": 206,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11117,
  "fields": {
   "answer": 900217,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11118,
  "fields": {
   "answer": 900217,
   "state": 212,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": -0.01
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11130,
  "fields": {
   "answer": 3555,
   "state": 210,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11131,
  "fields": {
   "answer": 3555,
   "state": 218,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11132,
  "fields": {
   "answer": 3555,
   "state": 199,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11134,
  "fields": {
   "answer": 3556,
   "state": 193,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11135,
  "fields": {
   "answer": 3556,
   "state": 194,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11136,
  "fields": {
   "answer": 3556,
   "state": 215,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11137,
  "fields": {
   "answer": 3556,
   "state": 230,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11138,
  "fields": {
   "answer": 3556,
   "state": 202,
   "candidate": 78,
   "affected_candidate": 78,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11140,
  "fields": {
   "answer": 3557,
   "state": 223,
   "candidate": 78,
   "affected_candidate": 77,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11141,
  "fields": {
   "answer": 3557,
   "state": 185,
   "candidate": 78,
   "affected_candidate": 77,
   "state_multiplier": 0.008
  }
 },
 {
  "model": "campaign_trail.answer_score_state",
  "pk": 11142,
  "fields": {
   "answer": 3557,
   "state": 211,
   "candidate": 78,
   "affected_candidate": 77,
   "state_multiplier": 0.008
  }
 }
];

// ---------------------------------------------------------------------
//  Questions des deux camps. "rm" = n'apparaît qu'avec ce colistier (-1 = toujours)
// ---------------------------------------------------------------------
const GG68_QUESTIONS = {
 "77": [
  {
   "pk": 395,
   "rm": -1,
   "description": "January 20, 1965. 11:58 AM.<br><br>The steps of the Capitol are white with frost, and half a million people are breathing smoke on the Mall below me. Twelve years I've served Arizona from this building. Now I'm about to run the whole damn thing.<br><br><span class=\"gg-tip\">Earl Warren<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Earl_Warren.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Earl Warren</b>Chief Justice, and by Eisenhower's own admission the biggest mistake Ike ever made. He desegregated the schools, read suspects their rights, and now has to swear in the man who wants his Court impeached.</span></span> is waiting with the Bible. Ike's Chief Justice, the man who wrote Brown v. Board, the man my people want impeached. He doesn't look happy to be here. Neither, I imagine, does Lyndon, sitting behind me in a coat that cost more than my first plane.<br><br>Peggy holds the Bible flat against the wind. Her hands don't shake. Mine might, a little.<br><br>Warren clears his throat. \"Repeat after me. I, Barry Morris Goldwater, do solemnly swear...\""
  },
  {
   "pk": 393,
   "rm": -1,
   "description": "(January 20, 1965)<br><br>The oath is done. Now comes the speech.<br><br>Down there, the South is drunk on victory. Up in Boston and Manhattan, they're checking under the bed for the man from the Daisy ad. Kitchel and Baroody fought over this draft until three in the morning, and I sent them both to bed without a winner.<br><br>Whatever I say in the next twenty minutes, they'll be quoting it at my funeral. What does America hear first?"
  },
  {
   "pk": 369,
   "rm": -1,
   "description": "(March 1965)<br><br>Pleiku. The Viet Cong hit our base in the middle of the night: eight dead, a hundred wounded, ten aircraft burning on the tarmac.<br><br><span class=\"gg-tip\">Westmoreland<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Gen_William_C_Westmoreland.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Gen. William Westmoreland</b>Commander of U.S. forces in Vietnam. Every month he asks for more troops, and every month he can see the light at the end of the tunnel.</span></span> is on the line from Saigon, and he isn't asking for sympathy. Without a surge, he says, <span class=\"gg-tip\">South Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_South_Vietnam.svg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Republic of Vietnam</b>Saigon changes generals more often than strategies, and lives on American dollars, American bombs and American boys.</span></span> falls in months. McNamara has three plans on my desk, color-coded, because McNamara can't help himself.<br><br>I flew B-52s for the Air Force Reserve. I know what a war looks like from 30,000 feet. The question is whether I want to know what it looks like from the ground."
  },
  {
   "pk": 366,
   "rm": -1,
   "description": "(June 1965)<br><br>The Civil Rights Act. I voted against it as a senator, and that vote is the reason half the South voted for me.<br><br>Now the bill is mine to deal with. The Southern governors want it torn out root and branch. Roy Wilkins says that if I touch it, the cities will burn. My own people in the Senate are split right down the middle, and <span class=\"gg-tip\">Dirksen<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Johnson-Dirksen.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Everett Dirksen</b>Senate Republican leader with a voice like warm syrup. He counts the votes, and he always knows exactly how many the President doesn't have.</span></span> keeps reminding me that he's the one who got it passed.<br><br>I said it was unconstitutional. I still believe it. Do I have the nerve, or the votes, to act like it?"
  },
  {
   "pk": 900101,
   "rm": -1,
   "description": "(July 1965)<br><br>The <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> in Congress just passed Medicare, the old-age health plan <span class=\"gg-tip\">Johnson<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/37_Lyndon_Johnson_3x4.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Lyndon B. Johnson</b>Master of the Senate, accidental President, and the first man to lose to Barry Goldwater. Back on the ranch, he tells anyone within earshot that the Great Society would have worked.</span></span> promised before I beat him. It's on my desk, with a veto-proof majority in the House and a three-vote margin in the Senate.<br><br>And behind it, the bigger question. In '64 I said Social Security should be voluntary, and Lyndon spent ten million dollars making sure every grandmother in Florida heard it. Now my economists want to know if I meant it.<br><br>I did. Do I still?"
  },
  {
   "pk": 343,
   "rm": -1,
   "description": "(August 1965)<br><br>They overrode my veto. Sixty-eight votes in the Senate. The Voting Rights Act is the law of the land, federal registrars and all, and I signed nothing.<br><br>Martin King is calling it a second Emancipation. George <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> is calling me a coward on every radio station between Mobile and Memphis. Ross Barnett says Mississippi won't comply, and the NAACP already has its lawyers in the car.<br><br>I swore to execute the laws. Nobody said I had to like them."
  },
  {
   "pk": 900102,
   "rm": -1,
   "description": "(October 1965)<br><br>New York City picks a mayor next month, and my party has managed to put two Republicans on the ballot.<br><br>John Lindsay, our official candidate: handsome, liberal, a <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span> man who voted for everything I voted against. And Bill Buckley, running on the Conservative Party line because, as he told the Times, somebody has to. Asked what he'd do if he won, Bill said, “Demand a recount.”<br><br>Both of them want my endorsement. One of them probably wins."
  },
  {
   "pk": 900103,
   "rm": -1,
   "description": "(February 1966)<br><br>The Tennessee Valley Authority. Thirty years ago, Roosevelt built dams on every river from Knoxville to Muscle Shoals and called it progress. I called it socialism in '64, and I said we should sell it.<br><br>The Tennessee papers never forgave me. Now Treasury says a private buyer would pay a billion dollars, and the power companies are lined up outside my door. In Chattanooga, they're already printing the bumper stickers."
  },
  {
   "pk": 900104,
   "rm": -1,
   "description": "(April 1966)<br><br>The farm bill. Since the New Deal, Washington has paid American farmers not to grow what they could grow, and to sell what they did grow at a price set in an office on Independence Avenue.<br><br>In my book, I wrote that every farm subsidy should go. Iowa read the book. So did Kansas, and Nebraska, and the Dakotas, the states that voted for me in '64 because they hated <span class=\"gg-tip\">Johnson<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/37_Lyndon_Johnson_3x4.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Lyndon B. Johnson</b>Master of the Senate, accidental President, and the first man to lose to Barry Goldwater. Back on the ranch, he tells anyone within earshot that the Great Society would have worked.</span></span> more than they feared me.<br><br>Agriculture Secretary wants a decision before planting season."
  },
  {
   "pk": 348,
   "rm": -1,
   "description": "(June 1966)<br><br><span class=\"gg-tip\">Miranda<span class=\"gg-tiptext\"><b class=\"gg-tipname\">Miranda v. Arizona</b>Ernesto Miranda confessed in a Phoenix police station without a lawyer, and the Supreme Court threw the confession out. \"You have the right to remain silent\": the President's home state gets the credit.</span></span> v. Arizona. A kidnapper from Phoenix, my own hometown, walks free because a cop forgot to read him a card. And now every cop in America has to.<br><br>The police chiefs are calling it handcuffs on the wrong wrists. The ACLU is calling it the best day since the Bill of Rights. The <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> in Congress have already decided I'm the villain, whatever I do.<br><br><span class=\"gg-tip\">Earl Warren<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Earl_Warren.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Earl Warren</b>Chief Justice, and by Eisenhower's own admission the biggest mistake Ike ever made. He desegregated the schools, read suspects their rights, and now has to swear in the man who wants his Court impeached.</span></span> is laughing at me. I can feel it from here."
  },
  {
   "pk": 349,
   "rm": -1,
   "description": "(September 1966)<br><br>I promised to get Washington off the backs of the people who actually build this country. Two years in, the Federal Register is still thicker than the Phoenix phone book.<br><br>Everyone wants to go first. The oilmen want their drilling permits. The economists want the airlines and the railroads set free. The radio men want the FCC off the airwaves. And Wall Street, Wall Street wants the Depression rules gone.<br><br>I've got the political capital for one fight this year. One."
  },
  {
   "pk": 345,
   "rm": -1,
   "description": "(November 1966)<br><br>Midterms. We picked up Senate seats and lost the House, again. Speaker McCormack held his majority, and the morning after, he called to promise me two years of nothing.<br><br>My base wants blood. The moderates want bridges. RFK is already in Indiana, shaking hands in front of shuttered factories, and the cameras follow him like he's the President.<br><br>Two years until I face the voters. How do I spend them?"
  },
  {
   "pk": 900105,
   "rm": -1,
   "description": "(December 1966)<br><br>The midterm postmortem is on my desk, and one name is all over it: the John Birch Society.<br><br>Their people ran in a dozen House races and lost all of them, loudly. Robert Welch, the founder, still says <span class=\"gg-tip\">Eisenhower<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Dwight D. Eisenhower</b>The general who won the war, then spent eight years trying very hard not to start another one. From his farm in Gettysburg, he watches the party he kept in the middle sprint to the right.</span></span> was a communist agent. Buckley has been writing for years that I need to throw them out of the movement before they drown it.<br><br>They also knock on more doors for me than anybody in America."
  },
  {
   "pk": 346,
   "rm": -1,
   "description": "(January 1967)<br><br>Apollo 1. A spark in a capsule full of pure oxygen, and in seventeen seconds Gus Grissom, Ed White and Roger Chaffee were gone. On the launch pad. During a test.<br><br>I called the widows myself. I'm not ashamed to say I had to stop twice.<br><br>Now the Senate wants hearings, the papers want heads, and Moscow Radio is telling the world that capitalism burns its own heroes alive. NASA's budget is on my desk."
  },
  {
   "pk": 900106,
   "rm": -1,
   "description": "(March 1967)<br><br>In '64 I said that NATO commanders should have the authority to use small tactical nuclear weapons in an emergency, without waiting for a phone call from Washington. Lyndon made a television ad out of it. Then he made a few more.<br><br>Now General Lemnitzer is in my office with the plan: low-yield warheads for the front line in Germany, the decision in the hands of the commander on the ground. The Germans want it. The British are nervous. Moscow is watching."
  },
  {
   "pk": 347,
   "rm": -1,
   "description": "(July 1967)<br><br>Detroit is burning. The police raided an after-hours bar on Twelfth Street, and by morning the whole west side was in flames.<br><br>Five days. Forty-three dead, twelve hundred hurt, two thousand buildings gone. Governor Romney is begging for troops, and he's a Republican who has never once begged me for anything.<br><br>My people say crush it. The Urban League says listen. And somewhere in my head, a voice that sounds a lot like Jack Kennedy asks what I'm going to do about the next city."
  },
  {
   "pk": 397,
   "rm": -1,
   "description": "(July 1967)<br><br>Six days. That's all it took Israel. Egypt's air force is scrap metal, the Syrians are off the Golan, and the Jordanians are out of Jerusalem.<br><br>Now <span class=\"gg-tip\">Kosygin<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Alexei_Kosygin_circa_1964.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Alexei Kosygin</b>Soviet Premier, the economist of the Kremlin. Polite, grey and very calm, which is precisely what makes Washington nervous.</span></span> wants it all given back. Soviet warships are in the eastern Mediterranean, and the CIA says Moscow plans to take the Suez Canal under the polite name of \"peacekeeping.\" Nasser is screaming revenge on Radio Cairo, and in New York, pro-Israel marchers are fighting anti-war marchers on Fifth Avenue.<br><br>The whole world is waiting to see if the cowboy from Arizona starts World War Three. Let's see."
  },
  {
   "pk": 900107,
   "rm": -1,
   "description": "(September 1967)<br><br>The U-2 photographs are on the table in the Situation Room, and they look exactly like the ones Jack Kennedy saw in 1962. Missile sites. San Cristóbal, Sagua la Grande. Castro has decided to test the cowboy.<br><br>Five years ago, Jack bargained his way out of this and gave away our missiles in Turkey to do it. I said at the time it was a disgrace.<br><br>The Joint Chiefs want an air strike by Friday. McNamara wants a blockade. Thirteen days, the last time. I may not have thirteen hours."
  },
  {
   "pk": 351,
   "rm": -1,
   "description": "(October 1967)<br><br>A hundred thousand of them, marching on the Pentagon. Dr. Spock, Norman Mailer, Abbie Hoffman trying to levitate the building with a chant.<br><br>It didn't stay funny. By nightfall, the evening news was showing paratroopers with bayonets and kids with flowers in the barrels of their rifles. Paris, London and Tokyo ran the same photograph on page one.<br><br>The Joint Chiefs want arrests. Dean Burch wants to know if I've seen the polls. I've seen them."
  },
  {
   "pk": 344,
   "rm": -1,
   "description": "(November 1967)<br><br>Tom Clark is retiring from the Supreme Court. Finally, a seat on the Warren Court that's mine to fill.<br><br>The Court is split five to four on everything that matters: civil rights, the draft cases, states' rights. Whoever I pick will still be there when I'm a name on a high school.<br><br>My people want a strict constructionist. The NAACP wants a promise I won't touch Brown. The <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> are threatening a filibuster. And RFK, of course, has already given a speech about \"justice for all Americans, not just the privileged.\""
  },
  {
   "pk": 350,
   "rm": -1,
   "description": "(January 1968)<br><br><span class=\"gg-tip\">Tet<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/SaigonTet1968.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">The Tet Offensive</b>The Vietnamese New Year, 1968. The Viet Cong used the holiday truce to hit a hundred cities at once, the U.S. embassy in Saigon included. Militarily, a defeat for Hanoi. On television, a disaster for Washington.</span></span>. The Viet Cong waited for the lunar new year, the truce, the fireworks, and then hit a hundred cities at once. Saigon. Hue. Our own embassy.<br><br>We threw them back. By every military measure, it's a victory. But last night Walter Cronkite looked into the camera and said what half the country was thinking, and I watched my approval rating fall in real time.<br><br><span class=\"gg-tip\">Westmoreland<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Gen_William_C_Westmoreland.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Gen. William Westmoreland</b>Commander of U.S. forces in Vietnam. Every month he asks for more troops, and every month he can see the light at the end of the tunnel.</span></span> wants more men. Clifford wants a way out. I want to know who in this building told me the enemy was finished."
  },
  {
   "pk": 362,
   "rm": -1,
   "description": "(April 1968)<br><br><span class=\"gg-tip\">Martin Luther King<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Martin_Luther_King_Jr_NYWTS.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Dr. Martin Luther King Jr.</b>Nobel Peace Prize, 1964. Marched from Selma to Montgomery, then turned his voice against the war and against poverty. Hoover's men follow him everywhere he goes.</span></span> is dead. A rifle shot on a motel balcony in Memphis.<br><br>Within hours, a hundred cities. Washington is burning six blocks from where I'm sitting; I can see the smoke from the Truman Balcony. Forty-six dead. Twenty thousand arrests.<br><br>My people want the Army in the streets. Roy Wilkins wants me on television tonight. And Bobby Kennedy stood on a flatbed truck in Indianapolis, told a Black crowd that a white man killed his brother too, and somehow kept that city quiet. Everybody saw it."
  },
  {
   "pk": 394,
   "rm": -1,
   "description": "(May 1968)<br><br>France is coming apart. General Massu took Paris last month to \"save the Republic from Marxism,\" and now the Republic is fighting back.<br><br>Students and the unions hold Paris. Loyalist officers hold Lyon. Royalists, God help us, have declared Marseille autonomous. General Lemnitzer flew in from NATO this morning with a map covered in red, and his message was simple: if the junta collapses, Moscow gets a seat on the Atlantic.<br><br>The French have never once thanked us for anything. I'm still going to have to decide."
  },
  {
   "pk": 353,
   "rm": -1,
   "description": "(June 1968)<br><br>Time to say it out loud: I'm running for a second term.<br><br>Four years have made me the most loved and the most hated man in America, sometimes in the same county. Bobby declared in March, and he's calling this election a choice between \"fear and hope.\" Guess which one he thinks I am.<br><br>Kitchel has the ballroom booked in Phoenix. Baroody has four drafts. They're all good. They can't all be me."
  },
  {
   "pk": 388,
   "rm": 81,
   "description": "(July 1968)<br><br>The ticket. The donors want a fresh face. The pollsters want a moderate, Scranton, Romney, anybody from a state with a coastline. They say William <span class=\"gg-tip\">Miller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://upload.wikimedia.org/wikipedia/commons/3/3b/William_E._Miller.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">William E. Miller</b>Congressman from Lockport, New York, former RNC chairman, and the Vice President nobody can quite picture. A sharp tongue and a loyal soldier.</span></span> can't win New York for me, and they're probably right.<br><br>But William stood next to me in '64 when nobody else would, and he's been taking my punches for four years without a complaint. In my experience, loyalty is rarer than charisma."
  },
  {
   "pk": 374,
   "rm": -1,
   "description": "(August 1968)<br><br>Chicago. The <span class=\"gg-tip\">Democrats<span class=\"gg-tiptext\"><b class=\"gg-tipname\">The Democratic Party</b>Northern liberals, Southern segregationists, union bosses and student radicals, all under the same roof since FDR. After 1964, the roof is leaking.</span></span> spent a week beating each other bloody, on the convention floor and outside of it, and when the smoke cleared, Bobby Kennedy was standing on the podium.<br><br><span class=\"gg-tip\">Humphrey<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hubert_Humphrey_in_New_York%2C_1968_%283x4_crop1%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hubert Humphrey</b>The Happy Warrior from Minnesota, champion of civil rights since 1948. Talks for an hour when a minute would do, and remains the darling of every union boss in America.</span></span> lost. McCarthy lost. Mayor Daley's police beat a few hundred kids in front of the cameras. And somehow Kennedy came out of that mess looking like the only adult in the building.<br><br>The New Frontier, back from the dead. My campaign has to decide what to call it."
  },
  {
   "pk": 396,
   "rm": -1,
   "description": "(August 1968)<br><br>One more night of Democratic television. Bobby gave his acceptance speech, the kids cried, the unions cheered, and the anchors called it the best speech since his brother's.<br><br>Now he walks back out to name his running mate. The whole campaign is in my hotel suite, eating cold steak and waiting.<br><br>Kitchel bets on <span class=\"gg-tip\">Muskie<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://4.bp.blogspot.com/-5szGymqRbIk/VrC93HyZxRI/AAAAAAAAGFM/QQkdiIDcsFM/s1600/me_1980_muskie.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Edmund Muskie</b>Senator from Maine: calm, careful, thoughtful. The safe choice, which in 1968 might be the most dangerous thing of all.</span></span>. Burch bets on somebody worse. I pour a bourbon and wait."
  },
  {
   "pk": 360,
   "rm": -1,
   "description": "(August 1968)<br><br>Miami Beach, the Republican convention. Four years ago in San Francisco I told them extremism in the defense of liberty is no vice, and the country nearly ran me out of town for it.<br><br>This time the cities have burned, the war drags on, and Bobby's out there selling hope by the truckload. Baroody says double down. The moderates say tone it down. Peggy says just be yourself. Best advice I ever got, or the worst.<br><br>The speech is in my pocket. Which one?"
  },
  {
   "pk": 372,
   "rm": -1,
   "description": "(October 1968)<br><br>Phoenix. A rally at the fairgrounds, my hometown crowd. Three shots from the bleachers.<br><br>The first one missed. The second grazed my shoulder; I didn't even feel it until I saw the blood on my sleeve. The third went into the ceiling, because by then two Secret Service agents were sitting on the shooter.<br><br>A <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span> veteran. He told the FBI he did it to \"stop Goldwater's war machine.\" The doctors say I'll be fine. The country is holding its breath, waiting to see what I say from the hospital bed."
  },
  {
   "pk": 355,
   "rm": -1,
   "description": "(October 1968)<br><br>Bobby has been daring me to debate him for two months. He says I'm hiding. The papers say I'm hiding. My own mother asked me on the phone last week if I was hiding.<br><br>Jack Kennedy beat Nixon on television in 1960. Bobby has the same face and twice the anger. I've got thirty years of saying exactly what I think.<br><br>Do I face him?"
  },
  {
   "pk": 387,
   "rm": -1,
   "description": "(October 1968)<br><br>Three weeks out. Gallup has me two points behind Kennedy.<br><br>The riots, the war, Bobby's revival tent. My base is tired, and tired people stay home on a Tuesday. The war room is split four ways and shouting: dig in, move to the middle, go after Bobby, or pull something big out of the hat.<br><br>It's my name on the ballot. My call."
  },
  {
   "pk": 357,
   "rm": -1,
   "description": "(November 1968)<br><br>Four days to go. Dead heat.<br><br>Bobby is eating into the Midwest and the Northeast, and my Southern firewall doesn't look so fireproof anymore. The plane can make one more big stop before the weekend.<br><br>One state. Where does <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span> make his last stand?"
  }
 ],
 "78": [
  {
   "pk": 513339,
   "rm": -1,
   "description": "(March 1968)<br><br>Indianapolis. Tomorrow morning I declare.<br><br>Four years ago I tried to take the nomination away from Lyndon <span class=\"gg-tip\">Johnson<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/37_Lyndon_Johnson_3x4.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Lyndon B. Johnson</b>Master of the Senate, accidental President, and the first man to lose to Barry Goldwater. Back on the ranch, he tells anyone within earshot that the Great Society would have worked.</span></span>, and failed. Then Lyndon lost the country to <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span>. Since then he has poured half a million boys into <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, gutted the Civil Rights Division and broken every union that stood up to him. Unemployment is at eight percent.<br><br>My people have been fighting over the speech since dinner. Ted Sorensen and Salinger want Jack in every paragraph: the torch, the New Frontier, Dallas. Adam Walinsky wants Jack in one sentence and then never again.<br><br>I've read both drafts three times. Ethel has gone to bed. It's my name on the announcement, and my brother's face on every button."
  },
  {
   "pk": 513340,
   "rm": -1,
   "description": "(March 1968)<br><br>Chicago is five months away, and I still don't own this party.<br><br>Goldwater broke the New Deal coalition in half, and both halves are calling my hotel room. Cesar <span class=\"gg-tip\">Chavez<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Cesar_Chavez%2C_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">César Chávez</b>Farmworker, organizer, and the man who convinced America to stop eating grapes. He leads the United Farm Workers from Delano with fasts and boycotts instead of fists.</span></span> wants me in the vineyards of Delano, fasting with the farmworkers. Martin wants me at the Lincoln Memorial, where he told us about his dream five years ago.<br><br>I can't be in two places at once. Ethel says I've been trying since 1960."
  },
  {
   "pk": 513341,
   "rm": -1,
   "description": "(August 1968)<br><br>Chicago. I'm two hundred delegates short, and Hubert <span class=\"gg-tip\">Humphrey<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hubert_Humphrey_in_New_York%2C_1968_%283x4_crop1%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Hubert Humphrey</b>The Happy Warrior from Minnesota, champion of civil rights since 1948. Talks for an hour when a minute would do, and remains the darling of every union boss in America.</span></span> is sitting on most of them.<br><br>Hubert is a decent man. He is also the man who sat across the table from Eastland and Russell for twenty years and called it progress. The old guard loves him, the unions trust him, and the kids out on Michigan Avenue would rather vote for Goldwater than for him.<br><br>I can take his delegates from him, or I can ask him for them. One of those is faster."
  },
  {
   "pk": 513342,
   "rm": -1,
   "description": "(August 1968)<br><br>From my suite on the twenty-third floor of the Conrad Hilton, I can hear it before I see it: the chanting, then the sirens, then the screaming.<br><br>Mayor Daley's police are clubbing kids in Grant Park on live television. Inside the Amphitheatre, the Southern delegations are threatening to walk out if the platform says the word \"desegregation,\" and the young delegates are threatening to walk out if it doesn't say \"withdrawal.\"<br><br>Fred Dutton is at the window. \"Bobby, the whole country is watching this. Whatever you do in the next hour is the campaign.\""
  },
  {
   "pk": 513343,
   "rm": -1,
   "description": "(August 1968)<br><br><span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span> calls it Total Victory. Three-quarters of a million Americans are on the ground in <span class=\"gg-tip\">Vietnam<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/UH-1D_helicopters_in_Vietnam_1966.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Vietnam</b>Rice paddies, jungle and a light at the end of the tunnel that three administrations swore they could see. Under Goldwater, the tunnel just got longer.</span></span>, fifty thousand have come home in boxes, and there are protests in a different city every weekend.<br><br>My own campaign can't agree. Half my people say that if I go too far, I look weak, and Goldwater gets to call me the candidate of surrender. The other half say that if I hedge, the kids who knocked on doors for me in Oregon will never forgive me.<br><br>I helped get us into this war. I've been trying to get us out of it ever since."
  },
  {
   "pk": 513344,
   "rm": -1,
   "description": "(August 1968)<br><br>The Amphitheatre is on its feet, and it won't sit down. Twenty minutes of \"We want Bobby!\" Ethel is crying in the family box. Teddy is grinning like a schoolboy.<br><br>I have a forty-minute speech in my jacket pocket. Nobody will remember forty minutes. They'll remember one sentence.<br><br>I step up to the microphone and wait for the noise to die."
  },
  {
   "pk": 513345,
   "rm": 86,
   "description": "(August 1968)<br><br>The question comes from Sander Vanocur in the first five minutes of the press conference, and I knew it would. \"Senator, isn't a Kennedy-Kennedy ticket a little much? Why Teddy?\"<br><br>Somewhere behind me, Teddy is pretending not to listen."
  },
  {
   "pk": 513346,
   "rm": 82,
   "description": "(August 1968)<br><br>The first question at the press conference: \"Senator, why Ed <span class=\"gg-tip\">Muskie<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://4.bp.blogspot.com/-5szGymqRbIk/VrC93HyZxRI/AAAAAAAAGFM/QQkdiIDcsFM/s1600/me_1980_muskie.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Edmund Muskie</b>Senator from Maine: calm, careful, thoughtful. The safe choice, which in 1968 might be the most dangerous thing of all.</span></span>? A lot of people in this room had to look him up.\"<br><br>Ed laughs before I do. That's one of the reasons."
  },
  {
   "pk": 513362,
   "rm": 87,
   "description": "(August 1968)<br><br>The press room is louder than the convention was. Nelson <span class=\"gg-tip\">Rockefeller<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Rockefeller_1960.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Nelson Rockefeller</b>Governor of New York, heir to Standard Oil, and the man Barry beat for the nomination in 1964. Booed off the stage at the Cow Palace, he never forgot and never forgave.</span></span>, a Republican governor, the man who spent four years fighting Goldwater for his own party, is standing next to me on the Democratic ticket.<br><br>\"Senator, why him? Why would a Kennedy put a Rockefeller one heartbeat from the presidency?\""
  },
  {
   "pk": 513347,
   "rm": 85,
   "description": "(August 1968)<br><br>The first question at the press conference: \"Senator, Sam <span class=\"gg-tip\">Yorty<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Sam_Yorty%2C_1964.jpg/330px-Sam_Yorty%2C_1964.jpg\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Sam Yorty</b>Mayor of Los Angeles, a Democrat on paper and a conservative in practice. He hates Pat Brown, the hippies and the press, roughly in that order.</span></span> endorsed Nixon in 1960 and has spent years attacking Pat Brown. Why is he your running mate?\"<br><br>Sam is smiling at the cameras. Sam is always smiling at the cameras."
  },
  {
   "pk": 900201,
   "rm": 88,
   "description": "(August 1968)<br><br>The press room is half empty; most of the national reporters didn't think I'd pick him. “Senator, Fred Harris is forty years old and from Oklahoma. A lot of Americans have never heard of him. Why him?”<br><br>Fred is standing next to me, tall and grinning, his Comanche wife LaDonna in the front row."
  },
  {
   "pk": 513348,
   "rm": -1,
   "description": "(September 1968)<br><br>The South. Goldwater's \"states' rights\" presidency has given every segregationist in Dixie his voice back, and George <span class=\"gg-tip\">Wallace<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/George_Wallace_%28D-AL%29_%283x4%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">George Wallace</b>Governor of Alabama, still standing in the schoolhouse door. He says there isn't a dime's worth of difference between the two parties, and under Goldwater more people than ever believe him.</span></span> is running as a third party to collect them.<br><br>My campaign is split down the middle. Larry O'Brien says I can't win without Texas and Florida, and I can't win Texas and Florida if I go down there talking like a Freedom Rider. John Lewis says if I go down there talking like anything else, he'll stop returning my calls.<br><br>There's no version of this where everybody likes me."
  },
  {
   "pk": 513349,
   "rm": -1,
   "description": "(September 1968)<br><br>Goldwater has gutted the Civil Rights Division at Justice, my old department. In Mississippi and Alabama, the literacy tests are back, the poll taxes are back, and the sheriffs are back to doing what sheriffs did before 1965.<br><br>I was Attorney General. I know what the federal government can do when it wants to. I also know what it costs."
  },
  {
   "pk": 513364,
   "rm": 87,
   "description": "(September 1968)<br><br>Nelson thinks we can split Goldwater's party right down the middle. There are liberal Republicans all over the North who can't stand Barry and won't say it out loud, and Nelson has their home phone numbers.<br><br>One endorsement from the right Republican, he says, and the suburbs of the Northeast will believe a Democrat can be trusted. He's handed me the list."
  },
  {
   "pk": 513350,
   "rm": -1,
   "description": "(September 1968)<br><br>Unemployment is at eight percent. Inflation at twelve. In Youngstown and Flint and Gary, there's a factory closing every week, and Goldwater calls it \"the market correcting itself.\"<br><br>My economists have four plans on my desk and four different ways to lose an election with them. I've been to the soup lines in Ohio. Whatever I promise, I'd better mean it."
  },
  {
   "pk": 900202,
   "rm": -1,
   "description": "(September 1968)<br><br>Peter Edelman has a map pinned to the wall of the campaign plane, with three red circles on it. The Mississippi Delta, where children have bellies swollen with hunger. Eastern Kentucky, where the coal mines are closing. The Pine Ridge reservation in South Dakota, where unemployment is seventy percent.<br><br>I went to all three as a Senator. I want to go back, with cameras this time. Larry O'Brien says there are no votes in those places. That's precisely the point."
  },
  {
   "pk": 513366,
   "rm": -1,
   "description": "(September 1968)<br><br>The question comes at a town hall in Cleveland, from a man who works at the steel mill and fishes on the weekends. Last summer, he tells me, the Cuyahoga River was so thick with oil it nearly caught fire.<br><br>\"Senator, do you think we need a federal agency to clean this up? Or is that just more government?\"<br><br>The cameras are rolling. So is the mill, behind him."
  },
  {
   "pk": 513351,
   "rm": -1,
   "description": "(September 1968)<br><br>Four years of Goldwater have radicalized a generation. The Black Panthers in Oakland, the Young Lords in Chicago, the Brown Berets in Los Angeles. Armed \"community defense\" patrols, standing in the streets, waiting for the police, and sometimes for the far-right militias.<br><br>Every reporter in America wants to know which side I'm on. I've spent my life on the side of those kids. I've never been on the side of their guns."
  },
  {
   "pk": 513352,
   "rm": -1,
   "description": "(September 1968)<br><br>J. Edgar <span class=\"gg-tip\">Hoover<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Hoover-JEdgar-LOC.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">J. Edgar Hoover</b>Director of the FBI since 1924. He has outlasted six presidents, mostly because he keeps a file on every single one of them.</span></span> wants a meeting, and he doesn't want it in his office. That's how I know it's bad.<br><br>He sends a man instead, with a list. Tapes he says are of me and Marilyn. Wiretaps of my people talking with the Panthers. Something about Ethel's brother and men in Chicago. And a polite request: a promise that I'll keep him at the FBI, and that nobody will ever look too closely at COINTELPRO.<br><br>I worked with Hoover for three years. I know exactly what he's capable of. So does he, about me."
  },
  {
   "pk": 513365,
   "rm": -1,
   "description": "(September 1968)<br><br>The draft. Every town I visit, there's a mother in the front row holding a photograph.<br><br>The poor boys go, the rich boys get deferments, and Goldwater wants the lottery expanded. My staff says I can't afford to look soft on national defense in October. The kids on the college campuses say I can't afford anything else."
  },
  {
   "pk": 513353,
   "rm": -1,
   "description": "(October 1968)<br><br>Goldwater put Pershing missiles in West Germany, walked away from the Test Ban Treaty, and nearly blew up the world over Cuba again last year. The Doomsday Clock is at four minutes to midnight, and he seems to like it there.<br><br>I was in the room for thirteen days in 1962. I watched my brother decide not to end the world. I know how close it was. Most Americans don't."
  },
  {
   "pk": 513354,
   "rm": -1,
   "description": "(October 1968)<br><br>Goldwater's \"Moral Restoration Act\" made abortion a crime again in forty-two states, doctors and patients alike. Women are going to Mexico, or to back rooms. Some of them don't come back.<br><br>I'm a Catholic. I go to Mass. Ethel goes every day. And I've sat with the mothers whose daughters died in those back rooms.<br><br>Every reporter is waiting to see which of those men answers the question."
  },
  {
   "pk": 513363,
   "rm": -1,
   "description": "(October 1968)<br><br>France. General Massu's junta tried to crush the May protests and started a civil war instead. Soviet-backed factions hold parts of Paris, and the reports coming out of the city are about executions.<br><br>NATO is paralyzed. Goldwater is arming Massu, or isn't, depending on whom you ask. And tonight at a rally in Philadelphia, a student holds up a sign that says, \"WHAT WOULD BOBBY DO?\"<br><br>Good question."
  },
  {
   "pk": 513356,
   "rm": -1,
   "description": "(October 1968)<br><br>The National Mobilization Committee is planning the biggest rally in the history of Washington, days before the election. Students are occupying campuses. Veterans are throwing their medals over the White House fence.<br><br>Fifty-two percent of Americans now oppose the war. Goldwater's people call every one of them a traitor. The Mobe has invited me to speak."
  },
  {
   "pk": 513358,
   "rm": -1,
   "description": "(October 1968)<br><br>Law and order. Goldwater has militarized the police, filled the prisons, and called every civil rights march \"anarchy.\" The cities are burning, and the suburbs want somebody to put out the fire, whatever it takes.<br><br>I was the nation's top cop for three years. I put away more mobsters than any Attorney General in history. And I've seen what a riot squad does in a neighborhood where nobody has a job."
  },
  {
   "pk": 900203,
   "rm": -1,
   "description": "(October 1968)<br><br>Jack in Dallas. Medgar Evers in his driveway. Malcolm X in the Audubon Ballroom. Martin on a motel balcony in Memphis. Every few months, someone in this country picks up a rifle and changes history.<br><br>Before the war, a man could buy a rifle by mail order from a magazine. He still can. Jack's rifle came from a catalog in Chicago, for nineteen dollars and ninety-five cents.<br><br>The gun lobby says the Second Amendment is absolute. The Senate has a bill in committee. Everyone wants to know where I stand. They know why I care."
  },
  {
   "pk": 513359,
   "rm": -1,
   "description": "(October 1968)<br><br>For weeks, Goldwater has been dodging debates. His people say the President is too busy running the country to share a stage with a Senator.<br><br>Jack beat Nixon on television. Everybody in my campaign remembers it. Nobody in my campaign has forgotten that <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span> isn't Nixon: he says what he thinks, and sometimes the country likes it.<br><br>Do I dare him to show up?"
  },
  {
   "pk": 513360,
   "rm": -1,
   "description": "(October 1968)<br><br>Phoenix. A gunman at a Goldwater rally, three shots. He grazed the President's arm before the Secret Service took him down.<br><br>The FBI is already saying the shooter was a radical, maybe tied to the Weathermen. Within the hour, Goldwater's people are on every channel, saying my \"incendiary rhetoric\" put the gun in his hand.<br><br>I know what it's like to get that phone call. I got it in November 1963. Whatever I think of <span class=\"gg-tip\">Barry Goldwater<span class=\"gg-tiptext\"><img class=\"gg-tipimg2\" src=\"https://commons.wikimedia.org/wiki/Special:FilePath/Barry_Goldwater_Portrait_1964_%28cropped%29.jpg?width=300\" onerror=\"this.remove()\"><b class=\"gg-tipname\">Barry Goldwater</b>Senator from Arizona, jet pilot, ham radio nerd, and since January 1965 the 37th President of the United States. In your heart, half the country knows he's right. In your guts, the other half knows he's nuts.</span></span>, he has a wife, and children, and they got that call tonight."
  },
  {
   "pk": 513361,
   "rm": -1,
   "description": "(November 1968)<br><br>Four days left. The plane can make one more big swing, and the whole staff has an opinion about where.<br><br>I've been running on four hours of sleep since Labor Day. My hands are bleeding from all the people who reach out to touch them. Ethel taped them up this morning.<br><br>Where do we spend the last weekend?"
  }
 ]
};

const GG68_TICKET = {
 "77": {
  "last": "Goldwater",
  "img": "https://www.thoughtco.com/thmb/sGBtFW7_-BHI0VTRiC850B186X0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/BarryGoldwater-58fab94e5f9b581d596956b2.jpg",
  "state": 183
 },
 "78": {
  "last": "Kennedy",
  "img": "https://th.bing.com/th/id/R.8b2bcd6f14fd50564d5c48a40efb83cb?rik=b9UAGEHr1hqwiw&riu=http%3a%2f%2fchk1191.phpnet.org%2fwp-content%2fuploads%2f2018%2f06%2f697px-Robert_F._Kennedy_1964.jpeg&ehk=%2bnuM5%2bBotzaHt9i2jXKk8yAiOVcuj43wK2HWJXhFChw%3d&risl=&pid=ImgRaw&r=0",
  "state": 212
 },
 "81": {
  "last": "Miller",
  "img": "https://upload.wikimedia.org/wikipedia/commons/3/3b/William_E._Miller.jpg",
  "state": 212
 },
 "82": {
  "last": "Muskie",
  "img": "https://4.bp.blogspot.com/-5szGymqRbIk/VrC93HyZxRI/AAAAAAAAGFM/QQkdiIDcsFM/s1600/me_1980_muskie.jpg",
  "state": 199
 },
 "85": {
  "last": "Yorty",
  "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Sam_Yorty%2C_1964.jpg/330px-Sam_Yorty%2C_1964.jpg",
  "state": 185
 },
 "86": {
  "last": "Ted Kennedy",
  "img": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAsJCQcJCQcJCQkJCwkJCQkJCQsJCwsMCwsLDA0QDBEODQ4MEhkSJRodJR0ZHxwpKRYlNzU2GioyPi0pMBk7IRP/2wBDAQcICAsJCxULCxUsHRkdLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCz/wAARCAEgANgDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAwABAgQFBgcI/8QASRAAAQMDAgMGAwUFBAcHBQAAAQIDEQAEIRIxBUFRBhMiYXGBFJGhMkJSsdEHI2LB8BUzcpIWJIKisuHxFyU0Q2NzwlODk9LT/8QAFgEBAQEAAAAAAAAAAAAAAAAAAAEC/8QAGhEBAQEBAQEBAAAAAAAAAAAAAAERMQISIf/aAAwDAQACEQMRAD8Az7n7Fqd/3hn2o5JhR/hJ+QmgXX2LQcu8OKMr7Dvkhz/hNbR5sv7a/wDEr86dCFKIFIjKvWrDWkKz0xUCTbXCjhB94FT+BueYHzq4l1pGkqW2JHWT8hRRc2PdKV8UkOEEd33TpUY/ijTmgzTaXKMlE+hoamVwolBEczWgLxgxJMbHektxlaPCRA3zQZBBGCIrsOx2os8SABgPNHH+CuVXGQNuR61btLniDLTrFo+6hLywpaWoClkCBkZoPSZgwcEzA6xQ1XVqlZQX2tad06xqHlAri7dd4yhRuVPJbXBKnnAZ9p10BLtsNYcUVNyVIWlwhX+WZoO8Te2mR3yeRJnAnqaPrStp1TatQ7tz7J/hNeftO2yjpK7lNus578N92AdpWgz+VaiVrZbQGX0XDEK/eNOAuJTy3heNqAloVJ4hYmDktf8AEK9Fz1zivOkXDNv8NdBm7eKMjulIcAQkydSANWPSu3seLcPv0IUy5C1DV3S/A6kR+E5+VKL/ALmoORAzsedSxiniooMiIncdf+dOFmBCjHX+jRwknlQz3gJGkfI1UMFnrv8A11pzqjEzPL/rSBVjwp9walqG0fQioIwvnMdQZ/nTEqHUg9Jokq/CmOWaiZ/CPnRUJUd5AxG+9NKt4VnrO9TEiZSPnTmfwj51UOknwzPzpUk+nTApVFcTeIWGrRUeDvSmeU9Kmv7D+3907/wGoXqvDZAEx3qj7+lO9hm4/wDZd/4DWkeck5PrRZEY3igGiDYdIqC1bWofRduqeZaTbsqcHfKILq5w2gAHJoA2oqtIt2oOVLVqHSNqDyoJsIS48w2txtpDjiEKdd1d20lSoK16QTA3OKNe23wb77KLhl9tCyhL9sSpl0D7zZUAY9qjbWrtz8QUA6GG+8cVjAmABPM1oMWKdIhdv8RpSsm4VKGE76AmCCrrQZIKEx3iHJO0EJPzUKt2ybpCu9t1OiJKlNOIK0p6lJj8qI/YXPflvvbVxQAUo6lJQnVkAmB9BUbmyu7LQi4LIQ6BHcvyFDeVJwr5igO47wtLSYDt0+4D3vfMhKws4w42oGgKlDaC1ZONKPi7x7vScc0EgD86I3aPOJS5Z2broRBW4FhQ/wDxgg1ot/FuNi3evnmEAau6DcYO5KlAz8qDM+Nv31IbuLxJ0ZS28QJH8Mjf3rd4NauW7zq3FJUy43qUhtSVMuoPlOCPSs1baQgM29w5cNrGEPLt3Ugn8ASmQaTT1xw9Kmrmzt3EhSSJUWXgQdkuIMUFq6U18WoJDluZKWwlxQnlO0fnU3nXbOHEuKKUQtCHAdaV/iacBMex/SmNxwu6WlIfNq4Z/d8QB8R/Cl1ED0M1YHD33UhCVtXLCpAQSkPN/wC14Z8sCqOh4B2mteIRavqKLgQEKcIhfqRAn2rqUwd68mv+F3/DHG7hLZW03utCSFJH4XSj6Gu87PcWb4haJ/eJU41pQsEjXB2JqDoNoimWJGN9qQUM1FSpgDrmoBlDiVFKgoaSQQScEdaiUrz9og+ZqZ1ZMpjeTP1pxn7yZ33xVUMBQ/F8zTyvofqKIR06c6icVERKlRjVv0phqk/an6VLJEA74xTQv8RwI2FBJBUQJ6jHOlSBOJ3mlQcTeARZn/1DT3RULe8KYkW7xE/4DT3pOiyHIulRx7b0PiClJsr9QAUU2zu5gEERWh53yqaTgeRqEU4MHyqKtt6XG1t/fB1pEb9c0EyKSFqSUrSYIyK1rH/R24xxN+8tVgH95bMJfQrBOUyD0ojPQoi3WkKAK1zjcAYk0VLrPcuoQpWtRQlASCVLPODVLWSVBJ8JJ3xit3hl7ZWLS0oYb75SCHLlaAtZO8CcAcqAdvwzibSisBbSm2++cW/4EoBggGTJJ6CoixD6y7c3AQknd5Z1rJ3CECVUV3iiNHdslYLiit0qSFFR5QTJjywKA222Vd64pZ1KEqXqmfVMfnQaPD0JtH+8t1KXACQlkrDgP4lRA/3aPxCxF7LqSht1RMpVo1qOxMNj+VADNs0UKFy4CuJDZQfbKdQ9ya37Vu4bQi6t7a8cSkaVlsjVgb6SAk/MVRxirS/4cvW4wooB30nT860rTiV7cutpCW4lISl1YTj1UQK6K74la3TamAi3F6ojSb63uAkHoW0iqD/BeJ3RYWpHDmGRuOGNXCVGTk6XRJNQaLlrwlNsF3rbVstcxqSFsKPOFwUiuRvTbsPnuAlKZlK2VaUkeRQdP0rqlcG4c0ttu6avbtsp0LN20428yYwppxkpTHka5TinD12zziWmoZCoSUlSkqHKQrINUMrjd+W+6W6XWtHd6HQDKehUM+lG7OXZteKMlpSgHZQEyBJP3DyzWOGHFlQSkkiMDer1twvipQbtm3eKbf8Afa0pPh0eLUedQexpMgHqBT1R4bdfGWFnciP3rKFKAMwqMpBq9nFBIU4TuQY+VMJH5U8nE596CQSMjyqBTUwR86R55qAZputSwJ51E0CjIpUpOPalQefcc4g3ZJ4ckNLcdUVuQDpToBjfOay7rjpu7W5t02C0l5BRqLgUE5GY0irPaQhCuFPFCy13TzalAeEL1agKxviGkd2otrCSCRtmtDPNrdc21fI0vg7w7NL+VbCOLNIIPdKIgDYYj1qz/btlEhpYXpgEpG/tUHPps74HDKz5RvRBZ38x8M7/AJTH1rcY43ZJUdalp5g92SZo545YKIl1cf8Atqpg5Qt6UpJkEqUk+oO1SR3hJSkKVyASM0R5YDrpAlKlrUgkGCFZkCnYSudQTOoyBMTHUzQWEWpSlCnVKQpQSuB9oI8orS4e93jpSi01/caQ0kK57rUufc1VSq8bXqWEKccASUkhSkpA5+XvV61ceZ73Q0kLC0rVqACTJAEK+0TmaDfYtu8e0qtk26khsEghRUAJEeHV9K7W1uLbh1mVvkIQlvWqYSMD7xPM+lcpwpSELLz606tKlLUSSY3lKQYArpk8MsuMWyU3IX3S1JWChUEjoD061Rm2dzf9pLpXwrKLXh7a/wB462gBbkSAO8iflXZW3D7a2TCEAExJIknlT2lra2bLVvatIaYaSEoQgQABVsVnVDLKIjSmOhFZl/wPhl8haVsoCiDkJA3rX9qbGxGKg4BrsWlq+QtSWVMpWlSFpH71MH5V1b1nbNW7raGkhKkEKAAGoEQZitEpTmNqr3AlCs8oxV0eVs8XteCPX3Dn18QS2zcKDAtAzp0EaoUHUnNWD2w4ViHONxzlNl6bluj8RtrQcV4op9TQStu2UkuiSs6TMCs9Q4aDgNRyhAEfSqg57YcPjwu8VHTWizP5Ipv9MbPV/f8AEY8mLST8xVNYslbBnnjSJ/KhFFmBgIk9Ej9KDRV2ytR9l+/OfvW9pt7VE9s2M/v73yBt7Wss29sdkte4H6UJVqwZw18gf5VcGx/pmwZ/1i48tVsxP0NRPbJvlcOTje2a5+9YarNv+DnyFV12jeICD6Cpg6L/AEyTv8Sv0Nq3+tKuWVamRpb/AN00qDa4tcBdm0gmdTi0kHO6Y51Xau+Gs8C4K22038W25fi6UptEq/eymTucVlX90pxDSdUlKlGSTvFD4l8E0q3RZFRbUwhxzUsqAdWJVHSqLbnEk5Hdtf5E/pVVd+D/AOW1/kT+lZpUTuaaTUF/40T/AHbf+RNGbvWgfEyznq2n9KyppwSIzQaVwEvua20AIMGEgwDEnAoSlIyEmCYmBB6Gp8PNw44ywwCt59xDLTQ3W4s6QBXo1p+zlBAeuuKOs3RIWEsMtltB30kuZPntQefpS4VqbR3moltIQEnvNxmBn6VZSm/dfbQVlKEuIQSfsATJJJ9J3rr7vsxxXgzyb1SxeMNgEv2yIIRlP71CpOPImsxsd04xq+HLaEqedAOFFRIGszGaC5w/h7N0hnU8840t0FxMnQplCpDZAO3P1Neh8P1FCSlIS0IS0kIKAlCQABCq53s0xbkKWVhxelMhKQlKOiQkYxXXtgYHICKUHFTBoaiBzj+uVDcdcAlCZPQEfzrKrdRPlWPdcR4jaJ7xbFqlokJSHbxttxR6JCgM0a04mu5IS5aPMqgHx6Sk+aVJwaC/zg86A5zSBOKI8rQjXBxtG9c/xW8dYYW9e/F2fDipKHHmUAvL1mAkQdSZ9J/kgy+IscNevXO9aZddCUkk5IAxyNVxacMj/wAGx7A/rQ0M8FU61ccJW+WA2tLnfLWsqWojfWSZqyIHrWkC+E4YZmzY57JNN8FwrP8AqbP+9+tF5ilnO+N6CCbLhmSLNrAnn+tRNlwsn/wbWehV+tGSYUk5wfIU60pCvCRBhSfQ9aCubHhZybRH+Zf61H+zuEAz8I0SOYK/zmj+9PGP0oAiw4Sd7RPstz9aVGEYpUHj7q9UUIknck+tKmqKVPSpUDU9Kl7UHW/s9SwrtRYd8ASi3vHGNWweDcA+sExXt7a5W4DICIEztOa+cuE8Rd4VxLh/EWxKrV9Likj77ZBStHuCa+g7O5Yu2G7q2XrYu22rplQ++2pI/LnQWVBtCtISS28lepKhKDjIg9fSvPu0fZ9Fq6HLNC1Wb5UvuACrunQdWnGdHTpXob8Kb1pOElOegkCqPE4ShtQxpWnbzFIjk+ybN/bLfYuWXEo0B5p1SSkKCj9gnaRXatg7Cs9lepI/r6VcQ5kCgP3aidiT0OwoKra5ccVqcKGk6CkI+9mVAxnNW0qO/lUtXWorm3eB2Q4v/aS3V3ADQbat3wVNtGcrAI3rdJG6RpEYgc/KiBCSrUc0nYCeQFUAddX3JUmdSPF8s7VUvXBf23dKaacSVIcTqBwtGQRykVaT4tScQqqLba2VvIBJ0rOOUHIojDfsmbLQhlOlCxrIHJR3oEVp8TMlv3/KszNUKljNKnOaCM0jTkeQ5U3SgUR9ajgfOpZpqBdI60qXT1FKg8bpUqVRSpUqVAqVPSqoU7Zrvuwva5jhZ/snirpTw9xZXaXJ1H4N1W6VRnQfofI44CnmoPphsW9y1IWh1p0AocaWIWkiQQpGDWfxNUKbbE6QAM5Ph23rzbsN2qXw1P8AZt2zdPWesqYXbNl1duVZUkpkeE7jOPy7e64pa36rd+21BpWoDvAUqJBIMpmmC3bq2z6VZmFBQ+tUrYyRvH51oQCB+dUXWlEjej7+lU2yQkTuOm3tVpMxWVJR0iqtyFamy4T3cZPRXnVqACJ5VFYcUTpTI/rlQVO8t0EAOCZwDiT5U5VbrfIbWCvQNY8uhprlDCtDbhSADKklQHzrKKrK3vmBaOJKlqKVNtyuJGSYmqiHFhpU0BtJn2FZcUPtHxO7ZvbS1s2ba4uVpccWy6+lpwpmAW0qImc86yFca4owCq94FfNNp+04yUvJSBzhMmqNsinHQ/SqljxGw4g0XbV5LgkaknwrbPRSTmrOZoHpE7U08qRoEEkkJG/ngfWl4NO6tU7QI+dNUd5oF0pUulKg8cpU5GaaopUqVKgVPTUqoVPSoqGiYKhuRANBudmJFwo8gUmuvZU5bLdYUSEodU62TsULM1S4TwVFja8Bvka/+8rZ9T+r7IdadI8OeYjlXTu2Dd22iCQ4hPgV5RVRf4e4FJSRzjbnWwmFRtiK5CzeuLN74Z8QsRpJmCnqmunt3wpKZInEioL6BEGMfyoyTkj3oCVAxERRgocvWoIPJuVghhSErkZcSVJiciARVQJ4mkS+ym5UHVmEPFpCmyPCAkCJrRChNOfrQUu9tEJQVcPWhwiFAttqjy1zmqzNwXLm51ssoWUJDWgDUE5kFW9WXgskxkdDmsW8UWH0uBzQXEqZ7zSVaCoEBWkdKDyztXxF1/tBxB1pX7th34dhQ/8AR8Kik+s0Oy7UcWtVJ1Od+2MFDxKseSt61rvsFxBSnHbXidvclSlLV3ja21qUoyTuawbrsz2hsye8s1KH4mjIj0MVRvhVtxRZ4nwE/DcXZGu5siUhN0kb6QIBP5+tbnC+KMcSaKkgtvtnRcMq+22sYON4rzVC76wfbeSl5h5pYKSpKk5HrXXpjiSGuOcLW2xxNlI+OaUoJauEjBKvP86DqiDimkVS4fxJjiLJUmEvNnTcNT4m1fp0q2ZkCgfcbc6Y7bc6U8qY/WgUmc0qbpSoPIDgmo0RYycUyUKVsDRUKf0+lHSwoZKZ9f0oyWSogBMH0gRQV2bZ99WlCRO/iMAVbPDltgailRiTpmBVltHdAAKzOQJk+9WVLVpjEuCDA5czRGaGAMgADYbAmn0HUkJmBJ51dcQAlMbR1z70NCZWjHOP6NB7Fa2CH+A2DCEgLtmWbm36+JAKkj51GyTmCMjGRselX+zbgf4NwZ4faFq22r/E3LZH0q6/YplTzKcqMrQOvUVNGVdcPYukQoZBlKk4Ug9Ums9CL+0MH98gTBT4VAeYrfSkjA25jpTlDasxvyxVGYxxBswFHSYgheK0EXKSMEH0pKsrV0GUD2xVB3h10xqXbSoCToJgkeU4oNdt1CoE7UadQArkRxy3tnS3dqXbuJmQ+24kjlJIBT9atjtHwpNsu6N20bdIJLvj0iDHJNBuO4BzXJdrHFM8MuloUoLCmtBSopUFah9kjNVbnt9wBqUtrfuTyDLRif8AE5ArmeL8euONOIQW+5tk+JKJlRV1WRQKx7TcUYhLpRctjBDxCXR6OD+YNbjPaK0uEnxqacjLbu/+yRg1xxZQofxAbihKbUB9onNB099xDhj8odZbcKjHhT4z8q5i6KuHXLRtylClLbdDEElPiBSHUKGnPShHWlTayVEtqCknUoQU5jBonErs8Qum7stIbWlptC0hRIUpBHiBInNBpcRe4ih/iKm3VW3FbF543LFswywn4dcLlIaAmN+eK3OB8Xa4pbpSTF00lKX0EyVHbWnyNZfae3U/xHivH+GvNutJuWNardWtGldu3mdomQquVZvHLG8bvLTwKSdejkQftNnyoPVVJUmQRBBj0NRmeVZCby3TfXCHkXHxSTaqAbUlxhCVNeMEpPmIxW02kH0igjG3ypUYhIgYpUHk6G05JEnrFFASJAA/r0qInyip9Mzzx1oHCQRiNutTSlUfnmoJgnf7tHQduWOR/WgiRBT02NTQZXk4QgQB1UfOkFA75gVJmFF1ROygnblFUEUAUxPtA28zQgkBSVT97bEVYUkZjaM45e9QUAAMRPpvQepdgrlL3CLi2nxWd44I/geAdEe812I5V5r+z66Dd/f2SiP9atkvIzuthUED2V9K9LisVQ3LdtzMAL/EP51UcZWg59jyrQGacgVNGWJFMtaiAkdYxVm8Nja2791cOJYYZRrdcUCUpExsM+kVjcO7SdlLu7btLe9Kn3DDSn2lMtuLmAhJXHiPIfzxWkXlcHsr1AF8w283+Bwb55neKx+1fCuCtcB4iE2jbYbYSlkMjQEq1pCQAnEV11cj27cKODFE4eubdBHUAlcfSpP2q8h7hhs+FCRG+M/WiwCAUzI6xBp17k48wYp2slQHPlW0OkyJ9yKiczBB9d4pHUhWkbHIx8xREoChJG2OW9ALusGSIImgloEGKukEDY4x5bVBKTkQAN6gBbv3NoVlhcJcSW3m1eJt1B3StBxWa7auqWssoJTJUEg5T5VrFO4x5edQSlSFAgkCZ+dBt9nOB3r/AAq77RKu0q7q4VZqtFIV3hT3jaCsuExIJECNuddMFFP5Vy9hxnidslnhaHyjh9zeNvPoSlMqVtpKjmDifSumI3oJ69pNKoSARkZOMjNKg8z0mDv7mmExnmYqcRvNPpkT12oHQN4PLmNqJgROPShAmQPLEiixMCgZKvFH9edWGIKZjdalHrFBUggSIz0ojDjZAQRpWkQAdlRzTVFkLXhP3AcwIJ9TTqSPkOZqKUqiZ5xipmCIwDyn8qDQ4Fciz4zwZ4kBIvGkLMkQl390Tj1r25JwQdxvXz7qUkhST4kQof4kmRXvdm8Lm1s7lOz9uy97OICqz6FjalSpGsq4j9oVzdN2nCbcECzurh74iPtKdbSC2k+WSfUeVee8G4QrjHHuHcNIV3Bc+JvFIJBTbMwtRChsSYSPWvRv2hBr+xrJSiC4nijIaTjWoFtzUEznpNZX7Om2De8eeOkPi3s20IJ/eJaK1qUSIiCQOfKtTiPREHTLZB8AATJmU7AzXE/tCUPg+FtyRquXV+oQgD+ddwRmf6ivOf2hP6rzhdtP91aOPHyLrkCflUnVcCpKpEZyZFOlJSoKAwSJ8qIDHUjaphEjE7Z8xW0CKda8Hwg7nmfKipGANhzBqc+FITmN+vvUQFJGcSnn0ORQCUYnOOe+adIPITSMAkjpPOmB5A5OelQIgDMRypiFRnYYmpwSee01JQASBBklPoc1QB4ERkz9oHmCKIi+7QBPeMlZb31d4SI22NQeByBzNHaecRY3DQUQhAXqUN0hURQN2fcur7jdzd3CipbbK3FRhOtUNjAxtSovAbZdvxBZRepcYVbtOrXagKZcCs906VgKCh0pVBkoSFpCoHWnKAJOARy/60kQkrEYSdgcCakpUAqjAJnn8qAKhEExBmnBA3Pl60VSUqbmcxIjnNV+YB60FxJSRG4Aoa2kqwn1BmDI6GooKkk9N6ICtZBKSE7jME1Q7Ljv2FwSPsr6x1HWjhQk/XflQpCSmBtyx/KiaxJgASOXXzoHIB8R6c+dexdj7j4js7wklUqZbctVTvLLikD6RXjYVGoTzBEfrXpv7PLnvOG8St+dvfd4B/C+2k/mDU9DthS3gdTTCYqlxi8Fhwri17JBt7N9aDz7wp0o+pFYV5P2u4yeLceLba5tbFTlvbpB8JCCQpz1UZ9gKP2L4mq27TNMKA7viNuuzV5OIl5s/Qj3rm7dQh2W9SzlSyRJ8809ve/2fe2F8kEqtru3eIHNLawVD3E1vEfQJyI64rx/tXcqvOO8RJIItSizGn7wYGkqE+czXrwcRoDwPg0d6D/Dp114TcOqfdu3iZU8+85J/jWVVPICNxEZyelHiNMbnrQgjUAdUEDG+/WnSonwqGlaSJB6Hp5VoOtCiSpPlqE/URUSdPXY7mc0U4xzjlVcqMqTmDg+dAxIxtvgiIFJSCCiSMiRB5bZpiASBjf8qIE7RmPLafWgQ8MSR0xM+9MVKJaCTMGTzpPBSUoAjxnwjEnlypkIyVA5Hh+W8UEHSZGxOQBTJXpZvGipCS6kSoqA25CadaUoKln1E0bhobW+tbrTbjfdqhDqQR6wedBW4f3TDym0XSkMrShTqlrQiXB0BMRSrTu3uHoRpFraBSufdomPYUqDHUBqCskGfX3pLMNr9DjnUCsFEjwqSQY5exqK1BSFgc0nf+VQFZMoQCN9jH86CsBKvUnent1nu2z5cv0qT0Ez5SffNAkTkjOY/lRUypJk5SSCJzjFBa5wemYoiSErIOQvPuMGgKIgeR5+fWKcTBgbGMbVEdBmCd/LyqQ+9G5GIqiJJGfmMV2/7ObjTxHitsTh6yaeA82XNJ/4q4dQMZP610PYh8M9pOHCSEvtXduZ56mysfVNSj2YbVzHbq47js5eI53L1vbgHmNfeH8q6WQa4n9oo/7r4aCZBvlY/wDt1mK80Z5nnGKBchK/IEaCfYzWkl1kWha0HWSPFA2md96oKLYUVrjQkKKpMcudbR7Ob1bHZFN4rC08CaIn8a2Etj868hJ8MAdPn5V6Fx+77vsPwVCcfHMcJYAB+6loPH8hXnuJQDyyPapAUDSAQeQB9anpSSFcwIBIHPMUwPh8zvTyEp35DHnVEZBk+ZGOlBITMx86KApU7bVEpAg5zv7UDBKhEQN+nP1qQ1JO4mM5pGSkEETzzzoayUhU5VkjpFAjClg7lMgTnJ54qSihsSpQASOZ3jkOdBbBKdWqFKnlJANSDJKgpRKiIjWRj0AxQCWS6RrTpST4UxlUfio1usNrJMQUlPWDUFxqISTMeJSswKi4EobChvOfIRtFAG9uESQAJBNKqFwHVGQlRnIgcqVBPUCJggdOlOlQKVH8IVUCQQdPyPTpQQuEqA+8SMedQXbfDbY8ufzoygFJJnc+9BbMJEDyo4A0zmTmgEjEkdZqZVhKjslUn02NMOXry3NTMEEcjuPKgmRtmamCY+kD+dV2lKUChRy2QkGTkbpNFTHPJ5xQJUbg7/nV/s+sNcd7PuEYHErdKv8AbJb/AJ1RyD032o1ke7vuFrGNN/ZK+T6OtUe+/rXF/tCdbTYcNbUmS5cPFOJjSgfrXa9fU1wH7RlY4GjoLxfv4E1idVwAJiOtUr7R3RAPI6qvzb/DyP7wKznMc8VmOkOylRwqR862juO091q4b2HsU7NcGt7xYPVxtDSJ9gfnXNjeBnaIpPX73EV27zqQkM2lpYtpmdLVs2GgZ84J96k3CumMD/nSAkGEg7/1vUSokgHl7E1OR0zOR5VEAFSjJ2xA28qBwOR6/OpKQQkgwOYMdakkAzIGwPvFJWw5iBvtQV8wcqInEAb1TfcM6ZMnGfPFXVOqShaZAneB0zWYlQU9JI8MqyDv6UF5CUpQmABMDzxUluaSBAJ3AAz71X7xxUSYA2CUyuPSkkuBKjISkkklWZHnEUCQSAtS0mVE6UpmD6naor1KJUo4EDSnIE8jUhreEJKkMgZUftLI6eVN3YmQCGwdueOtBVvHA33cpORIg4kcqVHumQ+1pH2gdSP0pVBmLUCCRIVuQcSKEk6lJHmSfWiSMhQII26e1DaEqJjc0GggYSOcfnRUkgx13oCDH8qMkzABzNBJQGoDHKnIHzFKdp+fnTttOvOtMtjW664hppIKU6lrISkSshOfM0AlwhbTk+HDTnSDsfY1ZAHIZobrZl5lwALSVtrSY8KgSkzGMUrdaltpJPjTKFj+JODQFUMavKIpm1aF27gP2H2VZ3EOJNTJBGTgxyoSjCHI5SoT1BmqPoQGRPXNee/tBW2X7BK4/d2Dy05A8SnY/lXftKlppX4m0HHmkGvLf2jPa+LMsg/3dlbp/wA6lLNYnRx6VDu1K8jVd1CQUFJkYPUT5VccaQ3ZpWFTqEGgtIEMiN1g+wzWwdlGlCRzCR/0NHREQDE1CR8zHXFESnEj5fpQTyR6mBM7U6RHMRPKmEgnM4gZqYSQc7Y50BABHMYI8qbHOBAzNMXEpSqSYOPOqa3w45oBIAHjgEn0oI3K0BLmkEwJzjeqbAcKjvJ3CYAHkVUS7I1DSCB90Hf3intUqBUpQmc7UFpDUiVRnkNqGtJeWEJB0IEqM8hyFWSVaEpA338hTAJSnSjfnHI+tBBQVo8MADlmIoYG8kegoq5TgA59vOmSmYkUAwnc9cCelKiaep35UqDnyqEnY0zWIoR3iBEb5FEa6/L0qC2MZ60UEco/KaCmcUUETjeJ+VBNPLpsKnBk45gYoYwfXbnUgcc+tBPBjl6dBnFDbOl64TyVodT7+E1IEDJOI+VQkC4ZI2U24jfpCt6A8yPYjNQWYbdP8CvcRThQE+u1RcI7tzyQv8qD3+zVqs7FX4ra3V820mvK+2o7/j3EjqwybdoCJ+w0mvTuFFSuG8IJ+0bGzn1LSa8h7SP992i4usElPxTg5wdMJzUgyXU/u1gHlmiMtjUJM6WwJiIJzRnrdYt++JEKiQOQO2dqHbphrUqdSpOfw7CtCRB1YG1FAOI2nAoYjUTO8e1HSBMcsgxz9KBxiPDMzkZ+dOVLH3UgY3mceQpRhXlO++1M4sSTygTv0oBLQ24Zc1kSfCDpH0M/WhqU2gFLTYQFfhHPzNOVT556TUCnBUrrgDA9zQU3xJBnPM9ccq7Th/Ynj1zaWtyHrJCbhlt5CHFvBxKVpCgFju9+tcalzTc27o/8h5t9IjEtrC4j2r6GQoLShaTIWlKwR0UAaluDzcdhuPR/e8PJ3/vns/NukOxHaEbL4cB5Pu//AM69LpRU+h5qewXG3CCq6sEdcvL/APiKOnsDxAJ8XEbSZ5MOn/5V6HFPFTaPPv8As+u1ETxO3Hpbuf8A70q9CjIpU2j5aBmiogETMeRg0MR0oiesYrQspWBHUD0z5U4UScZH1FDSRgGipA36/KgIAI5yfcVMT5mYE/rUYKYHPf2pwYkf8xQS9j60JyAq3WNg7pjpqBFFk4zPOhXAPdagPsKSv5GgMBB3zTPf3b2/2FQB6VOCSDGMGneQe6d/wK/KKD3jh40cP4cOaLO1HyaTXiV0lx6/4m/jSbl71PjORXtiVBnhqXCTpasAqTuAlivDQ8s994pC1qWfMkzUgda3CgMlRKCsQJwCTvVkhICUjkNKRQUtqDjOoD7PebyRO00dQABOfbJFaEAIMc+tFbBAzGOlCSFzJB2xRdQSmTvGQaBzqiJAmPWoHRpkgnrKsfKolxJ1SQB6VXcuG/sgGE9NjQE1FUnATy9vKq9y9A0JJ86Gu6IGlMA+dV1K1GSckyfSgSZKtOchW3pFe+9nrg3fBOB3EyXLC21H+JKQg/lXgAVpUgnAJI5dMV7T2AuO/wCzdmkmTav3dt6BLhWn6EVmjqxT00Gn6VlT0qUGlQLmPUUqcbj1pUHy4G1dQamkEAA0XSZzOOVaPDeBca4w4UcPsnXgkgLcwhlE/jcVA/OtozkpCpzG/OppSoAZrtj2M4LwhpDnaTjiWXVo1Js+HNlx5Q8ioFXlOkDzq1Zdn+xXEE6rK07UOJyC845bNIBHQLMGg4MTOZmpA/Peux4r2FvGGnLrhTrt222Cpy2uGg1etpGSUhPgVHlB8jXG7b7jyg0BJk+vKkpIU06mftIUB8qiFDI58pzUxMeu1Ae28bDKx/8ATT58oqbgJaWM5SRHntVaycX3CWwmSgrTtJ8JNGfTettKW4062DlJWhSAT5EiqPYuOXKOH9m+KOLXpKeHlhsmJLjiQ0kfWvFgsJbDigdCtjv869D/AGhOqZ4Bw9Diz395ctApE6dDbWtWkepFeWsl15xptSzoTBI2GkVINplzwBS1ErXBM8kjAFOt5OycwRPT0quRAJI8gKWwGd6oN8RBnEeZJoKrh1znA8sYoSlZMcznFL8p+lQSAUdzO/0oby9KRGKLynkAKr3EBM5oKCnTJ604dVzNCVvUc0VZcWChPrXq37LLvvLDjdooypi8ZfHXS81pn5pryOSQPKu9/ZddlrjnELUnF3w4qSOq7dxKvyUalHswNOCMVAT/AEKlnp9KyJU1IT0NPnoflQIbilSzjBpUH//Z",
  "state": 201
 },
 "87": {
  "last": "Rockefeller",
  "img": "https://th.bing.com/th/id/OIP.VyYMNdaYeQ8q99TK0LhWlgAAAA?rs=1&pid=ImgDetMain",
  "state": 212
 },
 "88": {
  "last": "Harris",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Fred_R._Harris.jpg",
  "state": 216
 }
};

const side = Number(e.candidate_id) === 78 ? "78" : "77";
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


// ---------------------------------------------------------------------
//  « Historical results » de la page Overall Results Details (fin canon) :
//  Goldwater joue une question sur deux la ligne dure, l'autre la modération ; réponse modérée aux questions ajoutées.
//  Moyenne de 2 000 parties simulées avec la formule OSEG ; Wallace hors jeu.
// ---------------------------------------------------------------------
try {
  HistHexcolour = ["#a20b0b", "#09098b", "#af8308"];
  HistName = [" Barry Goldwater", " Robert F. Kennedy", " George Wallace"];
  HistEV = [317, 220, 0];
  HistPV = ["39,012,184", "36,705,012", "0"];
  HistPVP = ["51.5%", "48.5%", "0.0%"];
} catch (err) { console.warn("[1968] historical results", err); }


// Radio du camp choisi
if (window.GG68 && window.GG68.setStation) window.GG68.setStation(side === "78" ? "kennedy" : "goldwater");

// ---------------------------------------------------------------------
//  Calcul des sondages identique au moteur d'origine (OSEG)
// ---------------------------------------------------------------------
const GG68_OSEG = {
 "cands": {
  "77": {
   "scores": {
    "27": -0.74,
    "28": -0.45,
    "29": -0.61,
    "30": -0.49,
    "31": 0.58
   },
   "start": 1,
   "rm0": 81
  },
  "78": {
   "scores": {
    "27": 0.25,
    "28": 0.42,
    "29": 0.33,
    "30": 0.43,
    "31": -0.27
   },
   "start": 1,
   "rm0": 82
  },
  "81": {
   "scores": {},
   "start": 1,
   "rm0": null
  },
  "82": {
   "scores": {
    "27": 0,
    "28": 0,
    "29": 0,
    "30": 0,
    "31": 0
   },
   "start": 1,
   "rm0": null
  },
  "83": {
   "scores": {
    "27": -1,
    "28": 0.36,
    "29": -0.02,
    "30": 1,
    "31": -0.61
   },
   "start": 1,
   "rm0": null
  },
  "85": {
   "scores": {
    "27": 0,
    "28": 0,
    "29": 0,
    "30": 0,
    "31": 0
   },
   "start": 1,
   "rm0": null
  },
  "86": {
   "scores": {
    "27": 0,
    "28": 0,
    "29": 0,
    "30": 0,
    "31": 0
   },
   "start": 1,
   "rm0": null
  },
  "87": {
   "scores": {
    "27": 0,
    "28": 0,
    "29": 0,
    "30": 0,
    "31": 0
   },
   "start": -30,
   "rm0": null
  },
  "88": {
   "scores": {
    "27": 0,
    "28": 0,
    "29": 0,
    "30": 0,
    "31": 0
   },
   "start": 1,
   "rm0": null
  }
 },
 "states": {
  "181": {
   "issues": {
    "27": [
     -0.81,
     1
    ],
    "28": [
     -1,
     1
    ],
    "29": [
     -1,
     1
    ],
    "30": [
     -0.66,
     1
    ],
    "31": [
     0.7,
     1
    ]
   },
   "mods": {
    "77": 5,
    "78": 1.4,
    "82": 1,
    "83": 0.6,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "182": {
   "issues": {
    "27": [
     -0.73,
     1
    ],
    "28": [
     -0.4,
     1
    ],
    "29": [
     -0.92,
     1
    ],
    "30": [
     -0.32,
     1
    ],
    "31": [
     1,
     1
    ]
   },
   "mods": {
    "77": 0.55,
    "78": 0.73,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "183": {
   "issues": {
    "27": [
     -0.92,
     1
    ],
    "28": [
     -0.3,
     1
    ],
    "29": [
     -0.92,
     1
    ],
    "30": [
     -1,
     1
    ],
    "31": [
     0.72,
     1
    ]
   },
   "mods": {
    "77": 1.18,
    "78": 0.985,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "184": {
   "issues": {
    "27": [
     -0.88,
     1
    ],
    "28": [
     -1,
     1
    ],
    "29": [
     -1,
     1
    ],
    "30": [
     -0.53,
     1
    ],
    "31": [
     0.602,
     1.5
    ]
   },
   "mods": {
    "77": 1.02,
    "78": 0.999,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "185": {
   "issues": {
    "27": [
     0.06,
     1
    ],
    "28": [
     0.35,
     1
    ],
    "29": [
     -0.37,
     1
    ],
    "30": [
     0.33,
     1
    ],
    "31": [
     -0.04,
     1
    ]
   },
   "mods": {
    "77": 2.39,
    "78": 1.39,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "186": {
   "issues": {
    "27": [
     -0.27,
     1
    ],
    "28": [
     -0.06,
     1
    ],
    "29": [
     -0.48,
     1
    ],
    "30": [
     -0.086,
     1
    ],
    "31": [
     0.17,
     1
    ]
   },
   "mods": {
    "77": 1.8,
    "78": 0.9625,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "187": {
   "issues": {
    "27": [
     0.467,
     1
    ],
    "28": [
     0.567,
     1
    ],
    "29": [
     0.467,
     1
    ],
    "30": [
     0.467,
     1
    ],
    "31": [
     -0.52,
     1
    ]
   },
   "mods": {
    "77": 1,
    "78": 1.11,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "188": {
   "issues": {
    "27": [
     0.278,
     1
    ],
    "28": [
     0.378,
     1
    ],
    "29": [
     0.03,
     1
    ],
    "30": [
     0.78,
     1
    ],
    "31": [
     -1,
     1
    ]
   },
   "mods": {
    "77": 2.19,
    "78": 0.985,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "189": {
   "issues": {
    "27": [
     -0.85,
     1
    ],
    "28": [
     -0.75,
     1
    ],
    "29": [
     -0.91,
     1
    ],
    "30": [
     -0.63,
     1
    ],
    "31": [
     0.85,
     1
    ]
   },
   "mods": {
    "77": 1.24,
    "78": 0.999,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "190": {
   "issues": {
    "27": [
     -0.98,
     1
    ],
    "28": [
     -0.93,
     1
    ],
    "29": [
     -1,
     1
    ],
    "30": [
     -0.66,
     1
    ],
    "31": [
     0.65,
     1
    ]
   },
   "mods": {
    "77": 1.4,
    "78": 0.999,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "191": {
   "issues": {
    "27": [
     -0.3,
     0.3
    ],
    "28": [
     0.702,
     1
    ],
    "29": [
     0.06,
     1
    ],
    "30": [
     0.602,
     1
    ],
    "31": [
     -0.41,
     1
    ]
   },
   "mods": {
    "77": 0.79,
    "78": 0.9625,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "192": {
   "issues": {
    "27": [
     -0.807,
     1
    ],
    "28": [
     -0.36,
     1
    ],
    "29": [
     -0.807,
     1
    ],
    "30": [
     -0.45,
     1
    ],
    "31": [
     0.73,
     1
    ]
   },
   "mods": {
    "77": 1.21,
    "78": 0.925,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "193": {
   "issues": {
    "27": [
     -0.07,
     1
    ],
    "28": [
     0.13,
     1
    ],
    "29": [
     0.05,
     1
    ],
    "30": [
     0.11,
     1
    ],
    "31": [
     0,
     1
    ]
   },
   "mods": {
    "77": 1.68,
    "78": 0.99,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "194": {
   "issues": {
    "27": [
     -0.76,
     1
    ],
    "28": [
     -0.31,
     1
    ],
    "29": [
     -0.69,
     1
    ],
    "30": [
     -0.35,
     1
    ],
    "31": [
     0.43,
     1
    ]
   },
   "mods": {
    "77": 1.45,
    "78": 0.999,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "195": {
   "issues": {
    "27": [
     -0.48,
     1
    ],
    "28": [
     -0.26,
     1
    ],
    "29": [
     -0.37,
     1
    ],
    "30": [
     0.09,
     1
    ],
    "31": [
     0.46,
     1
    ]
   },
   "mods": {
    "77": 1.56,
    "78": 0.995,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "196": {
   "issues": {
    "27": [
     -0.525,
     1
    ],
    "28": [
     -0.6,
     1
    ],
    "29": [
     -0.5,
     1
    ],
    "30": [
     -0.625,
     1
    ],
    "31": [
     0.83,
     1
    ]
   },
   "mods": {
    "77": 1.34,
    "78": 0.975,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "197": {
   "issues": {
    "27": [
     -0.45,
     1
    ],
    "28": [
     -0.52,
     1
    ],
    "29": [
     -0.45,
     1
    ],
    "30": [
     -0.16,
     1
    ],
    "31": [
     0.7,
     1
    ]
   },
   "mods": {
    "77": 1.21,
    "78": 0.999,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "198": {
   "issues": {
    "27": [
     -0.81,
     1
    ],
    "28": [
     -0.81,
     1
    ],
    "29": [
     -0.91,
     1
    ],
    "30": [
     -0.68,
     1
    ],
    "31": [
     0.58,
     1
    ]
   },
   "mods": {
    "77": 1.97,
    "78": 0.999,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "199": {
   "issues": {
    "27": [
     0.12,
     1
    ],
    "28": [
     0.24,
     1
    ],
    "29": [
     -0.33,
     1
    ],
    "30": [
     0.18,
     1
    ],
    "31": [
     0.16,
     1
    ]
   },
   "mods": {
    "77": 1.37,
    "78": 1.12,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "200": {
   "issues": {
    "27": [
     0.09,
     1
    ],
    "28": [
     -0.06,
     1
    ],
    "29": [
     -0.08,
     1
    ],
    "30": [
     0.73,
     1
    ],
    "31": [
     -0.62,
     1
    ]
   },
   "mods": {
    "77": 1.69,
    "78": 0.985,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "201": {
   "issues": {
    "27": [
     0.79,
     1
    ],
    "28": [
     0.85,
     1
    ],
    "29": [
     0.79,
     1
    ],
    "30": [
     0.79,
     1
    ],
    "31": [
     -0.72,
     1
    ]
   },
   "mods": {
    "77": 5,
    "78": 4.01,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "202": {
   "issues": {
    "27": [
     0.14,
     1
    ],
    "28": [
     0.07,
     1
    ],
    "29": [
     -0.13,
     1
    ],
    "30": [
     0.22,
     1
    ],
    "31": [
     0.383,
     1
    ]
   },
   "mods": {
    "77": 1.2,
    "78": 0.999,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "203": {
   "issues": {
    "27": [
     0.63,
     1
    ],
    "28": [
     0.317,
     1
    ],
    "29": [
     0.217,
     1
    ],
    "30": [
     0.89,
     1
    ],
    "31": [
     -0.47,
     1
    ]
   },
   "mods": {
    "77": 1.42,
    "78": 0.9625,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "204": {
   "issues": {
    "27": [
     -0.94,
     1
    ],
    "28": [
     -0.87,
     1
    ],
    "29": [
     -0.73,
     1
    ],
    "30": [
     -0.65,
     1
    ],
    "31": [
     0.82,
     1
    ]
   },
   "mods": {
    "77": 5,
    "78": 1.4,
    "82": 1,
    "83": 0.2,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "205": {
   "issues": {
    "27": [
     -0.48,
     1
    ],
    "28": [
     -0.07,
     1
    ],
    "29": [
     -0.55,
     1
    ],
    "30": [
     -0.09,
     1
    ],
    "31": [
     0.33,
     1
    ]
   },
   "mods": {
    "77": 1.5,
    "78": 0.999,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "206": {
   "issues": {
    "27": [
     -1,
     1
    ],
    "28": [
     -0.56,
     1
    ],
    "29": [
     -0.88,
     1
    ],
    "30": [
     -0.33,
     1
    ],
    "31": [
     0.66,
     1
    ]
   },
   "mods": {
    "77": 0.99,
    "78": 0.9625,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "207": {
   "issues": {
    "27": [
     -0.92,
     1
    ],
    "28": [
     -0.5,
     1
    ],
    "29": [
     -0.625,
     1
    ],
    "30": [
     -0.65,
     1
    ],
    "31": [
     0.58,
     1
    ]
   },
   "mods": {
    "77": 1.3,
    "78": 0.975,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "208": {
   "issues": {
    "27": [
     -0.73,
     1
    ],
    "28": [
     -0.12,
     1
    ],
    "29": [
     -0.66,
     1
    ],
    "30": [
     -0.114,
     1
    ],
    "31": [
     0.57,
     1
    ]
   },
   "mods": {
    "77": 1.24,
    "78": 0.999,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "209": {
   "issues": {
    "27": [
     -0.35,
     1
    ],
    "28": [
     0.1,
     1
    ],
    "29": [
     -0.46,
     1
    ],
    "30": [
     0.1,
     1
    ],
    "31": [
     0.52,
     1
    ]
   },
   "mods": {
    "77": 1.2,
    "78": 0.86,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "210": {
   "issues": {
    "27": [
     0.337,
     1
    ],
    "28": [
     0.437,
     1
    ],
    "29": [
     -0.02,
     1
    ],
    "30": [
     0.337,
     1
    ],
    "31": [
     -0.16,
     1
    ]
   },
   "mods": {
    "77": 1.91,
    "78": 0.985,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "211": {
   "issues": {
    "27": [
     -0.43,
     1
    ],
    "28": [
     0.03,
     1
    ],
    "29": [
     -0.66,
     1
    ],
    "30": [
     0.05,
     1
    ],
    "31": [
     0.31,
     1
    ]
   },
   "mods": {
    "77": 1.47,
    "78": 0.975,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "212": {
   "issues": {
    "27": [
     0.654,
     1
    ],
    "28": [
     0.754,
     1
    ],
    "29": [
     0.35,
     1
    ],
    "30": [
     0.654,
     1
    ],
    "31": [
     -0.79,
     1
    ]
   },
   "mods": {
    "77": 1,
    "78": 0.79,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "213": {
   "issues": {
    "27": [
     -0.81,
     1
    ],
    "28": [
     -0.89,
     1
    ],
    "29": [
     -0.89,
     1
    ],
    "30": [
     -0.6,
     1
    ],
    "31": [
     0.24,
     1
    ]
   },
   "mods": {
    "77": 1.37,
    "78": 1,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "214": {
   "issues": {
    "27": [
     -0.86,
     1
    ],
    "28": [
     -0.6,
     1
    ],
    "29": [
     -0.625,
     1
    ],
    "30": [
     -0.61,
     1
    ],
    "31": [
     0.55,
     1
    ]
   },
   "mods": {
    "77": 1.12,
    "78": 0.975,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "215": {
   "issues": {
    "27": [
     -0.55,
     1
    ],
    "28": [
     0.069,
     1
    ],
    "29": [
     -0.56,
     1
    ],
    "30": [
     -0.031,
     1
    ],
    "31": [
     0.141,
     1
    ]
   },
   "mods": {
    "77": 1.61,
    "78": 0.985,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "216": {
   "issues": {
    "27": [
     -0.98,
     1
    ],
    "28": [
     -0.53,
     1
    ],
    "29": [
     -0.85,
     1
    ],
    "30": [
     -0.29,
     1
    ],
    "31": [
     0.58,
     1
    ]
   },
   "mods": {
    "77": 1.34,
    "78": 1,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1.1
   }
  },
  "217": {
   "issues": {
    "27": [
     0.62,
     1
    ],
    "28": [
     0.32,
     1
    ],
    "29": [
     -0.21,
     1
    ],
    "30": [
     0.217,
     1
    ],
    "31": [
     -0.03,
     1
    ]
   },
   "mods": {
    "77": 2.03,
    "78": 0.945,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "218": {
   "issues": {
    "27": [
     -0.27,
     1
    ],
    "28": [
     -0.02,
     1
    ],
    "29": [
     -0.39,
     1
    ],
    "30": [
     0.37,
     1
    ],
    "31": [
     -0.29,
     1
    ]
   },
   "mods": {
    "77": 1.31,
    "78": 0.78,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "219": {
   "issues": {
    "27": [
     0.833,
     1
    ],
    "28": [
     0.85,
     1
    ],
    "29": [
     0.833,
     1
    ],
    "30": [
     0.833,
     1
    ],
    "31": [
     -0.86,
     1
    ]
   },
   "mods": {
    "77": 5,
    "78": 2.94,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "220": {
   "issues": {
    "27": [
     -1,
     1
    ],
    "28": [
     -1,
     1
    ],
    "29": [
     -0.91,
     1
    ],
    "30": [
     -0.55,
     1
    ],
    "31": [
     0.7,
     1
    ]
   },
   "mods": {
    "77": 3.73,
    "78": 1.4,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "221": {
   "issues": {
    "27": [
     -0.82,
     1
    ],
    "28": [
     -0.425,
     1
    ],
    "29": [
     -0.5,
     1
    ],
    "30": [
     -0.5,
     1
    ],
    "31": [
     0.53,
     1
    ]
   },
   "mods": {
    "77": 1.52,
    "78": 1,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "222": {
   "issues": {
    "27": [
     -0.87,
     1
    ],
    "28": [
     -0.2,
     1
    ],
    "29": [
     -0.8,
     1
    ],
    "30": [
     0.11,
     1
    ],
    "31": [
     0.04,
     1
    ]
   },
   "mods": {
    "77": 1.66,
    "78": 0.999,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "223": {
   "issues": {
    "27": [
     -0.83,
     1
    ],
    "28": [
     -0.425,
     1
    ],
    "29": [
     -0.85,
     1
    ],
    "30": [
     -0.13,
     1
    ],
    "31": [
     0.2,
     1
    ]
   },
   "mods": {
    "77": 1.09,
    "78": 0.999,
    "82": 1,
    "83": 0.04,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "224": {
   "issues": {
    "27": [
     -1,
     1
    ],
    "28": [
     0.23,
     1
    ],
    "29": [
     -0.849,
     1
    ],
    "30": [
     -0.63,
     1
    ],
    "31": [
     0.59,
     1
    ]
   },
   "mods": {
    "77": 1.03,
    "78": 0.78,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "225": {
   "issues": {
    "27": [
     0.389,
     1
    ],
    "28": [
     0.489,
     1
    ],
    "29": [
     -0.28,
     1
    ],
    "30": [
     0.17,
     1
    ],
    "31": [
     -0.5,
     1
    ]
   },
   "mods": {
    "77": 1.21,
    "78": 0.74,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "226": {
   "issues": {
    "27": [
     -0.83,
     1
    ],
    "28": [
     -0.25,
     1
    ],
    "29": [
     -0.75,
     1
    ],
    "30": [
     -0.19,
     1
    ],
    "31": [
     0.23,
     1
    ]
   },
   "mods": {
    "77": 1.6,
    "78": 0.999,
    "82": 1,
    "83": 0.07,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "227": {
   "issues": {
    "27": [
     -0.89,
     1
    ],
    "28": [
     0.43,
     1
    ],
    "29": [
     -0.23,
     1
    ],
    "30": [
     0.25,
     1
    ],
    "31": [
     -0.52,
     1
    ]
   },
   "mods": {
    "77": 1.32,
    "78": 0.975,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "228": {
   "issues": {
    "27": [
     1,
     1
    ],
    "28": [
     1,
     1
    ],
    "29": [
     1,
     1
    ],
    "30": [
     1,
     1
    ],
    "31": [
     -1,
     1
    ]
   },
   "mods": {
    "77": 0.175,
    "78": 0.9625,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "229": {
   "issues": {
    "27": [
     -0.69,
     1
    ],
    "28": [
     0,
     1
    ],
    "29": [
     -0.42,
     1
    ],
    "30": [
     0.44,
     1
    ],
    "31": [
     -0.99,
     1
    ]
   },
   "mods": {
    "77": 2.88,
    "78": 2.55,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "230": {
   "issues": {
    "27": [
     -0.48,
     1
    ],
    "28": [
     -0.03,
     1
    ],
    "29": [
     -0.27,
     1
    ],
    "30": [
     0.13,
     1
    ],
    "31": [
     -0.46,
     1
    ]
   },
   "mods": {
    "77": 1.79,
    "78": 0.995,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  },
  "231": {
   "issues": {
    "27": [
     -0.81,
     1
    ],
    "28": [
     -0.71,
     1
    ],
    "29": [
     -0.81,
     1
    ],
    "30": [
     -0.46,
     1
    ],
    "31": [
     0.55,
     1
    ]
   },
   "mods": {
    "77": 1.1,
    "78": 0.925,
    "82": 1,
    "83": 0,
    "85": 1,
    "86": 1,
    "87": 1,
    "88": 1
   }
  }
 },
 "fx": {
  "3493": [
   [
    "S",
    77,
    212,
    -0.045
   ],
   [
    "S",
    77,
    202,
    -0.02
   ],
   [
    "G",
    77,
    0,
    -0.015
   ],
   [
    "S",
    77,
    181,
    0.05
   ],
   [
    "S",
    77,
    184,
    0.05
   ],
   [
    "S",
    77,
    204,
    0.05
   ],
   [
    "S",
    77,
    198,
    0.06
   ],
   [
    "S",
    77,
    190,
    0.05
   ],
   [
    "S",
    77,
    220,
    0.06
   ],
   [
    "S",
    77,
    213,
    0.05
   ],
   [
    "S",
    77,
    223,
    0.05
   ],
   [
    "S",
    77,
    222,
    0.05
   ],
   [
    "S",
    77,
    226,
    0.05
   ],
   [
    "G",
    78,
    0,
    0.001
   ],
   [
    "G",
    83,
    0,
    -0.7
   ]
  ],
  "3494": [
   [
    "G",
    77,
    0,
    0.02
   ],
   [
    "G",
    78,
    0,
    0.008
   ]
  ],
  "3503": [
   [
    "G",
    77,
    0,
    0.005
   ]
  ],
  "3405": [
   [
    "G",
    77,
    0,
    -0.055
   ],
   [
    "G",
    78,
    0,
    0.03
   ],
   [
    "G",
    83,
    0,
    -0.85
   ]
  ],
  "3406": [
   [
    "G",
    77,
    0,
    0.035
   ]
  ],
  "3407": [
   [
    "G",
    77,
    0,
    -0.05
   ],
   [
    "G",
    78,
    0,
    0.00525
   ]
  ],
  "3393": [
   [
    "G",
    77,
    0,
    -0.08
   ],
   [
    "S",
    77,
    184,
    0.9
   ],
   [
    "S",
    77,
    189,
    0.9
   ],
   [
    "S",
    77,
    190,
    0.9
   ],
   [
    "S",
    77,
    198,
    0.9
   ],
   [
    "S",
    77,
    220,
    0.9
   ],
   [
    "S",
    77,
    223,
    0.6
   ],
   [
    "S",
    77,
    213,
    0.6
   ],
   [
    "S",
    77,
    226,
    0.3
   ],
   [
    "S",
    77,
    204,
    0.9
   ],
   [
    "S",
    77,
    222,
    0.39
   ],
   [
    "S",
    77,
    189,
    0.2
   ],
   [
    "G",
    78,
    0,
    0.008
   ],
   [
    "G",
    83,
    0,
    -10
   ]
  ],
  "3394": [
   [
    "G",
    77,
    0,
    -0.003
   ],
   [
    "G",
    78,
    0,
    0.0025
   ],
   [
    "S",
    83,
    181,
    0.08
   ],
   [
    "S",
    83,
    181,
    0.1
   ],
   [
    "S",
    83,
    204,
    0.1
   ],
   [
    "S",
    83,
    190,
    0.1
   ],
   [
    "S",
    83,
    198,
    0.1
   ]
  ],
  "3395": [
   [
    "G",
    77,
    0,
    0.001
   ],
   [
    "G",
    83,
    0,
    -0.1
   ]
  ],
  "3396": [
   [
    "G",
    77,
    0,
    0.0025
   ],
   [
    "G",
    78,
    0,
    -0.0015
   ]
  ],
  "900111": [
   [
    "G",
    77,
    0,
    -0.012
   ],
   [
    "S",
    77,
    189,
    -0.06
   ],
   [
    "S",
    77,
    183,
    -0.03
   ],
   [
    "S",
    77,
    218,
    -0.02
   ],
   [
    "S",
    78,
    189,
    0.03
   ]
  ],
  "900112": [
   [
    "G",
    77,
    0,
    -0.004
   ],
   [
    "S",
    77,
    189,
    -0.02
   ],
   [
    "S",
    77,
    223,
    0.01
   ]
  ],
  "900113": [
   [
    "G",
    77,
    0,
    0.01
   ],
   [
    "S",
    77,
    189,
    0.04
   ],
   [
    "S",
    77,
    218,
    0.02
   ],
   [
    "S",
    77,
    183,
    0.01
   ],
   [
    "S",
    77,
    223,
    -0.01
   ],
   [
    "S",
    77,
    204,
    -0.01
   ]
  ],
  "3310": [
   [
    "G",
    78,
    0,
    -0.0125
   ]
  ],
  "3311": [
   [
    "G",
    78,
    0,
    0.004
   ]
  ],
  "3312": [
   [
    "G",
    78,
    0,
    -0.001
   ]
  ],
  "900114": [
   [
    "G",
    77,
    0,
    0.002
   ],
   [
    "S",
    77,
    212,
    -0.04
   ],
   [
    "S",
    77,
    210,
    -0.01
   ],
   [
    "S",
    77,
    183,
    0.01
   ]
  ],
  "900115": [
   [
    "G",
    77,
    0,
    0.003
   ],
   [
    "S",
    77,
    212,
    0.03
   ],
   [
    "S",
    77,
    210,
    0.02
   ],
   [
    "S",
    77,
    187,
    0.01
   ],
   [
    "S",
    77,
    216,
    -0.01
   ]
  ],
  "900116": [
   [
    "S",
    77,
    212,
    -0.01
   ]
  ],
  "900117": [
   [
    "G",
    77,
    0,
    -0.004
   ],
   [
    "S",
    77,
    222,
    -0.08
   ],
   [
    "S",
    77,
    181,
    -0.03
   ],
   [
    "S",
    77,
    197,
    -0.03
   ],
   [
    "S",
    77,
    204,
    -0.02
   ],
   [
    "S",
    78,
    222,
    0.03
   ]
  ],
  "900118": [
   [
    "S",
    77,
    222,
    -0.01
   ],
   [
    "S",
    77,
    181,
    0.01
   ]
  ],
  "900119": [
   [
    "G",
    77,
    0,
    0.003
   ],
   [
    "S",
    77,
    222,
    0.05
   ],
   [
    "S",
    77,
    181,
    0.02
   ],
   [
    "S",
    77,
    197,
    0.02
   ]
  ],
  "900120": [
   [
    "G",
    77,
    0,
    -0.005
   ],
   [
    "S",
    77,
    195,
    -0.05
   ],
   [
    "S",
    77,
    196,
    -0.04
   ],
   [
    "S",
    77,
    207,
    -0.04
   ],
   [
    "S",
    77,
    214,
    -0.04
   ],
   [
    "S",
    77,
    221,
    -0.04
   ],
   [
    "S",
    77,
    203,
    -0.03
   ]
  ],
  "900121": [
   [
    "G",
    77,
    0,
    0.002
   ],
   [
    "S",
    77,
    195,
    0.02
   ],
   [
    "S",
    77,
    196,
    0.02
   ],
   [
    "S",
    77,
    207,
    0.01
   ],
   [
    "S",
    77,
    185,
    -0.02
   ],
   [
    "S",
    77,
    223,
    -0.01
   ]
  ],
  "900122": [
   [
    "S",
    77,
    195,
    0.01
   ],
   [
    "S",
    77,
    207,
    0.01
   ]
  ],
  "3330": [
   [
    "G",
    78,
    0,
    0.004
   ],
   [
    "S",
    78,
    215,
    0.005
   ]
  ],
  "3331": [
   [
    "S",
    77,
    223,
    0.005
   ],
   [
    "S",
    77,
    181,
    0.005
   ],
   [
    "G",
    77,
    0,
    0.0075
   ],
   [
    "G",
    78,
    0,
    -0.00055
   ]
  ],
  "3332": [
   [
    "G",
    77,
    0,
    0.005
   ],
   [
    "G",
    78,
    0,
    -0.007
   ]
  ],
  "3333": [
   [
    "G",
    77,
    0,
    0.0255
   ],
   [
    "G",
    78,
    0,
    -0.00125
   ],
   [
    "S",
    77,
    223,
    0.0125
   ],
   [
    "S",
    77,
    182,
    -0.005
   ],
   [
    "S",
    77,
    218,
    0.0001
   ]
  ],
  "3334": [
   [
    "G",
    78,
    0,
    0.008
   ]
  ],
  "3335": [
   [
    "G",
    78,
    0,
    -0.007
   ]
  ],
  "3336": [
   [
    "G",
    77,
    0,
    -0.0625
   ],
   [
    "S",
    77,
    225,
    -0.79
   ],
   [
    "S",
    77,
    199,
    -0.8
   ],
   [
    "S",
    77,
    209,
    -0.8
   ],
   [
    "G",
    78,
    0,
    0.0035
   ]
  ],
  "3318": [
   [
    "G",
    77,
    0,
    -0.015
   ],
   [
    "G",
    78,
    0,
    0.115
   ],
   [
    "G",
    78,
    0,
    0.0003
   ]
  ],
  "3319": [
   [
    "G",
    78,
    0,
    -0.008
   ],
   [
    "G",
    83,
    0,
    0.5
   ]
  ],
  "3320": [
   [
    "G",
    77,
    0,
    -0.0045
   ],
   [
    "G",
    83,
    0,
    0.19
   ]
  ],
  "3321": [
   [
    "S",
    77,
    218,
    -0.65
   ],
   [
    "S",
    77,
    202,
    -0.65
   ],
   [
    "S",
    77,
    212,
    -0.66
   ],
   [
    "G",
    77,
    0,
    0.04
   ],
   [
    "G",
    78,
    0,
    -0.0075
   ],
   [
    "G",
    83,
    0,
    -1
   ]
  ],
  "900123": [
   [
    "G",
    77,
    0,
    0.006
   ],
   [
    "S",
    77,
    185,
    -0.02
   ],
   [
    "S",
    77,
    223,
    -0.02
   ],
   [
    "S",
    77,
    212,
    0.02
   ],
   [
    "S",
    77,
    218,
    0.02
   ],
   [
    "S",
    77,
    215,
    0.02
   ],
   [
    "S",
    77,
    210,
    0.01
   ]
  ],
  "900124": [
   [
    "G",
    77,
    0,
    0.002
   ],
   [
    "S",
    77,
    215,
    0.01
   ]
  ],
  "900125": [
   [
    "G",
    77,
    0,
    -0.005
   ],
   [
    "S",
    77,
    185,
    0.02
   ],
   [
    "S",
    77,
    223,
    0.02
   ],
   [
    "S",
    77,
    183,
    0.01
   ],
   [
    "S",
    77,
    218,
    -0.02
   ],
   [
    "S",
    77,
    212,
    -0.02
   ],
   [
    "S",
    77,
    215,
    -0.02
   ],
   [
    "S",
    77,
    193,
    -0.01
   ]
  ],
  "3322": [
   [
    "G",
    78,
    0,
    0.007
   ],
   [
    "G",
    77,
    0,
    0.0125
   ]
  ],
  "3323": [
   [
    "G",
    77,
    0,
    -0.015
   ],
   [
    "G",
    78,
    0,
    0.003
   ]
  ],
  "3324": [
   [
    "G",
    77,
    0,
    -0.015
   ],
   [
    "G",
    78,
    0,
    0.0035
   ]
  ],
  "3325": [
   [
    "S",
    83,
    223,
    1
   ],
   [
    "S",
    83,
    189,
    1.5
   ],
   [
    "G",
    78,
    0,
    0.0125
   ]
  ],
  "900126": [
   [
    "G",
    77,
    0,
    -0.008
   ],
   [
    "S",
    77,
    212,
    -0.02
   ],
   [
    "S",
    77,
    185,
    -0.02
   ],
   [
    "S",
    77,
    201,
    -0.02
   ],
   [
    "S",
    77,
    223,
    0.01
   ],
   [
    "S",
    77,
    220,
    0.01
   ]
  ],
  "900127": [
   [
    "G",
    77,
    0,
    0.003
   ],
   [
    "S",
    77,
    215,
    0.01
   ],
   [
    "S",
    77,
    218,
    0.01
   ]
  ],
  "900128": [
   [
    "G",
    77,
    0,
    0.005
   ],
   [
    "S",
    77,
    212,
    0.02
   ],
   [
    "S",
    77,
    185,
    0.02
   ],
   [
    "S",
    77,
    193,
    0.01
   ],
   [
    "S",
    77,
    223,
    -0.01
   ],
   [
    "S",
    77,
    220,
    -0.01
   ]
  ],
  "3326": [
   [
    "G",
    77,
    0,
    -0.007
   ],
   [
    "S",
    77,
    193,
    -0.0125
   ],
   [
    "S",
    77,
    202,
    -0.035
   ],
   [
    "S",
    77,
    212,
    -0.015
   ],
   [
    "S",
    78,
    218,
    -0.015
   ]
  ],
  "3327": [
   [
    "G",
    78,
    0,
    -0.0125
   ]
  ],
  "3328": [
   [
    "G",
    77,
    0,
    0.1
   ],
   [
    "S",
    83,
    181,
    26
   ],
   [
    "S",
    83,
    184,
    10
   ],
   [
    "S",
    83,
    190,
    10
   ],
   [
    "S",
    83,
    204,
    21.99
   ],
   [
    "S",
    83,
    198,
    10
   ],
   [
    "S",
    83,
    220,
    10
   ],
   [
    "S",
    83,
    223,
    1
   ],
   [
    "S",
    83,
    222,
    2.5
   ],
   [
    "S",
    83,
    213,
    10
   ]
  ],
  "3329": [
   [
    "G",
    77,
    0,
    0.00125
   ],
   [
    "G",
    78,
    0,
    -8e-05
   ]
  ],
  "3571": [
   [
    "G",
    77,
    0,
    0.005
   ],
   [
    "G",
    78,
    0,
    -0.005
   ]
  ],
  "3572": [
   [
    "G",
    77,
    0,
    -0.005
   ],
   [
    "G",
    78,
    0,
    0.005
   ]
  ],
  "900129": [
   [
    "G",
    77,
    0,
    -0.004
   ],
   [
    "S",
    77,
    189,
    0.06
   ],
   [
    "S",
    77,
    223,
    0.02
   ],
   [
    "S",
    77,
    212,
    -0.03
   ],
   [
    "S",
    77,
    201,
    -0.03
   ],
   [
    "S",
    77,
    185,
    -0.02
   ],
   [
    "S",
    78,
    212,
    0.02
   ]
  ],
  "900130": [
   [
    "G",
    77,
    0,
    0.012
   ],
   [
    "S",
    77,
    189,
    0.04
   ],
   [
    "S",
    77,
    215,
    0.02
   ],
   [
    "S",
    77,
    218,
    0.02
   ],
   [
    "S",
    77,
    210,
    0.01
   ]
  ],
  "900131": [
   [
    "G",
    77,
    0,
    -0.006
   ],
   [
    "S",
    77,
    189,
    -0.06
   ],
   [
    "S",
    77,
    223,
    -0.02
   ],
   [
    "S",
    77,
    212,
    0.01
   ],
   [
    "S",
    78,
    189,
    0.02
   ]
  ],
  "3341": [
   [
    "G",
    77,
    0,
    -0.0125
   ],
   [
    "G",
    78,
    0,
    -0.005
   ]
  ],
  "3342": [
   [
    "S",
    77,
    215,
    0.5
   ],
   [
    "S",
    77,
    193,
    0.4
   ],
   [
    "G",
    83,
    0,
    2
   ]
  ],
  "3343": [
   [
    "G",
    77,
    0,
    -0.0075
   ]
  ],
  "3504": [
   [
    "G",
    77,
    0,
    0.0085
   ],
   [
    "G",
    78,
    0,
    -0.001
   ]
  ],
  "3314": [
   [
    "G",
    78,
    0,
    0.0145
   ],
   [
    "G",
    83,
    0,
    -0.2
   ]
  ],
  "3315": [
   [
    "G",
    78,
    0,
    -0.0025
   ]
  ],
  "3316": [
   [
    "G",
    77,
    0,
    -0.08
   ]
  ],
  "3317": [
   [
    "S",
    77,
    185,
    0.3
   ],
   [
    "G",
    77,
    0,
    0.01
   ],
   [
    "G",
    78,
    0,
    -2e-05
   ],
   [
    "S",
    83,
    181,
    9
   ],
   [
    "S",
    83,
    204,
    9
   ],
   [
    "S",
    83,
    184,
    4
   ],
   [
    "G",
    83,
    0,
    0.59
   ],
   [
    "S",
    83,
    223,
    1
   ],
   [
    "S",
    83,
    190,
    4
   ],
   [
    "S",
    83,
    213,
    1
   ],
   [
    "S",
    83,
    189,
    1
   ],
   [
    "S",
    83,
    222,
    1
   ],
   [
    "S",
    83,
    220,
    1
   ],
   [
    "S",
    83,
    198,
    3
   ]
  ],
  "3337": [
   [
    "G",
    77,
    0,
    -0.015
   ],
   [
    "G",
    78,
    0,
    0.002
   ]
  ],
  "3338": [
   [
    "G",
    77,
    0,
    0.0035
   ],
   [
    "G",
    78,
    0,
    -0.0001
   ]
  ],
  "3339": [
   [
    "G",
    77,
    0,
    -0.021
   ]
  ],
  "3340": [
   [
    "G",
    78,
    0,
    0.0035
   ]
  ],
  "3381": [
   [
    "G",
    77,
    0,
    -0.0013
   ],
   [
    "G",
    78,
    0,
    0.0013
   ]
  ],
  "3382": [
   [
    "S",
    83,
    181,
    8
   ],
   [
    "G",
    78,
    0,
    -0.0125
   ],
   [
    "S",
    83,
    184,
    8
   ],
   [
    "S",
    83,
    222,
    8
   ],
   [
    "S",
    83,
    223,
    8
   ],
   [
    "S",
    83,
    220,
    8
   ],
   [
    "S",
    83,
    204,
    9.01
   ],
   [
    "S",
    83,
    213,
    8
   ],
   [
    "S",
    83,
    189,
    8
   ],
   [
    "S",
    83,
    198,
    9
   ],
   [
    "S",
    83,
    181,
    9
   ]
  ],
  "3383": [
   [
    "G",
    77,
    0,
    0.0025
   ],
   [
    "G",
    78,
    0,
    -0.004
   ]
  ],
  "3562": [
   [
    "G",
    77,
    0,
    0.0035
   ]
  ],
  "3563": [
   [
    "G",
    77,
    0,
    0.006
   ]
  ],
  "3564": [
   [
    "G",
    77,
    0,
    -0.006
   ]
  ],
  "3565": [
   [
    "G",
    77,
    0,
    -0.008
   ]
  ],
  "3347": [
   [
    "G",
    77,
    0,
    -0.0125
   ],
   [
    "G",
    78,
    0,
    0.008
   ],
   [
    "S",
    77,
    193,
    -0.062
   ],
   [
    "S",
    77,
    193,
    -0.062
   ]
  ],
  "3348": [
   [
    "G",
    77,
    0,
    0.004
   ],
   [
    "G",
    78,
    0,
    -0.015
   ],
   [
    "S",
    77,
    215,
    0.025
   ],
   [
    "S",
    77,
    218,
    0.025
   ],
   [
    "S",
    77,
    197,
    0.09
   ]
  ],
  "3349": [
   [
    "G",
    78,
    0,
    -0.0075
   ]
  ],
  "3350": [
   [
    "G",
    77,
    0,
    -0.1
   ],
   [
    "S",
    77,
    190,
    -0.01
   ],
   [
    "S",
    77,
    192,
    -0.01
   ],
   [
    "S",
    77,
    194,
    -0.01
   ],
   [
    "S",
    77,
    196,
    -0.01
   ],
   [
    "S",
    77,
    196,
    -0.01
   ],
   [
    "S",
    77,
    197,
    -0.01
   ],
   [
    "S",
    77,
    198,
    -0.01
   ],
   [
    "S",
    77,
    204,
    -0.0333
   ],
   [
    "S",
    77,
    205,
    -0.0333
   ],
   [
    "S",
    77,
    206,
    -0.0333
   ],
   [
    "S",
    77,
    207,
    -0.0333
   ],
   [
    "S",
    77,
    207,
    -0.0333
   ],
   [
    "S",
    77,
    208,
    -0.0333
   ],
   [
    "S",
    77,
    211,
    -0.0333
   ],
   [
    "S",
    77,
    213,
    -0.0333
   ],
   [
    "S",
    77,
    214,
    -0.0333
   ],
   [
    "S",
    77,
    216,
    -0.0333
   ],
   [
    "S",
    77,
    220,
    -0.0333
   ],
   [
    "S",
    77,
    221,
    -0.0333
   ],
   [
    "S",
    77,
    222,
    -0.0333
   ],
   [
    "S",
    77,
    223,
    -0.0333
   ],
   [
    "S",
    77,
    224,
    -0.0333
   ],
   [
    "S",
    77,
    225,
    -0.0333
   ],
   [
    "S",
    77,
    226,
    -0.0333
   ],
   [
    "G",
    78,
    0,
    0.1
   ]
  ],
  "3480": [
   [
    "G",
    77,
    0,
    0.003
   ]
  ],
  "3425": [
   [
    "G",
    78,
    0,
    0.00555
   ],
   [
    "G",
    77,
    0,
    -0.01
   ]
  ],
  "3426": [
   [
    "G",
    78,
    0,
    -0.004
   ],
   [
    "G",
    77,
    0,
    0.0015
   ]
  ],
  "3567": [
   [
    "G",
    78,
    0,
    0.006
   ]
  ],
  "3568": [
   [
    "G",
    78,
    0,
    -0.008
   ]
  ],
  "3569": [
   [
    "G",
    78,
    0,
    0.007
   ]
  ],
  "3570": [
   [
    "G",
    77,
    0,
    0.003
   ],
   [
    "G",
    78,
    0,
    -0.004
   ]
  ],
  "3374": [
   [
    "G",
    78,
    0,
    -0.0125
   ]
  ],
  "3375": [
   [
    "G",
    77,
    0,
    0.0035
   ],
   [
    "G",
    78,
    0,
    -0.0125
   ]
  ],
  "3376": [
   [
    "G",
    77,
    0,
    0.003
   ]
  ],
  "3377": [
   [
    "G",
    77,
    0,
    0.05
   ],
   [
    "G",
    78,
    0,
    0.04
   ],
   [
    "S",
    77,
    189,
    0.005
   ]
  ],
  "3420": [
   [
    "G",
    77,
    0,
    0.17
   ]
  ],
  "3355": [
   [
    "G",
    77,
    0,
    0.09
   ],
   [
    "G",
    78,
    0,
    -0.0125
   ]
  ],
  "3357": [
   [
    "G",
    78,
    0,
    0.1
   ],
   [
    "G",
    77,
    0,
    -0.0125
   ]
  ],
  "3358": [
   [
    "G",
    77,
    0,
    -0.0125
   ],
   [
    "G",
    78,
    0,
    0.0125
   ]
  ],
  "3474": [
   [
    "G",
    77,
    0,
    0.0015
   ],
   [
    "G",
    78,
    0,
    -0.00015
   ]
  ],
  "3475": [
   [
    "G",
    77,
    0,
    -0.00025
   ]
  ],
  "3476": [
   [
    "G",
    77,
    0,
    -0.002
   ],
   [
    "G",
    78,
    0,
    0.0075
   ]
  ],
  "3477": [
   [
    "G",
    77,
    0,
    0.018
   ]
  ],
  "3363": [
   [
    "S",
    77,
    193,
    0.0115
   ],
   [
    "S",
    78,
    194,
    0.01
   ],
   [
    "S",
    78,
    215,
    0.01
   ]
  ],
  "3364": [
   [
    "S",
    77,
    185,
    0.016
   ]
  ],
  "3365": [
   [
    "S",
    77,
    211,
    0.02
   ]
  ],
  "3505": [
   [
    "S",
    77,
    189,
    0.032
   ]
  ],
  "3506": [
   [
    "G",
    78,
    0,
    0.01
   ]
  ],
  "3507": [
   [
    "G",
    77,
    0,
    -0.0025
   ]
  ],
  "3508": [
   [
    "S",
    78,
    185,
    0.0015
   ],
   [
    "S",
    78,
    211,
    0.0025
   ]
  ],
  "3509": [
   [
    "G",
    78,
    0,
    0.0125
   ]
  ],
  "3510": [
   [
    "G",
    78,
    0,
    0.001
   ],
   [
    "S",
    77,
    223,
    0.0045
   ]
  ],
  "3511": [
   [
    "G",
    77,
    0,
    -0.0007
   ],
   [
    "G",
    78,
    0,
    0.002
   ]
  ],
  "3512": [
   [
    "G",
    78,
    0,
    0.00125
   ]
  ],
  "3513": [
   [
    "G",
    78,
    0,
    -0.0225
   ],
   [
    "G",
    77,
    0,
    0
   ],
   [
    "S",
    78,
    215,
    0.0125
   ],
   [
    "S",
    78,
    185,
    0.0125
   ],
   [
    "S",
    78,
    218,
    0.007
   ],
   [
    "S",
    78,
    217,
    0.007
   ],
   [
    "S",
    78,
    230,
    0.007
   ],
   [
    "S",
    78,
    215,
    0.007
   ]
  ],
  "3514": [
   [
    "G",
    77,
    0,
    0.085
   ]
  ],
  "3515": [
   [
    "G",
    77,
    0,
    -0.001
   ],
   [
    "G",
    78,
    0,
    0.0025
   ]
  ],
  "3516": [
   [
    "G",
    78,
    0,
    0.015
   ],
   [
    "G",
    77,
    0,
    -0.011
   ]
  ],
  "3517": [
   [
    "G",
    78,
    0,
    -0.0025
   ],
   [
    "G",
    77,
    0,
    0.005
   ]
  ],
  "3518": [
   [
    "G",
    78,
    0,
    0.0125
   ],
   [
    "G",
    77,
    0,
    0.025
   ]
  ],
  "3519": [
   [
    "G",
    78,
    0,
    0.005
   ]
  ],
  "3520": [
   [
    "G",
    78,
    0,
    0.001
   ]
  ],
  "3521": [
   [
    "G",
    77,
    0,
    0.002
   ]
  ],
  "3523": [
   [
    "G",
    78,
    0,
    0.01
   ]
  ],
  "3525": [
   [
    "S",
    78,
    218,
    0.01
   ],
   [
    "S",
    78,
    199,
    0.01
   ],
   [
    "S",
    78,
    229,
    0.01
   ]
  ],
  "3561": [
   [
    "G",
    77,
    0,
    0.002
   ],
   [
    "S",
    78,
    223,
    -0.004
   ],
   [
    "S",
    78,
    212,
    0.004
   ],
   [
    "S",
    78,
    209,
    0.004
   ],
   [
    "S",
    78,
    215,
    0.004
   ],
   [
    "S",
    78,
    230,
    0.004
   ],
   [
    "S",
    78,
    218,
    0.004
   ],
   [
    "S",
    77,
    205,
    0.004
   ]
  ],
  "3526": [
   [
    "S",
    78,
    185,
    0.01
   ],
   [
    "S",
    78,
    227,
    0.01
   ],
   [
    "S",
    78,
    217,
    0.01
   ],
   [
    "S",
    78,
    208,
    0.01
   ]
  ],
  "900211": [
   [
    "G",
    78,
    0,
    0.004
   ],
   [
    "S",
    78,
    216,
    0.04
   ],
   [
    "S",
    78,
    196,
    0.02
   ],
   [
    "S",
    78,
    211,
    0.02
   ],
   [
    "S",
    78,
    183,
    0.01
   ]
  ],
  "3527": [
   [
    "G",
    78,
    0,
    -0.0012
   ],
   [
    "S",
    78,
    223,
    0.01
   ],
   [
    "S",
    78,
    189,
    0.01
   ]
  ],
  "3528": [
   [
    "G",
    83,
    0,
    2
   ]
  ],
  "3529": [
   [
    "G",
    78,
    0,
    -0.03
   ],
   [
    "S",
    78,
    181,
    -3
   ],
   [
    "S",
    78,
    184,
    -3
   ],
   [
    "S",
    78,
    198,
    -3
   ],
   [
    "S",
    78,
    204,
    -3
   ],
   [
    "S",
    78,
    190,
    -3
   ],
   [
    "S",
    78,
    220,
    -3
   ],
   [
    "S",
    78,
    223,
    -0.03
   ]
  ],
  "3530": [
   [
    "G",
    78,
    0,
    -0.1
   ],
   [
    "S",
    78,
    185,
    0.01
   ],
   [
    "S",
    78,
    212,
    0.01
   ]
  ],
  "3531": [
   [
    "G",
    77,
    0,
    -0.00125
   ],
   [
    "G",
    78,
    0,
    0.001
   ],
   [
    "S",
    78,
    189,
    0.01
   ],
   [
    "S",
    78,
    223,
    0.01
   ]
  ],
  "3532": [
   [
    "G",
    78,
    0,
    -0.25
   ]
  ],
  "3578": [
   [
    "G",
    77,
    0,
    0.006
   ],
   [
    "G",
    78,
    0,
    -0.006
   ]
  ],
  "3579": [
   [
    "G",
    78,
    0,
    0.007
   ]
  ],
  "3580": [
   [
    "G",
    77,
    0,
    0.002
   ],
   [
    "G",
    78,
    0,
    -0.002
   ]
  ],
  "3533": [
   [
    "G",
    78,
    0,
    0.00225
   ],
   [
    "S",
    78,
    202,
    0.01
   ],
   [
    "S",
    78,
    215,
    0.01
   ],
   [
    "S",
    78,
    218,
    0.01
   ],
   [
    "S",
    78,
    230,
    0.01
   ]
  ],
  "3534": [
   [
    "G",
    78,
    0,
    0.001
   ],
   [
    "S",
    78,
    189,
    0.01
   ]
  ],
  "3535": [
   [
    "G",
    78,
    0,
    -0.15
   ]
  ],
  "3536": [
   [
    "G",
    78,
    0,
    -0.0125
   ],
   [
    "S",
    78,
    202,
    0.01
   ],
   [
    "S",
    78,
    193,
    0.01
   ],
   [
    "S",
    78,
    218,
    0.01
   ],
   [
    "S",
    78,
    230,
    0.01
   ],
   [
    "S",
    78,
    215,
    0.01
   ]
  ],
  "900212": [
   [
    "G",
    78,
    0,
    0.004
   ],
   [
    "S",
    78,
    197,
    0.03
   ],
   [
    "S",
    78,
    229,
    0.03
   ],
   [
    "S",
    78,
    221,
    0.02
   ],
   [
    "S",
    78,
    204,
    0.01
   ],
   [
    "S",
    78,
    215,
    -0.01
   ],
   [
    "S",
    78,
    193,
    -0.01
   ]
  ],
  "900213": [
   [
    "G",
    78,
    0,
    0.002
   ],
   [
    "S",
    78,
    229,
    0.04
   ],
   [
    "S",
    78,
    197,
    0.03
   ],
   [
    "S",
    78,
    218,
    0.01
   ]
  ],
  "900214": [
   [
    "S",
    78,
    215,
    0.01
   ],
   [
    "S",
    78,
    210,
    0.01
   ],
   [
    "S",
    78,
    229,
    -0.01
   ]
  ],
  "3585": [
   [
    "G",
    78,
    0,
    0.005
   ]
  ],
  "3586": [
   [
    "G",
    78,
    0,
    -0.008
   ]
  ],
  "3587": [
   [
    "G",
    77,
    0,
    0.0015
   ],
   [
    "G",
    78,
    0,
    -0.001
   ]
  ],
  "3537": [
   [
    "G",
    78,
    0,
    -0.1
   ]
  ],
  "3538": [
   [
    "G",
    78,
    0,
    0.0125
   ]
  ],
  "3539": [
   [
    "G",
    78,
    0,
    0.001
   ]
  ],
  "3544": [
   [
    "G",
    78,
    0,
    -0.35
   ]
  ],
  "3545": [
   [
    "G",
    77,
    0,
    0
   ]
  ],
  "3582": [
   [
    "G",
    78,
    0,
    -0.0025
   ],
   [
    "G",
    77,
    0,
    0.0025
   ]
  ],
  "3583": [
   [
    "G",
    77,
    0,
    -0.008
   ],
   [
    "G",
    78,
    0,
    0.006
   ]
  ],
  "3584": [
   [
    "G",
    78,
    0,
    -0.01
   ]
  ],
  "3547": [
   [
    "G",
    77,
    0,
    0.00125
   ],
   [
    "G",
    78,
    0,
    -0.0025
   ]
  ],
  "3548": [
   [
    "G",
    78,
    0,
    0.005
   ],
   [
    "G",
    77,
    0,
    -0.005
   ]
  ],
  "3550": [
   [
    "G",
    77,
    0,
    -0.03
   ],
   [
    "G",
    78,
    0,
    -0.05
   ],
   [
    "G",
    83,
    0,
    0.09
   ]
  ],
  "3551": [
   [
    "G",
    78,
    0,
    0.001
   ],
   [
    "G",
    77,
    0,
    -0.001
   ]
  ],
  "3575": [
   [
    "G",
    78,
    0,
    0
   ]
  ],
  "3576": [
   [
    "G",
    78,
    0,
    -0.003
   ]
  ],
  "3577": [
   [
    "G",
    78,
    0,
    0.003
   ]
  ],
  "3552": [
   [
    "G",
    78,
    0,
    -0.00125
   ],
   [
    "G",
    77,
    0,
    0.0005
   ]
  ],
  "3553": [
   [
    "G",
    78,
    0,
    0.00125
   ]
  ],
  "3558": [
   [
    "G",
    78,
    0,
    -0.008
   ],
   [
    "G",
    77,
    0,
    0.008
   ]
  ],
  "3559": [
   [
    "G",
    77,
    0,
    -0.008
   ],
   [
    "G",
    78,
    0,
    0.008
   ]
  ],
  "3560": [
   [
    "G",
    78,
    0,
    0.008
   ]
  ],
  "900215": [
   [
    "G",
    78,
    0,
    -0.004
   ],
   [
    "S",
    78,
    212,
    0.03
   ],
   [
    "S",
    78,
    210,
    0.02
   ],
   [
    "S",
    78,
    201,
    0.02
   ],
   [
    "S",
    78,
    185,
    0.01
   ],
   [
    "S",
    78,
    223,
    -0.03
   ],
   [
    "S",
    78,
    206,
    -0.03
   ],
   [
    "S",
    78,
    218,
    -0.02
   ],
   [
    "S",
    78,
    229,
    -0.02
   ]
  ],
  "900216": [
   [
    "G",
    78,
    0,
    0.004
   ],
   [
    "S",
    78,
    212,
    0.01
   ],
   [
    "S",
    78,
    193,
    0.01
   ],
   [
    "S",
    78,
    210,
    0.01
   ]
  ],
  "900217": [
   [
    "G",
    78,
    0,
    -0.002
   ],
   [
    "S",
    78,
    206,
    0.01
   ],
   [
    "S",
    78,
    223,
    0.01
   ],
   [
    "S",
    78,
    212,
    -0.01
   ]
  ],
  "3540": [
   [
    "G",
    77,
    0,
    -0.1
   ],
   [
    "G",
    78,
    0,
    0.05
   ]
  ],
  "3541": [
   [
    "G",
    77,
    0,
    0.1
   ]
  ],
  "3543": [
   [
    "G",
    78,
    0,
    -0.05
   ]
  ],
  "3554": [
   [
    "G",
    78,
    0,
    -0.1
   ]
  ],
  "3555": [
   [
    "S",
    78,
    210,
    0.008
   ],
   [
    "S",
    78,
    218,
    0.008
   ],
   [
    "S",
    78,
    199,
    0.008
   ]
  ],
  "3556": [
   [
    "S",
    78,
    193,
    0.008
   ],
   [
    "S",
    78,
    194,
    0.008
   ],
   [
    "S",
    78,
    215,
    0.008
   ],
   [
    "S",
    78,
    230,
    0.008
   ],
   [
    "S",
    78,
    202,
    0.008
   ]
  ],
  "3557": [
   [
    "S",
    77,
    223,
    0.008
   ],
   [
    "S",
    77,
    185,
    0.008
   ],
   [
    "S",
    77,
    211,
    0.008
   ]
  ]
 }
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
  const CANDS = [77, 78, 83];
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
        // (sinon 0 % de voix, ex. Kennedy dans le Sud après « Selma »)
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
  // Les succès sont gérés par le moteur de succès du Code 1 (achievements.js)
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
  important_info = "// =====================================================================\n//  1968: GO WITH GOLDWATER  —  ENDINGS CODE\n//  (variables fournies par le moteur : out, totv, aa, quickstats)\n//  out = \"win\" | \"loss\" | \"tie\"   —   quickstats[0] = grands électeurs du joueur\n//  Fins : écrasante victoire (380+), victoire, courte défaite (200+),\n//         lourde défaite, et pas de majorité (la Chambre décide)\n// =====================================================================\nconst ENDINGS = {\n \"gw_landslide\": {\n  \"title\": \"A Landslide for Liberty\",\n  \"text\": \"<p>Camelback Inn, Phoenix. 11:40 PM Mountain Time.</p>\\n<p>Walter Cronkite has run out of adjectives. Mississippi, Ohio, California, even New Jersey: the map behind him is red from one ocean to the other, and somewhere in New York a man from NBC just said the word “realignment” on live television.</p>\\n<p>Four years ago they said I would start a nuclear war. They said I would bring back Jim Crow and send grandmothers to the poorhouse. Tonight the country looked at four years of Barry Goldwater and asked for four more, in the biggest Republican landslide since Harding.</p>\\n<p>Peggy finds me on the terrace, looking at the desert. “Well, cowboy,” she says. “Now what?” I light a cigarette. The New Deal coalition wasn't beaten tonight. It was buried. The next four years are mine, and if Kitchel is right, so is the next generation. That's what scares me.</p>\",\n  \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Group_of_Goldwater_Girls_at_1964_Republican_National_Convention_Platform_Committee.jpg?width=640\",\n  \"doc\": {\n   \"kind\": \"newspaper\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Lunar_base_concept_drawing_s78_23252.jpg\",\n   \"label\": \"The Houston Chronicle — July 20, 1988\",\n   \"title\": \"NINETEEN YEARS ON THE MOON: GOLDWATER STATION OPENS ITS THIRD DOME\",\n   \"text\": \"<p>MARE TRANQUILLITATIS (AP) — Nineteen years to the day after Neil Armstrong's first step, twelve American astronauts sat down to dinner tonight in the third pressurized dome of Goldwater Station, the first permanent human settlement beyond Earth.</p>\\n<p>The base is named for the former President who signed the Lunar Frontier Act in his second term, a law his successors left unfunded for a decade before Congress finally paid for it. It now houses a nuclear reactor, a hydroponic farm and the most expensive bowling alley in history. Its commander told reporters by radio that the crew “misses beer and nothing else.”</p>\\n<p>Moscow, whose own lunar program never recovered from the 1970s, called the station “a military outpost disguised as a laboratory.” Former President Goldwater, 79, reached at his home in Phoenix, said only: “Mars by the year 2000. I said it, and I meant it.”</p>\"\n  }\n },\n \"gw_win\": {\n  \"title\": \"Four More Years\",\n  \"text\": \"<p>Camelback Inn, Phoenix. 2:15 AM.</p>\\n<p>Ohio comes in at a quarter past two, and the ballroom downstairs goes up like a rocket. Dean Burch is crying. Kitchel is pretending he isn't. I sit on the edge of the bed in my shirtsleeves and let the television tell me I've been re-elected President of the United States.</p>\\n<p>It wasn't pretty. Bobby took the cities and the campuses and most of the Northeast, and half the country went to bed tonight afraid of me. But the other half came out, in the small towns and the new suburbs and the South, and they came out for me.</p>\\n<p>Vietnam is still there in the morning. So are the cities, and the kids who hate me, and the men in the Senate who will spend four years trying to stop me. Peggy turns off the set. “Get some sleep, Mr. President.” I don't. Somebody has to start on the second term.</p>\",\n  \"img\": \"https://media.newyorker.com/photos/590976e7019dfc3494ea2da3/master/w_2560%2Cc_limit/641003_r27973.jpg\",\n  \"doc\": {\n   \"kind\": \"report\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/US-Army-troops-taking-break-while-on-patrol-in-Vietnam-War.jpg\",\n   \"label\": \"Department of the Army — Combat After-Action Report\",\n   \"title\": \"AFTER-ACTION REPORT · 1ST BN, 7TH CAV · QUANG TRI PROVINCE · 14 MARCH 1970\",\n   \"text\": \"<p><b>1. SITUATION.</b> Following the presidential order expanding Operation Rolling Thunder into Cambodia, battalion conducted search-and-destroy operations along the Cambodian border, grid XT 4680, for the third consecutive month.</p>\\n<p><b>2. EXECUTION.</b> 0540H: Co. B inserted by UH-1D. 0712H: Contact with est. NVA company in bunker complex. Air strikes requested; 2 sorties B-52 delivered 0930H. 1105H: Objective secured. Enemy KIA (body count) 64. Friendly: 9 KIA, 21 WIA, 1 MIA.</p>\\n<p><b>3. COMMENTS.</b> Enemy continues to resupply via Laos and Cambodia despite interdiction. Morale adequate. Rotation home now 15 months per new directive. Men ask if the war will end before the 1972 election. This officer has no answer to give them.</p>\\n<p><b>4. RECOMMENDATION.</b> Additional troops.</p>\\n<p class=\\\"gg-doc-sign\\\">— Lt. Col. R. Hammond, Commanding</p>\"\n  }\n },\n \"gw_narrow\": {\n  \"title\": \"So Close\",\n  \"text\": \"<p>Camelback Inn, Phoenix. 6:05 AM.</p>\\n<p>It came down to Illinois, and Illinois came down to Cook County, where Mayor Daley's precincts counted late and counted well. By sunrise, Robert Kennedy is the President-elect, and I'm the first President turned out of office since Herbert Hoover.</p>\\n<p>Burch wants a recount. Half the lawyers in the Republican Party are already on planes to Chicago. I tell them to turn around. “I'm not going to tear this country apart over a few thousand votes in Chicago. We'd have done the same thing in Texas.”</p>\\n<p>I call Bobby at seven. He's gracious; he can afford to be. Then I drive out into the desert alone, the way I did as a boy, and watch the sun come up over the Superstitions. Half of America stood with me. It just wasn't the right half.</p>\",\n  \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Presidentsverkiezingen_in_Amerika%2C_Barry_Goldwater_%28kop_zonder_bril%2C_Bestanddeelnr_917-0873.jpg?width=640\",\n  \"doc\": {\n   \"kind\": \"postcard\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Vista_da_Praia_de_Copacabana,_Acervo_do_Instituto_Moreira_Salles.jpg\",\n   \"label\": \"Postcard · Rio de Janeiro · February 1969\",\n   \"title\": \"Greetings from Copacabana!\",\n   \"text\": \"<p>Denison —</p>\\n<p>Peggy made me promise not to read a newspaper for two weeks, so naturally I've read every one in English I could find. The Brazilians think I'm Kirk Douglas. I don't correct them.</p>\\n<p>Flew a little Cessna up the coast to Cabo Frio yesterday. Best day I've had since November. The water here is the color of a campaign button, and nobody has asked me about Vietnam once.</p>\\n<p>Peggy says hello and says I'm getting fat. Tell Burch I've stopped smoking. Don't tell him I've started again.</p>\\n<p>See you in Phoenix. Tell the boys 1972 is a long way off. Tell them I'm thinking about it anyway.</p>\\n<p class=\\\"gg-doc-sign\\\">— Barry</p>\"\n  }\n },\n \"gw_crushed\": {\n  \"title\": \"The Revolution Is Over\",\n  \"text\": \"<p>Camelback Inn, Phoenix. 9:30 PM.</p>\\n<p>The networks call it before the polls close in California. They don't even wait for Arizona.</p>\\n<p>The map behind Cronkite is blue in places that haven't voted Democratic since Roosevelt. The economy, the war, the cities, the kids: all of it came due at once, and the bill had my name on it.</p>\\n<p>I go downstairs and give the shortest speech of my life. No grand words. I thank them, I tell them I love them, and I tell them the ideas will outlive the man. Some of them believe it. Afterward the ballroom empties out, and a janitor starts stacking chairs while I'm still standing there. Peggy takes my hand. “Let's go home, Barry.” For the first time in four years, home sounds like a good idea.</p>\",\n  \"img\": \"https://libraries.uta.edu/ettahulme/sites/ettahulme/files/styles/max_325x325/public/2020-08/20104462.jpg?itok=4fRSMGMS\",\n  \"doc\": {\n   \"kind\": \"advert\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/IZH_2125_Combi_(7915541548).jpg\",\n   \"label\": \"Advertisement · Al-Ahram, Cairo · 2014 (translated from the Arabic)\",\n   \"title\": \"THE NEW MOSKVICH “NIL” — BUILT BY BROTHERS, FOR BROTHERS\",\n   \"text\": \"<p>From the factories of Helwan, in friendship with the workers of Moscow: the <b>Moskvich Nil 2014</b>, the car of the United Arab Republic.</p>\\n<p>✦ 1.8-litre Soviet engine, tested from Damascus to Aswan<br>✦ Air conditioning, now standard in every governorate<br>✦ Five years' warranty from the Ministry of Industry<br>✦ Delivery in only 14 months!</p>\\n<p>Fifty years ago, the Americans said the Arab nation would never build its own future. Their President told them we would fall. Today, the Canal is ours, the High Dam is ours, and so is the road.</p>\\n<p class=\\\"gg-doc-sign\\\">MOSKVICH — UAR. Sixty years of Arab-Soviet friendship. 1956 – 2016.</p>\"\n  }\n },\n \"rfk_landslide\": {\n  \"title\": \"The Torch Is Passed Again\",\n  \"text\": \"<p>The Ambassador Hotel, Los Angeles. 11:55 PM.</p>\\n<p>East Los Angeles, the hollows of West Virginia, the steel towns of Ohio, the South Side of Chicago: they all came out. Black and white, farmworkers and steelworkers, the kids who marched against the war and the men who fought in it. The coalition everyone told me was impossible just delivered the biggest Democratic landslide since Franklin Roosevelt.</p>\\n<p>The ballroom is so loud I can't hear myself. I climb onto a table, hair in my eyes, and try to quote Aeschylus to a crowd that is chanting my name too loud to listen. Ethel is laughing. Cesar is crying. Somebody hands me the phone, and it's Barry Goldwater, conceding like a gentleman.</p>\\n<p>For the first time since Dallas, a Kennedy is going back to the White House. On the way out, I take the long way, through the kitchen. I want to shake the hands of the busboys before I go. This time, I'm going to finish the job.</p>\",\n  \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Robert_Kennedy_CORE_rally_speech2.jpg?width=640\",\n  \"doc\": {\n   \"kind\": \"brochure\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/2018_Skyscrapers_of_west_Shinjuku.jpg\",\n   \"label\": \"Press release · Obayashi Corporation, Tokyo · 1989\",\n   \"title\": \"SKY CITY 1000: A VERTICAL CITY FOR THE PACIFIC CENTURY\",\n   \"text\": \"<p>Obayashi Corporation is proud to announce the final design of <b>Sky City 1000</b>: one kilometre tall, fourteen “space plateaus,” homes for 36,000 residents and offices for 100,000 more, rising from Tokyo Bay by the year 2000.</p>\\n<p>The project is made possible by the Pacific Partnership Accords of 1971, which opened American and Japanese markets to one another under President Kennedy, and by twenty years of peace in Asia that followed the end of the Vietnam War.</p>\\n<p>At the ceremony, former Ambassador Edwin Reischauer read a message from President Kennedy's widow, Ethel: “Bobby always said that the measure of a nation was not what it destroyed, but what it dared to build.”</p>\\n<p class=\\\"gg-doc-sign\\\">Construction begins 1992. Completion estimated 2001.</p>\"\n  }\n },\n \"rfk_win\": {\n  \"title\": \"A New Hope\",\n  \"text\": \"<p>The Ambassador Hotel, Los Angeles. 3:20 AM.</p>\\n<p>California comes in last, and it comes in for us. Fred Dutton grabs me by both shoulders and doesn't say anything. He doesn't have to.</p>\\n<p>It wasn't a landslide. Half the country voted for Barry Goldwater today, and a lot of them think I'm going to hand the cities to the rioters and the war to Hanoi. I'll have to be their President too. That's the part nobody puts on a campaign button.</p>\\n<p>In my room, Ethel has fallen asleep with her shoes on. I sit at the window and write a list on hotel stationery: Vietnam. The Delta. Watts. Pine Ridge. Gary. I think about Jack, and what he would say. Then I tear the list up and start a new one. This one starts with “Day One.”</p>\",\n  \"img\": \"https://celebratecalifornia.library.ca.gov/uploads/2020/07/601px-Robert_Kennedy_in_Los_Angeles.jpg\",\n  \"doc\": {\n   \"kind\": \"report\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/US-Army-troops-taking-break-while-on-patrol-in-Vietnam-War.jpg\",\n   \"label\": \"Department of the Army — Final Patrol Report\",\n   \"title\": \"PATROL REPORT · CO. C, 2ND BN, 503RD INF · BINH DINH PROVINCE · 2 OCTOBER 1969\",\n   \"text\": \"<p><b>1. MISSION.</b> Final security patrol of LZ English prior to handover to ARVN 22nd Division per presidential withdrawal order (Phase III).</p>\\n<p><b>2. EXECUTION.</b> 0600H–1415H: Patrol route completed without contact. Two villages visited; medical team treated 41 civilians. Children followed the column for two kilometres asking for chocolate and whether the Americans were leaving. Told them yes.</p>\\n<p><b>3. EQUIPMENT.</b> All crew-served weapons inventoried for transfer. One M60 missing, presumed sold. Investigation not recommended.</p>\\n<p><b>4. COMMENTS.</b> Last patrol of this company in the Republic of Vietnam. 112 men of this company killed since 1965. Recommend their names be read aloud at the ceremony on Monday. Company boards C-141 at Cam Ranh, 0800H, 5 October.</p>\\n<p class=\\\"gg-doc-sign\\\">— Capt. J. Delgado, Commanding. Going home.</p>\"\n  }\n },\n \"rfk_narrow\": {\n  \"title\": \"What Might Have Been\",\n  \"text\": \"<p>The Ambassador Hotel, Los Angeles. 5:45 AM.</p>\\n<p>Ohio went red at three in the morning. Then Missouri. By sunrise the arithmetic is cruel: I came within a handful of states of the White House, and fell short. Barry Goldwater will have his second term.</p>\\n<p>I go down to the ballroom anyway. Most of them are still there, the volunteers, the farmworkers, the kids who cut their hair to knock on doors in Indiana. Some of them are asleep on the floor. I thank them in a voice that barely carries.</p>\\n<p>Then I say something I hadn't planned: “Some men see things as they are and say why. I dream things that never were, and say why not. I'm not done dreaming.” The applause goes on a long time. By lunchtime, the papers are already writing that 1972 has begun.</p>\",\n  \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Robert_F._Kennedy.jpg?width=640\",\n  \"doc\": {\n   \"kind\": \"newspaper\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Casspir_Sespir.jpg\",\n   \"label\": \"The Rand Daily Mail — Johannesburg · 17 June 1972 (final edition)\",\n   \"title\": \"ARMY TAKES POWER IN PRETORIA: “THE REPUBLIC WILL NOT SURRENDER”\",\n   \"text\": \"<p>JOHANNESBURG — Armoured vehicles of the South African Defence Force surrounded Parliament in Cape Town at dawn today, hours after Prime Minister John Vorster announced talks with “responsible African leaders” following a month of strikes in Durban and riots in Soweto.</p>\\n<p>General Magnus Malan, speaking on SABC radio, declared a state of national emergency, suspended Parliament and announced a “Government of National Defence” to “preserve the separate development of the nations of South Africa against communism and chaos.”</p>\\n<p>In Washington, a White House spokesman for President Goldwater said that the United States “does not interfere in the internal affairs of allied nations” and noted the new government's “firm anti-communist commitment.” Senator Robert Kennedy, who toured South Africa in 1966, called it “the darkest day for freedom in Africa since Sharpeville.”</p>\\n<p class=\\\"gg-doc-sign\\\">This newspaper has been ordered closed by the Ministry of Information, effective midnight.</p>\"\n  }\n },\n \"rfk_crushed\": {\n  \"title\": \"The Dream Deferred\",\n  \"text\": \"<p>The Ambassador Hotel, Los Angeles. 10:10 PM.</p>\\n<p>They call it early. Too early. The South went the way we knew it would, and then the Midwest went with it, and by the time the polls closed in California the only question left was how bad.</p>\\n<p>I don't give a long speech. I tell them that the war is still wrong, that the children in the Delta are still hungry, and that losing an election doesn't change either of those things. Then I go upstairs.</p>\\n<p>Ethel has the children in the suite. Kerry asks me if I lost. I tell her yes. She asks if I'm sad. I tell her I'm tired, which is true, and that we'll go to Hyannis Port tomorrow and sail, which is also true. Goldwater has four more years. So do the people I promised to help. I'm going to have to find another way to keep that promise.</p>\",\n  \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Kennedy_for_President_California_volunteer_card.jpg?width=640\",\n  \"doc\": {\n   \"kind\": \"newspaper\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Leffler_-_1968_Washington,_D.C._Martin_Luther_King,_Jr._riots.jpg\",\n   \"label\": \"The Detroit Free Press — August 4, 1983\",\n   \"title\": \"SIXTH NIGHT OF RIOTS: GUARD SEALS OFF FIVE CITIES\",\n   \"text\": \"<p>DETROIT — For the sixth straight night, smoke rose over Detroit, Cleveland, Newark, Miami and East St. Louis as National Guard troops enforced curfews under the Domestic Order Act of 1970, the law President Goldwater signed in his second term and three successors have kept on the books.</p>\\n<p>The violence began Friday, when police in Liberty City shot an unarmed 19-year-old. By Sunday, eleven cities had reported fires. Unemployment among young Black men in Detroit stands at 54 percent.</p>\\n<p>At a church on Twelfth Street, a gray-haired former Senator from New York spoke to two hundred people by candlelight. “Fifteen years ago I told this country that we could choose another way,” Robert Kennedy said. “We still can. We just have to want it more than we fear it.”</p>\"\n  }\n },\n \"tie\": {\n  \"title\": \"Deadlock\",\n  \"text\": \"<p>Nobody reached 270.</p>\\n<p>For the first time since 1824, the President of the United States will be chosen by the House of Representatives, one vote per state delegation, while the Senate picks the Vice President. Lawyers, lobbyists and recount teams are already boarding the same flights to Washington.</p>\\n<p>And in Montgomery, George Wallace is smiling. His electors are the only chips left on the table, and he has let it be known that they are for sale: an end to the federal registrars, an end to busing, a seat at the table. For six long weeks, the most powerful office in the world waits on a segregationist from Alabama.</p>\\n<p>Whoever finally takes the oath in January will take it in a country that watched its democracy jam, and will remember who held the key.</p>\",\n  \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/United_States_House_of_Representatives_chamber.jpg?width=640\",\n  \"doc\": {\n   \"kind\": \"diary\",\n   \"img\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Barricade_Paris_1871_by_Pierre-Ambrose_Richebourg.jpg\",\n   \"label\": \"Carnet d'un officier · Capitaine É. Lemaire, 2e Régiment de Dragons · Paris, December 1968 (translated from the French)\",\n   \"title\": \"Paris, 9 décembre 1968\",\n   \"text\": \"<p>Third week in the Latin Quarter. We hold the Boulevard Saint-Michel to the river; the Reds hold the Sorbonne and the Panthéon. Between us, sixty metres of paving stones and a dead horse no one dares to fetch.</p>\\n<p>Last night a boy of perhaps seventeen waved a white handkerchief from their barricade. He wanted to know whether the Americans would come. My sergeant laughed and told him the Americans do not even know who their President is. It is true. The radio says their Congress will vote in January.</p>\\n<p>General Massu speaks on the wireless every evening of “saving France.” I no longer know from whom. My brother is on the other side of the boulevard, in the Rue Soufflot. Maman writes to us both.</p>\\n<p>Snow tonight. The guns are quiet. I can hear them singing the Internationale across the street, and God forgive me, it is beautiful.</p>\\n<p class=\\\"gg-doc-sign\\\">— É.L.</p>\"\n  }\n }\n};\nconst CLIPS = [{\"ids\": [3405, 3337], \"paper\": \"The New York Times, 1970\", \"win\": \"ROLLING THUNDER REACHES CAMBODIA. Half a million men in Vietnam, the Paris talks rejected, and still no victory in sight.\", \"loss\": \"KENNEDY ORDERS BOMBING HALT. Last Marines leave Da Nang as Goldwater calls the withdrawal “a surrender signed in advance.”\"}, {\"ids\": [3407, 3340, 3339], \"paper\": \"TIME, 1970\", \"win\": \"THE PEACE NOBODY EXPECTED: How the cowboy from Arizona got out of Vietnam.\", \"loss\": \"Historians debate whether Goldwater's quiet withdrawal plan, abandoned in 1968, would have ended the war sooner.\"}, {\"ids\": [3393, 3311], \"paper\": \"The Atlanta Constitution, 1969\", \"win\": \"CIVIL RIGHTS ACT STRUCK DOWN IN PART. Sit-ins return to Greensboro; Martin Luther King's widow leads a march on Washington.\", \"loss\": \"President Kennedy signs the Voting Rights Restoration Act. In Phoenix, Goldwater declines to comment.\"}, {\"ids\": [3328, 3382], \"paper\": \"Jet, 1969\", \"win\": \"Goldwater's urban jobs program hires its 100,000th worker in Detroit. “Strange times,” says the Urban League.\", \"loss\": \"Jet names Barry Goldwater “the Republican who listened,” the first and last time it will do so.\"}, {\"ids\": [3326, 3381, 3341], \"paper\": \"Le Monde, 1969\", \"win\": \"L'AMÉRIQUE EN ÉTAT DE SIÈGE: three American cities still under federal curfew.\", \"loss\": \"Kennedy's Justice Department reopens the files on Detroit and Washington, 1967–68.\"}, {\"ids\": [3314, 3316], \"paper\": \"The Washington Post, 1971\", \"win\": \"THE GOLDWATER COURT: a five-to-four majority begins to unwind Brown v. Board.\", \"loss\": \"Justice Rehnquist writes his first dissent against the Kennedy administration. It will not be his last.\"}, {\"ids\": [3317], \"paper\": \"Ladies' Home Journal, 1969\", \"win\": \"Justice Shirley Hufstedler, the first woman on the Supreme Court, writes the opinion that ends the draft lottery.\", \"loss\": \"Justice Hufstedler, appointed by Goldwater, becomes the swing vote on the Kennedy Court.\"}, {\"ids\": [900129], \"paper\": \"The Miami Herald, 1969\", \"win\": \"FREE CUBA: Havana holds its first elections in twenty years. A street in the Vedado is named after Barry Goldwater.\", \"loss\": \"The Cuban invasion of 1967 still divides historians: liberation or the closest call since 1962?\"}, {\"ids\": [900130], \"paper\": \"Newsweek, 1969\", \"win\": \"Thirteen days, again: the blockade of 1967 is taught at West Point as “the Goldwater standard.”\", \"loss\": \"Even Goldwater's opponents concede that he handled the Cuban crisis of 1967 better than anyone expected.\"}, {\"ids\": [900131], \"paper\": \"National Review, 1969\", \"win\": \"Bill Buckley: “The President's secret deal on Turkey remains the great stain on an otherwise courageous presidency.”\", \"loss\": \"Buckley, on the Cuban deal of 1967: “He became Jack Kennedy, and then he lost to Bobby.”\"}, {\"ids\": [900117], \"paper\": \"The Knoxville News-Sentinel, 1970\", \"win\": \"Electric bills up 30% since the TVA sale. Tennessee votes Democratic for the first time in years.\", \"loss\": \"Kennedy's first act on energy: buy back the Tennessee Valley Authority.\"}, {\"ids\": [900111], \"paper\": \"The St. Petersburg Times, 1969\", \"win\": \"Voluntary Social Security passes the Senate by one vote. Florida's retirees march on Tallahassee.\", \"loss\": \"Florida remembered. Exit polls: Goldwater lost voters over 65 by 31 points.\"}, {\"ids\": [900123], \"paper\": \"The Wall Street Journal, 1969\", \"win\": \"With the Birchers gone, the conservative movement finds new respectability, and new suburbs.\", \"loss\": \"The Birch Society, exiled by Goldwater in 1966, now endorses George Wallace for 1972.\"}, {\"ids\": [3563], \"paper\": \"Le Figaro, 1970\", \"win\": \"General Massu, still in power in Lyon, receives an American ambassador with full honors.\", \"loss\": \"The CIA's French operation, exposed by the Senate, becomes the scandal of the decade.\"}, {\"ids\": [3477], \"paper\": \"The Washington Post, 1969\", \"win\": \"“PEACE IS AT HAND” WAS A LIE: Senate opens hearings on the October Surprise of 1968.\", \"loss\": \"The October Surprise of 1968 failed. Hanoi denied everything within hours.\"}, {\"ids\": [3515], \"paper\": \"The New York Times, 1970\", \"win\": \"THE LAST HELICOPTER: Kennedy keeps his promise; every American soldier is home from Vietnam.\", \"loss\": \"Kennedy, from the Senate floor: “I promised to bring them home. I'll keep promising until somebody does.”\"}, {\"ids\": [3516, 3548], \"paper\": \"Foreign Affairs, 1970\", \"win\": \"The Geneva Accords of 1969: peace in Vietnam, and the first arms treaty since Jack's.\", \"loss\": \"The Kennedy peace plan dies with his campaign. Goldwater walks away from the Paris talks.\"}, {\"ids\": [3518], \"paper\": \"The Washington Post, 1971\", \"win\": \"THE HANOI CHANNEL: Senate investigates secret contacts between the 1968 Kennedy campaign and North Vietnam.\", \"loss\": \"Goldwater's Justice Department indicts three Kennedy aides over secret contacts with Hanoi.\"}, {\"ids\": [3528], \"paper\": \"The Montgomery Advertiser, 1969\", \"win\": \"WHO PAID FOR WALLACE? Federal grand jury follows the money to Boston.\", \"loss\": \"The Wallace money: a grand jury in Alabama subpoenas the Kennedy campaign's books.\"}, {\"ids\": [3544], \"paper\": \"The Boston Globe, 1969\", \"win\": \"Hoover out. President Kennedy fires the FBI director on his first day, as promised, and opens the files.\", \"loss\": \"The Monroe tapes, leaked by Hoover in October, are judged “inconclusive.” The damage was not.\"}, {\"ids\": [3545, 3546], \"paper\": \"The Washington Star, 1971\", \"win\": \"J. Edgar Hoover celebrates 47 years at the FBI. The President sends a cake.\", \"loss\": \"Hoover, asked about the Kennedy campaign: “I never forget a favor.”\"}, {\"ids\": [3529, 3530], \"paper\": \"Ebony, 1969\", \"win\": \"The Selma Promise: federal registrars return to every county in Alabama and Mississippi.\", \"loss\": \"John Lewis, on the Kennedy campaign: “He lost the South standing next to us. That's more than most men ever do.”\"}, {\"ids\": [3537], \"paper\": \"The Oakland Tribune, 1969\", \"win\": \"Panther breakfast programs receive their first federal grant. Huey Newton calls it “a beginning.”\", \"loss\": \"The Detroit rally with Huey Newton, the experts agree, cost Kennedy the suburbs.\"}, {\"ids\": [900215, 900216], \"paper\": \"The Chicago Daily News, 1969\", \"win\": \"The Kennedy Firearms Act becomes law. Mail-order rifle sales end after eighty years.\", \"loss\": \"Gun control dies with the Kennedy campaign. In Congress, nobody brings it up again.\"}, {\"ids\": [900212], \"paper\": \"Life, 1969\", \"win\": \"Pine Ridge, one year later: the President returns with a budget, as promised.\", \"loss\": \"The photographs from the Delta, taken during the 1968 campaign, win the Pulitzer Prize.\"}, {\"ids\": [3550], \"paper\": \"The New York Times, 1969\", \"win\": \"Women's Health Equity Act passes the Senate, 51 to 49. The bishops call for a day of mourning.\", \"loss\": \"Goldwater's Moral Restoration Act survives. The Kennedy plank of 1968 becomes a rallying cry for a new movement.\"}];\nconst player = Number(campaignTrail_temp.candidate_id);\nconst unlock = (window.GG68 && window.GG68.unlock) ? window.GG68.unlock : function () {};\nconst ev = quickstats[0], pv = quickstats[1].toFixed(1);\n\n// Image de secours si une image de fin ne charge pas : portrait du candidat joué\nfunction fallback() {\n  const c = (campaignTrail_temp.candidate_json || []).find(x => Number(x.pk) === player);\n  return c ? c.fields.image_url : \"\";\n}\n\n// Coupures de presse selon les choix du joueur (5 au plus)\nfunction clippings(won) {\n  const chosen = new Set((campaignTrail_temp.player_answers || []).map(Number));\n  const list = CLIPS.filter(c => c.ids.some(id => chosen.has(id))).slice(0, 5);\n  if (!list.length) return \"\";\n  return '<div class=\"gg-clips\"><p class=\"gg-clips-title\">In the years that followed</p>' +\n    list.map(c => '<div class=\"gg-clip\"><span class=\"gg-clip-paper\">' + c.paper + '</span>' +\n                  (won ? c.win : c.loss) + '</div>').join(\"\") + '</div>';\n}\n\nfunction slide(key, header) {\n  const E = ENDINGS[key];\n  const won = key.indexOf(\"_landslide\") > 0 || key.indexOf(\"_win\") > 0 ? true : key === \"tie\" ? null : false;\n  const D = E.doc;\n  const img = (src) => '<img class=\"gg-ending-img\" data-fallback=\"' + fallback() + '\" src=\"' + src + '\" onerror=\"this.onerror=null;this.src=this.dataset.fallback\">';\n  const nav = (n) => '<div class=\"gg-slide-nav\">' +\n      (n === 2 ? '<button type=\"button\" class=\"gg-slide-back\">&#9664; Back</button>' : '') +\n      '<span>' + n + ' / 2</span>' +\n      (n === 1 ? '<button type=\"button\" class=\"gg-slide-next\">Next &#9654;</button>' : '') +\n    '</div>';\n  return '<div class=\"gg-slides\">' +\n    '<div class=\"gg-ending gg-slide gg-slide1\">' +\n      '<h3 class=\"gg-ending-title\">' + header + '</h3>' + img(E.img) +\n      '<div class=\"gg-ending-text\"><p class=\"gg-ending-kicker\">' + E.title + '</p>' + E.text +\n        (won === null ? \"\" : clippings(won)) + nav(1) + '</div>' +\n    '</div>' +\n    '<div class=\"gg-ending gg-slide gg-slide2\">' +\n      '<h3 class=\"gg-ending-title\">' + header + '</h3>' + img(D.img) +\n      '<div class=\"gg-ending-text gg-doc gg-doc-' + D.kind + '\">' +\n        '<p class=\"gg-doc-label\">' + D.label + '</p>' +\n        '<p class=\"gg-doc-title\">' + D.title + '</p>' + D.text + '</div>' +\n      '<div class=\"gg-slide2-nav\">' + nav(2) + '</div>' +\n    '</div>' +\n  '</div>';\n}\n\nconst WIN = \"Congratulations! You have won the 1968 election.\";\nconst LOSS = \"Sorry! You have lost the 1968 election.\";\nconst side = player === 78 ? \"rfk\" : \"gw\";\n\nif (window.GG68 && window.GG68.checkEnd) window.GG68.checkEnd(out, quickstats);\n\nif (out === \"tie\") {\n  return slide(\"tie\", \"No one has won the 1968 election.\");\n}\n\nif (out === \"win\") {\n  if (ev >= 380) {\n    return slide(side + \"_landslide\", WIN);\n  }\n  return slide(side + \"_win\", WIN);\n}\n\nreturn slide(side + (ev >= 200 ? \"_narrow\" : \"_crushed\"), LOSS);\n";
  campaignTrail_temp.multiple_endings = true;
} catch (err) { console.warn("[1968] endings", err); }
window.GG_CREDIT_TITLE = "1968: Go With Goldwater";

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
