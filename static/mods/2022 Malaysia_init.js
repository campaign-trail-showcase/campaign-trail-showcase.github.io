
campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 2022,
        "fields": {
            "year": 2022,
            "display_year": "2022 Malaysia",
            "is_premium": 0,
            "summary": "<p>After a long four years following the shock victory of Pakatan Harapan in 2018, voters will be returning to the polls in 2022 to vote in a new election in order to end the chronic political instability that has plagued Malaysia. From broken promises of transition in 2020, the Sheraton Move, and COVID-19 to a record three prime ministers since the last election, Malaysian politics is the most unpredictable and fluid it's ever been.</p><p>A plethora of issues dominate coverage in the media, including corruption, political stability, inflation, the MA63 agreement, and Anwar's own long campaign to be Prime Minister. Can any coalition break through the noise and win a majority?</p>",
            "image_url": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Election_Image.png",
            "winning_electoral_vote_number": 112,
            "advisor_url": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Advisor_Image.png",
            "recommended_reading": "<p>Thank you for playing this mod! I hope this mod helped you learn something about how interesting Malaysian politics is. If you want to tell me how awesome this mod is, you can tell me so at janeywashere (Discord) or @EmPol2005 (Twitter). Thanks to Ashley for doing the original map for the mod.<br><a href=\"https://en.wikipedia.org/wiki/2022_Malaysian_general_election\">2022 Malaysian general election</a> (Wikipedia)<br><a href=\"https://www.malaysiakini.com\" target=\"_blank\">Malaysiakini</a><br><a href=\"https://www.malaymail.com\" target=\"_blank\">Malay Mail</a><br> <a href=\"https://www.freemalaysiatoday.com\" target=\"_blank\">Free Malaysia Today</a><br> <a href=\"https://www.thestar.com.my\" target=\"_blank\">The Star</a><br> <a href=\"https://www.scmp.com\" target=\"_blank\">South China Morning Post</a><br> <a href=\"https://www.theborneopost.com\" target=\"_blank\">Borneo Post</a><br> <a href=\"https://malaysia.news.yahoo.com\" target=\"_blank\">Yahoo News Malaysia</a><br> <a href=\"https://theedgemalaysia.com\" target=\"_blank\">The Edge Malaysia</a></p>",
            "has_visits": 1,
            "no_electoral_majority_image": "",
            "no_electoral_majority_message": "",
            "recommended_reading_enabled": true
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 2022,
        "year": 2022,
        "is_premium": 0,
        "display_year": "2022 Malaysia"
    }
];

RecReading = true;

campaignTrail_temp.credits = "Jane and Ashley";

campaignTrail_temp.global_parameter_json = [
    {
        "model": "campaign_trail.global_parameter",
        "pk": 1,
        "fields": {
            "vote_variable": 1.125,
            "max_swing": 0.12,
            "start_point": 0.94,
            "candidate_issue_weight": 10,
            "running_mate_issue_weight": 3,
            "issue_stance_1_max": -0.71,
            "issue_stance_2_max": -0.3,
            "issue_stance_3_max": -0.125,
            "issue_stance_4_max": 0.125,
            "issue_stance_5_max": 0.3,
            "issue_stance_6_max": 0.71,
            "global_variance": 0.01,
            "state_variance": 0.005,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999",
            "question_count": 25
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 2201,
        "fields": {
            "first_name": "Anwar Ibrahim",
            "last_name": "PH",
            "election": 2022,
            "party": "Pakatan Harapan",
            "state": "Perak (Tambun)",
            "priority": 1,
            "description": "<p>Anwar Ibrahim is the most polarizing political figure in modern Malaysian politics. From a rapid rise as a neoliberal and Islamist leader in the 80s and 90s, Anwar reached the position of heir apparent when he became deputy prime minister. Yet his firing led to his defection to the political opposition in 1998, for which he was beaten, jailed, and accused of sodomy. The tale of his royal pardon, sought by the same person whom he worked for <em>and</em> who first put him in jail, is a tale too long to recount.</p><p>Right now, Anwar leads Pakatan Harapan, a broadly reformist and multiracial political coalition, primarily consisting of PKR, DAP and Amanah. While he starts with a large lead in urban areas, he's facing a massive deficit in rural areas that account for most of the seats. If he's to finally become Prime Minister, he has to break through the noise and cobble together a majority. That is easier said than done.</p>",
            "description_as_running_mate": "",
            "color_hex": "#D7263D",
            "secondary_color_hex": "#D7263D",
            "is_active": 1,
            "image_url": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Anwar.png",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2202,
        "fields": {
            "first_name": "Muhyiddin Yassin",
            "last_name": "PN",
            "election": 2022,
            "party": "Perikatan Nasional",
            "state": "Johor (Pagoh)",
            "priority": 2,
            "description": "<p>Muhyiddin Yassin (Perikatan Nasional)</p>",
            "description_as_running_mate": "",
            "color_hex": "#0B7A8F",
            "secondary_color_hex": "#0B7A8F",
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2203,
        "fields": {
            "first_name": "Ismail Sabri Yaakob",
            "last_name": "BN",
            "election": 2022,
            "party": "Barisan Nasional",
            "state": "Pahang (Bera)",
            "priority": 3,
            "description": "<p>Ismail Sabri Yaakob (Barisan Nasional)</p>",
            "description_as_running_mate": "",
            "color_hex": "#1F3FA8",
            "secondary_color_hex": "#1F3FA8",
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2204,
        "fields": {
            "first_name": "Abang Johari",
            "last_name": "GPS",
            "election": 2022,
            "party": "Gabungan Parti Sarawak",
            "state": "Sarawak",
            "priority": 4,
            "description": "<p>Abang Johari (Gabungan Parti Sarawak)</p>",
            "description_as_running_mate": "",
            "color_hex": "#C98A00",
            "secondary_color_hex": "#C98A00",
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2205,
        "fields": {
            "first_name": "Hajiji Noor",
            "last_name": "GRS",
            "election": 2022,
            "party": "Gabungan Rakyat Sabah",
            "state": "Sabah",
            "priority": 5,
            "description": "<p>Hajiji Noor (Gabungan Rakyat Sabah)</p>",
            "description_as_running_mate": "",
            "color_hex": "#6BA8E5",
            "secondary_color_hex": "#6BA8E5",
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2206,
        "fields": {
            "first_name": "Shafie Apdal",
            "last_name": "WARISAN",
            "election": 2022,
            "party": "Parti Warisan",
            "state": "Sabah (Semporna)",
            "priority": 6,
            "description": "<p>Shafie Apdal (Parti Warisan)</p>",
            "description_as_running_mate": "",
            "color_hex": "#7FBF3F",
            "secondary_color_hex": "#7FBF3F",
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2207,
        "fields": {
            "first_name": "Mahathir Mohamad",
            "last_name": "GTA",
            "election": 2022,
            "party": "Gerakan Tanah Air",
            "state": "Kedah (Langkawi)",
            "priority": 7,
            "description": "<p>Mahathir Mohamad (Gerakan Tanah Air)</p>",
            "description_as_running_mate": "",
            "color_hex": "#7A4FA3",
            "secondary_color_hex": "#7A4FA3",
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2208,
        "fields": {
            "first_name": "Independents & small parties",
            "last_name": "OTH",
            "election": 2022,
            "party": "Others",
            "state": "Various",
            "priority": 8,
            "description": "<p>Independents & small parties (Others)</p>",
            "description_as_running_mate": "",
            "color_hex": "#808080",
            "secondary_color_hex": "#808080",
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2211,
        "fields": {
            "first_name": "Rafizi",
            "last_name": "Ramli",
            "election": 2022,
            "party": "PKR",
            "state": "Selangor (Pandan)",
            "priority": 9,
            "description": "",
            "description_as_running_mate": "<p>If Anwar is the body of the PH campaign, then Rafizi is the brains behind the whole operation. A long-time opposition activist turned PKR right-hand man, Rafizi is now the deputy president of PKR and the chief strategist of the PH campaign for this year.</p><p> Famous for his obsession with data and strategy, Rafizi offers PH a calculated and safe route to first place by focusing on urban seats where PH has a natural lead. However, his reformist bona fides and convictions are even stronger than yours, so that might turn off more rural voters who are looking for a reason to defect from BN. If you want a safe hand at the wheel, he's your choice.</p>",
            "color_hex": "#D7263D",
            "secondary_color_hex": "#D7263D",
            "is_active": 0,
            "image_url": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Rafizi.png",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": ""
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 2220,
        "fields": {
            "candidate": 2201,
            "running_mate": 2211
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 2022,
        "candidates": [2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 2022,
        "candidates": [2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#6310e1",
    "header_text_color": "#ffffff",
    "header_image_url": "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20100%2010%22%20preserveAspectRatio=%22none%22%3E%3ClinearGradient%20id=%22g%22%3E%3Cstop%20stop-color=%22%2300dcae%22/%3E%3Cstop%20offset=%22.3%22%20stop-color=%22%236310e1%22/%3E%3Cstop%20offset=%22.65%22%20stop-color=%22%236310e1%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23ff7200%22/%3E%3C/linearGradient%3E%3Crect%20width=%22100%22%20height=%2210%22%20fill=%22url%28%23g%29%22/%3E%3C/svg%3E",
    "header_text_shadow": "0 1px 3px rgba(0, 0, 0, 0.6)",
    "description_background_color": "#ffffff",
    "description_text_color": "#3a3a3a",
    "main_color": "#f2f6f9",
    "secondary_color": "#8a6a42",
    "secondary_hover_color": "#6f5434",
    "scrollbar_color": "#c19a6b #f2f6f9",
    "image_border": "4px solid #c19a6b",
    "ui_text_color": "#ffffff"
};

campaignTrail_temp.achievements = {
    "PMX": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_15.png",
        "description": "Achieve what happened in real life.",
        "cannotBeCheated": true
    },
    "Team Wawasan": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_14.png",
        "description": "Address all of your old allies at least once.",
        "cannotBeCheated": true
    },
    "Prodigal Son": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_6.png",
        "description": "Return home to where you started, and form a government from there.",
        "cannotBeCheated": true
    },
    "Aiding Brutus": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_13.png",
        "description": "Take out Zahid, then govern with BN anyway.",
        "cannotBeCheated": true
    },
    "Low Tide": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_9.png",
        "description": "Stem the green wave.",
        "cannotBeCheated": true
    },
    "Reformasi!": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_5.png",
        "description": "Win a majority, and form a government alone.",
        "cannotBeCheated": true
    },
    "Janji Dicapati": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_3.png",
        "description": "Walk back your words.",
        "cannotBeCheated": true
    },
    "Titah Diraja": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_12.png",
        "description": "Do what the King told you to do.",
        "cannotBeCheated": true
    },
    "Bromance": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_4.png",
        "description": "Make up for a third time.",
        "cannotBeCheated": true
    },
    "Mirage": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_2.png",
        "description": "See a poll that gives Harapan 112 seats or more, then fall short on election night.",
        "cannotBeCheated": true
    },
    "2013 Redux": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_11.png",
        "description": "Win the popular vote, but fail to win the most seats.",
        "cannotBeCheated": true
    },
    "PM XI": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_1.png",
        "description": "Fall behind as everyone else celebrates.",
        "cannotBeCheated": true
    },
    "Hindsight Is 20/22": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_10.png",
        "description": "Know who really won out in real life.",
        "cannotBeCheated": true
    },
    "Hindsight Is 20/18": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_8.png",
        "description": "Finish off the devil.",
        "cannotBeCheated": true
    },
    "Friendzoned": {
        "image": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Achievement_7.png",
        "description": "Don't bash the obvious enemy, but leave them hanging afterwards.",
        "cannotBeCheated": true
    }
};

jet_data = {
    "headerColor": "#ffffff",
    "headerTextColor": "#c19a6b",
    "windowColor": "#ffffff",
    "containerColor": "#ffffff",
    "innerWindowColor": "#ffffff",
    "innerWindowTextColor": "#3a3a3a",
    "descriptionWindowColor": "#f2f6f9",
    "descriptionWindowTextColor": "#3a3a3a",
    "startButtonColor": "#c19a6b",
    "bannerImageUrl": "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Header.png",
    "backgroundImageUrl": "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201600%20900%22%20preserveAspectRatio=%22none%22%3E%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%221%22%20x2=%221%22%20y2=%220%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%2300dcae%22/%3E%3Cstop%20offset=%22.15%22%20stop-color=%22%2300dcae%22/%3E%3Cstop%20offset=%22.4%22%20stop-color=%22%236310e1%22/%3E%3Cstop%20offset=%22.62%22%20stop-color=%22%23eb8628%22/%3E%3Cstop%20offset=%22.75%22%20stop-color=%22%23ff7200%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23ee5ef5%22/%3E%3C/linearGradient%3E%3Crect%20width=%221600%22%20height=%22900%22%20fill=%22url%28%23g%29%22/%3E%3C/svg%3E",
    "gameTitle": "Malaysia Memilih",
    "customQuote": "",
    "quoteTextColor": "#3a3a3a",
    "endingTextColor": "#3a3a3a",
    "modBoxTheme": {
        "header_color": "#6310e1",
        "header_text_color": "#ffffff",
        "header_image_url": "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20100%2010%22%20preserveAspectRatio=%22none%22%3E%3ClinearGradient%20id=%22g%22%3E%3Cstop%20stop-color=%22%2300dcae%22/%3E%3Cstop%20offset=%22.3%22%20stop-color=%22%236310e1%22/%3E%3Cstop%20offset=%22.65%22%20stop-color=%22%236310e1%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23ff7200%22/%3E%3C/linearGradient%3E%3Crect%20width=%22100%22%20height=%2210%22%20fill=%22url%28%23g%29%22/%3E%3C/svg%3E",
        "header_text_shadow": "0 1px 3px rgba(0, 0, 0, 0.6)",
        "header_font": "",
        "header_margin": "",
        "description_background_color": "#ffffff",
        "description_text_color": "#3a3a3a",
        "main_color": "#f2f6f9",
        "secondary_color": "#8a6a42",
        "secondary_hover_color": "#6f5434",
        "scrollbar_color": "#c19a6b #f2f6f9",
        "scrollbar_width": "",
        "image_border": "4px solid #c19a6b",
        "election_image_display": "",
        "ui_text_color": "#ffffff"
    }
};

//#startcode
function applyTheme(theme) {
    const gameHeader = document.querySelector(".game_header");
    if (gameHeader && theme.coloring_title) {
        gameHeader.style.backgroundColor = theme.coloring_title;
    }

    const gameWindow = document.getElementById("game_window");
    if (gameWindow && theme.coloring_window) {
        gameWindow.style.backgroundColor = theme.coloring_window;
    }

    const container = document.querySelector(".container");
    if (container && theme.coloring_container) {
        container.style.backgroundColor = theme.coloring_container;
    }

    const headerImg = document.getElementById("header");
    if (headerImg && theme.header_image) {
        headerImg.src = theme.header_image;
    }

    if (theme.body_background) {
        document.body.style.backgroundImage = `url("${theme.body_background}")`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundAttachment = "fixed";
    }

    const style = document.createElement("style");
    style.textContent = `
      #results_container { color: #3a3a3a; }
      #wittyquote { color: #3a3a3a; }
      .game_header h2 { color: #c19a6b; }
      .inner_window_w_desc { background-color: #ffffff !important; color: #3a3a3a; }
      .inner_window_front, .person_description_window, .election_description_window, .description_window_small { background-color: #f2f6f9 !important; color: #3a3a3a; }
      .campaign_trail_start_emphasis { background-color: #c19a6b !important; }
    `;
    document.head.appendChild(style);
}

corrr = "\n              <h2>Malaysia Memilih</h2>\n            ";

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

// define / override theme values
theme.coloring_title     = "#ffffff";
theme.coloring_window    = "#ffffff";
theme.coloring_container = "#ffffff";
theme.header_image = "https://hoorayforjane.gitlab.io/1996-reverse/malaysia/mod/Header.png";
theme.body_background = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201600%20900%22%20preserveAspectRatio=%22none%22%3E%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%221%22%20x2=%221%22%20y2=%220%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%2300dcae%22/%3E%3Cstop%20offset=%22.15%22%20stop-color=%22%2300dcae%22/%3E%3Cstop%20offset=%22.4%22%20stop-color=%22%236310e1%22/%3E%3Cstop%20offset=%22.62%22%20stop-color=%22%23eb8628%22/%3E%3Cstop%20offset=%22.75%22%20stop-color=%22%23ff7200%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23ee5ef5%22/%3E%3C/linearGradient%3E%3Crect%20width=%221600%22%20height=%22900%22%20fill=%22url%28%23g%29%22/%3E%3C/svg%3E";

applyTheme(theme);


e = campaignTrail_temp;

campaignTrail_temp.SelectText = "Please select the election you will run in:";
campaignTrail_temp.CandidText = "Please select your coalition leader:";
campaignTrail_temp.VpText = "Please select the ally who shapes your campaign:";
campaignTrail_temp.PartyText = "Party:";
campaignTrail_temp.HomeStateText = "Seat:";
campaignTrail_temp.seatName = "Seats";
campaignTrail_temp.VisitText = "You have chosen to hold a ceramah in";
campaignTrail_temp.VisitText2 = "— is this correct?";
campaignTrail_temp.SelAnsContText = "Pick an answer first!";
campaignTrail_temp.ElectionPopup = "Polls have closed. Unofficial results from the polling centres will come in first throughout the night. Official results will be declared once a seat finishes counting.";
campaignTrail_temp.WinPopup = "Pakatan Harapan has 112 seats! You can form a government without calling anybody.";
campaignTrail_temp.LosePopup = "Another coalition has passed 112 seats. Pakatan Harapan is going back into opposition.";

campaignTrail_temp.election_id = 2022;
yearbit = "Malaysia2022";                   // New Campaign Trail stops without this
campaignTrail_temp.multiple_endings = true;
campaignTrail_temp.answer_count = 4;  
campaignTrail_temp.visits_frequency = 2;   
campaignTrail_temp.visit_increase = 0.01;

// Your theme has a white window, so the results tabs need dark text too (New Campaign Trail writes them in white)
const darkText = document.createElement("style");
darkText.textContent =
  "#game_window, #main_content_area, #main_content_area_reading, #overall_details_container { color: #3a3a3a; }";
document.head.appendChild(darkText);

// The campaign sign, in the colours of the header
const signStyle = document.createElement("style");
signStyle.textContent = `
  #campaign_sign {
    background: linear-gradient(to right, #00dcae, #6310e1 30%, #6310e1 65%, #ff7200);
    border: 0.3em solid #c19a6b;
  }
  #campaign_sign p { color: #ffffff; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6); }
`;
document.head.appendChild(signStyle);

// The game writes a leader's first and last name together, and the last names here are the party tags for the map.
// This takes the tag off full names, so "Anwar Ibrahim PH" shows as "Anwar Ibrahim". The map still says PH.
const allies = campaignTrail_temp.running_mate_json.map(r => r.fields.running_mate);
const taggedNames = campaignTrail_temp.candidate_json
  .filter(c => !allies.includes(c.pk))
  .map(c => [c.fields.first_name + " " + c.fields.last_name, c.fields.first_name]);

function dropTags(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    for (const [tagged, name] of taggedNames) {
      if (node.nodeValue.includes(tagged)) node.nodeValue = node.nodeValue.replaceAll(tagged, name);
    }
  } else {
    node.childNodes.forEach(dropTags);
  }
}

// Shows coalitions in the results tables: an extra column next to the leader's name,
// or, in Results by Seat, the coalition instead of the name
const coalitionInfo = Object.fromEntries(campaignTrail_temp.candidate_json.map(c => [c.fields.first_name, c.fields]));

function addCoalitions(node) {
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const tables = [...node.querySelectorAll("table")];
  if (node.matches("table")) tables.push(node);
  tables.filter(table => !table.classList.contains("has-coalitions")).forEach(table => {
    const rows = [...table.rows];
    const nameOf = row => row.cells[0].textContent.replace("----", "").trim();   // ---- is the colour box
    if (rows.length < 2 || nameOf(rows[0]) !== "Candidate" || !coalitionInfo[nameOf(rows[1])]) return;
    table.classList.add("has-coalitions");
    const bySeat = !!table.closest("#state_result_data_summary");
    rows.forEach((row, i) => {
      const { party, color_hex } = coalitionInfo[nameOf(row)] || { party: "" };
      if (bySeat) {
        row.cells[0].innerHTML = i ? `<span style="background:${color_hex};color:${color_hex}">----</span> ${party}` : "Coalition";
        if (i) row.cells[0].style.textAlign = "left";
        return;
      }
      const cell = document.createElement(i ? "td" : "th");
      cell.textContent = i ? party : "Coalition";
      row.cells[0].after(cell);
    });
  });
}

new MutationObserver(changes => changes.forEach(c => c.addedNodes.forEach(node => {
  dropTags(node);
  addCoalitions(node);
})))
  .observe(document.getElementById("game_window"), { childList: true, subtree: true });


GE15 = {
  // The coalitions
  candidateOf: { PH: 2201, PN: 2202, BN: 2203, GPS: 2204, GRS: 2205, WARISAN: 2206, GTA: 2207, OTH: 2208 },

  // How much luck moves a single seat
  seatLuck: 0.06,

  // Polls. 1 = accurate
  pollStory: [
    { answers: 0,  PH: 0.92, PN: 0.80, BN: 1.28 },
    { answers: 6,  PH: 0.96, PN: 0.80, BN: 1.24 },
    { answers: 12, PH: 1.00, PN: 0.81, BN: 1.18 },
    { answers: 18, PH: 1.04, PN: 0.83, BN: 1.11 },
    { answers: 24, PH: 1.05, PN: 0.86, BN: 1.06 }
  ],

  // Seats that move less than the rest of their state
  homeSeats: { "P.075": 0.4 },

  // The text on the game mode screen
  modeText: `<p class="ge15-mode"><strong>First Past the Post</strong></p>
    <p>Malaysia uses a first-past-the-post electoral system, where the person with the plurality of votes wins the seat. Due to the lack of accurate polling in Malaysia, the polls you see in the game will be biased and inaccurate. This does not affect the final results at the end of the game.</p>`,

  colours: {
    uncounted: "#C9C9C9",     // seats with no result yet
    seatBorder: "#fff",
    stateBorder: "#222",
    selected: "#111",         // the outline of the seat under the mouse
    zoomBox: "#E8FBFF"        // the sea in the two zoomed-in boxes
  }
};


GE15.nightSettings = {
  start: 30,          // the clock starts at 6:30 PM
  end: 600,           // and stops at 4 AM
  step: 5,            // minutes that pass with each update
  wait: 1000,         // milliseconds between updates at 1x speed
  popupTime: 4500,    // milliseconds a popup stays up
  bigPopupTime: 7500, // the same for a big name's seat

  bigNames: {
    "P.003": { PN: "Shahidan Kassim" },
    "P.004": { GTA: "Mahathir Mohamad" },
    "P.032": { BN: "Tengku Razaleigh" },
    "P.037": { PN: "Abdul Hadi Awang" },
    "P.041": { BN: "Reezal Merican" },
    "P.043": { PH: "Lim Guan Eng" },
    "P.044": { PH: "Nurul Izzah Anwar" },
    "P.054": { BN: "Asyraf Wajdi Dusuki" },
    "P.063": { PH: "Anwar Ibrahim", PN: "Ahmad Faizal Azumu" },
    "P.075": { BN: "Ahmad Zahid Hamidi" },
    "P.089": { PH: "Young Syefura Othman", BN: "Liow Tiong Lai" },
    "P.090": { BN: "Ismail Sabri Yaakob" },
    "P.096": { BN: "Tengku Zafrul Aziz", PH: "Dzulkefly Ahmad" },
    "P.098": { PN: "Azmin Ali", PH: "Amirudin Shari" },
    "P.099": { PH: "Rodziah Ismail" },
    "P.100": { PH: "Rafizi Ramli" },
    "P.107": { BN: "Khairy Jamaluddin" },
    "P.111": { PH: "Mohamad Sabu" },
    "P.119": { BN: "Johari Abdul Ghani", PH: "Khalid Samad" },
    "P.121": { PH: "Fahmi Fadzil" },
    "P.125": { BN: "Tengku Adnan", PN: "Radzi Jidin" },
    "P.128": { PH: "Anthony Loke" },
    "P.131": { BN: "Mohamad Hasan" },
    "P.132": { PH: "Aminuddin Harun" },
    "P.143": { PN: "Muhyiddin Yassin" },
    "P.146": { PH: "Syed Saddiq" },
    "P.148": { BN: "Wee Ka Siong" },
    "P.151": { PH: "Maszlee Malik" },
    "P.189": { WARISAN: "Shafie Apdal" }
  },

  realTimes: {
    "P.207": [170, 170],
    "P.213": [195, 195],
    "P.063": [383, 425],
    "P.075": [560, 585],
    "P.004": [355, 400],
    "P.032": [300, 315],
    "P.107": [440, 470],
    "P.096": [270, 330],
    "P.044": [410, 430],
    "P.146": [285, 300],
    "P.143": [290, 330],
    "P.132": [250, 300],
    "P.090": [400, 426],
    "P.054": [415, 440],
    "P.125": [250, 310],
    "P.166": [240, 261],
    "P.089": [400, 430],
    "P.121": [297, 350],
    "P.100": [297, 350],
    "P.003": [312, 360]
  },

  // How fast the other seats come in
  officialPace: [[165, 0], [220, 5], [245, 8], [300, 35], [360, 75], [420, 112], [460, 166], [525, 202], [600, 222]],
  unofficialPace: [[160, 0], [190, 8], [215, 45], [255, 95], [300, 135], [360, 175], [420, 202], [500, 216], [585, 222]]
};


const SONGS = [
  ["Panik", "Bunkface", "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/00/69/c2/0069c25f-5a63-55d7-96f6-4fb5f19bda47/825646549597.jpg/600x600bb.webp", "https://www.youtube.com/watch?v=CCY0urGR25U"],
  ["Gemuruh", "Faizal Tahir", "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/17/1c/fe/171cfe71-3f88-5d26-de5f-5e4ba2f801d3/24UMGIM67825.rgb.jpg/600x600bb.webp", "https://www.youtube.com/watch?v=rsK9lj69SRQ"],
  ["Mengarut", "Modread ft. Iqbal M, Mie Kapow & Oly Fizly", "https://cdn-images.dzcdn.net/images/cover/81d1c2a0e449c57ba7b7bcea7e2dbbf9/500x500.jpg", "https://www.youtube.com/watch?v=Dtq1wIr8jE8"],
  ["Situasi", "Bunkface", "https://cdn-images.dzcdn.net/images/cover/c0c02ec5418a292bd5fe7103569a4271/500x500.jpg", "https://www.youtube.com/watch?v=MoEhskZOrcg"],
  ["Amboi", "Altimet", "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/e0/04/57/e00457f2-e13d-7e41-befa-cb24e87dded9/886446230436.jpg/800x800cc.jpg", "https://www.youtube.com/watch?v=ilsdQpRFWj8"]
];

function playSongs() {
  const list = new Playlist();
  SONGS.forEach(song => list.addSong(new Song(...song)));
  changePlaylist(list);   // swaps out the songs the player comes with
}

if (window.changePlaylist) {
  playSongs();
} else {
  const player = document.createElement("script");
  player.src = "https://strawberrymaster.github.io/womble/players/aoc_player.js";
  player.onload = playSongs;
  document.head.appendChild(player);
}


const tooltipList = [
  // People
  {searchString: "Ismail Sabri", explanationText: "Ismail Sabri Yaakob—Prime Minister since August 2021 and an UMNO vice-president. BN's choice for Prime Minister."},
  {searchString: "Ahmad Zahid Hamidi|Zahid", explanationText: "Ahmad Zahid Hamidi—UMNO president and BN chairman. On trial over 47 charges including corruption and money laundering."},
  {searchString: "Muhyiddin Yassin|Muhyiddin", explanationText: "Muhyiddin Yassin—PN chairman and Bersatu president. Prime Minister from March 2020 to August 2021."},
  {searchString: "Mahathir", explanationText: "Mahathir Mohamad—Prime Minister from 1981 to 2003, and again from 2018 to 2020. Sacked you in 1998 and led the coalition to victory in 2018."},
  {searchString: "Najib Razak|Najib", explanationText: "Najib Razak—Prime Minister from 2009 to 2018. Serving a 12-year sentence in the SRC International case since August."},
  {searchString: "Hadi", explanationText: "Abdul Hadi Awang—President of PAS and MP for Marang."},
  {searchString: "Azmin", explanationText: "Azmin Ali—Once your deputy in PKR. He led the PKR MPs who defected in the Sheraton Move."},
  {searchString: "Faizal|Azumu", explanationText: "Ahmad Faizal Azumu—MP for Tambun and former Menteri Besar of Perak. Switched sides to PN after the Sheraton Move."},
  {searchString: "Rafizi", explanationText: "Rafizi Ramli—PKR deputy president and your second brain."},
  {searchString: "Nurul Izzah", explanationText: "Nurul Izzah Anwar—Your eldest daughter and the MP for Permatang Pauh."},
  {searchString: "Loke", explanationText: "Anthony Loke—DAP secretary-general and former Transport Minister."},
  {searchString: "Mat Sabu", explanationText: "Mohamad Sabu—President of Amanah and former Defence Minister."},
  {searchString: "Tian Chua", explanationText: "Tian Chua—Reformasi veteran and MP for Batu from 2008 to 2018."},
  {searchString: "Syed Saddiq", explanationText: "Syed Saddiq Syed Abdul Rahman—MP for Muar and president of MUDA. Became the country's youngest minister at 25."},
  {searchString: "Shafie Apdal", explanationText: "Shafie Apdal—President of Warisan and Chief Minister of Sabah from 2018 to 2020."},
  {searchString: "Abang Jo", explanationText: "Abang Johari Openg—Premier of Sarawak since 2017 and chairman of GPS, a coalition of Sarawak-based parties."},
  {searchString: "Shahidan Kassim", explanationText: "Shahidan Kassim—MP for Arau and former Menteri Besar of Perlis. Dropped by BN and defected to PN."},

  // Coalitions and parties
  {searchString: "Pakatan Harapan|Pakatan|PH", explanationText: "Your coalition: PKR, DAP, Amanah and UPKO. Won the 2018 election and fell from power 22 months later."},
  {searchString: "Barisan Nasional|Barisan|BN", explanationText: "The coalition led by UMNO, with MCA and MIC. Together with its predecessor, it governed from independence until 2018."},
  {searchString: "Perikatan Nasional|Perikatan|PN", explanationText: "Muhyiddin's coalition of Bersatu, PAS and Gerakan, formed in 2020."},
  {searchString: "UMNO", explanationText: "The United Malays National Organisation, a right-wing Malay nationalist party. Main character of Malaysian politics."},
  {searchString: "PAS", explanationText: "The Malaysian Islamic Party, a right-wing Islamist party. Governs Kelantan, Terengganu and Kedah."},
  {searchString: "Democratic Action Party|DAP", explanationText: "The Democratic Action Party, a multiracial centre-left party in your coalition."},
  {searchString: "Amanah", explanationText: "The National Trust Party, formed in 2015 by moderates who left PAS."},
  {searchString: "MIC", explanationText: "The Malaysian Indian Congress, BN's Indian component party."},
  {searchString: "PSM", explanationText: "The Socialist Party of Malaysia. Irrelevant."},
  {searchString: "MUDA", explanationText: "The Malaysian United Democratic Alliance, Syed Saddiq's youth party."},
  {searchString: "Warisan", explanationText: "The Heritage Party, based in Sabah."},
  {searchString: "GPS", explanationText: "Gabungan Parti Sarawak, the coalition that governs Sarawak."},
  {searchString: "GRS", explanationText: "Gabungan Rakyat Sabah, the coalition led by Chief Minister Hajiji Noor."},
  {searchString: "Gerakan Tanah Air|GTA", explanationText: "The Homeland Movement, a right-wing Malay nationalist party led by Mahathir."},

  // History
  {searchString: "Reformasi", explanationText: "The protest movement that began when Mahathir sacked you in 1998."},
  {searchString: "Islamist movement", explanationText: "ABIM, the Malaysian Islamic Youth Movement. You led it from 1974 until you joined UMNO in 1982."},
  {searchString: "black eye", explanationText: "The chief of police beat you in custody after your arrest in 1998."},
  {searchString: "two stints in prison", explanationText: "From 1998 to 2004, and from 2015 to 2018. The first for corruption and sodomy, the second for sodomy."},
  {searchString: "Saya ulang", explanationText: "\"I repeat\" in Malay. From your 2008 speech, where you promised that if you won today, fuel prices would drop tomorrow."},
  {searchString: "janji dicapati", explanationText: "A pun on \"Janji Ditepati\", or \"promises fulfilled\", Najib's slogan before the 2013 election, meant to satirize hollow promises."},
  {searchString: "boycott of Chinese shops", explanationText: "In 2015, when Ismail Sabri was Agriculture Minister, he told Malay consumers to boycott Chinese traders who wouldn't lower their prices."},
  {searchString: "Sheraton Move|Sheraton", explanationText: "The defections that brought down the Pakatan government in February 2020, named after the hotel where the plotters met."},
  {searchString: "backdoor governments", explanationText: "Also known as 'tebuk atap'. Governments formed by defections rather than elections."},
  {searchString: "Asian financial crisis", explanationText: "The 1997 crash that sank currencies across the region."},
  {searchString: "1MDB", explanationText: "1Malaysia Development Berhad, a state fund set up under Najib."},
  {searchString: "SRC International", explanationText: "A former subsidiary of 1MDB. RM42 million of its money ended up in Najib's personal accounts."},
  {searchString: "White flags|white flags", explanationText: "A campaign during the 2021 lockdown, when families hung a white flag outside to ask for food or help."},
  {searchString: "MCO", explanationText: "The Movement Control Order, Malaysia's lockdown order during the COVID-19 pandemic."},

  // Laws and institutions
  {searchString: "YDPA", explanationText: "The Yang di-Pertuan Agong, Malaysia's king. The position is held in rotation by each of Malaya's nine royal rulers for a five-year term."},
  {searchString: "Sedition Act", explanationText: "A British colonial law from 1948 against speech with a \"seditious tendency\". Used against politicians, activists and academics."},
  {searchString: "ICERD", explanationText: "The UN convention against racial discrimination."},
  {searchString: "MA63", explanationText: "The Malaysia Agreement of 1963, which joined Sabah and Sarawak with Malaya to form Malaysia."},
  {searchString: "Article 153", explanationText: "An article of the constitution that safeguards the special position of Malays and the natives of Sabah and Sarawak. Used to stifle discussion regarding Malay supremacy."},
  {searchString: "Bumiputera", explanationText: "\"Sons of the soil\". The official term for Malays and other indigenous peoples."},
  {searchString: "UEC", explanationText: "The Unified Examination Certificate, taken in independent Chinese schools."},
  {searchString: "SPM", explanationText: "The Malaysian Certificate of Education, the national exam at the end of secondary school."},
  {searchString: "vernacular schools", explanationText: "State primary schools that teach in Mandarin or Tamil."},
  {searchString: "FELDAs?", explanationText: "The Federal Land Development Authority, which resettled poor rural families on palm oil and rubber land."},
  {searchString: "Election Commission", explanationText: "The body that runs elections and draws the boundaries of the seats."},
  {searchString: "Lawyers for Liberty", explanationText: "A human rights group of lawyers, known for taking on the police and the government in court."},
  {searchString: "GLCs?", explanationText: "Government-linked companies. Mostly used as patronage rewards."},
  {searchString: "SMEs", explanationText: "Small and medium enterprises."},
  {searchString: "criminal breach of trust", explanationText: "Misusing money or property that you've been trusted with."},

  // Places and words
  {searchString: "Tambun", explanationText: "A seat in Perak, just outside Ipoh."},
  {searchString: "Port Dickson", explanationText: "A coastal seat in Negeri Sembilan. You've been its MP since the by-election in October 2018."},
  {searchString: "Permatang Pauh", explanationText: "Your home seat in Penang. It's been held by you, your wife or your daughter since 1982."},
  {searchString: "Putrajaya", explanationText: "The administrative capital, and shorthand for the federal government."},
  {searchString: "Bangsar", explanationText: "A wealthy, liberal neighbourhood in Kuala Lumpur."},
  {searchString: "Klang Valley", explanationText: "Kuala Lumpur and the cities of Selangor around it. The richest and most urban part of the country."},
  {searchString: "ceramahs?", explanationText: "A political talk or rally, usually held at night."},
  {searchString: "Balik kampung|balik kampung", explanationText: "\"Going back to the village\" in Malay."},
  {searchString: "kampungs?", explanationText: "\"Village\" in Malay."}
];

const tooltipStyle = document.createElement("style");
tooltipStyle.textContent = `
  .mytooltip {
    position: relative;
    display: inline-block;
    cursor: help;
    border-radius: 3px 3px 0 0;
    background:
      linear-gradient(90deg, #00dcae, #6310e1, #ff7200, #ee5ef5) bottom / 100% 2px no-repeat,
      linear-gradient(90deg, #00dcae33, #6310e126, #ff720033, #ee5ef533);
  }
  .mytooltip .mytooltiptext {
    display: none;
    position: absolute;
    z-index: 999;
    bottom: calc(100% + 6px);
    left: 50%;
    transform: translateX(calc(-50% + var(--shift, 0px)));
    box-sizing: border-box;
    width: 280px;
    padding: 13px 12px 10px;
    border: 2px solid transparent;
    border-radius: 8px;
    background:
      linear-gradient(90deg, #00dcae, #6310e1, #ff7200, #ee5ef5) top / 100% 5px no-repeat padding-box,
      linear-gradient(#ffffff, #ffffff) padding-box,
      linear-gradient(90deg, #00dcae, #6310e1, #ff7200, #ee5ef5) border-box;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
    color: #3a3a3a;
    font: normal 12px/1.45 Arial, Helvetica, sans-serif;
    text-align: left;
    white-space: normal;
    cursor: default;
    pointer-events: none;
  }
  .mytooltip.below .mytooltiptext { bottom: auto; top: calc(100% + 6px); }
  .mytooltip:hover .mytooltiptext { display: block; animation: tooltipIn 0.2s 0.15s both; }
  @keyframes tooltipIn { from { opacity: 0; } to { opacity: 1; } }
`;
document.head.appendChild(tooltipStyle);

// Puts the tooltips into one piece of text, leaving HTML tags and finished tooltips alone
function applyTooltips(str) {
  if (str.includes("class='mytooltip'")) return str;
  const used = new Set();
  const words = tooltipList.map(t => `(${t.searchString})`).join("|");
  return str.split(/(<[^>]*>)/).map(part => part.startsWith("<") ? part :
    part.replace(new RegExp(`(?<![\\w-])(?:${words})(?![\\w-])`, "g"), (word, ...groups) => {
      const i = groups.slice(0, tooltipList.length).findIndex(g => g !== undefined);
      if (used.has(i)) return word;
      used.add(i);
      return `<span class='mytooltip'>${word}<span class='mytooltiptext'>${tooltipList[i].explanationText}</span></span>`;
    })).join("");
}

// Code 2 calls this for its questions, answers and feedback
applyTooltipsToObject = (obj) => {
  for (const key in obj) {
    if (typeof obj[key] === "string") obj[key] = applyTooltips(obj[key]);
    else if (obj[key] && typeof obj[key] === "object") applyTooltipsToObject(obj[key]);
  }
};

// Keeps the box inside the browser window
document.addEventListener("mouseover", (event) => {
  const word = event.target.closest && event.target.closest(".mytooltip");
  if (!word || word.contains(event.relatedTarget)) return;
  const box = word.querySelector(".mytooltiptext");
  word.classList.remove("below");
  box.style.setProperty("--shift", "0px");
  const at = box.getBoundingClientRect();
  const shift = Math.max(8 - at.left, 0) + Math.min(document.documentElement.clientWidth - 8 - at.right, 0);
  box.style.setProperty("--shift", shift + "px");
  if (at.top < 0) word.classList.add("below");
});

GE15.startSeats = () => {
  const BLOCS = GE15.blocs = Object.keys(GE15.candidateOf);
  const blocOf = {};   // the other way round: candidate number -> coalition
  BLOCS.forEach(bloc => { blocOf[GE15.candidateOf[bloc]] = bloc; });

  GE15.seats = {};         // the final result in every seat
  GE15.states = {};        // the final number of seats by state
  GE15.lastPolls = null;   // the same two for the latest poll
  GE15.noise = {};         // each seat's luck
  GE15.regionNames = {};   // "SGR" -> "Selangor"

  const parameters = () => campaignTrail_temp.global_parameter_json[0].fields;
  const add = (list, value) => list.reduce((sum, item) => sum + value(item), 0);

  // The candidate_json entry of a coalition (its colour and name)
  GE15.partyOf = bloc => campaignTrail_temp.candidate_json.find(c => c.pk === GE15.candidateOf[bloc]).fields;

  // ----- Luck -----

  function bellCurve() {
    return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  }

  function luckOf(code) {
    if (!GE15.noise[code]) GE15.noise[code] = BLOCS.map(() => Math.exp(bellCurve() * GE15.seatLuck));
    return GE15.noise[code];
  }

  // ----- Effects on single seats -----
  // In code 2 every seat is also a state, numbered 5000 + its own number, so P.063 is 5063.
  // The game only campaigns in 16 states, so this takes the seats out of its tables and keeps their effects.

  let seatEffects = {};    // "P.063" -> the effects on that seat
  let statePk = {};        // "PRK" -> 2206

  GE15.takeSeatEffects = () => {
    const trail = campaignTrail_temp;
    const isSeat = pk => Number(pk) > 5000 && Number(pk) <= 5222;
    const remove = (table, unwanted) => {
      for (let i = table.length - 1; i >= 0; i--) if (unwanted(table[i])) table.splice(i, 1);
    };

    seatEffects = {};
    trail.answer_score_state_json.forEach(({ fields }) => {
      if (!isSeat(fields.state)) return;
      const code = "P." + String(fields.state).slice(1);
      (seatEffects[code] = seatEffects[code] || []).push(fields);
    });
    remove(trail.states_json, state => isSeat(state.pk));
    [trail.answer_score_state_json, trail.candidate_state_multiplier_json, trail.state_issue_score_json]
      .forEach(table => remove(table, row => isSeat(row.fields.state)));

    statePk = {};
    trail.states_json.forEach(state => { statePk[state.fields.abbr] = state.pk; });
  };

  // How much your answers change each coalition's vote in one seat. An effect is as strong here as on a whole state.
  function seatBoost(code, state) {
    const { player_answers, candidate_id, candidate_state_multiplier_json } = campaignTrail_temp;
    return BLOCS.map(bloc => {
      const candidate = GE15.candidateOf[bloc];
      const effect = add((seatEffects[code] || []).filter(e => Number(e.affected_candidate) === candidate
        && Number(e.candidate) === Number(candidate_id) && player_answers.some(answer => Number(answer) === Number(e.answer))),
        e => Number(e.state_multiplier));
      if (!effect) return 1;
      const strength = candidate_state_multiplier_json.find(m => m.fields.candidate === candidate && m.fields.state === statePk[state]);
      return strength && strength.fields.state_multiplier > 0 ? Math.max(0, 1 + effect / strength.fields.state_multiplier) : 1;
    });
  }

  // ----- Issues -----

  const signedSquare = x => x * Math.abs(x);

  function issueMatch(positions, seat) {
    return positions.reduce((sum, position, i) =>
      sum + parameters().vote_variable - Math.abs(signedSquare(position) - signedSquare(seat.issues[i])), 0);
  }

  // Your position on each issue
  GE15.position = () => {
    const trail = campaignTrail_temp;
    if (!trail.running_mate_issue_score_json || !trail.player_answers || !trail.answer_score_issue_json) return null;
    const { candidate_issue_weight, running_mate_issue_weight } = parameters();

    return GE15.issues.map(issue => {
      const scoreIn = (table, candidate) => {
        const row = table.find(r => r.fields.issue === issue.pk && (!candidate || r.fields.candidate === candidate));
        return row ? row.fields.issue_score : 0;
      };
      let total = scoreIn(trail.candidate_issue_score_json, GE15.candidateOf.PH) * candidate_issue_weight
        + scoreIn(trail.running_mate_issue_score_json) * running_mate_issue_weight;
      let weight = candidate_issue_weight + running_mate_issue_weight;

      trail.player_answers.forEach(answer => {
        trail.answer_score_issue_json.forEach(({ fields }) => {
          if (fields.issue !== issue.pk || fields.answer !== Number(answer)) return;
          total += fields.issue_score * fields.issue_importance;
          weight += fields.issue_importance;
        });
      });
      return total / weight;
    });
  };

  // ----- From state shares to seats -----

  // Takes one state's vote shares, such as { PH: 0.4, PN: 0.35 }. Returns the seats each coalition won there,
  // and writes every seat's result into detail.
  GE15.allocate = (state, shares, detail) => {
    const seats = GE15.seatData[state];
    const totalVotes = add(seats, seat => seat.votes);
    const target = BLOCS.map(bloc => shares[bloc] || 0);
    const position = GE15.position();
    const won = {};

    // Start from the real result, with Harapan's share moved by how well its positions suit the seat
    const start = seats.map(seat => seat.shares.map((share, i) => {
      if (!position || BLOCS[i] !== "PH") return share;
      return share * Math.max(0.2, issueMatch(position, seat)) / Math.max(0.2, issueMatch(GE15.startingIssues, seat));
    }));

    // Scale each coalition until the seats add back up to the state's shares
    const scale = BLOCS.map(() => 1);
    let results;
    for (let round = 0; round < 30; round++) {
      const stateShare = BLOCS.map(() => 0);
      results = seats.map((seat, s) => {
        const scaled = start[s].map((share, i) => share * scale[i]);
        const sum = add(scaled, x => x) || 1;
        return scaled.map((x, i) => {
          stateShare[i] += x / sum * seat.votes / totalVotes;
          return x / sum;
        });
      });
      BLOCS.forEach((bloc, i) => {
        if (stateShare[i] > 0) scale[i] *= Math.max(target[i], 1e-6) / stateShare[i];
      });
    }

    // Add the luck and find the winner
    seats.forEach((seat, s) => {
      const luck = luckOf(seat.code);
      const lucky = results[s].map((share, i) => share * luck[i]);
      const sum = add(lucky, x => x);
      let final = lucky.map(x => x / sum);

      const home = GE15.homeSeats[seat.code];
      if (home) final = final.map((x, i) => seat.shares[i] + (x - seat.shares[i]) * home);

      if (seatEffects[seat.code]) {
        const boost = seatBoost(seat.code, state);
        const boosted = final.map((x, i) => x * boost[i]);
        const boostedSum = add(boosted, x => x);
        final = boosted.map(x => x / boostedSum);
      }

      let winner = 0, best = -1, second = 0;
      final.forEach((share, i) => {
        // "Others" is several candidates added together, so it only counts in full where one of them really won
        const strength = BLOCS[i] === "OTH" && !seat.independentWon ? share / 2 : share;
        if (strength > best) {
          second = best;
          best = strength;
          winner = i;
        } else if (strength > second) {
          second = strength;
        }
      });

      won[BLOCS[winner]] = (won[BLOCS[winner]] || 0) + 1;
      if (detail) detail[seat.code] = { name: seat.name, state, winner: BLOCS[winner], margin: best - second, shares: final };
    });
    return won;
  };

  // Takes the game's own state results and replaces their electoral votes with seats
  GE15.apply = stateResults => {
    const seats = {}, states = {};
    (stateResults || []).forEach(state => {
      if (!state || !state.result || !GE15.seatData[state.abbr]) return;
      const shares = {};
      state.result.forEach(r => { shares[blocOf[r.candidate]] = r.percent; });
      const won = states[state.abbr] = GE15.allocate(state.abbr, shares, seats);
      state.result.forEach(r => { r.electoral_votes = won[blocOf[r.candidate]] || 0; });
    });
    return { seats, states };
  };

  // Adds up the seats of every state
  GE15.tally = states => {
    const total = {};
    Object.values(states).forEach(won => {
      Object.keys(won).forEach(bloc => { total[bloc] = (total[bloc] || 0) + won[bloc]; });
    });
    return total;
  };

  // ----- The final result -----
  // Both sites store it in final_state_results. When they do, every seat becomes its own "state",
  // so the results pages list all 222.

  function seatsAsStates(regions) {
    const candidates = regions[0].result.map(r => r.candidate);
    const closing = {}, votesIn = {};
    campaignTrail_temp.states_json.forEach(s => {
      closing[s.fields.abbr] = s.fields.poll_closing_time;
      GE15.regionNames[s.fields.abbr] = s.fields.name;
    });
    regions.forEach(region => { votesIn[region.abbr] = add(region.result, r => r.votes); });

    const states = [], results = [];
    Object.keys(GE15.seatData).forEach(state => {
      const realVotes = add(GE15.seatData[state], seat => seat.votes);
      GE15.seatData[state].forEach(seat => {
        const outcome = GE15.seats[seat.code];
        const pk = 5000 + Number(seat.code.slice(2));   // P.063 becomes 5063
        const votes = seat.votes * votesIn[state] / realVotes;

        states.push({
          model: "campaign_trail.state",
          pk,
          fields: {
            name: seat.code + " " + seat.name,
            abbr: seat.code,
            electoral_votes: 1,
            popular_votes: Math.round(votes),
            poll_closing_time: Math.round(closing[state] + Math.random() * 130),
            winner_take_all_flg: 1,
            election: campaignTrail_temp.election_id
          }
        });
        results.push({
          state: pk,
          abbr: seat.code,
          result: candidates.map(candidate => {
            const share = outcome.shares[BLOCS.indexOf(blocOf[candidate])];
            return {
              candidate,
              percent: share,
              result: share,
              votes: Math.floor(share * votes),
              electoral_votes: blocOf[candidate] === outcome.winner ? 1 : 0
            };
          }).sort((a, b) => b.percent - a.percent)
        });
      });
    });
    campaignTrail_temp.states_json = states.sort((a, b) => a.pk - b.pk);
    return results.sort((a, b) => a.state - b.state);
  }

  let finalResults = campaignTrail_temp.final_state_results;
  Object.defineProperty(campaignTrail_temp, "final_state_results", {
    configurable: true,
    enumerable: true,
    get: () => finalResults,
    set: value => {
      if (Array.isArray(value) && value.length && GE15.seatData[value[0].abbr]) {
        GE15.noise = {};   // new luck on election day
        const { seats, states } = GE15.apply(value);
        GE15.seats = seats;
        GE15.states = states;
        GE15.final = true;
        value = seatsAsStates(value);
      }
      finalResults = value;
    }
  });

  // ----- Polls during the campaign -----

  function storyNow() {
    const story = GE15.pollStory;
    const answers = (campaignTrail_temp.player_answers || []).length;
    if (!story || answers >= parameters().question_count) return null;
    const next = story.findIndex(point => point.answers > answers);
    if (next === 0) return story[0];
    if (next < 0) return story[story.length - 1];
    const before = story[next - 1], after = story[next];
    const progress = (answers - before.answers) / (after.answers - before.answers);
    const now = {};
    ["PH", "PN", "BN"].forEach(bloc => { now[bloc] = before[bloc] + (after[bloc] - before[bloc]) * progress; });
    return now;
  }

  function tellStory(stateResults) {
    const story = storyNow();
    if (!story) return;
    stateResults.forEach(state => {
      if (state.storyTold || ["SBH", "SWK", "LBN"].includes(state.abbr)) return;   // the game can send the same poll twice
      state.storyTold = true;
      const votes = add(state.result, r => r.votes);
      const looks = r => r.percent * (story[blocOf[r.candidate]] || 1);
      const sum = add(state.result, looks);
      state.result.forEach(r => {
        r.percent = looks(r) / sum;
        r.votes = Math.floor(r.percent * votes);
      });
      state.result.sort((a, b) => b.percent - a.percent);
    });
  }

  function rememberPolls(stateResults) {
    tellStory(stateResults);
    GE15.lastPolls = GE15.apply(stateResults);
    if (!GE15.final) GE15.bestPoll = Math.max(GE15.bestPoll || 0, GE15.tally(GE15.lastPolls.states).PH || 0);   // for an achievement
  }

  if (Array.isArray(campaignTrail_temp.game_types)) {
    // Campaign Trail Showcase lets a mod hand out seats in its own way
    campaignTrail_temp.game_types = [{
      id: 1,
      name: "First past the post",
      active: true,
      config: null,
      desc: GE15.modeText,
      fn: ctx => rememberPolls(ctx.stateResults)
    }];
    campaignTrail_temp.default_game_type = 1;
  } else if (typeof rFunc === "function") {
    // New Campaign Trail doesn't, so this wraps the function that prepares its poll map (rFunc)
    // and rewrites the seat estimate it shows (nnn)
    const original = rFunc;
    rFunc = (polls, mode) => {
      rememberPolls(polls);
      const latest = GE15.lastPolls;
      const settings = original(polls, mode);
      if (!settings) return settings;

      ["click", "mouseover"].forEach(event => {
        const handler = settings[event];
        if (!handler) return;
        settings[event] = function () {
          const answer = handler.apply(this, arguments);
          const total = GE15.tally(latest.states);
          GE15.lastPolls = latest;
          nnn = BLOCS.filter(bloc => total[bloc])
            .sort((a, b) => total[b] - total[a])
            .map(bloc => `<b>${bloc}</b> - ${total[bloc]}<br>`)
            .join("");
          return answer;
        };
      });
      return settings;
    };
  }

  // ----- The side panel on the poll and visit maps -----

  GE15.showSeat = map => {
    const box = document.getElementById("state_info");
    const estimate = document.getElementById("switchingEst");
    const code = map.hover;
    const poll = map.polls && map.polls.seats[code];
    if (!box || !poll) return;
    if (box.dataset.seat === code && box.querySelector(".ge15-seat")) return;   // already showing it
    if (!box.querySelector("ul")) return;   // the game hasn't filled the panel yet
    box.dataset.seat = code;

    const seat = GE15.seatData[poll.state].find(s => s.code === code);
    const issues = GE15.issues.map((issue, i) => {
      let stance = 1;
      while (stance < 7 && seat.issues[i] > parameters()["issue_stance_" + stance + "_max"]) stance++;
      return `<li>${issue.name} -- ${issue.stances[stance - 1]}</li>`;
    }).join("");

    box.innerHTML = `<h3>SEAT SUMMARY</h3>`
      + `<p class="ge15-seat">${code} ${poll.name}</p>`
      + `<p class="ge15-seats">${GE15.regionNames[poll.state]}</p>`
      + `<ul>${issues}</ul>`
      + `<p>Popular Votes: ${seat.votes.toLocaleString("en-US")}</p>`;

    // slrr is where both sites keep the text of this estimate
    slrr = BLOCS.map((bloc, i) => ({ bloc, share: poll.shares[i] }))
      .filter(x => x.share >= 0.05)
      .sort((a, b) => b.share - a.share)
      .map(x => `<b>${x.bloc}</b> - ${Math.round(100 * x.share)}%<br>`)
      .join("");
    if (estimate) estimate.innerHTML = slrr;
  };

  // ----- Wording -----

  const ALWAYS = [
    [/ELECTORAL VOTES/g, "SEATS"],
    [/Electoral Votes/g, "Seats"],
    [/Electoral Vote Estimate/g, "Seat Estimate"],
    [/Electoral Map/g, "Seat Map"]
  ];
  const DURING_CAMPAIGN = [
    [/STATE SUMMARY/g, "SEAT SUMMARY"],
    [/on a state to view/g, "on a seat to view"],
    [/Switch to State Estimate/g, "Back to This Seat"]
  ];
  const AFTER_ELECTION = [
    [/STATE RESULTS/g, "SEAT RESULTS"],
    [/Click on a state/g, "Click on a seat"],
    [/for (this|that) state/g, "for $1 seat"],
    [/by State/g, "by Seat"],
    [/View states by/g, "View seats by"],
    [/Select a state/g, "Select a seat"],
    [/Closest States/g, "Closest Seats"]
  ];

  function changeWording(gameWindow) {
    const texts = document.createTreeWalker(gameWindow, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = texts.nextNode())) {
      const before = node.nodeValue;
      let words = [];
      if (/electoral/i.test(before)) words = words.concat(ALWAYS);
      if (/state/i.test(before)) {
        if (GE15.final) words = words.concat(AFTER_ELECTION);
        else if (node.parentNode.closest("#overall_result, #state_info")) words = words.concat(DURING_CAMPAIGN);
      }
      const after = words.reduce((text, [from, to]) => text.replace(from, to), before);
      if (after !== before) node.nodeValue = after;
    }
  }

  // The game's own count puts vote shares against the wrong names when the order changes, so this rewrites the list
  function fixTally() {
    const list = document.querySelector("#overall_result > ul") || document.querySelector("#overall_result ul");
    const title = document.querySelector("#overall_result h3");
    const results = campaignTrail_temp.final_overall_results;
    if (!GE15.final || !results || !list || !title || title.textContent !== "ELECTION TALLY") return;

    const allVotes = add(results, r => r.popular_votes) || 1;
    const html = results.filter(r => r.popular_votes > 0).map(r => {
      const { color_hex, last_name } = campaignTrail_temp.candidate_json.find(c => c.pk === r.candidate).fields;
      const share = (100 * r.popular_votes / allVotes).toFixed(1);
      return `<li><span style="color:${color_hex};background-color:${color_hex}">--</span> <b>${last_name}</b> ${r.electoral_votes} / ${share}%</li>`;
    }).join("") || "<li>Waiting for the first results</li>";

    if (list.dataset.ge15 === html) return;
    list.innerHTML = html;
    list.dataset.ge15 = html;
  }

  // On the final map, adds the state under the name of the seat
  function nameState(map) {
    const box = document.getElementById("state_result");
    if (!GE15.final || !box || !map || !map.fills || box.querySelector(".ge15-seats")) return;
    const title = box.querySelector("p");
    const seat = title && campaignTrail_temp.states_json.find(s => s.fields.name === title.textContent.trim());
    if (!seat || !GE15.seats[seat.fields.abbr]) return;

    const line = document.createElement("p");
    line.className = "ge15-seats";
    line.innerHTML = GE15.regionNames[GE15.seats[seat.fields.abbr].state];
    title.after(line);
    box.querySelectorAll("p").forEach(p => {
      if (/^\s*Seats: 1\s*$/.test(p.textContent)) p.remove();   // every seat counts as one
    });
  }

  // New Campaign Trail offers American systems on its game mode screen. This leaves only ours.
  function fixGameModes() {
    if (Array.isArray(campaignTrail_temp.game_types)) return;
    const menu = document.getElementById("game_type_id");
    if (menu && menu.options.length > 1) {
      while (menu.options.length > 1) menu.remove(1);
      menu.options[0].textContent = "First past the post";
      menu.value = "1";
    }
    const text = document.getElementById("opponent_selection_description_window");
    if (text && !text.querySelector(".ge15-mode")) text.innerHTML = GE15.modeText;
  }

  function tidy() {
    const gameWindow = document.getElementById("game_window");
    if (!gameWindow) return;
    const map = $("#map_container").data("plugin-usmap");

    GE15.watchNight();
    changeWording(gameWindow);
    fixTally();
    if (GE15.final) {
      const mostSeats = document.querySelector('#sort_tab option[value="2"]');   // "most electoral votes" means nothing here
      if (mostSeats) mostSeats.remove();
    }
    if (!GE15.final && map && map.hover) GE15.showSeat(map);
    nameState(map);
    fixGameModes();
  }

  const gameWindow = document.getElementById("game_window");
  if (gameWindow) new MutationObserver(tidy).observe(gameWindow, { childList: true, subtree: true });
};



GE15.startMap = () => {
  const map = GE15.map;
  const colours = GE15.colours;
  const isGrey = colour => colour.toUpperCase() === colours.uncounted.toUpperCase();
  const colourOf = bloc => GE15.partyOf(bloc).color_hex;

  // A colour part of the way (0 to 1) from one colour to another
  function mix(from, to, amount) {
    const part = (colour, at) => parseInt(colour.slice(at, at + 2), 16);
    return "#" + [1, 3, 5].map(at => {
      const value = Math.round(part(from, at) + (part(to, at) - part(from, at)) * amount);
      return value.toString(16).padStart(2, "0");
    }).join("");
  }

  function SeatMap(element) {
    this.element = $(element);
  }

  SeatMap.prototype = {
    // ----- Drawing -----

    _init: function (options) {
      this.options = $.extend({ stateStyles: {}, stateHoverStyles: {}, stateSpecificStyles: {}, stateSpecificHoverStyles: {} }, options);
      this.final = !!GE15.final;
      this.polls = GE15.lastPolls;
      this.parts = {};   // the shapes of each seat: one on the map, and one more if it's in a zoomed-in box
      this.fills = {};   // the colour of each seat
      this.lines = {};   // the border of each state

      // The game looks for these
      this.stateShapes = {};
      this.stateHitAreas = {};
      this.labelShapes = {};
      this.labelTexts = {};
      this.labelHitAreas = {};

      if (!this.final) {
        campaignTrail_temp.states_json.forEach(s => { GE15.regionNames[s.fields.abbr] = s.fields.name; });
      }

      const container = this.element.get(0);
      this.paper = Raphael(container, this.element.width() || map.width, this.element.height() || map.height);
      this.paper.setViewBox(0, 0, map.width, map.height, true);

      Object.keys(map.seats).forEach(code => this.drawSeat(code, map.seats[code].shape));
      Object.keys(map.states).forEach(state => this.drawState(state));
      map.boxes.forEach(box => this.drawBox(box));
      Object.keys(this.parts).forEach(code => this.connect(code));

      if (this.final) {
        Object.keys(this.parts).forEach(code => {
          const style = this.options.stateSpecificStyles[code] || {};
          this.paint(code, style.fill || colours.uncounted);
        });
      } else {
        this.paintPolls();
      }
      this.addZoom(container);
    },

    drawSeat: function (code, shape) {
      const seat = this.paper.path(shape).attr({
        stroke: colours.seatBorder, "stroke-width": 0.35, "stroke-linejoin": "round", cursor: "pointer"
      });
      seat.node.setAttribute("data-seat", code);
      this.parts[code] = (this.parts[code] || []).concat(seat);
    },

    // Borders and boxes let the mouse through to the seats
    drawLine: function (line, style) {
      line.attr(style);
      line.node.style.pointerEvents = "none";
      return line;
    },

    drawState: function (state) {
      const border = this.drawLine(this.paper.path(map.states[state]),
        { stroke: colours.stateBorder, "stroke-width": 0.8, "stroke-linejoin": "round" });
      this.lines[state] = border.node;
      if (this.final) return;
      // When the game colours a state, colour its seats instead
      border.attr = () => {
        this.paintPolls();
        return border;
      };
      this.stateShapes[state] = border;
    },

    drawBox: function (box) {
      this.drawLine(this.paper.rect(...box.area), { stroke: "#111", "stroke-width": 0.7, "stroke-dasharray": "-" });
      this.paper.rect(...box.position).attr({ fill: colours.zoomBox, stroke: "#555", "stroke-width": 1 });
      Object.keys(box.seats).forEach(code => this.drawSeat(code, box.seats[code]));
      box.borders.forEach(shape => {
        this.drawLine(this.paper.path(shape), { stroke: colours.stateBorder, "stroke-width": 0.9 });
      });
    },

    // ----- The mouse -----

    connect: function (code) {
      const seatMap = this;
      const state = map.seats[code].state;
      const name = this.final ? code : state;   // what the game thinks was clicked

      if (!this.stateHitAreas[name]) this.stateHitAreas[name] = this.parts[code][0];
      if (this.final) {
        this.stateShapes[code] = {
          node: this.parts[code][0].node,
          attr: function (style) {
            if (style && style.fill) seatMap.paint(code, style.fill);
            return this;
          }
        };
      }

      this.parts[code].forEach(part => {
        $(part.node)
          .on("click", event => {
            if (this.dragged) return;
            this.hover = code;
            this.tellGame("click", event, name);
          })
          .on("mouseover", event => {
            this.hover = code;
            this.outline(code, colours.selected, 1.4);
            this.outlineState(state, true);
            this.tellGame("mouseover", event, name);
          })
          .on("mouseout", event => {
            this.outline(code, colours.seatBorder, 0.35);
            this.outlineState(state, false);
            this.tellGame("mouseout", event, name);
          });
      });
    },

    tellGame: function (type, event, name) {
      if (this.options[type]) this.options[type](event, { name, shape: this.stateShapes[name] });
      if (this.final || type === "mouseout") return;
      const box = document.getElementById("state_info");
      if (box) box.dataset.seat = "";
      GE15.showSeat(this);
    },

    outline: function (code, colour, width) {
      this.parts[code].forEach(part => {
        part.node.setAttribute("stroke", colour);
        part.node.setAttribute("stroke-width", width);
      });
    },

    // You visit a whole state, so the visit map outlines the state as well
    outlineState: function (state, on) {
      if (document.querySelector(".visit_text")) this.lines[state].setAttribute("stroke-width", on ? 2.6 : 0.8);
    },

    // ----- Colours -----

    paint: function (code, fill) {
      if (this.final && !isGrey(fill)) fill = colourOf(GE15.seats[code].winner);
      if (this.fills[code] === fill) return;
      this.fills[code] = fill;
      this.parts[code].forEach(part => part.node.setAttribute("fill", fill));
    },

    // Poll colours get stronger as the lead grows
    paintPolls: function () {
      if (!this.polls) return;
      const chosen = campaignTrail_temp.margin_format;
      const base = /^#[0-9a-f]{6}$/i.test(chosen) ? chosen : "#FFFFFF";
      Object.keys(this.parts).forEach(code => {
        const { winner, margin } = this.polls.seats[code];
        this.paint(code, mix(base, colourOf(winner), Math.min(1, 0.22 + margin * 3)));
      });
    },

    // ----- Zooming -----

    addZoom: function (container) {
      const seatMap = this;
      const svg = this.paper.canvas;
      const view = GE15.view = GE15.view || { x: 0, y: 0, zoom: 1 };
      const between = (low, value, high) => Math.max(low, Math.min(high, value));

      function button(text, label, factor) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = text;
        b.setAttribute("aria-label", label);
        b.onclick = () => zoomBy(factor, 0.5, 0.5);
        return b;
      }
      const plus = button("+", "Zoom in", 1.7);
      const minus = button("\u2212", "Zoom out", 1 / 1.7);
      const buttons = document.createElement("div");
      buttons.className = "ge15-zoom";
      buttons.append(plus, minus);
      container.appendChild(buttons);

      function show() {
        const width = map.width / view.zoom, height = map.height / view.zoom;
        view.x = between(0, view.x, map.width - width);
        view.y = between(0, view.y, map.height - height);
        svg.setAttribute("viewBox", [view.x, view.y, width, height].join(" "));
        svg.style.cursor = view.zoom > 1 ? "grab" : "";
        plus.disabled = view.zoom >= 8;
        minus.disabled = view.zoom <= 1;
      }

      // x and y are the point that stays still, from 0 to 1 across the map
      function zoomBy(factor, x, y) {
        const zoom = between(1, view.zoom * factor, 8);
        view.x += x * map.width * (1 / view.zoom - 1 / zoom);
        view.y += y * map.height * (1 / view.zoom - 1 / zoom);
        view.zoom = zoom;
        show();
      }

      // Scrolling moves the page as usual until the map is zoomed in
      svg.addEventListener("wheel", event => {
        if (view.zoom === 1 && !event.ctrlKey) return;
        event.preventDefault();
        const box = svg.getBoundingClientRect();
        zoomBy(Math.exp(-event.deltaY / 300), (event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
      }, { passive: false });

      let drag = null;
      svg.addEventListener("mousedown", event => {
        seatMap.dragged = false;
        if (view.zoom === 1) return;
        drag = { mouseX: event.clientX, mouseY: event.clientY, x: view.x, y: view.y };
        event.preventDefault();
      });
      svg.addEventListener("mousemove", event => {
        if (!event.buttons) drag = null;
        if (!drag) return;
        const right = event.clientX - drag.mouseX, down = event.clientY - drag.mouseY;
        if (Math.abs(right) + Math.abs(down) > 4) seatMap.dragged = true;   // less than that is a click
        if (!seatMap.dragged) return;
        const box = svg.getBoundingClientRect();
        view.x = drag.x - right / box.width * map.width / view.zoom;
        view.y = drag.y - down / box.height * map.height / view.zoom;
        show();
      });
      svg.addEventListener("mouseup", () => { drag = null; });
      show();
    }
  };

  // Puts this map in place of the US map. The game can load its own again after code 1, so code 2 calls this too.
  GE15.installMap = () => {
    $.fn.usmap = function (options) {
      return this.each(function () {
        if ($(this).data("plugin-usmap")) return;
        const seatMap = new SeatMap(this);
        $(this).data("plugin-usmap", seatMap);
        seatMap._init(options);
      });
    };
  };
  GE15.installMap();

  // ----- Layout -----
  const OPEN_MAP = '#game_window:has(#main_content_area:not([style*="display: none"]) #map_container)';
  const style = document.createElement("style");
  style.textContent = `
    #game_window:has(#results_container, #overall_details_container) {
      height: auto;
      min-height: 45em;
      padding-bottom: 0.8em;
    }
    #game_window:has(#results_container, #overall_details_container) #main_content_area {
      height: auto;
      display: flow-root;
    }
    #results_container,
    #overall_details_container {
      height: auto !important;
      display: flow-root;
    }
    #game_window:has(#results_container, #overall_details_container) #map_footer {
      position: static;
      transform: none;
      width: auto;
      margin: 0.7em 0 0;
    }
    #results_container .person_image {
      max-width: 210px;
    }
    #final_results_description {
      display: flow-root;
    }
    ${OPEN_MAP} {
      height: auto;
      padding-bottom: 0.8em;
    }
    ${OPEN_MAP} #main_content_area {
      height: auto;
      display: flow-root;
      overflow: visible;
    }
    #main_content_area #map_container {
      width: ${map.width}px;
      height: ${map.height}px;
      box-sizing: content-box;
      position: relative;
      margin-left: 0.7em;
      overflow: hidden;
    }
    #main_content_area #map_container + #menu_container {
      height: ${map.height + 6}px;
      width: calc(100% - ${map.width + 6}px - 2.8em);
      margin-left: 0.9em;
    }
    #map_container + #menu_container,
    #map_container + #menu_container > div {
      background: none !important;
    }
    #map_container path,
    #map_container rect {
      vector-effect: non-scaling-stroke;
    }
    #map_container + #menu_container > div {
      height: 50%;
    }
    #map_container + #menu_container > div > div {
      height: calc(100% - 0.5em);
      margin: 0;
      box-sizing: border-box;
      overflow: auto;
    }
    #map_container + #menu_container > div + div > div {
      margin-top: 0.5em;
    }
    ${OPEN_MAP} #map_footer,
    ${OPEN_MAP} #map_footer_visit,
    ${OPEN_MAP} .visit_text {
      position: static;
      transform: none;
      width: auto;
      margin: 0.7em 0 0;
      clear: both;
    }
    #overall_result ul {
      margin: 0.5em 0 0.5em 0.8em;
      padding: 0;
      font-size: 1em;
    }
    #overall_result li {
      line-height: 1.5;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    #overall_result p {
      margin: 0.5em 0;
    }
    #overall_result button {
      margin: 0.25em;
    }
    #state_info p,
    #state_result p {
      margin: 0.45em 0.3em;
    }
    #state_info ul,
    #state_result ul {
      margin: 0.6em 0.3em 0 0.6em;
      padding: 0;
    }
    #state_info li {
      line-height: 1.3;
      margin: 0;
      padding: 2px 0;
      font-size: 0.95em;
    }
    #state_result li {
      line-height: 1.5;
      margin: 0;
    }
    #state_info .ge15-seats,
    #state_result .ge15-seats {
      font-weight: 400;
      margin-top: -0.2em;
    }
    .ge15-seat {
      font-size: 1.1em;
    }
    .ge15-zoom {
      position: absolute;
      left: 8px;
      bottom: 8px;
      z-index: 5;
    }
    .ge15-zoom button {
      display: block;
      width: 26px;
      height: 26px;
      margin: 0 0 4px;
      padding: 0;
      font: bold 16px/1 sans-serif;
      color: #222;
      background: #fff;
      border: 1px solid #888;
      border-radius: 4px;
      cursor: pointer;
    }
    .ge15-zoom button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    #overall_vote_statistics table {
      font-size: 0.8em;
    }
    #overall_vote_statistics br {
      display: none;
    }
  `;
  document.head.appendChild(style);
};

GE15.startNight = () => {
  const settings = GE15.nightSettings;
  const MAJORITY = 112;

  // How far a seat has got
  const NOT_STARTED = 0, COUNTING = 1, UNOFFICIAL = 2, OFFICIAL = 3;

  // ----- Small helpers -----

  const element = id => document.getElementById(id);
  const comma = number => number.toLocaleString("en-US");
  const colourOf = bloc => GE15.partyOf(bloc).color_hex;
  const SMALL = ["WARISAN", "GTA", "OTH"];   // share one bar in the seat count, as "Others"
  const winnerMark = colour => `<svg class="n15-tick" viewBox="0 0 24 24" fill="none" stroke="${colour}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11v1a9 9 0 1 1-5.3-8.2"/><path d="M22 4 12 14l-3-3"/></svg>`;
  const chip = bloc => `<i class="n15-chip" style="background:${colourOf(bloc)}"></i>`;
  const nudge = () => Math.random() + Math.random() + Math.random() - 1.5;   // -1.5 to 1.5, usually near 0

  // 420 -> "1:00 AM"
  function clock(minutes) {
    const hour = Math.floor(18 + minutes / 60) % 24;
    const minute = String(minutes % 60).padStart(2, "0");
    return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
  }

  // The colour of an unofficial result: halfway to white
  function pale(colour) {
    const parts = [1, 3, 5].map(at => parseInt(colour.slice(at, at + 2), 16));
    return `rgb(${parts.map(x => Math.round(x + (255 - x) / 2)).join(",")})`;
  }

  // ----- Names -----

  // Anwar stands where the player sent him, so his name moves with him
  function findAnwarSeat() {
    const seats = GE15.anwarSeats || {};   // set in code 2
    const answer = (campaignTrail_temp.player_answers || []).filter(a => seats[a]).pop();
    return seats[answer] || null;
  }

  function bigName(code, bloc, anwarSeat) {
    if (bloc === "PH" && code === anwarSeat) return "Anwar Ibrahim";
    const name = (settings.bigNames[code] || {})[bloc] || "";
    return name === "Anwar Ibrahim" ? "" : name;
  }

  function candidateName(code, bloc, anwarSeat) {
    const name = bigName(code, bloc, anwarSeat) || (GE15.people[code] || {})[bloc] || "";
    return name === "Anwar Ibrahim" && code !== anwarSeat ? "" : name;
  }

  // ----- The timetable -----

  // When a pace such as [[165, 0], [220, 5]] reaches this number of seats
  function timeOf(pace, seats) {
    const i = pace.findIndex((point, n) => n > 0 && seats <= point[1]);
    if (i < 0) return pace[pace.length - 1][0];
    const [startTime, startSeats] = pace[i - 1], [endTime, endSeats] = pace[i];
    return startTime + (endTime - startTime) * (seats - startSeats) / (endSeats - startSeats);
  }

  // Decides when each seat starts counting, is called unofficially, and is made official
  function makeTimetable() {
    const list = campaignTrail_temp.final_state_results.map(({ abbr, result }) => {
      const outcome = GE15.seats[abbr];
      const votes = result.reduce((sum, r) => sum + r.votes, 0);
      return {
        code: abbr,
        name: outcome.name,
        state: outcome.state,
        winner: outcome.winner,
        votes,
        majority: Math.max(1, Math.round(outcome.margin * votes)),
        // skew: how misleading the first boxes are
        parties: GE15.blocs.map((bloc, i) => ({ bloc, share: outcome.shares[i], skew: nudge() * 0.55 })).filter(p => p.share > 0),
        // big and close seats take longer, Sarawak is quicker
        slowness: votes / 90000 + (outcome.margin < 0.05 ? 0.7 : 0) + (outcome.state === "SWK" ? -0.6 : 0) + nudge() * 0.7
      };
    });

    function spread(order, pace, save) {
      list.slice().sort((a, b) => a[order] - b[order]).forEach((seat, i) => { seat[save] = timeOf(pace, i + 1); });
    }
    spread("slowness", settings.unofficialPace, "unofficialAt");
    list.forEach(seat => { seat.paperwork = seat.unofficialAt + 60 * nudge(); });
    spread("paperwork", settings.officialPace, "officialAt");

    list.forEach(seat => {
      const real = settings.realTimes[seat.code];
      if (real) [seat.unofficialAt, seat.officialAt] = real;
      // The unofficial result has to come first
      if (seat.officialAt < seat.unofficialAt + 10) {
        if (real || seat.state === "SWK") seat.unofficialAt = Math.min(seat.unofficialAt, seat.officialAt);
        else seat.unofficialAt = Math.max(settings.start + 90, seat.officialAt - 15);
      }
      seat.startsAt = Math.min(seat.unofficialAt - 45, 40 + Math.random() * 70);
    });
    return list;
  }

  // The count in one seat at a given time. Early leads can be wrong, because the first boxes don't look like the whole seat.
  function countAt(seat, time) {
    let done = (time - seat.startsAt) / (seat.unofficialAt - seat.startsAt);
    if (time >= seat.unofficialAt) done = 1;
    else if (time <= seat.startsAt) done = 0;
    else done = Math.min(0.97, Math.max(0.02, done));

    const skewed = seat.parties.map(p => ({ bloc: p.bloc, share: p.share * Math.exp(p.skew * (1 - done) * 1.6) }));
    const sum = skewed.reduce((total, p) => total + p.share, 0);
    const parties = skewed.map(p => ({ bloc: p.bloc, share: p.share / sum, votes: Math.floor(p.share / sum * seat.votes * done) }));
    parties.sort((a, b) => {
      if (done === 1 && a.bloc === seat.winner) return -1;
      if (done === 1 && b.bloc === seat.winner) return 1;
      return b.votes - a.votes;
    });
    return { percent: Math.round(100 * done), parties };
  }

  // ----- The night itself -----

  function openNight() {
    const map = $("#map_container").data("plugin-usmap");
    const anwarSeat = findAnwarSeat();
    const seats = makeTimetable();
    const night = GE15.night = {
      time: settings.start,
      wait: settings.wait,
      speed: 1,
      running: true,
      showUnofficial: true,
      picked: null,   // the seat the player clicked
      feed: [],       // the latest results, newest first
      next
    };

    function stageOf(seat, time = night.time) {
      if (time >= seat.officialAt) return OFFICIAL;
      if (time >= seat.unofficialAt) return UNOFFICIAL;
      return time > seat.startsAt ? COUNTING : NOT_STARTED;
    }
    const isBig = seat => seat.code === anwarSeat || !!settings.bigNames[seat.code];

    // ----- Building the screen -----

    const bar = document.createElement("div");
    bar.id = "n15_bar";
    bar.innerHTML = `
      <b class="n15-live"><i></i>LIVE</b>
      <b id="n15_clock"></b>
      <span id="n15_status"></span>
      <span id="n15_speed">
        <button type="button" data-speed="0" aria-label="Pause">II</button>
        <button type="button" data-speed="1">1x</button>
        <button type="button" data-speed="2">2x</button>
        <button type="button" data-speed="5">5x</button>
      </span>`;
    element("main_content_area").insertBefore(bar, element("map_container"));

    const popups = document.createElement("div");
    popups.id = "n15_pops";
    popups.setAttribute("aria-live", "polite");
    element("map_container").appendChild(popups);

    element("overall_result").innerHTML = `
      <h3>LATEST SEAT COUNT</h3>
      <p class="n15-need">SIMPLE MAJORITY: ${MAJORITY} SEATS</p>
      <div id="n15_tally"></div>
      <label class="n15-check"><input type="checkbox" checked> Include unofficial</label>`;
    document.querySelector(".n15-check input").onchange = event => {
      night.showUnofficial = event.target.checked;
      draw();
    };

    // The side panel
    const panel = element("state_result");
    panel.addEventListener("click", event => {
      const result = event.target.closest("[data-seat]");
      if (result) night.picked = result.dataset.seat;
      else if (event.target.closest(".n15-back")) night.picked = null;
      else return;
      drawPanel();
    });
    map.options.click = () => {
      night.picked = map.hover;
      drawPanel();
    };
    map.options.mouseover = () => drawPanel(map.hover);
    map.options.mouseout = () => drawPanel();

    // ----- Drawing -----

    function countSeats() {
      const count = { official: 0, unofficial: 0, blocs: {} };
      GE15.blocs.forEach(bloc => { count.blocs[bloc] = { official: 0, unofficial: 0 }; });
      seats.forEach(seat => {
        const stage = stageOf(seat);
        if (stage < UNOFFICIAL) return;
        const kind = stage === OFFICIAL ? "official" : "unofficial";
        count[kind]++;
        count.blocs[seat.winner][kind]++;
      });
      return count;
    }

    function draw() {
      const count = countSeats();
      element("n15_clock").textContent = clock(night.time);
      element("n15_status").innerHTML = `<span>Seats <b>${seats.length}</b></span>`
        + `<span class="n15-official">Official <b>${count.official}</b></span>`
        + `<span class="n15-unofficial">Unofficial <b>${count.unofficial}</b></span>`
        + `<span>Awaiting <b>${seats.length - count.official - count.unofficial}</b></span>`;

      const rows = GE15.blocs.filter(bloc => !SMALL.includes(bloc)).map(bloc => seatBar(bloc, [bloc], count));
      rows.sort((a, b) => b.total - a.total);
      rows.push(seatBar("Others", SMALL, count));
      element("n15_tally").innerHTML = rows.map(row => row.html).join("");

      drawMap();
      drawPanel();
    }

    // One line of the seat count
    function seatBar(label, blocs, count) {
      const width = number => `width:${100 * number / seats.length}%`;
      let official = 0, unofficial = 0, blocks = "";
      blocs.forEach(bloc => {
        const now = count.blocs[bloc];
        official += now.official;
        unofficial += now.unofficial;
        blocks += `<i style="${width(now.official)};background:${colourOf(bloc)}"></i>`;
        if (night.showUnofficial) blocks += `<i style="${width(now.unofficial)};background:${pale(colourOf(bloc))}"></i>`;
      });
      const total = official + (night.showUnofficial ? unofficial : 0);
      const colour = blocs.length === 1 ? colourOf(blocs[0]) : "#3a3a3a";
      const html = `<div class="n15-race">
        <p><b>${label}</b><small>Official ${official} | Unoff. ${unofficial}</small><b class="n15-big" style="color:${colour}">${total}</b></p>
        <div class="n15-track">${blocks}<u style="left:${100 * MAJORITY / seats.length}%"></u></div>
      </div>`;
      return { total, html };
    }

    function drawMap() {
      seats.forEach(seat => {
        const stage = stageOf(seat);
        let fill = GE15.colours.uncounted;
        if (stage === OFFICIAL) fill = colourOf(seat.winner);
        if (stage === UNOFFICIAL && night.showUnofficial) fill = pale(colourOf(seat.winner));
        if (seat.fill === fill) return;
        seat.fill = map.fills[seat.code] = fill;
        map.parts[seat.code].forEach(part => part.node.setAttribute("fill", fill));
      });
    }

    function drawPanel(hovered) {
      const code = hovered || night.picked;
      const html = code ? seatPanel(seats.find(seat => seat.code === code), !hovered) : feedPanel();
      if (panel.dataset.html === html) return;
      panel.dataset.html = html;
      panel.innerHTML = html;
    }

    function feedPanel() {
      if (!night.feed.length) return `<h3>LATEST RESULTS</h3><p>Counting has begun. Point at a seat to follow it.</p>`;
      const results = night.feed.slice(0, 14).map(({ seat, stage, time }) =>
        `<li data-seat="${seat.code}" style="border-color:${colourOf(seat.winner)}">
          <small>${clock(time)}<span class="${stage === OFFICIAL ? "n15-official" : "n15-unofficial"}">${stage === OFFICIAL ? "Official" : "Unofficial"}</span></small>
          <b>${seat.name}</b> ${seat.winner}</li>`);
      return `<h3>LATEST RESULTS</h3><ul class="n15-feed">${results.join("")}</ul>`;
    }

    function seatPanel(seat, withBack) {
      const stage = stageOf(seat);
      const { percent, parties } = countAt(seat, night.time);
      const label = ["Counting not started", `Counting, ${percent}% in`, "Unofficial", "Official"][stage];
      const [first, second] = parties;
      const called = stage >= UNOFFICIAL;
      const gap = called ? seat.majority : first.votes - second.votes;
      const colour = stage === NOT_STARTED || !gap ? "#c9c9c9" : colourOf(first.bloc);

      let html = `<div class="n15-card" style="border-color:${colour}">
        <div class="n15-head">
          <p><small>${GE15.regionNames[seat.state]}</small><br><b>${seat.code} ${seat.name}</b></p>`;
      if (stage !== NOT_STARTED) {
        html += `<p class="n15-gap"><small>${called ? "Majority" : "Lead"}</small><br><b style="color:${colour}">${comma(gap)}</b></p>`;
      }
      html += `</div><div class="n15-line"><p class="n15-tag n15-stage${stage}">${label}</p>`
        + (withBack ? `<button type="button" class="n15-back">Back</button>` : "") + `</div>`;
      if (stage === NOT_STARTED) return html + `</div>`;

      html += `<p class="n15-cols"><span>Candidate</span><span>Votes</span></p><ul class="n15-rows">`
        + parties.slice(0, 5).map((p, place) => `<li style="border-color:${colourOf(p.bloc)}">
          <span><small>${candidateName(seat.code, p.bloc, anwarSeat).toUpperCase()}</small><b>${p.bloc}</b></span>
          ${called && place === 0 ? winnerMark(colour) : ""}
          <span class="n15-votes"><b>${comma(p.votes)}</b><small>${(100 * p.share).toFixed(1)}%</small></span></li>`).join("")
        + `</ul>`;
      return html + `<p class="n15-foot">Votes counted: ${comma(parties.reduce((sum, p) => sum + p.votes, 0))}</p></div>`;
    }

    // ----- Popups -----

    function popup({ kind, title, text, colour = "#c19a6b", big }) {
      const box = document.createElement("div");
      box.className = big ? "n15-pop n15-star" : "n15-pop";
      box.style.borderTopColor = colour;
      box.innerHTML = `<small>${kind}<span>${clock(night.time)}</span></small><b>${title}</b>${text ? `<div>${text}</div>` : ""}`;
      popups.prepend(box);
      while (popups.children.length > 2) popups.lastChild.remove();
      setTimeout(() => box.remove(), (big ? settings.bigPopupTime : settings.popupTime) / Math.max(1, night.speed));
    }

    function announceSeat({ seat, stage }) {
      const winner = bigName(seat.code, seat.winner, anwarSeat);
      const losers = seat.code === anwarSeat ? ["Anwar Ibrahim"]
        : Object.keys(settings.bigNames[seat.code] || {}).map(bloc => bigName(seat.code, bloc, anwarSeat)).filter(name => name);

      let title = `${seat.winner} wins ${seat.name}`;
      if (winner) title = `${winner} wins ${seat.name}`;
      else if (losers.length) title = `${losers[0]} loses ${seat.name}`;

      popup({
        kind: stage === OFFICIAL ? "OFFICIAL RESULT" : "UNOFFICIAL RESULT",
        title,
        text: `<span class="n15-popgap">${seat.winner} majority <b style="color:${colourOf(seat.winner)}">${comma(seat.majority)}</b></span>`,
        colour: colourOf(seat.winner),
        big: isBig(seat)
      });
    }

    function announceGroup(results) {
      if (results.length === 1) return announceSeat(results[0]);
      const won = {};
      results.forEach(({ seat }) => { won[seat.winner] = (won[seat.winner] || 0) + 1; });
      const order = Object.keys(won).sort((a, b) => won[b] - won[a]);
      popup({
        kind: "RESULTS UPDATE",
        title: `${results.length} more seats in`,
        text: order.map(bloc => `<span class="n15-nb">${chip(bloc)}${bloc} +${won[bloc]}</span>`).join(" "),
        colour: colourOf(order[0])
      });
    }

    // Before the first results, follows the early leads in the big names' seats. Some of them will turn round.
    function announceLead() {
      if (night.time % 15 || night.time > 200) return;
      const open = seats.filter(seat => stageOf(seat) === COUNTING && !seat.leadShown && isBig(seat));
      if (!open.length) return;
      const seat = open.find(s => s.code === anwarSeat) || open[Math.floor(Math.random() * open.length)];
      const { percent, parties: [first, second] } = countAt(seat, night.time);
      if (first.votes === second.votes) return;
      seat.leadShown = true;
      popup({
        kind: "EARLY COUNT",
        title: `${candidateName(seat.code, first.bloc, anwarSeat) || first.bloc} leads in ${seat.name}`,
        text: `${first.bloc} ahead by ${comma(first.votes - second.votes)}, ${percent}% in`,
        colour: colourOf(first.bloc)
      });
    }

    const waiting = [];                       // smaller seats, announced together so the popups can be read
    let lastGroup = settings.start;
    const milestones = [50, 100, 150, 200];   // official results
    const majorities = {};                    // who has already been announced as passing 112

    function announceResults(before) {
      const fresh = seats.map(seat => ({ seat, stage: stageOf(seat), time: night.time }))
        .filter(({ seat, stage }) => stage >= UNOFFICIAL && stage > stageOf(seat, before));

      fresh.forEach(result => {
        night.feed.unshift(result);
        flash(result.seat);
      });
      // Each seat is announced once, when it's first called
      fresh.filter(({ seat }) => !seat.announced).forEach(result => {
        result.seat.announced = true;
        if (isBig(result.seat)) announceSeat(result);
        else waiting.push(result);
      });
      if (waiting.length && night.time - lastGroup >= 15) {
        lastGroup = night.time;
        announceGroup(waiting.splice(0));
      }

      const count = countSeats();
      if (milestones.length && count.official >= milestones[0]) {
        while (milestones.length && count.official >= milestones[0]) milestones.shift();
        const leaders = GE15.blocs.slice().sort((a, b) => count.blocs[b].official - count.blocs[a].official).slice(0, 3);
        popup({
          kind: "ELECTION COMMISSION",
          title: `${count.official} seats now official`,
          text: leaders.map(bloc => `${chip(bloc)}${bloc} ${count.blocs[bloc].official}`).join(" &nbsp;")
        });
      }
      GE15.blocs.forEach(bloc => {
        const { official, unofficial } = count.blocs[bloc];
        if (majorities[bloc] || official + unofficial < MAJORITY) return;
        majorities[bloc] = true;
        popup({ kind: "BREAKING", title: `${bloc} passes ${MAJORITY} seats`, text: "Enough to form a government.", colour: colourOf(bloc), big: true });
      });
    }

    function flash(seat) {
      map.parts[seat.code].forEach(part => {
        part.node.classList.add("n15-new");
        setTimeout(() => part.node.classList.remove("n15-new"), 900);
      });
    }

    // ----- The clock -----

    function tick() {
      if (!element("n15_bar")) {   // the player has gone to the final results
        night.running = false;
        return;
      }
      const before = night.time;
      night.time += settings.step;
      announceResults(before);
      announceLead();
      draw();
      if (night.time < settings.end) return next();

      night.running = false;
      bar.classList.add("n15-done");
      bar.querySelector(".n15-live").textContent = "COMPLETE";
      popup({ kind: "ELECTION COMMISSION", title: `All ${seats.length} results are official`, big: true });
    }

    function next() {
      clearTimeout(window.results_timeout);
      if (night.speed && night.running) window.results_timeout = setTimeout(tick, night.wait / night.speed);
    }

    const speedButtons = bar.querySelectorAll("button");
    function setSpeed(speed) {
      night.speed = speed;
      speedButtons.forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.speed) === speed)));
      next();
    }
    speedButtons.forEach(b => { b.onclick = () => setSpeed(Number(b.dataset.speed)); });

    popup({
      kind: "POLLS CLOSED",
      title: "Counting is under way",
      text: "Unofficial results will come first. The Election Commission will issue official results once counting has finished.",
      big: true
    });
    draw();
    setSpeed(1);
  }

  // Called whenever the game redraws its window. When the opening message appears, its OK button starts our night.
  GE15.watchNight = () => {
    const button = document.querySelector("#election_night_window #ok_button");
    if (!GE15.final || !button || button.dataset.n15) return;
    const ours = button.cloneNode(true);   // a copy
    ours.dataset.n15 = "1";
    button.replaceWith(ours);
    ours.onclick = () => {
      $("#election_night_overlay, #election_night_window").remove();
      openNight();
    };
    window.results_timeout = window.results_timeout || 0;
  };

  // ----- Layout, after Astro Awani's results pages -----
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&display=swap";
  document.head.appendChild(font);

  const NIGHT = "#main_content_area:has(#n15_bar)";
  const style = document.createElement("style");
  style.textContent = `
    ${NIGHT}, ${NIGHT} button, ${NIGHT} + #map_footer button {
      font-family: "Proxima Nova", Figtree, "Segoe UI", Arial, sans-serif;
      color: #3a3a3a;
    }
    .n15-official { color: #1e8a4c; }
    .n15-unofficial { color: #b86e00; }

    /* The bar along the top */
    #n15_bar {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 0 15px 8px 9px;
      padding: 6px 10px;
      background: #f8f9fa;
      border: 1px solid #e8e8e8;
      border-radius: 10px;
      font-size: 14px;
      text-align: left;
    }
    #n15_bar .n15-live {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 3px 9px;
      background: #ee2a24;
      color: #fff;
      border-radius: 3px;
      font-size: 13px;
      letter-spacing: 0.14em;
    }
    .n15-live i {
      width: 8px;
      height: 8px;
      background: #fff;
      border-radius: 50%;
      animation: n15live 1.6s infinite;
    }
    @keyframes n15live { 50% { opacity: 0.25; } }
    #n15_bar.n15-done .n15-live { background: #1e8a4c; }
    #n15_clock {
      min-width: 82px;
      color: #c19a6b;
      font-size: 19px;
    }
    #n15_status span { margin-right: 14px; }
    #n15_speed {
      margin-left: auto;
      white-space: nowrap;
    }
    #n15_speed button {
      margin: 0 0 0 4px;
      padding: 3px 11px;
      font-size: 12px;
      font-weight: 600;
      background: #fff;
      border: 1px solid #d5d5d5;
      border-radius: 20px;
      cursor: pointer;
    }
    ${NIGHT} #n15_speed button[aria-pressed="true"] {
      background: #c19a6b;
      border-color: #c19a6b;
      color: #fff;
    }

    /* The map and the two panels */
    ${NIGHT} #map_container,
    ${NIGHT} #overall_result,
    ${NIGHT} #state_result {
      border: 1px solid #e8e8e8 !important;
      border-radius: 10px;
      background-color: #f8f9fa !important;
    }
    ${NIGHT} #map_container { box-sizing: border-box; border-width: 3px !important; }
    ${NIGHT} #map_container rect[stroke="#555"], ${NIGHT} #map_container rect[stroke="#555555"] { fill: #f8f9fa; }
    ${NIGHT} #overall_result,
    ${NIGHT} #state_result { box-sizing: border-box; overflow-x: hidden; padding: 7px 9px; }
    ${NIGHT} #menu_container > div:first-child > div { height: 278px !important; }
    ${NIGHT} #menu_container > div:first-child { height: 286px !important; }
    ${NIGHT} #menu_container > div + div > div { height: 230px !important; }
    ${NIGHT} #menu_container > div + div { height: 230px !important; }
    ${NIGHT} #menu_container h3 {
      margin: 0 0 4px;
      padding: 0;
      background: none;
      border: 0;
      color: #767676;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-align: left;
    }
    ${NIGHT} #menu_container p { margin: 0; line-height: 1.2; text-align: left; }
    ${NIGHT} #menu_container small { font-size: 10.5px; font-weight: 400; }
    ${NIGHT} + #map_footer button {
      padding: 5px 14px;
      background: #fff;
      border: 1px solid #d5d5d5;
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
    }

    /* Seat count */
    #overall_result .n15-need {
      margin-bottom: 5px !important;
      color: #c0392b;
      font-size: 11px;
      font-weight: 600;
    }
    .n15-race { margin-bottom: 6px; }
    ${NIGHT} .n15-race p {
      display: flex;
      align-items: baseline;
      gap: 6px;
      font-size: 13px;
    }
    .n15-race .n15-big { margin-left: auto; font-size: 16px; line-height: 1; }
    .n15-track {
      position: relative;
      display: flex;
      height: 10px;
      margin-top: 2px;
      background: #e7eaec;
      border-radius: 2px;
    }
    .n15-track i { height: 100%; }
    .n15-track i:first-child { border-radius: 2px 0 0 2px; }
    .n15-track u {
      position: absolute;
      top: -2px;
      bottom: -2px;
      width: 2px;
      background: #c0392b;
    }
    .n15-check {
      display: block;
      margin: 0;
      font-size: 11.5px;
      text-align: left;
      cursor: pointer;
    }
    .n15-check input { margin: 0 3px 0 0; vertical-align: -2px; accent-color: #c19a6b; }

    /* Latest results */
    #state_result .n15-feed,
    #state_result .n15-rows { margin: 0; padding: 0; list-style: none; text-align: left; }
    #state_result .n15-feed li {
      margin: 0;
      padding: 3px 0 3px 7px;
      border-left: 6px solid;
      font-size: 13px;
      line-height: 1.25;
      cursor: pointer;
    }
    #state_result .n15-feed li + li { margin-top: 5px; }
    #state_result .n15-feed li:hover { background: #fff; }
    #state_result .n15-feed small { display: flex; justify-content: space-between; }

    /* One seat */
    #state_result .n15-card {
      margin: -7px -9px 0;
      padding: 7px 9px 0;
      background: #fff;
      border-top: 6px solid;
    }
    .n15-head { display: flex; justify-content: space-between; gap: 6px; font-size: 13.5px; }
    #state_result .n15-gap { text-align: right; }
    .n15-gap b { font-size: 19px; line-height: 1; }
    .n15-line { display: flex; justify-content: space-between; margin: 5px 0; }
    #state_result .n15-tag {
      padding: 2px 8px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      background: #e7eaec;
    }
    #state_result .n15-stage2 { background: #f39c12; color: #2b1a00; }
    #state_result .n15-stage3 { background: #1e8a4c; color: #fff; }
    #state_result .n15-cols {
      display: flex;
      justify-content: space-between;
      padding-bottom: 3px;
      border-bottom: 1px solid #dee2e6;
      color: #767676;
      font-size: 11px;
    }
    #state_result .n15-rows li {
      display: flex;
      align-items: center;
      gap: 4px;
      margin: 5px 0;
      padding: 0 0 0 7px;
      border-left: 6px solid;
      font-size: 13.5px;
      line-height: 1.15;
    }
    .n15-rows li > span > * { display: block; }
    .n15-votes { margin-left: auto; text-align: right; }
    .n15-tick { flex: none; width: 21px; height: 21px; margin-left: auto; }
    .n15-tick + .n15-votes { margin-left: 0; }
    #state_result .n15-foot {
      margin: 0 -9px;
      padding: 6px 9px;
      background: #f2f6f9;
      font-size: 11.5px;
      font-weight: 600;
    }
    ${NIGHT} .n15-back {
      margin: 0;
      padding: 2px 10px;
      background: #c19a6b;
      border: 0;
      border-radius: 20px;
      color: #fff;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }

    /* Popups */
    #n15_pops {
      position: absolute;
      left: 345px;
      top: 6px;
      width: 172px;
      z-index: 6;
      pointer-events: none;
    }
    .n15-pop {
      margin-bottom: 5px;
      padding: 3px 7px 4px;
      background: #fff;
      border-top: 4px solid;
      border-radius: 4px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.22);
      font-size: 11.5px;
      line-height: 1.2;
      text-align: left;
      animation: n15in 0.25s ease-out;
    }
    .n15-pop small {
      display: flex;
      justify-content: space-between;
      color: #767676;
      font-size: 9px;
    }
    .n15-star > b { font-size: 12.5px; }
    .n15-popgap { display: flex; justify-content: space-between; align-items: baseline; }
    .n15-popgap b { font-size: 14px; line-height: 1.1; }
    @keyframes n15in { from { transform: translateY(-10px); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) {
      .n15-pop, .n15-live i { animation: none; }
    }
    .n15-nb { white-space: nowrap; margin-right: 5px; }
    .n15-chip { display: inline-block; width: 9px; height: 9px; margin-right: 4px; border-radius: 2px; }
    #map_container path.n15-new { stroke: #111; stroke-width: 1.6; }
  `;
  document.head.appendChild(style);
};


GE15.issues = [
  { pk: 1, name: "Cost of Living", stances: ["Slash", "Trim", "Target", "Cope", "Assist", "Subsidize", "Guarantee"] },
  { pk: 2, name: "Corruption", stances: ["Protect", "Ignore", "Shrug", "Courts", "Audit", "Prosecute", "Purge"] },
  { pk: 3, name: "Religion & Identity", stances: ["Equality", "Plural", "Tolerant", "Torn", "Traditional", "Bumiputera", "Ummah"] },
  { pk: 4, name: "Political Stability", stances: ["Topple", "Change", "Restless", "Unsure", "Cautious", "Steady", "Order"] },
  { pk: 5, name: "Sabah & Sarawak Rights", stances: ["Centralize", "Dismiss", "Doubt", "Distant", "Listen", "MA63", "Autonomy"] }
];

// Harapan's position on those issues before the first answer
GE15.startingIssues = [0.25, 0.85, -0.4, -0.25, 0.5];

GE15.seatData = {
  // Perlis
  PLS: [
    { code: "P.001", name: "Padang Besar", votes: 45288, shares: [0.2219, 0.4368, 0.2931, 0, 0, 0.0054, 0, 0.0428], issues: [0.7, 0.3, 0.7, 0.3, 0] },
    { code: "P.002", name: "Kangar", votes: 56200, shares: [0.2958, 0.3859, 0.2982, 0, 0, 0.0074, 0.0126, 0], issues: [0.6, 0.3, 0.6, 0.3, 0] },
    { code: "P.003", name: "Arau", votes: 46789, shares: [0.2296, 0.521, 0.2494, 0, 0, 0, 0, 0], issues: [0.6, 0.3, 0.7, 0.2, 0] }
  ],
  // Kedah
  KDH: [
    { code: "P.004", name: "Langkawi", votes: 47480, shares: [0.1722, 0.4033, 0.266, 0, 0, 0, 0.1567, 0.0019], issues: [0.5, 0.3, 0.7, 0.2, 0] },
    { code: "P.005", name: "Jerlun", votes: 52207, shares: [0.1935, 0.4768, 0.2695, 0, 0, 0, 0.0602, 0], issues: [0.7, 0.3, 0.8, 0.2, 0] },
    { code: "P.006", name: "Kubang Pasu", votes: 83402, shares: [0.2484, 0.4524, 0.2352, 0, 0, 0, 0.0639, 0], issues: [0.6, 0.3, 0.7, 0.2, 0] },
    { code: "P.007", name: "Padang Terap", votes: 48629, shares: [0.0556, 0.5304, 0.4047, 0, 0, 0, 0.0093, 0], issues: [0.7, 0.2, 0.7, 0.3, 0] },
    { code: "P.008", name: "Pokok Sena", votes: 87944, shares: [0.2838, 0.4745, 0.2346, 0, 0, 0.0071, 0, 0], issues: [0.7, 0.3, 0.6, 0.2, 0] },
    { code: "P.009", name: "Alor Setar", votes: 76986, shares: [0.3529, 0.418, 0.1899, 0, 0, 0.0048, 0.031, 0.0035], issues: [0.6, 0.4, 0.3, 0.2, 0] },
    { code: "P.010", name: "Kuala Kedah", votes: 100475, shares: [0.3121, 0.4562, 0.2112, 0, 0, 0.0025, 0.018, 0], issues: [0.7, 0.4, 0.5, 0.2, 0] },
    { code: "P.011", name: "Pendang", votes: 75594, shares: [0.1887, 0.5094, 0.2911, 0, 0, 0, 0.0107, 0], issues: [0.7, 0.2, 0.7, 0.2, 0] },
    { code: "P.012", name: "Jerai", votes: 82293, shares: [0.2527, 0.4768, 0.2587, 0, 0, 0, 0.0118, 0], issues: [0.8, 0.2, 0.7, 0.2, 0] },
    { code: "P.013", name: "Sik", votes: 51161, shares: [0.073, 0.587, 0.34, 0, 0, 0, 0, 0], issues: [0.7, 0.2, 0.8, 0.2, 0] },
    { code: "P.014", name: "Merbok", votes: 102544, shares: [0.3246, 0.4298, 0.2287, 0, 0, 0.0051, 0.0117, 0], issues: [0.7, 0.4, 0.4, 0.2, 0] },
    { code: "P.015", name: "Sungai Petani", votes: 130004, shares: [0.3629, 0.3584, 0.259, 0, 0, 0, 0.018, 0.0017], issues: [0.7, 0.4, 0.3, 0.2, 0] },
    { code: "P.016", name: "Baling", votes: 109064, shares: [0.0792, 0.5327, 0.3828, 0, 0, 0, 0.0053, 0], issues: [0.8, 0.2, 0.7, 0.3, 0] },
    { code: "P.017", name: "Padang Serai", votes: 91416, shares: [0.4266, 0.5252, 0.0326, 0, 0, 0.0016, 0.0046, 0.0093], issues: [0.7, 0.4, 0.4, 0.1, 0] },
    { code: "P.018", name: "Kulim-Bandar Baharu", votes: 70340, shares: [0.3212, 0.4174, 0.253, 0, 0, 0, 0.0084, 0], issues: [0.7, 0.4, 0.4, 0.2, 0] }
  ],
  // Kelantan
  KTN: [
    { code: "P.019", name: "Tumpat", votes: 104659, shares: [0.0742, 0.5533, 0.3645, 0, 0, 0.0023, 0.0057, 0], issues: [0.8, 0.2, 0.8, 0.3, 0] },
    { code: "P.020", name: "Pengkalan Chepa", votes: 77761, shares: [0.1797, 0.5376, 0.2723, 0, 0, 0, 0.0046, 0.0058], issues: [0.7, 0.3, 0.9, 0.2, 0] },
    { code: "P.021", name: "Kota Bharu", votes: 78019, shares: [0.2879, 0.4413, 0.2615, 0, 0, 0, 0.0068, 0.0025], issues: [0.7, 0.3, 0.7, 0.2, 0] },
    { code: "P.022", name: "Pasir Mas", votes: 65153, shares: [0.1833, 0.5304, 0.278, 0, 0, 0, 0.0083, 0], issues: [0.7, 0.2, 0.9, 0.2, 0] },
    { code: "P.023", name: "Rantau Panjang", votes: 60527, shares: [0.0703, 0.5504, 0.3563, 0, 0, 0, 0.0201, 0.0029], issues: [0.9, 0.1, 0.8, 0.3, 0] },
    { code: "P.024", name: "Kubang Kerian", votes: 81384, shares: [0.2082, 0.5283, 0.2551, 0, 0, 0, 0.0084, 0], issues: [0.7, 0.3, 0.9, 0.2, 0] },
    { code: "P.025", name: "Bachok", votes: 89913, shares: [0.0488, 0.5669, 0.3766, 0, 0, 0, 0.0031, 0.0047], issues: [0.8, 0.2, 0.9, 0.3, 0] },
    { code: "P.026", name: "Ketereh", votes: 62862, shares: [0.0742, 0.5663, 0.356, 0, 0, 0, 0.0035, 0], issues: [0.7, 0.2, 0.8, 0.2, 0] },
    { code: "P.027", name: "Tanah Merah", votes: 69686, shares: [0.0769, 0.6615, 0.2578, 0, 0, 0, 0.0024, 0.0014], issues: [0.8, 0.2, 0.9, 0.2, 0] },
    { code: "P.028", name: "Pasir Puteh", votes: 81175, shares: [0.0477, 0.5767, 0.3713, 0, 0, 0, 0.0043, 0], issues: [0.8, 0.2, 0.9, 0.3, 0] },
    { code: "P.029", name: "Machang", votes: 65114, shares: [0.0604, 0.512, 0.4256, 0, 0, 0, 0.002, 0], issues: [0.7, 0.2, 0.8, 0.3, 0] },
    { code: "P.030", name: "Jeli", votes: 42953, shares: [0.0265, 0.5667, 0.4036, 0, 0, 0, 0.0031, 0], issues: [0.9, 0.1, 0.9, 0.3, 0] },
    { code: "P.031", name: "Kuala Krai", votes: 64681, shares: [0.0641, 0.5779, 0.3542, 0, 0, 0, 0.0037, 0], issues: [0.9, 0.2, 0.8, 0.2, 0] },
    { code: "P.032", name: "Gua Musang", votes: 48377, shares: [0.1727, 0.4107, 0.409, 0, 0, 0, 0.0077, 0], issues: [0.9, 0.1, 0.7, 0.3, 0] }
  ],
  // Terengganu
  TRG: [
    { code: "P.033", name: "Besut", votes: 85364, shares: [0.0508, 0.5323, 0.4104, 0, 0, 0, 0.0065, 0], issues: [0.7, 0.2, 0.8, 0.3, 0] },
    { code: "P.034", name: "Setiu", votes: 84832, shares: [0.025, 0.5488, 0.4238, 0, 0, 0, 0.0024, 0], issues: [0.7, 0.2, 0.8, 0.3, 0] },
    { code: "P.035", name: "Kuala Nerus", votes: 87628, shares: [0.0423, 0.5735, 0.3808, 0, 0, 0, 0.0033, 0], issues: [0.5, 0.3, 0.9, 0.3, 0] },
    { code: "P.036", name: "Kuala Terengganu", votes: 96552, shares: [0.1955, 0.5119, 0.2877, 0, 0, 0, 0.005, 0], issues: [0.6, 0.3, 0.8, 0.2, 0] },
    { code: "P.037", name: "Marang", votes: 109068, shares: [0.038, 0.5885, 0.3696, 0, 0, 0, 0.0039, 0], issues: [0.6, 0.3, 0.9, 0.2, 0] },
    { code: "P.038", name: "Hulu Terengganu", votes: 72008, shares: [0.0242, 0.5475, 0.4258, 0, 0, 0, 0.0025, 0], issues: [0.7, 0.2, 0.8, 0.3, 0] },
    { code: "P.039", name: "Dungun", votes: 91269, shares: [0.0581, 0.5744, 0.3606, 0, 0, 0, 0.0035, 0.0033], issues: [0.6, 0.3, 0.9, 0.2, 0] },
    { code: "P.040", name: "Kemaman", votes: 113095, shares: [0.0737, 0.5281, 0.3937, 0, 0, 0, 0.0045, 0], issues: [0.5, 0.3, 0.8, 0.3, 0] }
  ],
  // Penang
  PNG: [
    { code: "P.041", name: "Kepala Batas", votes: 69302, shares: [0.2566, 0.377, 0.3557, 0, 0, 0, 0.0108, 0], issues: [0.6, 0.3, 0.5, 0.3, 0] },
    { code: "P.042", name: "Tasek Gelugor", votes: 67112, shares: [0.284, 0.402, 0.3053, 0, 0, 0.0027, 0.006, 0], issues: [0.6, 0.4, 0.4, 0.3, 0] },
    { code: "P.043", name: "Bagan", votes: 68654, shares: [0.6955, 0.2068, 0.0784, 0, 0, 0, 0.0193, 0], issues: [0.6, 0.6, -0.4, 0.2, 0] },
    { code: "P.044", name: "Permatang Pauh", votes: 87448, shares: [0.3568, 0.3877, 0.2501, 0, 0, 0, 0.0054, 0], issues: [0.6, 0.4, 0.4, 0.2, 0] },
    { code: "P.045", name: "Bukit Mertajam", votes: 92745, shares: [0.6568, 0.2678, 0.0753, 0, 0, 0, 0, 0], issues: [0.5, 0.6, -0.3, 0.2, 0] },
    { code: "P.046", name: "Batu Kawan", votes: 68831, shares: [0.5641, 0.2352, 0.1919, 0, 0, 0.0065, 0, 0.0022], issues: [0.5, 0.6, -0.3, 0.2, 0] },
    { code: "P.047", name: "Nibong Tebal", votes: 79308, shares: [0.4445, 0.3398, 0.2086, 0, 0, 0, 0, 0.0071], issues: [0.6, 0.5, 0, 0.2, 0] },
    { code: "P.048", name: "Bukit Bendera", votes: 62489, shares: [0.6034, 0.2019, 0.179, 0, 0, 0, 0, 0.0156], issues: [0.5, 0.7, -0.4, 0.2, 0] },
    { code: "P.049", name: "Tanjong", votes: 37683, shares: [0.7279, 0.0664, 0.2058, 0, 0, 0, 0, 0], issues: [0.5, 0.6, -0.5, 0.3, 0] },
    { code: "P.050", name: "Jelutong", votes: 70707, shares: [0.5471, 0.2458, 0.1903, 0, 0, 0.0063, 0, 0.0105], issues: [0.5, 0.6, -0.3, 0.2, 0] },
    { code: "P.051", name: "Bukit Gelugor", votes: 86073, shares: [0.7074, 0.2139, 0.0787, 0, 0, 0, 0, 0], issues: [0.5, 0.6, -0.4, 0.2, 0] },
    { code: "P.052", name: "Bayan Baru", votes: 89708, shares: [0.4868, 0.2809, 0.2232, 0, 0, 0.0049, 0, 0.0042], issues: [0.5, 0.6, -0.1, 0.2, 0] },
    { code: "P.053", name: "Balik Pulau", votes: 63911, shares: [0.3599, 0.347, 0.2792, 0, 0, 0, 0.0053, 0.0085], issues: [0.5, 0.5, 0.2, 0.2, 0] }
  ],
  // Perak
  PRK: [
    { code: "P.054", name: "Gerik", votes: 34612, shares: [0.2323, 0.394, 0.3738, 0, 0, 0, 0, 0], issues: [0.7, 0.2, 0.5, 0.3, 0] },
    { code: "P.055", name: "Lenggong", votes: 27679, shares: [0.1984, 0.3928, 0.4088, 0, 0, 0, 0, 0], issues: [0.9, 0.1, 0.6, 0.4, 0] },
    { code: "P.056", name: "Larut", votes: 51875, shares: [0.1966, 0.4532, 0.3393, 0, 0, 0, 0.0109, 0], issues: [0.7, 0.2, 0.7, 0.3, 0] },
    { code: "P.057", name: "Parit Buntar", votes: 52903, shares: [0.3378, 0.3907, 0.2666, 0, 0, 0, 0.0049, 0], issues: [0.7, 0.3, 0.3, 0.2, 0] },
    { code: "P.058", name: "Bagan Serai", votes: 62533, shares: [0.2645, 0.4434, 0.2859, 0, 0, 0, 0.0061, 0], issues: [0.6, 0.3, 0.5, 0.2, 0] },
    { code: "P.059", name: "Bukit Gantang", votes: 71567, shares: [0.2919, 0.398, 0.303, 0, 0, 0, 0.0071, 0], issues: [0.8, 0.3, 0.4, 0.3, 0] },
    { code: "P.060", name: "Taiping", votes: 84769, shares: [0.4514, 0.2938, 0.237, 0, 0, 0, 0, 0.0177], issues: [0.6, 0.4, 0, 0.2, 0] },
    { code: "P.061", name: "Padang Rengas", votes: 29878, shares: [0.2779, 0.3876, 0.3344, 0, 0, 0, 0, 0], issues: [0.7, 0.3, 0.5, 0.3, 0] },
    { code: "P.062", name: "Sungai Siput", votes: 51649, shares: [0.3785, 0.2218, 0.3604, 0, 0, 0, 0.0152, 0.0241], issues: [0.8, 0.3, -0.1, 0.3, 0] },
    { code: "P.063", name: "Tambun", votes: 124819, shares: [0.3685, 0.3531, 0.2695, 0, 0, 0, 0.0089, 0], issues: [0.6, 0.4, 0.3, 0.2, 0] },
    { code: "P.064", name: "Ipoh Timor", votes: 79780, shares: [0.5542, 0.2513, 0.1945, 0, 0, 0, 0, 0], issues: [0.6, 0.5, -0.2, 0.2, 0] },
    { code: "P.065", name: "Ipoh Barat", votes: 78356, shares: [0.6243, 0.1823, 0.1886, 0, 0, 0, 0, 0.0048], issues: [0.6, 0.5, -0.4, 0.2, 0] },
    { code: "P.066", name: "Batu Gajah", votes: 74955, shares: [0.6223, 0.1916, 0.1861, 0, 0, 0, 0, 0], issues: [0.7, 0.5, -0.4, 0.2, 0] },
    { code: "P.067", name: "Kuala Kangsar", votes: 35754, shares: [0.3086, 0.3697, 0.316, 0, 0, 0, 0.0057, 0], issues: [0.7, 0.2, 0.5, 0.3, 0] },
    { code: "P.068", name: "Beruas", votes: 72173, shares: [0.5054, 0.2474, 0.2472, 0, 0, 0, 0, 0], issues: [0.7, 0.5, -0.3, 0.2, 0] },
    { code: "P.069", name: "Parit", votes: 37545, shares: [0.2078, 0.4069, 0.378, 0, 0, 0, 0.0073, 0], issues: [0.7, 0.2, 0.7, 0.3, 0] },
    { code: "P.070", name: "Kampar", votes: 59386, shares: [0.4286, 0.2582, 0.3022, 0, 0, 0.011, 0, 0], issues: [0.7, 0.4, -0.1, 0.3, 0] },
    { code: "P.071", name: "Gopeng", votes: 103638, shares: [0.4444, 0.3083, 0.2412, 0, 0, 0.0061, 0, 0], issues: [0.6, 0.4, 0, 0.2, 0] },
    { code: "P.072", name: "Tapah", votes: 44481, shares: [0.3137, 0.2976, 0.3745, 0, 0, 0.0045, 0.0075, 0.0022], issues: [0.7, 0.2, 0.2, 0.4, 0] },
    { code: "P.073", name: "Pasir Salak", votes: 57023, shares: [0.257, 0.3894, 0.3442, 0, 0, 0, 0.0095, 0], issues: [0.9, 0.2, 0.5, 0.3, 0] },
    { code: "P.074", name: "Lumut", votes: 71162, shares: [0.3054, 0.3435, 0.3407, 0, 0, 0.005, 0.0054, 0], issues: [0.6, 0.3, 0.4, 0.3, 0] },
    { code: "P.075", name: "Bagan Datuk", votes: 41856, shares: [0.3647, 0.2608, 0.369, 0, 0, 0, 0, 0.0054], issues: [0.7, 0.3, 0, 0.4, 0] },
    { code: "P.076", name: "Teluk Intan", votes: 64194, shares: [0.4305, 0.3074, 0.2497, 0, 0, 0, 0.0124, 0], issues: [0.8, 0.4, 0, 0.2, 0] },
    { code: "P.077", name: "Tanjong Malim", votes: 69671, shares: [0.344, 0.3164, 0.3113, 0, 0, 0, 0.0087, 0.0195], issues: [0.7, 0.3, 0.3, 0.3, 0] }
  ],
  // Pahang
  PHG: [
    { code: "P.078", name: "Cameron Highlands", votes: 33265, shares: [0.3486, 0.2331, 0.4183, 0, 0, 0, 0, 0], issues: [0.6, 0.3, 0.2, 0.4, 0] },
    { code: "P.079", name: "Lipis", votes: 35855, shares: [0.2397, 0.3327, 0.4203, 0, 0, 0, 0.0073, 0], issues: [0.7, 0.1, 0.4, 0.4, 0] },
    { code: "P.080", name: "Raub", votes: 56235, shares: [0.3598, 0.3179, 0.3147, 0, 0, 0, 0.0076, 0], issues: [0.7, 0.3, 0.1, 0.3, 0] },
    { code: "P.081", name: "Jerantut", votes: 66754, shares: [0.2358, 0.413, 0.3512, 0, 0, 0, 0, 0], issues: [0.7, 0.2, 0.6, 0.3, 0] },
    { code: "P.082", name: "Indera Mahkota", votes: 93327, shares: [0.3483, 0.3945, 0.2373, 0, 0, 0, 0.02, 0], issues: [0.5, 0.4, 0.4, 0.2, 0] },
    { code: "P.083", name: "Kuantan", votes: 67762, shares: [0.3333, 0.3559, 0.3036, 0, 0, 0, 0.0072, 0], issues: [0.5, 0.4, 0.4, 0.3, 0] },
    { code: "P.084", name: "Paya Besar", votes: 61983, shares: [0.2182, 0.3831, 0.3938, 0, 0, 0, 0.005, 0], issues: [0.6, 0.2, 0.6, 0.3, 0] },
    { code: "P.085", name: "Pekan", votes: 93041, shares: [0.0679, 0.435, 0.4881, 0, 0, 0, 0.0051, 0.0039], issues: [0.7, 0.2, 0.7, 0.4, 0] },
    { code: "P.086", name: "Maran", votes: 41092, shares: [0.1663, 0.4259, 0.4037, 0, 0, 0, 0, 0.004], issues: [0.7, 0.1, 0.7, 0.4, 0] },
    { code: "P.087", name: "Kuala Krau", votes: 47743, shares: [0.0753, 0.4666, 0.4548, 0, 0, 0, 0.0034, 0], issues: [0.7, 0.1, 0.7, 0.4, 0] },
    { code: "P.088", name: "Temerloh", votes: 82637, shares: [0.3173, 0.3535, 0.3158, 0, 0, 0, 0.0134, 0], issues: [0.7, 0.3, 0.4, 0.3, 0] },
    { code: "P.089", name: "Bentong", votes: 66657, shares: [0.3555, 0.2799, 0.3501, 0, 0, 0, 0, 0.0145], issues: [0.6, 0.3, 0.1, 0.3, 0] },
    { code: "P.090", name: "Bera", votes: 59548, shares: [0.2926, 0.2665, 0.4409, 0, 0, 0, 0, 0], issues: [0.7, 0.2, 0.2, 0.4, 0] },
    { code: "P.091", name: "Rompin", votes: 66927, shares: [0.0714, 0.4672, 0.4553, 0, 0, 0, 0, 0.0061], issues: [0.7, 0.1, 0.7, 0.4, 0] }
  ],
  // Selangor
  SGR: [
    { code: "P.092", name: "Sabak Bernam", votes: 40977, shares: [0.2758, 0.3888, 0.3242, 0, 0, 0, 0.0112, 0], issues: [0.7, 0.2, 0.5, 0.3, 0] },
    { code: "P.093", name: "Sungai Besar", votes: 51070, shares: [0.334, 0.3623, 0.2993, 0, 0, 0, 0.0044, 0], issues: [0.6, 0.4, 0.3, 0.3, 0] },
    { code: "P.094", name: "Hulu Selangor", votes: 122442, shares: [0.351, 0.3576, 0.2644, 0, 0, 0, 0.0151, 0.0119], issues: [0.5, 0.4, 0.4, 0.2, 0] },
    { code: "P.095", name: "Tanjong Karang", votes: 51205, shares: [0.2669, 0.3294, 0.3069, 0, 0, 0, 0.0695, 0.0275], issues: [0.7, 0.3, 0.4, 0.3, 0] },
    { code: "P.096", name: "Kuala Selangor", votes: 86481, shares: [0.3445, 0.2966, 0.3383, 0, 0, 0, 0.0206, 0], issues: [0.6, 0.3, 0.4, 0.3, 0] },
    { code: "P.097", name: "Selayang", votes: 144881, shares: [0.4261, 0.3434, 0.2061, 0, 0, 0, 0.0178, 0.0065], issues: [0.5, 0.6, 0.2, 0.2, 0] },
    { code: "P.098", name: "Gombak", votes: 165426, shares: [0.3893, 0.35, 0.2432, 0, 0, 0, 0.0134, 0.0041], issues: [0.4, 0.5, 0.4, 0.2, 0] },
    { code: "P.099", name: "Ampang", votes: 104430, shares: [0.4386, 0.2919, 0.1824, 0, 0, 0.0136, 0.0254, 0.0481], issues: [0.4, 0.6, 0.2, 0.2, 0] },
    { code: "P.100", name: "Pandan", votes: 115656, shares: [0.5013, 0.2802, 0.1815, 0, 0, 0.0287, 0.0083, 0], issues: [0.4, 0.6, 0, 0.2, 0] },
    { code: "P.101", name: "Hulu Langat", votes: 136787, shares: [0.3815, 0.3245, 0.2768, 0, 0, 0.0027, 0.0121, 0.0024], issues: [0.4, 0.5, 0.3, 0.2, 0] },
    { code: "P.102", name: "Bangi", votes: 244291, shares: [0.4706, 0.3241, 0.1841, 0, 0, 0, 0.0129, 0.0083], issues: [0.4, 0.6, 0.1, 0.1, 0] },
    { code: "P.103", name: "Puchong", votes: 120949, shares: [0.5098, 0.2271, 0.2483, 0, 0, 0, 0, 0.0148], issues: [0.5, 0.6, -0.1, 0.2, 0] },
    { code: "P.104", name: "Subang", votes: 177983, shares: [0.5933, 0.2222, 0.1845, 0, 0, 0, 0, 0], issues: [0.4, 0.7, -0.2, 0.2, 0] },
    { code: "P.105", name: "Petaling Jaya", votes: 145862, shares: [0.4561, 0.2729, 0.2261, 0, 0, 0, 0.0278, 0.0172], issues: [0.4, 0.6, 0, 0.2, 0] },
    { code: "P.106", name: "Damansara", votes: 174937, shares: [0.6965, 0.2246, 0.0789, 0, 0, 0, 0, 0], issues: [0.4, 0.7, -0.3, 0.2, 0] },
    { code: "P.107", name: "Sungai Buloh", votes: 129639, shares: [0.3657, 0.2686, 0.355, 0, 0, 0, 0.0064, 0.0043], issues: [0.5, 0.4, 0.2, 0.3, 0] },
    { code: "P.108", name: "Shah Alam", votes: 135770, shares: [0.3953, 0.3262, 0.258, 0, 0, 0, 0.0205, 0], issues: [0.4, 0.6, 0.3, 0.2, 0] },
    { code: "P.109", name: "Kapar", votes: 158030, shares: [0.3373, 0.376, 0.2662, 0, 0, 0.0017, 0.0064, 0.0123], issues: [0.5, 0.4, 0.4, 0.2, 0] },
    { code: "P.110", name: "Klang", votes: 163905, shares: [0.5398, 0.2261, 0.2044, 0, 0, 0.007, 0, 0.0227], issues: [0.5, 0.6, -0.2, 0.2, 0] },
    { code: "P.111", name: "Kota Raja", votes: 197740, shares: [0.4942, 0.2985, 0.1926, 0, 0, 0, 0.0104, 0.0042], issues: [0.5, 0.6, 0, 0.1, 0] },
    { code: "P.112", name: "Kuala Langat", votes: 123860, shares: [0.3814, 0.3889, 0.2195, 0, 0, 0, 0.0048, 0.0055], issues: [0.5, 0.5, 0.3, 0.2, 0] },
    { code: "P.113", name: "Sepang", votes: 137955, shares: [0.3711, 0.3373, 0.2678, 0, 0, 0, 0.0169, 0.0068], issues: [0.4, 0.5, 0.3, 0.2, 0] }
  ],
  // Kuala Lumpur
  KUL: [
    { code: "P.114", name: "Kepong", votes: 72319, shares: [0.8892, 0.0386, 0.0446, 0, 0, 0.0073, 0, 0.0202], issues: [0.4, 0.8, -0.4, 0.2, 0] },
    { code: "P.115", name: "Batu", votes: 87146, shares: [0.4276, 0.2963, 0.1894, 0, 0, 0.0066, 0.0097, 0.0704], issues: [0.4, 0.6, 0.1, 0.2, 0] },
    { code: "P.116", name: "Wangsa Maju", votes: 92740, shares: [0.4182, 0.3011, 0.2615, 0, 0, 0.0062, 0.0106, 0.0023], issues: [0.4, 0.6, 0.1, 0.2, 0] },
    { code: "P.117", name: "Segambut", votes: 85496, shares: [0.6112, 0.1972, 0.1916, 0, 0, 0, 0, 0], issues: [0.4, 0.8, -0.3, 0.2, 0] },
    { code: "P.118", name: "Setiawangsa", votes: 74764, shares: [0.3987, 0.3137, 0.2645, 0, 0, 0, 0.0127, 0.0104], issues: [0.4, 0.5, 0.2, 0.2, 0] },
    { code: "P.119", name: "Titiwangsa", votes: 60858, shares: [0.3342, 0.2771, 0.374, 0, 0, 0, 0.0146, 0], issues: [0.4, 0.5, 0.2, 0.4, 0] },
    { code: "P.120", name: "Bukit Bintang", votes: 52936, shares: [0.6347, 0.1761, 0.1891, 0, 0, 0, 0, 0], issues: [0.4, 0.8, -0.3, 0.3, 0] },
    { code: "P.121", name: "Lembah Pantai", votes: 76714, shares: [0.4002, 0.2852, 0.304, 0, 0, 0, 0.0106, 0], issues: [0.4, 0.6, 0.1, 0.3, 0] },
    { code: "P.122", name: "Seputeh", votes: 87454, shares: [0.8374, 0.0691, 0.069, 0, 0, 0, 0, 0.0245], issues: [0.4, 0.8, -0.3, 0.2, 0] },
    { code: "P.123", name: "Cheras", votes: 71746, shares: [0.7218, 0.2, 0.0781, 0, 0, 0, 0, 0], issues: [0.4, 0.7, -0.3, 0.2, 0] },
    { code: "P.124", name: "Bandar Tun Razak", votes: 93021, shares: [0.4092, 0.3555, 0.2352, 0, 0, 0, 0, 0], issues: [0.4, 0.6, 0.2, 0.2, 0] }
  ],
  // Putrajaya
  PJY: [
    { code: "P.125", name: "Putrajaya", votes: 36643, shares: [0.2268, 0.3895, 0.3575, 0, 0, 0, 0.024, 0.0023], issues: [0.4, 0.4, 0.7, 0.3, 0] }
  ],
  // Negeri Sembilan
  NSN: [
    { code: "P.126", name: "Jelebu", votes: 45334, shares: [0.3192, 0.2627, 0.4125, 0, 0, 0, 0.0056, 0], issues: [0.7, 0.2, 0.3, 0.4, 0] },
    { code: "P.127", name: "Jempol", votes: 71795, shares: [0.337, 0.2745, 0.3795, 0, 0, 0, 0.0091, 0], issues: [0.7, 0.2, 0.2, 0.4, 0] },
    { code: "P.128", name: "Seremban", votes: 123289, shares: [0.4311, 0.3001, 0.2549, 0, 0, 0, 0.0108, 0.003], issues: [0.6, 0.4, 0.1, 0.2, 0] },
    { code: "P.129", name: "Kuala Pilah", votes: 48662, shares: [0.3189, 0.277, 0.3889, 0, 0, 0.0068, 0.0083, 0], issues: [0.7, 0.2, 0.3, 0.4, 0] },
    { code: "P.130", name: "Rasah", votes: 119691, shares: [0.5259, 0.2349, 0.2392, 0, 0, 0, 0, 0], issues: [0.6, 0.5, -0.1, 0.2, 0] },
    { code: "P.131", name: "Rembau", votes: 109436, shares: [0.3197, 0.2543, 0.414, 0, 0, 0, 0.0048, 0.0071], issues: [0.6, 0.3, 0.3, 0.4, 0] },
    { code: "P.132", name: "Port Dickson", votes: 80185, shares: [0.4356, 0.2741, 0.2755, 0, 0, 0, 0.0093, 0.0055], issues: [0.6, 0.4, 0, 0.2, 0] },
    { code: "P.133", name: "Tampin", votes: 61033, shares: [0.3476, 0.2811, 0.3585, 0, 0, 0, 0.0128, 0], issues: [0.7, 0.3, 0.1, 0.3, 0] }
  ],
  // Melaka
  MLK: [
    { code: "P.134", name: "Masjid Tanah", votes: 54749, shares: [0.2086, 0.4114, 0.3708, 0, 0, 0, 0.0093, 0], issues: [0.6, 0.3, 0.6, 0.3, 0] },
    { code: "P.135", name: "Alor Gajah", votes: 73000, shares: [0.3627, 0.2765, 0.3563, 0, 0, 0, 0.0044, 0], issues: [0.6, 0.4, 0.2, 0.3, 0] },
    { code: "P.136", name: "Tangga Batu", votes: 92027, shares: [0.3201, 0.3713, 0.2981, 0, 0, 0, 0.0076, 0.0029], issues: [0.6, 0.4, 0.4, 0.2, 0] },
    { code: "P.137", name: "Hang Tuah Jaya", votes: 94486, shares: [0.3778, 0.2846, 0.3298, 0, 0, 0, 0.0078, 0], issues: [0.5, 0.4, 0.2, 0.3, 0] },
    { code: "P.138", name: "Kota Melaka", votes: 123181, shares: [0.4778, 0.2776, 0.237, 0, 0, 0, 0, 0.0075], issues: [0.5, 0.5, 0, 0.2, 0] },
    { code: "P.139", name: "Jasin", votes: 77598, shares: [0.3021, 0.3471, 0.3449, 0, 0, 0, 0.0059, 0], issues: [0.6, 0.3, 0.4, 0.3, 0] }
  ],
  // Johor
  JHR: [
    { code: "P.140", name: "Segamat", votes: 50652, shares: [0.4034, 0.2292, 0.3464, 0, 0, 0, 0.021, 0], issues: [0.6, 0.4, 0, 0.3, 0] },
    { code: "P.141", name: "Sekijang", votes: 48237, shares: [0.365, 0.2789, 0.3462, 0, 0, 0.007, 0.0029, 0], issues: [0.6, 0.4, 0.1, 0.3, 0] },
    { code: "P.142", name: "Labis", votes: 34745, shares: [0.4095, 0.2223, 0.3682, 0, 0, 0, 0, 0], issues: [0.6, 0.4, -0.1, 0.4, 0] },
    { code: "P.143", name: "Pagoh", votes: 54391, shares: [0.3026, 0.401, 0.2964, 0, 0, 0, 0, 0], issues: [0.7, 0.3, 0.4, 0.3, 0] },
    { code: "P.144", name: "Ledang", votes: 80307, shares: [0.3786, 0.3019, 0.3135, 0, 0, 0, 0.0033, 0.0027], issues: [0.6, 0.4, 0.2, 0.3, 0] },
    { code: "P.145", name: "Bakri", votes: 73140, shares: [0.4191, 0.2767, 0.2781, 0, 0, 0, 0, 0.026], issues: [0.6, 0.5, 0, 0.3, 0] },
    { code: "P.146", name: "Muar", votes: 53158, shares: [0.3567, 0.3432, 0.3001, 0, 0, 0, 0, 0], issues: [0.6, 0.4, 0.3, 0.3, 0] },
    { code: "P.147", name: "Parit Sulong", votes: 62954, shares: [0.2638, 0.3598, 0.3764, 0, 0, 0, 0, 0], issues: [0.6, 0.3, 0.5, 0.4, 0] },
    { code: "P.148", name: "Ayer Hitam", votes: 46692, shares: [0.3393, 0.288, 0.3727, 0, 0, 0, 0, 0], issues: [0.5, 0.4, 0.2, 0.3, 0] },
    { code: "P.149", name: "Sri Gading", votes: 61264, shares: [0.3576, 0.3152, 0.3223, 0, 0, 0, 0.005, 0], issues: [0.5, 0.4, 0.2, 0.3, 0] },
    { code: "P.150", name: "Batu Pahat", votes: 99494, shares: [0.3977, 0.313, 0.2826, 0, 0, 0, 0.0041, 0.0026], issues: [0.5, 0.5, 0.1, 0.3, 0] },
    { code: "P.151", name: "Simpang Renggam", votes: 44131, shares: [0.3577, 0.2576, 0.379, 0, 0, 0, 0.0057, 0], issues: [0.7, 0.3, 0.2, 0.4, 0] },
    { code: "P.152", name: "Kluang", votes: 95621, shares: [0.4333, 0.2766, 0.2859, 0, 0, 0, 0, 0.0042], issues: [0.6, 0.4, 0, 0.3, 0] },
    { code: "P.153", name: "Sembrong", votes: 40930, shares: [0.3155, 0.2316, 0.453, 0, 0, 0, 0, 0], issues: [0.6, 0.2, 0.2, 0.4, 0] },
    { code: "P.154", name: "Mersing", votes: 46906, shares: [0.2158, 0.4015, 0.3764, 0, 0, 0, 0.0045, 0.0019], issues: [0.8, 0.2, 0.6, 0.3, 0] },
    { code: "P.155", name: "Tenggara", votes: 51350, shares: [0.2705, 0.3462, 0.3764, 0, 0, 0, 0.0069, 0], issues: [0.6, 0.3, 0.4, 0.3, 0] },
    { code: "P.156", name: "Kota Tinggi", votes: 47333, shares: [0.1833, 0.3635, 0.4532, 0, 0, 0, 0, 0], issues: [0.7, 0.2, 0.6, 0.4, 0] },
    { code: "P.157", name: "Pengerang", votes: 41840, shares: [0.1613, 0.3892, 0.4495, 0, 0, 0, 0, 0], issues: [0.6, 0.2, 0.6, 0.4, 0] },
    { code: "P.158", name: "Tebrau", votes: 167965, shares: [0.4248, 0.3306, 0.2446, 0, 0, 0, 0, 0], issues: [0.5, 0.5, 0, 0.2, 0] },
    { code: "P.159", name: "Pasir Gudang", votes: 149280, shares: [0.4094, 0.2967, 0.2871, 0, 0, 0, 0.0067, 0], issues: [0.5, 0.5, 0.1, 0.2, 0] },
    { code: "P.160", name: "Johor Bahru", votes: 94393, shares: [0.3976, 0.2746, 0.3081, 0, 0, 0, 0.0197, 0], issues: [0.5, 0.5, 0, 0.3, 0] },
    { code: "P.161", name: "Pulai", votes: 117303, shares: [0.453, 0.2415, 0.3056, 0, 0, 0, 0, 0], issues: [0.5, 0.6, -0.1, 0.3, 0] },
    { code: "P.162", name: "Iskandar Puteri", votes: 163680, shares: [0.4733, 0.2488, 0.2779, 0, 0, 0, 0, 0], issues: [0.5, 0.6, -0.1, 0.2, 0] },
    { code: "P.163", name: "Kulai", votes: 115253, shares: [0.4611, 0.2415, 0.2973, 0, 0, 0, 0, 0], issues: [0.5, 0.5, 0, 0.2, 0] },
    { code: "P.164", name: "Pontian", votes: 56851, shares: [0.3029, 0.3188, 0.3729, 0, 0, 0, 0.0054, 0], issues: [0.6, 0.3, 0.3, 0.4, 0] },
    { code: "P.165", name: "Tanjung Piai", votes: 54588, shares: [0.3255, 0.2876, 0.3869, 0, 0, 0, 0, 0], issues: [0.6, 0.3, 0.2, 0.4, 0] }
  ],
  // Labuan
  LBN: [
    { code: "P.166", name: "Labuan", votes: 28449, shares: [0.2125, 0.2685, 0.2554, 0, 0, 0.2534, 0.0032, 0.0071], issues: [0.5, 0.4, 0, 0.2, 0.6] }
  ],
  // Sabah
  SBH: [
    { code: "P.167", name: "Kudat", votes: 45108, shares: [0.1582, 0, 0, 0, 0.2915, 0.2312, 0.0063, 0.3128], issues: [0.9, 0.2, -0.4, 0.2, 1], independentWon: true },
    { code: "P.168", name: "Kota Marudu", votes: 49946, shares: [0.0646, 0, 0, 0, 0.3304, 0.1794, 0.0056, 0.42], issues: [0.9, 0.2, -0.4, 0.2, 1], independentWon: true },
    { code: "P.169", name: "Kota Belud", votes: 54037, shares: [0.2231, 0, 0.367, 0, 0, 0.4099, 0, 0], issues: [0.9, 0.1, -0.1, 0.3, 0.8] },
    { code: "P.170", name: "Tuaran", votes: 58227, shares: [0.3898, 0, 0, 0, 0.3878, 0.1735, 0.0076, 0.0412], issues: [0.8, 0.2, -0.4, 0.2, 0.9] },
    { code: "P.171", name: "Sepanggar", votes: 70304, shares: [0.3506, 0, 0.297, 0, 0, 0.2855, 0.0104, 0.0566], issues: [0.6, 0.3, -0.4, 0.2, 0.8] },
    { code: "P.172", name: "Kota Kinabalu", votes: 44120, shares: [0.5464, 0, 0, 0, 0.19, 0.2502, 0, 0.0134], issues: [0.5, 0.6, -0.5, 0.2, 0.8] },
    { code: "P.173", name: "Putatan", votes: 41249, shares: [0.3657, 0, 0.3673, 0, 0, 0.2575, 0.0096, 0], issues: [0.7, 0.2, -0.4, 0.3, 0.8] },
    { code: "P.174", name: "Penampang", votes: 50730, shares: [0.4661, 0, 0, 0, 0.2083, 0.3199, 0, 0.0057], issues: [0.6, 0.4, -0.4, 0.1, 0.8] },
    { code: "P.175", name: "Papar", votes: 43509, shares: [0.2611, 0, 0, 0, 0.4331, 0.2762, 0.018, 0.0117], issues: [0.7, 0.3, -0.1, 0.2, 0.9] },
    { code: "P.176", name: "Kimanis", votes: 31068, shares: [0.1774, 0, 0.3425, 0, 0, 0.2959, 0.0049, 0.1794], issues: [0.8, 0.2, -0.1, 0.3, 0.8] },
    { code: "P.177", name: "Beaufort", votes: 29298, shares: [0.2859, 0, 0.3371, 0, 0, 0.0735, 0, 0.3036], issues: [0.9, 0.1, -0.1, 0.3, 0.8] },
    { code: "P.178", name: "Sipitang", votes: 29061, shares: [0.2326, 0, 0, 0, 0.4249, 0.3425, 0, 0], issues: [0.7, 0.2, -0.1, 0.2, 1] },
    { code: "P.179", name: "Ranau", votes: 42298, shares: [0.2997, 0, 0.1733, 0, 0.4343, 0.0628, 0.03, 0], issues: [0.9, 0.1, -0.4, 0.3, 0.9] },
    { code: "P.180", name: "Keningau", votes: 54872, shares: [0.2702, 0, 0, 0, 0.3419, 0.1773, 0, 0.2106], issues: [0.8, 0.3, -0.4, 0.2, 0.9] },
    { code: "P.181", name: "Tenom", votes: 28649, shares: [0.3162, 0, 0.3104, 0, 0, 0.0346, 0, 0.3388], issues: [0.8, 0.2, -0.4, 0.3, 0.8], independentWon: true },
    { code: "P.182", name: "Pensiangan", votes: 37110, shares: [0.4155, 0, 0.4962, 0, 0, 0.0407, 0.0033, 0.0442], issues: [0.9, 0.1, -0.4, 0.4, 0.7] },
    { code: "P.183", name: "Beluran", votes: 29334, shares: [0.1949, 0.325, 0.2989, 0, 0, 0.176, 0.0053, 0], issues: [0.9, 0.1, -0.3, 0.3, 0.7] },
    { code: "P.184", name: "Libaran", votes: 44531, shares: [0.2738, 0, 0.4244, 0, 0, 0.2563, 0.0185, 0.0269], issues: [0.8, 0.2, -0.1, 0.4, 0.8] },
    { code: "P.185", name: "Batu Sapi", votes: 27037, shares: [0.2982, 0, 0, 0, 0.3937, 0.2957, 0.0065, 0.0059], issues: [0.7, 0.4, -0.1, 0.2, 0.9] },
    { code: "P.186", name: "Sandakan", votes: 30919, shares: [0.4005, 0, 0, 0, 0.2077, 0.2207, 0, 0.1711], issues: [0.7, 0.4, -0.4, 0.2, 0.8] },
    { code: "P.187", name: "Kinabatangan", votes: 29354, shares: [0, 0, 0.5408, 0, 0, 0.4592, 0, 0], issues: [0.9, 0.1, -0.1, 0.4, 0.8] },
    { code: "P.188", name: "Lahad Datu", votes: 58145, shares: [0.2145, 0, 0.3737, 0, 0, 0.4117, 0, 0], issues: [0.8, 0.2, -0.1, 0.3, 0.8] },
    { code: "P.189", name: "Semporna", votes: 38909, shares: [0.0475, 0, 0, 0, 0.31, 0.6305, 0.012, 0], issues: [0.9, 0.3, -0.1, 0.1, 1] },
    { code: "P.190", name: "Tawau", votes: 50687, shares: [0.316, 0, 0, 0, 0.3551, 0.2599, 0.0211, 0.0479], issues: [0.7, 0.3, -0.4, 0.2, 0.9] },
    { code: "P.191", name: "Kalabakan", votes: 50030, shares: [0.2429, 0, 0.4054, 0, 0, 0.3113, 0.0336, 0.0068], issues: [0.8, 0.2, -0.1, 0.4, 0.8] }
  ],
  // Sarawak
  SWK: [
    { code: "P.192", name: "Mas Gading", votes: 31379, shares: [0.5116, 0, 0, 0.4147, 0, 0, 0, 0.0736], issues: [0.7, 0.2, -0.4, 0.3, 0.8] },
    { code: "P.193", name: "Santubong", votes: 51809, shares: [0.2203, 0, 0, 0.7216, 0, 0, 0, 0.0581], issues: [0.7, 0.2, -0.1, 0.6, 1] },
    { code: "P.194", name: "Petra Jaya", votes: 69163, shares: [0.3107, 0, 0, 0.6743, 0, 0, 0, 0.015], issues: [0.6, 0.3, -0.1, 0.6, 0.9] },
    { code: "P.195", name: "Bandar Kuching", votes: 63575, shares: [0.6182, 0, 0, 0.3541, 0, 0, 0, 0.0277], issues: [0.6, 0.5, -0.5, 0.3, 0.8] },
    { code: "P.196", name: "Stampin", votes: 73753, shares: [0.5112, 0, 0, 0.4577, 0, 0, 0, 0.0311], issues: [0.6, 0.4, -0.5, 0.3, 0.8] },
    { code: "P.197", name: "Kota Samarahan", votes: 55111, shares: [0.3417, 0, 0, 0.6583, 0, 0, 0, 0], issues: [0.6, 0.2, -0.1, 0.5, 0.9] },
    { code: "P.198", name: "Puncak Borneo", votes: 51154, shares: [0.3389, 0, 0, 0.4721, 0, 0, 0, 0.189], issues: [0.8, 0.2, -0.4, 0.4, 0.9] },
    { code: "P.199", name: "Serian", votes: 39974, shares: [0.2086, 0, 0, 0.4669, 0, 0, 0, 0.3245], issues: [0.9, 0.1, -0.4, 0.4, 1] },
    { code: "P.200", name: "Batang Sadong", votes: 22443, shares: [0.2934, 0, 0, 0.7066, 0, 0, 0, 0], issues: [0.9, 0.1, -0.1, 0.6, 0.9] },
    { code: "P.201", name: "Batang Lupar", votes: 27559, shares: [0.1871, 0.2636, 0, 0.5494, 0, 0, 0, 0], issues: [0.9, 0.1, 0, 0.5, 0.9] },
    { code: "P.202", name: "Sri Aman", votes: 31917, shares: [0.0633, 0, 0, 0.4543, 0, 0, 0, 0.4824], issues: [0.8, 0.1, -0.4, 0.4, 1] },
    { code: "P.203", name: "Lubok Antu", votes: 19294, shares: [0.0387, 0.2966, 0, 0.3338, 0, 0, 0, 0.331], issues: [0.8, 0.1, -0.3, 0.3, 0.9] },
    { code: "P.204", name: "Betong", votes: 26713, shares: [0.2579, 0, 0, 0.4875, 0, 0, 0, 0.2546], issues: [0.9, 0.1, -0.4, 0.5, 0.9] },
    { code: "P.205", name: "Saratok", votes: 30841, shares: [0.0396, 0.5606, 0, 0.3998, 0, 0, 0, 0], issues: [0.9, 0.1, -0.2, 0.3, 0.8] },
    { code: "P.206", name: "Tanjong Manis", votes: 19040, shares: [0.2645, 0, 0, 0.7355, 0, 0, 0, 0], issues: [0.8, 0.1, -0.1, 0.6, 1] },
    { code: "P.207", name: "Igan", votes: 16986, shares: [0.0684, 0, 0, 0.9316, 0, 0, 0, 0], issues: [0.9, 0.1, -0.1, 0.7, 1] },
    { code: "P.208", name: "Sarikei", votes: 36463, shares: [0.4721, 0, 0, 0.5279, 0, 0, 0, 0], issues: [0.8, 0.2, -0.5, 0.4, 0.9] },
    { code: "P.209", name: "Julau", votes: 22537, shares: [0, 0, 0, 0.4139, 0, 0, 0, 0.5861], issues: [0.9, 0.1, -0.4, 0.3, 1], independentWon: true },
    { code: "P.210", name: "Kanowit", votes: 18043, shares: [0.3721, 0, 0, 0.3788, 0, 0, 0, 0.249], issues: [0.9, 0.1, -0.4, 0.4, 0.9] },
    { code: "P.211", name: "Lanang", votes: 52946, shares: [0.4746, 0, 0, 0.3638, 0, 0, 0, 0.1616], issues: [0.7, 0.3, -0.5, 0.3, 0.8] },
    { code: "P.212", name: "Sibu", votes: 65942, shares: [0.413, 0, 0, 0.3531, 0, 0, 0, 0.2339], issues: [0.6, 0.4, -0.5, 0.3, 0.9] },
    { code: "P.213", name: "Mukah", votes: 27780, shares: [0.331, 0, 0, 0.669, 0, 0, 0, 0], issues: [0.7, 0.1, -0.4, 0.6, 0.9] },
    { code: "P.214", name: "Selangau", votes: 28796, shares: [0.4238, 0, 0, 0.5198, 0, 0, 0, 0.0565], issues: [0.8, 0.1, -0.4, 0.4, 0.9] },
    { code: "P.215", name: "Kapit", votes: 21999, shares: [0.2982, 0, 0, 0.6401, 0, 0, 0, 0.0617], issues: [0.7, 0.1, -0.4, 0.6, 0.9] },
    { code: "P.216", name: "Hulu Rajang", votes: 23407, shares: [0.4096, 0, 0, 0.5904, 0, 0, 0, 0], issues: [0.7, 0.1, -0.4, 0.5, 0.9] },
    { code: "P.217", name: "Bintulu", votes: 70392, shares: [0.3375, 0.1627, 0, 0.4998, 0, 0, 0, 0], issues: [0.5, 0.3, -0.4, 0.5, 0.9] },
    { code: "P.218", name: "Sibuti", votes: 33916, shares: [0.3816, 0, 0, 0.5782, 0, 0, 0, 0.0401], issues: [0.7, 0.2, -0.4, 0.5, 0.9] },
    { code: "P.219", name: "Miri", votes: 78148, shares: [0.4884, 0, 0, 0.445, 0, 0, 0, 0.0667], issues: [0.6, 0.4, -0.5, 0.4, 0.8] },
    { code: "P.220", name: "Baram", votes: 29783, shares: [0.4258, 0, 0, 0.5633, 0, 0, 0, 0.0109], issues: [0.8, 0.1, -0.4, 0.5, 0.9] },
    { code: "P.221", name: "Limbang", votes: 19796, shares: [0.3517, 0, 0, 0.6483, 0, 0, 0, 0], issues: [0.7, 0.2, -0.4, 0.6, 0.9] },
    { code: "P.222", name: "Lawas", votes: 18208, shares: [0.0639, 0, 0, 0.5561, 0, 0, 0, 0.38], issues: [0.8, 0.1, -0.4, 0.5, 1] }
  ]
};

// The winner and the runner-up in every seat, for election night
GE15.people = {
  "P.001": { PN: "Rushdan Rusmi", BN: "Zahida Zarik Khan" },
  "P.002": { PN: "Zakri Hassan", BN: "Fathul Bari Mat Jahya" },
  "P.003": { PN: "Shahidan Kassim", BN: "Rozabil Abdul Rahman" },
  "P.004": { PN: "Mohd Suhaimi Abdullah", BN: "Armishah Siraj" },
  "P.005": { PN: "Abdul Ghani Ahmad", BN: "Othman Aziz" },
  "P.006": { PN: "Ku Abd Rahman Ku Ismail", PH: "Aizuddin Ariffin" },
  "P.007": { PN: "Nurul Amin Ahmad", BN: "Mahdzir Khalid" },
  "P.008": { PN: "Ahmad Yahaya", PH: "Mahfuz Omar" },
  "P.009": { PN: "Afnan Hamimi Taib Azamudden", PH: "Simon Ooi Tze Min" },
  "P.010": { PN: "Ahmad Fakhruddin Fakhrurazi", PH: "Azman Ismail" },
  "P.011": { PN: "Awang Solahuddin Hashim", BN: "Suraya Yaacob" },
  "P.012": { PN: "Sabri Azit", BN: "Jamil Khir Baharom" },
  "P.013": { PN: "Ahmad Tarmizi Sulaiman", BN: "Maizatul Akmam Othman @ Ibrahim" },
  "P.014": { PN: "Mohd Nazri Abu Hassan", PH: "Nur Azrina Surip" },
  "P.015": { PH: "Taufiq Johari", PN: "Robert Ling Kui Ee" },
  "P.016": { PN: "Hassan Saad", BN: "Abdul Azeez Abdul Rahim" },
  "P.017": { PN: "Azman Nasrudin", PH: "Mohamad Sofee Razak" },
  "P.018": { PN: "Roslan Hashim", PH: "Saifuddin Nasution Ismail" },
  "P.019": { PN: "Mumtaz Md Nawi", BN: "Che Abdullah Mat Nawi" },
  "P.020": { PN: "Ahmad Marzuk Shaary", BN: "Mohd Hafiezulniezam Mohd Hasdin" },
  "P.021": { PN: "Takiyuddin Hassan", PH: "Hafidzah Mustakim" },
  "P.022": { PN: "Ahmad Fadhli Shaari", BN: "Abdul Ghani Harun" },
  "P.023": { PN: "Siti Zailah Mohd Yusoff", BN: "Zulkarnain Yusoff" },
  "P.024": { PN: "Tuan Ibrahim Tuan Man", BN: "Nurul Amal Mohd Fauzi" },
  "P.025": { PN: "Syahir Sulaiman", BN: "Mohd Zain Yasin" },
  "P.026": { PN: "Khlir Mohd Nor", BN: "Marzuani Ardila Ariffin" },
  "P.027": { PN: "Ikmal Hisham Abdul Aziz", BN: "Mohd Bakri Mustapha" },
  "P.028": { PN: "Nik Muhammad Zawawi Salleh", BN: "Zawawi Othman" },
  "P.029": { PN: "Wan Ahmad Fayhsal Wan Ahmad Kamal", BN: "Ahmad Jazlan Yaakub" },
  "P.030": { PN: "Zahari Kechik", BN: "Norwahida Patuan" },
  "P.031": { PN: "Abdul Latiff Abdul Rahman", BN: "Mohd Zulkepli Omar" },
  "P.032": { PN: "Mohd Azizi Abu Naim", BN: "Tengku Razaleigh Mohd. Hamzah" },
  "P.033": { PN: "Che Mohamad Zulkifly Jusoh", BN: "Nawi Mohamad" },
  "P.034": { PN: "Shaharizukirnain Abdul Kadir", BN: "Abdul Rahman Mat Yasin" },
  "P.035": { PN: "Alias Razak", BN: "Mohd Khairuddin Aman Razali" },
  "P.036": { PN: "Ahmad Amzad Hashim", BN: "Mohd Zubir Embong" },
  "P.037": { PN: "Abdul Hadi Awang", BN: "Jasmira Othman" },
  "P.038": { PN: "Rosol Wahid", BN: "Rozi Mamat" },
  "P.039": { PN: "Wan Hassan Mohd Ramli", BN: "Nurhisam Johari" },
  "P.040": { PN: "Che Alias Hamid", BN: "Ahmad Said" },
  "P.041": { PN: "Siti Mastura Muhammad", BN: "Reezal Merican Naina Merican" },
  "P.042": { PN: "Wan Saifulruddin Wan Jan", BN: "Muhamad Yusoff Mohd Noor" },
  "P.043": { PH: "Lim Guan Eng", PN: "Alan Oh Teik Choon" },
  "P.044": { PN: "Muhammad Fawwaz Mohamad Jan", PH: "Nurul Izzah Anwar" },
  "P.045": { PH: "Sim Chee Keong", PN: "Koh Tien Yew" },
  "P.046": { PH: "Chow Kon Yeow", PN: "Wong Chia Zhen" },
  "P.047": { PH: "Fadhlina Sidek", PN: "Mansor Othman" },
  "P.048": { PH: "Syerleena Abdul Rashid", PN: "Hng Chee Wey" },
  "P.049": { PH: "Lim Hui Ying", BN: "Tan Kim Nee" },
  "P.050": { PH: "Sanisvara Nethaji Rayer Rajaji", PN: "Baljit Singh Jigiri Singh" },
  "P.051": { PH: "Ramkarpal Singh Karpal Singh", PN: "Thinagaranabhan Padmanabhan" },
  "P.052": { PH: "Sim Tze Tzin", PN: "Oh Tong Keong" },
  "P.053": { PH: "Muhammad Bakhtiar Wan Chik", PN: "Muhammad Harris Idaham Abdul Rashid" },
  "P.054": { PN: "Fathul Huzir Ayob", BN: "Asyraf Wajdi Dusuki" },
  "P.055": { BN: "Shamsul Anuar Nasarah", PN: "Muhammad Rif'aat Razman" },
  "P.056": { PN: "Hamzah Zainudin", BN: "Mohd Shafiq Fhadly Mahmud" },
  "P.057": { PN: "Mohd Misbahul Munir Masduki", PH: "Mujahid Yusof" },
  "P.058": { PN: "Idris Ahmad", BN: "Zul Helmi Ghazali" },
  "P.059": { PN: "Syed Abu Hussin Hafiz Syed Abdul Fasal", BN: "Mohammad Sollehin Mohamad Tajie" },
  "P.060": { PH: "Wong Kah Woh", PN: "See Tean Seng" },
  "P.061": { PN: "Azahari Hasan", BN: "Mohd Arrif Abdul Majid" },
  "P.062": { PH: "Kesavan Subramaniam", BN: "Vigneswaran Sanasee" },
  "P.063": { PH: "Anwar Ibrahim", PN: "Ahmad Faizal Azumu" },
  "P.064": { PH: "Howard Lee Chuan How", PN: "Nor Afzainizam Salleh" },
  "P.065": { PH: "M. Kulasegaran V. Murugeson ", BN: "Low Guo Nan" },
  "P.066": { PH: "Sivakumar Varatharaju Naidu", PN: "Woo Cheong Yuen" },
  "P.067": { PN: "Iskandar Dzulkarnain Abdul Khalid", BN: "Maslin Sham Razman" },
  "P.068": { PH: "Ngeh Koo Ham", PN: "Ong Kean Sing" },
  "P.069": { PN: "Muhammad Ismi Mat Taib", BN: "Mohd Nizar Zakaria" },
  "P.070": { PH: "Chong Zhenmin", BN: "Lee Chee Leong" },
  "P.071": { PH: "Tan Kar Hing", PN: "Muhammad Farhan Abdul Rahim" },
  "P.072": { BN: "Saravanan Murugan", PH: "Saraswathy Kandasami" },
  "P.073": { PN: "Jamaludin Yahya", BN: "Khairul Azwan Harun" },
  "P.074": { PN: "Nordin Ahmad Ismail", BN: "Zambry Abdul Kadir" },
  "P.075": { BN: "Ahmad Zahid Hamidi", PH: "Shamsul Iskandar Mohd Akin" },
  "P.076": { PH: "Nga Kor Ming", PN: "Zainol Fadzi Paharudin" },
  "P.077": { PH: "Chang Lih Kang", PN: "Nolee Ashilin Mohammed Radzi" },
  "P.078": { BN: "Ramli Mohd Nor", PH: "Chiong Yoke Kong" },
  "P.079": { BN: "Abdul Rahman Mohamad", PN: "Mohamad Shahrum Osman" },
  "P.080": { PH: "Chow Yu Hui", PN: "Mohd Fakrunizam Ibrahim" },
  "P.081": { PN: "Khairil Nizam Khirudin", BN: "Mohd Zukarmi Abu Bakar" },
  "P.082": { PN: "Saifuddin Abdullah", PH: "Zuraidi Ismail" },
  "P.083": { PN: "Wan Razali Wan Nor", PH: "Fuziah Salleh" },
  "P.084": { BN: "Mohd Shahar Abdullah", PN: "Aireroshairi Roslan" },
  "P.085": { BN: "Sh Mohmed Puzi Sh Ali", PN: "Mohd Fadhil Noor Abdul Karim" },
  "P.086": { PN: "Ismail Abdul Muttalib", BN: "Shahaniza Shamsuddin" },
  "P.087": { PN: "Kamal Ashaari", BN: "Ismail Mohamed Said" },
  "P.088": { PN: "Salamiah Mohd Nor", PH: "Mohd Hasbie Muda" },
  "P.089": { PH: "Young Syefura Othman", BN: "Liow Tiong Lai" },
  "P.090": { BN: "Ismail Sabri Yaakob", PH: "Abas Awang" },
  "P.091": { PN: "Abdul Khalib Abdullah", BN: "Hasan Arifin" },
  "P.092": { PN: "Kalam Salan", BN: "Abdul Rahman Bakri" },
  "P.093": { PN: "Muslimin Yahaya", PH: "Saipolyazan Mat Yusop" },
  "P.094": { PN: "Mohd Hasnizan Harun", PH: "Sathia Prakash Nadarajan" },
  "P.095": { PN: "Zulkafperi Hanapi", BN: "Habibah Mohd Yusof" },
  "P.096": { PH: "Dzulkefly Ahmad", BN: "Tengku Zafrul Tengku Abdul Aziz" },
  "P.097": { PH: "William Leong Jee Keen", PN: "Abdul Rashid Asari" },
  "P.098": { PH: "Amirudin Shari", PN: "Mohamed Azmin Ali" },
  "P.099": { PH: "Rodziah Ismail", PN: "Sasha Lyna Abdul Latif" },
  "P.100": { PH: "Mohd Rafizi Ramli", PN: "Muhammad Farique Zubir Albakri" },
  "P.101": { PH: "Mohd Sany Hamzan", PN: "Mohd Radzi Abd Latif" },
  "P.102": { PH: "Syahredzan Johan", PN: "Muhammad Nazrul Hakim Md Nazir" },
  "P.103": { PH: "Yeo Bee Yin", BN: "Syed Ibrahim Kader" },
  "P.104": { PH: "Wong Chen", PN: "Alex Ang Hiang Ni" },
  "P.105": { PH: "Lee Chean Chung", PN: "Theng Book" },
  "P.106": { PH: "Gobind Singh Deo", PN: "Lim Si Ching" },
  "P.107": { PH: "Ramanan Ramakrishnan", BN: "Khairy Jamaluddin Abu Bakar" },
  "P.108": { PH: "Azli Yusof", PN: "Afif Bahardin" },
  "P.109": { PN: "Halimah Ali", PH: "Abdullah Sani Abdul Hamid" },
  "P.110": { PH: "Ganabatirau Veraman", PN: "Jaya Chandran Perumal" },
  "P.111": { PH: "Mohamad Sabu", PN: "Mohamed Diah Baharun" },
  "P.112": { PN: "Ahmad Yunus Hairi", PH: "G. Manivannan Gowindasamy" },
  "P.113": { PH: "Raj Munni Sabu", PN: "Rina Mohd Harun" },
  "P.114": { PH: "Lim Lip Eng", BN: "Yap Zheng Hoe" },
  "P.115": { PH: "Prabakaran Parameswaran", PN: "Azhar Yahya" },
  "P.116": { PH: "Zahir Hassan", PN: "Nuridah Mohd Salleh" },
  "P.117": { PH: "Hannah Yeoh Tseow Suan", PN: "Prabagaran Vythilingam" },
  "P.118": { PH: "Nik Nazmi Nik Ahmad", PN: "Nurul Fadzilah Kamaluddin" },
  "P.119": { BN: "Johari Abdul Ghani", PH: "Khalid Abdul Samad" },
  "P.120": { PH: "Fong Kui Lun", BN: "Tan Teik Peng" },
  "P.121": { PH: "Ahmad Fahmi Mohamed Fadzil", BN: "Ramlan Askolani" },
  "P.122": { PH: "Teresa Kok Suh Sim", PN: "Alan Wong Yee Yeng" },
  "P.123": { PH: "Tan Kok Wai", PN: "Chin Yoke Kheng" },
  "P.124": { PH: "Wan Azizah Wan Ismail", PN: "Kamarudin Jaffar" },
  "P.125": { PN: "Mohd Radzi Md Jidin", BN: "Tengku Adnan Tengku Mansor" },
  "P.126": { BN: "Jalaluddin Alias", PH: "Zulkefly Mohamad Omar" },
  "P.127": { BN: "Shamshulkahar Mohd Deli", PH: "Norwani Ahmat" },
  "P.128": { PH: "Anthony Loke Siew Fook", PN: "Mohd Fadli Che Me" },
  "P.129": { BN: "Adnan Abu Hassan", PH: "Nor Azman Mohamad" },
  "P.130": { PH: "Cha Kee Chin", BN: "Ng Kian Nam" },
  "P.131": { BN: "Mohamad Hasan", PH: "Jufitri Joha" },
  "P.132": { PH: "Aminuddin Harun", BN: "Kamalanathan Panchanathan" },
  "P.133": { BN: "Mohd Isam Mohd Isa", PH: "Muhammad Faiz Fadzil" },
  "P.134": { PN: "Mas Ermieyati Samsudin", BN: "Abdul Hakim Abdul Wahid" },
  "P.135": { PH: "Adly Zahari", BN: "Shahril Sufian Hamdan" },
  "P.136": { PN: "Bakri Jamaluddin", PH: "Rusnah Aluai" },
  "P.137": { PH: "Adam Adli Abd Halim", BN: "Mohd Ridhwan Mohd Ali" },
  "P.138": { PH: "Khoo Poay Tiong", PN: "Suhaime Borhan" },
  "P.139": { PN: "Zulkifli Ismail", BN: "Roslan Ahmad" },
  "P.140": { PH: "Yuneswaran Ramaraj", BN: "Ramasamy Muthusamy" },
  "P.141": { PH: "Zaliha Mustafa", BN: "Md Salleheen Mohamad" },
  "P.142": { PH: "Pang Hok Liong", BN: "Chua Tee Yong" },
  "P.143": { PN: "Muhyiddin Md Yasin", PH: "Iskandar Shah Abdul Rahman" },
  "P.144": { PH: "Syed Ibrahim Syed Noh", BN: "Hamim Samuri" },
  "P.145": { PH: "Tan Hong Pin", BN: "Chris Lee Ching Yong" },
  "P.146": { PH: "Syed Saddiq Syed Abdul Rahman", PN: "Abdullah Husin" },
  "P.147": { BN: "Noraini Ahmad", PN: "Karim Deraman" },
  "P.148": { BN: "Wee Ka Siong", PH: "Sheikh Omar Bagharib Ali" },
  "P.149": { PH: "Aminolhuda Hassan", BN: "Mohd Lassim Burhan" },
  "P.150": { PH: "Onn Abu Bakar", PN: "Mohd Rashid Hasnon" },
  "P.151": { BN: "Hasni Mohammad", PH: "Maszlee Malik" },
  "P.152": { PH: "Wong Shu Qi", BN: "Gan Ping Sieu" },
  "P.153": { BN: "Hishammuddin Hussein", PH: "Hasni Abas" },
  "P.154": { PN: "Muhammad Islahuddin Abas", BN: "Abd Latif Bandi" },
  "P.155": { BN: "Manndzri Nasib", PN: "Mohd Nazari Mokhtar" },
  "P.156": { BN: "Mohamed Khaled Nordin", PN: "Mohamad Ridhwan Rasman" },
  "P.157": { BN: "Azalina Othman Said", PN: "Fairulnizar Rahmat" },
  "P.158": { PH: "Jimmy Puah Wee Tse", PN: "Mohamad Isa Mohamad Basir" },
  "P.159": { PH: "Hassan Abdul Karim", PN: "Mohamad Farid Abdul Razak" },
  "P.160": { PH: "Akmal Nasrullah Mohd Nasir", BN: "Johan Arifin Mohd Ropi" },
  "P.161": { PH: "Salahuddin Ayub", BN: "Nur Jazlan Mohamad" },
  "P.162": { PH: "Liew Chin Tong", BN: "Jason Teoh Sew Hock" },
  "P.163": { PH: "Teo Nie Ching", BN: "Chua Jian Boon" },
  "P.164": { BN: "Ahmad Maslan", PN: "Isa Ab Hamid" },
  "P.165": { BN: "Wee Jeck Seng", PH: "Lim Wei Jiet" },
  "P.166": { PN: "Suhaili Abdul Rahman", BN: "Bashir Alias" },
  "P.167": { OTH: "Verdon Bahanda", GRS: "Ruddy Awah" },
  "P.168": { OTH: "Wetrom Bahanda", GRS: "Maximus Ongkili" },
  "P.169": { WARISAN: "Munirah Majilis", BN: "Abdul Rahman Dahlan" },
  "P.170": { PH: "Wilfred Madius Tangau", GRS: "Joniston Bangkuai" },
  "P.171": { PH: "Mustapha Sakmud", BN: "Yakub Khan" },
  "P.172": { PH: "Chan Foong Hin", WARISAN: "Amanda Yeo Yan Yin" },
  "P.173": { BN: "Shahelmey Yahya", PH: "Awang Husaini Sahari" },
  "P.174": { PH: "Ewon Benedick", WARISAN: "Ignatius Dorell Leiking" },
  "P.175": { GRS: "Armizan Mohd Ali", WARISAN: "Ahmad Hassan" },
  "P.176": { BN: "Mohamad Alamin", WARISAN: "Daud Yusof" },
  "P.177": { BN: "Siti Aminah Aching", OTH: "Johair Mat Lani" },
  "P.178": { GRS: "Matbali Musah", WARISAN: "Adnan Puteh" },
  "P.179": { GRS: "Jonathan Yasin", PH: "Taufik Dahlan" },
  "P.180": { GRS: "Jeffrey Gapari Kitingan", PH: "Grelydia Gillod" },
  "P.181": { OTH: "Riduan Rubin", PH: "Noorita Sual" },
  "P.182": { BN: "Arthur Joseph Kurup", PH: "Sangkar Rasam" },
  "P.183": { PN: "Ronald Kiandee", BN: "Benedict Asmat" },
  "P.184": { BN: "Suhaimi Nasir", PH: "Peter Jr Naintin" },
  "P.185": { GRS: "Khairul Firdaus Akbar Khan", PH: "Liau Fui Fui" },
  "P.186": { PH: "Vivian Wong Shir Yee", WARISAN: "Alex Thien" },
  "P.187": { BN: "Bung Moktar Radin", WARISAN: "Mazliwati Abdul Malek" },
  "P.188": { WARISAN: "Mohammad Yusof Apdal", BN: "Maizatul Akmam Alawi" },
  "P.189": { WARISAN: "Mohd Shafie Apdal", GRS: "Nixon Abdul Habi" },
  "P.190": { GRS: "Lo Su Fui", PH: "Christina Liew Chin Jin" },
  "P.191": { BN: "Andi Muhammad Suryady Bandy", WARISAN: "Ma'Mun Sulaiman" },
  "P.192": { PH: "Mordi Bimol", GPS: "Lidang Disen" },
  "P.193": { GPS: "Nancy Shukri", PH: "Mohamad Zen Peli" },
  "P.194": { GPS: "Fadillah Yusof", PH: "Sopian Julaihi" },
  "P.195": { PH: "Kelvin Yii Lee Wuen", GPS: "Tay Tze Kok" },
  "P.196": { PH: "Chong Chieng Jen", GPS: "Lo Khere Chiang" },
  "P.197": { GPS: "Rubiah Wang", PH: "Abang Abdul Halil Abang Naili" },
  "P.198": { GPS: "Willie Mongin", PH: "Diog Dios" },
  "P.199": { GPS: "Richard Riot Jaem", OTH: "Alim Impira" },
  "P.200": { GPS: "Rodiyah Sapiee", PH: "Lahaji Lahiya" },
  "P.201": { GPS: "Mohamad Shafizan Kepli", PN: "Hamdan Sani" },
  "P.202": { GPS: "Doris Sophia Brodi", OTH: "Wilson Entabang" },
  "P.203": { GPS: "Roy Angau Gingkoi", OTH: "Johnichal Rayong Ngipa" },
  "P.204": { GPS: "Aman Begri", PH: "Patrick Kamis" },
  "P.205": { PN: "Ali Biju", GPS: "Giendam Jonathan Tait" },
  "P.206": { GPS: "Yusuf Abd Wahab", PH: "Zainab Suhaili" },
  "P.207": { GPS: "Ahmad Johnie Zawawi", PH: "Andri Zulkarnaen Hamden" },
  "P.208": { GPS: "Huang Tiong Sii", PH: "Roderick Wong Siew Lead" },
  "P.209": { OTH: "Larry Sng Wei Shien", GPS: "Joseph Salang Gandum" },
  "P.210": { GPS: "Aaron Ago Dagang", PH: "Usit A/k Nyambong" },
  "P.211": { PH: "Alice Lau Kiong Yieng", GPS: "Wong Ching Yong" },
  "P.212": { PH: "Oscar Ling Chai Yew", GPS: "Ting Ing Ho" },
  "P.213": { GPS: "Hanifah Hajar Taib", PH: "Abdul Jalil Bujang" },
  "P.214": { GPS: "Edwin Banta", PH: "Umpang Sabang" },
  "P.215": { GPS: "Alexander Nanta Linggi", PH: "Khusyairy Pangkas Abdullah" },
  "P.216": { GPS: "Wilson Ugak Kumbong", PH: "Abun Sui Anyit" },
  "P.217": { GPS: "Tiong King Sing", PH: "Chiew Chan Yew" },
  "P.218": { GPS: "Lukanisman Awang Sauni", PH: "Zolhaidah Suboh " },
  "P.219": { PH: "Chiew Choon Man", GPS: "Jeffery Phang Siaw Foong" },
  "P.220": { GPS: "Anyi Ngau", PH: "Roland Engan" },
  "P.221": { GPS: "Hasbi Habibollah", PH: "Racha Balang" },
  "P.222": { GPS: "Henry Sum Agong", OTH: "Baru Bian" }
};


GE15.map = {
  width: 730,
  height: 510,
  seats: {
    "P.001": { state: "PLS", shape: "M64.9,61.6L62.7,61.1L62.7,58.8L60.3,58.3L59.8,53.6L60.6,51L59.3,49.1L60.1,46.6L59.9,43.1L61.9,40.6L64.5,43.5L66.8,42L67.1,43.3L69.3,42.2L69.8,44.4L71.6,46.4L72.2,48.6L71.6,51.6L73.8,53.4L75.9,56L76,57.1L75.8,60.1L73.6,60L71,62.1L66.6,62.6Z" },
    "P.002": { state: "PLS", shape: "M56.7,69.7L55.6,65.5L56.3,65L58.8,60.4L58.3,54.1L59.8,53.6L60.3,58.3L62.7,58.8L62.7,61.1L64.9,61.6L65.4,64.6L64.2,66L61.7,66.8L61.6,69.5L59.9,68.7Z" },
    "P.003": { state: "PLS", shape: "M56.7,69.7L59.9,68.7L61.6,69.5L61.7,66.8L64.2,66L65.4,64.6L64.9,61.6L66.6,62.6L71,62.1L73.6,60L75.8,60.1L75.2,63.2L71,66.7L65.8,72.5L63.7,74.3L61,79L58,74.8Z" },
    "P.004": { state: "KDH", shape: "M31.1,77.1L30.3,82.7L30.8,84.9L29.4,86.4L28,85.8L26.6,82.7L28,81L28.3,78.9ZM32.9,80.8L32.3,82.1L30.7,82.3L31.5,79.4ZM31.8,63.1L33.3,66.4L35.8,66L36.3,68.4L35.5,69.8L37.8,74.7L35,74.8L34.4,78.9L32.2,76.2L29.9,75.6L27.3,77.9L25.5,77.9L23.5,79.7L22,72.8L16.1,70.6L16.1,65.3L27.1,66.6L30.3,62.5Z" },
    "P.005": { state: "KDH", shape: "M66.7,85.8L63.9,81.4L61,79L63.7,74.3L65.8,72.5L71,66.7L75.2,63.2L75.2,65.9L77.6,67.7L76.8,68.2L76.6,70.8L77.5,72.9L76.6,74.8L73.9,74.7L72.9,77L74.3,76.6L75.5,82.4L74.2,81.4L68.8,82L68.9,83.8Z" },
    "P.006": { state: "KDH", shape: "M75.5,82.4L74.3,76.6L72.9,77L73.9,74.7L76.6,74.8L77.5,72.9L76.6,70.8L76.8,68.2L77.6,67.7L75.2,65.9L75.2,63.2L75.8,60.1L76,57.1L75.9,56L80.3,57.1L84.9,57L85.7,59.5L88.8,60.4L91.5,59.9L94.9,62.3L94.4,62.9L94.1,65.1L93,64.9L91.6,66.9L92,67.5L88.1,70L86.8,71.8L87.2,74.2L88.4,75.2L88.4,78.9L87.4,79.4L85.8,79.6L84.1,81L84.3,83.1L81.3,82.6L80.5,83.9L78.2,83.5Z" },
    "P.007": { state: "KDH", shape: "M87.4,79.4L88.4,78.9L88.4,75.2L87.2,74.2L86.8,71.8L88.1,70L92,67.5L91.6,66.9L93,64.9L94.1,65.1L94.4,62.9L96.8,62.6L98.2,63.7L100.4,63.4L102.6,61.1L106.1,59L105.9,63L109.5,62.4L111.9,64.2L112.1,68.8L112.8,71.4L114.5,75.1L113.7,75.9L114.7,81L115.5,81.1L115.5,87.8L112.3,88.1L111.4,87.5L111.4,91.3L109.7,93.3L109.6,95.6L105.7,97.4L105,100.3L105.5,101.8L102.8,103.8L101.4,102.5L102.6,101.2L101.8,99.7L99.2,98.2L97.6,94.4L97.9,91.2L97.9,89.1L94.4,87.2L94.9,86L93.7,82.7L92.5,82.5L90.1,84.8Z" },
    "P.008": { state: "KDH", shape: "M77.2,86.9L78.2,83.5L80.5,83.9L81.3,82.6L84.3,83.1L84.1,81L85.8,79.6L87.4,79.4L90.1,84.8L92.5,82.5L93.7,82.7L94.9,86L94.4,87.2L97.9,89.1L97.9,91.2L95.2,90.5L94.8,91.4L89.7,91.8L87.8,94.1L84.5,93.7L83.2,93.6L81.7,90.7L79.1,89.9L77,92.3L76,89.9L77.3,88.4Z" },
    "P.009": { state: "KDH", shape: "M77.2,86.9L77.3,88.4L76,89.9L77,92.3L79.1,89.9L81.7,90.7L83.2,93.6L84.5,93.7L82.3,96.7L77.2,96.8L77.7,98L77.7,98.1L76.8,98.4L74.2,90.7L71.7,90.8L73,88.9L74.9,88.8L73.4,87.6L74.9,85.7Z" },
    "P.010": { state: "KDH", shape: "M74.2,102.6L72.6,97.7L71.1,95.1L69,92.8L66.7,85.8L68.9,83.8L68.8,82L74.2,81.4L75.5,82.4L78.2,83.5L77.2,86.9L74.9,85.7L73.4,87.6L74.9,88.8L73,88.9L71.7,90.8L74.2,90.7L76.8,98.4L77.7,98.1L79.1,102.7L77.3,102.2Z" },
    "P.011": { state: "KDH", shape: "M84.5,93.7L87.8,94.1L89.7,91.8L94.8,91.4L95.2,90.5L97.9,91.2L97.6,94.4L99.2,98.2L101.8,99.7L102.6,101.2L101.4,102.5L99.2,104L98,106.5L95.5,109.2L95.7,110.9L94.7,113.5L93.4,113.6L90.6,112.3L85.7,111.2L83.6,111.2L82.3,108.8L82.7,106.7L80.4,103.2L79.1,102.7L77.7,98.1L77.7,98L77.2,96.8L82.3,96.7Z" },
    "P.012": { state: "KDH", shape: "M79.1,102.7L80.4,103.2L82.7,106.7L82.3,108.8L83.6,111.2L85.7,111.2L90.6,112.3L93.4,113.6L94.7,113.5L94.8,114.7L96.7,114.6L96.3,116.6L96.6,118.7L93.6,119.7L93.6,119L90.7,119L90.5,120.2L84.2,122.5L82.1,122.3L82.6,119.2L81.1,117.9L78.5,119.9L77.6,123.4L74.4,123.4L75.5,118.2L74.5,111.3L74.2,102.6L77.3,102.2Z" },
    "P.013": { state: "KDH", shape: "M115.5,81.1L116.1,79.1L118.9,80.9L121,79.2L123.1,80L124.8,76.4L127.7,79.8L129.3,80.1L134.2,79.4L136.4,81.2L137.1,84.1L136.1,85.7L132.9,88.3L133.5,89.3L137.6,91.5L136.2,92.7L134.9,95.9L135.8,96.3L126.5,96.9L125.6,97.8L123.6,97.5L116.6,101L116.1,102.2L118.5,105.7L118.8,107.5L117.6,110L118,111.6L116.8,114.2L117.4,116.4L115.5,120L117.5,123.7L115.8,123.3L114.5,124.1L111.1,123.3L109.6,124.1L105.8,123.6L102.4,126.4L100,124.4L100.1,122.2L98.9,121.7L99.3,119.7L98.5,117.8L96.3,116.6L96.7,114.6L94.8,114.7L94.7,113.5L95.7,110.9L95.5,109.2L98,106.5L99.2,104L101.4,102.5L102.8,103.8L105.5,101.8L105,100.3L105.7,97.4L109.6,95.6L109.7,93.3L111.4,91.3L111.4,87.5L112.3,88.1L115.5,87.8Z" },
    "P.014": { state: "KDH", shape: "M98.9,121.7L98.7,125.3L99.4,125.8L99.6,130.4L95.5,134.2L92.6,133.4L90.8,130.2L87.1,129.3L81.8,129.3L79.6,128.9L78.8,129.6L76.1,125.4L74.4,125.3L74.4,123.4L77.6,123.4L78.5,119.9L81.1,117.9L82.6,119.2L82.1,122.3L84.2,122.5L90.5,120.2L90.7,119L93.6,119L93.6,119.7L96.6,118.7L96.3,116.6L98.5,117.8L99.3,119.7Z" },
    "P.015": { state: "KDH", shape: "M74.6,135.3L73,134L73.4,129.7L72.7,128.1L75.5,127L77.8,128.6L78.6,130.6L80.6,130.4L81.8,129.3L87.1,129.3L90.8,130.2L92.6,133.4L95.5,134.2L94.6,137.3L91,138.5L89.4,136.1L88.5,136.7L85,135.2L85,135.9L78.8,135.5L75.8,134Z" },
    "P.016": { state: "KDH", shape: "M115.9,146.3L115.9,146.6L114.2,148.6L111.5,150.3L110,148.6L107,149.4L104.9,148.5L104.3,146L103.3,146.1L102.5,143.7L103.2,141.9L101.7,140.3L101.2,138.4L98.3,137.2L97.5,136L94.6,137.3L95.5,134.2L99.6,130.4L99.4,125.8L98.7,125.3L98.9,121.7L100.1,122.2L100,124.4L102.4,126.4L105.8,123.6L109.6,124.1L111.1,123.3L114.5,124.1L115.8,123.3L117.5,123.7L115.5,120L117.4,116.4L116.8,114.2L118,111.6L117.6,110L118.8,107.5L118.5,105.7L116.1,102.2L116.6,101L123.6,97.5L125.6,97.8L126.5,96.9L135.8,96.3L135.4,98.6L134.3,99.3L136.3,101.9L134.8,103.3L133.8,106.9L132.5,106.4L129.7,107.1L128.3,109.3L127.8,113.7L125.9,116.2L125.1,118.5L124.4,121.5L125.5,124.1L123.6,128.2L122.2,129.8L121.8,137L121.1,139.8L119.1,142.6L115.8,142.8Z" },
    "P.017": { state: "KDH", shape: "M88.3,151.3L88.4,146.9L88.7,141.5L88.5,136.7L89.4,136.1L91,138.5L94.6,137.3L97.5,136L98.3,137.2L101.2,138.4L101.7,140.3L103.2,141.9L102.5,143.7L103.3,146.1L103.4,148.2L101.1,148.2L98.4,147.2L96.7,152.1L92.8,152.6L91.5,151.6L88.3,152.5Z" },
    "P.018": { state: "KDH", shape: "M86.9,174.2L85.7,171L85.9,170.3L90.1,170.7L90,166.4L88.9,158.6L88.3,152.5L91.5,151.6L92.8,152.6L96.7,152.1L98.4,147.2L101.1,148.2L103.4,148.2L103.3,146.1L104.3,146L104.9,148.5L107,149.4L110,148.6L111.5,150.3L114.2,148.6L115.9,146.6L115.2,152.6L111.4,155.8L109.8,156.4L105.8,156.1L104.7,159.8L102.9,161.3L101.9,163.2L98.8,167L95.9,169.9L93,172.1L92.4,174.3L90.3,175.5L89.8,173.9L88.1,175Z" },
    "P.019": { state: "KTN", shape: "M226.6,93L223.9,92.3L223.7,91.1L220.8,90.9L218.5,89L219,88L215.8,88.1L215.4,85.6L215.8,81.7L217.1,81.1L215.4,79L219.5,82.3L221.7,83.5L227.1,84.5L228.5,86.2L227.5,88.2Z" },
    "P.020": { state: "KTN", shape: "M233.2,92L232.2,91.2L230.5,89.7L230.3,87.8L228.1,88.4L228.9,86.5L228.1,82.5L233.7,84.8L236.4,86.8L235.2,88.2L235.7,91L233.6,91Z" },
    "P.021": { state: "KTN", shape: "M232.2,91.2L226.9,93.2L228.1,88.4L230.3,87.8L230.5,89.7Z" },
    "P.022": { state: "KTN", shape: "M210.7,94.8L213.2,93.3L215.7,89.9L215.8,88.1L219,88L218.5,89L220.8,90.9L223.7,91.1L223.9,92.3L226.6,93L226.9,94.1L226.4,95.4L224.2,96.6L220.7,96.7L220.4,97.5L219.5,97.3L212,97.9Z" },
    "P.023": { state: "KTN", shape: "M205.3,106.5L204.7,106.9L202.8,106.1L203.8,102L206.5,99.7L206.1,98.4L210.7,94.8L212,97.9L219.5,97.3L220.4,97.5L223.2,99.3L225.3,102.5L224.5,107.2L223.3,109.6L220.2,108.1L217.6,107.9L215.5,109.1L211.2,108.9L207.3,105.8Z" },
    "P.024": { state: "KTN", shape: "M220.4,97.5L220.7,96.7L224.2,96.6L226.4,95.4L226.9,94.1L226.9,93.2L232.2,91.2L233.2,92L236.3,94.4L236.3,95.7L234.3,96.2L234.3,97.7L233.4,98.6L227.6,98.3L226.5,102.1L225.3,102.5L223.2,99.3Z" },
    "P.025": { state: "KTN", shape: "M233.2,92L233.6,91L235.7,91L235.2,88.2L236.4,86.8L239.6,93.6L241.9,97.7L245.6,103.3L247.5,106.8L243.5,108.4L241.1,109.8L240.1,109.3L236.5,105.1L231.4,105.4L233.7,102.8L235.4,102.1L236.1,99.2L234.3,97.7L234.3,96.2L236.3,95.7L236.3,94.4Z" },
    "P.026": { state: "KTN", shape: "M225.3,102.5L226.5,102.1L227.6,98.3L233.4,98.6L234.3,97.7L236.1,99.2L235.4,102.1L233.7,102.8L231.4,105.4L230.5,106L230,109.1L226.7,108.8L224.5,107.2Z" },
    "P.027": { state: "KTN", shape: "M205.3,106.5L207.3,105.8L211.2,108.9L215.5,109.1L217.6,107.9L220.2,108.1L223.3,109.6L223,112.4L221.9,114.6L222.5,116.5L221.1,117.6L220.4,120.1L220.3,125.6L217.4,125.7L217.7,129.8L216.2,131.7L216.6,133.1L214.7,134.7L213.4,134.4L211.3,137.1L211.1,139.8L209.9,140.2L208.1,138.9L205.8,137.6L206.5,136.6L205.6,133.5L204.2,132.2L205.9,130.7L206.6,128.7L205,124.6L208.9,121.7L209.7,119L209,116.4L210.1,114.2L208,114.2L206.6,112.2L205.4,108.7Z" },
    "P.028": { state: "KTN", shape: "M243.6,121.5L241.1,120.3L240.9,118.9L238.7,119.6L239.1,121.1L233.7,119.9L233.1,116L231.1,115.4L230.9,111.5L231.4,110.5L230,109.1L230.5,106L231.4,105.4L236.5,105.1L240.1,109.3L241.1,109.8L243.5,108.4L247.5,106.8L250.5,111.1L252.5,112.8Z" },
    "P.029": { state: "KTN", shape: "M239.2,126.3L235.1,127.9L231.9,127.7L231.2,128.6L223.9,127.4L224.2,130.1L222.4,130.7L221.4,129.5L218.4,130.9L217.7,129.8L217.4,125.7L220.3,125.6L220.4,120.1L221.1,117.6L222.5,116.5L221.9,114.6L223,112.4L223.3,109.6L224.5,107.2L226.7,108.8L230,109.1L231.4,110.5L230.9,111.5L231.1,115.4L233.1,116L233.7,119.9L239.1,121.1L238.7,119.6L240.9,118.9L241.1,120.3L243.6,121.5L241.2,124.7Z" },
    "P.030": { state: "KTN", shape: "M183.9,120L185.6,119.1L185.4,117.8L187.3,118.2L188.5,117.3L193.9,122.3L194.2,119.9L195.5,117.5L197.2,117.4L198.8,116.1L199.7,114.1L203.9,112.1L205.2,110.3L204.2,107.4L204.7,106.9L205.3,106.5L205.4,108.7L206.6,112.2L208,114.2L210.1,114.2L209,116.4L209.7,119L208.9,121.7L205,124.6L206.6,128.7L205.9,130.7L204.2,132.2L205.6,133.5L206.5,136.6L205.8,137.6L208.1,138.9L207.7,144.7L205.2,145L206.4,146.7L200.8,153.8L196.2,153.4L187.5,149.9L187.5,149.6L187.6,144.4L188.5,143.1L187.7,140.5L186.7,141.6L186,140.2L184.2,141.3L180.8,139.5L182.3,137.5L183.4,134.2L180.7,132.1L181.6,127.4L183.9,124.6Z" },
    "P.031": { state: "KTN", shape: "M242.6,157.9L236.7,158.3L232.2,161.5L219.2,161.5L219.9,167.9L214.7,168L209.6,167.2L199.4,160.6L194.4,158.8L191.8,153.1L187.5,149.9L187.5,149.6L187.5,149.9L196.2,153.4L200.8,153.8L206.4,146.7L205.2,145L207.7,144.7L208.1,138.9L209.9,140.2L211.1,139.8L211.3,137.1L213.4,134.4L214.7,134.7L216.6,133.1L216.2,131.7L217.7,129.8L218.4,130.9L221.4,129.5L222.4,130.7L224.2,130.1L223.9,127.4L231.2,128.6L231.9,127.7L235.1,127.9L239.2,126.3L240,127L240.2,130.6L241.3,131.8L240.9,135L241.7,137.8L240.3,139.6L240.2,143.6L241.4,146L240.1,147.2L240,148.9L241.9,149.8L244.3,153.3L243.3,153.7L243.6,156Z" },
    "P.032": { state: "KTN", shape: "M157.8,214.2L155.5,209.8L153.8,208.3L154.8,206.5L158.7,206L157.9,202.4L159.8,202.1L159.7,201L161.1,198.2L160,196.3L160.9,194.6L163.7,194.4L163.7,189.9L163.1,186.2L161.9,184L164.3,182.2L163.8,181.5L164.9,180.2L165.5,176.5L167,175.3L166.6,170L167.6,167.5L168.9,166.2L169.1,163.4L170.1,162.4L169.9,160.6L171.8,161L172.1,159.4L174,158.7L174.4,155.4L177.9,153.6L180.3,154.3L181.8,155.6L184.3,155.2L187.3,153.5L188.6,151.8L187.5,149.9L191.8,153.1L194.4,158.8L199.4,160.6L209.6,167.2L214.7,168L219.9,167.9L219.2,161.5L232.2,161.5L236.7,158.3L242.6,157.9L242.5,164.1L242.9,166.1L242.3,167.8L246,168.8L248.1,171.5L250.4,172.3L251.4,173.7L249.1,176.6L250.7,180.5L249.1,182.1L249.6,184.5L251,185.9L250.2,186.6L250.3,189.3L249.5,190.6L252.2,190.4L255,191.1L256.6,193.1L257.9,193.1L261.4,195.2L260.8,197L262.6,200.6L262.1,202.1L258.5,200.7L257.3,201.6L257.7,207.6L256.9,208.4L254.8,208L253.1,206.5L251.5,209.1L249.2,209.9L245.8,207.3L244.8,206.1L238.4,206.6L238.2,209.7L236.3,212L234.3,212.5L230.5,210.4L227.3,211.9L227.5,212.8L225.9,212.8L222.8,210.8L222.8,209.1L219,205.8L218,202.3L216.2,202.6L213.2,204.5L212,203.1L209.6,203.3L208.6,202.2L207.1,203.3L204.9,202.2L204.6,206.5L203.5,210.4L201,214.7L199.6,213.7L199.2,209.5L195.9,208.3L195.4,206.1L193.7,205.2L194.2,203L190.3,202.6L190,207.6L190.3,210.5L189.6,213.6L182.2,216L181.2,218.2L178.2,220L175.6,219.1L173.8,217.6L172,217.2L170,214.5L166.5,215.5L166.2,217.6L164.1,217.2L160,214Z" },
    "P.033": { state: "TRG", shape: "M244.3,153.3L241.9,149.8L240,148.9L240.1,147.2L241.4,146L240.2,143.6L240.3,139.6L241.7,137.8L240.9,135L241.3,131.8L240.2,130.6L240,127L239.2,126.3L241.2,124.7L243.6,121.5L252.5,112.8L254.1,114L254.6,115.8L255.9,115.1L261.5,119.2L264.4,122.5L262.1,123.7L260.3,122.6L256.8,122.7L253.9,121.2L252.8,124.1L251.2,124.8L252.2,128.2L253.1,129.2L253.7,132.2L259.3,134.8L259.7,136.2L258.7,138.2L259.8,139.5L258.6,140.1L257.5,142.9L257.3,147.2L256.1,148L256.7,152L253.3,153.1L251.7,155.2L248,152.9L246.2,153.8ZM272.7,107.1L272.7,108.9L271.3,109.6L269.7,108.1L270.7,107.4L270.9,105.1ZM269.1,108.5L268.2,107.2L269.8,104.7Z" },
    "P.034": { state: "TRG", shape: "M257.5,142.9L258.6,140.1L259.8,139.5L258.7,138.2L259.7,136.2L259.3,134.8L253.7,132.2L253.1,129.2L252.2,128.2L251.2,124.8L252.8,124.1L253.9,121.2L256.8,122.7L260.3,122.6L262.1,123.7L264.4,122.5L266,125.4L267,124.9L273.9,130L277.8,134L283.8,137.9L288.5,138.4L292.3,141.9L295.6,145.9L298.4,148.2L295.3,148.6L295.8,151.1L293.6,149.7L289.5,151.4L288.5,146.7L287,147.3L284.2,145.3L283.6,145.9L284.6,151.7L284,152.6L284.9,156.1L283.5,157.3L285.2,158.3L285.4,160.4L290.1,164.2L287.9,166.2L286.9,165.9L285,167.3L282.4,163.7L279.3,161L276.7,162.1L274.5,164L272.9,164.5L269.2,161.5L268.4,161.4L268.5,156.6L267.2,154.6L264.7,154.2L264.7,149.9L262.4,150.4L262.2,146.7L259.6,143.5ZM292.7,120.9L291.6,119.6L290.9,116.7L291.5,114.4L294.3,117.6Z" },
    "P.035": { state: "TRG", shape: "M298.4,148.2L300.6,150.9L302,154L298.8,155L297.9,156.7L293.8,159.5L291.6,163.3L290.1,164.2L285.4,160.4L285.2,158.3L283.5,157.3L284.9,156.1L284,152.6L284.6,151.7L283.6,145.9L284.2,145.3L287,147.3L288.5,146.7L289.5,151.4L293.6,149.7L295.8,151.1L295.3,148.6Z" },
    "P.036": { state: "TRG", shape: "M298.4,159.1L298.3,157.4L299.8,155.9L301.1,156.1L302.3,154.6L305.4,159.2L305.6,161.3L304.2,162.2L303.8,160.4L300.1,159.9Z" },
    "P.037": { state: "TRG", shape: "M294.2,161.2L298.4,159.1L300.1,159.9L303.8,160.4L304.2,162.2L305.6,161.3L307.5,165.7L310.9,169.8L313.2,173.3L313.3,175.1L315.1,178.9L316,179.8L320.4,188.6L323.8,192.8L321.7,194.7L319.4,195.4L316.8,192.9L314.8,193.7L313,191.1L310.6,190.4L310,186.6L308.8,184.1L303.9,178.9L300.5,173.9L299.4,174.8L295.3,170.2L295.5,167.2L294.3,164.8ZM318.3,163.3L318,161.8L319.6,160.8L321,164.1Z" },
    "P.038": { state: "TRG", shape: "M242.6,157.9L243.6,156L243.3,153.7L244.3,153.3L246.2,153.8L248,152.9L251.7,155.2L253.3,153.1L256.7,152L256.1,148L257.3,147.2L257.5,142.9L259.6,143.5L262.2,146.7L262.4,150.4L264.7,149.9L264.7,154.2L267.2,154.6L268.5,156.6L268.4,161.4L269.2,161.5L272.9,164.5L274.5,164L276.7,162.1L279.3,161L282.4,163.7L285,167.3L286.9,165.9L287.9,166.2L290.1,164.2L291.6,163.3L293.8,159.5L297.9,156.7L297.5,158.9L294.3,160L294.2,161.2L294.3,164.8L295.5,167.2L295.3,170.2L299.4,174.8L300.5,173.9L303.9,178.9L308.8,184.1L310,186.6L308.7,187.1L308.7,188.8L306,189.9L305.7,191.6L303.2,192L300.6,191.4L297.7,189L298.3,193.2L297.9,194.5L295.4,194.8L292.5,196.6L290.4,195.6L289.2,197.6L286.8,198.4L282.1,198.3L282,203.7L278.3,205.3L277.9,209.2L271.7,209.8L270.6,208.8L268.1,208.7L266,206.5L264.5,206.5L262.1,202.1L262.6,200.6L260.8,197L261.4,195.2L257.9,193.1L256.6,193.1L255,191.1L252.2,190.4L249.5,190.6L250.3,189.3L250.2,186.6L251,185.9L249.6,184.5L249.1,182.1L250.7,180.5L249.1,176.6L251.4,173.7L250.4,172.3L248.1,171.5L246,168.8L242.3,167.8L242.9,166.1L242.5,164.1Z" },
    "P.039": { state: "TRG", shape: "M277.9,209.2L278.3,205.3L282,203.7L282.1,198.3L286.8,198.4L289.2,197.6L290.4,195.6L292.5,196.6L295.4,194.8L297.9,194.5L298.3,193.2L297.7,189L300.6,191.4L303.2,192L305.7,191.6L306,189.9L308.7,188.8L308.7,187.1L310,186.6L310.6,190.4L313,191.1L314.8,193.7L316.8,192.9L319.4,195.4L321.7,194.7L323.8,192.8L326,197.2L326.9,200L325.9,202.5L328,207.4L328.1,210.4L327.2,211.5L328.8,216.4L322.6,217.2L321.5,217.7L319.7,216.3L318.3,218.7L315.5,219.8L315.7,223.8L314.7,224.9L315,226.6L313.3,228.1L312.8,227.3L309.8,228.4L308.9,224.7L306.7,225.6L304.1,231L301.9,229.2L300.6,229.1L297.2,230.8L294.8,229.6L293,232.8L291.5,231L291.8,229.6L290,228.3L288.6,225.8L287,227.1L282,226.8L278.3,223.9L278.3,221.3L277.3,220.3L278.5,218L279.9,219.2L280.5,217.6L279.4,215.8L281.3,215.4L279.9,213.8L280.2,212.3Z" },
    "P.040": { state: "TRG", shape: "M315,272.7L312.4,268.9L311.1,264.9L309.7,264.2L308.3,264.9L307.9,262.8L304.4,263.2L300.6,258.8L297.1,258L296.7,256.4L292.4,256L291.4,255L285.2,257.7L283.1,256.2L282.1,254.2L284.5,252.8L284,247.5L285.6,245.4L285.1,242.9L286.7,242.3L287.5,239.3L289.2,237.9L291.5,238.4L291.4,234.4L293,232.8L294.8,229.6L297.2,230.8L300.6,229.1L301.9,229.2L304.1,231L306.7,225.6L308.9,224.7L309.8,228.4L312.8,227.3L313.3,228.1L315,226.6L314.7,224.9L315.7,223.8L315.5,219.8L318.3,218.7L319.7,216.3L321.5,217.7L322.6,217.2L328.8,216.4L329.9,220.6L328.3,222L327.8,225L329.2,229.6L328.9,232.7L331.1,236.1L331.7,238.4L330.6,240.5L330.3,242.9L329,244.5L326.8,243.8L327.4,244.9L327.5,249.7L325.3,250.2L319.1,250.3L317.4,249.9L318.2,254.7L316.4,256.2L316.1,259.4L317.4,260.7L318.2,263.3L318.1,266.4L318.7,270.4L316.3,272.3L317.4,274.7L316.8,275.8Z" },
    "P.041": { state: "PNG", shape: "M75.7,141.4L75.1,136.9L73.2,135.4L74.6,135.3L75.8,134L78.8,135.5L85,135.9L85,135.2L88.5,136.7L88.7,141.5L86.1,142.2L85.5,140.2L84.3,142L78,140.4Z" },
    "P.042": { state: "PNG", shape: "M76.2,145.5L75.7,141.4L78,140.4L84.3,142L85.5,140.2L86.1,142.2L88.7,141.5L88.4,146.9L85.5,146.8L81.4,144.8L81.2,146.5L78.8,146.9L77.9,144.5Z" },
    "P.043": { state: "PNG", shape: "M77.2,149.4L75.4,150.5L75,149.4L76.2,145.5L77.9,144.5L78.8,146.9Z" },
    "P.044": { state: "PNG", shape: "M77.2,149.4L78.8,146.9L81.2,146.5L81.4,144.8L85.5,146.8L88.4,146.9L88.3,151.3L85.2,150.2L83.7,150.4L83.5,151.9L81.2,152L80.2,152.3L77.6,150.8Z" },
    "P.045": { state: "PNG", shape: "M81.2,152L83.5,151.9L83.7,150.4L85.2,150.2L88.3,151.3L88.3,152.5L88.9,158.6L86.4,157.5L84.7,158.1L81.2,154.2Z" },
    "P.046": { state: "PNG", shape: "M75.4,150.5L77.2,149.4L77.6,150.8L80.2,152.3L81.2,152L81.2,154.2L84.7,158.1L84.7,160.7L87.5,162.1L86.9,164.2L84.2,164.4L83.7,163.2L80.9,164.9L79.9,164.2L78.6,160.4L79.7,159L78.1,155.9L78.8,154.1L76.7,153Z" },
    "P.047": { state: "PNG", shape: "M78.2,171.8L79,168.9L80.1,168.2L79.6,166L80.9,164.9L83.7,163.2L84.2,164.4L86.9,164.2L87.5,162.1L84.7,160.7L84.7,158.1L86.4,157.5L88.9,158.6L90,166.4L90.1,170.7L85.9,170.3L85.7,171Z" },
    "P.048": { state: "PNG", shape: "M64.7,144L66.1,142.6L70.8,144.3L71.2,146.8L70.8,148.3L69.8,148.7L66.5,149.6L66,150.7L64.5,149.6L65.1,147.5Z" },
    "P.049": { state: "PNG", shape: "M70.8,148.3L71.2,146.8L73.1,147.5L72,148.9Z" },
    "P.050": { state: "PNG", shape: "M69.8,148.7L70.8,148.3L72,148.9L71,150.9Z" },
    "P.051": { state: "PNG", shape: "M66,150.7L66.5,149.6L69.8,148.7L71,150.9L70.7,153L69.4,151.1L68.9,153.7L67.7,154.8L66.5,153.1Z" },
    "P.052": { state: "PNG", shape: "M67.7,154.8L68.9,153.7L69.4,151.1L70.7,153L68.2,160.6L66,158.9L67.1,157.1L66.7,155.2Z" },
    "P.053": { state: "PNG", shape: "M67.7,154.8L66.7,155.2L67.1,157.1L66,158.9L64.2,158.4L62.2,159L59.9,158.5L61.4,156.4L60.8,151.8L61.4,147.8L59.8,146.5L59.7,143.5L62.1,144.4L64.7,144L65.1,147.5L64.5,149.6L66,150.7L66.5,153.1Z" },
    "P.054": { state: "PRK", shape: "M151.1,168.3L149.2,166.3L147.9,162.2L147,161.3L147.6,157.2L146.5,156L147.6,154.9L147.2,153L145.8,152.3L147.7,150.5L146.6,148.8L148.1,147.9L146.4,147.1L144.5,148.9L141.9,147.8L141.1,146.5L139.3,147.8L136.3,147.3L130.1,141L127.2,141.3L126.5,140.5L124.4,141.4L121.8,140.8L121.1,139.8L121.8,137L122.2,129.8L123.6,128.2L125.5,124.1L124.4,121.5L125.1,118.5L127.2,118.3L129.6,121.5L131.8,121.3L136.8,127.3L138.1,132.1L141.4,129.2L144.1,128.5L144.7,125.9L146.6,125.6L148.3,123.4L147.5,120L148.4,116.7L150.9,115.3L152.8,116.4L154.8,116L157.4,114L159.4,110.6L165.6,111L169.6,108.5L170.5,107.4L174.1,105.9L177,107.6L178.1,110.2L181.3,111.1L180.5,115.4L181.9,118L183.9,120L183.9,124.6L181.6,127.4L180.7,132.1L183.4,134.2L182.3,137.5L180.8,139.5L184.2,141.3L186,140.2L186.7,141.6L187.7,140.5L188.5,143.1L187.6,144.4L187.5,149.6L187.5,149.9L188.6,151.8L187.3,153.5L184.3,155.2L181.8,155.6L180.3,154.3L177.9,153.6L174.4,155.4L174,158.7L172.1,159.4L171.8,161L169.9,160.6L170.1,162.4L169.1,163.4L168.9,166.2L167.6,167.5L166.6,170L167,175.3L165.5,176.5L164.9,180.2L163.8,181.5L161.8,179.9L160.5,175.4L157,172.7L156.3,173.7L154.6,170L152,167.6Z" },
    "P.055": { state: "PRK", shape: "M116.5,184.9L115.9,183.8L116.7,182L118.2,181.7L117,179.8L117.7,177.5L119.3,176.9L120.9,172.9L120.4,170.2L121.3,169.5L118,165.3L119.9,164.3L120.8,162.2L122.7,161.6L122.4,157.8L120.9,154.5L121.6,154L118.6,147.7L117.4,148.2L115.9,146.3L115.8,142.8L119.1,142.6L121.1,139.8L121.8,140.8L124.4,141.4L126.5,140.5L127.2,141.3L130.1,141L136.3,147.3L139.3,147.8L141.1,146.5L141.9,147.8L144.5,148.9L146.4,147.1L148.1,147.9L146.6,148.8L147.7,150.5L145.8,152.3L147.2,153L147.6,154.9L146.5,156L147.6,157.2L147,161.3L147.9,162.2L149.2,166.3L151.1,168.3L149.4,170.8L145.8,170.9L144,174.6L142.4,174.5L139.5,177L135.1,176.1L133.4,177L132.1,180.4L131.1,180.2L128.8,184.9L126.3,184L123.7,184.3L120.7,183.5Z" },
    "P.056": { state: "PRK", shape: "M95.9,169.9L98.8,167L101.9,163.2L102.9,161.3L104.7,159.8L105.8,156.1L109.8,156.4L111.4,155.8L115.2,152.6L115.9,146.6L115.9,146.3L117.4,148.2L118.6,147.7L121.6,154L120.9,154.5L122.4,157.8L122.7,161.6L120.8,162.2L119.9,164.3L118,165.3L121.3,169.5L120.4,170.2L120.9,172.9L119.3,176.9L117.7,177.5L117,179.8L118.2,181.7L116.7,182L115.9,183.8L116.5,184.9L115.2,187.6L114.9,191.7L111,193.9L108.2,190.8L106.9,188.1L103.6,188.7L103.3,187.4L104.7,185.1L105.1,182L103.9,176.6L103.9,172.9L100.8,171.3L97.1,171.4Z" },
    "P.057": { state: "PRK", shape: "M86.9,174.2L84.8,173.7L83,177.4L82.7,179.8L81.3,179.6L80.1,181L78.9,181.9L75.7,178.4L75.8,176.5L78.2,171.8L85.7,171Z" },
    "P.058": { state: "PRK", shape: "M91.8,194.1L89.9,193.5L89.6,191.9L87.3,192.1L86.5,189.3L81.7,187.9L79.7,185.9L79.5,182.3L80.1,181L81.3,179.6L82.7,179.8L83,177.4L84.8,173.7L86.9,174.2L88.1,175L89.8,173.9L90.3,175.5L92.4,174.3L93,172.1L95.9,169.9L97.1,171.4L100.8,171.3L103.9,172.9L103.9,176.6L105.1,182L104.7,185.1L103.3,187.4L96.7,191.3L95.7,195.3L92.7,194.9Z" },
    "P.059": { state: "PRK", shape: "M98.7,214.6L97.6,216.1L97.9,217.8L95.1,218.7L93.6,215.8L92,214.3L93.9,211.7L95.4,211.7ZM97.8,202.3L99,203.9L98.5,207.9L92.7,210L91.3,208.2L92,204.8L91.5,202.9L92.4,201.8L95.9,201.8ZM111,198.1L111.4,201.9L108.9,206.3L110.9,208.3L110.2,209.4L111.3,211.4L109.6,216L108.2,217L105.3,221.3L96.8,220.8L96.3,220.4L98.4,217.9L98.9,214.6L95.6,211.7L98.8,209L99.3,203.9L98.1,202.3L96.2,201.8L96.6,199.4L92.7,198.9L91.2,199.3L89.7,198.3L89.8,194.8L91.8,194.1L92.7,194.9L95.7,195.3L96.7,191.3L103.3,187.4L103.6,188.7L104.1,192.3L103,192.4L101.7,194.7L103.1,197.8L104.6,195.8L106.9,198.9Z" },
    "P.060": { state: "PRK", shape: "M103.6,188.7L106.9,188.1L108.2,190.8L111,193.9L111,198.1L106.9,198.9L104.6,195.8L103.1,197.8L101.7,194.7L103,192.4L104.1,192.3Z" },
    "P.061": { state: "PRK", shape: "M111,198.1L111,193.9L114.9,191.7L115.2,187.6L116.5,184.9L120.7,183.5L123.7,184.3L125,185L125.2,188.5L126.4,191.5L123.8,190.4L122.6,192.3L122.8,194.6L124,197L122.4,200.4L120.8,200.7L119,199.1L116.4,204.4L116.4,205.9L110.9,208.3L108.9,206.3L111.4,201.9Z" },
    "P.062": { state: "PRK", shape: "M153.8,208.3L152.3,208.8L150.4,205.9L147.6,204.4L146,202.5L144.7,202.9L142.6,200.8L137.1,200L136.3,200.7L131.6,202L130.9,200.2L128.1,198.3L122.4,200.4L124,197L122.8,194.6L122.6,192.3L123.8,190.4L126.4,191.5L125.2,188.5L125,185L123.7,184.3L126.3,184L128.8,184.9L131.1,180.2L132.1,180.4L133.4,177L135.1,176.1L139.5,177L142.4,174.5L144,174.6L145.8,170.9L149.4,170.8L151.1,168.3L152,167.6L154.6,170L156.3,173.7L157,172.7L160.5,175.4L161.8,179.9L163.8,181.5L164.3,182.2L161.9,184L163.1,186.2L163.7,189.9L163.7,194.4L160.9,194.6L160,196.3L161.1,198.2L159.7,201L159.8,202.1L157.9,202.4L158.7,206L154.8,206.5Z" },
    "P.063": { state: "PRK", shape: "M155.7,218.8L154.9,217.2L153.1,216.9L150.9,214.9L149.5,215.3L144.6,212.7L143.1,214.9L138.8,217.4L137.9,216.2L136.9,215.5L137.9,213L138.2,211.1L134.4,210.7L131.9,214.5L132.2,211.7L128.5,210.3L130.1,204.3L131.6,202L136.3,200.7L137.1,200L142.6,200.8L144.7,202.9L146,202.5L147.6,204.4L150.4,205.9L152.3,208.8L153.8,208.3L155.5,209.8L157.8,214.2L155.6,215.9Z" },
    "P.064": { state: "PRK", shape: "M137.9,216.2L134.7,217.2L133,219.4L132.1,222.2L130.4,223.2L132.2,216.9L132.9,215L133.6,216L135.2,215.5L135.4,212.9L137.9,213L136.9,215.5Z" },
    "P.065": { state: "PRK", shape: "M137.9,213L135.4,212.9L135.2,215.5L133.6,216L132.9,215L132.2,216.9L129.9,216.3L130.3,214.7L131.3,215.8L131.9,214.5L134.4,210.7L138.2,211.1Z" },
    "P.066": { state: "PRK", shape: "M126.2,218.8L126.7,216.4L128,214.7L128.5,210.3L132.2,211.7L131.9,214.5L131.3,215.8L130.3,214.7L129.9,216.3L132.2,216.9L130.4,223.2L129,224.1L130.5,226.7L128.7,226L127.6,227.3L129,234.6L126.7,235.1L124.3,233.6L124.3,232.4L122.1,232.1L122.5,227.3L124.8,222.6Z" },
    "P.067": { state: "PRK", shape: "M110.9,208.3L116.4,205.9L116.4,204.4L119,199.1L120.8,200.7L122.4,200.4L128.1,198.3L130.9,200.2L131.6,202L130.1,204.3L128.5,210.3L128,214.7L126.7,216.4L126.2,218.8L120.4,218.7L119.5,218.1L115,218.9L108.1,220.4L105.3,221.3L108.2,217L109.6,216L111.3,211.4L110.2,209.4Z" },
    "P.068": { state: "PRK", shape: "M91.2,237.2L92.6,232.4L92.9,229.3L94.7,229.7L95,221.8L96.3,220.4L96.8,220.8L105.3,221.3L108.1,220.4L115,218.9L115.3,222.3L114.6,224.3L112.8,225.1L110.8,224.7L110.9,232.9L112,235L112.4,244.7L110.1,243.1L107.7,246.4L106.3,248L106.3,250.9L103.1,250.9L101.6,249.3L99.4,249.7L100.3,246.3L104.2,245L105.3,243.1L102.3,240.2L101.8,238.2L100.2,238.4L100.2,235.9L96.7,238L95.2,238.1L95.7,239.8L93.7,240.4Z" },
    "P.069": { state: "PRK", shape: "M112.4,244.7L112,235L110.9,232.9L110.8,224.7L112.8,225.1L114.6,224.3L115.3,222.3L115,218.9L119.5,218.1L120.4,218.7L126.2,218.8L124.8,222.6L122.5,227.3L122.1,232.1L124.3,232.4L124.3,233.6L126.7,235.1L127.7,237.2L127.4,240L126.2,240.8L119.6,242.6L118.9,243.8L112.5,245.1Z" },
    "P.070": { state: "PRK", shape: "M132.4,244L130.1,242.5L126.8,242.3L126.2,240.8L127.4,240L127.7,237.2L126.7,235.1L129,234.6L127.6,227.3L128.7,226L130.5,226.7L132,227.4L132.4,225.6L135,224.5L135.8,226.3L136.8,226.2L137.7,228L142.5,227.4L143.8,230.7L152.8,230.7L152.2,234.6L150.4,236.6L146.8,235.9L142.8,237.3L142.7,241.1L139.3,241.8L139.1,242.9L136.3,244.1Z" },
    "P.071": { state: "PRK", shape: "M152.8,230.7L143.8,230.7L142.5,227.4L137.7,228L136.8,226.2L135.8,226.3L135,224.5L132.4,225.6L132,227.4L130.5,226.7L129,224.1L130.4,223.2L132.1,222.2L133,219.4L134.7,217.2L137.9,216.2L138.8,217.4L143.1,214.9L144.6,212.7L149.5,215.3L150.9,214.9L153.1,216.9L154.9,217.2L155.7,218.8L157.6,221.9L156.3,223.3L154.4,228.8Z" },
    "P.072": { state: "PRK", shape: "M152.8,230.7L154.4,228.8L155.4,231.3L158,230.9L162.5,232.7L161.4,235.9L163,237L163.1,241.1L164.5,243.5L164.1,246.1L162.8,246.2L154.1,250.3L150.7,252.2L151.5,253.9L147.1,257.5L146.4,260.1L148.8,261L145.9,262L136.5,252.9L136.8,251.2L135,249.6L132.4,244L136.3,244.1L139.1,242.9L139.3,241.8L142.7,241.1L142.8,237.3L146.8,235.9L150.4,236.6L152.2,234.6Z" },
    "P.073": { state: "PRK", shape: "M107.7,246.4L110.1,243.1L112.4,244.7L112.5,245.1L118.9,243.8L119.6,242.6L126.2,240.8L126.8,242.3L130.1,242.5L132.4,244L135,249.6L136.8,251.2L136.5,252.9L145.9,262L144,261.6L142.5,263L137.3,264.4L136.3,260.9L134.3,260.6L131.7,261.9L130.5,261L129.9,258.3L128.4,257.6L126.8,259.3L124.8,259.2L124.3,260.1L127.8,262.9L126.8,264.5L125,263.7L125.5,265.3L124.2,267.2L122.7,266.5L123.1,269L121.4,268.8L121,267.5L119.4,268.2L117.8,267.6L115.9,265.3L115.7,262.2L114.1,260.8L111.2,261.3L112.5,260.1L111.3,257.5L110.2,257.8L109.2,255.2L107.2,253.4L109,248Z" },
    "P.074": { state: "PRK", shape: "M88.3,241L89,243L91,244.1L91.7,248.1L90.2,249.3L88,245.8L87.4,241.4ZM107.7,246.4L109,248L107.2,253.4L109.2,255.2L110.2,257.8L111.3,257.5L112.5,260.1L111.2,261.3L108.3,263.9L107.2,262.8L107.5,260.4L107,257.1L104.3,255.2L101.3,251.5L99,250.7L94.7,251L93.8,249.2L94.1,246.9L92.8,245L95.7,245.7L97.6,245L98.7,243.5L98.2,241.9L97.3,244L95.4,244.7L93.2,243.5L92.6,240.5L91.2,237.2L93.7,240.4L95.7,239.8L95.2,238.1L96.7,238L100.2,235.9L100.2,238.4L101.8,238.2L102.3,240.2L105.3,243.1L104.2,245L100.3,246.3L99.4,249.7L101.6,249.3L103.1,250.9L106.3,250.9L106.3,248Z" },
    "P.075": { state: "PRK", shape: "M123.2,281.8L124.9,280.1L124.2,278.7L122.3,278.5L121.1,275.1L117.4,276.1L112.9,276.4L110.1,276.2L108.1,277.2L103.5,275.4L101.9,271.3L102,266.8L103.3,264.1L105.8,265.5L109.2,265.4L113.1,262.1L114.5,261.9L114.4,267L115.4,268.2L119.4,268.2L121,267.5L121.4,268.8L123.1,269L125.2,270.9L128.1,272.3L133.4,273.3L134.8,274L133,279.1L130.9,282.2L128.5,282.4L128.4,280.3L125.5,280.9L124.2,283.5Z" },
    "P.076": { state: "PRK", shape: "M133,286.5L132.5,284.7L134.7,284.3L133.7,282.8L131.5,284.9L130.9,282.2L133,279.1L134.8,274L133.4,273.3L128.1,272.3L125.2,270.9L123.1,269L122.7,266.5L124.2,267.2L125.5,265.3L125,263.7L126.8,264.5L127.8,262.9L124.3,260.1L124.8,259.2L126.8,259.3L128.4,257.6L129.9,258.3L130.5,261L131.7,261.9L134.3,260.6L136.3,260.9L137.3,264.4L142.5,263L144,261.6L145.9,262L147,286.7L145.8,287.3L144.6,288.1L141.1,287.8L137.9,286.2L137.1,284.5L135.2,286.3Z" },
    "P.077": { state: "PRK", shape: "M145.8,287.3L147,286.7L145.9,262L148.8,261L146.4,260.1L147.1,257.5L151.5,253.9L150.7,252.2L154.1,250.3L162.8,246.2L164.1,246.1L167.6,247.2L168.2,248.4L167.5,250L168.1,252.8L169.7,254.3L173.3,256.2L174.1,258.4L172.9,263L174.1,266.1L174,271L176.2,274.2L175.2,280.9L176.6,282.2L173.4,287.4L171,289L170.6,291.1L169.3,291.7L164.2,288L160.8,284.4L157.9,283.2L157.5,281.8L155.4,281L153.3,282.6L153.1,284.9L154.5,287.5L154.2,290L150.6,291.6L148.4,292L146.9,290.7Z" },
    "P.078": { state: "PHG", shape: "M164.1,246.1L164.5,243.5L163.1,241.1L163,237L161.4,235.9L162.5,232.7L158,230.9L155.4,231.3L154.4,228.8L156.3,223.3L157.6,221.9L155.7,218.8L155.6,215.9L157.8,214.2L160,214L164.1,217.2L166.2,217.6L166.5,215.5L170,214.5L172,217.2L173.8,217.6L175.6,219.1L178.2,220L181.2,218.2L182.2,216L189.6,213.6L190.3,210.5L190,207.6L190.3,202.6L194.2,203L193.7,205.2L195.4,206.1L195.9,208.3L199.2,209.5L199.6,213.7L201,214.7L197.8,220L198.1,223.2L196.4,224.4L195.4,227.7L196.3,228.9L195.1,230.2L196.8,232.4L197.9,238.6L202.9,239.4L204.8,240.8L202.5,246.1L203.9,245.9L203,248L203.9,248.8L202.6,254.5L201.4,256.3L199.9,258.7L196.9,260.4L196.2,262.3L193,261.9L192.7,257.6L190.3,257.7L187.9,255.1L187.2,256.4L185,257.2L182.9,259.1L178,257.2L174.1,258.4L173.3,256.2L169.7,254.3L168.1,252.8L167.5,250L168.2,248.4L167.6,247.2Z" },
    "P.079": { state: "PHG", shape: "M213.5,266.8L211,265.8L209.3,266.8L207.2,270.3L205,270.8L202.5,267.8L204.5,266.3L205.4,264.4L204,262.8L203.6,260.8L204.6,258.1L201.4,256.3L202.6,254.5L203.9,248.8L203,248L203.9,245.9L202.5,246.1L204.8,240.8L202.9,239.4L197.9,238.6L196.8,232.4L195.1,230.2L196.3,228.9L195.4,227.7L196.4,224.4L198.1,223.2L197.8,220L201,214.7L203.5,210.4L204.6,206.5L204.9,202.2L207.1,203.3L208.6,202.2L209.6,203.3L212,203.1L213.2,204.5L216.2,202.6L218,202.3L219,205.8L222.8,209.1L222.8,210.8L225.9,212.8L227.5,212.8L226.1,216.4L227.1,218.9L230,221.9L228.2,226.8L229.7,228.8L226.5,230.6L225.9,233.9L226.9,235.6L226.4,237.5L227.7,237.6L227.4,239.5L229,244.2L230.8,248L230.6,249.7L229.3,252L229.2,255L232.7,254.7L234.2,257.4L233.7,259L232,260.3L230,259.6L229.5,260.8L228,260.5L227.6,261.9L225.8,261.3L222.4,263.2L218.3,264.6L217.6,266.1Z" },
    "P.080": { state: "PHG", shape: "M209.7,300.7L205.4,299.3L204.6,297.7L203.3,292.5L199.7,292L198.1,289.4L197.2,289.7L198.6,292.9L196.1,294.3L194.8,294.1L192.9,296L189,290.2L186.4,287.9L181.9,286.5L178.4,284.4L176.6,282.2L175.2,280.9L176.2,274.2L174,271L174.1,266.1L172.9,263L174.1,258.4L178,257.2L182.9,259.1L185,257.2L187.2,256.4L187.9,255.1L190.3,257.7L192.7,257.6L193,261.9L196.2,262.3L196.9,260.4L199.9,258.7L201.4,256.3L204.6,258.1L203.6,260.8L204,262.8L205.4,264.4L204.5,266.3L202.5,267.8L205,270.8L207.2,270.3L209.3,266.8L211,265.8L213.5,266.8L213.9,269.2L216.4,271.9L215.8,274.9L214.8,276.7L217.3,278.1L216.2,279L216.4,281.8L215.3,285.3L214.4,285.6L211.4,289.4L212.7,293.8L211.5,293.9L209.9,296.2L210.8,297.6Z" },
    "P.081": { state: "PHG", shape: "M213.5,266.8L217.6,266.1L218.3,264.6L222.4,263.2L225.8,261.3L227.6,261.9L228,260.5L229.5,260.8L230,259.6L232,260.3L233.7,259L234.2,257.4L232.7,254.7L229.2,255L229.3,252L230.6,249.7L230.8,248L229,244.2L227.4,239.5L227.7,237.6L226.4,237.5L226.9,235.6L225.9,233.9L226.5,230.6L229.7,228.8L228.2,226.8L230,221.9L227.1,218.9L226.1,216.4L227.5,212.8L227.3,211.9L230.5,210.4L234.3,212.5L236.3,212L238.2,209.7L238.4,206.6L244.8,206.1L245.8,207.3L249.2,209.9L251.5,209.1L253.1,206.5L254.8,208L256.9,208.4L257.7,207.6L257.3,201.6L258.5,200.7L262.1,202.1L264.5,206.5L266,206.5L268.1,208.7L270.6,208.8L271.7,209.8L277.9,209.2L280.2,212.3L279.9,213.8L281.3,215.4L279.4,215.8L280.5,217.6L279.9,219.2L278.5,218L277.3,220.3L278.3,221.3L278.3,223.9L282,226.8L287,227.1L288.6,225.8L290,228.3L291.8,229.6L291.5,231L293,232.8L291.4,234.4L291.5,238.4L289.2,237.9L287.5,239.3L286.7,242.3L285.1,242.9L285.6,245.4L284,247.5L284.5,252.8L282.1,254.2L283.1,256.2L285.2,257.7L283.9,259L284,261.9L283.4,263.7L279.7,265.1L279.4,268.2L278,270L276.8,270.1L274.5,267.5L273.7,269.3L271.9,269.6L269.5,272.2L269.8,274.6L267.1,277L267,278.3L261.2,276.9L258.9,279L256.4,277.4L254.8,278.2L255,280L253.3,280.8L250.1,279.8L248.9,280.7L248.6,282.9L246.3,285.2L245.7,287.4L244.1,285.7L240.7,285.1L238.1,279.2L239.4,278.1L238,276.7L234.9,276.7L233.9,277.6L231.7,277.4L228,278.7L228.1,275.4L226.3,275.7L224.9,278.1L223.5,275.9L217.3,278.1L214.8,276.7L215.8,274.9L216.4,271.9L213.9,269.2Z" },
    "P.082": { state: "PHG", shape: "M325.3,250.2L324.7,254.1L322.7,254.2L323.2,255.5L323.6,260.8L325.7,264.9L327.4,267L324.4,267L321.6,269.4L321.5,276.1L322.2,279.2L321.3,279.7L318.9,278.7L315.8,281.7L313.2,280.8L311,276.5L309.8,275.5L315,272.7L316.8,275.8L317.4,274.7L316.3,272.3L318.7,270.4L318.1,266.4L318.2,263.3L317.4,260.7L316.1,259.4L316.4,256.2L318.2,254.7L317.4,249.9L319.1,250.3Z" },
    "P.083": { state: "PHG", shape: "M322.2,279.2L321.9,280.4L319.2,280L317.8,283.5L318,285.7L319.2,289.4L324,296.8L317.3,296.9L313.4,289L312,283.4L313.5,282.8L313.2,280.8L315.8,281.7L318.9,278.7L321.3,279.7Z" },
    "P.084": { state: "PHG", shape: "M267,278.3L267.1,277L269.8,274.6L269.5,272.2L271.9,269.6L273.7,269.3L274.5,267.5L276.8,270.1L278,270L279.4,268.2L279.7,265.1L283.4,263.7L284,261.9L283.9,259L285.2,257.7L291.4,255L292.4,256L296.7,256.4L297.1,258L300.6,258.8L304.4,263.2L307.9,262.8L308.3,264.9L309.7,264.2L311.1,264.9L312.4,268.9L315,272.7L309.8,275.5L311,276.5L313.2,280.8L313.5,282.8L312,283.4L308.7,283.9L306.9,281.9L304.6,283L307.1,285.5L305,286.2L304.2,290L302.9,290.5L300.5,289.8L298.9,292.4L300.2,295.7L284.2,292.7L279.8,289.4L280.3,288.4L278,287.6L276.5,289.4L276.5,287.8L275.1,287.2L273.7,284.2L270.9,285.1L269.2,282.1L267,280Z" },
    "P.085": { state: "PHG", shape: "M276.6,315.7L274.8,313.1L272.4,311.2L272.5,309.2L274.2,308.5L276.7,308.9L277,307.3L278.5,307.5L280.1,304.6L282.7,302.4L282.5,299.7L284.4,297.8L284.2,292.7L300.2,295.7L298.9,292.4L300.5,289.8L302.9,290.5L304.2,290L305,286.2L307.1,285.5L304.6,283L306.9,281.9L308.7,283.9L312,283.4L313.4,289L317.3,296.9L324,296.8L329.5,302.6L326.7,304.3L324.5,304.8L322.3,302.4L319.9,301.6L319.8,299.7L318.6,299.7L316.8,302.2L313,300.7L315.4,302.7L318,302.5L319.1,300.3L320,302.7L322.4,303.8L323.5,305.7L329.7,304.3L328.2,309.9L326.4,312.7L325.3,317L326.1,318.4L327.5,326.3L327.4,332.1L328,333.5L328,337.8L326.6,341.9L325.9,350.2L320.5,349.1L315.7,348.8L309.2,349.2L308.6,348.4L308.4,345.1L309.8,344.6L308.9,343.3L305.4,342.2L304.7,341L301.9,340.6L299.4,336.6L298.9,334.4L300.5,333.2L300.3,330.9L301.8,328.9L299.8,327.7L298.8,325.6L296.8,323.6L297.1,322.2L296.2,319.5L292.3,323L288.6,323.7L286.4,320.9L285.5,321.4L284.5,324.4L281.9,324L279.5,321L278,320L276,316.9Z" },
    "P.086": { state: "PHG", shape: "M250,308.6L248.3,303.8L248.8,300.8L250.1,300.2L252.7,300.6L254.5,298.2L255.8,298.4L257.4,296.9L257.1,290.3L255.7,288.7L254.3,283L253.3,280.8L255,280L254.8,278.2L256.4,277.4L258.9,279L261.2,276.9L267,278.3L267,280L269.2,282.1L270.9,285.1L273.7,284.2L275.1,287.2L276.5,287.8L276.5,289.4L278,287.6L280.3,288.4L279.8,289.4L284.2,292.7L284.4,297.8L282.5,299.7L282.7,302.4L280.1,304.6L278.5,307.5L277,307.3L276.7,308.9L274.2,308.5L272.5,309.2L272.4,311.2L274.8,313.1L276.6,315.7L271.8,316.4L270,315.2L268.5,316.3L268.4,319L266.2,320.6L265,319.2L265.3,317.4L262.2,315.8L261.2,314.3L257.4,314L256.5,313.1L257.3,311.5L255.6,309.3Z" },
    "P.087": { state: "PHG", shape: "M215.3,285.3L216.4,281.8L216.2,279L217.3,278.1L223.5,275.9L224.9,278.1L226.3,275.7L228.1,275.4L228,278.7L231.7,277.4L233.9,277.6L234.9,276.7L238,276.7L239.4,278.1L238.1,279.2L240.7,285.1L244.1,285.7L245.7,287.4L246.3,285.2L248.6,282.9L248.9,280.7L250.1,279.8L253.3,280.8L254.3,283L255.7,288.7L257.1,290.3L257.4,296.9L255.8,298.4L254.5,298.2L252.7,300.6L250.1,300.2L248.8,300.8L248.3,303.8L247.3,304.5L244.1,303L244.1,301.4L241.8,301.9L240.8,303L237.7,302L235.9,302.1L235.3,304L231.5,302.5L230.8,299.7L228.5,297.5L229.7,295.5L229.2,294.1L223.9,294.1L223.3,294.7L219.3,290.7L217.5,290.7L217.1,287.2L216.3,285.3Z" },
    "P.088": { state: "PHG", shape: "M209.7,300.7L210.8,297.6L209.9,296.2L211.5,293.9L212.7,293.8L211.4,289.4L214.4,285.6L215.3,285.3L216.3,285.3L217.1,287.2L217.5,290.7L219.3,290.7L223.3,294.7L223.9,294.1L229.2,294.1L229.7,295.5L228.5,297.5L230.8,299.7L231.5,302.5L235.3,304L235.9,302.1L237.7,302L240.8,303L241.8,301.9L244.1,301.4L244.1,303L247.3,304.5L248.3,303.8L250,308.6L249.9,312.7L248.1,312.6L247.4,316.8L239.2,316.4L238.1,315.2L234.7,315.9L234.4,317.6L232.7,318.2L231.7,316.5L230.1,316.5L227.2,314.4L222.8,316.6L220.3,316.8L219.4,318.2L218.2,318L216.3,314.1L216.8,311.3L216.9,307L218.6,307.2L221.3,305.4L221.2,304.2L218.7,303.4L216.3,303.5L215,304.9L213.3,304.9L210.7,300.5Z" },
    "P.089": { state: "PHG", shape: "M200.5,324.6L196.9,323.8L194.2,322.2L190.9,318.3L190.5,315.8L190,313.6L191.3,311.7L191.3,310.1L189.2,305.9L189.5,304.6L192.9,300.4L192.9,296L194.8,294.1L196.1,294.3L198.6,292.9L197.2,289.7L198.1,289.4L199.7,292L203.3,292.5L204.6,297.7L205.4,299.3L209.7,300.7L210.7,300.5L213.3,304.9L215,304.9L216.3,303.5L218.7,303.4L221.2,304.2L221.3,305.4L218.6,307.2L216.9,307L216.8,311.3L216.3,314.1L218.2,318L219.4,318.2L220.3,316.8L222.8,316.6L227.2,314.4L230.1,316.5L231.7,316.5L232.7,318.2L234.4,317.6L236.5,319.9L233.3,322.5L233.4,324.4L232.2,325.1L232.4,328.9L230.4,330.9L231.6,332.3L233.7,333L232.4,334.6L223,332.1L220.9,329.9L215.4,331.4L214.6,332.7L213.1,332.2L212.6,328.5L211.4,327.4L209.2,327.7L206.6,326.2L205.9,323.2L203.1,322L202.2,324Z" },
    "P.090": { state: "PHG", shape: "M247.1,345L241,336.9L232.4,334.6L233.7,333L231.6,332.3L230.4,330.9L232.4,328.9L232.2,325.1L233.4,324.4L233.3,322.5L236.5,319.9L234.4,317.6L234.7,315.9L238.1,315.2L239.2,316.4L247.4,316.8L248.1,312.6L249.9,312.7L250,308.6L255.6,309.3L257.3,311.5L256.5,313.1L257.4,314L261.2,314.3L262.2,315.8L265.3,317.4L265,319.2L266.2,320.6L265.8,323.4L267.9,325L269.4,328.4L271.6,329.4L274.9,332.4L270.9,334.4L268.7,334.4L268.1,336.4L270,336L269.8,339.5L271.2,340.3L271.3,341.8L273.3,342.6L270.8,347.6L270.7,353.4L269.6,354.3L269.4,357.9L272.5,360.9L272.8,362.1L266.4,360.2L265.5,356.3L264.5,354.7L263.1,355.2Z" },
    "P.091": { state: "PHG", shape: "M266.2,320.6L268.4,319L268.5,316.3L270,315.2L271.8,316.4L276.6,315.7L276,316.9L278,320L279.5,321L281.9,324L284.5,324.4L285.5,321.4L286.4,320.9L288.6,323.7L292.3,323L296.2,319.5L297.1,322.2L296.8,323.6L298.8,325.6L299.8,327.7L301.8,328.9L300.3,330.9L300.5,333.2L298.9,334.4L299.4,336.6L301.9,340.6L304.7,341L305.4,342.2L308.9,343.3L309.8,344.6L308.4,345.1L308.6,348.4L309.2,349.2L315.7,348.8L320.5,349.1L325.9,350.2L326.2,352.8L330.5,359.9L330.4,362.4L332.3,362.1L334.6,365.4L338.1,368.7L343.5,373L343,373.9L340.5,373.7L340,374.7L340.7,375.2L341.8,378.1L339.1,382.7L339.1,384.7L341.6,384.4L341.2,385.6L342.8,388L341.4,390.4L330.4,385L328,382.6L325.4,382.3L320.8,379.8L318.4,380L315,381.1L303.4,385.8L295.4,382.2L288.3,379.1L281.9,371.8L273.6,362.3L272.8,362.1L272.5,360.9L269.4,357.9L269.6,354.3L270.7,353.4L270.8,347.6L273.3,342.6L271.3,341.8L271.2,340.3L269.8,339.5L270,336L268.1,336.4L268.7,334.4L270.9,334.4L274.9,332.4L271.6,329.4L269.4,328.4L267.9,325L265.8,323.4ZM390.6,359.1L391.5,360.2L391.3,362.9L392.8,364L392.3,368.5L387.3,369L384.8,366.4L384,363.6L384.8,361.8L387.7,359.9L387.8,358L386.8,357.5L387.3,354.3L389.1,353.9Z" },
    "P.092": { state: "SGR", shape: "M123,292L118.5,287.3L113.2,282.9L110.6,282L110.3,281.1L111.5,278L112.6,277.3L117.4,276.7L120.6,275.7L121.5,278.7L124.3,280L123.2,281.8L124.2,283.5L125.5,280.9L128.4,280.3L128.5,282.4L130.9,282.2L131.5,284.9L133.7,282.8L134.7,284.3L132.5,284.7L133,286.5L131.3,287L127.6,292.4L125.1,290.5Z" },
    "P.093": { state: "SGR", shape: "M123,292L125.1,290.5L127.6,292.4L131.3,287L133,286.5L135.2,286.3L137.1,284.5L137.9,286.2L141.1,287.8L144.6,288.1L145.8,287.3L146.9,290.7L148.4,292L150.6,291.6L154.2,290L155.5,290.5L154.9,292.9L155.5,297.7L141.2,302.8L134.7,307.1L132.9,304.8L130.7,299.5L128.7,296Z" },
    "P.094": { state: "SGR", shape: "M165.2,314.3L167.9,310.6L169.1,306.6L164.4,306.2L160.3,302L155.5,297.7L154.9,292.9L155.5,290.5L154.2,290L154.5,287.5L153.1,284.9L153.3,282.6L155.4,281L157.5,281.8L157.9,283.2L160.8,284.4L164.2,288L169.3,291.7L170.6,291.1L171,289L173.4,287.4L176.6,282.2L178.4,284.4L181.9,286.5L186.4,287.9L189,290.2L192.9,296L192.9,300.4L189.5,304.6L189.2,305.9L191.3,310.1L191.3,311.7L190,313.6L190.5,315.8L188.6,316.4L185.6,315L184.2,318L181.7,319.9L180,319.3L179.1,320.4L175.2,319.9L174.1,319L168.1,318L166.2,316.5Z" },
    "P.095": { state: "SGR", shape: "M147,318.6L146.3,317.2L144.8,317.1L141,315.3L138.5,312.8L134.7,307.1L141.2,302.8L155.5,297.7L160.3,302L164.4,306.2L169.1,306.6L167.9,310.6L165.2,314.3L163.6,314L161.4,313.6L159.6,314.9L154.4,317.2L152.5,316L151.5,317L149.5,315.5L147.9,316.8L148.1,319Z" },
    "P.096": { state: "SGR", shape: "M152.5,333.2L151.6,332L151,326.5L151.4,325.1L148.7,320.9L146.7,319.6L147,318.6L148.1,319L147.9,316.8L149.5,315.5L151.5,317L152.5,316L154.4,317.2L159.6,314.9L161.4,313.6L163.6,314L163.2,314.2L163.3,319.4L162,321.7L164.7,322.2L164.7,324.1L167.1,324.2L167.1,327.9L165.2,326.5L162.8,329.1L162.1,330.9L157,331.4L157,332.3L154.8,332.3L154.8,333.3Z" },
    "P.097": { state: "SGR", shape: "M163.6,314L165.2,314.3L166.2,316.5L168.1,318L174.1,319L175.2,319.9L179.1,320.4L180,319.3L181.7,319.9L181.5,324.4L182.4,324.5L181.3,326.8L180.6,327.3L178.5,326.3L174.2,327.5L172.6,326.8L171.6,328.8L167.1,327.9L167.1,324.2L164.7,324.1L164.7,322.2L162,321.7L163.3,319.4L163.2,314.2Z" },
    "P.098": { state: "SGR", shape: "M183.9,328.2L181.9,328.1L181.3,326.8L182.4,324.5L181.5,324.4L181.7,319.9L184.2,318L185.6,315L188.6,316.4L190.5,315.8L190.9,318.3L194.2,322.2L196.9,323.8L194.9,325.6L193.7,328L190.1,329.8L188.3,333.7L186.9,332.6L188.8,332L188.2,330.1L188,330.1L187.7,328.1L186.6,327.6L185.3,329.3Z" },
    "P.099": { state: "SGR", shape: "M188.3,333.9L188.3,333.7L190.1,329.8L193.7,328L192.6,332.1L193.3,333.9L191.6,336.2L188.9,335.8L188.6,334Z" },
    "P.100": { state: "SGR", shape: "M187.9,340L188.5,338.2L187.2,336.1L188.3,333.9L188.6,334L188.9,335.8L191.6,336.2Z" },
    "P.101": { state: "SGR", shape: "M191.3,357.2L189.5,354.9L192.4,355.1L192,352.4L193.2,352.4L194.8,350.7L196.2,347.1L195.4,345.9L193.5,346.9L192,345.7L195.1,343.7L195.8,339.9L195.4,337.7L193.5,337.8L191,340.5L190.4,342.6L188.2,341L187.9,340L191.6,336.2L193.3,333.9L192.6,332.1L193.7,328L194.9,325.6L196.9,323.8L200.5,324.6L202.3,325.5L203.9,327.9L204.1,331.2L205.3,335.5L204.6,338L206.1,344.2L203.5,345.5L202.5,349.2L199.2,357.6Z" },
    "P.102": { state: "SGR", shape: "M189.5,354.9L187.1,347.2L185.8,345.7L187.3,344.5L186.6,343.6L186.6,342.2L188.2,341L190.4,342.6L191,340.5L193.5,337.8L195.4,337.7L195.8,339.9L195.1,343.7L192,345.7L193.5,346.9L195.4,345.9L196.2,347.1L194.8,350.7L193.2,352.4L192,352.4L192.4,355.1Z" },
    "P.103": { state: "SGR", shape: "M174.7,344.9L175.9,343.5L175.9,346.3L178.5,346.7L178.4,344.1L182.5,345.8L183,343L184.6,342.7L186.6,343.6L187.3,344.5L185.8,345.7L185.2,348L174.6,348.3L174,348.6L173.8,348.3Z" },
    "P.104": { state: "SGR", shape: "M173.6,343.5L173,342.5L173.7,340L176.3,339.9L175.8,340.7L179.7,340.9L180.1,341L181.5,343.4L183,343L182.5,345.8L178.4,344.1L178.5,346.7L175.9,346.3L175.9,343.5L174.7,344.9Z" },
    "P.105": { state: "SGR", shape: "M179.7,340.9L175.8,340.7L176.3,339.9L173.7,340L172.4,340.5L169.8,336.2L171.4,336.3L172.5,338.2L173.3,336.3L175.5,336.3L175.2,337.7L176.7,338L177.5,339.8L178.3,336L179.7,336.2L180.8,337.4L181.2,339.6Z" },
    "P.106": { state: "SGR", shape: "M178.3,336L177.5,339.8L176.7,338L175.2,337.7L175.5,336.3L176,332.3L173.7,329.4L176.3,327.9L174.2,327.5L178.5,326.3L180.6,327.3L179.7,327.7L178.4,329.6L177.6,330.6L177.2,334.3Z" },
    "P.107": { state: "SGR", shape: "M162.1,330.9L162.8,329.1L165.2,326.5L167.1,327.9L171.6,328.8L172.6,326.8L174.2,327.5L176.3,327.9L173.7,329.4L176,332.3L175.5,336.3L173.3,336.3L172.5,338.2L171.4,336.3L169.8,336.2L170,331.6L167.6,332.2L166.7,331Z" },
    "P.108": { state: "SGR", shape: "M163.8,343.3L165.4,342.2L163.5,340.6L162.9,337.6L163.8,337.3L164.5,334.2L165.7,332.7L167.6,332.2L170,331.6L169.8,336.2L172.4,340.5L173.7,340L173,342.5L173.6,343.5L171.3,342.9L169.1,344.2L168.4,343.1Z" },
    "P.109": { state: "SGR", shape: "M147.3,349.9L147.5,353.1L146.3,354.7L145.4,353.8L146.1,350ZM150.3,351.2L148.2,353.8L148.2,350.6L151.2,348.8ZM155.6,345.2L155,340.1L152.4,336.3L152.5,333.2L154.8,333.3L154.8,332.3L157,332.3L157,331.4L162.1,330.9L166.7,331L167.6,332.2L165.7,332.7L164.5,334.2L163.8,337.3L162.9,337.6L161.2,337.6L161.2,339L158.9,339L162.3,340.3L161.3,343.8L158.3,346.7L158.9,347.4L158,347.4L156.4,347ZM151.2,342.1L153.4,341.8L154.2,343.3L153.9,345.6L152,347.4L148.5,349.8L147.8,348.7ZM147.6,341.7L149,342.3L147.2,347.1L146.3,347.1L145.2,344.3Z" },
    "P.110": { state: "SGR", shape: "M154.3,347.4L155.1,346L155.6,345.2L156.4,347L158,347.4L157.6,347.7L157.1,348.2L156.5,349L156,350.2L155,352L154.2,353.3L154.2,354.6L152.4,353.5L152.3,353.5L152.1,353.7L151.7,354.1L150.9,354.9L148.9,356.2L148.5,355.4L151,351ZM162.9,337.6L163.5,340.6L165.4,342.2L163.8,343.3L162.4,345.7L161.4,345.7L161.3,347.9L163.6,347.9L165.2,350.6L161.1,350.6L162.4,349.2L161.2,348.3L159.6,348.9L157.5,353.8L156.3,353.8L156,351.8L157.5,348.7L158.9,347.4L158.3,346.7L161.3,343.8L162.3,340.3L158.9,339L161.2,339L161.2,337.6Z" },
    "P.111": { state: "SGR", shape: "M163.8,343.3L168.4,343.1L169.1,344.2L171.3,342.9L173.6,343.5L174.7,344.9L173.8,348.3L169.6,350.7L165.2,350.6L163.6,347.9L161.3,347.9L161.4,345.7L162.4,345.7Z" },
    "P.112": { state: "SGR", shape: "M163.3,368.3L162.3,366.2L159.7,362.9L160.6,359.2L163.1,357.5L163.2,354.6L161.5,354.3L161.7,352.9L160.1,351.4L161.1,350.6L165.2,350.6L169.6,350.7L173.8,348.3L174,348.6L179.4,358.9L174,358.6L172.4,359.9L174.5,361.5L174.4,363L171,362.7L167.7,363.4L170.4,364.7L168.3,368.4L167,368.4L164.3,366.1ZM161.9,349.4L160,351L159.8,351.9L161.1,352.7L159.9,354.9L161.3,356.5L161.6,355L162.9,355.2L162.8,357.1L161.3,357.6L160.1,359.4L160,361.4L158.7,362.3L154.7,361.4L150.3,359.6L149.9,356.4L152.7,354L155,355.1L155.1,352.8L156,354.3L158,354.1L160.1,349Z" },
    "P.113": { state: "SGR", shape: "M174,348.6L174.6,348.3L185.2,348L185.8,345.7L187.1,347.2L189.5,354.9L191.3,357.2L188.1,357.1L189.2,369.7L188.8,372.6L186.4,375.5L186.3,377.7L184.7,378.4L184.9,379.6L182.8,378.4L177.2,376.8L172.4,374.9L165.3,371.4L163.3,368.3L164.3,366.1L167,368.4L168.3,368.4L170.4,364.7L167.7,363.4L171,362.7L174.4,363L174.5,361.5L172.4,359.9L174,358.6L179.4,358.9ZM181.8,353L180.8,354.9L181.3,356.5L182.8,356.3L184.1,354.9L184.7,352.5L186.7,352.5L186.7,350.5L184.3,349.7L184.7,348.4L181.5,349.2Z" },
    "P.114": { state: "KUL", shape: "M178.4,329.6L179.7,327.7L181.1,328.4L181.4,330.4L179.9,331.3Z" },
    "P.115": { state: "KUL", shape: "M181.4,330.4L181.1,328.4L179.7,327.7L180.6,327.3L181.3,326.8L181.9,328.1L183.9,328.2L184.2,331L184.1,332.1L183.7,332.8Z" },
    "P.116": { state: "KUL", shape: "M183.9,328.2L185.3,329.3L186.6,327.6L187.7,328.1L188,330.1L185.9,330.1L184.2,331Z" },
    "P.117": { state: "KUL", shape: "M179.7,336.2L178.3,336L177.2,334.3L177.6,330.6L178.4,329.6L179.9,331.3L181.4,330.4L183.7,332.8L183.6,332.9L183.6,334.4L181.4,334.7Z" },
    "P.118": { state: "KUL", shape: "M188,330.1L188.2,330.1L188.8,332L186.9,332.6L184.1,332.1L184.2,331L185.9,330.1Z" },
    "P.119": { state: "KUL", shape: "M183.7,332.8L184.1,332.1L186.9,332.6L188.3,333.7L188.3,333.9L187.2,336.1L185.8,335.1L185.8,333.6L184.2,334Z" },
    "P.120": { state: "KUL", shape: "M182.4,337.3L183.6,334.4L183.6,332.9L183.7,332.8L184.2,334L185.8,333.6L185.8,335.1L184,336.4L185.5,336.7L184.1,340L184,338.2Z" },
    "P.121": { state: "KUL", shape: "M180.1,341L179.7,340.9L181.2,339.6L180.8,337.4L179.7,336.2L181.4,334.7L183.6,334.4L182.4,337.3L181.9,339.8Z" },
    "P.122": { state: "KUL", shape: "M180.1,341L181.9,339.8L182.4,337.3L184,338.2L184.1,340L184.6,342.7L183,343L181.5,343.4Z" },
    "P.123": { state: "KUL", shape: "M185.5,336.7L184,336.4L185.8,335.1L187.2,336.1L188.5,338.2L187.9,340L185.9,339.5L186.7,338.1Z" },
    "P.124": { state: "KUL", shape: "M184.6,342.7L184.1,340L185.5,336.7L186.7,338.1L185.9,339.5L187.9,340L188.2,341L186.6,342.2L186.6,343.6Z" },
    "P.125": { state: "PJY", shape: "M181.8,353L180.8,354.9L181.3,356.5L182.8,356.3L184.1,354.9L184.7,352.5L186.7,352.5L186.7,350.5L184.3,349.7L184.7,348.4L181.5,349.2Z" },
    "P.126": { state: "NSN", shape: "M202.5,349.2L203.5,345.5L206.1,344.2L204.6,338L205.3,335.5L204.1,331.2L203.9,327.9L202.3,325.5L200.5,324.6L202.2,324L203.1,322L205.9,323.2L206.6,326.2L209.2,327.7L211.4,327.4L212.6,328.5L213.1,332.2L214.6,332.7L215.4,331.4L220.9,329.9L223,332.1L232.4,334.6L241,336.9L247.1,345L248.5,350.8L245.9,352.5L246.7,353.9L246.4,356.4L243.6,359L242.4,359L242.3,352.9L240.4,354.1L238.2,353.1L234.6,353.9L234.9,352.6L233.1,352.7L230.3,351.1L228.5,352.6L228.4,354.4L225.9,353.8L224.3,355.2L222.6,354.4L219.3,355L216.9,357.5L216.5,359L214.3,360.1L211.7,360.4L208.4,358.3L207.3,354.1L208,353.3L206.2,350.9Z" },
    "P.127": { state: "NSN", shape: "M228.4,354.4L228.5,352.6L230.3,351.1L233.1,352.7L234.9,352.6L234.6,353.9L238.2,353.1L240.4,354.1L242.3,352.9L242.4,359L243.6,359L246.4,356.4L246.7,353.9L245.9,352.5L248.5,350.8L247.1,345L263.1,355.2L264.5,354.7L265.5,356.3L266.4,360.2L260.7,375.3L255.4,374.6L254,372.4L244,371.9L237.3,379.3L237.2,373.9L237.8,371.3L241.3,368.1L241.6,365.8L240.8,364.3L239,364.3L237.4,365.5L234.1,360.4L232.8,360.4L233.5,357.7L231.6,357.1Z" },
    "P.128": { state: "NSN", shape: "M188.1,357.1L191.3,357.2L199.2,357.6L202.5,349.2L206.2,350.9L208,353.3L207.3,354.1L208.4,358.3L211.7,360.4L214.3,360.1L212.9,362.9L213.3,368.9L209.9,369.7L207.1,369L206.6,369.8L205.7,370.1L201.6,368.4L199.8,367L200.3,365.3L196.4,364L194.6,364.9L193.9,362.7L193.2,363.2L190.6,362.3L188.6,362.9Z" },
    "P.129": { state: "NSN", shape: "M213.3,368.9L212.9,362.9L214.3,360.1L216.5,359L216.9,357.5L219.3,355L222.6,354.4L224.3,355.2L225.9,353.8L228.4,354.4L231.6,357.1L233.5,357.7L232.8,360.4L234.1,360.4L237.4,365.5L239,364.3L240.8,364.3L241.6,365.8L241.3,368.1L237.8,371.3L237.2,373.9L237.3,379.3L235.8,381.5L235.5,384.2L233.6,384.3L225.5,383.8L223.7,381.5L222.2,377.9L221,378.3L218.3,375.7L219.1,370.9L216.2,370.3L213.9,372.6L212.6,371.3Z" },
    "P.130": { state: "NSN", shape: "M206.6,369.8L206.3,371L208.2,373.6L203.3,373.6L202.2,374.7L198.6,373.7L197.8,371.5L194.9,371.7L194.6,373.5L191.7,373.5L190.6,369.1L189.2,369.7L188.1,357.1L188.6,362.9L190.6,362.3L193.2,363.2L193.9,362.7L194.6,364.9L196.4,364L200.3,365.3L199.8,367L201.6,368.4L205.7,370.1Z" },
    "P.131": { state: "NSN", shape: "M211,392.6L211.2,383.9L209.6,383.9L209.6,381.6L205.8,381.5L207.1,383.2L206.3,383.8L203.1,383.8L202.7,379.4L201.3,378.7L201.3,377.1L197.9,376.9L198.4,375.1L196.7,373.3L196.1,375.4L194.6,373.5L194.9,371.7L197.8,371.5L198.6,373.7L202.2,374.7L203.3,373.6L208.2,373.6L206.3,371L206.6,369.8L207.1,369L209.9,369.7L213.3,368.9L212.6,371.3L213.9,372.6L216.2,370.3L219.1,370.9L218.3,375.7L221,378.3L222.2,377.9L223.7,381.5L225.5,383.8L224.9,385.8L226.2,386.7L225.6,389L223.2,387.4L220.3,390.9L218.7,390.5L216.1,391.7L214,390.9L212.7,393.8Z" },
    "P.132": { state: "NSN", shape: "M194.6,373.5L196.1,375.4L196.7,373.3L198.4,375.1L197.9,376.9L201.3,377.1L201.3,378.7L202.7,379.4L203.1,383.8L206.3,383.8L207.1,383.2L205.8,381.5L209.6,381.6L209.6,383.9L211.2,383.9L211,392.6L209.4,394.7L206.5,396.3L202.2,393.7L196.8,394.3L196.2,389.6L194.5,386.5L191.7,385L191.5,381L188.2,378.8L184.9,379.6L184.7,378.4L186.3,377.7L186.4,375.5L188.8,372.6L189.2,369.7L190.6,369.1L191.7,373.5Z" },
    "P.133": { state: "NSN", shape: "M225.8,389.1L225.6,389L226.2,386.7L224.9,385.8L225.5,383.8L233.6,384.3L235.5,384.2L235.8,381.5L237.3,379.3L244,371.9L254,372.4L255.4,374.6L260.7,375.3L260.1,377L261.1,378.4L260.5,380.1L258.4,382L259.6,385.9L258.5,386.9L258.9,388.7L257.5,391.5L257.5,394.2L253.9,393.5L244,390.5L244.1,389.8L238.6,387.9L231.4,390.8L227.7,390.1Z" },
    "P.134": { state: "MLK", shape: "M216.4,404.8L213.9,400.9L209.5,398.5L206.2,397.9L206.5,396.3L209.4,394.7L211,392.6L212.7,393.8L214,390.9L216.1,391.7L218.7,390.5L220.3,390.9L223.2,387.4L225.6,389L225.8,389.1L226.1,391.6L224.5,392.2L224.8,394.6L224.3,397.1L223.2,397L223,399L224.3,402.7L220.5,403.7L218.5,405Z" },
    "P.135": { state: "MLK", shape: "M224.3,402.7L223,399L223.2,397L224.3,397.1L224.8,394.6L224.5,392.2L226.1,391.6L225.8,389.1L227.7,390.1L231.4,390.8L238.6,387.9L244.1,389.8L244,390.5L253.9,393.5L257.5,394.2L253.9,394.8L253.1,397.8L250.8,397.3L249.1,398.8L243.9,398.4L240.8,397.2L238.3,397.1L238.5,398.3L237.2,401.1L236.1,405.3L233.2,404.8L229.9,406.3L228.7,405.6L230.4,403.7L230,401.4L228.4,400.7L228.1,404.1L225.8,402.4Z" },
    "P.136": { state: "MLK", shape: "M228.7,405.6L228.1,407.5L225.7,410L226.5,411.5L223.5,410.4L221.8,410.4L218.5,406.3L216.4,404.8L218.5,405L220.5,403.7L224.3,402.7L225.8,402.4L228.1,404.1L228.4,400.7L230,401.4L230.4,403.7Z" },
    "P.137": { state: "MLK", shape: "M237.2,413.6L234.4,412.7L234.7,411L232,410.8L231.5,411.6L227.5,409.5L230.2,409.1L229.9,406.3L233.2,404.8L236.1,405.3L234.6,409.7L237,409.8L241.4,408.7L241.8,411.1L239.4,414.1Z" },
    "P.138": { state: "MLK", shape: "M236.6,415.6L231.6,414L226.5,411.5L225.7,410L228.1,407.5L228.7,405.6L229.9,406.3L230.2,409.1L227.5,409.5L231.5,411.6L232,410.8L234.7,411L234.4,412.7L237.2,413.6Z" },
    "P.139": { state: "MLK", shape: "M236.1,405.3L237.2,401.1L238.5,398.3L238.3,397.1L240.8,397.2L243.9,398.4L249.1,398.8L250.8,397.3L253.1,397.8L251.8,399.3L249.4,408.3L249.6,410.2L248.1,411.8L248.5,413.9L252.5,415.2L253.1,417.1L251.5,419L250.1,418.3L249.3,419.8L245.2,419.2L242.6,418.1L239.3,417.7L236.6,415.6L237.2,413.6L239.4,414.1L241.8,411.1L241.4,408.7L237,409.8L234.6,409.7Z" },
    "P.140": { state: "JHR", shape: "M262.1,394.6L259.5,391.5L260.3,388.7L258.9,388.7L258.5,386.9L259.6,385.9L258.4,382L260.5,380.1L261.1,378.4L260.1,377L260.7,375.3L266.4,360.2L272.8,362.1L273.6,362.3L281.9,371.8L276.9,378.4L276,383.1L274.6,382.6L272.9,384.5L274.2,385.6L276.8,386.1L274.1,388.4L272.4,388.5L274.4,391.9L274.9,395.9L272.5,395.4L271.1,394.1L268,394.3L267.3,392.9L265,394.9Z" },
    "P.141": { state: "JHR", shape: "M274.9,395.9L274.4,391.9L272.4,388.5L274.1,388.4L276.8,386.1L274.2,385.6L272.9,384.5L274.6,382.6L276,383.1L276.9,378.4L281.9,371.8L288.3,379.1L295.4,382.2L295.4,388.6L291.8,389.2L291.4,388.5L287,387.9L284.6,392.4L284.2,396.6L281.8,395.7L281.1,394.6L279.1,394.1L277.6,397.3L274.6,397.4Z" },
    "P.142": { state: "JHR", shape: "M322.1,397.1L315.7,403.4L306.3,406.9L299.5,410.6L299.4,414.5L294.1,414.3L290.5,413.5L287.7,411.6L292.8,403.4L289.8,400.9L287.3,400.7L284.2,396.6L284.6,392.4L287,387.9L291.4,388.5L291.8,389.2L295.4,388.6L295.4,382.2L303.4,385.8L315,381.1Z" },
    "P.143": { state: "JHR", shape: "M262.1,394.6L265,394.9L267.3,392.9L268,394.3L271.1,394.1L272.5,395.4L274.9,395.9L274.6,397.4L277.6,397.3L279.1,394.1L281.1,394.6L281.8,395.7L284.2,396.6L287.3,400.7L289.8,400.9L292.8,403.4L287.7,411.6L284.2,417.1L281.4,421.5L279.8,421.9L280.3,423.2L277.3,426.9L270.7,423.7L266.6,425.1L265,425L266,423L262.3,422.1L262,421.2L259.2,422.4L254.9,421.5L257.6,416L258.9,415.9L259.4,417.5L261.4,417.6L260.4,415.9L262.1,415.2L262.4,416.9L264.1,416.5L264.4,415L262.6,414L264.7,413.1L264.3,411.2L265.3,407.7L267,404.3L269.2,401.8L266.7,399.5L266.1,404.4L263.7,402.6L264.2,401L263.1,398.1L258.6,397.7Z" },
    "P.144": { state: "JHR", shape: "M255,424.1L249.3,419.8L250.1,418.3L251.5,419L253.1,417.1L252.5,415.2L248.5,413.9L248.1,411.8L249.6,410.2L249.4,408.3L251.8,399.3L253.1,397.8L253.9,394.8L257.5,394.2L257.5,391.5L258.9,388.7L260.3,388.7L259.5,391.5L262.1,394.6L258.6,397.7L263.1,398.1L264.2,401L263.7,402.6L266.1,404.4L266.7,399.5L269.2,401.8L267,404.3L265.3,407.7L264.3,411.2L264.7,413.1L262.6,414L264.4,415L264.1,416.5L262.4,416.9L262.1,415.2L260.4,415.9L261.4,417.6L259.4,417.5L258.9,415.9L257.6,416L254.9,421.5L253.8,421.6Z" },
    "P.145": { state: "JHR", shape: "M274.1,431.8L272,432.2L270,431.1L269.4,428.4L267.7,429.7L265.4,429.8L263.6,427.9L264.9,426.7L259.7,425.5L257.8,426.7L255.3,424.8L255,424.1L253.8,421.6L254.9,421.5L259.2,422.4L262,421.2L262.3,422.1L266,423L265,425L266.6,425.1L270.7,423.7L277.3,426.9Z" },
    "P.146": { state: "JHR", shape: "M274.1,431.8L272.4,438.9L269.8,438.5L266.4,440L261.4,432.6L254.5,426.1L255.3,424.8L257.8,426.7L259.7,425.5L264.9,426.7L263.6,427.9L265.4,429.8L267.7,429.7L269.4,428.4L270,431.1L272,432.2Z" },
    "P.147": { state: "JHR", shape: "M277.3,426.9L280.3,423.2L279.8,421.9L281.4,421.5L284.2,417.1L287.1,420.5L292.4,424.7L290.4,427.5L292,428.3L292.5,431L292,432.7L288.5,432.6L288.1,433.5L285.3,431L282.1,434.8L281.9,437.3L283.3,437.8L284.9,439.9L284.7,442.2L283.2,443.1L281.6,443.4L277.5,440.6L272.4,438.9L274.1,431.8Z" },
    "P.148": { state: "JHR", shape: "M306.3,441.8L302.3,443.6L300.8,442L301.4,441L300,438.5L298.5,438.3L298.1,435.8L296.3,434.1L294.3,433.9L295.1,432.3L292.5,431L292,428.3L290.4,427.5L292.4,424.7L287.1,420.5L284.2,417.1L287.7,411.6L290.5,413.5L294.1,414.3L299.4,414.5L304.6,415.9L305,420.2L308.8,426L311.7,429.3L308,431.7L307.9,433L305.9,434.2L307.5,436L306.3,438.4L307.2,439.2Z" },
    "P.149": { state: "JHR", shape: "M283.3,437.8L281.9,437.3L282.1,434.8L285.3,431L288.1,433.5L288.5,432.6L292,432.7L292.5,431L295.1,432.3L294.3,433.9L296.3,434.1L298.1,435.8L298.5,438.3L300,438.5L301.4,441L300.8,442L302.3,443.6L301.2,445.3L299.3,446L296.5,445.1L295.9,445.8L293.8,444.2L289.7,444.2L287.4,439.6L285.8,439.1L287.7,436.6L284.6,436.7Z" },
    "P.150": { state: "JHR", shape: "M307.4,457.9L304.4,456.6L299.7,453.1L292.4,449.8L290,449.7L287.3,447.6L282.9,446.4L283.2,443.1L284.7,442.2L284.9,439.9L283.3,437.8L284.6,436.7L287.7,436.6L285.8,439.1L287.4,439.6L289.7,444.2L293.8,444.2L295.9,445.8L296.5,445.1L299.3,446L301.2,445.3L302.3,443.6L306.3,441.8L306.3,446.2L309.4,447.5L307.8,450.6L306.7,455Z" },
    "P.151": { state: "JHR", shape: "M311.7,429.3L312.1,429L314.8,432.9L316,433.2L315.3,435.5L317,438.3L318.4,437.5L319.4,438.4L322.1,436.5L326.5,433.4L328.2,437.1L329.2,437.9L332,436.2L333.6,438.3L336.3,436.3L340.8,441.7L342.1,442.5L343.4,445.4L341.4,444.8L336.5,445.6L334.2,444.5L330.9,444.5L327.5,447.1L326.5,446L324.2,448L320.7,452.3L313.8,449.1L309.4,447.5L306.3,446.2L306.3,441.8L307.2,439.2L306.3,438.4L307.5,436L305.9,434.2L307.9,433L308,431.7Z" },
    "P.152": { state: "JHR", shape: "M322.1,436.5L319.4,438.4L318.4,437.5L317,438.3L315.3,435.5L316,433.2L314.8,432.9L312.1,429L311.7,429.3L308.8,426L311.7,425L311.8,423.5L315.6,419.8L316.3,421L318.9,421.7L322,423.5L323.8,425.7L323.6,428.2L322.6,429.9L319.2,432.3L321.2,434.4Z" },
    "P.153": { state: "JHR", shape: "M308.8,426L305,420.2L304.6,415.9L299.4,414.5L299.5,410.6L306.3,406.9L315.7,403.4L322.1,397.1L329.2,395.8L335.1,400.4L342.7,397.4L342.2,398.3L342.9,405.4L341.4,406L341.5,407.5L337.2,424.9L337.7,433.4L336.3,433.4L336.3,436.3L333.6,438.3L332,436.2L329.2,437.9L328.2,437.1L326.5,433.4L322.1,436.5L321.2,434.4L319.2,432.3L322.6,429.9L323.6,428.2L323.8,425.7L322,423.5L318.9,421.7L316.3,421L315.6,419.8L311.8,423.5L311.7,425Z" },
    "P.154": { state: "JHR", shape: "M340.7,375.2L346.3,374L351.3,376.4L353.9,375.2L354.3,377.6L358.4,380.2L359.6,385.3L360.5,386.8L359.1,387.2L359.5,390.5L363.1,394.8L363.4,396.2L369,400.6L368.2,401.3L371,406.3L368.8,405.8L369.7,408.7L371,410.4L375.5,420.2L377.4,423L378.3,425.5L376.4,424.9L352.8,424.9L337.2,424.9L341.5,407.5L341.4,406L342.9,405.4L342.2,398.3L342.7,397.4L335.1,400.4L329.2,395.8L322.1,397.1L315,381.1L318.4,380L320.8,379.8L325.4,382.3L328,382.6L330.4,385L341.4,390.4L342.8,388L341.2,385.6L341.6,384.4L339.1,384.7L339.1,382.7L341.8,378.1Z" },
    "P.155": { state: "JHR", shape: "M336.3,436.3L336.3,433.4L337.7,433.4L337.2,424.9L352.8,424.9L357.7,439.9L357.7,440.8L362,442.8L364.9,442.2L368.4,446.1L366.8,449.3L364.8,449.4L365,451L366.5,453L368.1,453.4L367.5,456.1L365.1,455.6L364.9,457.2L363.3,458.9L364.6,459.9L363.6,461.3L360.7,461.5L358.4,459.4L354.7,458.1L353.9,455.9L351.8,455.5L350.5,456.4L346.2,450.7L343.4,445.4L342.1,442.5L340.8,441.7Z" },
    "P.156": { state: "JHR", shape: "M376.5,465.9L376.7,464.5L374.9,461.7L372.8,460.1L372,457.1L368.8,456.5L367.5,456.1L368.1,453.4L366.5,453L365,451L364.8,449.4L366.8,449.3L368.4,446.1L364.9,442.2L362,442.8L357.7,440.8L357.7,439.9L352.8,424.9L376.4,424.9L378.3,425.5L380.2,426.7L383.5,432.8L384.1,434.8L382.8,436.7L383.6,440.5L385.5,441.3L386,440.3L387,442.8L389.6,447.1L389.7,449.1L385.9,455.5L384.5,454.7L384.4,452.9L382.9,454.7L382.8,456.6L381.4,455.8L375.1,456.1L374.1,457.5L376,459.3L376.3,461.4L377.7,460.8L379.3,464.5L377.6,464.6Z" },
    "P.157": { state: "JHR", shape: "M389.7,449.1L391.5,452L391.2,453.3L393.8,457L394,459.3L395.9,460.7L395.3,464.7L397.6,468L396.4,469.9L398.2,474.6L397.1,474.7L396.8,480.2L394.5,479.8L392.8,481.5L390.8,482.3L389.3,481.5L385.2,481.8L383.9,480.6L381.2,479.7L383.9,476.4L382.7,477L381.5,475L378.2,472.9L379.4,471.5L379.3,469L384.7,466L378.6,467.8L377.4,469.6L376.5,465.9L377.6,464.6L379.3,464.5L377.7,460.8L376.3,461.4L376,459.3L374.1,457.5L375.1,456.1L381.4,455.8L382.8,456.6L382.9,454.7L384.4,452.9L384.5,454.7L385.9,455.5Z" },
    "P.158": { state: "JHR", shape: "M353.4,468.1L352,468.3L351.3,467L348.6,465.9L348,464.6L344.6,462.2L350.5,458.1L351.7,458.1L350.5,456.4L351.8,455.5L353.9,455.9L354.7,458.1L358.4,459.4L360.7,461.5L363.6,461.3L364.6,459.9L363.3,458.9L364.9,457.2L365.1,455.6L367.5,456.1L368.8,456.5L371.4,458.1L370.2,459.5L371.1,461.5L374.5,464L373.8,467.4L374.7,469L374.5,473.8L371.4,475.1L366.9,474.6L367.6,473.5L366.9,467.8L365.9,467.6L366.2,465.4L364.1,464.5L362.2,466L359.5,464.7L358.5,466.4L356.7,465.5Z" },
    "P.159": { state: "JHR", shape: "M353.4,468.1L356.7,465.5L358.5,466.4L359.5,464.7L362.2,466L364.1,464.5L366.2,465.4L365.9,467.6L366.9,467.8L367.6,473.5L366.9,474.6L364.5,474L363,471.9L358.7,470.5L356.8,470.4L356.4,469.5Z" },
    "P.160": { state: "JHR", shape: "M353.4,468.1L356.4,469.5L356.8,470.4L355.3,472.5L354,473L351.8,470.5L350,470.6L349.3,469.5L352,468.3Z" },
    "P.161": { state: "JHR", shape: "M352,468.3L349.3,469.5L350,470.6L351.8,470.5L354,473L351.3,472L348.8,473.2L347.3,472.4L344.6,472.6L343.4,471.1L344.5,469.3L346.9,467.8L348.6,465.9L351.3,467Z" },
    "P.162": { state: "JHR", shape: "M338.3,467.4L338.4,465.3L336.4,461.1L339.4,461.3L340.6,463.2L342.2,463.7L342.9,466.3L345,465.6L344.6,462.2L348,464.6L348.6,465.9L346.9,467.8L344.5,469.3L343.4,471.1L344.6,472.6L347.3,472.4L348.8,473.2L347.3,474L345.2,476.9L343.8,480.1L341.6,482.1L338.9,482.2L337,480.8L336.2,478.7L336.7,474.6L336.5,472L339.1,471.1L338.2,470.1Z" },
    "P.163": { state: "JHR", shape: "M327.8,458.3L320.7,452.3L324.2,448L326.5,446L327.5,447.1L330.9,444.5L334.2,444.5L336.5,445.6L341.4,444.8L343.4,445.4L346.2,450.7L350.5,456.4L351.7,458.1L350.5,458.1L344.6,462.2L345,465.6L342.9,466.3L342.2,463.7L340.6,463.2L339.4,461.3L336.4,461.1L338.4,465.3L338.3,467.4L334.7,467.6L333.1,465.9L332.3,462.9Z" },
    "P.164": { state: "JHR", shape: "M323.6,470.7L322.6,468L320.3,465.9L317,462.2L313.6,459.5L307.4,457.9L306.7,455L307.8,450.6L309.4,447.5L313.8,449.1L320.7,452.3L327.8,458.3L325.9,460.2L325,463.9L323.4,466.6L324.7,470.2Z" },
    "P.165": { state: "JHR", shape: "M323.6,470.7L324.7,470.2L323.4,466.6L325,463.9L325.9,460.2L327.8,458.3L332.3,462.9L333.1,465.9L334.7,467.6L338.3,467.4L338.2,470.1L339.1,471.1L336.5,472L336.7,474.6L335.9,479.5L336.9,482.5L335.4,484L334.4,486.5L332.2,484.6L328.8,484L325.9,477.7Z" },
    "P.166": { state: "LBN", shape: "M564.1,90.9L563.8,92.6L564.1,93.7L564.9,94.9L564.5,95.5L563.5,95.2L564,96.1L563.8,96.7L563.1,95.6L562,95.3L560.8,96.5L561.1,94.6L562.5,92.4L563.3,91.3Z" },
    "P.167": { state: "SBH", shape: "M624.4,35.5L625.1,35.1L625.2,35.1L625.2,35L625.1,33.5L626.9,33.4L625.9,34.2L627.5,35.1L626.6,35.1L626.6,36.4L626.1,36.1L623.8,36.4ZM620.7,30.8L620.7,29.6L621.4,29.3L621.8,27.5L622.4,26.7L623.2,27.3L625.9,29.9L625.8,30.6L626.8,32.3L626.4,32.8L625.7,32.3L624.6,32.9L624.1,32.5L623.8,33.3L623.3,33.5L622.4,32.8L623.1,32.3L621.5,31.7L622.3,31.1ZM636,46.6L632.1,46.4L632.1,45.4L631.5,45.6L631.4,46.4L629.2,46.4L629.2,42.6L627.5,42.8L628.8,41.2L629.6,41.2L630.2,40.3L631.6,39.6L631.2,38.2L632.1,37.2L632,36.7L633,35.9L633.2,34.9L634.6,34.3L634.2,34L634.3,32.7L633.4,32.2L633.5,29.9L634.2,30.6L635.5,29.9L634.5,29.7L634.4,28.9L635.9,28.1L637.4,28.2L637,27.5L638.5,27.8L639.9,29.7L641.7,30.4L642.1,30.9L642.2,32.1L641.4,32.7L641.9,33.4L640.9,34.7L642,37.5L643.2,38.8L642.4,39.7L643.5,41.1L643.2,42.1L643.8,43L642.6,43.1L643.2,43.7L642.7,44.3L641.7,44.1L640.1,45.2L638.7,44.8L637.3,45.3L637.1,46L636.1,45.8ZM632.6,14.5L633,17.2L632.1,17L631.4,15.9L630.7,16.8L631.5,18.4L630.5,18.2L629.3,18.8L628.3,18.6L628.2,19.2L626.9,19.4L627,18.5L627.7,16.8L628.6,16.4L629.8,16.4L631.2,15.6L632.2,14.1ZM644.9,25.4L645.4,25.9L644.5,26.9L643.3,26.8L643.3,26L642.8,25ZM641.3,13.8L643,14.2L643.5,15.2L642.3,17L642.3,18.4L642.9,18.5L642.6,19.5L641.8,20.7L641.9,19.1L640.8,20.5L639.3,20.5L637.9,21.1L635.6,22.6L635.7,23.2L634.6,22.9L635.1,20.8L634.3,20.7L634.8,17.7L634.6,16.6L635.6,15.8L637.2,15.5L638,14.3L638.5,14.6L639.1,13.9L640,14.2Z" },
    "P.168": { state: "SBH", shape: "M618.1,41.7L617.6,40.8L618.4,39.2L618.3,38.2L617.7,36.6L618.3,36.2L618.5,35.2L619.3,35L618.3,34.2L618.3,33.2L619.6,32.6L620.7,30.8L622.3,31.1L621.5,31.7L623.1,32.3L622.4,32.8L623.3,33.5L623.8,33.3L624.3,33.8L625.1,33.5L624.9,34.7L624.4,35.5L623.8,36.4L626.1,36.1L626.6,36.4L625.8,37.8L625,38.5L623.9,41L623.1,41.1L622.7,42.4L622.5,44.1L622.1,44.8L623.5,45.9L623.7,45.1L624.4,45.1L624.7,46L625.7,44.7L626.6,44.5L626.8,42.9L627.5,42.8L629.2,42.6L629.2,46.4L631.4,46.4L631.5,45.6L632.1,45.4L632.1,46.4L636,46.6L636.4,47.6L635.4,47.8L635.8,48.4L635.3,50.1L635.6,51.1L636.2,51.8L635.8,52.8L634.9,52.5L633.3,53.3L632.3,52.9L631.8,53.6L630.2,54.5L629.6,54.3L627.4,55.8L626,57.1L624.9,57.4L624.4,58.1L623.7,57.7L620.6,58.1L619.2,58.9L619.3,58.3L617.4,57L617.5,56.1L618.2,55.5L618.4,53.5L616.7,52.9L617,51L616.4,50.5L616.8,48.4L617.5,46.5L618.1,43.4L619,42Z" },
    "P.169": { state: "SBH", shape: "M613.5,66.6L612.8,66.2L612.1,66.6L611.3,65.9L610.3,63.3L610.7,62.7L610.1,60.7L609.9,58.5L608.8,57.3L608.3,55.5L605.9,55.5L606.2,54.9L605.4,54.7L606.1,54.1L605.5,53L606.5,53L607,52.1L608.3,51.1L611.1,49.3L612.6,47.7L612.8,46.1L614.4,44L614.5,43.4L616,41.5L617.6,40.9L618.1,41.7L619,42L618.1,43.4L617.5,46.5L616.8,48.4L616.4,50.5L617,51L616.7,52.9L618.4,53.5L618.2,55.5L617.5,56.1L617.4,57L619.3,58.3L619.2,58.9L618,59.9L617.2,60.2L616.6,61.8L616.7,62.7L615.8,64.9L614.3,66.6Z" },
    "P.170": { state: "SBH", shape: "M603.8,70.2L604.8,70.8L606.5,70.3L606.3,69.1L605.6,68.4L604.1,68.5L604.4,67.4L604.5,65.4L603.8,65.8L602.6,65.6L602.2,64.2L601.4,62.4L600.1,62.3L600.2,63.2L599.7,63.3L599.1,62.3L599.1,61L600,60L600.9,58.3L602.7,57.5L602.2,57.2L602.4,56.3L604.1,55.8L604.6,54.7L604.9,55.5L605.9,55.5L608.3,55.5L608.8,57.3L609.9,58.5L610.1,60.7L610.7,62.7L610.3,63.3L611.3,65.9L612.1,66.6L612.8,66.2L613.5,66.6L613.1,67.7L611.5,69.7L611.4,70.2L610,70.5L609.2,73.2L608.3,74.4L606.8,74L605.7,72.8L605.1,72.9L604.8,72.2L604.8,71L604.1,71.1Z" },
    "P.171": { state: "SBH", shape: "M597.1,69.2L596.9,69.1L597.9,67.5L597.4,67.3L597.7,65.2L598.3,64.9L598.5,63.8L597.9,63.2L597.4,64L596.6,63L598.1,62.7L598.8,62.1L599.7,63.3L600.2,63.2L600.1,62.3L601.4,62.4L602.2,64.2L602.6,65.6L603.8,65.8L604.5,65.4L604.4,67.4L604.1,68.5L605.6,68.4L606.3,69.1L606.5,70.3L604.8,70.8L603.8,70.2L603.4,69.4L599.1,69.5L598.2,68.9Z" },
    "P.172": { state: "SBH", shape: "M595.4,69.6L595.6,69.2L596,68.7L596.7,67.2L597.4,67.3L597.9,67.5L596.9,69.1L597.1,69.2Z" },
    "P.173": { state: "SBH", shape: "M594.4,73.9L594.9,73.1L594.6,71L595,70.3L594.9,68.9L596,68.7L595.6,69.2L595.4,69.6L595.3,70.6L596.4,72.2L596.3,73.2L595.5,73.7L594.9,74.3ZM595,66L595.3,66.9L593.6,66.6Z" },
    "P.174": { state: "SBH", shape: "M595.5,73.7L596.3,73.2L596.4,72.2L595.3,70.6L595.4,69.6L597.1,69.2L598.2,68.9L599.1,69.5L603.4,69.4L603.8,70.2L604.1,71.1L604.8,71L604.8,72.2L605.1,72.9L605.7,72.8L606.8,74L606.7,75.4L607.3,76.1L605.2,76.9L604.6,78L602.2,77.7L601.6,76.8L600,76L599.5,75.5L598.3,75.7L598.7,74.8L597.8,74.7Z" },
    "P.175": { state: "SBH", shape: "M588.9,80.8L589.4,78.8L589.4,77L592.5,75.6L593.4,74.9L593.6,74.2L594.4,73.9L594.9,74.3L595.5,73.7L597.8,74.7L598.7,74.8L598.3,75.7L599.5,75.5L600,76L601.6,76.8L602.2,77.7L604.6,78L603.7,78.5L603.4,79.4L602.2,80.1L601.1,79.1L600.4,81.8L598,82.3L597.4,82.9L597.4,83.7L596.5,84L595.4,81.4L595.5,80.5L594.4,79.2L593.7,79.6L592.5,79.1L592.2,79.7L591.4,79.3L590.7,79.4L590,80.7Z" },
    "P.176": { state: "SBH", shape: "M580.1,85.2L582.7,85.5L585.2,85.4L586.6,84.8L588.4,83.5L588.9,81.9L588.9,80.8L590,80.7L590.7,79.4L591.4,79.3L592.2,79.7L592.5,79.1L593.7,79.6L594.4,79.2L595.5,80.5L595.4,81.4L596.5,84L595.9,85.3L596.5,86.3L595.9,87.9L594.3,88.9L593.8,88.7L593.2,89.1L593.4,90.8L592.9,91.7L591.5,91.9L591.2,93.6L589.4,92.7L589.3,91.6L588.2,90.9L586.9,90.8L586.4,90.1L585.5,90.5L585.1,91.4L584.8,90.7L583.7,90.2L583.8,89.8L582.6,88.1L580.1,86.4Z" },
    "P.177": { state: "SBH", shape: "M571.7,96.8L571.1,96.1L571.5,95.7L570.5,95.6L569.2,93.6L568.7,94.6L567.7,94.6L568.4,93.7L568.8,92.4L568.6,91.2L569.3,90.2L571,89.6L572.9,87.3L575.6,85.2L576.3,84.3L577.4,81.9L578.4,82L577.9,83.9L578.7,84.6L580.1,85.2L580.1,86.4L582.6,88.1L583.8,89.8L583.7,90.2L584.8,90.7L585.1,91.4L585.5,90.5L586.4,90.1L586.9,90.8L588.2,90.9L589.3,91.6L589.4,92.7L591.2,93.6L590.6,94.9L589,94.4L587.8,95.1L587.7,96.1L587.1,96.5L586.7,95.9L585.7,95.6L585.9,94.5L585.2,93.9L585.5,92.9L584,93L581.2,91.8L581.3,91.2L580.4,90.5L579,91.3L577,89.1L576,89.3L574.8,90.3L574.9,91L573.4,91.3L573.4,93.5L573,95.5L571.9,96.2Z" },
    "P.178": { state: "SBH", shape: "M572.2,107.5L572.3,105.9L574.4,105.1L575.2,103.7L575.9,103.2L576,101L576.7,99L577.6,99.2L577.3,98.2L577.9,97.6L576.9,97.4L576.8,98.2L576,98.8L575.9,98.3L574.7,98.6L574.6,98.2L573.6,98.2L571.7,96.8L571.9,96.2L573,95.5L573.4,93.5L573.4,91.3L574.9,91L574.8,90.3L576,89.3L577,89.1L579,91.3L580.4,90.5L581.3,91.2L581.2,91.8L584,93L585.5,92.9L585.2,93.9L585.9,94.5L585.7,95.6L586.7,95.9L587.1,96.5L587.1,97.1L586,97.7L585,101.1L585,103.7L584.5,104L585.7,104.3L586.5,104.9L586.3,106.1L587.2,106.4L586.3,111L587.6,111.7L587.4,113.6L586.7,114L587.1,115L586.5,115.9L586.6,117.4L587.3,117.7L587.2,119.7L586.6,120.5L587.4,122L588.1,122.5L588,124.8L588.6,125.8L588.3,127.4L588.8,128.8L588.5,129.7L589,130.1L588.6,130.6L588.3,132.6L588.4,133.7L587.6,134.9L586.8,135.1L587,136.2L585.8,136.8L585.4,135.7L584.5,135.7L584,137L582.8,137.7L582.1,137.7L581.3,139.2L581,141.1L579.9,140.6L580,139.9L579.2,138.9L579.7,137.7L579.5,136.1L580.8,133.6L580.6,132.5L579.3,131.6L578.7,132.1L577.6,131.1L577.7,129L576.4,126.5L577,126L577,124.9L576.6,123.1L576.1,122.5L575.9,121.5L576.4,120.5L578.2,118.3L578.5,117L579.4,115.4L580.1,114.8L580,112.2L579.4,111.4L579.3,110.1L578.8,109.2L578.7,107.7L577.8,106.8L576.9,106.7L574.1,107.8Z" },
    "P.179": { state: "SBH", shape: "M620.3,85.3L618.6,84.9L618.1,84.1L617.3,84.3L615.5,83.9L615.9,83.4L615.8,82.2L617,80.1L617.2,77.5L616.3,76.8L617.7,75.5L617.1,74.6L617.2,73.9L616.2,72.4L615.1,72.4L613.8,71.6L613.2,70.7L612.3,70.2L611.4,70.2L611.5,69.7L613.1,67.7L613.5,66.6L614.3,66.6L615.8,64.9L616.7,62.7L616.6,61.8L617.2,60.2L618,59.9L619.2,58.9L620.6,58.1L623.7,57.7L624.4,58.1L624.9,57.4L626,57.1L627.4,55.8L629.6,54.3L630.2,54.5L630.5,54.9L632.1,55.8L633.5,57.4L636.1,57.8L636.6,58.6L638,58.9L638.3,59.6L639.2,60L639.2,61.7L637.5,62.4L637.9,63.2L638.6,63.4L639,64.3L638.4,65.4L638.7,66.4L637.5,67.4L637.5,68.4L636.2,70.9L635.1,70.2L633.5,70L632.6,68.7L632.1,67L631.4,66.6L629.8,67.7L628.1,68.7L626.8,70L627.3,70.4L626.9,71.4L627.1,72.4L629.4,73.5L630.9,74L631.5,74.9L632.5,76.8L633.5,78.2L632.5,78.5L631.8,79.2L630.9,79.1L629.4,79.8L628.6,79.5L627.9,80L628.5,81.6L628.5,82L627.5,83.5L627.4,85.4L626.2,85.5L625.8,85.9L625.9,87.1L624.8,87.2L622.2,85.9L620.7,85.7Z" },
    "P.180": { state: "SBH", shape: "M593.8,88.7L594.3,88.9L595.9,87.9L596.5,86.3L595.9,85.3L596.5,84L597.4,83.7L597.4,82.9L598,82.3L600.4,81.8L601.1,79.1L602.2,80.1L603.4,79.4L603.7,78.5L604.6,78L605.2,76.9L607.3,76.1L606.7,75.4L606.8,74L608.3,74.4L609.2,73.2L610,70.5L611.4,70.2L612.3,70.2L613.2,70.7L613.8,71.6L615.1,72.4L616.2,72.4L617.2,73.9L617.1,74.6L617.7,75.5L616.3,76.8L617.2,77.5L617,80.1L615.8,82.2L615.9,83.4L615.5,83.9L612.8,85.2L609.1,86.1L607.6,88.4L606.7,88L605.4,88L604.2,88.5L603.7,89.6L603.2,89.6L601.6,91.4L601,92.9L600.2,93L600.1,93.7L599,93.9L597.6,95.4L597.2,96.4L596.3,97.3L595.6,97.5L594.7,97.3L594.1,97.9L593.3,97.7L592.9,96.9L593.9,96.6L593.1,95.8L594.2,95.5L593.5,94.7L594.8,94.4L595.1,93.4L594.9,91.7L593.9,90.2Z" },
    "P.181": { state: "SBH", shape: "M590,130L589,130.1L588.5,129.7L588.8,128.8L588.3,127.4L588.6,125.8L588,124.8L588.1,122.5L587.4,122L586.6,120.5L587.2,119.7L587.3,117.7L586.6,117.4L586.5,115.9L587.1,115L586.7,114L587.4,113.6L587.6,111.7L586.3,111L587.2,106.4L586.3,106.1L586.5,104.9L585.7,104.3L584.5,104L585,103.7L585,101.1L586,97.7L587.1,97.1L587.1,96.5L587.7,96.1L587.8,95.1L589,94.4L590.6,94.9L591.2,93.6L591.5,91.9L592.9,91.7L593.4,90.8L593.2,89.1L593.8,88.7L593.9,90.2L594.9,91.7L595.1,93.4L594.8,94.4L593.5,94.7L594.2,95.5L593.1,95.8L593.9,96.6L592.9,96.9L593.3,97.7L594.1,97.9L594.7,97.3L595.6,97.5L595.2,99L595,102.3L594.2,105.3L593.8,107.6L594.7,108.6L594.6,109L596.3,110.6L597.4,113.2L598.2,113.7L599,115.1L598.6,118.4L597.6,121.1L597,121.2L596.2,122.1L595.7,121.5L594.9,122.3L594.1,125.3L592.4,125.5L591.5,127.2L591.4,128.2Z" },
    "P.182": { state: "SBH", shape: "M636.5,123.1L637.6,123.2L638.4,123.9L637.5,124.3L636.5,124.3L635.3,126L634.9,126.9L633.9,128.1L634.5,129.5L633.5,130.5L632.2,130.5L631.2,131.3L629.1,131L628.4,131.7L626.7,132.5L625.3,131.6L624.6,132.1L623.2,130.2L622.6,131.2L621.2,132.3L619.8,131.7L619.2,132.2L617.9,132.2L617.5,130.5L616.7,130.7L615.9,129.4L615.6,130.2L614.6,130.8L614.4,131.8L614.6,132.7L612.7,132.3L612.6,133.2L610.8,134L610.7,132.7L609.4,131.2L608.8,131.3L607.6,130.1L606.4,130.4L605.8,130.9L604,131.1L603.5,130.6L601.7,130.7L600.4,130.2L599.8,131.9L598.2,132.3L596.8,134.5L595.6,134.1L594.8,132.5L593.4,131.7L591.1,131.6L590.5,131.2L590,130L591.4,128.2L591.5,127.2L592.4,125.5L594.1,125.3L594.9,122.3L595.7,121.5L596.2,122.1L597,121.2L597.6,121.1L598.6,118.4L599,115.1L598.2,113.7L597.4,113.2L596.3,110.6L594.6,109L594.7,108.6L593.8,107.6L594.2,105.3L595,102.3L595.2,99L595.6,97.5L596.3,97.3L597.2,96.4L597.6,95.4L599,93.9L600.1,93.7L600.2,93L601,92.9L601.6,91.4L603.2,89.6L603.7,89.6L604.2,88.5L605.4,88L606.7,88L607.6,88.4L609.1,86.1L612.8,85.2L615.5,83.9L617.3,84.3L618.1,84.1L618.6,84.9L620.3,85.3L619.1,87L619.2,87.9L620.2,88.7L620.2,89.3L618.7,89.7L616.7,89.6L616.7,92L615.8,92.7L616.8,94.2L616.6,94.8L615.4,94.8L614.2,96.1L613.5,96L612.4,97.7L611.2,98.2L611.9,99.6L612.1,101.1L612.7,102.4L613.5,102.7L614.4,104L615,104L614.8,105.6L615.3,106.2L614.1,107.5L614.5,109.3L614.2,110.5L615.4,113.7L616.7,114.4L616.5,116.2L618,116.6L618.8,114.9L619.4,114.9L620.9,114L622.7,114.1L623.6,114.7L623.7,113.8L625,114.5L625,115.2L625.9,116L626.2,116.9L627.4,117.3L628,118.6L627.6,119.9L627.9,122.1L629.8,122.6L630.9,122.4L632.4,122.6L633.7,124.1L634.9,124.1Z" },
    "P.183": { state: "SBH", shape: "M628.5,81.6L627.9,80L628.6,79.5L629.4,79.8L630.9,79.1L631.8,79.2L632.5,78.5L633.5,78.2L632.5,76.8L631.5,74.9L630.9,74L629.4,73.5L627.1,72.4L626.9,71.4L627.3,70.4L626.8,70L628.1,68.7L629.8,67.7L631.4,66.6L632.1,67L632.6,68.7L633.5,70L635.1,70.2L636.2,70.9L637.5,68.4L637.5,67.4L638.7,66.4L638.4,65.4L639,64.3L638.6,63.4L637.9,63.2L637.5,62.4L639.2,61.7L639.2,60L638.3,59.6L638,58.9L636.6,58.6L636.1,57.8L633.5,57.4L632.1,55.8L630.5,54.9L630.2,54.5L631.8,53.6L632.3,52.9L633.3,53.3L634.9,52.5L635.8,52.8L636.2,51.8L635.6,51.1L635.3,50.1L635.8,48.4L635.4,47.8L636.4,47.6L636,46.6L636.1,45.8L637.1,46L637.3,45.3L638.7,44.8L640.1,45.2L641.7,44.1L642.7,44.3L643.2,43.7L642.6,43.1L643.8,43L644.8,42.7L645.5,43.9L646.5,43.3L647.1,43.4L648.2,45.1L650.7,45.4L652.4,42.5L653.5,45.3L654,45.3L653.9,46.1L656,47.1L656.8,46.9L657.9,47.5L658.9,48.5L661.2,50.2L660.6,51.5L660.4,53.4L660.8,54.2L660.8,55.9L660.2,56.6L660.5,57.1L659.8,57.9L658.2,57.4L657.8,58.8L656.2,58.4L655.1,60L656.1,60.6L656.2,61.5L657.1,62.5L658,64.3L658,64.9L656.7,65.5L656.9,66.9L657.3,66L657.9,66.7L658.7,66.8L659,68.2L656.6,70.1L655.3,69.8L653.5,70.7L653.8,71.1L655.7,70.6L656.1,71.1L655.9,72L656.6,72.9L656.6,74.1L657.8,74.7L656.8,75.2L657.1,76.2L657.8,76.2L659.1,77.1L658.8,77.6L658.6,77.8L656.4,77.8L655.2,78.5L653.4,78.8L650.9,78.4L648.6,78.4L646.1,79.6L647,80.3L647.4,81.5L646.6,82L644.7,82.1L644,82.9L644.1,84L643.5,84.9L642.5,85.6L641.2,85.5L640.7,85.1L639.8,85.3L638,84.9L636.9,85.3L635.9,84.9L635.9,83.5L633.6,83.6L632.1,82.9L630.9,83L630,81.7ZM660.1,66.6L660.2,67.6L659.5,69L658.3,69.2L659.2,68.2L659.2,67.5L660,65.6L660.6,66.1ZM652.1,40.7L651.5,41.7L650,42L649,42.7L647.8,42.8L645.8,42.2L644.9,41.1L646.4,40.4L648.2,40.7L649.3,40L648.9,39.5L647.6,39.2L647.4,38.2L648.2,37.6L649.6,37.8L650.5,37.4Z" },
    "P.184": { state: "SBH", shape: "M659.8,78.4L658.8,77.6L659.1,77.1L657.8,76.2L657.1,76.2L656.8,75.2L657.8,74.7L656.6,74.1L656.6,72.9L655.9,72L656.1,71.1L656.6,71.1L658.6,70.5L660,70.9L662.6,70.5L662,69.3L664.1,69.5L666.6,69.2L667.8,68.2L667.4,67.7L668.9,66.3L669.7,66.1L670.7,64.4L671.8,64.7L671.9,65.9L673.2,65.4L672.8,66.7L673.3,67.8L674.1,68.4L673.5,69.2L673.9,70.2L674.9,70.7L675.2,71.6L673.3,71.9L672.2,72L671.6,73.2L670.8,72.7L671,72.1L667.8,71.8L667.7,73.8L666.9,73.9L666.9,74.5L665.1,75L664.9,75.5L663.6,75.8L663.1,76.4L663.7,77.4L662.7,78.2Z" },
    "P.185": { state: "SBH", shape: "M659.8,78.4L662.7,78.2L663.7,77.4L663.1,76.4L663.6,75.8L664.9,75.5L665.1,75L666.9,74.5L666.9,73.9L667.7,73.8L667.8,71.8L671,72.1L670.8,72.7L671.6,73.2L672.2,72L673.3,71.9L673.6,73L674.4,72.3L675.1,72.4L675.8,73.2L672.1,75L672,74.4L670.1,74.4L669.3,75L668.2,74.7L667.3,75L668.1,76L667.7,76.9L669.4,77.4L669,77.8L669,79.1L668.1,79.4L668.4,80L670.2,79.4L669.8,80.5L669.8,80.7L669.9,81.7L669.5,81.9L668.6,81.7L669.1,80.9L667.4,80.2L665.1,82.2L664.3,82L664.5,80.3L664,79L663,79.6L661.9,79.2L659.8,79.4ZM670,75.2L672.1,75.8L671.7,77L670,76.7L669.7,75.9L668.2,75.4L668.4,75Z" },
    "P.186": { state: "SBH", shape: "M673.3,71.9L675.2,71.6L676.5,72.5L675.8,73.2L675.1,72.4L674.4,72.3L673.6,73Z" },
    "P.187": { state: "SBH", shape: "M620.3,85.3L620.7,85.7L622.2,85.9L624.8,87.2L625.9,87.1L625.8,85.9L626.2,85.5L627.4,85.4L627.5,83.5L628.5,82L628.5,81.6L630,81.7L630.9,83L632.1,82.9L633.6,83.6L635.9,83.5L635.9,84.9L636.9,85.3L638,84.9L639.8,85.3L640.7,85.1L641.2,85.5L642.5,85.6L643.5,84.9L644.1,84L644,82.9L644.7,82.1L646.6,82L647.4,81.5L647,80.3L646.1,79.6L648.6,78.4L650.9,78.4L653.4,78.8L655.2,78.5L656.4,77.8L658.6,77.8L658.8,77.6L659.8,78.4L659.8,79.4L661.9,79.2L663,79.6L664,79L664.5,80.3L664.3,82L665.1,82.2L667.4,80.2L669.1,80.9L668.6,81.7L669.5,81.9L669.9,81.7L669.8,80.5L670.5,79.7L672.2,79L672.9,78.1L673.8,77.8L674.7,78.8L676,78.5L676.4,80L677.3,78.7L676.5,77.6L676.8,77L678,76.7L677.9,75.7L677.2,75L677.9,74.5L680,73.8L680.7,73.1L682.2,73.9L682.8,73.8L685,74.5L684.9,73.6L687.3,75.1L689.9,76.4L691,77.3L694.1,79.3L695,80.4L695.4,81.3L696,80.8L697.4,81.7L699.2,83.9L702,85.4L702.8,86.3L702.8,88.9L703.4,88.6L703.1,85.8L704.9,87.1L706.6,88L707.9,89.1L707.8,89.6L706.4,90.3L705.9,90.9L706.4,91.4L706.2,92.3L704.6,92.3L703.7,93.2L701.5,92.1L700.5,92.2L699.8,92.8L698.6,92.3L697.6,93.3L696.9,92.2L695.8,92.7L694.6,92L694,92.8L693.1,92.5L692.4,93L691,92.7L690.9,93.6L690.1,94.3L689.6,94L688.8,94.6L688.1,92.9L686.8,93.2L686.1,93.8L684.7,94.1L683,95.8L681.4,96.7L678.3,97.5L673.8,98.2L670.3,98.9L668.9,98.8L666.8,97.6L664.9,97.7L662.9,96.6L662.5,96.8L661.7,98.4L660.5,98.9L659.7,99.7L659.5,101L659,101.9L658.6,104.4L658,104.9L655.8,105.7L655.4,106.7L654.8,107.3L652.5,108.1L652.1,108.7L652.5,109.8L652.4,111.1L650.9,112.3L650.5,114.4L651.1,115.7L651,117.1L649.8,119.3L649.8,120.8L647.4,121.1L645.2,120.4L644.5,119.6L643.7,117.6L643,117L640.7,118.2L639.3,118.6L638.1,117.8L637.1,117.9L636.2,117.5L635.6,117.9L635.2,119.6L634.3,120.5L634.6,121.4L635.8,121.7L636.5,123.1L634.9,124.1L633.7,124.1L632.4,122.6L630.9,122.4L629.8,122.6L627.9,122.1L627.6,119.9L628,118.6L627.4,117.3L626.2,116.9L625.9,116L625,115.2L625,114.5L623.7,113.8L623.6,114.7L622.7,114.1L620.9,114L619.4,114.9L618.8,114.9L618,116.6L616.5,116.2L616.7,114.4L615.4,113.7L614.2,110.5L614.5,109.3L614.1,107.5L615.3,106.2L614.8,105.6L615,104L614.4,104L613.5,102.7L612.7,102.4L612.1,101.1L611.9,99.6L611.2,98.2L612.4,97.7L613.5,96L614.2,96.1L615.4,94.8L616.6,94.8L616.8,94.2L615.8,92.7L616.7,92L616.7,89.6L618.7,89.7L620.2,89.3L620.2,88.7L619.2,87.9L619.1,87ZM680.4,73.1L680.1,73.6L678.5,74.2L677.5,73.9L677.9,72.9L678.8,72.6Z" },
    "P.188": { state: "SBH", shape: "M650.5,114.4L650.9,112.3L652.4,111.1L652.5,109.8L652.1,108.7L652.5,108.1L654.8,107.3L655.4,106.7L655.8,105.7L658,104.9L658.6,104.4L659,101.9L659.5,101L659.7,99.7L660.5,98.9L661.7,98.4L662.5,96.8L662.9,96.6L664.9,97.7L666.8,97.6L668.9,98.8L670.3,98.9L673.8,98.2L678.3,97.5L681.4,96.7L683,95.8L684.7,94.1L686.1,93.8L686.8,93.2L688.1,92.9L688.8,94.6L689.6,94L690.1,94.3L690.9,93.6L691,92.7L692.4,93L693.1,92.5L694,92.8L694.6,92L695.8,92.7L696.9,92.2L697.6,93.3L698.6,92.3L699.8,92.8L700.5,92.2L701.5,92.1L703.7,93.2L704.6,92.3L706.2,92.3L706.4,91.4L705.9,90.9L706.9,91L708.6,90.8L708.4,89.1L709.1,88.9L711.4,89.8L713.6,90L714.7,89.4L714.6,88.1L715.3,87.6L716.3,87.8L719.1,89.4L719.9,90.3L720.7,91.8L720.9,93.5L720.2,95.1L721.1,97.1L719.9,99.3L718.2,100.9L717.2,101.6L712.6,103.3L710.8,103.6L707.7,104.5L706.6,105L705.6,105.9L704.3,106.1L702.8,106.6L701.1,107.7L698.7,107.7L698.1,108.3L695.3,107.7L694.1,107.8L693.6,107.4L691.9,108.9L690.1,108.9L689.2,107.5L689.3,106.2L686.5,104.9L686.6,105.4L684.4,105.2L683.6,107.5L681.5,107.3L680.3,107.7L680,107.4L678.9,108.8L679.4,108.9L678.3,109.8L677.9,110.7L676.6,110.6L677,112.2L678.3,112.3L679.2,113.7L679.4,115.2L680.6,116.9L680.5,117.3L681.8,118.2L682.4,119.2L683.6,119.4L683.8,120.4L683.2,121.1L683.2,121.3L681.8,121.9L680.6,123.6L680.7,125L680.4,125.5L680.2,123.8L679,122.3L678,122.3L677.3,121.7L676.2,121.8L673,120.7L669.4,121.3L669.3,120.1L668.3,120L665.1,121.9L664.2,120.6L663.8,119.5L662.6,118.7L662.6,117.9L662,117.1L662.1,116.5L660.5,115L659.9,115.1L659.6,116L657.5,116.8L656.3,116.1L654.8,117L654.3,116.7L654.2,115.5L652.5,114.2L651.7,114.6ZM686.7,107L684.8,107.8L683.8,107.8L684.8,106.3ZM690.4,118.6L690.9,118.6L691.2,119.9L693.1,119.4L694.9,120.3L694.1,120.8L693.5,122L693.2,121L692.8,121.7L692,121.7L690.7,120.9L689.4,121.2L689.1,120.4L686.3,119.7L684.7,119.6L685.5,119L688.7,119.1L689,118.1L689.8,117.7Z" },
    "P.189": { state: "SBH", shape: "M680.4,125.5L680.7,125L680.6,123.6L681.8,121.9L683.2,121.3L683.8,120.4L686.2,120.5L686.9,121.9L687.8,122.3L688.4,121.5L689.4,122L689.9,122.8L690.7,122.6L691.7,123.6L691.6,124.9L690.5,125.2L690.9,126L691.6,126.1L692.7,124.7L694.2,124.7L695.2,125L694.8,125.6L696.2,126.6L697.1,127.8L695.8,129.2L695,127.9L694.4,128.4L695.1,129.4L694,130.4L693.3,130.3L693.6,131.2L691.7,130.9L688.7,131.7L688.3,132.1L687.3,132L686.7,131.5L685.1,131.8L682.7,129.7L682.5,129.6L682,129.8L681.6,129.1L681,129.1L680.3,127.7L680.6,127.4ZM700.5,127L700.5,127.7L699,127.7L697.4,128.8L697.6,127.6L696.6,126.3L698.1,126Z" },
    "P.190": { state: "SBH", shape: "M667.3,135.6L668.3,133.9L670,133.5L670,132.6L669.4,131.4L670.2,130.2L669.3,126.8L669.8,125.5L670,122.1L669.4,121.3L673,120.7L676.2,121.8L677.3,121.7L678,122.3L679,122.3L680.2,123.8L680.4,125.5L680.6,127.4L680.3,127.7L681,129.1L681.6,129.1L682,129.8L682.5,129.6L683,130.5L684.3,131.2L684.6,132.3L682.3,132.6L680.7,133.5L678.9,133.4L676.7,134L675.2,135.1L671.9,136.4L669.1,135.4L668.3,135.8Z" },
    "P.191": { state: "SBH", shape: "M636.5,123.1L635.8,121.7L634.6,121.4L634.3,120.5L635.2,119.6L635.6,117.9L636.2,117.5L637.1,117.9L638.1,117.8L639.3,118.6L640.7,118.2L643,117L643.7,117.6L644.5,119.6L645.2,120.4L647.4,121.1L649.8,120.8L649.8,119.3L651,117.1L651.1,115.7L650.5,114.4L651.7,114.6L652.5,114.2L654.2,115.5L654.3,116.7L654.8,117L656.3,116.1L657.5,116.8L659.6,116L659.9,115.1L660.5,115L662.1,116.5L662,117.1L662.6,117.9L662.6,118.7L663.8,119.5L664.2,120.6L665.1,121.9L668.3,120L669.3,120.1L669.4,121.3L670,122.1L669.8,125.5L669.3,126.8L670.2,130.2L669.4,131.4L670,132.6L670,133.5L668.3,133.9L667.3,135.6L666.6,134.1L665.6,133.2L664.7,133.2L664.2,132L663.3,132.2L661.5,131.2L660.7,131L660.6,129L659.5,129.3L659.2,128.3L657,128.6L655.8,127.4L655.4,128.5L655.8,128.8L654.2,129.5L655,129.9L653.6,131.2L653.4,132L654.2,132.4L653.9,134.8L654.1,135.4L653.2,135.6L653,136.2L652.2,136.2L652.6,138.5L651.3,138.4L650.2,137.7L648.9,135.4L648,135.1L647.2,134L646.3,133.9L644.2,132.9L643,131.2L642.3,130.7L640.2,132.2L639,131.6L637.3,132.2L636.1,132.2L634.8,131.9L633.1,132.6L633.1,131.8L632.3,131.9L631.2,131.3L632.2,130.5L633.5,130.5L634.5,129.5L633.9,128.1L634.9,126.9L635.3,126L636.5,124.3L637.5,124.3L638.4,123.9L637.6,123.2ZM662.3,135L663.4,135.7L663.5,136.4L664.8,137.3L667.5,137.9L668.2,138.6L659.7,138.6L658.9,137.6L658.3,137.7L657.4,137L657.6,136.3L659.1,135L659.9,134.8ZM654.9,135.4L656.4,136.7L656.2,137.2L654.4,136.2ZM655,133.4L656.4,134.5L658,134.5L658.2,135.3L657.1,136.1L656.4,136L654.8,134.9L654.4,133.9ZM655.4,133.1L656.3,133L657,133.8L656.6,134.1ZM656.8,131.3L657.3,132.2L657,133.2L656.5,132.2Z" },
    "P.192": { state: "SWK", shape: "M361,251.2L359.2,250.3L358.2,248.9L357.7,246.4L356.3,245.4L354,245.4L353.1,244.7L352.7,243.6L351.7,243.1L350.3,241.2L346.1,237.3L346.3,233.5L346.8,232.1L346.5,230.8L348.2,230.4L348.9,230.9L350.6,231.3L350.6,232.5L353,236.7L354,236.5L354.7,237.3L354.6,238.1L355.6,239.9L356,240L356.8,239.2L357.1,239.8L358.4,240.1L359.6,239.9L359.8,239.4L360.5,239.7L360.8,239.1L361.8,239.6L364,239.3L365,239.9L366.1,239.9L366.5,239.2L367.6,239.5L367.3,240.4L366.5,240.8L367.6,241.5L367.6,242.8L366.9,243.4L367.2,244.6L366.5,245.5L366.6,247.5L365.2,246.9L364.2,246.9L363.7,247.7L362.5,247.8L362.1,249L360.7,249.8Z" },
    "P.193": { state: "SWK", shape: "M346.5,230.8L344.9,230.5L343.5,230.6L343,229.4L342.1,228.5L341.2,226.4L342.2,225.5L342.3,223.9L344,224L344.6,223.5L345,222.3L345,220.7L345.3,220.5L345.6,221.9L345.3,222.5L346.2,223.4L345.5,223.6L345.3,224.8L345.6,226.3L346.8,227.7L346.6,228.3L347.7,229.1L350.4,230L351.7,230.8L353.4,231.3L353.3,232L354.3,232.7L354.1,233.3L355.8,234.2L355,234.6L356.4,235.2L357.4,234.6L358.3,235.1L360.3,234.7L361.8,234.9L362.3,234.6L364.5,234.8L365.5,234.5L367.4,234.7L370,234.4L371.2,235L371.4,234.4L370.9,233.2L371.5,232.6L372,230.7L372.9,232.4L373,234.2L373.7,235.1L375.8,235.4L376.6,233.4L377.9,233.8L378.7,233.5L378.8,232.8L379.7,233.8L378.6,234.6L377.7,236.4L378.5,236.7L377.5,237L376.7,238L377,238.8L375.8,239.2L376.3,239.5L377.3,239.1L377.3,237.6L378.5,237.4L379.3,237.6L378.7,238.6L377.6,240.9L377.3,240.9L376.7,240.8L375.6,240L375.9,241.4L375.2,241.5L374.4,242.5L374.4,241.9L373.8,240.9L374.2,240.9L375,239.5L373.7,239.5L374,240.2L372.7,240.5L374,238.5L373.4,238.5L372.9,237.4L371.5,237.8L371.2,238.9L368.5,238.8L367.7,238.3L366.5,239.2L366.1,239.9L365,239.9L364,239.3L361.8,239.6L360.8,239.1L360.5,239.7L359.8,239.4L359.6,239.9L358.4,240.1L357.1,239.8L356.8,239.2L356,240L355.6,239.9L354.6,238.1L354.7,237.3L354,236.5L353,236.7L350.6,232.5L350.6,231.3L348.9,230.9L348.2,230.4Z" },
    "P.194": { state: "SWK", shape: "M367.6,241.5L366.5,240.8L367.3,240.4L367.6,239.5L366.5,239.2L367.7,238.3L368.5,238.8L371.2,238.9L371.5,237.8L372.9,237.4L373.4,238.5L374,238.5L372.7,240.5L371.6,240.6L371.3,241.2L370.3,241.6L370.2,241L369.2,240.4L368.2,240.7Z" },
    "P.195": { state: "SWK", shape: "M371.3,241.2L371.6,240.6L372.7,240.5L374,240.2L373.7,239.5L375,239.5L374.2,240.9L373.8,240.9L374.4,241.9L373.5,242.2L372.1,241.2Z" },
    "P.196": { state: "SWK", shape: "M367.6,242.8L367.6,241.5L368.2,240.7L369.2,240.4L370.2,241L370.3,241.6L371.3,241.2L372.1,241.2L373.5,242.2L374.4,241.9L374.4,242.5L374.1,243.4L373,243.9L372.8,244.5L371.3,244L371.4,244.7L372.1,244.6L372.7,245.8L372.2,246.3L371.5,246L372.1,247.2L370.7,247.2L369.5,246.5L369.9,245.1L368.8,243.4Z" },
    "P.197": { state: "SWK", shape: "M372.1,247.2L371.5,246L372.2,246.3L372.7,245.8L372.1,244.6L371.4,244.7L371.3,244L372.8,244.5L373,243.9L374.1,243.4L374.4,242.5L375.2,241.5L375.9,241.4L375.6,240L376.7,240.8L377.3,240.9L377.6,240.9L378.1,239.9L378.8,239.6L378.5,239.1L379.3,238L379.9,239.3L380.8,238.9L382.4,238.6L383.5,238.8L383.8,239.4L385.1,240L384.7,240.9L384.5,242.5L383.8,242.7L384,243.9L383.3,244.8L383.3,246.3L382.5,246.5L381.4,246.1L381,246.4L380.2,248.3L381,249L381.1,249.7L382.1,249.6L382.4,250.7L381.8,252.1L379.4,252.5L378.9,253.2L377.3,251.9L377.3,251.2L376.6,250.8L377.3,249L377.3,247.8L376.6,247.4L375.9,248L375.7,247.1L375.1,247.1L373.9,246.1L373.4,246.9Z" },
    "P.198": { state: "SWK", shape: "M369.8,260.2L368.7,259L368.5,257.7L367.2,257.3L367,255.6L365.2,254.3L363.3,254.2L362.5,253.8L361.8,253L361.4,251.6L361,251.2L360.7,249.8L362.1,249L362.5,247.8L363.7,247.7L364.2,246.9L365.2,246.9L366.6,247.5L366.5,245.5L367.2,244.6L366.9,243.4L367.6,242.8L368.8,243.4L369.9,245.1L369.5,246.5L370.7,247.2L372.1,247.2L373.4,246.9L373.9,246.1L375.1,247.1L375.7,247.1L375.9,248L376.6,247.4L377.3,247.8L377.3,249L376.6,250.8L377.3,251.2L377.3,251.9L378.9,253.2L379.4,252.5L381.8,252.1L382.4,250.7L383.8,250.8L383.8,251.3L384.8,252.4L384.3,252.7L384.1,254.2L382.2,255.7L382.1,255.3L380.7,254.5L380.3,255.7L378.4,254.4L377.4,252.9L376.6,252.7L376,254L376.6,254.9L375.7,254.9L375.3,255.9L375.5,256.7L372.9,257.7L372.2,258.5L370.5,259.2Z" },
    "P.199": { state: "SWK", shape: "M384.8,252.4L386.8,254.1L387.7,254.4L388.8,255.7L389.5,256.3L387.3,258.5L387.2,259.2L388.2,259L388,260.5L387.2,260.7L388.9,262.9L390.8,265.3L390.6,265.8L389.7,265.6L389.2,264.8L388.5,265.7L387.2,265.8L385.9,267.3L384.7,267L384.4,266.1L383.8,266L383.6,266.9L382,267.4L381.1,267.4L378.1,266.7L376,265.2L375.6,264.1L374.9,263.6L374.2,262.2L373,262.4L371.4,262L370.3,262.2L369.8,261.6L369.8,260.2L370.5,259.2L372.2,258.5L372.9,257.7L375.5,256.7L375.3,255.9L375.7,254.9L376.6,254.9L376,254L376.6,252.7L377.4,252.9L378.4,254.4L380.3,255.7L380.7,254.5L382.1,255.3L382.2,255.7L384.1,254.2L384.3,252.7Z" },
    "P.200": { state: "SWK", shape: "M384.8,252.4L383.8,251.3L383.8,250.8L382.4,250.7L382.1,249.6L381.1,249.7L381,249L380.2,248.3L381,246.4L381.4,246.1L382.5,246.5L383.3,246.3L383.3,244.8L384,243.9L383.8,242.7L384.5,242.5L384.7,240.9L385.1,240L387.6,240.6L388.8,240.1L388.6,242.8L387.8,243.8L386.7,244.3L387,244.6L389.7,244.6L389.9,245.6L390.6,245.5L392.5,246.9L392.5,247.9L393.2,249.5L393.6,248.9L395.2,248.9L395.8,249.5L395.5,250.1L395.9,251.2L396.7,251.1L397.2,252L396.7,252.7L397.3,253.4L396.6,254.6L395,254.9L393.6,254.6L392.5,253.8L392.5,253.1L391.6,253.3L388.8,255.7L387.7,254.4L386.8,254.1Z" },
    "P.201": { state: "SWK", shape: "M395.2,248.9L393.6,248.9L393.2,249.5L392.5,247.9L392.5,246.9L390.6,245.5L389.9,245.6L389.7,244.6L387,244.6L386.7,244.3L387.8,243.8L388.6,242.8L388.8,240.1L389.9,239.5L391,239.8L393.6,241.3L396.2,242L398.2,243.3L399.6,245.6L400.5,246.2L402,246.7L404.8,248L407.5,246.8L406.7,247.4L406,248.6L405.2,248.6L404.6,249.7L403.5,249.4L402.2,248.2L401,247.5L399.8,247.3L398,246.3L396.4,246.6L395.7,246.2L395.4,247ZM412.6,248.4L410.5,248.6L410,246.9L408.4,246.1L406.4,246.2L404.9,247L402.9,245.6L400.6,244.6L399.7,242.6L398.9,241.9L398,241.7L398,239.8L399,236.5L399.9,235.7L401.4,235.7L402.9,235.1L402.4,233.4L401.5,232.6L402.1,231.9L404,233.6L407.2,235L408.9,235.6L413.3,236.3L414.9,237.1L414.9,238L412.3,239.3L409.3,240.4L405.5,241.2L407.4,243.8L409.3,244.8L411.5,245.3L413.1,246L415.9,246.8L415.8,247.1L417.7,248.7L416.6,249.8L417,252.5L416.1,253L415.7,252.7L414.8,253.5L414.2,252.5L412.4,252L413,251.3L412.4,249.7L413.6,249L413.3,248.3Z" },
    "P.202": { state: "SWK", shape: "M388.8,255.7L391.6,253.3L392.5,253.1L392.5,253.8L393.6,254.6L395,254.9L396.6,254.6L397.3,253.4L396.7,252.7L397.2,252L396.7,251.1L395.9,251.2L395.5,250.1L395.8,249.5L395.2,248.9L395.4,247L395.7,246.2L396.4,246.6L398,246.3L399.8,247.3L401,247.5L402.2,248.2L403.5,249.4L404.6,249.7L405.2,248.6L406,248.6L406.7,247.4L407.5,246.8L408.3,247.2L408.8,248.7L410,249.3L411.1,249.2L412.6,248.4L413.3,248.3L413.6,249L412.4,249.7L413,251.3L412.4,252L414.2,252.5L414.8,253.5L415.7,252.7L416.1,253L417,252.5L418,253.1L418.1,254.7L420.3,256.3L421.6,256.2L422.2,256.9L423.6,256.4L422.2,257.8L422.5,259.1L423.9,259.4L424.1,260.4L422.9,261.2L421.2,261.9L420.6,263L420,262.6L419.1,264L418.4,263.5L418.3,262.2L417.8,261.3L416.4,260.7L415.4,261.4L414.1,261.7L411.9,260.7L408.1,259.5L407.2,258.9L405.4,259.7L403,260.1L400.7,260.2L399,260.8L395.8,261L394.3,261L393.6,262.7L392.5,263.9L391.1,264L390.5,264.5L388.9,262.9L387.2,260.7L388,260.5L388.2,259L387.2,259.2L387.3,258.5L389.5,256.3Z" },
    "P.203": { state: "SWK", shape: "M417.7,248.7L418,248L419,247.7L420.2,248.1L421.3,246.7L423.1,246.6L423.8,247.2L424,246L424.8,245.3L424.6,244.6L425.1,244.1L426.1,244.4L427.3,243.2L428,241.7L428,240.9L428.8,239.7L429.9,239.4L432.1,239.7L432.7,240.3L433.3,239.7L433.6,240.2L437.3,240.2L438.1,240.9L438.1,241.8L438.7,243.3L440.2,243.7L440.2,244.2L443.5,244.3L444.1,244.6L445.2,245.1L445.2,246.5L446,246.9L446,248L445.4,249.4L444.2,250.8L443.5,253L443.4,254.6L442.7,255.2L442.8,256.3L442.3,256.9L435.6,257.2L434.8,257.4L433.8,259L432.6,259.3L432.3,261L430.4,262.7L428.6,262.2L428.1,261.4L426.9,261.9L425.8,261.2L424.9,261.1L424.1,260.4L423.9,259.4L422.5,259.1L422.2,257.8L423.6,256.4L422.2,256.9L421.6,256.2L420.3,256.3L418.1,254.7L418,253.1L417,252.5L416.6,249.8Z" },
    "P.204": { state: "SWK", shape: "M414.9,238L417.6,236.3L418.5,235.3L419.4,235.5L419.8,236.6L421,236.8L422.6,236.5L423.2,237.2L425.2,237.3L425.8,236.5L427,236.6L427.2,237.5L428.8,239.1L428.8,239.7L428,240.9L428,241.7L427.3,243.2L426.1,244.4L425.1,244.1L424.6,244.6L424.8,245.3L424,246L423.8,247.2L423.1,246.6L421.3,246.7L420.2,248.1L419,247.7L418,248L417.7,248.7L415.8,247.1L415.9,246.8L413.1,246L411.5,245.3L409.3,244.8L407.4,243.8L405.5,241.2L409.3,240.4L412.3,239.3Z" },
    "P.205": { state: "SWK", shape: "M402.1,231.9L402.5,229.3L404.8,225L405.1,222.9L405.9,221.5L406.2,222.1L407.3,221.9L408.3,222.2L408.8,221.8L409.9,223.3L411.1,223.1L413.7,224L415.3,224.1L415.4,225L416,225.6L416,227.2L416.5,226.8L417.9,228.5L418.5,228.5L418.5,229.6L419.8,231.3L421.9,232.1L423.2,233.2L422.7,234L423,235.3L422.5,235.8L422.6,236.5L421,236.8L419.8,236.6L419.4,235.5L418.5,235.3L417.6,236.3L414.9,238L414.9,237.1L413.3,236.3L408.9,235.6L407.2,235L404,233.6Z" },
    "P.206": { state: "SWK", shape: "M405.9,221.5L406.5,219.1L406,218.7L406.3,218.1L407.9,217.6L409.3,217.9L410.6,218.7L411.8,219L412.4,217.4L414.4,217.4L416.3,218.1L414.5,217L412.1,216.7L411.4,217.4L411.1,218.5L409.7,217.6L406.6,217.2L405.2,217.6L404.6,217L404.8,215.9L405.6,215.7L406.5,214.2L407,214.1L408.1,215.7L409,215.7L409.5,215.2L409.7,214L409.3,212.3L409.2,215.2L408,215.2L407.5,214L406.6,213.4L405.8,214L405.7,211.6L405.5,209.6L405.7,208.2L406.8,206.8L408.1,206L408.7,207L411,207.9L410.1,209.4L411.5,209L412.2,210L414.3,209.3L415.5,208.5L416.4,210.1L416.4,208.8L417.9,210.3L419.7,211.2L421.3,213L422.4,213.8L423.1,215.3L423,217.1L421.3,216.5L421.1,215.7L419.5,215.9L419.4,217.1L418.8,217.4L418.5,218.9L417.2,217.9L416.8,216.7L416.1,217.2L417,218.9L415.4,220.3L415.3,221.5L415.9,223.2L415.3,224.1L413.7,224L411.1,223.1L409.9,223.3L408.8,221.8L408.3,222.2L407.3,221.9L406.2,222.1Z" },
    "P.207": { state: "SWK", shape: "M422.4,213.8L421.3,213L419.7,211.2L417.9,210.3L416.4,208.8L414.8,207.8L414.2,207.1L414,205.2L413.4,203.7L414.1,200.2L415,197.2L415,196.1L417,195L417.8,193.9L418.8,193.7L422,192L423,190.1L425,191.4L425.9,191.1L424.8,190.6L426.6,190L429.4,189.5L429.4,191.4L430.5,191.6L430.5,193.3L431.6,194.1L431.7,195.1L431.1,195.4L429.1,195.4L429,196.2L428.3,196.3L428.1,198.6L428.2,200.5L427.8,200.9L428.5,201.4L428.3,202.4L427.8,202.7L428.1,204.1L427,206.9L426,208.3L424.5,208L422.8,207.9L422.6,209.1L423.5,209.4L423.7,211.8L424.9,212.4L424.5,213.3L423.7,213.5L423.4,214.4ZM411.6,191.8L412.6,193.8L413.3,194.7L413.1,195.6L412.9,204.9L413.8,205.4L413.4,206.6L414.1,208.3L413.7,209L412.5,209.4L411.6,207.1L410,206.2L410,205.1L410.4,203.4L409.6,200.1L409.4,194.8L409.7,193.4L410.7,192Z" },
    "P.208": { state: "SWK", shape: "M422.4,213.8L423.4,214.4L423.7,213.5L424.5,213.3L424.9,212.4L425.8,213L426.3,215L426.9,215.6L427.8,215.8L427.8,216.6L428.6,217L429.3,217.7L428.9,218.8L429.2,221.3L428,222.7L427.7,223.4L426.9,223.3L426,223.9L425.4,223.5L424.2,223.6L424,224.2L423.3,223L421,222.6L420.5,222.3L420.4,221.3L419.1,221.3L418.7,221.8L418,221.5L416.6,222.2L415.9,223.2L415.3,221.5L415.4,220.3L417,218.9L416.1,217.2L416.8,216.7L417.2,217.9L418.5,218.9L418.8,217.4L419.4,217.1L419.5,215.9L421.1,215.7L421.3,216.5L423,217.1L423.1,215.3Z" },
    "P.209": { state: "SWK", shape: "M437.3,240.2L433.6,240.2L433.3,239.7L432.7,240.3L432.1,239.7L429.9,239.4L428.8,239.7L428.8,239.1L427.2,237.5L427,236.6L425.8,236.5L425.2,237.3L423.2,237.2L422.6,236.5L422.5,235.8L423,235.3L422.7,234L423.2,233.2L421.9,232.1L419.8,231.3L418.5,229.6L418.5,228.5L417.9,228.5L416.5,226.8L416,227.2L416,225.6L415.4,225L415.3,224.1L415.9,223.2L416.6,222.2L418,221.5L418.7,221.8L419.1,221.3L420.4,221.3L420.5,222.3L421,222.6L423.3,223L424,224.2L424.2,223.6L425.4,223.5L426,223.9L426.9,223.3L427.7,223.4L429.2,221.3L430.9,221.7L431.5,220.8L433,220.8L433.8,220.2L434.8,220.8L436.1,220.8L435.9,222.2L436.4,222.8L435.6,223.6L435.7,225.7L437.1,225.9L438,226.6L438.3,227.3L439.4,228.3L438.1,230L439,230.7L439.6,230.7L441.8,232.8L442.6,232.7L444.4,233.7L445.1,235.7L445.6,236.4L443.8,236.3L443.2,238L441.8,238.4L439.9,238.1L439.9,239.3L438.9,240.3Z" },
    "P.210": { state: "SWK", shape: "M445.1,235.7L444.4,233.7L442.6,232.7L441.8,232.8L439.6,230.7L439,230.7L438.1,230L439.4,228.3L438.3,227.3L438,226.6L437.1,225.9L435.7,225.7L435.6,223.6L436.4,222.8L435.9,222.2L436.1,220.8L436.2,219.9L436.8,219.8L438.8,220.2L439.8,219.7L440.3,218.1L441.6,216.9L442,215.3L445.5,216.1L448.5,215.9L452.2,216.6L453.3,217.4L453.3,219.2L453.5,220L452.3,220.7L452.4,221.2L454.4,223.4L456.1,223.8L456.5,224.4L456,225.1L455.6,226.9L454.4,227.8L453.9,228.6L452.2,228.5L453,229.6L453.8,229.7L453.8,230.5L455.2,231.4L453.3,231.8L453,233L452.3,233.4L451.2,233.3L450.6,233.7L449.7,233.4L449.3,234.4L447.7,235.1L447.7,236L448.6,236.1L448,237.3L446.6,236.7L446,235.6Z" },
    "P.211": { state: "SWK", shape: "M427.7,223.4L428,222.7L429.2,221.3L428.9,218.8L429.3,217.7L428.6,217L429.2,216.4L430.2,216.3L430.4,215L430.9,214.7L430.5,213.4L430,213.4L429.9,212.3L430.5,212.1L430.5,211.3L431.8,211.3L432.8,212.4L434.3,213.5L435.1,213.4L435.6,212.3L436.5,212.6L436.2,211.8L437,212.3L437.5,211.6L438.2,212.4L439.1,212.4L440.5,214.1L441.9,214.7L442,215.3L441.6,216.9L440.3,218.1L439.8,219.7L438.8,220.2L436.8,219.8L436.2,219.9L436.1,220.8L434.8,220.8L433.8,220.2L433,220.8L431.5,220.8L430.9,221.7L429.2,221.3Z" },
    "P.212": { state: "SWK", shape: "M441.9,214.7L440.5,214.1L439.1,212.4L438.2,212.4L437.5,211.6L437,212.3L436.2,211.8L436.5,212.6L435.6,212.3L435.1,213.4L434.3,213.5L432.8,212.4L431.8,211.3L430.5,211.3L430.5,212.1L429.9,212.3L430,213.4L430.5,213.4L430.9,214.7L430.4,215L430.2,216.3L429.2,216.4L428.6,217L427.8,216.6L427.8,215.8L426.9,215.6L426.3,215L425.8,213L424.9,212.4L423.7,211.8L423.5,209.4L422.6,209.1L422.8,207.9L424.5,208L426,208.3L427,206.9L428.1,204.1L427.8,202.7L428.3,202.4L428.5,201.4L427.8,200.9L428.2,200.5L428.1,198.6L428.3,196.3L429,196.2L429.1,195.4L431.1,195.4L432,196.9L433,196.5L433,197.4L434.9,197.6L435,200.7L435.3,201.7L435.1,203.7L435.3,205.1L435.2,206.4L435.7,207.1L436.3,207.1L436.2,208L437.4,207.7L438,209.8L436.6,210.2L435.7,210L435.6,211.4L436.2,210.9L437.4,211.1L438.4,210.1L440.1,210.2L439.9,211.1L438.8,211L439.2,211.9L440.5,211.8L441.1,211L442,210.8L443.6,211.4L443.4,212.4L442.7,212.3L442.4,213.2L442.9,213.2L442.7,214.5Z" },
    "P.213": { state: "SWK", shape: "M435.1,203.7L435.3,201.7L435,200.7L434.9,197.6L433,197.4L433,196.5L432,196.9L431.1,195.4L431.7,195.1L431.6,194.1L430.5,193.3L430.5,191.6L429.4,191.4L429.4,189.5L432.2,189L433.1,189.1L436.9,188.5L441.1,187.7L448.7,185.7L452.4,184.8L464.7,181.9L465.9,183.1L466.1,184L465.6,188.5L461.6,188.1L455.4,187.9L453.6,188.2L453.6,189.6L452.7,191.9L452,192.7L451.1,193L450.8,193.6L451.1,195.4L450.7,196.5L451,197.9L450.4,198.3L450.6,199.7L450.4,201.3L449.6,201.1L449.2,201.9L448.4,201.9L448.4,202.6L447.3,203.6L446.3,203.6L445.7,204.8L444.8,204.2L444.5,203.2L441.5,203.1L438.5,203.1L437.4,202.8L436.9,202L436,202.8L435.9,203.6Z" },
    "P.214": { state: "SWK", shape: "M453.3,217.4L452.2,216.6L448.5,215.9L445.5,216.1L442,215.3L441.9,214.7L442.7,214.5L442.9,213.2L442.4,213.2L442.7,212.3L443.4,212.4L443.6,211.4L442,210.8L441.1,211L440.5,211.8L439.2,211.9L438.8,211L439.9,211.1L440.1,210.2L438.4,210.1L437.4,211.1L436.2,210.9L435.6,211.4L435.7,210L436.6,210.2L438,209.8L437.4,207.7L436.2,208L436.3,207.1L435.7,207.1L435.2,206.4L435.3,205.1L435.1,203.7L435.9,203.6L436,202.8L436.9,202L437.4,202.8L438.5,203.1L441.5,203.1L444.5,203.2L444.8,204.2L445.7,204.8L446.3,203.6L447.3,203.6L448.4,202.6L448.4,201.9L449.2,201.9L449.6,201.1L450.4,201.3L450.6,199.7L450.4,198.3L451,197.9L450.7,196.5L451.1,195.4L450.8,193.6L451.1,193L452,192.7L452.7,191.9L453.6,189.6L453.6,188.2L455.4,187.9L461.6,188.1L465.6,188.5L466.1,184L465.9,183.1L466.6,182.8L467.5,183.5L467.8,184.8L468.8,185.7L469.8,185.7L470.1,184.9L471.1,185L472.6,184.5L473.1,183.9L475.6,184.8L475.4,185.7L476,186.2L475.4,186.9L475.5,187.6L476.6,186.9L477,187.5L477.7,187.5L478.5,187L479.8,186.7L480.1,187.7L481,187.4L481.4,188.4L483.7,188.4L485,188.7L485.8,189.5L486.3,190.7L486.2,191.4L487,191.3L488.3,193.2L486.6,193.3L485.8,194.4L485.8,195.3L486.4,195L488.3,195.7L489.1,195.6L489.9,196.6L492.8,196.2L494.7,195.3L495,196.4L495.8,197.3L496,198.3L495.7,200.3L496.8,201.3L496.5,202.3L494.4,203.1L493.3,202.4L493.2,201.3L491.6,201.1L490.9,201.7L489.4,201.5L489.3,202.4L487.5,202.4L486.6,203.5L485.2,203.1L483.2,204.5L482,204.8L480.9,205.7L478.8,205.8L478.3,206.4L478.3,207.8L478.7,208.8L478.6,210L477.1,210.5L476.4,211.3L476.2,212.4L474.8,212.4L474.2,211.9L473.2,212.2L472.5,213.1L472.8,214.7L472.2,216.2L471.4,216.8L470.3,216.8L469.9,217.5L465,216.9L463.3,216.3L461.4,216.4L460,216.1L458.7,216.8L456,216.5Z" },
    "P.215": { state: "SWK", shape: "M437.3,240.2L438.9,240.3L439.9,239.3L439.9,238.1L441.8,238.4L443.2,238L443.8,236.3L445.6,236.4L445.1,235.7L446,235.6L446.6,236.7L448,237.3L448.6,236.1L447.7,236L447.7,235.1L449.3,234.4L449.7,233.4L450.6,233.7L451.2,233.3L452.3,233.4L453,233L453.3,231.8L455.2,231.4L453.8,230.5L453.8,229.7L453,229.6L452.2,228.5L453.9,228.6L454.4,227.8L455.6,226.9L456,225.1L456.5,224.4L456.1,223.8L454.4,223.4L452.4,221.2L452.3,220.7L453.5,220L453.3,219.2L453.3,217.4L456,216.5L458.7,216.8L460,216.1L461.4,216.4L463.3,216.3L465,216.9L469.9,217.5L470.3,216.8L471.4,216.8L472.2,216.2L472.8,214.7L472.5,213.1L473.2,212.2L474.2,211.9L474.8,212.4L476.2,212.4L477,212.4L477.8,213.1L478.7,213.1L478.9,214.1L481.1,214L482,213.2L483.6,212.8L484.8,211.9L484.7,211L485.8,211.3L487.2,210.8L487.2,212.3L487.6,212.7L486.6,213.6L486.6,214.3L487.3,215.2L488.2,215.3L488.2,217.1L486.8,217.1L486.4,217.8L485,217.2L484.2,217.9L482,217.3L482.2,219.4L483.4,220.9L483.3,222.4L482.8,222.4L482.4,223.7L483.2,224.1L483.2,225.1L483.9,225.9L484.2,227.2L484.9,227.5L485.4,229.3L480.6,229.7L479.9,230.3L478.5,230.7L478.2,231.5L476.4,231.2L474.9,232.5L474.9,232.9L473.8,233.2L474.1,233.7L473.2,234.3L472.4,235.7L470.9,236L472.4,236.1L473,238.9L472.7,239.4L471.4,239.8L470.3,241L469.7,241.2L467.8,240.5L464,240.4L462.8,240.1L459.4,239.8L456,239.8L454.2,241.3L451.3,242.4L450,242.4L448.9,243.7L448.1,244.1L445.6,244.8L445.2,245.1L443.5,244.3L440.2,244.2L440.2,243.7L438.7,243.3L438.1,241.8L438.1,240.9Z" },
    "P.216": { state: "SWK", shape: "M476.2,212.4L476.4,211.3L477.1,210.5L478.6,210L478.7,208.8L478.3,207.8L478.3,206.4L478.8,205.8L480.9,205.7L482,204.8L483.2,204.5L485.2,203.1L486.6,203.5L487.5,202.4L489.3,202.4L489.4,201.5L490.9,201.7L491.6,201.1L493.2,201.3L493.3,202.4L494.4,203.1L496.5,202.3L496.8,201.3L495.7,200.3L496,198.3L495.8,197.3L495,196.4L494.7,195.3L496.2,194.6L497.5,195.4L497.1,196.1L498.9,195.9L502,194L502.1,193.3L502.9,192.6L504,190.1L504.2,188.1L504,186.4L504.3,185.6L503.7,184.6L503.5,182.6L503.7,181.4L503,180.5L502.6,178.6L500.5,178.5L500.5,179L498.1,179.3L498.1,179.7L497,180.2L496,178.6L495.5,178.9L495.1,178.2L494.1,178.4L493.7,177.6L495.1,177.6L495.8,177.1L497.4,176.9L497.7,175.7L498.6,175.8L500.3,174.4L499.4,173.5L500.1,172.6L501.4,171.9L502.4,172.8L503.5,172.8L503.9,171.7L505.1,170.9L505.1,172L505.7,173.1L507,172.8L507.8,172.1L507.8,171.4L509.2,170L509.9,169L510.9,169.4L511.1,166.7L512.1,166.1L511.9,165.1L512.9,165L513.4,163.6L514.2,162.8L514.8,164.3L515.5,164.5L516,166L515.6,166.7L516,167.3L514.6,168.1L514.3,168.8L515.4,170L516.6,170L517.1,169.4L518.3,169.5L518.4,170.1L517.6,170.9L517.5,172.3L520.6,172.2L522.5,170.5L524.3,171.9L526.1,173.9L527.9,176.4L528.4,177.5L527.9,178L526.5,177L526,178.1L526.5,179L527.6,179.6L528.3,181.2L529.1,181.9L529.7,181.6L531.2,182.2L532.3,185.5L532.8,186.2L535.1,186.3L535,187.5L536.7,189.5L538.9,189.6L541.1,191L541.7,191.8L542,193.6L544.1,195.8L545.5,196L549.4,196.1L551.2,196.8L552.8,196.9L556.6,194.9L557,193.7L557.1,192.1L558.2,191.2L560,192.3L560.1,193.8L558.4,196L558.8,197.2L558.2,199.4L559,200.4L560.8,199.7L561.9,200.3L562.9,202L564.1,202.5L563.9,203.8L563.2,204.5L560.8,204.5L558.8,205.9L557.6,207.9L556.4,207.8L554.8,209.5L554,209.5L553.4,209L552.9,209.3L552.4,210.9L553,212L550.8,213.3L549.5,213.1L547.9,213.4L547.2,213.2L546.5,214.6L545.6,215.6L544.4,216.3L544.2,217.4L544.7,217.9L546.9,217.7L547.4,218.7L547.2,219.8L546.6,221.3L547,222.3L549,221.6L549.9,222.4L549.7,223.3L548.8,224.2L549,225.8L549.7,226.1L549.1,227.3L547.8,227.5L546.5,228.9L544.5,229L542.8,231.3L543.2,235.4L542.4,237.8L541.3,238.9L540.3,239.4L539,240.6L539.4,242.4L538.3,244.7L537.7,245.1L535.7,244.8L533,243.2L530.9,242.1L530,243L528.4,243.9L527,244.3L525.4,244.3L524.3,245.8L522.7,245.9L521.7,244.9L520.5,244.3L519.4,244.2L517,244.7L514.1,245L512.1,246.3L508.4,247.7L508.4,249.5L506.4,251.3L504,252.1L502.1,253.6L501.4,253.7L498.7,250.2L497.7,249.8L496.7,249.8L492.9,251L490.7,248.8L489.1,247.6L485.9,247L484.2,247.4L482.6,247.1L480.1,245L477,246.4L475.5,246.1L475.9,244.5L477.6,243.6L478.3,241.8L478.8,241.5L478.4,240.5L476.4,239.8L474.8,240L472.7,239.4L473,238.9L472.4,236.1L470.9,236L472.4,235.7L473.2,234.3L474.1,233.7L473.8,233.2L474.9,232.9L474.9,232.5L476.4,231.2L478.2,231.5L478.5,230.7L479.9,230.3L480.6,229.7L485.4,229.3L484.9,227.5L484.2,227.2L483.9,225.9L483.2,225.1L483.2,224.1L482.4,223.7L482.8,222.4L483.3,222.4L483.4,220.9L482.2,219.4L482,217.3L484.2,217.9L485,217.2L486.4,217.8L486.8,217.1L488.2,217.1L488.2,215.3L487.3,215.2L486.6,214.3L486.6,213.6L487.6,212.7L487.2,212.3L487.2,210.8L485.8,211.3L484.7,211L484.8,211.9L483.6,212.8L482,213.2L481.1,214L478.9,214.1L478.7,213.1L477.8,213.1L477,212.4Z" },
    "P.217": { state: "SWK", shape: "M465.9,183.1L464.7,181.9L468,180.9L471.9,180.4L474.9,179.1L477.7,177.3L478.1,176.1L479.6,174.4L479.1,174.4L478.9,173.4L480.4,172.5L482.6,170.7L483.1,169.1L486.4,166.3L488.2,164.2L488.1,163.1L491.1,160L491,159.6L492.2,158.2L493,156.7L493,155.4L494.7,153.9L497.9,151.9L501.5,148.9L501.7,149.1L501.9,149.1L502.4,148.9L503.2,150.5L501.9,151.9L503.1,153.3L504.2,153L504.5,153.8L505.3,153.6L506.4,154.4L507.9,154L509,153.2L511,153.5L512.3,154.6L513.9,155.1L515.8,156.1L516.8,155.1L517.4,155.2L516.7,156.3L516.7,156.9L517.5,157.6L516.3,158.4L515.4,158.3L515.3,158.8L516.4,158.9L516.7,159.9L515.6,159.8L515.9,161.4L514.8,161.1L514.7,162.6L514.2,162.8L513.4,163.6L512.9,165L511.9,165.1L512.1,166.1L511.1,166.7L510.9,169.4L509.9,169L509.2,170L507.8,171.4L507.8,172.1L507,172.8L505.7,173.1L505.1,172L505.1,170.9L503.9,171.7L503.5,172.8L502.4,172.8L501.4,171.9L500.1,172.6L499.4,173.5L500.3,174.4L498.6,175.8L497.7,175.7L497.4,176.9L495.8,177.1L495.1,177.6L493.7,177.6L494.1,178.4L495.1,178.2L495.5,178.9L496,178.6L497,180.2L498.1,179.7L498.1,179.3L500.5,179L500.5,178.5L502.6,178.6L503,180.5L503.7,181.4L503.5,182.6L503.7,184.6L504.3,185.6L504,186.4L504.2,188.1L504,190.1L502.9,192.6L502.1,193.3L502,194L498.9,195.9L497.1,196.1L497.5,195.4L496.2,194.6L494.7,195.3L492.8,196.2L489.9,196.6L489.1,195.6L488.3,195.7L486.4,195L485.8,195.3L485.8,194.4L486.6,193.3L488.3,193.2L487,191.3L486.2,191.4L486.3,190.7L485.8,189.5L485,188.7L483.7,188.4L481.4,188.4L481,187.4L480.1,187.7L479.8,186.7L478.5,187L477.7,187.5L477,187.5L476.6,186.9L475.5,187.6L475.4,186.9L476,186.2L475.4,185.7L475.6,184.8L473.1,183.9L472.6,184.5L471.1,185L470.1,184.9L469.8,185.7L468.8,185.7L467.8,184.8L467.5,183.5L466.6,182.8Z" },
    "P.218": { state: "SWK", shape: "M501.9,149.1L501.5,148.9L502.9,147.7L507.1,143.2L508.2,141L511.9,136.5L513.7,134.1L514.2,133.1L515.1,132.2L515.7,132.8L516.4,132.4L518,133.2L518,133.8L516.7,133.7L517,135.4L518.1,135.9L517.6,136.8L517.8,137.4L516.5,138.1L516.2,139.2L514.3,141.1L515,141.8L515.8,143.6L515.5,144.9L516.4,145.9L516.7,147.7L516.5,148.9L517.4,148.9L517.6,149.9L518.8,149.4L519.1,150.3L517.9,150.8L517.4,155.2L516.8,155.1L515.8,156.1L513.9,155.1L512.3,154.6L511,153.5L509,153.2L507.9,154L506.4,154.4L505.3,153.6L504.5,153.8L504.2,153L503.1,153.3L501.9,151.9L503.2,150.5L502.4,148.9Z" },
    "P.219": { state: "SWK", shape: "M513.7,134.1L513.3,134.5L514.4,131.8L514,131.3L514.8,130L515.3,128.2L515.4,126.5L515.1,125.1L514.2,122.9L513.6,122.5L514.4,122L517.1,122.4L519.5,122.5L521.7,122.9L522.7,123.7L522.1,124.3L521.8,125.2L521.6,126L521.7,126.6L522.7,127.9L523.5,129.9L524.4,130.7L523.6,130.7L523.4,132L521.2,132.9L519.4,132.7L519.3,134.3L518.6,134.8L518.1,135.9L517,135.4L516.7,133.7L518,133.8L518,133.2L516.4,132.4L515.7,132.8L515.1,132.2L514.2,133.1Z" },
    "P.220": { state: "SWK", shape: "M514.2,162.8L514.7,162.6L514.8,161.1L515.9,161.4L515.6,159.8L516.7,159.9L516.4,158.9L515.3,158.8L515.4,158.3L516.3,158.4L517.5,157.6L516.7,156.9L516.7,156.3L517.4,155.2L516.8,155.1L517.4,155.2L517.9,150.8L519.1,150.3L518.8,149.4L517.6,149.9L517.4,148.9L516.5,148.9L516.7,147.7L516.4,145.9L515.5,144.9L515.8,143.6L515,141.8L514.3,141.1L516.2,139.2L516.5,138.1L517.8,137.4L517.6,136.8L518.1,135.9L518.6,134.8L519.3,134.3L519.4,132.7L521.2,132.9L523.4,132L523.6,130.7L524.4,130.7L523.5,129.9L523.5,128.5L522.6,127.2L521.7,126.6L521.8,125.2L522.7,123.7L523.6,124.6L524,124.4L526.2,125.9L528,129.8L527.7,130.8L528.6,131.7L527.9,134.1L528,135.1L529.4,135.4L530.4,135.1L531.9,135.4L532.9,134.5L533.2,136L534.3,138.9L535,139.7L535.5,139.6L536.8,140.4L537.2,142.2L538.3,143.6L539.3,143.5L539.9,144.3L539.3,145.1L540.9,145.2L542.4,144.5L543.9,143.3L545.7,141L547.1,139.5L547,139.1L549.3,139.6L551.5,139.7L552.8,140.3L553.4,140.9L554.2,140.9L554.9,140L555.7,140.5L556.7,140.3L557.6,140.7L559.6,142.9L561,144.3L561,145.5L561.6,146.9L562.6,148L565.1,149.7L565.6,151L566.6,151.1L568.9,152.8L571.3,151.9L572,152.9L573.4,151.5L574.2,150.2L573.6,149.1L574.6,148.1L575.8,148L576.3,148.5L576.9,149.5L578.5,150.4L578.3,151.7L577.3,154.9L577.2,156.4L576.8,158.5L577,160.6L578.1,162.5L578.4,164.8L579.8,167.1L578.6,168.4L577.7,166.9L576,169.3L575.7,171.4L575.3,171.9L574.9,175.6L575,177.1L576,177.6L576.2,178.4L574.5,180L574.3,182.4L573.2,183.5L572.6,183.2L571.7,183.5L570.5,184.7L569.6,185L567.5,185.1L566.8,183.8L565.8,182.7L564.1,185.7L562.7,186L561.9,186.8L560.5,187.6L560,189.4L559.3,190.4L557.5,191.7L557.1,192.1L557,193.7L556.6,194.9L552.8,196.9L551.2,196.8L549.4,196.1L545.5,196L544.1,195.8L542,193.6L541.7,191.8L541.1,191L538.9,189.6L536.7,189.5L535,187.5L535.1,186.3L532.8,186.2L532.3,185.5L531.2,182.2L529.7,181.6L529.1,181.9L528.3,181.2L527.6,179.6L526.5,179L526,178.1L526.5,177L527.9,178L528.4,177.5L527.9,176.4L526.1,173.9L524.3,171.9L522.5,170.5L520.6,172.2L517.5,172.3L517.6,170.9L518.4,170.1L518.3,169.5L517.1,169.4L516.6,170L515.4,170L514.3,168.8L514.6,168.1L516,167.3L515.6,166.7L516,166L515.5,164.5L514.8,164.3Z" },
    "P.221": { state: "SWK", shape: "M547,139.1L546.9,138.3L548.3,136.1L548.9,134.6L547.3,135.6L549.4,132.4L549.8,131L549.8,128.8L548.4,128.9L547.9,128.5L547.5,127.5L547.3,122.3L546.7,120.6L546.8,119.1L545.8,118.2L545.8,117L547.8,116.3L548.5,114.7L549,114.2L550.3,113.7L553.5,113.8L554.2,112L554,111.5L555,110.7L555.2,110.9L555.3,113.2L556.4,114.5L555.5,116.3L556.3,121.2L557.3,123.3L558.1,126.6L558.4,128.7L558.2,130.4L559.4,130.9L560.3,130.5L562.8,131.4L563.7,131.1L564.5,132.3L566,132.2L566.1,132.9L567.2,134L566,135.2L565.8,136.1L567.1,137.3L568.9,138.4L569.1,138L570.5,138.2L570.8,137.9L572.3,138.9L573.1,140.7L573.6,140.9L574.2,142.3L573.6,143.3L573.2,145.2L574.3,145.4L573.9,145.9L574.2,147.8L574.6,148.1L573.6,149.1L574.2,150.2L573.4,151.5L572,152.9L571.3,151.9L568.9,152.8L566.6,151.1L565.6,151L565.1,149.7L562.6,148L561.6,146.9L561,145.5L561,144.3L559.6,142.9L557.6,140.7L556.7,140.3L555.7,140.5L554.9,140L554.2,140.9L553.4,140.9L552.8,140.3L551.5,139.7L549.3,139.6Z" },
    "P.222": { state: "SWK", shape: "M567.2,134L568.4,132.7L568.6,131.9L567.4,130.4L566.6,130L565.3,128.3L565.3,125.5L564.9,125.5L565.1,123.8L565.7,122.9L565.6,121L564.5,120L565.1,118.6L564.1,118.3L564.6,117L563.5,115.8L563.7,114L562.4,113L561.8,111.6L560.3,111.2L560.8,110.8L560.5,109.9L562.1,109.1L561.6,107.7L563.2,107.8L564,109.3L567.4,110.5L569.5,109.9L570.3,108.7L570.5,107.5L572,107.1L572.2,107.5L574.1,107.8L576.9,106.7L577.8,106.8L578.7,107.7L578.8,109.2L579.3,110.1L579.4,111.4L580,112.2L580.1,114.8L579.4,115.4L578.5,117L578.2,118.3L576.4,120.5L575.9,121.5L576.1,122.5L576.6,123.1L577,124.9L577,126L576.4,126.5L577.7,129L577.6,131.1L578.7,132.1L579.3,131.6L580.6,132.5L580.8,133.6L579.5,136.1L579.7,137.7L579.2,138.9L580,139.9L579.9,140.6L581,141.1L580.2,143.7L579.5,146.4L578.4,147.7L577.2,147.5L576.3,148.5L575.8,148L574.6,148.1L574.2,147.8L573.9,145.9L574.3,145.4L573.2,145.2L573.6,143.3L574.2,142.3L573.6,140.9L573.1,140.7L572.3,138.9L570.8,137.9L570.5,138.2L569.1,138L568.9,138.4L567.1,137.3L565.8,136.1L566,135.2Z" }
  },
  // The state borders
  states: {
    PLS: "M75.8,60.1L75.2,63.2L71,66.7L65.8,72.5L63.7,74.3L61,79L58,74.8L56.7,69.7L55.5,65.5L55.6,65.5L56.3,65L58.8,60.4L58.2,54.1L58.2,54L58.3,54L59.8,53.6L60.6,51L59.2,49.1L60.1,46.6L59.8,43.1L61.9,40.6L62,40.6L64.5,43.5L66.8,42L67.1,43.3L69.3,42.2L69.8,44.4L71.6,46.4L72.2,48.6L71.6,51.6L73.8,53.4L76,56L76,57.1Z",
    KDH: "M74.6,135.3L73,134L73.4,129.7L72.7,128.1L75.5,127L77.8,128.6L78.6,130.6L80.6,130.4L81.8,129.3L79.6,128.9L78.8,129.6L76.1,125.4L74.4,125.3L74.4,123.4L75.5,118.2L74.5,111.3L74.2,102.6L72.6,97.7L71.1,95.1L69,92.8L66.7,85.8L63.9,81.4L61,79L60.9,79L60.9,78.9L61,78.9L63.7,74.3L65.8,72.5L71,66.6L75.2,63.2L75.8,60.1L76,57.1L75.9,56L80.3,57L84.9,57L85.7,59.5L88.8,60.4L91.5,59.9L94.9,62.3L94.5,62.9L96.8,62.6L98.2,63.7L100.4,63.4L102.6,61.1L106.1,58.9L106.1,59L105.9,63L109.5,62.4L111.9,64.2L112.1,68.8L112.8,71.4L114.5,75.1L113.7,75.9L114.7,81L115.5,81.1L116.1,79.1L118.9,80.9L121,79.2L123.1,80L124.8,76.4L127.7,79.8L129.3,80.1L134.2,79.4L136.4,81.2L137.2,84.1L136.1,85.7L132.9,88.3L133.5,89.3L137.6,91.5L136.2,92.7L134.9,95.9L135.8,96.3L135.5,98.6L135.4,98.6L134.3,99.3L136.3,101.9L136.3,102L134.8,103.3L133.8,106.9L132.5,106.4L129.8,107.1L128.3,109.3L127.8,113.7L125.9,116.2L125.1,118.5L124.4,121.4L125.5,124.1L123.6,128.2L122.2,129.8L121.9,137L121.1,139.8L119.1,142.6L115.8,142.8L115.9,146.3L115.9,146.6L115.2,152.6L115.2,152.7L111.4,155.8L109.9,156.4L109.8,156.4L105.8,156.1L104.7,159.8L102.9,161.3L101.9,163.2L101.9,163.3L98.8,167L95.9,169.9L93,172.1L92.4,174.3L92.4,174.4L90.3,175.5L89.8,173.9L88.1,175L86.9,174.2L85.7,171L85.9,170.3L90.1,170.7L90,166.4L88.9,158.6L88.3,152.5L88.3,151.3L88.4,146.9L88.7,141.5L88.5,136.8L85.1,135.2L85,135.9L78.8,135.5L75.8,134ZM31.1,77.1L31.2,77.1L30.3,82.7L30.8,84.9L29.4,86.4L28,85.8L26.6,82.7L28,81L28.3,78.9ZM32.9,80.8L32.4,82.1L30.7,82.4L30.7,82.3L31.5,79.4L31.6,79.4ZM31.8,63.1L33.3,66.4L35.8,66L36.4,68.4L35.5,69.8L37.8,74.7L35,74.8L34.5,78.9L34.4,78.9L32.2,76.2L29.9,75.6L27.3,77.9L25.5,77.9L23.5,79.7L22,72.8L16.1,70.6L16.1,65.3L27.1,66.6L30.3,62.5Z",
    KTN: "M157.8,214.2L155.4,209.8L153.8,208.4L153.8,208.3L154.8,206.4L158.7,206L157.9,202.4L159.8,202.1L159.7,201L161.1,198.2L160,196.3L160.9,194.6L163.7,194.3L163.7,189.9L163.1,186.2L161.9,184L164.2,182.2L163.8,181.5L164.9,180.2L165.5,176.4L167,175.3L166.6,170L167.6,167.5L168.9,166.2L169.1,163.4L170.1,162.4L169.9,160.6L171.8,161L172.1,159.4L174,158.7L174.4,155.4L177.9,153.6L180.3,154.3L181.8,155.6L184.3,155.1L187.3,153.5L188.6,151.8L187.5,149.9L187.5,149.6L187.6,144.4L188.5,143.1L187.7,140.5L186.7,141.6L186,140.2L184.2,141.4L180.8,139.5L182.3,137.5L183.4,134.2L180.7,132.1L181.6,127.4L181.6,127.3L183.8,124.6L183.9,120L183.9,119.9L185.6,119.1L185.4,117.8L187.3,118.2L188.5,117.3L193.9,122.3L194.2,119.9L195.5,117.5L197.2,117.4L198.8,116.1L199.7,114.1L203.9,112.1L205.2,110.3L204.1,107.4L204.2,107.4L204.7,106.9L202.8,106.1L203.8,102L206.4,99.7L206.1,98.4L210.7,94.8L213.2,93.3L215.7,89.9L215.8,88.1L215.4,85.6L215.8,81.7L217.1,81.1L215.4,79L219.5,82.3L221.7,83.5L227.1,84.5L228.5,86.2L227.5,88.2L226.7,93L226.9,94.1L226.9,93.2L228.1,88.4L228.9,86.5L228.1,82.5L233.7,84.8L236.4,86.8L239.6,93.6L241.9,97.7L245.6,103.3L247.5,106.8L250.5,111.1L252.5,112.8L243.6,121.5L241.2,124.7L239.2,126.3L240.1,127L240.2,130.6L241.3,131.8L240.9,135L241.7,137.8L240.3,139.6L240.2,143.6L241.4,146L240.1,147.2L240,148.8L241.9,149.8L244.3,153.3L243.3,153.7L243.6,156L242.6,157.9L242.5,164.1L242.9,166.1L242.3,167.8L246,168.7L248.1,171.5L250.4,172.3L251.4,173.7L249.1,176.6L250.7,180.5L249.1,182.1L249.6,184.5L251,185.9L250.2,186.6L250.3,189.3L249.6,190.6L252.2,190.4L255,191.1L256.6,193.1L257.9,193.1L261.4,195.2L260.8,197L262.6,200.6L262.1,202.2L258.5,200.8L257.3,201.6L257.7,207.6L256.9,208.4L254.8,208L253.1,206.5L251.5,209.1L249.2,209.9L245.7,207.4L244.8,206.1L238.4,206.6L238.2,209.7L236.3,212L234.3,212.5L230.5,210.5L227.3,211.9L227.5,212.8L225.9,212.9L222.8,210.8L222.8,209.1L219,205.8L218,202.3L216.2,202.6L213.2,204.5L212,203.1L209.6,203.3L208.6,202.2L207.1,203.3L204.9,202.2L204.6,206.5L203.6,210.4L201,214.7L199.6,213.7L199.2,209.5L195.9,208.3L195.4,206.1L193.7,205.2L194.2,203L190.3,202.6L190,207.6L190.3,210.5L189.6,213.6L182.2,216.1L181.2,218.2L178.2,220L175.6,219.1L173.8,217.6L172,217.2L170,214.5L166.5,215.5L166.2,217.6L164.1,217.3L164,217.3L164,217.2L160,214Z",
    TRG: "M242.6,157.9L243.6,156L243.3,153.7L244.3,153.3L241.9,149.8L240,148.9L240.1,147.2L241.4,146L240.2,143.6L240.3,139.6L241.7,137.8L240.9,135L241.3,131.8L240.2,130.6L240,127L239.2,126.3L241.2,124.7L243.6,121.5L252.5,112.8L254.1,114L254.6,115.8L255.9,115.1L261.5,119.1L264.4,122.5L266,125.4L267,124.9L273.9,130L277.8,134L283.8,137.9L288.5,138.4L292.3,141.9L295.7,145.9L298.4,148.2L300.6,150.9L302,154L298.8,155L297.9,156.7L297.5,158.9L294.3,160.1L294.2,161.2L298.4,159.1L298.3,157.4L299.8,155.9L301.1,156.1L302.3,154.6L305.4,159.2L305.6,161.3L307.5,165.7L310.9,169.8L313.2,173.3L313.3,175.1L315.1,178.9L316,179.8L320.5,188.6L323.8,192.8L326,197.2L326.9,200L325.9,202.5L328,207.4L328.1,210.4L327.2,211.5L328.8,216.4L329.9,220.6L328.3,222L327.8,225L329.2,229.6L328.9,232.7L331.1,236.1L331.7,238.4L330.6,240.5L330.3,242.9L329,244.5L326.9,243.8L327.4,244.9L327.6,249.7L325.3,250.2L319.1,250.3L317.4,249.9L318.2,254.7L316.4,256.2L316.1,259.4L317.4,260.7L318.2,263.3L318.1,266.4L318.7,270.4L316.3,272.3L317.4,274.7L316.8,275.8L315,272.7L312.4,268.9L311.1,264.9L309.7,264.2L308.3,264.9L307.9,262.9L304.4,263.2L300.5,258.8L297.1,258L296.7,256.4L292.4,256.1L291.4,255L285.2,257.7L283.1,256.2L282.1,254.2L284.5,252.8L284,247.5L285.6,245.4L285.1,242.9L286.7,242.3L287.5,239.3L289.1,237.9L289.2,237.9L291.5,238.4L291.4,234.4L293,232.8L291.5,231L291.8,229.6L289.9,228.3L288.6,225.8L287,227.1L282,226.8L281.9,226.8L278.3,224L278.3,223.9L278.2,223.9L278.3,221.3L277.3,220.3L278.5,218L279.9,219.2L280.5,217.6L279.4,215.8L281.3,215.4L279.9,213.8L280.2,212.3L277.9,209.2L271.7,209.8L270.6,208.8L268.1,208.7L266,206.5L264.5,206.6L264.5,206.5L262.1,202.2L262.1,202.1L262.6,200.6L260.8,197L261.4,195.2L257.9,193.1L256.6,193.1L255,191.1L252.2,190.4L249.5,190.6L250.3,189.3L250.1,186.6L251,185.9L249.5,184.5L249.1,182.1L250.7,180.5L249.1,176.6L251.4,173.7L250.4,172.3L248.1,171.5L248,171.5L246,168.8L242.3,167.8L242.9,166.1L242.5,164.1ZM292.8,120.9L292.7,120.9L291.6,119.6L290.9,116.7L291.5,114.4L294.3,117.6ZM272.7,107.1L272.7,108.9L271.3,109.6L269.7,108.1L270.7,107.4L270.9,105.1ZM269.1,108.5L268.1,107.2L268.1,107.1L269.8,104.7L269.9,104.7ZM318.3,163.3L318,161.8L319.5,160.7L319.6,160.7L321,164L321,164.1Z",
    PNG: "M70.7,153L68.2,160.6L66,158.9L64.2,158.4L62.2,159L59.9,158.5L61.4,156.4L60.7,151.8L61.4,147.8L59.8,146.5L59.7,143.5L62.1,144.4L64.7,144L66.1,142.6L70.8,144.3L71.2,146.8L73.2,147.5L72,149L71,150.9ZM75.4,150.5L75,149.4L76.1,145.5L75.7,141.4L75.1,136.9L73.2,135.4L74.6,135.3L75.8,134L78.8,135.5L85,135.9L85,135.2L85.1,135.2L88.5,136.7L88.7,141.5L88.4,146.9L88.3,151.3L88.4,152.5L88.9,158.6L90,166.4L90.1,170.7L85.9,170.3L85.7,171L78.2,171.8L79,168.9L80.1,168.2L79.6,166L80.9,164.9L79.9,164.2L78.6,160.4L79.7,159L78.1,155.9L78.8,154.1L76.7,153Z",
    PRK: "M123.2,281.8L124.9,280.1L124.2,278.7L122.3,278.5L122.2,278.5L121.1,275.1L117.4,276.1L112.9,276.4L110.1,276.2L108.1,277.2L103.5,275.4L101.9,271.3L102,266.8L102,266.7L103.3,264.1L105.8,265.5L109.2,265.3L113.1,262.1L114.5,261.9L114.6,261.9L114.4,267L115.4,268.2L119.3,268.1L117.8,267.6L115.9,265.3L115.7,262.2L114.1,260.8L111.2,261.3L108.3,263.9L107.2,262.8L107.5,260.4L107,257.1L104.3,255.2L101.3,251.5L99,250.7L94.7,251L93.7,249.2L94.1,246.9L92.8,245L95.7,245.7L97.6,245L98.7,243.5L98.2,241.9L97.3,244L95.4,244.7L93.2,243.5L92.6,240.5L91.2,237.2L92.6,232.4L92.9,229.3L92.9,229.2L94.7,229.7L95,221.8L96.3,220.4L98.4,217.9L98.9,214.6L95.6,211.7L95.6,211.6L98.8,208.9L99.2,203.9L98.1,202.3L96.2,201.8L96.6,199.4L92.7,198.9L91.2,199.3L89.7,198.3L89.8,194.8L89.8,194.7L91.8,194.1L89.9,193.5L89.5,191.9L87.3,192.2L86.5,189.3L81.7,187.9L79.7,185.9L79.5,182.3L80,181L78.9,181.9L75.7,178.4L75.8,176.5L78.2,171.8L85.7,171L86.9,174.2L88.1,175L89.8,173.9L90.3,175.5L92.4,174.3L93,172.1L95.8,169.9L98.8,167L101.9,163.2L102.8,161.3L104.7,159.8L105.8,156.1L109.8,156.4L111.4,155.8L115.2,152.6L115.9,146.6L115.9,146.3L115.8,142.8L119.1,142.6L121.1,139.8L121.8,137L122.2,129.8L123.6,128.2L125.5,124.1L124.4,121.5L124.4,121.4L125.1,118.5L127.2,118.3L129.6,121.5L131.8,121.3L136.8,127.3L138.1,132.1L141.4,129.2L144.1,128.5L144.7,125.9L146.6,125.6L148.3,123.4L147.5,120L148.4,116.7L150.9,115.3L152.8,116.4L154.8,116L157.4,114L159.4,110.6L165.6,111L169.6,108.5L170.5,107.4L174.1,105.8L174.1,105.9L177,107.5L178.1,110.2L181.3,111.1L180.5,115.4L181.9,118L183.9,120L183.9,124.6L181.6,127.4L180.7,132.1L183.4,134.2L182.4,137.5L182.3,137.5L180.8,139.5L184.2,141.3L186,140.2L186.7,141.5L187.7,140.5L188.5,143.1L187.6,144.4L187.6,149.6L187.5,149.9L188.6,151.8L187.3,153.5L184.3,155.2L181.8,155.6L180.3,154.3L177.9,153.6L174.4,155.4L174,158.7L172.1,159.4L171.8,161L169.9,160.6L170.1,162.4L169.1,163.4L168.9,166.2L167.6,167.5L166.7,170L167,175.3L165.5,176.5L164.9,180.2L163.8,181.5L164.3,182.2L161.9,184L163.1,186.2L163.7,189.9L163.7,194.4L160.9,194.7L160,196.3L161.1,198.2L159.7,201L159.8,202.1L157.9,202.4L158.7,206L154.8,206.5L153.8,208.3L155.5,209.8L157.8,214.2L155.6,215.9L155.7,218.8L157.6,221.9L156.3,223.3L154.4,228.8L155.4,231.3L158,230.9L162.5,232.7L161.4,235.9L163,237L163.1,241.1L164.5,243.5L164.1,246.1L167.6,247.2L168.2,248.4L167.5,250L168.1,252.8L169.7,254.3L173.4,256.2L174.1,258.4L172.9,263L174.1,266.1L174,271L176.2,274.2L175.2,280.9L176.6,282.2L173.4,287.4L171,289L170.6,291.1L169.3,291.7L164.2,288L160.8,284.4L157.9,283.2L157.5,281.8L155.4,281.1L153.3,282.6L153.1,284.9L154.5,287.5L154.2,290L150.6,291.6L148.4,292L146.9,290.7L145.8,287.3L144.6,288.1L141.1,287.8L137.9,286.2L137.1,284.5L135.2,286.3L133,286.5L132.5,284.7L134.7,284.3L133.7,282.8L131.5,284.9L130.9,282.3L128.5,282.4L128.4,280.3L125.5,280.9L124.2,283.5L124.1,283.5ZM88.3,241L89,243L91,244.1L91.7,248.1L90.2,249.3L88,245.8L87.4,241.4ZM98.7,214.6L97.6,216.1L97.9,217.8L97.9,217.9L95.1,218.7L93.6,215.8L92,214.3L92,214.2L93.8,211.7L93.9,211.7L95.4,211.6ZM97.8,202.3L99,203.9L98.5,207.9L92.7,210L91.3,208.2L92,204.8L91.5,202.9L92.4,201.8L95.9,201.7Z",
    PHG: "M247.1,345L241,336.9L232.4,334.7L223,332.1L220.9,329.9L215.4,331.4L214.6,332.7L213.1,332.2L212.6,328.5L211.4,327.4L209.2,327.7L206.6,326.2L205.9,323.2L203.1,322L202.2,324L200.5,324.6L196.9,323.8L194.2,322.2L190.9,318.3L190.5,315.8L190,313.6L191.3,311.7L191.2,310.1L189.2,305.9L189.5,304.6L192.9,300.4L192.9,296L189,290.2L186.4,287.9L181.9,286.5L178.4,284.4L176.6,282.2L175.2,280.9L176.2,274.2L174,271L174.1,266.1L172.9,263L174.1,258.4L173.3,256.2L169.7,254.3L168.1,252.8L167.5,250L168.2,248.4L167.6,247.2L164.1,246.1L164.5,243.5L163.1,241.1L162.9,237L161.3,235.9L162.5,232.7L158,230.9L155.4,231.3L154.4,228.8L156.3,223.3L157.5,221.9L155.7,218.8L155.6,215.9L157.8,214.2L160,214L164.1,217.2L166.2,217.6L166.5,215.5L170,214.5L172.1,217.2L173.9,217.6L175.6,219.1L178.2,220L181.2,218.2L182.2,216L189.6,213.6L190.3,210.5L190,207.6L190.2,202.6L190.3,202.6L194.2,203L193.7,205.2L195.4,206.1L196,208.3L199.2,209.5L199.6,213.7L201,214.7L203.5,210.4L204.6,206.5L204.9,202.2L207.1,203.3L208.6,202.2L209.6,203.3L212,203L213.2,204.5L216.2,202.5L218,202.3L219,205.8L222.8,209.1L222.8,210.8L225.9,212.8L227.4,212.7L227.3,211.9L230.5,210.4L234.3,212.5L236.3,212L238.2,209.7L238.3,206.6L238.4,206.6L244.8,206.1L244.9,206.1L245.8,207.3L249.2,209.9L251.5,209.1L253.1,206.5L254.8,208L256.9,208.4L257.7,207.6L257.3,201.6L258.5,200.7L262.1,202.1L264.5,206.5L266,206.5L268.1,208.7L270.6,208.8L271.7,209.8L277.9,209.2L280.2,212.3L280,213.7L281.3,215.4L279.4,215.8L280.6,217.6L279.9,219.2L278.5,218L277.3,220.3L278.3,221.3L278.3,223.9L282,226.8L287,227L288.6,225.8L288.6,225.7L288.6,225.8L290,228.3L291.8,229.6L291.5,231L293,232.8L291.4,234.4L291.5,238.4L291.5,238.5L289.2,237.9L287.6,239.3L286.7,242.3L285.1,242.9L285.6,245.4L284,247.5L284.5,252.8L282.1,254.2L283.1,256.1L285.2,257.7L291.4,255L292.4,256L296.7,256.4L297.1,258L300.6,258.8L304.4,263.2L307.9,262.8L308.3,264.9L309.7,264.2L311.1,264.9L312.4,268.9L315,272.7L316.8,275.8L317.4,274.7L316.3,272.3L318.7,270.4L318.1,266.4L318.2,263.3L317.4,260.7L316.1,259.4L316,259.4L316.4,256.2L316.4,256.1L318.2,254.7L317.4,249.9L319.1,250.3L325.3,250.2L324.7,254.1L324.7,254.2L322.7,254.2L323.2,255.5L323.6,260.7L325.7,264.9L327.4,267L324.4,267L321.6,269.4L321.5,276.1L322.2,279.2L321.9,280.4L319.2,280L317.8,283.5L318,285.7L319.2,289.4L324,296.8L329.6,302.6L326.7,304.4L324.5,304.8L322.3,302.4L319.9,301.7L319.9,301.6L319.8,299.7L318.6,299.7L316.8,302.2L313,300.7L315.5,302.7L318,302.5L319.1,300.3L320,302.7L322.4,303.8L323.5,305.7L329.7,304.3L328.2,309.9L326.4,312.7L325.3,317L326.1,318.4L327.5,326.3L327.4,332.1L328,333.5L328,337.8L326.6,341.9L325.9,350.2L326.2,352.8L330.6,359.9L330.4,362.4L332.3,362.1L334.6,365.4L338.1,368.7L343.5,373L343,373.9L340.5,373.7L340.1,374.7L340.7,375.2L341.8,378.1L339.1,382.7L339.1,384.7L341.6,384.4L341.7,384.4L341.2,385.6L342.8,388L341.4,390.4L330.4,385L328,382.6L325.4,382.3L320.8,379.8L318.5,380L315,381.1L303.4,385.8L295.4,382.2L288.3,379.1L281.9,371.8L273.6,362.3L272.8,362.1L266.4,360.2L265.5,356.3L264.5,354.7L263.1,355.3ZM391.5,360.2L391.3,362.9L392.8,364L392.3,368.5L387.3,369L384.7,366.4L384,363.6L384.8,361.8L387.7,359.9L387.8,358L386.8,357.5L387.3,354.3L389.1,353.9L390.6,359.1Z",
    SGR: "M161.9,349.4L162,349.4L161.9,349.4L160,351L159.8,351.9L161.1,352.7L160,354.9L161.3,356.5L161.6,355L162.9,355.2L162.8,357.1L161.3,357.6L160.1,359.4L160,361.4L158.7,362.3L154.7,361.4L150.3,359.6L149.9,356.4L152.7,354L155,355L155.1,352.8L156,354.3L157.9,354.1L160.1,349ZM150.9,354.9L150.6,355.1L150,355.6L149.4,356.1L148.9,356.2L148.5,355.4L151,351L154.3,347.4L154.6,346.8L155.1,346L155.6,345.2L155,340.1L152.4,336.3L152.5,333.2L151.6,332L151,326.5L151.4,325.1L148.7,320.9L146.7,319.6L147,318.6L146.3,317.2L144.8,317.1L141,315.3L138.5,312.8L134.7,307.1L132.9,304.9L130.7,299.6L128.7,296L123,292L118.4,287.3L113.2,282.9L110.6,282L110.3,281.1L111.5,278L112.6,277.3L117.4,276.7L120.6,275.7L121.5,278.7L124.3,280L123.2,281.8L124.2,283.5L125.5,280.9L128.4,280.2L128.4,280.3L128.5,282.4L130.9,282.2L131.5,284.9L133.7,282.8L134.7,284.3L132.5,284.7L133,286.5L135.2,286.3L137.1,284.5L137.9,286.2L141.1,287.7L144.6,288.1L145.8,287.3L146.9,290.7L148.4,292L150.6,291.6L154.2,290L154.5,287.5L153.1,284.9L153.3,282.6L155.4,281L157.5,281.8L157.9,283.2L160.8,284.4L164.2,288L169.3,291.6L170.6,291.1L171,289L173.4,287.4L176.6,282.2L178.4,284.4L181.9,286.5L186.4,287.9L189,290.2L192.9,296L193,300.4L189.5,304.6L189.2,305.9L191.3,310.1L191.3,311.7L190.1,313.6L190.5,315.8L190.9,318.3L194.2,322.2L196.9,323.8L200.5,324.6L202.3,325.5L202.4,325.5L203.9,327.9L204.1,331.2L205.3,335.5L204.6,338L206.1,344.2L203.5,345.5L202.5,349.2L199.2,357.6L191.3,357.2L188.1,357.1L189.2,369.7L188.8,372.6L186.4,375.5L186.3,377.7L186.3,377.8L184.7,378.4L184.9,379.6L184.8,379.6L182.8,378.4L177.2,376.8L172.4,374.9L165.3,371.4L163.3,368.3L162.3,366.2L159.7,362.9L160.6,359.2L163.1,357.5L163.2,354.6L161.5,354.3L161.7,352.9L160.1,351.4L161.1,350.6L162.3,349.2L161.2,348.3L159.6,348.9L157.5,353.8L156.3,353.8L156,351.8L157.5,348.7L158.9,347.4L158,347.4L157.1,348.2L156,350.2L155.9,350.7L155.6,351.4L155,352L154.2,353.3L154.8,354.4L154.7,354.4L154.2,354.6L152.4,353.5L152.1,353.7ZM186.6,342.2L188.2,341L187.9,340L188.5,338.2L187.2,336.1L188.3,333.9L188.3,333.7L186.9,332.6L188.8,332L188.2,330.1L188,330.1L187.7,328.1L186.6,327.6L185.4,329.3L185.3,329.3L183.9,328.3L181.9,328.1L181.3,326.8L180.6,327.3L179.7,327.7L178.4,329.6L177.6,330.6L177.3,334.2L178.3,336L179.7,336.2L180.9,337.4L181.2,339.6L181.2,339.7L179.7,340.9L180.1,341L181.5,343.4L183,343L184.6,342.7L186.6,343.6ZM181.8,353L180.8,354.9L181.3,356.5L182.8,356.3L184.1,354.9L184.7,352.5L186.7,352.5L186.7,350.5L184.3,349.7L184.7,348.4L181.5,349.2ZM147.3,349.9L147.5,353.1L146.3,354.7L145.4,353.9L145.4,353.8L146.1,350ZM148.2,353.8L148.2,350.6L151.2,348.8L150.3,351.2ZM151.2,342.1L153.4,341.8L154.2,343.3L153.9,345.6L152.1,347.4L148.5,349.8L147.8,348.7ZM147.6,341.7L149,342.3L147.2,347.1L146.3,347.1L145.1,344.3L145.2,344.3Z",
    KUL: "M183,343L181.5,343.4L180.1,341L179.7,340.9L181.1,339.6L180.8,337.4L179.7,336.3L178.3,336L177.2,334.3L177.6,330.6L178.4,329.6L179.7,327.7L180.6,327.3L181.3,326.8L181.9,328.1L183.9,328.2L185.3,329.3L186.6,327.6L187.7,328.1L188,330.1L188.2,330.1L188.8,332L186.9,332.6L188.3,333.6L188.3,333.7L188.3,333.9L187.2,336.1L188.5,338.2L187.9,340L188.2,341L186.6,342.2L186.7,343.6L186.6,343.6L184.6,342.7Z",
    PJY: "M181.8,353L181.5,349.2L184.7,348.4L184.3,349.7L186.7,350.5L186.7,352.5L184.7,352.5L184.2,354.9L182.8,356.3L181.3,356.5L181.2,356.5L180.8,354.9Z",
    NSN: "M225.6,389L223.2,387.5L220.4,390.9L220.3,390.9L218.7,390.5L216.1,391.7L214,390.9L212.7,393.8L211,392.6L209.4,394.7L206.6,396.3L206.5,396.3L202.2,393.7L196.8,394.3L196.2,389.6L194.5,386.5L191.7,385L191.4,381L188.2,378.8L184.9,379.6L184.8,379.6L184.7,378.4L186.3,377.7L186.3,375.5L188.8,372.6L189.2,369.7L188.1,357.1L191.3,357.2L199.2,357.5L202.5,349.2L203.5,345.5L206.1,344.2L204.6,338L204.6,337.9L205.3,335.5L204.1,331.2L203.9,327.9L202.3,325.6L200.5,324.6L202.2,324L203,322L203.1,322L205.9,323.2L206.6,326.2L209.2,327.7L211.4,327.4L212.6,328.5L213.1,332.2L214.6,332.6L215.4,331.4L220.9,329.9L223.1,332.1L232.4,334.6L241,336.9L247.1,345L263.1,355.2L264.5,354.7L265.5,356.3L266.4,360.2L260.7,375.3L260.1,377L261.1,378.4L260.5,380.1L258.4,382L259.6,385.9L258.5,386.9L258.9,388.7L257.5,391.5L257.5,394.2L253.9,393.6L244,390.5L244.1,389.8L238.6,387.9L231.4,390.8L227.7,390.2L225.8,389.1Z",
    MLK: "M231.6,414L226.5,411.5L223.5,410.4L221.8,410.4L218.5,406.3L216.4,404.8L213.9,400.9L209.5,398.5L206.2,397.9L206.5,396.3L209.4,394.6L211,392.6L212.7,393.8L214,390.9L216.1,391.7L218.7,390.5L220.3,390.9L223.2,387.4L225.6,389L225.8,389.1L227.7,390.1L231.4,390.8L238.6,387.9L244.1,389.8L244,390.5L253.9,393.5L257.5,394.2L253.9,394.8L253.2,397.8L251.8,399.3L249.4,408.3L249.7,410.2L249.6,410.2L248.1,411.8L248.5,413.9L252.5,415.2L253.1,417.1L251.5,419L250.1,418.3L249.3,419.8L245.2,419.2L242.6,418.1L239.3,417.8L239.2,417.8L236.5,415.6Z",
    JHR: "M322.6,468L320.3,466L320.3,465.9L317,462.2L313.6,459.5L307.4,458L304.4,456.6L299.7,453.1L292.4,449.8L290,449.7L289.9,449.7L287.3,447.6L282.9,446.4L283.1,443.1L281.6,443.4L277.5,440.6L272.4,438.9L269.8,438.5L266.4,440L261.4,432.6L254.5,426.1L255.3,424.8L255,424.1L249.3,419.8L249.3,419.7L250.1,418.3L251.5,419L253.1,417.1L252.5,415.3L248.5,413.9L248.1,411.8L249.6,410.2L249.4,408.3L251.8,399.3L253.1,397.8L253.9,394.8L253.9,394.7L257.5,394.2L257.5,391.5L258.9,388.7L258.5,386.9L259.6,385.9L258.4,382L260.5,380.1L261.1,378.4L260.1,377L260.7,375.3L266.4,360.2L272.8,362.1L273.6,362.3L281.9,371.8L288.3,379.1L295.4,382.2L303.4,385.8L315,381.1L318.4,380L320.8,379.8L325.4,382.3L328,382.5L330.4,385L341.4,390.4L342.8,388L341.2,385.6L341.6,384.4L339.1,384.7L339.1,382.7L341.8,378.1L340.7,375.2L346.3,374L346.4,374L351.3,376.4L353.9,375.2L354.3,377.6L358.4,380.2L359.6,385.3L360.5,386.8L359.1,387.2L359.5,390.5L363.1,394.8L363.4,396.2L369.1,400.6L368.2,401.3L371.1,406.3L371,406.3L368.8,405.8L369.7,408.7L371,410.4L375.5,420.2L377.4,423L378.3,425.5L380.2,426.7L383.5,432.8L384.1,434.8L382.9,436.7L383.7,440.5L385.5,441.3L386,440.3L387,442.8L389.6,447.1L389.7,449.1L391.5,452L391.2,453.3L393.8,457L394,459.3L395.9,460.7L395.4,464.7L397.6,468L396.4,469.9L398.3,474.6L398.2,474.6L397.1,474.7L396.8,480.2L394.5,479.8L392.8,481.5L390.8,482.3L389.3,481.5L385.2,481.8L383.9,480.6L381.2,479.7L383.9,476.4L382.7,477.1L382.7,477L381.5,475L378.2,472.9L379.4,471.5L379.3,469L379.3,468.9L384.6,466.1L378.6,467.8L377.4,469.6L376.5,465.9L376.7,464.5L374.9,461.7L372.8,460.1L372,457.1L368.8,456.5L371.4,458.1L370.3,459.5L371.2,461.5L374.5,464L373.9,467.4L374.7,469L374.5,473.8L371.4,475.1L366.9,474.6L364.5,474L362.9,471.9L358.7,470.5L356.8,470.4L355.3,472.5L354,473L351.3,472L348.8,473.2L347.3,474L345.2,476.9L343.8,480.1L341.6,482.1L338.9,482.2L337,480.8L336.2,478.7L336.6,475L335.9,479.5L336.9,482.4L336.9,482.5L335.4,484L334.4,486.5L332.2,484.6L328.8,484.1L325.9,477.7L323.6,470.7Z",
    LBN: "M564.1,90.9L563.8,92.6L564.1,93.7L564.9,94.9L564.5,95.5L563.5,95.2L564,96.1L563.8,96.7L563.1,95.6L562,95.3L560.8,96.5L561.1,94.6L562.5,92.4L563.3,91.3Z",
    SBH: "M572.2,107.5L572.3,105.9L574.4,105.1L575.2,103.7L575.9,103.1L576,101L576.7,99L576.8,99L577.6,99.2L577.3,98.2L577.9,97.6L576.9,97.4L576.8,98.2L576,98.8L575.9,98.3L574.7,98.6L574.6,98.2L573.6,98.2L571.7,96.8L571.1,96.1L571.5,95.7L570.5,95.6L569.2,93.6L568.8,94.6L568.7,94.6L567.7,94.6L568.4,93.7L568.8,92.4L568.6,91.2L569.3,90.2L571,89.6L572.9,87.3L575.6,85.2L576.2,84.3L577.4,81.9L578.4,82L577.9,83.9L578.7,84.6L580.1,85.2L582.7,85.5L585.2,85.4L586.6,84.8L588.4,83.5L588.9,81.9L588.9,80.8L589.4,78.8L589.4,77L592.5,75.6L593.4,74.9L593.6,74.2L594.4,73.9L594.9,73.1L594.6,71L595,70.3L594.9,68.9L596,68.7L595.9,68.8L596,68.7L596.7,67.2L597.4,67.3L597.7,65.2L598.3,64.9L598.5,63.8L597.9,63.3L597.4,64L596.6,63L596.6,62.9L598.1,62.7L598.8,62.1L599.6,63.3L599.1,62.3L599.1,61L600,60L600.9,58.3L602.7,57.5L602.2,57.3L602.2,57.2L602.4,56.3L604.1,55.8L604.6,54.7L604.9,55.5L605.9,55.4L606.2,54.9L605.4,54.7L605.4,54.6L606.1,54.1L605.5,53L606.5,53L607,52.1L608.3,51.1L611.1,49.3L612.6,47.7L612.8,46.1L614.4,44L614.5,43.4L616,41.5L617.6,40.9L617.8,41.1L617.6,40.8L618.4,39.2L618.3,38.2L617.7,36.6L618.3,36.2L618.5,35.2L619.3,35L618.3,34.2L618.3,33.2L619.6,32.6L620.7,30.8L620.7,29.6L621.4,29.3L621.8,27.5L622.4,26.7L623.2,27.3L625.9,29.9L625.8,30.6L626.8,32.3L626.4,32.8L625.7,32.3L624.6,32.9L624.1,32.5L623.8,33.3L624.3,33.8L625.1,33.5L626.9,33.4L625.9,34.2L627.5,35.1L627.5,35.2L626.6,35.1L626.6,36.4L625.8,37.8L625.1,38.5L623.9,41L623.1,41.1L622.7,42.4L622.5,44.1L622.1,44.8L623.5,45.9L623.7,45.1L624.4,45.1L624.7,46L625.7,44.7L625.7,44.6L626.6,44.5L626.8,42.9L627.5,42.8L628.8,41.2L629.6,41.2L630.2,40.3L631.6,39.6L631.2,38.2L632.1,37.2L632,36.7L633,35.8L633.2,34.9L634.6,34.3L634.2,34L634.3,32.7L633.4,32.2L633.5,29.9L634.2,30.5L635.4,29.9L634.5,29.7L634.4,28.9L635.9,28.1L637.4,28.2L637,27.5L638.5,27.8L639.9,29.7L641.7,30.3L642.1,30.8L642.1,30.9L642.2,32.1L641.4,32.7L641.9,33.4L640.9,34.7L642,37.5L643.2,38.8L642.4,39.7L643.5,41.1L643.2,42.1L643.8,43L644.8,42.7L645.5,43.9L646.5,43.3L647.1,43.4L648.2,45.1L650.7,45.4L652.4,42.5L653.5,45.3L654,45.3L653.9,46.1L656,47.1L656.8,46.9L656.9,46.9L657.9,47.5L658.9,48.5L661.2,50.2L660.6,51.5L660.4,53.4L660.8,54.2L660.8,55.9L660.2,56.6L660.5,57.1L659.8,57.9L658.2,57.4L657.8,58.8L656.2,58.4L655.1,60L656.1,60.6L656.2,61.4L657.1,62.5L658,64.3L658,64.9L656.7,65.5L656.9,66.9L657.3,66L657.9,66.7L658.7,66.8L659,68.2L656.7,70.1L656.6,70.1L655.3,69.8L653.5,70.7L653.8,71.1L655.7,70.6L656.1,71.1L656.6,71.1L658.6,70.5L660,70.9L662.6,70.5L662,69.3L664.1,69.5L666.6,69.2L667.8,68.2L667.4,67.7L668.9,66.3L669.7,66.1L670.7,64.4L671.8,64.6L671.8,64.7L671.9,65.9L673.2,65.4L672.8,66.7L673.3,67.8L674.1,68.4L673.5,69.2L673.9,70.2L674.9,70.7L675.2,71.6L676.5,72.5L675.8,73.2L672.2,75L672.1,75L672,74.4L670.1,74.4L669.3,75L668.2,74.7L667.4,75L668.1,76L667.7,76.9L669.4,77.4L669,77.8L669,79.1L668.2,79.4L668.4,80L670.2,79.4L669.8,80.5L670.5,79.7L672.2,78.9L672.9,78.1L673.8,77.8L674.7,78.8L676,78.5L676.4,80L677.3,78.7L676.5,77.6L676.8,77L678,76.7L677.9,75.7L677.2,75L677.9,74.5L680,73.8L680.7,73.1L682.2,73.9L682.8,73.8L685,74.5L684.9,73.6L687.3,75L689.9,76.4L691,77.3L694.1,79.3L695,80.4L695.4,81.3L696,80.8L697.4,81.7L699.2,83.9L702,85.4L702.8,86.3L702.9,88.9L703.4,88.6L703.1,85.8L704.9,87.1L706.6,88L707.9,89.1L707.8,89.6L706.4,90.3L706,90.9L706.9,91L708.5,90.8L708.4,89.1L709.1,88.9L711.4,89.8L713.6,90L714.7,89.4L714.6,88.1L715.3,87.6L716.3,87.7L719.1,89.4L719.9,90.3L720.7,91.8L720.9,93.5L720.2,95.1L721.1,97.1L720,99.3L719.9,99.3L718.2,100.9L717.2,101.6L712.6,103.4L710.8,103.6L707.7,104.5L706.6,105L705.6,105.9L704.3,106.1L702.8,106.6L701.1,107.7L698.7,107.7L698.1,108.3L695.3,107.7L694.1,107.8L693.6,107.4L691.9,108.9L690.1,108.9L689.2,107.5L689.3,106.2L686.5,104.9L686.6,105.4L684.4,105.2L683.6,107.5L681.5,107.3L680.3,107.7L680,107.4L678.9,108.8L679.4,108.9L678.3,109.8L677.9,110.7L676.6,110.6L677,112.2L678.3,112.3L679.2,113.7L679.4,115.2L680.6,116.9L680.5,117.3L681.8,118.2L682.4,119.2L683.6,119.4L683.8,120.4L686.2,120.5L686.9,121.9L687.8,122.3L688.4,121.5L689.4,122L689.9,122.8L690.7,122.6L691.7,123.6L691.6,124.9L690.5,125.2L690.9,126L691.6,126.1L692.7,124.7L694.2,124.7L695.2,125L694.8,125.6L696.2,126.6L697.1,127.8L695.8,129.2L695,127.9L694.4,128.4L695.1,129.4L694,130.4L693.3,130.3L693.6,131.2L691.7,130.9L688.7,131.7L688.4,132.1L688.3,132.1L687.3,132L686.7,131.5L685.1,131.8L682.7,129.7L682.6,129.6L683,130.5L684.3,131.2L684.6,132.3L682.3,132.6L680.7,133.5L678.9,133.4L676.8,134L675.2,135.1L671.9,136.4L669.1,135.4L668.3,135.8L667.3,135.6L666.6,134.1L665.6,133.2L664.7,133.2L664.2,132.1L663.3,132.3L661.5,131.2L660.7,131L660.6,129L659.5,129.3L659.2,128.3L657,128.6L655.8,127.4L655.4,128.5L655.8,128.8L654.2,129.5L655,129.9L653.6,131.2L653.4,132L654.2,132.4L653.9,134.8L654.1,135.4L653.2,135.6L653,136.2L652.2,136.2L652.6,138.5L651.3,138.4L650.2,137.7L648.9,135.4L648,135.1L647.2,134L646.3,133.9L644.2,132.9L643,131.2L642.3,130.7L640.2,132.2L639,131.6L637.3,132.2L636.1,132.2L634.8,131.9L633.1,132.6L633.1,131.8L632.3,131.9L631.2,131.3L629.1,131L628.4,131.7L626.7,132.5L625.3,131.6L624.6,132.1L623.2,130.2L622.6,131.2L621.2,132.3L619.8,131.7L619.2,132.2L617.9,132.2L617.5,130.5L616.7,130.8L615.9,129.5L615.7,130.2L615.6,130.2L614.6,130.8L614.4,131.8L614.6,132.7L612.7,132.3L612.6,133.2L610.8,134L610.7,132.7L609.4,131.2L608.8,131.3L607.5,130.1L606.4,130.4L605.8,130.9L604,131.2L604,131.1L603.5,130.6L601.7,130.7L600.4,130.2L599.8,131.9L598.2,132.3L596.8,134.5L595.6,134.1L594.8,132.5L593.4,131.7L591.1,131.6L590.5,131.2L590,130L589,130.1L588.6,130.6L588.3,132.6L588.4,133.7L587.6,134.9L586.8,135.1L587,136.2L585.8,136.8L585.4,135.8L584.5,135.7L584,137L582.8,137.7L582.1,137.7L581.3,139.2L581,141.1L579.9,140.6L580,139.9L579.2,138.9L579.7,137.7L579.5,136.1L580.8,133.6L580.6,132.5L579.3,131.6L578.7,132.1L577.6,131.2L577.6,131.1L577.7,129L576.4,126.5L577,126L577,124.9L576.6,123.1L576.1,122.5L575.9,121.5L576.4,120.5L578.2,118.3L578.5,117L579.4,115.4L580.1,114.8L580,112.2L579.4,111.4L579.3,110.1L578.8,109.2L578.7,107.7L577.8,106.8L576.9,106.7L574.1,107.8ZM655,133.4L656.4,134.5L658,134.5L658.2,135.3L657.1,136.1L656.4,136L654.8,134.9L654.4,133.9ZM652.1,40.7L651.5,41.7L650,42L649,42.7L647.9,42.8L647.8,42.8L645.8,42.2L644.9,41.1L646.4,40.4L648.2,40.7L649.3,40L648.9,39.5L647.6,39.2L647.4,38.2L648.2,37.6L649.6,37.8L650.5,37.4L650.6,37.4ZM644.9,25.4L645.4,25.9L644.5,26.9L643.3,26.8L643.2,26.8L643.3,26L642.8,25ZM641.3,13.8L643,14.2L643.5,15.2L642.3,17L642.3,18.4L642.9,18.5L642.6,19.5L641.8,20.7L641.7,20.7L641.9,19.1L640.8,20.5L639.3,20.5L637.9,21.1L635.6,22.6L635.7,23.2L634.6,22.9L635.1,20.8L634.3,20.7L634.8,17.7L634.6,16.6L635.6,15.8L637.2,15.5L638,14.3L638.5,14.6L639.1,13.9L640,14.2ZM632.6,14.5L633.1,17.2L633,17.2L632.1,17L631.4,15.9L630.7,16.9L631.5,18.4L630.5,18.2L629.3,18.8L628.3,18.6L628.2,19.2L626.9,19.4L626.9,18.5L627,18.5L627.7,16.8L628.6,16.3L629.8,16.4L631.2,15.6L632.1,14.1L632.2,14.1ZM663.4,135.7L663.5,136.4L664.8,137.3L667.5,137.9L668.2,138.6L659.7,138.6L658.9,137.6L658.3,137.7L657.4,137L657.6,136.3L659.1,135L659.9,134.8L662.3,135ZM700.5,127L700.5,127.7L699,127.7L697.4,128.8L697.6,127.6L696.6,126.3L698.1,126ZM690.9,118.6L691.2,119.9L693.1,119.4L694.9,120.3L694.1,120.8L693.5,122L693.2,121L692.8,121.7L692,121.7L690.7,120.9L689.4,121.2L689.1,120.4L686.3,119.8L684.7,119.6L685.5,119L688.7,119.1L689,118.1L689.8,117.7L689.9,117.7L690.4,118.6ZM686.7,107L684.8,107.8L683.8,107.8L684.8,106.3ZM672.1,75.8L671.7,77L670,76.7L669.7,75.9L668.2,75.4L668.4,75L670,75.2ZM680.4,73.1L680.1,73.6L678.5,74.2L677.5,73.9L677.9,72.9L678.8,72.6ZM660.2,67.6L659.6,69L659.5,69L658.3,69.2L659.2,68.1L659.2,67.5L660,65.6L660.6,66.1L660.1,66.6Z",
    SWK: "M407.5,246.8L408.3,247.2L408.8,248.7L410,249.3L411.1,249.2L412.6,248.4L410.5,248.6L410,246.9L408.4,246.1L406.4,246.2L404.9,247L402.9,245.7L400.6,244.6L399.7,242.6L398.9,241.9L398,241.7L397.9,239.8L399,236.5L399.9,235.7L401.4,235.7L402.9,235.1L402.4,233.4L401.5,232.6L402.1,231.9L402.5,229.3L404.8,225L405.1,222.9L405.9,221.5L406.5,219.1L406,218.7L406.3,218.1L407.8,217.6L407.9,217.6L409.3,217.9L410.6,218.7L411.8,219L412.4,217.4L414.4,217.4L416.2,218.1L414.5,217L412.1,216.7L411.4,217.4L411.1,218.5L409.7,217.6L406.6,217.2L405.2,217.6L404.6,217L404.8,215.9L405.6,215.7L406.5,214.2L407,214.1L408.1,215.7L409,215.7L409.5,215.2L409.6,214L409.3,212.3L409.2,215.2L408,215.3L408,215.2L407.5,214L406.6,213.4L405.8,214L405.7,211.6L405.5,209.6L405.7,208.2L406.8,206.8L408.1,206L408.7,207L411,207.9L410.1,209.4L411.5,209L412.2,210L414.3,209.3L415.5,208.5L416.4,210.1L416.4,208.8L414.8,207.8L414.2,207.1L414,205.2L413.4,203.7L414.1,200.2L415,197.2L415,196.1L417,195L417.8,193.9L418.8,193.7L422,192L423,190.1L425,191.4L425.9,191.1L424.8,190.6L426.6,190L429.4,189.5L432.2,189L433.1,189.1L436.9,188.5L441.1,187.7L448.7,185.7L452.3,184.8L464.7,181.8L468,180.9L471.9,180.3L474.9,179.1L477.7,177.3L478.1,176.1L479.6,174.4L479.1,174.4L478.9,173.4L480.4,172.5L482.6,170.7L483.1,169.1L486.4,166.3L488.2,164.2L488.1,163.1L491.1,160L491,159.6L492.2,158.2L493,156.7L493,155.4L494.7,153.9L497.9,151.9L501.5,148.9L502.9,147.7L507.1,143.2L508.2,141L511.9,136.5L513.6,134.2L513.3,134.5L514.4,131.8L514,131.3L514.8,130L515.3,128.2L515.4,126.5L515.1,125.1L514.2,122.9L513.6,122.5L514.4,122L517.1,122.4L519.5,122.4L521.7,122.9L522.7,123.7L523.6,124.6L524,124.4L526.2,125.9L528,129.8L527.8,130.8L528.6,131.7L527.9,134.1L528,135.1L529.4,135.4L530.4,135.1L531.9,135.4L532.9,134.5L533.2,136L534.3,138.9L535,139.7L535.5,139.6L536.8,140.4L537.2,142.2L538.4,143.6L539.3,143.5L539.9,144.3L539.3,145.1L540.9,145.2L542.4,144.5L543.9,143.3L545.7,141L547,139.5L547,139.1L546.9,138.3L548.3,136.1L548.9,134.6L547.3,135.6L549.4,132.4L549.8,131L549.8,128.8L548.4,128.9L547.9,128.5L547.5,127.5L547.3,122.3L546.7,120.6L546.8,119.1L545.8,118.2L545.8,117L547.8,116.3L548.5,114.7L549,114.2L550.3,113.7L553.5,113.8L554.2,112L554,111.5L555,110.6L555.3,110.9L555.3,113.2L556.4,114.5L555.5,116.3L556.3,121.2L557.3,123.3L558.1,126.6L558.4,128.7L558.2,130.4L559.4,130.8L560.3,130.5L562.8,131.4L563.7,131.1L564.5,132.3L566,132.2L566.1,132.9L567.2,134L568.4,132.7L568.6,131.9L567.4,130.4L566.6,130L565.3,128.3L565.3,125.5L564.9,125.5L565.1,123.8L565.7,122.9L565.6,121L564.5,120L565.1,118.7L564.1,118.3L564.6,117L563.5,115.8L563.7,114L562.4,113L561.8,111.6L560.3,111.2L560.8,110.8L560.5,109.9L562.1,109.1L561.6,107.7L563.2,107.8L564,109.3L567.4,110.5L569.5,109.9L570.2,108.7L570.5,107.5L572,107.1L572.2,107.5L574.1,107.8L576.9,106.7L577.8,106.8L578.7,107.7L578.8,109.2L579.3,110.1L579.4,111.4L580,112.2L580.1,114.8L579.4,115.4L578.5,117L578.2,118.3L576.4,120.5L575.9,121.5L576.1,122.5L576.6,123.1L577,124.9L577,126L576.4,126.5L577.7,129L577.6,131.1L578.7,132.1L579.3,131.6L580.6,132.5L580.8,133.6L579.5,136.1L579.7,137.7L579.2,138.9L580,139.9L579.9,140.6L581,141.1L580.2,143.7L579.6,146.4L578.4,147.7L577.2,147.5L576.3,148.5L576.9,149.5L578.5,150.4L578.3,151.7L577.3,154.9L577.2,156.4L576.8,158.5L577,160.6L578.1,162.5L578.4,164.8L579.8,167.1L578.6,168.4L577.7,167L576,169.3L575.7,171.4L575.3,171.9L574.9,175.6L575,177.1L576,177.6L576.2,178.4L574.5,180L574.3,182.4L573.2,183.5L572.6,183.2L571.7,183.5L570.5,184.7L569.7,185L569.6,185L567.5,185.1L566.8,183.8L565.8,182.7L564.1,185.7L562.7,186L561.9,186.8L560.5,187.6L560,189.4L559.3,190.4L557.5,191.7L557.1,192L558.2,191.2L560,192.3L560.1,193.8L558.4,196L558.8,197.2L558.2,199.4L559,200.4L560.8,199.7L561.9,200.3L562.9,202L564.1,202.5L563.9,203.8L563.2,204.5L560.8,204.5L558.8,205.9L557.6,207.9L556.4,207.8L554.8,209.5L554,209.5L553.4,209L552.9,209.3L552.4,210.9L553,212L550.8,213.3L549.5,213.1L547.9,213.4L547.2,213.2L546.5,214.6L545.6,215.6L544.4,216.3L544.2,217.4L544.7,217.9L546.9,217.7L547.4,218.7L547.2,219.8L546.6,221.3L547,222.3L549,221.6L549.9,222.4L549.7,223.3L548.8,224.2L549,225.8L549.7,226.1L549.1,227.3L547.8,227.5L546.6,228.9L546.5,228.9L544.5,229L542.8,231.3L543.2,235.4L542.4,237.8L541.3,238.9L540.3,239.4L539.1,240.6L539.4,242.4L538.3,244.7L537.7,245.1L535.7,244.8L533,243.2L530.9,242.2L530,243L528.4,243.9L527,244.3L525.4,244.3L524.3,245.8L522.7,245.9L521.7,244.9L520.5,244.3L519.4,244.2L517,244.7L514.1,245L512.1,246.3L508.4,247.7L508.4,249.5L506.4,251.3L504,252.1L502.2,253.6L502.1,253.6L501.4,253.7L498.7,250.2L497.7,249.8L496.7,249.8L492.9,251L490.7,248.8L489.1,247.6L485.9,247L484.2,247.4L482.6,247.1L480.1,245L477,246.4L475.5,246.1L475.9,244.5L477.6,243.6L478.3,241.8L478.8,241.5L478.4,240.5L476.4,239.8L474.8,240L472.7,239.4L471.4,239.8L470.3,241L469.7,241.2L467.8,240.5L464,240.4L462.8,240.1L459.4,239.8L456,239.8L454.2,241.3L451.3,242.4L450,242.4L448.9,243.7L448.1,244.1L445.6,244.8L445.2,245.1L445.2,246.5L446,246.9L446,248L445.4,249.4L444.2,250.8L443.5,253L443.4,254.6L442.7,255.2L442.8,256.3L442.3,256.9L435.6,257.2L434.8,257.4L433.8,259L432.6,259.3L432.3,261L430.4,262.7L428.6,262.2L428.1,261.4L426.9,261.9L425.8,261.2L424.9,261.1L424.1,260.4L422.9,261.2L421.2,261.9L420.6,263L420,262.7L419.1,264L418.4,263.5L418.3,262.2L417.8,261.3L416.4,260.7L415.4,261.4L414.1,261.7L411.9,260.7L408.1,259.5L407.2,258.9L405.4,259.7L403,260.1L400.7,260.2L399,260.8L395.8,261.1L394.3,261L393.6,262.7L392.5,263.9L391.1,264L390.5,264.6L389,262.9L390.8,265.3L390.6,265.8L389.7,265.6L389.2,264.8L388.5,265.7L387.2,265.8L385.9,267.3L384.7,267L384.4,266.1L383.8,266L383.6,266.9L382,267.4L381.1,267.5L378.1,266.7L376,265.2L375.6,264.1L374.9,263.6L374.2,262.2L373,262.4L371.4,262L370.3,262.2L369.8,261.6L369.8,260.2L368.7,259L368.5,257.7L367.2,257.3L367,255.6L365.2,254.3L363.3,254.2L362.5,253.8L361.8,253L361.4,251.6L361,251.2L359.2,250.3L358.2,248.9L357.7,246.4L356.3,245.4L354,245.4L353,244.7L352.7,243.6L351.7,243.1L350.3,241.2L346.1,237.3L346.3,233.5L346.8,232.1L346.5,230.8L344.9,230.5L343.5,230.6L343,229.4L342.1,228.5L341.2,226.4L342.2,225.5L342.3,223.9L344,224L344.6,223.5L345,222.3L345,220.7L345.3,220.5L345.6,221.9L345.3,222.5L346.2,223.4L345.5,223.6L345.3,224.8L345.6,226.3L346.8,227.7L346.6,228.3L347.7,229.1L350.4,230L351.7,230.8L353.4,231.3L353.3,231.9L354.3,232.7L354.2,233.3L355.8,234.2L355,234.6L356.4,235.2L357.4,234.6L358.3,235L360.3,234.7L361.8,234.9L362.3,234.6L364.5,234.8L365.5,234.5L367.4,234.7L370,234.4L371.2,235L371.4,234.4L370.9,233.2L371.5,232.6L372,230.7L372.9,232.4L373,234.2L373.7,235.1L375.8,235.4L376.6,233.4L377.9,233.8L378.7,233.5L378.8,232.8L379.7,233.8L378.6,234.6L377.7,236.4L378.5,236.7L377.5,237L376.7,238L377,238.8L375.8,239.2L376.3,239.5L377.3,239.1L377.3,237.6L378.5,237.4L379.3,237.6L378.7,238.6L377.6,240.8L378.1,239.9L378.8,239.6L378.5,239.1L379.3,238L379.9,239.3L380.8,238.8L382.4,238.6L383.5,238.8L383.8,239.4L385.1,240L387.6,240.6L388.8,240.1L389.9,239.5L391,239.8L393.6,241.3L396.2,242L398.2,243.3L399.6,245.6L400.5,246.2L402,246.7L404.8,248ZM411.6,191.8L412.6,193.8L413.3,194.7L413.1,195.6L412.9,204.9L413.8,205.4L413.4,206.6L414.1,208.3L413.7,209L412.5,209.4L411.6,207.1L410,206.2L410,205.1L410.4,203.4L409.5,200.1L409.3,194.8L409.7,193.4L410.7,192Z"
  },
  // The zoomed-in boxes. area is the part of the map each one shows, position is where the box sits: [x, y, width, height]
  boxes: [
    {
      position: [512, 292, 206, 190.2],
      area: [151.4, 315.2, 53.3, 49.2],
      seats: {
        "P.089": "M698.9,328.7L695.7,328.4L691.5,327.1L687.9,325.2L683.7,322.8L677.4,319L674.8,316.9L672.6,314.2L670.7,310.6L669.8,308.5L668.6,307L665.7,305.8L664.9,305.1L664.5,303.8L664.2,298.9L663.8,296.2L663.2,294.3L661.8,292L718,292L718,322.8L717.3,321.9L716,319.6L715.1,318.8L713.1,318.1L711.6,318.3L710.7,319.6L710.2,323.2L709.6,324.5L708.2,325.8L705.8,327L701.7,328.3Z",
        "P.094": "M663.2,294.3L659.9,295.2L655.7,296.5L653.8,295.9L653.2,295.4L651.3,295.4L650.4,294.3L648.5,293.8L647.8,292.7L646.8,292L661.8,292ZM643.1,292.6L642.6,295L641.9,295.5L641.7,296.8L640.8,298.8L639.5,299.5L639,300.6L638.8,302.7L637.1,303.8L636.6,305L634.3,306.5L634.3,307.1L632.8,308.6L632.4,308.6L632.2,306.8L631.3,306.5L629.8,308.4L628.9,309.8L627.6,309.1L627,309.5L625.1,309L624.9,308.4L622.7,307.7L620.7,309.8L619.2,312L617.2,311.1L615.7,311.6L615.5,311.3L612,311.5L610.3,310.8L606.6,310.1L604,309.9L604,308.3L603.1,306.2L604,305.2L602.1,304.6L601,305.8L599.9,306.4L596.8,306.4L596.6,305.7L594.7,305.2L594.4,304.5L593.4,304.9L592.1,304.7L591.9,303.8L587.5,303.2L586.1,303.5L584.8,303.3L582,303.5L580.7,302.8L579.1,302.8L579,302.3L578,301.9L576.7,302.7L575.4,301.6L574.1,299.3L574.1,298L573.1,297.3L570.9,297.2L569.3,296.8L568.4,295.6L568.7,294.8L568.1,292L643.5,292Z",
        "P.095": "M547.2,292.3L545.7,292.4L545.1,292L547.5,292ZM538.7,292.2L537.6,293.8L536.2,293.9L535.9,292.8L535.8,294.3L534.7,294.3L534.9,295.2L533.9,294.8L533.9,296L533.1,295.2L532.8,296.3L532.2,296L531.9,294.8L531.3,295.2L531.7,296.6L530.6,296.2L530.3,296.7L531.1,297.6L530,298.1L529.6,296.6L528.4,296.5L528.8,298L528.3,298.3L527.4,297.5L525.5,297.4L523.8,298.2L523.6,299.5L523.1,299.5L522.1,298.4L521.1,298.2L520.7,299.4L520.2,299.3L520,297.8L520.9,296.5L520.4,296.1L518.4,296L517.2,294.9L516.2,295L515.8,297.5L514.6,298.5L514.1,296.3L513.4,295.1L512.3,295.6L512,296.7L512,292L539.3,292Z",
        "P.096": "M514.4,361.7L513.9,359.1L512.9,356.8L512.4,353.9L512.1,349.3L512,343.5L512,298.8L512.2,298.7L512,297.6L512,296.7L512.3,295.6L513.4,295.1L514.1,296.3L514.6,298.5L515.8,297.5L516.2,295L517.2,294.9L518.4,296L520.4,296.1L520.9,296.5L520,297.8L520.2,299.3L520.7,299.4L521.1,298.2L522.1,298.4L523.1,299.5L523.6,299.5L523.8,298.2L525.5,297.4L527.4,297.5L528.3,298.3L528.8,298L528.4,296.5L529.6,296.6L530,298.1L531.1,297.6L530.3,296.7L530.6,296.2L531.7,296.6L531.3,295.2L531.9,294.8L532.2,296L532.8,296.3L533.1,295.2L533.9,296L533.9,294.8L534.9,295.2L534.7,294.3L535.8,294.3L535.9,292.8L536.2,293.9L537.6,293.8L538.7,292.2L539.3,292L545.1,292L545.7,292.4L547.2,292.3L547.5,292L557.5,292L557.5,300.7L558.4,301.1L558,308.1L555.6,312.7L553.1,317.1L554.2,317.2L556.3,318.7L562.9,318.8L563.3,319L563.2,326.4L572.7,326.6L572.8,340.8L572.9,343.9L570.3,342.5L569.1,341.5L567.6,338.2L566.2,337L565.2,335.7L563.4,336.7L561.5,338.4L557.8,343L555.9,345.5L555.4,346.8L555.1,349.7L553.8,350.6L553.2,352.6L543.5,352.7L543.4,354.5L533.7,354.5L533.6,357.9L525.2,357.9L525.2,362L520.5,361.8L518.8,363.5L516.4,361L516.4,361.4Z",
        "P.097": "M568.7,294.8L568.4,295.6L569.3,296.8L570.9,297.2L573.1,297.3L574.1,298L574.1,299.3L575.4,301.6L576.7,302.7L578,301.9L579,302.3L579.1,302.8L580.7,302.8L582,303.5L584.8,303.3L586.1,303.5L587.5,303.2L591.9,303.8L592.1,304.7L593.4,304.9L594.4,304.5L594.7,305.2L596.6,305.7L596.8,306.4L599.9,306.4L601,305.8L602.1,304.6L604,305.2L603.1,306.2L604,308.3L604,309.9L606.6,310.1L610.3,310.8L612,311.5L615.5,311.3L615.7,311.6L617.2,311.1L619.2,312L620.7,309.8L622.7,307.7L624.9,308.4L625.1,309L627,309.5L627.6,309.1L628.9,309.8L628.9,311L628.1,313.5L627.8,315.5L628.4,318.2L628,320.3L628.8,321.5L629.2,322.9L628.6,325.1L628.2,326L627.1,326.6L628.3,327.4L629.9,327.8L631.9,327.8L632,330.4L630.1,331.7L630.1,333.2L630.8,333.9L630.8,334.9L629.9,335.7L629.3,334.7L628.3,334.4L627.6,336.6L626.5,336.2L626.1,337.3L625.4,337L624.9,338.7L624.2,338.7L623.5,337.8L622.7,337.8L622.9,337.1L621.5,337.3L621.1,336.2L618.9,335.8L617.6,334.8L616.8,334.6L613.8,334.5L610.7,334.7L609.3,335.2L600.3,339.2L598.4,334.5L598,335.3L597,334.8L596.6,333.9L592.2,332.9L592.6,334.3L591.9,334.5L593,335L594,336.6L594.2,337.8L593.7,340.2L591.6,340.2L591.4,342.3L590.1,344.5L585,344.4L584.7,345.2L583.8,343.9L582.3,343.9L582.1,344.8L580.2,344.2L579.3,344.2L578.6,343.4L576.9,343.2L576.5,343.9L575.8,343.9L574.6,343.2L572.8,340.8L572.7,326.6L563.2,326.4L563.3,319L562.9,318.8L556.3,318.7L554.2,317.2L553.1,317.1L555.6,312.7L558,308.1L558.4,301.1L557.5,300.7L557.5,292L568.1,292Z",
        "P.098": "M637.6,341.5L635.2,341.4L630,341.6L629.7,341.3L630,339.8L628,336.7L627.6,336.6L628.3,334.4L629.3,334.7L629.9,335.7L630.8,334.9L630.8,333.9L630.1,333.2L630.1,331.7L632,330.4L631.9,327.8L629.9,327.8L628.3,327.4L627.1,326.6L628.2,326L628.6,325.1L629.2,322.9L628.8,321.5L628,320.3L628.4,318.2L627.8,315.5L628.1,313.5L628.9,311L628.9,309.8L629.8,308.4L631.3,306.5L632.2,306.8L632.4,308.6L632.8,308.6L634.3,307.1L634.3,306.5L636.6,305L637.1,303.8L638.8,302.7L639,300.6L639.5,299.5L640.8,298.8L641.7,296.8L641.9,295.5L642.6,295L643.1,292.6L643.5,292L646.8,292L647.8,292.7L648.5,293.8L650.4,294.3L651.3,295.4L653.2,295.4L653.8,295.9L655.7,296.5L659.9,295.2L663.2,294.3L663.8,296.2L664.2,298.9L664.5,303.8L664.9,305.1L665.7,305.8L668.6,307L669.8,308.5L670.7,310.6L672.6,314.2L674.8,316.9L677.4,319L683.7,322.8L687.9,325.2L687,327.3L686.2,327.9L684.4,327.9L683.2,330.2L681.4,331L680.2,332.1L680.3,334L679.8,335.3L678.1,337.4L677.2,339.5L675.6,341.5L674.5,341.4L672.8,343.4L670.1,345.4L669,345.7L667.5,347.7L667.2,345.2L664.8,344.7L664.4,345.9L663.1,346.7L661.5,348.2L660.7,350.7L661.3,350.6L659.9,352.2L658.9,352.1L658.5,352.6L658.1,355.7L657,357.3L656.2,359.6L655.1,360.3L654.1,360.3L652.4,361.3L655.3,362.2L654.6,363.2L654,362.5L651.3,362.4L651.2,361.6L649.7,361.7L649.6,359.3L649.1,359L649.1,357.4L651.3,357.6L652.4,358.1L653.9,358.2L655,357.4L655.2,356.5L656.4,356.7L656.7,355.8L655.8,355.5L656.8,355L657.1,353.7L656.7,353.1L656.4,351.2L655.4,350.3L654.6,350.2L654.2,349.5L653.5,349.5L653,347.4L652.6,346.7L650.9,345.3L651.1,343.2L652.3,341.6L652.2,340.8L651.3,339.7L650.9,340.3L648.6,340.3L648.2,339.8L644.3,343.7L644.4,344.7L643.5,344.7L643.2,346.4L641.7,345.3L641.3,345.6L639.6,345.3L639.1,343L637.7,343.1L637.6,342.3Z",
        "P.099": "M654.6,363.2L655.3,362.2L652.4,361.3L654.1,360.3L655.1,360.3L656.2,359.6L657,357.3L658.1,355.7L658.5,352.6L658.9,352.1L659.9,352.2L661.3,350.6L660.7,350.7L661.5,348.2L663.1,346.7L664.4,345.9L664.8,344.7L667.2,345.2L667.5,347.7L669,345.7L670.1,345.4L672.8,343.4L674.5,341.4L675.6,341.5L675.7,342.6L675.2,343.9L674,345.7L674.7,348.4L673.7,350L672.8,352.3L671.4,354.7L671.6,356.8L671.3,357.3L673.4,362.1L674,364.2L673,366.9L672.5,367.6L669.2,370.8L668.2,372.3L667.3,373L666.6,372.3L664.3,372.2L662.7,371.9L663.4,373.2L662.9,373.7L662.6,375.2L660.1,375.5L660.1,374.5L660.8,372.6L659.8,371.6L659.8,371L658.5,371.7L656.9,371.5L657,370.5L655.9,369.3L656,368.6L657.2,366.1L657.1,365.5L655.6,364.6L654.5,363.9Z",
        "P.100": "M652.7,386.2L654.6,384.4L655.1,382.8L654.4,381.4L655.4,380.8L654.7,379.7L652.6,378.3L652.3,378.9L651.3,378.5L650.4,377.7L650.9,375.9L651,373.7L650.5,372.6L649.6,370.8L649.9,369.8L651.5,368.5L651.1,367.6L651.7,366.7L651.4,365.9L653.3,366.3L653.5,365.1L654.5,363.9L655.6,364.6L657.1,365.5L657.2,366.1L656,368.6L655.9,369.3L657,370.5L656.9,371.5L658.5,371.7L659.8,371L659.8,371.6L660.8,372.6L660.1,374.5L660.1,375.5L662.6,375.2L662.9,373.7L663.4,373.2L662.7,371.9L664.3,372.2L666.6,372.3L667.3,373L663.9,377.9L662.1,379.6L657.9,383.2L653,387.7Z",
        "P.101": "M665.6,453.1L664,451.8L660.4,449.8L659.6,448L659.5,445.8L659.2,445.4L662.1,446.2L663.2,446.9L665,448.8L664.5,447.5L666.6,447.4L668.8,446.4L670.6,446L670.5,441L669.1,440.5L669.2,439.1L668.4,436.2L668.8,435.6L673.4,435.5L673.4,434.4L676.1,433.5L677.5,432.1L677.2,431.2L677.2,428.2L677.9,428.9L679.9,429L680.1,426.3L680.8,424.6L681.4,424.2L681.1,422.9L681.6,423.3L681.9,422.4L681.2,421.6L681.4,420.8L682.6,419.4L683.9,417.5L685,415.2L684.7,414.6L683.7,414L683.2,411.9L682.3,412.1L682.2,410.4L679.9,411L678.2,410.3L676.9,410.4L677.8,411.3L674.9,414.3L673,413L672.1,413.1L671.6,412.6L670.8,410.6L669,409.8L671.6,407.5L674.5,405.3L677,403.8L676.7,403.4L678.9,402.8L681,401.8L681.9,401L684.7,396.8L682.1,395.9L680.9,395.8L681.4,394.3L682.7,390L683.6,387.5L682.7,383.8L683.3,382.8L682.3,381.6L682.7,379.7L682.2,378.8L680.1,378.4L678.8,377.9L677.7,378.1L676.1,379.1L674.7,379.2L673.5,380.9L672.9,382.6L671.2,382.3L669.4,384L667.9,385.6L666.8,387.6L667.1,388.2L666,388.2L665,389.8L665.7,392.4L664,394.7L664.2,395.9L663.9,397.4L662.7,397.9L661.4,396.5L661.2,395L659.6,394.6L656.9,394.5L656.3,392.6L655.2,392.6L655.6,391.9L654.3,391.5L654.4,390.3L653.5,389.6L653.5,388.7L653,387.7L657.9,383.2L662.1,379.6L663.9,377.9L667.3,373L668.2,372.3L669.2,370.8L672.5,367.6L673,366.9L674,364.2L673.4,362.1L671.3,357.3L671.6,356.8L671.4,354.7L672.8,352.3L673.7,350L674.7,348.4L674,345.7L675.2,343.9L675.7,342.6L675.6,341.5L677.2,339.5L678.1,337.4L679.8,335.3L680.3,334L680.2,332.1L681.4,331L683.2,330.2L684.4,327.9L686.2,327.9L687,327.3L687.9,325.2L691.5,327.1L695.7,328.4L698.9,328.7L701.7,328.3L704.3,328.9L706.6,330.1L708.9,331.8L711.6,334.8L713.5,337.8L715,341.1L715.5,344.2L715.6,347.5L715.4,351.2L715.7,353.6L716.4,355.7L717.5,357.7L718,358.8L718,376.4L717.9,376.6L717.8,379.8L718,381L718,405.9L714.1,408.1L713.3,408.9L714.3,411L710.6,420.1L709.4,423.1L707.3,428.4L704.3,436.9L696.7,455.5L666.2,454.3Z",
        "P.102": "M659.3,443.6L658.6,442.5L656.7,440.9L656.2,438.8L656.4,436.6L655.4,433.4L655,431.6L654.7,429L653.2,426.2L652.2,423.4L651.8,419.6L651.6,418.8L649.9,415.6L649,414.4L646.7,412.5L645,409.7L646.7,410.7L648.4,410.5L648.4,409.3L646.8,409.1L646,408.5L647.4,405.9L648.5,406.1L650.3,405.6L650.8,405.2L650.7,402L648.2,401.8L648.1,396.3L654,396.3L654.1,392.6L654.3,391.5L655.6,391.9L655.2,392.6L656.3,392.6L656.9,394.5L659.6,394.6L661.2,395L661.4,396.5L662.7,397.9L663.9,397.4L664.2,395.9L664,394.7L665.7,392.4L665,389.8L666,388.2L667.1,388.2L666.8,387.6L667.9,385.6L669.4,384L671.2,382.3L672.9,382.6L673.5,380.9L674.7,379.2L676.1,379.1L677.7,378.1L678.8,377.9L680.1,378.4L682.2,378.8L682.7,379.7L682.3,381.6L683.3,382.8L682.7,383.8L683.6,387.5L682.7,390L681.4,394.3L680.9,395.8L682.1,395.9L684.7,396.8L681.9,401L681,401.8L678.9,402.8L676.7,403.4L677,403.8L674.5,405.3L671.6,407.5L669,409.8L670.8,410.6L671.6,412.6L672.1,413.1L673,413L674.9,414.3L677.8,411.3L676.9,410.4L678.2,410.3L679.9,411L682.2,410.4L682.3,412.1L683.2,411.9L683.7,414L684.7,414.6L685,415.2L683.9,417.5L682.6,419.4L681.4,420.8L681.2,421.6L681.9,422.4L681.6,423.3L681.1,422.9L681.4,424.2L680.8,424.6L680.1,426.3L679.9,429L677.9,428.9L677.2,428.2L677.2,431.2L677.5,432.1L676.1,433.5L673.4,434.4L673.4,435.5L668.8,435.6L668.4,436.2L669.2,439.1L669.1,440.5L670.5,441L670.6,446L668.8,446.4L666.6,447.4L664.5,447.5L665,448.8L663.2,446.9L662.1,446.2L659.2,445.4Z",
        "P.103": "M602.9,405.2L603,402.8L604.3,402.7L605.1,401L606.7,401.1L606.1,402.8L605.5,407L606.1,407.1L605.2,409.4L606.8,409.6L606.4,411L607.5,410.9L607.4,411.7L606.7,412.1L612.5,412.1L612.4,413.4L613.3,414.4L614.3,413.3L616.8,413.5L616.7,410.2L616.4,407.3L615.7,404.1L616.4,403.4L628.2,407.6L629.2,408.5L630.5,410.3L632.4,410.2L632.5,405.7L633,404.5L634.2,403.6L634.6,402.7L634.1,399.3L635.4,399.9L636.2,399.2L638.2,399.4L638.7,398.2L640.4,398.2L640.9,399.1L641.9,396.6L643.1,396.7L643.5,399L644.6,398.8L645.1,401L645.8,400.8L646,402.2L645.4,402.3L646,403.1L647.5,401.8L648.2,402.7L648.2,401.8L650.7,402L650.8,405.2L650.3,405.6L648.5,406.1L647.4,405.9L646,408.5L646.8,409.1L648.4,409.3L648.4,410.5L646.7,410.7L645,409.7L643.9,411.1L644.3,411.4L644.5,414.6L644.3,416.4L643.9,417.1L642.6,417.9L642.6,418.6L636.1,419.2L628.9,419.5L619.9,419.7L613.1,419.6L601.6,419.7L599.2,420.8L598.7,419.9L599.9,419.4L600.8,417L601.7,413.5L601.1,412.9L601.1,411.2L601.9,410.8L601.6,409.4L602.1,406.8Z",
        "P.104": "M595.6,397.5L596.6,396.2L596.7,394.4L597.8,392.7L598,387.6L601,387.3L602.2,386.6L603,386.5L608.4,387.3L607.2,389.1L605.9,389.5L606.2,390.4L610.9,389.8L612.3,389.9L612.3,390.6L613.2,390.8L614,390.3L615.8,391L617.2,391.2L621.4,391.1L622.8,391.6L623,392.5L622.1,393.7L622.3,395.4L623.2,394.8L623.6,395.4L624.3,394.9L624.8,395.3L625.6,394.9L625.6,397.9L625,398.2L623.4,397.6L622.9,399.1L628.4,399.2L628.4,400.8L629.3,400.5L631.7,400.5L634.1,399.3L634.6,402.7L634.2,403.6L633,404.5L632.5,405.7L632.4,410.2L630.5,410.3L629.2,408.5L628.2,407.6L616.4,403.4L615.7,404.1L616.4,407.3L616.7,410.2L616.8,413.5L614.3,413.3L613.3,414.4L612.4,413.4L612.5,412.1L606.7,412.1L607.4,411.7L607.5,410.9L606.4,411L606.8,409.6L605.2,409.4L606.1,407.1L605.5,407L606.1,402.8L606.7,401.1L605.1,401L604.3,402.7L603,402.8L602.9,405.2L602.1,406.8L600.7,406.2L599.9,404.3L598.4,403.7L597.6,401.3Z",
        "P.105": "M617.2,391.2L615.8,391L614,390.3L613.2,390.8L612.3,390.6L612.3,389.9L610.9,389.8L606.2,390.4L605.9,389.5L607.2,389.1L608.4,387.3L603,386.5L602.2,386.6L601,387.3L598,387.6L595.8,388.6L593,389.6L592.4,388.4L591.9,386.2L592.2,384L590.9,384L590.2,383.3L589.7,381.9L588.6,380.5L586.5,379.4L585,377.8L583.1,373.1L589.4,373.3L590.7,374.7L591.8,376.8L592.2,377.1L593,379.2L593.4,380.9L595.4,378.2L596.2,376.3L596.6,373.3L605.2,373.4L604.1,378.9L605.3,379L605.4,379.9L608.5,379.7L609.7,379.9L608.9,381.5L608.9,384.7L611.3,384.8L611.6,385.7L612.8,386.3L613,386.9L614.2,386.6L613.2,385.3L613.2,383.6L613.8,382.5L614.9,382.5L614.9,380.6L616,380L616.3,378.5L615.1,377.8L615.3,377L614.8,375.6L615,374.5L616.1,372.1L616.5,372.4L617.7,371.8L621.4,373.2L622.1,373.9L620.7,375.6L620.7,376.1L621.8,376.1L622.7,376.6L623.5,378.8L625.8,377.6L625.4,378.6L625.9,379.4L625.6,382L625.5,384.4L626.8,385.6L627,386.3L625.8,387L625.8,388.2L624.3,389L621.4,391.1Z",
        "P.106": "M615,374.5L614.8,375.6L615.3,377L615.1,377.8L616.3,378.5L616,380L614.9,380.6L614.9,382.5L613.8,382.5L613.2,383.6L613.2,385.3L614.2,386.6L613,386.9L612.8,386.3L611.6,385.7L611.3,384.8L608.9,384.7L608.9,381.5L609.7,379.9L608.5,379.7L605.4,379.9L605.3,379L604.1,378.9L605.2,373.4L605.4,371.8L605.6,368L605.9,364.5L605.8,361.6L605.9,360.2L607.1,358.1L606.5,356.8L604.8,355.2L602.4,354.2L601.3,353L601.2,351.9L601.4,348.7L599.7,348L598.3,346.7L600.4,346.2L600.4,345.1L602,344.7L604,345.1L606.1,344.3L606.9,343.5L608,340.9L605.4,341.2L604.2,341L600.3,339.2L609.3,335.2L610.7,334.7L613.8,334.5L616.8,334.6L617.6,334.8L618.9,335.8L621.1,336.2L621.5,337.3L622.9,337.1L622.7,337.8L623.5,337.8L624.2,338.7L624.9,338.7L622.7,339.5L621.7,339.4L621.3,340.1L619.7,340.2L619.2,341.4L619,344.4L618.5,345.4L617.5,345.2L616.3,347.6L615.4,349.7L614.2,351L613.3,351.2L612.8,352.5L613.1,353.5L612.9,356.7L613.2,357.1L612.9,358.7L612.2,359.8L611.8,363.6L611.9,365.5L613,367.7L615,368.9L616.2,370.2L616.1,372.1Z",
        "P.107": "M553.8,350.6L555.1,349.7L555.4,346.8L555.9,345.5L557.8,343L561.5,338.4L563.4,336.7L565.2,335.7L566.2,337L567.6,338.2L569.1,341.5L570.3,342.5L572.9,343.9L572.8,340.8L574.6,343.2L575.8,343.9L576.5,343.9L576.9,343.2L578.6,343.4L579.3,344.2L580.2,344.2L582.1,344.8L582.3,343.9L583.8,343.9L584.7,345.2L585,344.4L590.1,344.5L591.4,342.3L591.6,340.2L593.7,340.2L594.2,337.8L594,336.6L593,335L591.9,334.5L592.6,334.3L592.2,332.9L596.6,333.9L597,334.8L598,335.3L598.4,334.5L600.3,339.2L604.2,341L605.4,341.2L608,340.9L606.9,343.5L606.1,344.3L604,345.1L602,344.7L600.4,345.1L600.4,346.2L598.3,346.7L599.7,348L601.4,348.7L601.2,351.9L601.3,353L602.4,354.2L604.8,355.2L606.5,356.8L607.1,358.1L605.9,360.2L605.8,361.6L605.9,364.5L605.6,368L605.4,371.8L605.2,373.4L596.6,373.3L596.2,376.3L595.4,378.2L593.4,380.9L593,379.2L592.2,377.1L591.8,376.8L590.7,374.7L589.4,373.3L583.1,373.1L582.9,369.6L582.1,364.8L582.8,363.8L584,363.9L584,363.3L583,363.4L583.1,362.7L583.9,362.6L584,355.2L579.6,356.3L579.1,357.7L574.5,357.6L574.5,355.9L572.3,355.3L571.6,354.5L571,353L569.5,352.6L567.8,353L564.3,352.5L562.3,352.7L553.2,352.6Z",
        "P.108": "M559.4,399L562.3,398.5L563.3,398.1L564.2,396.7L566.3,396.2L566.5,394.4L565.5,392.9L564.3,392.5L562.3,392.4L560.9,392L559.2,390.4L558.6,390.1L557.1,383.8L556.5,378.6L557.3,378.5L557.3,377.9L559.1,377.8L560,377.3L559.9,375.6L560.7,375.5L560.7,370.9L559.5,370.9L559.5,370.2L560.3,369.7L561.7,366.8L562.8,365.3L564.8,363.7L566.6,362.7L566.6,360.6L567.2,359.6L569.6,360L574.5,359.9L574.5,357.6L579.1,357.7L579.6,356.3L584,355.2L583.9,362.6L583.1,362.7L583,363.4L584,363.3L584,363.9L582.8,363.8L582.1,364.8L582.9,369.6L583.1,373.1L585,377.8L586.5,379.4L588.6,380.5L589.7,381.9L590.2,383.3L590.9,384L592.2,384L591.9,386.2L592.4,388.4L593,389.6L595.8,388.6L598,387.6L597.8,392.7L596.7,394.4L596.6,396.2L595.6,397.5L597.6,401.3L590.7,400.2L589.7,401.1L589,398.8L587.9,399.4L586.2,401.2L583.8,400.9L582.3,403.4L581.7,402L581,403.7L580.5,404.1L579.3,403.1L577.8,399.7L577,400.7L575,400.9L573.4,400.6L573.2,400.1L573.6,398.6L571.4,399.1L569.4,398.2L568.4,398.5L567.1,398.1L566.2,398.5L566.1,396.9L565,398L563.7,398.9L563.3,401L562.1,401.4L560,400.4Z",
        "P.109": "M527.6,403.1L527.7,395.4L527.2,391.7L526,388L523.5,383.6L520.5,380L518,376.6L516,373.2L515.5,371.2L515,368L514.4,361.7L516.4,361.4L516.4,361L518.8,363.5L520.5,361.8L525.2,362L525.2,357.9L533.6,357.9L533.7,354.5L543.4,354.5L543.5,352.7L553.2,352.6L562.3,352.7L564.3,352.5L567.8,353L569.5,352.6L571,353L571.6,354.5L572.3,355.3L574.5,355.9L574.5,357.6L574.5,359.9L569.6,360L567.2,359.6L566.6,360.6L566.6,362.7L564.8,363.7L562.8,365.3L561.7,366.8L560.3,369.7L559.5,370.2L559.5,370.9L560.7,370.9L560.7,375.5L559.9,375.6L560,377.3L559.1,377.8L557.3,377.9L557.3,378.5L556.5,378.6L555.9,378.9L551.1,378L550,378.5L549.9,384L545.8,383.9L540.8,384L540.3,384.8L541.1,385.6L543.9,387L545.8,386.6L545.8,387.4L546.8,388.1L549.7,388.6L554.1,388.9L554.8,391L553.4,392L553.9,392.7L556.2,394.1L555.8,395L554.2,393.8L553.2,393.5L553.1,394.3L554,395.1L552.4,396.6L550.3,395.9L550.3,397.8L551.2,398.4L550.4,402.3L547.8,405.1L540.9,411.4L541.3,412.8L539.5,413.1L539.8,413.7L538.5,413.8L541.1,416.4L537.6,416.2L534.6,416.7L533.2,416.2L531.5,414.9L530.4,413.1L529.4,410.9L528.4,407.9ZM514.3,393.6L516.7,393.6L519.7,394.5L521.1,395.8L522,397.6L522.7,400.5L522.6,403.3L522.3,405.9L521.5,409.2L520.9,410.6L519.4,413.6L518.1,415.4L516.9,415.5L514.5,416.3L512.6,417.3L512,417.6L512,394.7Z",
        "P.110": "M526.3,410.9L528.4,407.9L529.4,410.9L530.4,413.1L531.5,414.9L533.2,416.2L534.6,416.7L537.6,416.2L536.1,417.3L534.1,419.3L531.8,422.4L529.9,426.5L529.8,427.3L529.4,429.2L528.1,431.7L525.7,434.1L523.7,435.1L522.6,436.6L522.8,439L524.7,442.2L524.9,443.5L524,444L522.8,444L521,443.1L519,441.2L517.3,440.1L515.9,439.8L515.7,439.9L514.8,440.6L513,442.2L512,443.2L512,427.9L514,425L518.9,419.5L521.8,417.8L522.8,417L523.3,416.1ZM557.1,383.8L558.6,390.1L559.2,390.4L560.9,392L562.3,392.4L564.3,392.5L565.5,392.9L566.5,394.4L566.3,396.2L564.2,396.7L563.3,398.1L562.3,398.5L559.4,399L560,400.4L559.2,401L558.3,403.3L558.5,403.9L556.9,403.8L556.2,405.1L555.8,407.5L554.6,409.6L554.1,408.8L553.1,408.7L552.7,409.9L550.7,409.9L550.8,411.2L551.4,411.2L551.6,412.6L550.5,413.3L551.3,414.1L551.3,415.9L550.1,415.9L550.1,418.4L555.5,418.5L559,418.3L561.1,420.5L562.9,423.4L565.2,428.5L559.5,428.5L556.7,429.2L551.8,429.1L549.7,428.6L551.6,426.9L553.4,425.7L554.3,424.6L554.4,423.3L552.4,421L550,419.7L546.6,419.7L544.8,420.4L543.5,421.9L542.4,426.3L541.5,428.1L539.8,430.1L538.3,431.4L537.4,433L536.8,435.2L537,437.6L536.7,439.5L535.5,441L533,441.6L531,441.1L529.6,439L529.1,436.2L529.8,433.4L532.9,429.2L533.2,426.3L534.5,422.8L535.7,421.2L537.9,420.1L539.2,419L539.6,417.2L541.1,416.4L538.5,413.8L539.8,413.7L539.5,413.1L541.3,412.8L540.9,411.4L547.8,405.1L550.4,402.3L551.2,398.4L550.3,397.8L550.3,395.9L552.4,396.6L554,395.1L553.1,394.3L553.2,393.5L554.2,393.8L555.8,395L556.2,394.1L553.9,392.7L553.4,392L554.8,391L554.1,388.9L549.7,388.6L546.8,388.1L545.8,387.4L545.8,386.6L543.9,387L541.1,385.6L540.3,384.8L540.8,384L545.8,383.9L549.9,384L550,378.5L551.1,378L555.9,378.9L556.5,378.6Z",
        "P.111": "M562.1,401.4L563.3,401L563.7,398.9L565,398L566.1,396.9L566.2,398.5L567.1,398.1L568.4,398.5L569.4,398.2L571.4,399.1L573.6,398.6L573.2,400.1L573.4,400.6L575,400.9L577,400.7L577.8,399.7L579.3,403.1L580.5,404.1L581,403.7L581.7,402L582.3,403.4L583.8,400.9L586.2,401.2L587.9,399.4L589,398.8L589.7,401.1L590.7,400.2L597.6,401.3L598.4,403.7L599.9,404.3L600.7,406.2L602.1,406.8L601.6,409.4L601.9,410.8L601.1,411.2L601.1,412.9L601.7,413.5L600.8,417L599.9,419.4L598.7,419.9L596.2,421.8L594.1,422.9L594.7,424.6L590.6,426.7L590.6,424.6L582.4,429.2L565.4,429.1L565.2,428.5L562.9,423.4L561.1,420.5L559,418.3L555.5,418.5L550.1,418.4L550.1,415.9L551.3,415.9L551.3,414.1L550.5,413.3L551.6,412.6L551.4,411.2L550.8,411.2L550.7,409.9L552.7,409.9L553.1,408.7L554.1,408.8L554.6,409.6L555.8,407.5L556.2,405.1L556.9,403.8L558.5,403.9L558.3,403.3L559.2,401L560,400.4Z",
        "P.112": "M546.3,480.6L544.7,478.3L544.2,476.3L544.9,474.9L546.7,472.9L547,472.1L546.9,465.6L547.1,463.1L547.5,461.8L549.4,461.6L550,460.9L550.9,458L552.1,456.1L553.9,455.5L555.9,455.7L557.3,455.3L558,454.1L558.5,448.1L558.2,445.4L557.6,444.3L555.7,444.3L553.7,444L551.2,443L550.3,444L549.7,445.9L549.5,449.1L547.9,447.7L547.3,446L547.9,443.9L549.9,441.5L551.2,439.5L551.9,437.7L551.5,435.9L550.2,434.6L546.2,433.3L545.5,432.7L545.7,431.8L549.7,428.6L551.8,429.1L556.7,429.2L559.5,428.5L565.2,428.5L565.4,429.1L582.4,429.2L590.6,424.6L590.6,426.7L594.7,424.6L594.1,422.9L596.2,421.8L598.7,419.9L599.2,420.8L613.7,448.7L620.1,460.9L617.3,462.4L615.8,459.7L614.2,459.6L603.2,459.7L603.2,458.3L599.8,458.1L599.4,459.6L595.8,462.8L593.8,464.4L593.2,464.4L594,466.9L597.7,467L599.3,467.7L598.3,468.8L599,469.9L599,471L599.9,471.2L601.3,470.9L601.1,472.3L602,473.5L602.4,475L602.1,476.1L601,476.5L587.6,475.5L587.6,476.4L585.5,476.5L585.5,477.4L580.6,477.3L579.1,476L578.3,475.9L578.3,477.6L576.3,477L575.2,478.2L580.2,480.9L582.5,482.2L547.7,482.2ZM550.2,426.4L545.2,430.2L544.2,432.2L544.3,433.8L545.1,435.2L546,435.6L548.5,435.7L549.4,436.7L549.4,438L548.8,439.7L545,445.2L545.2,447L546.4,449.1L547.8,450.8L549.2,452L550.5,451.4L550.9,450.2L551.4,445.5L553.5,446.1L556.5,446.3L556.7,448.4L556.5,450.8L555.9,453.6L552.9,453.8L551.1,454.7L550.2,455.7L548.4,460L546.6,460.3L545.5,462.5L545.2,465.9L545.3,470.2L544.6,471.6L543.4,472.5L541,473.6L540.2,473.8L536.5,471.7L534.5,471.3L531.5,471.3L526.4,470.4L524.7,470.4L520.9,468.6L519.6,467.6L516.1,465.8L513.4,464.5L512,464.2L512,446.7L512.3,446.4L516.1,442.6L517.2,441.9L520.9,444.8L522.2,445.5L524.3,446.1L525.8,445.9L526.7,444.6L526.8,443.3L526.3,441.6L524.7,438.5L524.6,437.1L525.6,436.5L526.3,437.2L527.9,440.5L529.9,442.9L531.7,443.6L533.9,443.7L537.3,442.2L538.8,439.4L539.1,436.8L539,435.7L539.4,433.8L540.1,432.4L542.8,429.6L543.8,427.5L544.5,425L545.6,422.6L547.2,421.4L549.1,421L550.7,421.7L551.9,422.7L552.8,424.1Z",
        "P.113": "M601.6,419.7L613.1,419.6L619.9,419.7L628.9,419.5L636.1,419.2L642.6,418.6L642.6,417.9L643.9,417.1L644.3,416.4L644.5,414.6L644.3,411.4L643.9,411.1L645,409.7L646.7,412.5L649,414.4L649.9,415.6L651.6,418.8L651.8,419.6L652.2,423.4L653.2,426.2L654.7,429L655,431.6L655.4,433.4L656.4,436.6L656.2,438.8L656.7,440.9L658.6,442.5L659.3,443.6L659.2,445.4L659.5,445.8L659.6,448L660.4,449.8L664,451.8L665.6,453.1L666.2,454.3L653.8,453.8L656.3,482.2L582.5,482.2L580.2,480.9L575.2,478.2L576.3,477L578.3,477.6L578.3,475.9L579.1,476L580.6,477.3L585.5,477.4L585.5,476.5L587.6,476.4L587.6,475.5L601,476.5L602.1,476.1L602.4,475L602,473.5L601.1,472.3L601.3,470.9L599.9,471.2L599,471L599,469.9L598.3,468.8L599.3,467.7L597.7,467L594,466.9L593.2,464.4L593.8,464.4L595.8,462.8L599.4,459.6L599.8,458.1L603.2,458.3L603.2,459.7L614.2,459.6L615.8,459.7L617.3,462.4L620.1,460.9L613.7,448.7L599.2,420.8ZM630.3,429.6L630,430.7L628.6,430.8L627.4,431.3L628.4,433.2L628,435.5L628.5,436.8L629.6,438L629.4,440.2L628.5,440.4L628.7,441.5L628.4,442L626.8,442.3L626.6,443.8L625.7,444.5L625.5,445.3L626.2,447.9L626.7,448.3L626.5,449.6L627.4,451.5L629.1,450.3L629.3,451.2L630.1,452.4L630.4,450.9L631.4,451.5L632.1,450.8L633.3,450.7L633.5,449.8L634,449.8L634.5,447.6L635.3,447.1L637.4,446.9L637.4,445.5L638.6,445.1L638.6,443.4L637.5,443.1L637.5,442.1L638.3,442.1L638.4,441L640.5,441L640.6,435.9L648.6,436L648.5,428.3L648,427.8L643,427.8L643,425L641.7,425.8L640.9,425.2L639.3,425.2L639.3,424.1L638.2,423.7L638.4,422.3L640.8,420.1L640.5,419.4L640.1,420.3L639.2,420.9L637.4,421.2L635.1,422.5L633.6,423L631.4,422.7L629.9,422.8L628.4,423.4L626.5,424.9L627,427L628.7,427.9Z",
        "P.114": "M617.5,345.2L618.5,345.4L619,344.4L619.2,341.4L619.7,340.2L621.3,340.1L621.3,341.4L622.7,341L623.7,341.8L625.7,341.7L625.7,342.6L626.8,342.7L626.7,344.2L627.2,346.3L627.2,347.6L628.2,348.6L627.9,350.5L626.9,350.5L627.5,352.2L626.5,352.8L625.4,350.5L623.4,350.7L623.1,352.3L622.6,352.1L622,353.9L620.9,353.5L620.6,354.2L620,353.9L620,350.9L617.5,348.3L616.3,347.6Z",
        "P.115": "M628.2,348.6L627.2,347.6L627.2,346.3L626.7,344.2L626.8,342.7L625.7,342.6L625.7,341.7L623.7,341.8L622.7,341L621.3,341.4L621.3,340.1L621.7,339.4L622.7,339.5L624.9,338.7L625.4,337L626.1,337.3L626.5,336.2L627.6,336.6L628,336.7L630,339.8L629.7,341.3L630,341.6L635.2,341.4L637.6,341.5L637.6,342.3L636.7,343.6L636.4,347.6L637.3,349.5L635.9,351.1L638,350.7L638.4,351.2L638.4,352.9L638.8,353.1L638.6,356.2L638.2,357.1L636.8,357.9L637,359.4L636.8,359.8L634.3,357.5L632.8,356.4L632.5,355.7L632.8,354.6L631.9,352.7L631.6,351.3L629.5,350.1L628.8,351.2L627.9,350.5Z",
        "P.116": "M637.7,343.1L639.1,343L639.6,345.3L641.3,345.6L641.7,345.3L643.2,346.4L643.5,344.7L644.4,344.7L644.3,343.7L648.2,339.8L648.6,340.3L650.9,340.3L651.3,339.7L652.2,340.8L652.3,341.6L651.1,343.2L650.9,345.3L652.6,346.7L653,347.4L653.5,349.5L653.8,350.4L652.5,349.9L651.5,350.9L650.3,351.1L649.8,349.8L648.5,350.5L646.7,350.9L645.5,349.4L643.7,350.8L640.4,353.6L640.2,352.9L638.8,353.1L638.4,352.9L638.4,351.2L638,350.7L635.9,351.1L637.3,349.5L636.4,347.6L636.7,343.6L637.6,342.3Z",
        "P.117": "M617.7,371.8L616.5,372.4L616.1,372.1L616.2,370.2L615,368.9L613,367.7L611.9,365.5L611.8,363.6L612.2,359.8L612.9,358.7L613.2,357.1L612.9,356.7L613.1,353.5L612.8,352.5L613.3,351.2L614.2,351L615.4,349.7L616.3,347.6L617.5,348.3L620,350.9L620,353.9L620.6,354.2L620.9,353.5L622,353.9L622.6,352.1L623.1,352.3L623.4,350.7L625.4,350.5L626.5,352.8L627.5,352.2L626.9,350.5L627.9,350.5L628.8,351.2L629.5,350.1L631.6,351.3L631.9,352.7L632.8,354.6L632.5,355.7L632.8,356.4L634.3,357.5L636.8,359.8L636.4,360.4L636.1,363L636.7,364.1L636.3,365.9L635.1,366L633.4,366.9L632.5,366.8L631.7,367.7L631.8,368.5L631,368.2L630.5,367.5L629.1,367.8L629,367.2L627.9,367.4L626.2,368.4L625.1,370.3L623.2,371.3L621.4,373.2Z",
        "P.118": "M654.2,349.5L654.6,350.2L655.4,350.3L656.4,351.2L656.7,353.1L657.1,353.7L656.8,355L655.8,355.5L656.7,355.8L656.4,356.7L655.2,356.5L655,357.4L653.9,358.2L652.4,358.1L651.3,357.6L649.1,357.4L649.1,359L648.1,359.8L647.2,359.5L645.6,358.3L645,358.3L643.3,360.6L642.7,360.7L640.7,359.2L638.4,358.6L638.8,356.9L638.2,357.1L638.6,356.2L638.8,353.1L640.2,352.9L640.4,353.6L643.7,350.8L645.5,349.4L646.7,350.9L648.5,350.5L649.8,349.8L650.3,351.1L651.5,350.9L652.5,349.9L653.8,350.4L653.5,349.5Z",
        "P.119": "M637,359.4L636.8,357.9L638.2,357.1L638.8,356.9L638.4,358.6L640.7,359.2L642.7,360.7L643.3,360.6L645,358.3L645.6,358.3L647.2,359.5L648.1,359.8L649.1,359L649.6,359.3L649.7,361.7L651.2,361.6L651.3,362.4L654,362.5L654.6,363.2L654.5,363.9L653.5,365.1L653.3,366.3L651.4,365.9L651.7,366.7L651.1,367.6L651.5,368.5L649.9,369.8L649.6,370.8L650.5,372.6L647.8,374.1L647.2,372.6L645.8,372.4L644.7,371.9L644,372.3L645,368.9L645.8,366.7L645.7,365.3L644.9,363L643.7,363L642.9,363.4L641.6,363.3L640,364.2L638.7,364.4L639.3,362.8L637.9,361.9L638,360.9L636.8,359.8Z",
        "P.120": "M631.6,375.1L632.2,375L633.5,372.6L636.1,370L636.4,369.1L636.1,367.2L636.3,365.9L636.7,364.1L636.1,363L636.4,360.4L636.8,359.8L638,360.9L637.9,361.9L639.3,362.8L638.7,364.4L640,364.2L641.6,363.3L642.9,363.4L643.7,363L644.9,363L645.7,365.3L645.8,366.7L645,368.9L644.5,368.7L642.6,370.2L642.7,371.2L641.4,370.2L640.7,370.4L640,369.9L639.1,371.7L639.1,373L638.1,373.8L639.1,374.4L639.8,375.4L641.2,375.8L641.1,376.6L642.6,377.7L643.4,377.5L643.7,376.7L643.6,374.9L643.7,376.7L643.6,377.2L641,380.7L640.7,380.8L640.3,382.8L641.4,383.6L641.7,384.4L641.8,387L639.4,385.7L638,387L638.3,387.7L637.6,387.6L636.5,386.2L637.4,385.8L637,384.7L637,382.9L637.9,380.9L635.1,378.6L632.6,377.8L631.8,377.3Z",
        "P.121": "M621.4,391.1L624.3,389L625.8,388.2L625.8,387L627,386.3L626.8,385.6L625.5,384.4L625.6,382L625.9,379.4L625.4,378.6L625.8,377.6L623.5,378.8L622.7,376.6L621.8,376.1L620.7,376.1L620.7,375.6L622.1,373.9L621.4,373.2L623.2,371.3L625.1,370.3L626.2,368.4L627.9,367.4L629,367.2L629.1,367.8L630.5,367.5L631,368.2L631.8,368.5L631.7,367.7L632.5,366.8L633.4,366.9L635.1,366L636.3,365.9L636.1,367.2L636.4,369.1L636.1,370L633.5,372.6L632.2,375L631.6,375.1L631.8,377.3L630.7,377.3L631,379.3L630.5,382.3L629.8,383.8L630.5,384.5L629.8,386.8L628.3,387.7L627.2,387.6L627.1,388.3L626.2,389.3L625.3,389.6L623.9,391L622.8,391.6Z",
        "P.122": "M623.9,391L625.3,389.6L626.2,389.3L627.1,388.3L627.2,387.6L628.3,387.7L629.8,386.8L630.5,384.5L629.8,383.8L630.5,382.3L631,379.3L630.7,377.3L631.8,377.3L632.6,377.8L635.1,378.6L637.9,380.9L637,382.9L637,384.7L637.4,385.8L636.5,386.2L637.6,387.6L638.3,387.7L639.8,389L639.6,390.4L640.1,391L640.9,393.8L640.4,398.2L638.7,398.2L638.2,399.4L636.2,399.2L635.4,399.9L634.1,399.3L631.7,400.5L629.3,400.5L628.4,400.8L628.4,399.2L622.9,399.1L623.4,397.6L625,398.2L625.6,397.9L625.6,394.9L624.8,395.3L624.3,394.9L623.6,395.4L623.2,394.8L622.3,395.4L622.1,393.7L623,392.5L622.8,391.6Z",
        "P.123": "M643.7,376.7L643.4,377.5L642.6,377.7L641.1,376.6L641.2,375.8L639.8,375.4L639.1,374.4L638.1,373.8L639.1,373L639.1,371.7L640,369.9L640.7,370.4L641.4,370.2L642.7,371.2L642.6,370.2L644.5,368.7L645,368.9L644,372.3L644.7,371.9L645.8,372.4L647.2,372.6L647.8,374.1L650.5,372.6L651,373.7L650.9,375.9L650.4,377.7L651.3,378.5L652.3,378.9L652.6,378.3L654.7,379.7L655.4,380.8L654.4,381.4L655.1,382.8L654.6,384.4L652.7,386.2L653,387.7L652.9,388.7L647.8,389.2L647.7,385.7L645.3,386L646.2,384.6L646.6,383L647.7,383.1L646.8,381.2L647.7,381.4L648.4,380.2L647.4,377.9L647.5,375.2L645.7,376L643.6,374.9Z",
        "P.124": "M640.9,393.8L640.1,391L639.6,390.4L639.8,389L638.3,387.7L638,387L639.4,385.7L641.8,387L641.7,384.4L641.4,383.6L640.3,382.8L640.7,380.8L641,380.7L643.6,377.2L643.7,376.7L643.6,374.9L645.7,376L647.5,375.2L647.4,377.9L648.4,380.2L647.7,381.4L646.8,381.2L647.7,383.1L646.6,383L646.2,384.6L645.3,386L647.7,385.7L647.8,389.2L652.9,388.7L653,387.7L653.5,388.7L653.5,389.6L654.4,390.3L654.3,391.5L654.1,392.6L654,396.3L648.1,396.3L648.2,401.8L648.2,402.7L647.5,401.8L646,403.1L645.4,402.3L646,402.2L645.8,400.8L645.1,401L644.6,398.8L643.5,399L643.1,396.7L641.9,396.6L640.9,399.1L640.4,398.2Z",
        "P.125": "M627,427L626.5,424.9L628.4,423.4L629.9,422.8L631.4,422.7L633.6,423L635.1,422.5L637.4,421.2L639.2,420.9L640.1,420.3L640.5,419.4L640.8,420.1L638.4,422.3L638.2,423.7L639.3,424.1L639.3,425.2L640.9,425.2L641.7,425.8L643,425L643,427.8L648,427.8L648.5,428.3L648.6,436L640.6,435.9L640.5,441L638.4,441L638.3,442.1L637.5,442.1L637.5,443.1L638.6,443.4L638.6,445.1L637.4,445.5L637.4,446.9L635.3,447.1L634.5,447.6L634,449.8L633.5,449.8L633.3,450.7L632.1,450.8L631.4,451.5L630.4,450.9L630.1,452.4L629.3,451.2L629.1,450.3L627.4,451.5L626.5,449.6L626.7,448.3L626.2,447.9L625.5,445.3L625.7,444.5L626.6,443.8L626.8,442.3L628.4,442L628.7,441.5L628.5,440.4L629.4,440.2L629.6,438L628.5,436.8L628,435.5L628.4,433.2L627.4,431.3L628.6,430.8L630,430.7L630.3,429.6L628.7,427.9Z",
        "P.126": "M710.6,420.1L714.3,411L713.3,408.9L714.1,408.1L718,405.9L718,425.5L717.9,425.4L716.2,425L714.3,425.4L713.6,423.8L709.4,423.1ZM717.8,379.8L717.9,376.6L718,376.4L718,381ZM717.5,357.7L716.4,355.7L715.7,353.6L715.4,351.2L715.6,347.5L715.5,344.2L715,341.1L713.5,337.8L711.6,334.8L708.9,331.8L706.6,330.1L704.3,328.9L701.7,328.3L705.8,327L708.2,325.8L709.6,324.5L710.2,323.2L710.7,319.6L711.6,318.3L713.1,318.1L715.1,318.8L716,319.6L717.3,321.9L718,322.8L718,358.8ZM717.6,428.3L718,426.7L718,428.4Z",
        "P.128": "M666.2,454.3L696.7,455.5L704.3,436.9L707.3,428.4L709.4,423.1L713.6,423.8L714.3,425.4L716.2,425L717.9,425.4L718,425.5L718,426.7L717.6,428.3L718,428.4L718,482.2L690,482.2L689.3,481.5L687.8,481.2L686.8,480.4L685.9,480.6L685.1,482.2L678.2,482.2L677.5,480.4L678.5,479.8L676.4,475.4L673.5,476.6L673.4,477.4L669.3,475.6L668.9,476L666.4,475.5L666.4,474.8L664.4,474.8L664.5,473.9L663.5,473.7L660.4,474.4L657.3,475.4L657.3,476.1L655.8,476.3L653.8,453.8Z",
        "P.130": "M653.8,453.8L655.8,476.3L657.3,476.1L657.3,475.4L660.4,474.4L663.5,473.7L664.5,473.9L664.4,474.8L666.4,474.8L666.4,475.5L668.9,476L669.3,475.6L673.4,477.4L673.5,476.6L676.4,475.4L678.5,479.8L677.5,480.4L678.2,482.2L656.3,482.2ZM685.9,480.6L686.8,480.4L687.8,481.2L689.3,481.5L690,482.2L685.1,482.2Z"
      },
      borders: [
        "M701.7,328.4L698.9,328.7L695.7,328.4L691.5,327.1L687.9,325.2L683.6,322.8L677.4,319.1L674.8,316.9L672.6,314.3L670.7,310.6L669.8,308.5L668.5,307.1L665.7,305.8L665.6,305.8L664.9,305.1L664.5,303.8L664.2,298.9L663.8,296.2L663.2,294.4L661.8,292L718,292L718,322.8L717.3,322L715.9,319.7L715.1,318.8L713.1,318.2L711.6,318.3L710.7,319.6L710.2,323.2L709.6,324.5L708.2,325.8L705.8,327.1Z",
        "M552.8,424.1L550.2,426.4L545.2,430.2L544.2,432.2L544.3,433.7L545.2,435.1L546.1,435.6L548.5,435.7L549.4,436.7L549.4,438L549.4,438.1L548.8,439.7L545.1,445.2L545.2,447L546.4,449.1L547.8,450.8L549.2,452L550.4,451.4L550.8,450.2L551.3,445.5L551.4,445.5L553.5,446.1L556.5,446.3L556.6,446.3L556.7,448.4L556.5,450.8L555.9,453.6L552.9,453.8L551.1,454.7L550.2,455.7L548.4,460L546.6,460.3L545.5,462.5L545.2,465.9L545.3,470.2L545.3,470.3L544.6,471.6L543.4,472.5L541,473.7L540.2,473.8L536.4,471.7L534.5,471.3L531.5,471.3L526.4,470.4L524.7,470.4L520.9,468.7L519.6,467.7L516.1,465.8L513.4,464.6L512,464.2L512,446.7L512.3,446.4L516.1,442.5L517.2,441.9L521,444.7L522.2,445.5L524.3,446L525.8,445.8L526.6,444.6L526.7,443.3L526.3,441.6L524.7,438.5L524.6,437.1L525.6,436.5L525.7,436.5L526.3,437.1L527.9,440.4L529.9,442.9L531.7,443.6L533.9,443.7L537.3,442.1L538.8,439.4L539,436.8L538.9,435.7L538.9,435.6L539.3,433.8L540.1,432.4L542.8,429.6L543.8,427.5L544.5,425L545.6,422.6L547.2,421.4L549.1,420.9L550.8,421.7L551.9,422.7ZM514,425L518.9,419.5L521.8,417.8L522.8,417L523.3,416.1L524.5,413.9L526.2,410.9L526.2,410.8L528.4,407.8L527.6,403.1L527.7,395.4L527.2,391.8L526,388L523.5,383.6L520.4,380L517.9,376.6L516,373.3L516,373.2L515.5,371.2L515,368L514.4,361.7L513.9,359.1L512.9,356.9L512.9,356.8L512.8,356.8L512.4,354L512.4,353.9L512,349.3L512,345.8L512,292L661.9,292L663.2,294.3L663.8,296.2L663.9,296.2L664.2,298.9L664.6,303.8L664.9,305L665.7,305.8L668.6,307L669.8,308.5L670.7,310.5L672.7,314.2L674.8,316.9L677.4,319L683.7,322.7L688,325.2L691.5,327.1L695.7,328.3L698.9,328.6L701.7,328.3L704.3,328.9L706.6,330.1L706.7,330.1L708.9,331.8L711.6,334.8L713.5,337.8L715.1,341.1L715.5,344.2L715.6,347.5L715.4,351.2L715.7,353.6L716.4,355.7L717.5,357.7L717.6,357.7L718,358.7L718,376.5L718,376.6L717.8,379.8L718,380.9L718,406L714.1,408.1L713.3,408.9L714.3,411L710.6,420.1L709.4,423.1L707.4,428.4L704.3,436.9L696.7,455.5L696.7,455.6L666.2,454.3L653.9,453.8L656.3,482.2L547.6,482.2L546.3,480.7L544.7,478.3L544.2,476.3L544.9,474.9L546.7,472.9L546.9,472.1L546.9,465.6L547.1,463.1L547.1,463L547.5,461.8L549.4,461.5L550,460.9L550.9,458L552.1,456.1L553.9,455.5L555.9,455.6L557.3,455.3L558,454.1L558.5,448.1L558.2,445.4L557.6,444.3L555.7,444.3L553.7,444L553.6,444L551.2,443.1L550.3,444L549.8,445.9L549.5,449.1L549.5,449.2L549.4,449.2L547.9,447.7L547.3,446L547.9,443.8L549.9,441.5L551.2,439.4L551.9,437.7L551.5,435.9L550.2,434.6L546.2,433.3L545.5,432.7L545.6,431.8L549.6,428.6L551.6,426.9L553.3,425.7L554.3,424.6L554.3,423.3L552.4,421L550,419.7L546.6,419.7L544.8,420.5L543.5,421.9L542.4,426.3L541.5,428.1L541.5,428.2L539.8,430.1L538.4,431.5L537.4,433L536.9,435.2L537.1,437.6L536.7,439.5L535.5,441L533,441.6L532.9,441.6L531,441.1L530.9,441.1L529.5,439L529.1,436.2L529.7,433.4L532.9,429.1L533.2,426.3L534.4,422.8L534.5,422.8L535.7,421.2L537.9,420L539.1,419L539.6,417.2L541,416.5L537.6,416.2L536.2,417.3L534.1,419.4L531.9,422.4L530,426.5L529.9,427.3L529.4,429.2L528.1,431.7L525.8,434.1L525.7,434.1L523.7,435.2L522.6,436.6L522.8,439L524.8,442.1L525,443.5L524,444.1L522.7,444L521,443.1L519,441.2L517.3,440.1L515.9,439.8L514.8,440.6L513,442.2L512,443.2L512,427.9ZM622.8,391.6L623.1,392.4L623.1,392.5L623,392.5L622.1,393.8L622.4,395.4L623.2,394.7L623.3,394.7L623.3,394.8L623.6,395.3L624.3,394.9L624.8,395.3L625.6,394.9L625.6,397.9L625.6,398L625,398.2L623.5,397.6L623,399L628.4,399.2L628.5,400.7L629.3,400.4L631.7,400.5L634.1,399.3L634.1,399.2L634.2,399.2L634.2,399.3L635.4,399.9L636.1,399.2L636.2,399.2L638.2,399.4L638.7,398.2L640.4,398.1L640.4,398.2L640.9,399L641.9,396.6L641.9,396.5L642,396.5L643.1,396.7L643.2,396.7L643.6,399L644.6,398.7L644.6,398.8L645.1,400.9L645.8,400.8L646.1,402.2L646,402.2L645.5,402.3L646,403.1L647.4,401.8L647.5,401.8L648.2,402.6L648.2,401.8L648.1,396.3L654,396.3L654,392.6L654.2,391.5L654.4,390.3L653.5,389.7L653.4,389.7L653.4,389.6L653.5,388.8L653,387.7L652.7,386.2L654.6,384.4L655,382.8L654.3,381.4L655.4,380.8L654.7,379.7L652.6,378.4L652.3,378.9L651.3,378.6L651.3,378.5L650.3,377.7L650.3,377.6L650.9,375.9L650.9,373.7L650.5,372.6L649.6,370.8L649.6,370.7L649.9,369.8L649.9,369.7L651.4,368.5L651,367.6L651,367.5L651.7,366.7L651.4,365.9L653.3,366.3L653.5,365.1L653.5,365L654.5,363.9L654.6,363.2L654,362.5L651.3,362.4L651.2,362.4L651.2,361.6L649.7,361.7L649.6,361.7L649.6,359.4L649.1,359L649,357.4L649.1,357.4L651.3,357.5L651.4,357.5L652.4,358.1L653.9,358.2L655,357.4L655.2,356.4L656.4,356.7L656.6,355.9L655.8,355.5L655.8,355.4L656.8,354.9L657.1,353.7L656.7,353.1L656.3,351.2L655.4,350.3L654.6,350.2L654.2,349.5L653.5,349.5L653,347.4L652.6,346.7L650.9,345.4L650.9,345.3L651.1,343.2L652.3,341.6L652.2,340.8L651.3,339.7L650.9,340.4L648.6,340.3L648.2,339.9L644.4,343.7L644.4,344.7L644.4,344.8L643.5,344.8L643.2,346.4L641.7,345.3L641.3,345.6L639.6,345.3L639.5,345.3L639,343L637.7,343.1L637.6,343.1L637.6,342.3L637.6,341.5L635.2,341.4L630,341.7L629.7,341.3L629.9,339.8L627.9,336.7L627.6,336.6L626.5,336.3L626.1,337.3L626.1,337.4L625.4,337.1L625,338.8L624.9,338.8L622.7,339.5L621.7,339.5L621.3,340.1L619.7,340.2L619.2,341.4L619.1,344.4L618.5,345.4L618.5,345.5L617.6,345.2L616.4,347.6L615.4,349.7L614.2,351.1L613.3,351.2L612.8,352.5L613.1,353.5L612.9,356.7L613.2,357.1L612.9,358.7L612.3,359.8L611.8,363.6L611.9,365.5L613,367.7L615,368.9L616.2,370.2L616.1,372.1L616.5,372.4L617.7,371.8L621.4,373.2L622.1,373.9L622.2,373.9L620.7,375.6L620.7,376.1L621.8,376.1L622.7,376.6L623.5,378.7L625.8,377.6L625.4,378.6L625.9,379.4L625.6,382L625.6,384.3L626.8,385.6L627,386.3L627,386.4L625.8,387L625.8,388.2L624.3,389.1L621.5,391.1ZM630.3,429.5L630.3,429.6L630,430.7L628.6,430.8L627.5,431.3L628.4,433.2L628,435.5L628.6,436.8L629.6,438L629.4,440.2L628.5,440.4L628.8,441.5L628.8,441.6L628.4,442.1L626.8,442.4L626.6,443.8L625.7,444.5L625.6,445.3L626.2,447.9L626.7,448.3L626.8,448.3L626.5,449.6L627.4,451.4L629.1,450.2L629.3,451.2L630.1,452.4L630.4,450.9L631.4,451.5L632.1,450.7L633.3,450.7L633.5,449.7L634,449.8L634.4,447.6L634.5,447.6L635.3,447.1L637.3,446.9L637.3,445.5L637.4,445.5L638.5,445.1L638.6,443.4L637.5,443.1L637.4,443.1L637.4,442.1L637.5,442.1L638.3,442.1L638.4,441L638.4,440.9L640.5,441L640.6,435.9L648.5,435.9L648.4,428.3L648,427.8L643,427.8L643,425.1L641.7,425.8L640.9,425.2L639.3,425.2L639.3,424.1L638.2,423.7L638.4,422.3L640.7,420.1L640.5,419.5L640.1,420.3L640.1,420.4L639.3,420.9L639.2,420.9L637.5,421.2L635.1,422.5L635.1,422.6L633.6,423L633.6,423.1L631.4,422.7L629.9,422.8L628.4,423.4L626.6,424.9L627,427L628.7,427.8ZM514.3,393.6L516.7,393.6L519.7,394.5L521.1,395.7L522.1,397.5L522.7,400.5L522.7,403.3L522.4,405.9L521.5,409.2L521,410.6L519.4,413.6L518.1,415.4L517,415.6L514.5,416.4L512.6,417.3L512,417.7L512,394.7Z",
        "M638.2,399.5L636.2,399.3L635.4,399.9L634.1,399.3L631.8,400.6L631.7,400.6L629.3,400.5L628.4,400.8L628.4,399.2L622.9,399.1L622.9,399L623.4,397.6L623.5,397.6L625,398.1L625.6,397.9L625.6,395L624.8,395.4L624.3,395L623.6,395.4L623.5,395.4L623.2,394.8L622.3,395.5L622.3,395.4L622.1,393.7L623,392.4L622.8,391.6L621.4,391.1L621.4,391L624.3,389L625.8,388.2L625.7,387L627,386.3L626.7,385.7L625.5,384.4L625.6,382L625.9,379.5L625.3,378.7L625.3,378.6L625.7,377.7L623.5,378.8L622.7,376.6L621.8,376.2L620.7,376.2L620.7,376.1L620.7,375.6L622.1,373.9L621.4,373.2L617.7,371.9L616.6,372.5L616.5,372.5L616.1,372.1L616,372.1L616.1,370.2L615,369L613,367.8L613,367.7L611.9,365.5L611.8,363.6L612.2,359.8L612.9,358.7L613.1,357.1L612.9,356.7L613,353.5L612.7,352.5L613.2,351.2L613.3,351.2L614.1,351L615.3,349.7L616.3,347.6L617.5,345.2L618.5,345.4L619,344.4L619.2,341.4L619.7,340.2L621.3,340.1L621.7,339.4L622.7,339.4L624.9,338.7L625.3,337L625.4,337L626.1,337.3L626.5,336.2L627.6,336.6L628,336.6L628,336.7L630,339.7L630,339.8L629.7,341.2L630.1,341.6L635.2,341.4L637.6,341.4L637.6,341.5L637.7,342.3L637.7,343L639.1,342.9L639.1,343L639.6,345.3L641.3,345.6L641.7,345.2L643.2,346.3L643.5,344.7L644.4,344.7L644.3,343.7L648.2,339.8L648.7,340.3L650.8,340.3L651.3,339.7L652.2,340.8L652.3,341.6L651.1,343.2L650.9,345.3L652.6,346.6L652.6,346.7L653.1,347.4L653.5,349.4L654.2,349.4L654.3,349.4L654.6,350.2L655.5,350.2L655.5,350.3L656.4,351.2L656.8,353.1L657.2,353.7L656.9,355L655.9,355.5L656.7,355.8L656.5,356.7L656.4,356.7L655.3,356.5L655,357.4L653.9,358.2L653.9,358.3L652.4,358.1L651.3,357.6L649.1,357.5L649.1,359L649.6,359.3L649.7,361.7L651.2,361.5L651.3,361.5L651.3,361.6L651.3,362.3L654,362.5L654.1,362.5L654.6,363.2L654.7,363.2L654.5,363.9L654.5,364L653.5,365.1L653.4,366.4L653.3,366.4L651.5,366L651.8,366.6L651.8,366.7L651.1,367.6L651.5,368.5L649.9,369.8L649.6,370.7L650.5,372.6L651,373.6L651,373.7L650.9,375.9L650.4,377.6L651.3,378.5L652.3,378.8L652.5,378.3L652.6,378.3L654.7,379.7L655.5,380.7L655.5,380.8L655.4,380.8L654.4,381.4L655.1,382.8L655.1,382.9L654.6,384.4L654.6,384.5L652.8,386.2L653,387.7L653.6,388.7L653.5,389.6L654.4,390.3L654.3,391.5L654.1,392.6L654.1,396.3L654,396.3L654,396.4L648.1,396.4L648.2,401.8L648.3,402.7L648.3,402.8L648.2,402.8L648.2,402.7L647.5,401.9L646,403.1L645.4,402.3L645.4,402.2L646,402.2L645.8,400.8L645.1,401L644.6,398.8L643.5,399L643.1,396.7L642,396.6L640.9,399.1L640.4,398.2L638.7,398.3Z",
        "M627,427L626.5,424.9L628.3,423.3L629.8,422.7L629.9,422.7L631.4,422.6L633.6,423L635.1,422.5L637.4,421.2L639.2,420.8L640,420.3L640.4,419.4L640.4,419.3L640.5,419.3L640.5,419.4L640.8,420.1L640.8,420.2L638.5,422.3L638.2,423.7L639.3,424L639.3,424.1L639.3,425.2L640.9,425.2L641.7,425.7L643,425L643.1,427.8L648,427.7L648.5,428.3L648.6,436L640.7,436L640.5,441L638.4,441L638.4,442.1L638.3,442.1L637.5,442.2L637.5,443.1L638.6,443.3L638.6,443.4L638.6,445.1L637.4,445.5L637.4,446.9L635.3,447.2L634.5,447.6L634.1,449.8L634,449.8L633.5,449.8L633.4,450.7L633.3,450.7L632.1,450.8L631.4,451.6L630.4,451L630.2,452.4L630.2,452.5L630.1,452.5L629.3,451.2L629.1,450.3L627.4,451.5L626.4,449.6L626.7,448.3L626.2,448L626.2,447.9L625.5,445.3L625.6,444.5L626.5,443.8L626.7,442.3L626.8,442.3L628.3,442L628.7,441.5L628.5,440.4L628.5,440.3L629.4,440.2L629.5,438L628.5,436.8L627.9,435.5L628.4,433.2L627.4,431.3L628.6,430.7L629.9,430.6L630.3,429.6L628.7,427.9Z",
        "M653.8,453.8L653.8,453.7L666.2,454.3L696.6,455.5L704.2,436.8L707.3,428.4L709.4,423.1L710.5,420.1L714.2,411L713.2,408.9L714.1,408.1L718,405.9L718,482.2L656.3,482.2ZM717.5,357.7L716.4,355.7L715.6,353.6L715.4,351.2L715.5,347.5L715.5,344.2L715,341.1L713.5,337.8L711.6,334.8L708.9,331.9L706.6,330.2L704.3,329L701.7,328.4L701.7,328.3L705.8,327L708.2,325.7L709.6,324.4L710.1,323.2L710.6,319.6L711.6,318.2L713.1,318.1L715.1,318.7L715.1,318.8L716,319.6L717.3,321.9L718,322.7L718,358.8Z"
      ]
    },
    {
      position: [398, 292, 100, 122],
      area: [57.1, 133.2, 33.6, 41],
      seats: {
        "P.015": "M448.2,296.9L446.2,295.8L445.4,294.3L445.6,292L498,292L498,304.6L497.4,303.9L496,304.4L495.1,303.5L495.5,302.1L494.8,300.9L494.2,300.6L493.4,301.1L493,302L491.5,302.6L491.3,301.6L490.6,303L489.9,302.9L490.1,301L487.5,300.6L485.9,300.7L485.5,299L482.7,298.9L481.1,298L481,300.1L480.6,300.4L480,299.6L478.5,299.5L478.1,300.2L477.3,300L476.7,299.2L475.8,299.1L474.1,299.6L472.7,298.6L472.3,298.8L472.3,300.1L471.5,300.2L470.9,299.1L469,299.4L468.7,300.5L467.8,300.1L467.8,299.1L466.3,299.9L462.6,298.9L461.2,297.2L459.3,296L458.5,295.8L457.1,296.1L456.8,294.8L456.1,294.7L454.8,295.7L453.5,294.5L452.5,296.1L451.1,297.5L449.9,298.1Z",
        "P.017": "M490.9,340.2L491.1,332.8L491.8,322.1L492,316.6L492.1,309.5L492,306.2L491.5,302.6L493,302L493.4,301.1L494.2,300.6L494.8,300.9L495.5,302.1L495.1,303.5L496,304.4L497.4,303.9L498,304.6L498,347.4L497.1,347.1L497.1,348.1L495,349.5L493.6,349L492.3,349.4L490.9,349.3L490.9,345.9Z",
        "P.018": "M486.4,411.1L485.4,409.2L484.5,409.1L483.5,410.3L482.3,409.4L481.8,408.4L481.9,407L483.1,404.5L483.7,402.4L484.8,401.9L487.6,402.1L490.3,402.7L493.5,403.8L494.8,403.9L496,403.4L496.5,401.9L496.5,399L495.8,390.8L495,384.8L493.8,377.1L492.6,367.5L491.7,358.7L490.9,349.3L492.3,349.4L493.6,349L495,349.5L497.1,348.1L497.1,347.1L498,347.4L498,414L495.7,414L495.2,413.2L494.1,412.8L493.2,413.1L492.8,414L486.7,414Z",
        "P.041": "M452.7,310.5L451.5,303.1L450,300.6L448.9,300L446.6,299.6L445.8,298.7L446.8,298.3L449.9,298.1L451.1,297.5L452.5,296.1L453.5,294.5L454.8,295.7L456.1,294.7L456.8,294.8L457.1,296.1L458.5,295.8L459.3,296L461.2,297.2L462.6,298.9L466.3,299.9L467.8,299.1L467.8,300.1L468.7,300.5L469,299.4L470.9,299.1L471.5,300.2L472.3,300.1L472.3,298.8L472.7,298.6L474.1,299.6L475.8,299.1L476.7,299.2L477.3,300L478.1,300.2L478.5,299.5L480,299.6L480.6,300.4L481,300.1L481.1,298L482.7,298.9L485.5,299L485.9,300.7L487.5,300.6L490.1,301L489.9,302.9L490.6,303L491.3,301.6L491.5,302.6L492,306.2L492.1,309.5L492,316.6L490.8,316.5L489.8,315.4L489.1,316L486.8,316.7L485.5,319L484.3,318.8L485.5,314.4L482.9,313.3L482.6,312.9L481.4,314.6L482,315.7L480.5,316.3L479.4,318L478.8,318.2L474.3,318L474.2,315.8L472.8,315.8L472.8,316.8L471,316L467.8,316.1L467.3,315.7L468.8,315.3L468.8,314.7L467.2,314.1L464.9,314.1L463,313.7L461.2,314.6L460,313.6L456.8,315.8L456,315.7L453.4,316.4Z",
        "P.042": "M454.5,324.8L453.4,316.4L456,315.7L456.8,315.8L460,313.6L461.2,314.6L463,313.7L464.9,314.1L467.2,314.1L468.8,314.7L468.8,315.3L467.3,315.7L467.8,316.1L471,316L472.8,316.8L472.8,315.8L474.2,315.8L474.3,318L478.8,318.2L479.4,318L480.5,316.3L482,315.7L481.4,314.6L482.6,312.9L482.9,313.3L485.5,314.4L484.3,318.8L485.5,319L486.8,316.7L489.1,316L489.8,315.4L490.8,316.5L492,316.6L491.8,322.1L491.1,332.8L490,332.5L489.5,331.4L488,331.8L487.5,330.9L485.1,331.4L484.2,330.7L483.5,331L482.5,332.5L481.6,332.6L480.4,331.8L479.1,331.6L478.6,330.9L476.8,329.9L476.3,330.3L475.3,329.8L474.9,328.5L474.2,328.4L473.7,329.3L472.7,328.1L472,328.4L471.2,327.1L470.4,326.6L469.7,327.1L470.1,328.8L469.5,328.5L469.3,329.8L470.8,330L471.2,328.9L471.5,329.9L470.4,330.9L469.7,330.3L469.8,331.5L468.8,331.6L469.1,330.4L468.6,330.5L468.1,331.8L467.5,331.8L467.2,330.6L466.4,331.3L466.5,332.2L465.2,331.4L463.9,331.1L463,332.8L462.5,332.8L461.8,331.8L462.3,330.9L462.1,330L461.3,329.6L461.6,328.2L460.3,327.4L460,325.7L458.8,325.9L458.7,326.8L457.8,327.3L458.8,328.1L457.5,328.8L456.1,329.1L454.7,328.6Z",
        "P.043": "M455.2,340.4L454.6,340.9L454.2,342.5L452.6,343.5L451.3,341.8L451.2,340.2L453.2,335L454.1,332.3L454.7,328.6L456.1,329.1L457.5,328.8L458.8,328.1L457.8,327.3L458.7,326.8L458.8,325.9L460,325.7L460.3,327.4L461.6,328.2L461.3,329.6L462.1,330L462.3,330.9L461.8,331.8L462.5,332.8L460.2,332.7L460.3,333.8L460.9,335.1L460,336.5L461.3,337.4L460.2,338.2L459.4,337.7L458.7,336.3L457.9,336.5L457,337.8L458.1,339.7L457.8,340.2Z",
        "P.044": "M458.1,339.7L457,337.8L457.9,336.5L458.7,336.3L459.4,337.7L460.2,338.2L461.3,337.4L460,336.5L460.9,335.1L460.3,333.8L460.2,332.7L462.5,332.8L463,332.8L463.9,331.1L465.2,331.4L466.5,332.2L466.4,331.3L467.2,330.6L467.5,331.8L468.1,331.8L468.6,330.5L469.1,330.4L468.8,331.6L469.8,331.5L469.7,330.3L470.4,330.9L471.5,329.9L471.2,328.9L470.8,330L469.3,329.8L469.5,328.5L470.1,328.8L469.7,327.1L470.4,326.6L471.2,327.1L472,328.4L472.7,328.1L473.7,329.3L474.2,328.4L474.9,328.5L475.3,329.8L476.3,330.3L476.8,329.9L478.6,330.9L479.1,331.6L480.4,331.8L481.6,332.6L482.5,332.5L483.5,331L484.2,330.7L485.1,331.4L487.5,330.9L488,331.8L489.5,331.4L490,332.5L491.1,332.8L490.9,340.2L490.9,345.9L488.8,345.3L488.4,344.9L487.1,345.3L485.1,345L483.7,344.1L483.2,343.3L481.7,342.5L479.3,343.4L477.2,343L476.6,347.5L475.4,347.6L474.8,348L474.1,347.3L473.3,347.2L472.3,347.9L470.5,347.6L469.8,347.8L467.7,348.7L466.6,348.7L461.7,346.7L462.2,346L459,344.2L459.9,342.3L458.9,341.6L458.5,340.1L457.8,340.2Z",
        "P.045": "M470.5,347.6L472.3,347.9L473.3,347.2L474.1,347.3L474.8,348L475.4,347.6L476.6,347.5L477.2,343L479.3,343.4L481.7,342.5L483.2,343.3L483.7,344.1L485.1,345L487.1,345.3L488.4,344.9L488.8,345.3L490.9,345.9L490.9,349.3L491.7,358.7L492.6,367.5L490.6,365.1L488.7,364.3L487,364.5L485.2,364.3L484.5,365.1L482.3,366.1L480.1,366L479.4,365.8L478.6,363.7L477.9,363.2L475.1,360.1L473.9,359.9L473.7,359.1L472.1,358.3L471.6,356.3L469.8,354.4L470.8,351.6L469.8,351.6L468.8,351L469.2,350.7L469.8,347.8Z",
        "P.046": "M454.2,342.5L454.6,340.9L455.2,340.4L457.8,340.2L458.5,340.1L458.9,341.6L459.9,342.3L459,344.2L462.2,346L461.7,346.7L466.6,348.7L467.7,348.7L469.8,347.8L469.2,350.7L468.8,351L469.8,351.6L470.8,351.6L469.8,354.4L471.6,356.3L472.1,358.3L473.7,359.1L473.9,359.9L475.1,360.1L477.9,363.2L478.6,363.7L479.4,365.8L480.1,366L479.1,369.3L480,373.7L482.7,375.3L484.6,376.2L484.6,376.7L483.3,377.9L483.8,378.5L485.8,378.6L488.5,378.1L488.1,379.2L488.9,379.8L488.2,380.9L487.9,382.4L486.6,384.2L485.6,384.1L485,382.9L484.1,382.3L482,382.9L482.1,383.5L481.3,383.3L481.1,384.3L480.5,383.8L478.7,384.7L478.1,383.2L477.2,383.2L477.7,382.5L477,382.3L477.3,381.3L476.2,381.3L475.5,380.6L474.4,381.3L474.3,382.5L473,382.9L471.6,384.5L468.7,386.3L466.5,385.2L465.8,384.1L465.1,381.6L464.7,379.3L463.6,376.1L461.9,373L462.2,371.9L463.2,370.5L465.2,368.7L463.7,366.8L463.1,364.1L462.6,362.6L460.5,359.6L460.5,358.7L461.2,356.1L462.5,354.2L460.2,353.9L458.2,352.9L456.2,351L455,349.1L454.2,346.7L454,343.4L452.6,343.5Z",
        "P.047": "M461.6,402.2L462.6,399.5L463.2,398.2L464.4,397.1L466.4,396.1L465.3,394.7L464.8,392.7L465,389.7L465.6,388.4L466.7,387.3L468.7,386.3L471.6,384.5L473,382.9L474.3,382.5L474.4,381.3L475.5,380.6L476.2,381.3L477.3,381.3L477,382.3L477.7,382.5L477.2,383.2L478.1,383.2L478.7,384.7L480.5,383.8L481.1,384.3L481.3,383.3L482.1,383.5L482,382.9L484.1,382.3L485,382.9L485.6,384.1L486.6,384.2L487.9,382.4L488.2,380.9L488.9,379.8L488.1,379.2L488.5,378.1L485.8,378.6L483.8,378.5L483.3,377.9L484.6,376.7L484.6,376.2L482.7,375.3L480,373.7L479.1,369.3L480.1,366L482.3,366.1L484.5,365.1L485.2,364.3L487,364.5L488.7,364.3L490.6,365.1L492.6,367.5L493.8,377.1L495,384.8L495.8,390.8L496.5,399L496.5,401.9L496,403.4L494.8,403.9L493.5,403.8L490.3,402.7L487.6,402.1L484.8,401.9L483.7,402.4L483.1,404.5L475.2,405.4L470.4,405.8L465.7,406.2L460.7,406.9Z",
        "P.048": "M424.8,320L425.6,320.2L426.4,321L428.1,320.9L429.3,321.2L429.9,321.9L430,323.6L431.9,323.7L433.3,323.3L434.2,324.2L437.2,324.4L437.2,324.8L438.6,325.2L438.5,327.2L437.8,329.2L437,329.4L437.8,330.7L440,332.5L438.9,334L438.7,336.8L438,336.6L436.2,335.4L435.8,334.7L435.2,335.1L435.6,336L435.6,338L433.8,338.5L431.5,338.7L431,338.4L427.2,340.5L426,340.7L424,343.2L424.5,344.1L424.4,345.1L423.4,345.1L423.1,344L421.8,343.1L421.4,343.4L419.9,340.7L421.6,338.5L421.3,336.5L422.7,335.5L421.5,335.8L421.8,334.5L421.5,331.9L421.1,331.2L420.8,328.8L421.5,327.2L421,326.6L421.6,324.9L420.5,324.2Z",
        "P.049": "M438.9,334L440,332.5L441.8,333.6L445.7,334.6L445.9,335.5L445.4,336.4L444,337.2L444.3,338.4L443.2,339.5L442.3,338.8L440.8,338.8L440.4,337L438.7,336.8Z",
        "P.050": "M435.6,336L435.2,335.1L435.8,334.7L436.2,335.4L438,336.6L438.7,336.8L440.4,337L440.8,338.8L442.3,338.8L443.1,339.6L441.1,341.5L441.5,342.5L440,342L439.2,343.6L439.3,344.7L436.8,344.7L435.6,342.1L435.9,339.4L435.6,338Z",
        "P.051": "M424,343.2L426,340.7L427.2,340.5L431,338.4L431.5,338.7L433.8,338.5L435.6,338L435.9,339.4L435.6,342.1L436.8,344.7L439.3,344.7L439.8,345L439.4,346L439.3,348.7L438.5,350.8L437.9,350.1L438.1,349L437.6,348.8L437.3,347.3L435.7,347.4L434.6,346.1L434.6,345.2L433.8,345.4L433.5,346.3L434.3,346.6L434,348L433.2,347.8L433.1,348.8L432.3,349.9L433.3,350.1L433,351.6L433.1,352.9L432.1,354.1L430.9,354L430.1,354.9L430.1,356.3L429.6,356.3L429.1,355L428,354.5L427.4,353.3L426.5,352.5L425.8,351.1L426.4,350.4L425.7,348.6L425.8,347.5L424.6,347.4L424.5,346.8L425.2,346.1L425.2,344.1L424.5,344.1Z",
        "P.052": "M430.1,356.3L430.1,354.9L430.9,354L432.1,354.1L433.1,352.9L433,351.6L433.3,350.1L432.3,349.9L433.1,348.8L433.2,347.8L434,348L434.3,346.6L433.5,346.3L433.8,345.4L434.6,345.2L434.6,346.1L435.7,347.4L437.3,347.3L437.6,348.8L438.1,349L437.9,350.1L438.5,350.8L437.8,353.8L438,354.8L437.5,356.1L436.5,357L435.1,359.9L435.2,360.5L433.5,366L432.7,366.8L433,368.4L431.3,370.3L430.8,371.9L431.3,372.6L431,373.6L429.2,373.7L428.6,371.7L427.5,370L426.2,369L424.7,368.2L424.4,368.4L425.3,366.8L426.9,364.7L428.2,364.5L429.1,363.5L427.9,363.2L427.6,362.4L426.6,361.8L426.4,360.7L424.6,360.2L425,359.4L426.2,360L426.6,359.1L426.5,357.5L428.2,358.1L428.6,356.7L429.6,356.3Z",
        "P.053": "M428.6,356.7L428.2,358.1L426.5,357.5L426.6,359.1L426.2,360L425,359.4L424.6,360.2L426.4,360.7L426.6,361.8L427.6,362.4L427.9,363.2L429.1,363.5L428.2,364.5L426.9,364.7L425.3,366.8L424.4,368.4L422.9,368.6L422.7,369.6L422,369.5L421,367.9L419.2,366.9L417.1,366.8L416.8,368.3L415.3,367.7L413.8,368L413.3,368.6L412.2,368.6L411.1,367.9L408.9,368.2L408.1,369.5L408.2,371.5L407.4,370.9L407.3,369.5L406.6,368.6L406.3,367.2L407.7,364.8L407.7,362.3L408.4,361.7L409.7,361.3L410.1,362L410.9,361L410.6,354.4L410.1,352.2L409.3,349.5L408.9,347.3L408.9,345.1L410,341.2L409.5,341L409.9,339.7L410.8,335.3L410.7,334.4L408.9,334L408.9,332.6L407.6,332.5L406.1,331.5L407,329.7L406.3,329.3L406.7,328.2L407.8,327L407.1,324.8L407.3,324.1L405.7,322.8L406.1,321.6L408.2,321.1L408.4,322.7L409.7,322.9L410.5,322.4L411.3,323.6L412.4,323.4L412.2,324.7L412.9,325.3L415.2,325.3L417.3,324.2L418.9,324.7L420.5,324.2L421.6,324.9L421,326.6L421.5,327.2L420.8,328.8L421.1,331.2L421.5,331.9L421.8,334.5L421.5,335.8L422.7,335.5L421.3,336.5L421.6,338.5L419.9,340.7L421.4,343.4L421.8,343.1L423.1,344L423.4,345.1L424.4,345.1L424.5,344.1L425.2,344.1L425.2,346.1L424.5,346.8L424.6,347.4L425.8,347.5L425.7,348.6L426.4,350.4L425.8,351.1L426.5,352.5L427.4,353.3L428,354.5L429.1,355L429.6,356.3Z",
        "P.057": "M484.6,413.2L483.5,412.2L482.9,412.9L480.9,413.6L480.4,412.4L479,413.6L479.7,413.9L479.7,414L456.9,414L458.9,410.4L460.7,406.9L465.7,406.2L470.4,405.8L475.2,405.4L483.1,404.5L481.9,407L481.8,408.4L482.3,409.4L483.5,410.3L484.5,409.1L485.4,409.2L486.4,411.1L486.7,414L486.6,414Z",
        "P.058": "M479.7,413.9L479,413.6L480.4,412.4L480.9,413.6L482.9,412.9L483.5,412.2L484.6,413.2L486.6,414L479.7,414ZM493.2,413.1L494.1,412.8L495.2,413.2L495.7,414L492.8,414Z"
      },
      borders: [
        "M486.4,411.1L485.4,409.2L484.5,409.1L483.5,410.3L482.3,409.4L481.8,408.4L481.9,407L481.9,406.9L483,404.5L483.7,402.4L483.7,402.3L484.8,401.9L487.6,402.1L490.3,402.7L493.6,403.8L494.8,403.9L496,403.4L496.5,401.9L496.5,399L495.7,390.8L495,384.8L493.8,377.1L492.6,367.5L491.7,358.7L490.9,349.3L490.9,345.9L490.9,340.2L491,332.8L491.7,322.1L492,316.6L492.1,309.5L492,306.2L491.5,302.6L491.3,301.7L490.6,303L489.9,302.9L490.1,301.1L487.5,300.6L485.9,300.7L485.8,300.7L485.5,299L482.7,298.9L481.2,298L481.1,300.1L481,300.1L480.6,300.4L480,299.6L478.5,299.6L478.1,300.2L477.3,300L476.7,299.2L475.8,299.2L474.1,299.6L472.7,298.6L472.3,298.9L472.3,300.1L472.3,300.2L471.5,300.3L471.5,300.2L470.9,299.1L469,299.4L468.8,300.5L468.7,300.5L467.8,300.1L467.8,299.2L466.3,299.9L462.6,299L462.6,298.9L461.2,297.2L459.3,296L458.5,295.8L457.1,296.1L456.8,294.9L456.1,294.7L454.8,295.7L454.7,295.7L453.5,294.5L452.5,296.2L451.1,297.5L450,298.1L449.9,298.1L448.2,296.9L446.2,295.8L445.4,294.3L445.6,292L498,292L498,414L495.7,414L495.2,413.2L494.1,412.8L493.2,413.2L492.8,414L486.6,414Z",
        "M438,354.8L437.5,356.1L436.6,357L435.2,359.9L435.2,360.5L433.5,366L432.7,366.8L433,368.3L433,368.4L431.3,370.3L430.8,371.9L431.3,372.6L431.4,372.6L431.1,373.6L431,373.6L429.2,373.8L429.2,373.7L428.5,371.7L427.5,370.1L426.2,369L424.7,368.2L424.4,368.4L422.9,368.6L422.7,369.6L422,369.5L420.9,367.9L419.2,366.9L417.1,366.8L416.9,368.3L416.8,368.3L415.3,367.7L413.8,368L413.3,368.7L412.2,368.6L411.1,367.9L408.9,368.2L408.1,369.5L408.2,371.5L407.4,370.9L407.2,369.5L406.5,368.7L406.3,367.2L407.7,364.8L407.7,362.3L408.4,361.6L409.7,361.3L409.8,361.3L410.1,361.9L410.8,361L410.6,354.4L410.1,352.2L409.3,349.5L408.9,347.3L408.9,345.1L410,341.2L409.5,341L409.9,339.7L410.8,335.3L410.7,334.4L408.9,334L408.8,334L408.9,332.6L407.6,332.6L407.6,332.5L406.1,331.6L406.1,331.5L407,329.7L406.3,329.3L406.7,328.2L406.7,328.1L407.8,327L407.1,324.9L407.1,324.8L407.3,324.1L405.7,322.8L406.1,321.6L408.2,321L408.2,321.1L408.4,322.7L409.7,322.9L410.5,322.3L410.6,322.3L410.6,322.4L411.3,323.6L412.4,323.4L412.2,324.7L412.9,325.3L415.2,325.2L417.3,324.2L418.9,324.7L420.5,324.1L424.8,320L425.6,320.2L426.4,321L428.1,320.8L429.3,321.2L429.9,321.9L430,323.6L431.9,323.6L433.3,323.3L434.2,324.2L437.2,324.4L437.3,324.4L437.2,324.8L438.6,325.1L438.7,325.1L438.7,325.2L438.5,327.2L437.8,329.2L437.1,329.4L437.8,330.7L440,332.5L441.8,333.6L445.7,334.6L445.8,334.6L445.9,335.5L445.4,336.4L444.1,337.2L444.3,338.4L443.2,339.5L442.6,339.1L443.1,339.5L443.1,339.6L441.1,341.5L441.5,342.5L441.5,342.6L440,342L439.2,343.6L439.3,344.7L439.8,345L439.4,346L439.3,348.7L438.5,350.8L437.8,353.8ZM452.6,343.5L452.5,343.5L451.3,341.8L451.2,341.8L451.2,340.2L453.2,335L454.1,332.3L454.7,328.6L454.4,324.8L453.4,316.4L452.6,310.5L451.5,303.1L450,300.6L448.9,300.1L446.6,299.6L445.8,298.7L445.8,298.6L446.8,298.3L449.9,298.1L451.1,297.5L452.5,296.1L453.5,294.5L453.5,294.4L454.8,295.7L456.1,294.7L456.8,294.8L456.9,294.8L457.1,296.1L458.5,295.8L459.3,295.9L459.4,295.9L461.2,297.2L462.6,298.9L466.3,299.9L467.8,299.1L467.8,300.1L468.7,300.4L469,299.4L470.9,299L471.5,300.2L472.3,300.1L472.3,298.8L472.7,298.6L474.1,299.6L475.7,299.1L475.8,299.1L476.7,299.1L476.8,299.1L477.3,300L478.1,300.1L478.5,299.5L480,299.6L480.6,300.3L481,300L481.1,298L482.7,298.9L485.5,298.9L485.6,298.9L485.6,299L485.9,300.7L487.5,300.5L487.6,300.5L490.1,301L489.9,302.9L490.6,303L491.3,301.6L491.5,302.6L492,306.2L492.2,309.5L492.1,316.6L491.8,322.1L491.1,332.8L490.9,340.2L490.9,345.9L491,349.3L491.7,358.7L492.7,367.5L493.8,377.1L495,384.7L495,384.8L495.8,390.8L496.5,398.9L496.5,399L496.6,401.9L496.1,403.5L496,403.5L494.8,403.9L493.5,403.8L490.3,402.8L487.6,402.1L484.8,401.9L483.8,402.4L483.1,404.5L475.2,405.5L470.4,405.8L465.7,406.3L460.7,406.9L460.6,406.9L461.6,402.2L462.5,399.5L463.2,398.2L464.4,397.1L466.4,396.1L465.3,394.7L464.8,392.7L465,389.7L465.6,388.4L466.7,387.3L468.6,386.3L466.5,385.2L466.4,385.2L465.8,384.1L465.1,381.6L464.7,379.3L463.6,376.1L461.9,373L462.1,371.9L463.2,370.5L465.1,368.7L463.7,366.9L463.7,366.8L463.1,364.1L462.6,362.6L460.5,359.6L460.5,358.7L461.2,356.1L462.4,354.2L460.2,353.9L458.2,353L456.2,351L455,349.1L454.2,346.7L454,343.4Z",
        "M458.9,410.4L460.6,406.9L465.7,406.2L470.4,405.7L475.2,405.4L483.1,404.4L483.1,404.5L481.9,407L481.9,408.4L482.3,409.4L483.5,410.3L484.5,409.1L485.4,409.2L486.5,411.1L486.7,414L456.9,414ZM493.2,413.1L494.1,412.8L495.2,413.1L495.2,413.2L495.8,414L492.7,414Z"
      ]
    }
  ]
};



GE15.startSeats();
GE15.startMap();
GE15.startNight();
//#endcode
