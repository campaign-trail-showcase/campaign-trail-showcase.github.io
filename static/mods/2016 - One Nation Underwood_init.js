campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 2016,
            "summary": "<p>Garrett Walker was a failure. Plain and simple. A man of no dignity, now stuck in his final hour.</p><p>We've worked hard to get here, Claire and I. We have worked tirelessly since I was snubbed, for better or worse, of my promised position as Secretary of State. Now I sit as Vice President. Quite the upgrade, huh?</p> You loved watching me come here; now it's time to watch me go further. America made their bed; now I've taken it.",
            "image_url": "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Opening%20Gif.gif",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Underwood.gif",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">To the Player</h4><p>Thank you so much for playing this mod. I've been working on this for nearly half a year, and it is a major step up in size from my first mod. Hopefully a major step up in quality too. For those who don't know House of Cards: it's a Netflix show about Frank Underwood (no duh) as he climbs the political ladder by any means necessary. He murders people and sacrifices the careers of good people like Walker to gain power. This mod might seem like it's praising him, but trust me, it's not.</p><br><p href=\"http://www.dolekemp96.org/main.htm\" target=\"_blank\">Now play the mod again. We need to dethrone W. and TTNW.</p><h4>Special Thanks to</h4><p>Playfuleffect <br>Without him helping with the code, lending me some of his like the variable tracker and tooltips, the mod wouldn't be what it is.<br><br><img src=\"https://file.garden/ajctXfqJL0tJxyhI/playfulleffect\" width=\"120px\"><br><br></p><h4>The codes I used for this mod:</h4><p>Music Player: W.</p> <p>Data visualizer, Dynamic election night: Little Big Man</p><p>Polling Graph: The Major Leagues</p><p>Banner changer: Moonbeam</p><p>State Highlighter: 2025 New Jersey Governor Election</p>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/2012-no-majority.jpg",
            "creator": "Your_Local_Bulgarian",
            "is_historical": true,
            "display_year": "One Nation Underwood",
            "recommended_reading_enabled": true,
            "site_description": "<p>Garrett Walker was a failure. Plain and simple. A man of no dignity, now stuck in his final hour.</p><p>We've worked hard to get here, Claire and I. We have worked tirelessly since I was snubbed, for better or worse, of my promised position as Secretary of State. Now I sit as Vice President. Quite the upgrade, huh?</p> You loved watching me come here; now it's time to watch me go further. America made their bed; now I've taken it."
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 20,
        "year": 2016,
        "is_premium": 0,
        "display_year": "One Nation Underwood"
    }
];

RecReading = true;

campaignTrail_temp.credits = "Your_Local_Bulgarian";

// necessary so that the right election files are loaded -SM
setInterval(() => {
    const electionSelect = document.getElementById("election_id");
    if (electionSelect) {
        if (electionSelect.value === "20") {
            campaignTrail_temp.code2_id = "2016 - One Nation Underwood";
        }
    }
}, 100);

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
            "question_count": 35,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 1201,
        "fields": {
            "first_name": "Francis J.",
            "last_name": "Underwood",
            "election": 20,
            "party": "Democrat",
            "state": "South Carolina",
            "priority": 1,
            "description": "<p><strong>The Blue Dog made of Iron</strong></p><p>Francis J. Underwood, the name everybody fears. I've climbed to the top of the nation all on my own. And you've been along for the ride. Enjoying the fall of democracy. Well, now you've seen it firsthand. We'll just have to make you a bigger show this time.</p><p>I'm not doing this for charity; I'm not doing this for fun. I'm doing this because power is all that matters. When I have it all, I won't let anyone stand in our way ever again. One Nation Underwood. 2020, 2024, 2028, 2032, 2036. A legacy enshrined, never to be tarnished.</p>",
            "color_hex": "#262641",
            "secondary_color_hex": "#515f72",
            "is_active": 1,
            "image_url": "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Underwood%20Portrait.webp",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2016 election.</h3><p>In spite of a hard-fought challenge from Hillary Clinton, you have shocked the world with your election victory.</p><p>On the political front, you have the bully pulpit in your favor, but support in Congress is uncertain. Will you govern as a more traditional conservative, or will you make a break from orthodoxy?</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 2016 election.</h3><p>Many of your supporters are despondent that you have faltered to the likes of Hillary Clinton. Republicans in general believe this was a very winnable election, and are enraged that you came in to blow it. Luckily, there are any number of ways for you to take advantage of your newfound exposure. One rumor even has you founding a television station to profit from the aggrieved sensibilities of your followers. The future is in your hands.</p>",
            "no_electoral_majority_message": "<h3>Wow! You have pulled out the 2016 election.</h3><p>No candidate secured a majority in the Electoral College. However, the Republicans won a majority in Congress and will elevate you to the Presidency. Time will tell how things go in that regard. Any mutual affection between you and Congress is predicted to be short-lived, but you've pulled off a number of surprises to get this far.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1200,
        "fields": {
            "first_name": "The",
            "last_name": "Republicans",
            "election": 20,
            "party": "Republican",
            "state": "National",
            "priority": 2,
            "description": "<p><strong>The Grand Old Party</strong></p><p>The last line of defense against the Underwoods. The GOP has had a field day with the Walker presidency, and it seems that the Underwood presidency will be no different.</p><p>The party is divided, however; the three main candidates running in 2016 are all determined to win the primaries, since that seems like the bigger challenge. Underwood is polling up to 18% lower than the Republicans.</p><p>The three candidates are New York Governor Will Conway, Wyoming Senator Curtis Haas, and Arizona Senator Hector Mendoza.</p>",
            "color_hex": "#792020",
            "secondary_color_hex": "#7d4a4a",
            "is_active": 1,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Republican_Disc.svg/1280px-Republican_Disc.svg.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2016 election.</h3><p>In spite of a hard-fought challenge from Donald Trump, you have become the first woman elected to serve as President.</p><p>On the political front, it is unclear how much of your agenda you will be able to push forward with the current Congress. Hopefully your victory has helped Democrats further down the ballot. Start packing and prepare to move back into the White House!</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 2016 election.</h3><p>Many of your supporters are despondent that you have faltered to the likes of Donald Trump. Many in the left wing of the party are furious that you pushed their candidate aside, only to lose. Time will tell how Trump operates as President. As for you, a long and sometimes ambiguous political career seems to be coming to its end.</p>",
            "no_electoral_majority_message": "<h3>Sorry! You have lost the 2016 election.</h3><p>No candidate secured a majority in the Electoral College. However, the Republicans won a majority in Congress and will elevate Trump to the Presidency. Time will tell how things go in that regard. As for you, a long and sometimes ambiguous political career seems to be coming to its end.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1202,
        "fields": {
            "first_name": "-",
            "last_name": "Meaningless Splinters",
            "election": 20,
            "party": "Libertarian",
            "state": "New Mexico",
            "priority": 3,
            "description": "'",
            "color_hex": "#666666",
            "secondary_color_hex": "#c7c7c7",
            "is_active": 0,
            "image_url": "'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1204,
        "fields": {
            "first_name": "Mike",
            "last_name": "Pence",
            "election": 20,
            "party": "Republican",
            "state": "Indiana",
            "priority": 5,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/mike-pence-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Mike Pence is a former Congressman and the current Governor of Indiana. He is a popular figure among social conservatives and would help assuage concern about Trump among party insiders. He would add executive experience to the ticket and make few mistakes on the campaign trail, but he could also undercut Trump's outsider credentials.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1205,
        "fields": {
            "first_name": "The",
            "last_name": "Triumvirate",
            "election": 20,
            "party": "Republican",
            "state": "Multiple",
            "priority": 6,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Triumverate",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>The current leaders of the Republican Party. William Conway, Hector Mendoza, and Curtis Haas have put aside their differences to focus on negating as much of Underwood's policies as possible. This is a very loose alliance, but it will last at least until the primaries.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1208,
        "fields": {
            "first_name": "Sarah",
            "last_name": "Palin",
            "election": 20,
            "party": "Republican",
            "state": "Alaska",
            "priority": 7,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/sarah-palin-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Sarah Palin is the former Governor of Alaska and ill-fated running mate on John McCain's 2008 ticket. Many people believe that she alienated some moderate support and may have cost McCain the election. On the other hand, she endorsed your candidacy relatively early and is still something of a folk hero on the right. In any case, she would certainly help you grab an even greater share of the headlines this fall.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1206,
        "fields": {
            "first_name": "Ben",
            "last_name": "Carson",
            "election": 20,
            "party": "Republican",
            "state": "Michigan",
            "priority": 7,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/ben-carson-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Ben Carson was a candidate for President in 2016, with a long history within the evangelical community. He has never served in political office, a fact which may be an asset in this election. Carson was one of Trump's first opponents to publicly endorse him, and he consistently polled relatively high in the black community during the primary season. However, he has also made a number of bizarre statements and may be vulnerable to a sustained attack campaign.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1207,
        "fields": {
            "first_name": "Jeff",
            "last_name": "Sessions",
            "election": 20,
            "party": "Republican",
            "state": "Alabama",
            "priority": 8,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/jeff-sessions-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Jeff Sessions, a Senator from Alabama, was the first major Republican politician to endorse your candidacy. He could help shore up some potentially shaky support on the right of the Republican Party. Conversely, Alabama is not competitive, and sustained attacks on Hillary Clinton may be all that is needed to keep that wing in line.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1209,
        "fields": {
            "first_name": "Vacant",
            "last_name": "",
            "election": 20,
            "party": "-",
            "state": "-",
            "priority": 9,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Underwood%20Logo",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "With Walker's resignation, the Vice Presidency has been left empty... for now.",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1210,
        "fields": {
            "first_name": "Bernie",
            "last_name": "Sanders",
            "election": 20,
            "party": "Democrat",
            "state": "Vermont",
            "priority": 10,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/bernie-sanders-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Bernie Sanders was your main opponent in the nomination battle. There's no pretending that the two of you have a warm relationship, but he does have fierce support from many of your potential voters. On the other hand, if you want to make the case that you're a moderate alternative to Trump's extremism, having Bernie on the ticket will not help on that front.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1211,
        "fields": {
            "first_name": "Cory",
            "last_name": "Booker",
            "election": 20,
            "party": "Democrat",
            "state": "New Jersey",
            "priority": 11,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/cory-booker-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Cory Booker is a Senator from New Jersey and was also the Mayor of Newark for several years. Politically, he is a mainstream Democrat, relatively similar to Barack Obama. He is also relatively youthful, with somewhat of a national profile. Turning out the black vote, and preventing even a handful of defectors to Trump, will be essential to a Clinton victory. However, Booker inspires limited enthusiasm amongst Sanders supporters.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1212,
        "fields": {
            "first_name": "Elizabeth",
            "last_name": "Warren",
            "election": 20,
            "party": "Democrat",
            "state": "Massachusetts",
            "priority": 12,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/elizabeth-warren-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Elizabeth Warren is a Senator from Massachusetts and an icon to progressive Democrats. Selecting her could be a good way to appeal to supporters of Bernie Sanders, but she will expect Clinton to adhere to progressive stances throughout the campaign, as a condition of joining the ticket. Some observers think that having two women on the ticket may be a bit much, and also point out that Warren's home state is safely Democratic.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1213,
        "fields": {
            "first_name": "Sherrod",
            "last_name": "Brown",
            "election": 20,
            "party": "Democrat",
            "state": "Ohio",
            "priority": 13,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/sherrod-brown-2016.jpg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Sherrod Brown is a Senator from Ohio with a long history in that crucial state. He has generally been on the liberal end of the Democratic spectrum, but could help Clinton compete in the Midwest. Brown is reluctant to serve as a running mate this year. Clinton will need to give assurances that her change of position on trade issues, like the Trans-Pacific Partnership, is a permanent change, and was not one of political expediency.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1214,
        "fields": {
            "first_name": "William",
            "last_name": "Weld",
            "election": 20,
            "party": "Libertarian",
            "state": "Massachusetts",
            "priority": 14,
            "description": "'",
            "color_hex": "#ababab",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1215,
        "fields": {
            "first_name": "Ajamu",
            "last_name": "Baraka",
            "election": 20,
            "party": "Green",
            "state": "Washington, D.C.",
            "priority": 15,
            "description": "'",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 0,
            "running_mate": true
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 160,
        "fields": {
            "candidate": 1202,
            "running_mate": 1214
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 155,
        "fields": {
            "candidate": 1201,
            "running_mate": 1209
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 151,
        "fields": {
            "candidate": 1200,
            "running_mate": 1205
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            1201,
            1200,
            1202
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            1201,
            1200,
            1202
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#050714",
    "header_text_color": "#ffffff",
    "header_image_url": "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/wp1839800.webp",
    "description_background_color": "#121836",
    "description_text_color": "#f1f5f9",
    "main_color": "#070b19",
    "secondary_color": "#290000",
    "ui_text_color": "#ffffff",
    "site_title": "",
    "site_image_url": ""
};

jet_data = {
    "headerColor": "#0b0b28",
    "headerTextColor": "#ffffff",
    "windowColor": "#073d5f",
    "containerColor": "#ffffff",
    "innerWindowColor": "#051938",
    "innerWindowTextColor": "#000000",
    "descriptionWindowColor": "#f8f8f8",
    "descriptionWindowTextColor": "#000000",
    "startButtonColor": "#e8e8e8",
    "bannerImageUrl": "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Screenshot%202026-08-31%20204655.png",
    "backgroundImageUrl": "https://imgs.search.brave.com/96WHgcRTNl1eQY1VK0o6E3bn_Fc76U8bQOkWTNKn3dg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvc29s/aWQtYmx1ZS1iYWNr/Z3JvdW5kLXpta3Nq/YW91cjd4ZjJ4bWUu/anBn",
    "gameTitle": "THE CAMPAIGN TRAIL",
    "customQuote": "You are entitled to nothing- F.U",
    "quoteTextColor": "#ffffff",
    "endingTextColor": "#000000",
    "modBoxTheme": {
        "header_color": "#050714",
        "header_text_color": "#ffffff",
        "description_background_color": "#121836",
        "description_text_color": "#f1f5f9",
        "main_color": "#070b19",
        "secondary_color": "#290000",
        "ui_text_color": "#ffffff",
        "site_title": "",
        "site_image_url": ""
    }
};

//#startcode
// Scrollable further reading section
const readingFields = campaignTrail_temp.election_json[0].fields;
readingFields.recommended_reading =
  '<div style="max-height: 300px; overflow-y: auto; padding: 0 10px;">' +
  readingFields.recommended_reading +
  '</div>';
function applyTheme(theme) {
    const gameHeader = document.querySelector(".game_header");
    if (gameHeader && theme.coloring_title) {
        gameHeader.style.backgroundColor = theme.coloring_title;
    }

    const gameWindow = document.getElementById("game_window");
    if (gameWindow && theme.coloring_window) {
        gameWindow.style.backgroundColor = theme.coloring_window;
        gameWindow.style.backgroundImage = 'url("https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/HOCBG")';
        gameWindow.style.backgroundSize = "cover";
        gameWindow.style.backgroundPosition = "center center";
        gameWindow.style.backgroundRepeat = "no-repeat";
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
      #results_container { color: #000000; }
      #wittyquote { color: #ffffff; }
      .game_header h2 { color: #ffffff; }
      .inner_window_w_desc { background-color: #051938 !important; color: #000000; }
      .inner_window_front, .person_description_window, .election_description_window, .description_window_small { background-color: #f8f8f8 !important; color: #000000; }
      .campaign_trail_start_emphasis { background-color: #e8e8e8 !important; }
    `;
    document.head.appendChild(style);

corrr = `
  <div style="font-size: 8px; font-family: monospace; color: white;">
    <h2 style="font-style: normal;">
      <img src="https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/HOC%20Banner.webp" alt="RETURN OF THE KING" style="margin-top: 9px;">
    </h2>
  </div>
  `;
}
corrr = '\n              <h2>THE CAMPAIGN TRAIL</h2><font id="wittyquote" size="4"><em>You are entitled to nothing- F.U</em></font>\n            ';

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

// define / override theme values
theme.coloring_title     = "#0b0b28";
theme.coloring_window    = "#073d5f";
theme.coloring_container = "#ffffff";
theme.header_image = "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Screenshot%202026-08-31%20204655.png";
theme.body_background = "https://imgs.search.brave.com/96WHgcRTNl1eQY1VK0o6E3bn_Fc76U8bQOkWTNKn3dg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvc29s/aWQtYmx1ZS1iYWNr/Z3JvdW5kLXpta3Nq/YW91cjd4ZjJ4bWUu/anBn";

applyTheme(theme);
//#endcode

// This is a modified version of the music player
// used in the mod W. and 2004: Four More Wars.
class Song {
  constructor(title, artist, coverLink, audioLink) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;
    this.audioLink = audioLink;
  }
  getTitle() { return this.title; }
  getArtist() { return this.artist; }
  getCoverLink() { return this.coverLink; }
  getAudioLink() { return this.audioLink; }
}

class Playlist {
  constructor() {
    this.songs = [];
    this.currentSongIndex = 0;
  }
  addSong(song) { this.songs.push(song); }
  getCurrentSong() { return this.songs[this.currentSongIndex]; }

  playNext() {
    if (this.songs.length === 0) return;
    this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
  }

  playPrevious() {
    if (this.songs.length === 0) return;
    this.currentSongIndex = (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
  }
}

window.Playlist = Playlist;
window.Song = Song;

let activePlaylist = new Playlist();
let audioInstance = null;
let currentVolume = 1;

// assets
const ASSETS = {
  bg: "https://i.ibb.co/dKL29kY/background.png",
  infoBg: "https://i.ibb.co/M73CBjW/overlay.png",
  btnPrev: "https://i.ibb.co/gMyNq5T/back.png",
  btnPlay: "https://i.ibb.co/G5TsX12/play.png",
  btnPause: "https://i.ibb.co/5TwzzWN/pause.png",
  btnNext: "https://i.ibb.co/5Rx0cYt/forward.png",
  volIcon: "https://i.ibb.co/9Gkg5Qp/volume.png"
};

function changePlaylist(newPlaylist) {
  activePlaylist = newPlaylist;
  activePlaylist.currentSongIndex = 0;

  updateUI(activePlaylist);

  // ensure audio exists before trying to access it
  const audio = getAudioElement();
  const song = activePlaylist.getCurrentSong();

  if (song) {
    audio.src = song.audioLink;
    audio.play().catch(e => console.log("Autoplay blocked or waiting for interaction", e));
    updatePlayPauseIcon(true);
  }
}
window.changePlaylist = changePlaylist;

function updateUI(playlist) {
  const currentSong = playlist.getCurrentSong();
  const player = document.getElementById("player");

  if (!player || !currentSong) return;

  const cover = player.querySelector("#cover");
  const title = player.querySelector("#title");
  const artist = player.querySelector("#artist");

  if (cover) cover.src = currentSong.getCoverLink();
  if (title) title.textContent = currentSong.getTitle();
  if (artist) artist.textContent = currentSong.getArtist();
}
window.updateUI = updateUI;

// helpers
function getAudioElement() {
  if (!audioInstance) {
    audioInstance = document.createElement("audio");
    audioInstance.id = "audio";
    document.body.appendChild(audioInstance);
  }
  return audioInstance;
}

function updatePlayPauseIcon(isPlaying) {
  const btn = document.getElementById("playPauseButton");
  if (btn) {
    btn.src = isPlaying ? ASSETS.btnPause : ASSETS.btnPlay;
  }
}

// setup
function setupMusicPlayer() {
  const gameWindow = document.getElementById("game_window");
  if (!gameWindow) {
    console.warn("game_window element not found. Player will not be attached.");
    return;
  }

  // prevent duplicate players
  if (document.getElementById("player")) return;

  const defaultSongs = [
    ["House of Cards", "Jeff Beal", "https://i.ytimg.com/vi/zMqTR6IT3CQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBVKvYy37-xUAiHqkjA33D3XfMQhQ", "https://audio.jukehost.co.uk/01a1b8d0-2b64-7092-bd2c-8d980f2f1ba1"],
    ["Articles of Impeachment", "Jeff Beal", "https://i.ytimg.com/vi/zMqTR6IT3CQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBVKvYy37-xUAiHqkjA33D3XfMQhQ", "https://audio.jukehost.co.uk/01a1b8d6-9a53-7050-8c5c-00ff1fb24f56"],
    ["I Know What I Have To Do", "Jeff Beal", "https://i.ytimg.com/vi/zMqTR6IT3CQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBVKvYy37-xUAiHqkjA33D3XfMQhQ", "https://audio.jukehost.co.uk/01a1b8d6-9a53-73ab-9fbe-120e3b323811"],
    ["Underwood's New Deal", "Jeff Beal", "https://i.ytimg.com/vi/zMqTR6IT3CQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBVKvYy37-xUAiHqkjA33D3XfMQhQ", "https://audio.jukehost.co.uk/01a1b8d7-d400-70a3-af2a-986d81414032"],
  ];

  if (activePlaylist.songs.length === 0) {
    defaultSongs.forEach(data => activePlaylist.addSong(new Song(...data)));
  }

  // inject CSS
  const style = document.createElement("style");
  style.textContent = `
    @keyframes sliding {
      from { transform: translateX(-30px); }
      to   { transform: translateX(100%); }
    }

    :root {
      --xp-progress-shadow: inset 0 0 1px 0 #686868;
      --xp-progress-value-bg: repeating-linear-gradient(90deg, #fff 0, #fff 2px, transparent 0, transparent 10px), linear-gradient(180deg, #acedad 0, #7be47d 14%, #4cda50 28%, #2ed330 42%, #42d845 57%, #76e275 71%, #8fe791 85%, #fff);
      --xp-progress-indeterminate-bg: repeating-linear-gradient(90deg, transparent 0, transparent 8px, #fff 0, #fff 10px, transparent 0, transparent 18px, #fff 0, #fff 20px, transparent 0, transparent 28px, #fff 0, #fff), linear-gradient(180deg, #acedad 0, #7be47d 14%, #4cda50 28%, #2ed330 42%, #42d845 57%, #76e275 71%, #8fe791 85%, #fff);
      --xp-range-track-shadow: 1px 0 0 #fff, 1px 1px 0 #fff, 0 1px 0 #fff, -1px 0 0 #9d9c99, -1px -1px 0 #9d9c99, 0 -1px 0 #9d9c99, -1px 1px 0 #fff, 1px -1px #9d9c99;
      --xp-range-track-shadow-vertical: -1px 0 0 #fff, -1px 1px 0 #fff, 0 1px 0 #fff, 1px 0 0 #9d9c99, 1px -1px 0 #9d9c99, 0 -1px 0 #9d9c99, 1px 1px 0 #fff, -1px -1px #9d9c99;
    }

    /* progress bar base */
    progress {
      box-sizing: border-box; appearance: none; -webkit-appearance: none; -moz-appearance: none;
      height: 14px; padding: 1px 2px 1px 0; overflow: hidden; background-color: #fff; border: 1px solid #686868; border-radius: 4px;
      -webkit-box-shadow: var(--xp-progress-shadow); -moz-box-shadow: var(--xp-progress-shadow); box-shadow: var(--xp-progress-shadow);
      cursor: pointer; /* Ensures users know they can click it */
    }

    progress[value]::-webkit-progress-bar { background-color: transparent; }

    /* progress bar fill - Chrome / Safari / Edge */
    progress[value]::-webkit-progress-value {
      border-radius: 2px;
      background: var(--xp-progress-value-bg);
    }

    /* progress bar fill - Firefox */
    progress[value]::-moz-progress-bar {
      border-radius: 2px;
      background: var(--xp-progress-value-bg);
    }

    /* indeterminate progress bar */
    progress:not([value]) { position: relative; }

    progress:not([value])::-webkit-progress-bar {
      width: 100%;
      background: var(--xp-progress-indeterminate-bg);
      animation: sliding 2s linear infinite;
    }

    progress:not([value])::-moz-progress-bar {
      width: 100%;
      background: var(--xp-progress-indeterminate-bg);
      animation: sliding 2s linear infinite;
    }

    progress:not([value]):before {
      content: ""; position: absolute; inset: 0; box-sizing: border-box; background-color: #fff; box-shadow: var(--xp-progress-shadow);
    }

    progress:not([value]):after {
      content: ""; position: absolute; top: 1px; left: 2px; width: 100%; height: calc(100% - 2px);
      box-sizing: border-box; padding: 1px 2px; border-radius: 2px; background: var(--xp-progress-indeterminate-bg); animation: sliding 2s linear infinite;
    }

    /* range */
    input[type=range] { -webkit-appearance:none; width:100%; background:transparent }
    input[type=range]:focus { outline:none }
    .is-vertical { display:inline-block; width:4px; height:150px; transform:translateY(50%) }
    .is-vertical>input[type=range] { width:150px; height:4px; margin:0 16px 0 10px; transform-origin:left; transform:rotate(270deg) translateX(calc(-50% + 8px)) }
    .is-vertical>input[type=range]::-webkit-slider-thumb { transform:translateY(-8px) scaleX(-1) }
    .is-vertical>input[type=range]::-moz-range-thumb { transform:translateY(2px) scaleX(-1) }
    .is-vertical>input[type=range].has-box-indicator::-webkit-slider-thumb { transform:translateY(-10px) scaleX(-1) }
    .is-vertical>input[type=range].has-box-indicator::-moz-range-thumb { transform:translateY(0) scaleX(-1) }

    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance:none; height:21px; width:11px; transform:translateY(-8px);
      background:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 -0.5 11 21' shape-rendering='crispEdges'%3E%3Cpath stroke='%23becbd3' d='M1 0h1M0 1h1'/%3E%3Cpath stroke='%23b6c5cd' d='M2 0h1M0 2h1'/%3E%3Cpath stroke='%23b5c4cd' d='M3 0h5M0 3h1M0 4h1M0 5h1M0 6h1M0 7h1M0 8h1M0 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23afbfc8' d='M8 0h1M0 14h1'/%3E%3Cpath stroke='%239fb2be' d='M9 0h1M0 15h1'/%3E%3Cpath stroke='%23a6d1b1' d='M1 1h1'/%3E%3Cpath stroke='%236fd16e' d='M2 1h1M1 2h1'/%3E%3Cpath stroke='%2367ce65' d='M3 1h1M1 3h1'/%3E%3Cpath stroke='%2366ce64' d='M4 1h3'/%3E%3Cpath stroke='%2362cd61' d='M7 1h1'/%3E%3Cpath stroke='%2345c343' d='M8 1h1M7 2h1'/%3E%3Cpath stroke='%2363ac76' d='M9 1h1M2 16h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%23879aa6' d='M10 1h1'/%3E%3Cpath stroke='%2363cd62' d='M2 2h1'/%3E%3Cpath stroke='%2349c547' d='M3 2h1M2 3h1'/%3E%3Cpath stroke='%2347c446' d='M4 2h3'/%3E%3Cpath stroke='%2321b71f' d='M8 2h1'/%3E%3Cpath stroke='%231da41c' d='M9 2h1'/%3E%3Cpath stroke='%237d8e99' d='M10 2h1'/%3E%3Cpath stroke='%2325b923' d='M3 3h1'/%3E%3Cpath stroke='%2321b81f' d='M4 3h4M2 15h1'/%3E%3Cpath stroke='%231ea71c' d='M8 3h1'/%3E%3Cpath stroke='%231b9619' d='M9 3h1'/%3E%3Cpath stroke='%23778892' d='M10 3h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f7f7f4' d='M1 4h1M1 5h1M1 6h1M1 7h1M1 8h1M1 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f5f5f2' d='M2 4h1M2 5h1M2 6h1M2 7h1M2 8h1M2 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f3f3ef' d='M3 4h5M3 5h5M3 6h5M3 7h5M3 8h5M3 9h5m-5 1h5m-5 1h5m-5 1h5m-5 1h4m-4 1h3m-2 1h1'/%3E%3Cpath stroke='%23dcdcd9' d='M8 4h1M8 5h1M8 6h1M8 7h1M8 8h1M8 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23c3c3c0' d='M9 4h1M9 5h1M9 6h1M9 7h1M9 8h1M9 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f1f1ed' d='M7 13h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23dbdbd8' d='M8 13h1'/%3E%3Cpath stroke='%23c4c4c1' d='M9 13h1'/%3E%3Cpath stroke='%234bc549' d='M1 14h1'/%3E%3Cpath stroke='%23f4f4f1' d='M2 14h1'/%3E%3Cpath stroke='%23e6e6e2' d='M7 14h1m-2 1h1'/%3E%3Cpath stroke='%23cececa' d='M8 14h1'/%3E%3Cpath stroke='%231a9319' d='M9 14h1'/%3E%3Cpath stroke='%23788993' d='M10 14h1'/%3E%3Cpath stroke='%2369b17b' d='M1 15h1'/%3E%3Cpath stroke='%23f2f2ee' d='M3 15h1m0 1h1'/%3E%3Cpath stroke='%23d0d0cc' d='M7 15h1m-2 1h1'/%3E%3Cpath stroke='%231a9118' d='M8 15h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%234c845a' d='M9 15h1'/%3E%3Cpath stroke='%2372838d' d='M10 15h1'/%3E%3Cpath stroke='%2391a6b2' d='M1 16h1m0 1h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%2321b61f' d='M3 16h1m0 1h1'/%3E%3Cpath stroke='%23e7e7e3' d='M5 16h1'/%3E%3Cpath stroke='%234b8259' d='M8 16h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%236e7e88' d='M9 16h1m-2 1h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23d7d7d4' d='M5 17h1'/%3E%3Cpath stroke='%231da21b' d='M5 18h1'/%3E%3Cpath stroke='%23589868' d='M5 19h1'/%3E%3Cpath stroke='%2380929e' d='M5 20h1'/%3E%3C/svg%3E");
    }
    input[type=range]::-moz-range-thumb {
      height:21px; width:11px; border:0; border-radius:0; transform:translateY(2px);
      background:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 -0.5 11 21' shape-rendering='crispEdges'%3E%3Cpath stroke='%23becbd3' d='M1 0h1M0 1h1'/%3E%3Cpath stroke='%23b6c5cd' d='M2 0h1M0 2h1'/%3E%3Cpath stroke='%23b5c4cd' d='M3 0h5M0 3h1M0 4h1M0 5h1M0 6h1M0 7h1M0 8h1M0 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23afbfc8' d='M8 0h1M0 14h1'/%3E%3Cpath stroke='%239fb2be' d='M9 0h1M0 15h1'/%3E%3Cpath stroke='%23a6d1b1' d='M1 1h1'/%3E%3Cpath stroke='%236fd16e' d='M2 1h1M1 2h1'/%3E%3Cpath stroke='%2367ce65' d='M3 1h1M1 3h1'/%3E%3Cpath stroke='%2366ce64' d='M4 1h3'/%3E%3Cpath stroke='%2362cd61' d='M7 1h1'/%3E%3Cpath stroke='%2345c343' d='M8 1h1M7 2h1'/%3E%3Cpath stroke='%2363ac76' d='M9 1h1M2 16h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%23879aa6' d='M10 1h1'/%3E%3Cpath stroke='%2363cd62' d='M2 2h1'/%3E%3Cpath stroke='%2349c547' d='M3 2h1M2 3h1'/%3E%3Cpath stroke='%2347c446' d='M4 2h3'/%3E%3Cpath stroke='%2321b71f' d='M8 2h1'/%3E%3Cpath stroke='%231da41c' d='M9 2h1'/%3E%3Cpath stroke='%237d8e99' d='M10 2h1'/%3E%3Cpath stroke='%2325b923' d='M3 3h1'/%3E%3Cpath stroke='%2321b81f' d='M4 3h4M2 15h1'/%3E%3Cpath stroke='%231ea71c' d='M8 3h1'/%3E%3Cpath stroke='%231b9619' d='M9 3h1'/%3E%3Cpath stroke='%23778892' d='M10 3h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f7f7f4' d='M1 4h1M1 5h1M1 6h1M1 7h1M1 8h1M1 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f5f5f2' d='M2 4h1M2 5h1M2 6h1M2 7h1M2 8h1M2 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f3f3ef' d='M3 4h5M3 5h5M3 6h5M3 7h5M3 8h5M3 9h5m-5 1h5m-5 1h5m-5 1h5m-5 1h4m-4 1h3m-2 1h1'/%3E%3Cpath stroke='%23dcdcd9' d='M8 4h1M8 5h1M8 6h1M8 7h1M8 8h1M8 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23c3c3c0' d='M9 4h1M9 5h1M9 6h1M9 7h1M9 8h1M9 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f1f1ed' d='M7 13h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23dbdbd8' d='M8 13h1'/%3E%3Cpath stroke='%23c4c4c1' d='M9 13h1'/%3E%3Cpath stroke='%234bc549' d='M1 14h1'/%3E%3Cpath stroke='%23f4f4f1' d='M2 14h1'/%3E%3Cpath stroke='%23e6e6e2' d='M7 14h1m-2 1h1'/%3E%3Cpath stroke='%23cececa' d='M8 14h1'/%3E%3Cpath stroke='%231a9319' d='M9 14h1'/%3E%3Cpath stroke='%23788993' d='M10 14h1'/%3E%3Cpath stroke='%2369b17b' d='M1 15h1'/%3E%3Cpath stroke='%23f2f2ee' d='M3 15h1m0 1h1'/%3E%3Cpath stroke='%23d0d0cc' d='M7 15h1m-2 1h1'/%3E%3Cpath stroke='%231a9118' d='M8 15h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%234c845a' d='M9 15h1'/%3E%3Cpath stroke='%2372838d' d='M10 15h1'/%3E%3Cpath stroke='%2391a6b2' d='M1 16h1m0 1h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%2321b61f' d='M3 16h1m0 1h1'/%3E%3Cpath stroke='%23e7e7e3' d='M5 16h1'/%3E%3Cpath stroke='%234b8259' d='M8 16h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%236e7e88' d='M9 16h1m-2 1h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23d7d7d4' d='M5 17h1'/%3E%3Cpath stroke='%231da21b' d='M5 18h1'/%3E%3Cpath stroke='%23589868' d='M5 19h1'/%3E%3Cpath stroke='%2380929e' d='M5 20h1'/%3E%3C/svg%3E");
    }
    input[type=range]::-webkit-slider-runnable-track { width:100%; height:2px; box-sizing:border-box; background:#ecebe4; border-right:1px solid #f3f2ea; border-bottom:1px solid #f3f2ea; border-radius:2px; box-shadow:1px 0 0 #fff,1px 1px 0 #fff,0 1px 0 #fff,-1px 0 0 #9d9c99,-1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,-1px 1px 0 #fff,1px -1px #9d9c99 }
    input[type=range]::-moz-range-track { width:100%; height:2px; box-sizing:border-box; background:#ecebe4; border-right:1px solid #f3f2ea; border-bottom:1px solid #f3f2ea; border-radius:2px; box-shadow:1px 0 0 #fff,1px 1px 0 #fff,0 1px 0 #fff,-1px 0 0 #9d9c99,-1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,-1px 1px 0 #fff,1px -1px #9d9c99 }
    .is-vertical>input[type=range]::-webkit-slider-runnable-track { border-left:1px solid #f3f2ea; border-right:0; border-bottom:1px solid #f3f2ea; box-shadow:-1px 0 0 #fff,-1px 1px 0 #fff,0 1px 0 #fff,1px 0 0 #9d9c99,1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,1px 1px 0 #fff,-1px -1px #9d9c99 }
    .is-vertical>input[type=range]::-moz-range-track { border-left:1px solid #f3f2ea; border-right:0; border-bottom:1px solid #f3f2ea; box-shadow:-1px 0 0 #fff,-1px 1px 0 #fff,0 1px 0 #fff,1px 0 0 #9d9c99,1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,1px 1px 0 #fff,-1px -1px #9d9c99 }

    /* actual player styling */
    #player {
      border: 3px solid #C9C9C9;
      display: flex;
      flex-direction: row;
      height: 191px;
      background-image: url("${ASSETS.bg}");
      font-family: sans-serif;
    }
    #display-box { display: flex; align-items: center; width: 50%; }
    #cover { width: 176px; height: 176px; object-fit: cover; }

    #info-container {
      display: flex;
      flex-direction: row;
      height: 178px;
      width: 127px;
      margin-top: 3px;
      background-image: url("${ASSETS.infoBg}");
      background-size: cover;
      color: white;
    }

    #song-info { width: 100%; padding: 5px; box-sizing: border-box; }
    #title { font-weight: normal; font-size: 15px; line-height: 1.1; }
    #artist { margin: 0; opacity: 0.95; }

    #controls-container {
      display: flex; flex-direction: column; align-items: center;
      margin: 10px; width: 100%; padding-top: 15px;
    }

    #controls {
      display: flex; flex-direction: row; justify-content: center;
      width: 80%; cursor: pointer;
    }
    #controls img { transition: transform 0.1s; }
    #controls img:active { transform: scale(0.95); }

    #progress-bar-container { width: 100%; }
    #progress-bar { width: 80%; display: block; margin: 20px auto 0 auto; }

    #volume-container {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
    }
    #player .is-vertical {
      height: 126px;
      margin-left: 23%;
      margin: 0 1.2em 1em 0;
    }
    #player .is-vertical>input[type=range] { width: 125px; }
    #volume-display { font-weight: bold; display: none; }
  `;
  document.head.appendChild(style);

  // create HTML
  const playerContainer = document.createElement("div");
  playerContainer.id = "player";
  playerContainer.innerHTML = `
    <div id="display-box">
      <img id="cover" src="">
      <div id="info-container">
        <div id="song-info">
          <h3 id="title"></h3>
          <p id="artist"></p>
        </div>
      </div>
    </div>
    <div id="controls-container">
      <div id="controls">
        <img id="prevButton" src="${ASSETS.btnPrev}" alt="Previous">
        <img id="playPauseButton" src="${ASSETS.btnPlay}" alt="Play/Pause">
        <img id="nextButton" src="${ASSETS.btnNext}" alt="Next">
      </div>
      <div id="progress-bar-container">
        <progress id="progress-bar" value="0" max="100"></progress>
      </div>
    </div>
    <div id="volume-container">
      <img src="${ASSETS.volIcon}" alt="Volume">
      <div class="is-vertical">
        <input type="range" id="volumeSlider" min="0" max="9" step="1" value="1">
      </div>
      <span id="volume-display">1</span>
    </div>
  `;

  gameWindow.insertAdjacentElement("afterend", playerContainer);

  // set up audio & logic
  const audio = getAudioElement();
  const startSong = activePlaylist.getCurrentSong();
  if (startSong) audio.src = startSong.audioLink;
  audio.volume = currentVolume / 9;

  const playPauseBtn = document.getElementById("playPauseButton");
  const prevBtn = document.getElementById("prevButton");
  const nextBtn = document.getElementById("nextButton");
  const progressBar = document.getElementById("progress-bar");
  const volumeSlider = document.getElementById("volumeSlider");
  const volDisplay = document.getElementById("volume-display");

  // play/pause
  playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      updatePlayPauseIcon(true);
    } else {
      audio.pause();
      updatePlayPauseIcon(false);
    }
  });

  // next/prev
  const playSongAtIndex = () => {
    updateUI(activePlaylist);
    audio.src = activePlaylist.getCurrentSong().audioLink;
    audio.play();
    updatePlayPauseIcon(true);
  };

  nextBtn.addEventListener("click", () => {
    activePlaylist.playNext();
    playSongAtIndex();
  });

  prevBtn.addEventListener("click", () => {
    activePlaylist.playPrevious();
    playSongAtIndex();
  });

  // progressbar
  audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration)) {
      progressBar.value = (audio.currentTime / audio.duration) * 100;
    }
  });

  audio.addEventListener("ended", () => {
    activePlaylist.playNext();
    playSongAtIndex();
  });

  progressBar.addEventListener("click", function (e) {
    if (Number.isFinite(audio.duration)) {
      const rect = this.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const seekTime = (clickX / rect.width) * audio.duration;
      audio.currentTime = seekTime;
    }
  });

  // volume
  volumeSlider.addEventListener("input", (e) => {
    currentVolume = parseInt(e.target.value, 10);
    volDisplay.textContent = currentVolume;
    audio.volume = currentVolume / 9;
  });

  // initial play
  updateUI(activePlaylist);
  audio.play()
    .then(() => updatePlayPauseIcon(true))
    .catch(() => updatePlayPauseIcon(false));
}

setupMusicPlayer();

styling = document.createElement("style");
document.head.appendChild(styling);

styling.innerHTML = `
#opponent_selection_id_back {
    display: none;
}
`
campaignTrail_temp.achievements = {
  "If you were a Democrat..." : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Conway%20Ending",
      "description" : "Beat the boy wonder from New York",
      "cannotBeCheated" : true
  },
  "Cowboy Reagan" : {
      "image" : "https://imgs.search.brave.com/LTGEQVtVORN3B2knd5V3PeznloqItQHv6IJnnqIiOBU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzllLzRm/LzUyLzllNGY1Mjkx/MzEzMDJiYmVmZDA5/ZWI2MmNkOWI3ODRm/LmpwZw",
      "description" : "Beat Hector Mendoza",
      "cannotBeCheated" : true
  },
  "Tea Party's Bullhorn" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Curtis_Haas.webp",
      "description" : "Spill over the tea party's candidate",
      "cannotBeCheated" : true
  },
  "Flip-Flopper" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Mark%20Usher%20tooltip",
      "description" : "Beat... who the fuck is this?",
      "cannotBeCheated" : true
  },
  "Red General" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Ted%20Brockhart",
      "description" : "Win against the traitor",
      "cannotBeCheated" : true
  },
  "You made this bet, America." : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Youmadethisbetamerica",
      "description" : "Rig the election in your favor",
      "cannotBeCheated" : true
  },
  "Not every kitten grows up to be a cat" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/noteverykittengrowsuptobeacat",
      "description" : "As Frank Underwood, lose",
      "cannotBeCheated" : true
  },
  "More Than Sharks Love Blood" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Morethansharksloveblood",
      "description" : "Win with Claire as your Running Mate",
      "cannotBeCheated" : true
  },
  "Wait in Line" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Lucasgoodwin",
      "description" : "As Frank Underwood, surive an assassination attempt",
      "cannotBeCheated" : true
  },
  "You are entitled to nothing." : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Youareentitledtonothing",
      "description" : "Make sure AmWorks succeeds",
      "cannotBeCheated" : true
  },
  "Neoobstructionists" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/neoobstructionists",
      "description" : "Have Republicans block AmWorks from passing",
      "cannotBeCheated" : true
  },
  "Republican's powerful gun" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Untitled%20Design%20(9).png",
      "description" : "Have Republicans sweep the midterms",
      "cannotBeCheated" : true
  },
  "Plan A is much safer" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Untitled%20Design%20(8).png",
      "description" : "Have Republicans falter in the midterms",
      "cannotBeCheated" : true
  },
  "Back Home in Gaffney" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/backhomeingaffney",
      "description" : "Give Amworks funding to the south",
      "cannotBeCheated" : true
  },
  "Asian Exclusion Act" : {
      "image" : "https://imgs.search.brave.com/veNIqYYsx8VmUCPOlbmvH-FUVamfNlUq3W1L1poARgo/rs:fit:500:0:1:0/g:ce/aHR0cDovL29ic2Vy/dmVyLW1lZGlhLmdv/LXZpcC5uZXQvd3At/Y29udGVudC91cGxv/YWRzL3NpdGVzLzIv/MjAxNC8wMy8yMS1o/b3VzZS1vZi1jYXJk/cy1lcDUtMS5qcGc_/dz02MDA",
      "description" : "Kick Xander Feng out for little to nothing",
      "cannotBeCheated" : true
  },
  "Better Dead than Red" : {
      "image" : "https://imgs.search.brave.com/AmX8e0kyPb4VtPCMAD28mHmZtmERRtnGJhe17p5zSkE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjA1/NjY3ODY0MC9waG90/by9jaGluZXNlLXBl/b3BsZXMtbGliZXJh/dGlvbi1hcm15LXNv/bGRpZXJzLXBhdHJv/bC1hdC10aWFuYW5t/ZW4tc3F1YXJlLWFo/ZWFkLW9mLXRoZS1z/ZWNvbmQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPVBJN0tL/bHRDVFhSLU1LSnR4/S18yOS0zTE1xTnll/bzdWRFJpdm1iak91/bFE9",
      "description" : "Give no dice to the Chinese",
      "cannotBeCheated" : true
  },
  "No Russian" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/NoRussian",
      "description" : "Pave the way to revolution",
      "cannotBeCheated" : true
  },
  "The line we wait" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Thelinewewait",
      "description" : "As Frank Underwood, be assassinated",
      "cannotBeCheated" : true
  },
  "Death of the age of reason" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Deathoftheageofreason",
      "description" : "Have Walker and Tusk testify against you",
      "cannotBeCheated" : true
  },
  "No more middle east" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/ICOachievement",
      "description" : "As Frank Underwood, destroy every ounce of ICO",
      "cannotBeCheated" : true
  },
  "I should've never" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Ishouldhavenever",
      "description" : "As Frank Underwood, divorce",
      "cannotBeCheated" : true
  },
  "It takes two" : {
      "image" : "https://imgs.search.brave.com/abDxJa6UTUViykQub1Y1lUndXvgYW2h4qIKIvalx7mg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aGF0/c2hlbGYuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8vMjAxNi8w/NC9Ib3VzZS1vZi1D/YXJkcy0yNy5qcGc",
      "description" : "Witness an assassination and make it double",
      "cannotBeCheated" : true
  },
  "Crusaders" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Crusaders",
      "description" : "As Frank Underwood, sweep the nomination",
      "cannotBeCheated" : true
  },
  "Sins of the father" : {
      "image" : "https://imgs.search.brave.com/VPXlr5cFSDT5AvFJNWIanhDeIwT2UKnXPGj6ih0Lris/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdp/eC5idXN0bGUuY29t/LzIwMTYvMy81L1Nj/cmVlbi1TaG90LTIw/MTYtMDMtMDQtYXQt/ODAwMTMtUE0tY29w/eS5wbmc_dz00MTQm/aD0yMzMmZml0PWNy/b3AmY3JvcD1mYWNl/cyZkcHI9Mg",
      "description" : "As Frank Underwood, lose South Carolina",
      "cannotBeCheated" : true
  },
  "99 Blue Ballons" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/99%20blue%20ballons",
      "description" : "As Frank Underwood, cause the war to end all wars",
      "cannotBeCheated" : true
  },
  "No more Underwood" : {
      "image" : "https://imgs.search.brave.com/PlVz49aEQ1oeBVVnbELAFy_3DOOlds2fxN-L7nI2lXE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1Qk5UY3pORGcy/TURBM05GNUJNbDVC/YW5CblhrRnRaVGd3/TkRnNU9URTJOREVA/LmpwZw",
      "description" : "Have Heather Dunbar win the nomination",
      "cannotBeCheated" : true
  },
  "Never Another Underwood" : {
      "image" : "https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Neveranotherunderwood",
      "description" : "As Heather Dunbar, win the election",
      "cannotBeCheated" : true
  },
  "One Nation Underwood" : {
      "image" : "https://i.pinimg.com/736x/51/65/53/5165533e28852db06b04c64a06e7cf58.jpg",
      "description" : "Bring America to it's knees",
      "cannotBeCheated" : true
  }
}

function addDynamicCSS() {
    var css = `

        .inner_window_question h3 .mytooltip{
            background-color: yellow;
        }

        .mytooltip {
            position: relative;
            display: inline-block;
            cursor: pointer;
            background-color: #f3ef0a;
        }

        .mytooltip .mytooltiptext {
            width: 240px;
            background-color: #d8dee8;
            color: black;
            text-align: center;
            border-radius: 6px;
            padding: 10px;
            position: absolute;
            z-index: 99;
            bottom: 20%;
            left: 20%;
            margin-left: -90px;
            opacity: 0;
            transition: opacity 0.3s;
            border: 1px solid black;
            pointer-events: none;
            font-size: 13px !important;
            line-height: 1.5em !important;
            font-weight: normal !important;
            font-style: normal !important;
            background-image: url("https://imgs.search.brave.com/3j5ENfLV-qnuMlgydSnce-WJX1DEmKkBKtIfBU-2w_I/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMud2lraWEubm9j/b29raWUubmV0L2xv/Z29wZWRpYS9pbWFn/ZXMvMi8yYy9XaGl0/ZUhvdXNlXzIwMjEu/cG5nL3JldmlzaW9u/L2xhdGVzdC9zY2Fs/ZS10by13aWR0aC1k/b3duLzI1MD9jYj0y/MDIxMDEyOTEwMjg0/Mw");
        }

        .mytooltip .mytooltiptext img {
            max-width: 240px;
            height: auto;
        }

        .mytooltip:hover .mytooltiptext {
            opacity: 1;
            transition-delay: 0.5s;
        }

    `;

    var styleElem = document.createElement('style');
    styleElem.type = 'text/css';
    
    styleElem.appendChild(document.createTextNode(css));
    
    document.head.appendChild(styleElem);
}

addDynamicCSS();

e.displayTooltips = true;


tooltipList = [

    {searchString: "Walker", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Walker> A Weak man"},
    {searchString: "Doug", explanationText: "<img src=https://imgs.search.brave.com/HqbVbX3ddNblbcQtef9OoVBGjs3KdQPUJ2DT1Yg6JoI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzE4LzAx/LzM4LzE4MDEzODQ5/YThlMDljMTRiZTMy/MWE1Yzc3ZmYwODNj/LmpwZw> My most loyal, and only friend"},
    {searchString: "Claire", explanationText: "<img src=https://imgs.search.brave.com/eX3YbAvvdTINfbwCdG1Qy-VnJWpRjXGcYMqJQBOlXzg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzU2Lzkx/LzQzLzU2OTE0M2Rm/NDUxYTFjN2U4YzJk/ODRjZGVmNjI5NGYz/LmpwZw> I love her more than sharks love blood."},
    {searchString: "Petrov", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Viktor_Petrov.webp> The President of Russia and a pain in my ass."},
    {searchString: "Goodwin", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Lucasgoodwin> Zoe Barne's lover. Nothing but a speedbump, at most."},
    {searchString: "Feng", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Xanderfeng> The man who finally brought Walker down, with my help of course."},
    {searchString: "Tusk", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Raymondtusk> Walker's partner in crime, and the man who brought me to the Vice Presidency.He isn't getting special treatment."},
    {searchString: "AmWorks", explanationText: "<img src=https://imgs.search.brave.com/Aakc3Ogendcp3KkM_Hxm9QZmg4j5QtywRw7-bcp2fuU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9mZWlz/dGVlcy5jb20vaW1h/Z2VzL3VwbG9hZHMv/MjAxNS8wMy9hbWVy/aWNhLXdvcmtzLXQt/c2hpcnQuanBn> My jobs plan, congress detests it but the people love it."},
    {searchString: "Haas", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Haas> The Wyoming senator trying to play harball, only looks like a crying child."},
    {searchString: "Conway", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Conway> The incumbent Governor of New York, my main rival for the nomination."},
    {searchString: "Mendoza", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Screenshot%202026-11-17%20132303.png> The Arizona Senator who has the smallest chance of winning against us should he run."},
    {searchString: "Brockhart", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/General-brockhart.webp> General of the armed forces. He seems to be shifting rightwards for now."},
    {searchString: "Usher", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Usher6.webp> Conway's campaign chief and surprisingly a potential ally. Should we get desperate"},
    {searchString: "Dunbar", explanationText: "<img src=https://file.garden/ajctXfqJL0tJxyhI/The%20House%20of%20Cards/Dunbartooltip> If only she put that energy into helpiing us rather than fighting against us."},

];
// This highlights states on a TCT map.
// rewritten from 2025 NJ Gov

(function () {
  function setupMapHighlights() {
    const container = document.getElementById('map_container');
    if (!container) return;

    const svg = container.querySelector('svg');
    if (!svg) return;

    // kip if this exact SVG instance has already been initialized
    if (svg.dataset.highlighterActive === "true") return;

    const paths = svg.querySelectorAll('path');
    if (!paths.length) return;

    const visPathMap = new Map();
    const clickPaths = [];

    // single-pass classification
    paths.forEach((path) => {
      const isClickable =
        path.style.cursor === 'pointer' ||
        path.getAttribute('cursor') === 'pointer' ||
        window.getComputedStyle(path).cursor === 'pointer';

      const d = path.getAttribute('d');
      if (!d) return;

      if (isClickable) {
        path.classList.add('clickpath');
        clickPaths.push(path);
      } else {
        path.classList.add('vispath');
        if (!visPathMap.has(d)) {
          visPathMap.set(d, path);
        }
      }
    });

    // pair clickable paths with their visual paths using the Map
    clickPaths.forEach((clickPath) => {
      const d = clickPath.getAttribute('d');
      const visualPath = visPathMap.get(d);

      if (visualPath) {
        clickPath.addEventListener('mouseover', () => {
          visualPath.style.filter = 'brightness(1.2) saturate(1.5)';
        });
        clickPath.addEventListener('mouseleave', () => {
          visualPath.style.filter = '';
        });
      }
    });

    // mark this SVG instance as processed
    svg.dataset.highlighterActive = "true";
  }

  let debounceTimer = null;
  const targetNode = document.getElementById('map_container') || document.body;

  const mapObserver = new MutationObserver(() => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(setupMapHighlights, 50);
  });

  mapObserver.observe(targetNode, { childList: true, subtree: true });

  setupMapHighlights();
})();
// The polling graph feature
(function() {
    if (window.pollgraph) return;

    const POLL = window.pollgraph = {
        metric: 'pv',
        showThirdParties: false,
        _candCache: {},

        init() {
            campaignTrail_temp.poll_history = [];

            const hookFn = (origFn, callback, resetStyles) => {
                if (!origFn) return null;
                return function() {
                    let ret = origFn.apply(this, arguments);
                    if (resetStyles) {
                        let gw = document.getElementById("game_window");
                        if (gw) {
                            gw.style.height = "";
                            gw.style.overflowY = "";
                        }
                    }
                    if (callback) callback();
                    return ret;
                };
            };

            window.questionHTML = hookFn(window.questionHTML, () => POLL.record(false), false);
            window.overallResultsHtml = hookFn(window.overallResultsHtml, () => POLL.record(true), true);

            const hooks = ["finalMapScreenHtml", "stateResultsHtml", "furtherReadingHtml"];
            for (let i = 0; i < hooks.length; i++) {
                window[hooks[i]] = hookFn(window[hooks[i]], null, true);
            }

            window.overallDetailsHtml = hookFn(window.overallDetailsHtml, () => setTimeout(POLL.injectInline, 10), false);
        },

        getCandMeta(pk) {
            if (POLL._candCache[pk]) return POLL._candCache[pk];
            let cands = campaignTrail_temp.candidate_json;
            for (let i = 0; i < cands.length; i++) {
                if (cands[i].pk == pk) {
                    let f = cands[i].fields;
                    return POLL._candCache[pk] = { name: f.last_name, color: f.color_hex };
                }
            }
            return POLL._candCache[pk] = { name: "Other", color: "#888" };
        },

        record(isFinal) {
            const ct = campaignTrail_temp;
            let label = isFinal ? "Final" : "Q" + (ct.question_number + 1);
            let history = ct.poll_history;
            if (history.length === 0) POLL._candCache = {};

            let existingIdx = history.findIndex(x => x.label === label);
            let turnData = {};

            if (isFinal && ct.final_overall_results) {
                let totalPV = 0;
                const res = ct.final_overall_results;
                for (let i = 0; i < res.length; i++) totalPV += (res[i].popular_votes || 0);
                for (let i = 0; i < res.length; i++) {
                    let c = res[i];
                    let pv = totalPV > 0 ? (c.popular_votes / totalPV) * 100 : 0;
                    if (pv >= 0.1) turnData[c.candidate] = { pv, ev: c.electoral_votes || 0 };
                }
            } else if (!isFinal && window.nn2) {
                for (let i = 0; i < window.nn2.length; i++) {
                    let c = window.nn2[i];
                    if (c.pvp * 100 >= 0.1) turnData[c.pk] = { pv: c.pvp * 100, ev: c.evvs || 0 };
                }
            } else {
                return;
            }

            let entry = { label, data: turnData };
            if (existingIdx >= 0) history[existingIdx] = entry;
            else history.push(entry);
        },

        switchMetric(m) {
            POLL.metric = m;
            let radios = document.querySelectorAll('input[name="pollMetricInline"], input[name="pollMetricLarge"]');
            for (let i = 0; i < radios.length; i++) radios[i].checked = (radios[i].value === m);

            if (document.getElementById("inlinePollGraph")) POLL.render("inlinePollGraph", "inlinePollTooltip", 888, 140, false);
            if (document.getElementById("largePollGraph")) POLL.render("largePollGraph", "largePollTooltip", 1050, 460, true);
        },

        toggleThirdParties(val) {
            POLL.showThirdParties = val;
            let cbs = document.querySelectorAll('#pollThirdPartyInline, #pollThirdPartyLarge');
            for (let i = 0; i < cbs.length; i++) cbs[i].checked = val;

            if (document.getElementById("inlinePollGraph")) POLL.render("inlinePollGraph", "inlinePollTooltip", 888, 140, false);
            if (document.getElementById("largePollGraph")) POLL.render("largePollGraph", "largePollTooltip", 1050, 460, true);
        },

        injectInline() {
            let gw = document.getElementById("game_window");
            if (gw) {
				gw.style.overflowX = "hidden";
                gw.style.overflowY = "auto";
            }

            let h4s = gw ? gw.getElementsByTagName("h4") : [];
            for (let i = 0; i < h4s.length; i++) {
                let h4 = h4s[i];
                if (h4.innerText.indexOf("Historical") !== -1) {
                    let table = h4.nextElementSibling;
                    if (table && table.tagName === "TABLE") {
                        let container = document.createElement("div");
                        container.style.cssText = "position:relative; width:100%; margin-top:20px; margin-bottom:20px;";
                        container.innerHTML = `
                            <h4 style="margin-top:20px; margin-bottom:10px; font-family:sans-serif;">Campaign Polling History</h4>
                            <div style="text-align:center; margin-bottom:8px; font-family:sans-serif; font-size:13px; color:#333;">
                                <label style="margin-right:15px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricInline" value="pv" ${POLL.metric === 'pv' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('pv')"> Popular Vote %</label>
                                <label style="margin-right:25px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricInline" value="ev" ${POLL.metric === 'ev' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('ev')"> Electoral Votes</label>
                                <label style="cursor:pointer; font-weight:normal; font-size:12px; color:#555;"><input type="checkbox" id="pollThirdPartyInline" ${POLL.showThirdParties ? 'checked' : ''} onchange="window.pollgraph.toggleThirdParties(this.checked)"> Show Third Parties</label>
                            </div>
                            <div style="position:relative;">
                                <canvas id="inlinePollGraph" style="cursor:pointer; background:#fdfdfd; border:1px solid #ccc; border-radius:6px; width:100%; max-width:888px; height:140px; box-shadow:inset 0 1px 3px rgba(0,0,0,0.05);"></canvas>
                                <div id="inlinePollTooltip" style="display:none; position:absolute; z-index:10; background:rgba(20,20,20,0.95); color:#fff; padding:10px; border-radius:6px; font-size:13px; font-family:sans-serif; pointer-events:none; box-shadow:0 4px 8px rgba(0,0,0,0.4); white-space:nowrap; left:0; top:0; transform:translate(0px, 0px); transition: transform 0.05s linear;"></div>
                            </div>
                            <div style="text-align:center; font-size:11px; color:#666; margin-top:5px; font-style:italic; user-select:none;">(Click graph to expand)</div>
                        `;
                        table.parentNode.insertBefore(container, table.nextSibling);

                        POLL.render("inlinePollGraph", "inlinePollTooltip", 888, 140, false);
                    }
                }
            }
        },

        render(canvasId, tooltipId, cssWidth, cssHeight, isLarge) {
            let canvas = document.getElementById(canvasId);
            let tooltip = document.getElementById(tooltipId);
            if (!canvas) return;

            let history = campaignTrail_temp.poll_history || [];
            let hLen = history.length;
            if (hLen === 0) return;

            let mKey = POLL.metric;
            let dpr = window.devicePixelRatio || 1;
            canvas.width = cssWidth * dpr;
            canvas.height = cssHeight * dpr;
            let ctx = canvas.getContext('2d');
            ctx.scale(dpr, dpr);

            let minY = 9999, maxY = -9999;
            let validCands = new Set();

            let maxPvPerCand = {};
            for (let i = 0; i < hLen; i++) {
                for (let pk in history[i].data) {
                    maxPvPerCand[pk] = Math.max(maxPvPerCand[pk] || 0, history[i].data[pk].pv);
                }
            }
            let majorCands = Object.keys(maxPvPerCand).filter(pk => maxPvPerCand[pk] > 15.0);
            if (majorCands.length < 2) {
                majorCands = Object.keys(maxPvPerCand).sort((a,b) => maxPvPerCand[b] - maxPvPerCand[a]).slice(0, 2);
            }

            for (let i = 0; i < hLen; i++) {
                let data = history[i].data;
                for (let pk in data) {
                    if (!POLL.showThirdParties && !majorCands.includes(pk)) continue;
                    let val = data[pk];
                    if ((mKey === 'pv' && val.pv >= 1.0) || (mKey === 'ev' && val.ev > 0)) validCands.add(pk);
                }
            }

            if (validCands.size === 0) {
                for (let i = 0; i < hLen; i++) {
                    for (let pk in history[i].data) validCands.add(pk);
                }
            }

            let candMeta = {};
            validCands.forEach(pk => { candMeta[pk] = POLL.getCandMeta(pk); });

            let turnCandsCache = new Array(hLen);
            for (let i = 0; i < hLen; i++) {
                let data = history[i].data;
                let turnCands = [];
                for (let pk in data) {
                    if (!validCands.has(pk)) continue;
                    let val = data[pk][mKey];
                    if (val > maxY) maxY = val;
                    if (val < minY) minY = val;
                    turnCands.push({ pk, pv: data[pk].pv, ev: data[pk].ev });
                }
                turnCands.sort((a, b) => b[mKey] - a[mKey]);
                turnCandsCache[i] = turnCands;
            }

            let range = Math.max(maxY - minY, 2);
            let padding = range * 0.15;

            minY = Math.max(0, minY - padding);
            maxY += padding;
            if (mKey === 'pv' && maxY > 100) maxY = 100;

            let stepVal = mKey === 'pv'
                ? (range <= 10 ? 2 : (range <= 30 ? 5 : 10))
                : (range <= 20 ? 5 : (range <= 100 ? 25 : (range <= 300 ? 50 : 100)));

            minY = Math.floor(minY / stepVal) * stepVal;
            maxY = Math.ceil(maxY / stepVal) * stepVal;
            if (minY === maxY) maxY += stepVal;

            let padT = 20, padB = 25, padL = mKey === 'ev' ? 45 : 40, padR = isLarge ? 110 : 60;
            let plotW = cssWidth - padL - padR, plotH = cssHeight - padT - padB;
            let stepX = hLen > 1 ? plotW / (hLen - 1) : plotW;
            let yRange = maxY - minY;

            let suffix = mKey === 'pv' ? "%" : "";
            let skipLabel = (hLen > 15 && !isLarge) ? Math.ceil(hLen / 8) : 1;
            let pointRadius = isLarge ? 5 : 3.5;

            function draw(hoverIndex) {
                ctx.clearRect(0, 0, cssWidth, cssHeight);

                ctx.fillStyle = "#333";
                ctx.font = isLarge ? "14px Arial" : "11px Arial";
                ctx.textAlign = "right";
                ctx.textBaseline = "middle";
                ctx.lineWidth = 1;

                ctx.beginPath();
                for (let i = minY; i <= maxY; i += stepVal) {
                    let y = padT + plotH - ((i - minY) / yRange) * plotH;
                    ctx.fillText(i + suffix, padL - 8, y);
                    ctx.moveTo(padL, y); ctx.lineTo(cssWidth - padR, y);
                }
                ctx.strokeStyle = "#e8e8e8";
                ctx.stroke();

                ctx.fillStyle = "#555";
                ctx.textAlign = "center";

                ctx.beginPath();
                for (let i = 0; i < hLen; i++) {
                    let x = padL + i * stepX;
                    ctx.moveTo(x, padT); ctx.lineTo(x, cssHeight - padB);
                    if (i % skipLabel === 0 || i === hLen - 1) {
                        ctx.fillText(history[i].label, x, cssHeight - padB + 14);
                    }
                }
                ctx.strokeStyle = "#f0f0f0";
                ctx.stroke();

                if (hoverIndex !== -1) {
                    let hx = padL + hoverIndex * stepX;
                    ctx.fillStyle = "rgba(0,0,0,0.04)";
                    ctx.fillRect(hx - stepX/2, padT, stepX, plotH);
                    ctx.strokeStyle = "rgba(0,0,0,0.3)";
                    ctx.lineWidth = 1;
                    ctx.setLineDash([4, 4]);
                    ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, cssHeight - padB); ctx.stroke();
                    ctx.setLineDash([]);
                }

                validCands.forEach(pk => {
                    let meta = candMeta[pk];
                    ctx.beginPath();
                    ctx.strokeStyle = meta.color;
                    ctx.lineWidth = isLarge ? 4 : 2.5;
                    ctx.lineJoin = "round";
                    ctx.lineCap = "round";

                    let hasStarted = false;
                    for (let i = 0; i < hLen; i++) {
                        let cData = history[i].data[pk];
                        if (!cData) continue;
                        let x = padL + i * stepX;
                        let y = padT + plotH - ((cData[mKey] - minY) / yRange) * plotH;

                        if (!hasStarted) { ctx.moveTo(x, y); hasStarted = true; }
                        else ctx.lineTo(x, y);
                    }

                    ctx.shadowColor = "rgba(0,0,0,0.25)";
                    ctx.shadowBlur = isLarge ? 5 : 3;
                    ctx.shadowOffsetY = isLarge ? 2 : 1;
                    ctx.stroke();
                    ctx.shadowColor = "transparent";

                    ctx.fillStyle = meta.color;
                    for (let i = 0; i < hLen; i++) {
                        let cData = history[i].data[pk];
                        if (!cData) continue;
                        let x = padL + i * stepX;
                        let y = padT + plotH - ((cData[mKey] - minY) / yRange) * plotH;

                        ctx.beginPath();
                        ctx.arc(x, y, pointRadius + (i === hoverIndex ? 2 : 0), 0, 2 * Math.PI);
                        ctx.fill();
                        ctx.strokeStyle = "#fff";
                        ctx.lineWidth = isLarge ? 1.5 : 1;
                        ctx.stroke();

                        if (i === hLen - 1) {
                            let lblX = x + (isLarge ? 10 : 6);
                            ctx.textAlign = "left";
                            ctx.font = isLarge ? "bold 13px sans-serif" : "bold 11px sans-serif";
                            ctx.lineWidth = isLarge ? 4 : 3;
                            ctx.strokeStyle = "rgba(255,255,255,0.85)";
                            ctx.strokeText(meta.name, lblX, y);
                            ctx.fillText(meta.name, lblX, y);
                        }
                    }
                });
            }

            let lastHoverIdx = -1;
            let hoverFrame = null;
            draw(-1);

            canvas.onmousemove = function(e) {
                let rect = canvas.getBoundingClientRect();
                let scaleX = canvas.width / rect.width;
                let mouseX = (e.clientX - rect.left) * scaleX / dpr;
                let mouseY = (e.clientY - rect.top) * scaleX / dpr;

                let hoverIdx = Math.round((mouseX - padL) / stepX);
                if (hoverIdx < 0) hoverIdx = 0;
                else if (hoverIdx >= hLen) hoverIdx = hLen - 1;

                if (hoverIdx !== lastHoverIdx) {
                    lastHoverIdx = hoverIdx;
                    if (hoverFrame) cancelAnimationFrame(hoverFrame);

                    hoverFrame = requestAnimationFrame(() => {
                        draw(hoverIdx);
                        if (tooltip) {
                            let pt = history[hoverIdx];
                            let html = `<strong style="font-size:1.15em; border-bottom:1px solid rgba(255,255,255,0.2); padding-bottom:4px; display:block; margin-bottom:6px;">${pt.label}</strong>`;

                            let turnCands = turnCandsCache[hoverIdx];
                            for (let i = 0; i < turnCands.length; i++) {
                                let p = turnCands[i];
                                let meta = candMeta[p.pk];
                                let mainText = mKey === 'pv' ? p.pv.toFixed(1) + "%" : p.ev + " EV";
                                let subText = mKey === 'pv' ? p.ev + " EV" : p.pv.toFixed(1) + "%";
                                html += `<div style="margin:3px 0; display:flex; align-items:center;">
                                    <span style="color:${meta.color}; font-size:1.4em; line-height:0.8; margin-right:6px;">■</span>
                                    <b style="flex-grow:1; margin-right:12px;">${meta.name}</b>
                                    <span>${mainText} <span style="color:#aaa; font-size:0.85em;">(${subText})</span></span>
                                </div>`;
                            }
                            tooltip.innerHTML = html;
                            tooltip.style.display = "block";
                        }
                    });
                }

                if (tooltip && tooltip.style.display === "block") {
                    let actualMouseX = e.clientX - rect.left;
                    let actualMouseY = e.clientY - rect.top;

                    let ttX = actualMouseX + 15;
                    let ttY = actualMouseY + 15;

                    if (ttX + tooltip.offsetWidth > rect.width) ttX = actualMouseX - tooltip.offsetWidth - 15;
                    if (ttY + tooltip.offsetHeight > rect.height) ttY = actualMouseY - tooltip.offsetHeight - 15;

                    tooltip.style.transform = `translate(${ttX}px, ${ttY}px)`;
                }
            };

            canvas.onmouseleave = function() {
                if (lastHoverIdx !== -1) {
                    lastHoverIdx = -1;
                    if (hoverFrame) cancelAnimationFrame(hoverFrame);
                    hoverFrame = requestAnimationFrame(() => draw(-1));
                    if (tooltip) tooltip.style.display = "none";
                }
            };

            if (!isLarge) canvas.onclick = POLL.openLargeModal;
        },

        openLargeModal() {
            if (document.getElementById("graphModal")) return;
            let overlay = document.createElement("div");
            overlay.id = "graphModal";
            overlay.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background-color:rgba(0,0,0,0.85); z-index:9999; display:flex; justify-content:center; align-items:center; opacity:0; transition:opacity 0.2s;";

            let container = document.createElement("div");
            container.style.cssText = "position:relative; width:95%; max-width:1100px; background-color:#fcfcfc; padding:25px; border-radius:10px; box-shadow:0 10px 40px rgba(0,0,0,0.6); transform:scale(0.95); transition:transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);";

            let closeBtn = document.createElement("button");
            closeBtn.innerHTML = "&times;";
            closeBtn.style.cssText = "position:absolute; top:12px; right:15px; cursor:pointer; width:30px; height:30px; background:#e74c3c; color:#fff; border:none; border-radius:50%; font-size:20px; font-weight:bold; line-height:30px; padding:0; text-align:center; box-shadow:0 2px 5px rgba(0,0,0,0.2);";
            closeBtn.onclick = () => {
                overlay.style.opacity = "0";
                container.style.transform = "scale(0.95)";
                setTimeout(() => document.body.removeChild(overlay), 200);
            };

            container.innerHTML = `
                <h2 style="margin:0 0 15px 0; color:#222; border-bottom:2px solid #ddd; padding-bottom:10px; font-family:sans-serif;">Campaign Polling History</h2>
                <div style="text-align:center; margin-bottom:15px; font-family:sans-serif; font-size:15px; color:#333;">
                    <label style="margin-right:25px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricLarge" value="pv" ${POLL.metric === 'pv' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('pv')"> Popular Vote %</label>
                    <label style="margin-right:35px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricLarge" value="ev" ${POLL.metric === 'ev' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('ev')"> Electoral Votes</label>
                    <label style="cursor:pointer; font-weight:normal; font-size:14px; color:#555;"><input type="checkbox" id="pollThirdPartyLarge" ${POLL.showThirdParties ? 'checked' : ''} onchange="window.pollgraph.toggleThirdParties(this.checked)"> Show Third Parties</label>
                </div>
                <div style="position:relative; width:100%;">
                    <canvas id="largePollGraph" style="width:100%; max-width:1050px; height:460px; display:block; margin:0 auto; cursor:crosshair; background:#fff; border-radius:8px; border:1px solid #ddd;"></canvas>
                    <div id="largePollTooltip" style="display:none; position:absolute; background:rgba(20,20,20,0.95); color:#fff; padding:12px; border-radius:8px; font-size:15px; font-family:sans-serif; pointer-events:none; box-shadow:0 5px 15px rgba(0,0,0,0.5); white-space:nowrap; left:0; top:0; transform:translate(0px, 0px); transition: transform 0.05s linear; z-index:100;"></div>
                </div>
            `;

            container.appendChild(closeBtn);
            overlay.appendChild(container);
            document.body.appendChild(overlay);

            requestAnimationFrame(() => {
                overlay.style.opacity = "1";
                container.style.transform = "scale(1)";
            });

            setTimeout(() => POLL.render("largePollGraph", "largePollTooltip", 1050, 460, true), 50);

            overlay.onclick = (e) => { if (e.target === overlay) closeBtn.click(); };
        }
    };

    POLL.init();
})();
// The data visualizer from 2012LBM
// many thanks to routevenus for their work here!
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

  function getEffectiveCandidateIssueScore(candPk, issuePk) {
    const baseObj = campaignTrail_temp.candidate_issue_score_json?.find(
      ci => ci.fields.candidate === candPk && ci.fields.issue === issuePk
    );
    if (!baseObj) return null;

    const gp = campaignTrail_temp.global_parameter_json?.[0]?.fields ?? {};
    const candWeight = gp.candidate_issue_weight ?? 1;
    const rmWeight = gp.running_mate_issue_weight ?? 0;
    const isPlayer = String(candPk) === String(campaignTrail_temp.candidate_id);

    let rmScore = 0;
    let activeRmWeight = 0;
    if (isPlayer) {
      const rmIssue = campaignTrail_temp.running_mate_issue_score_json?.find(
        x => x.fields.issue === issuePk
      );
      if (rmIssue) {
        rmScore = rmIssue.fields.issue_score;
        activeRmWeight = rmWeight;
      }
    }

    let g = 0, b = 0;
    const answers = campaignTrail_temp.player_answers || [];
    if (answers.length > 0 && campaignTrail_temp.answer_score_issue_json) {
      const answersSet = new Set(answers);
      for (const answ of campaignTrail_temp.answer_score_issue_json) {
        const f = answ.fields;
        if (f.issue !== issuePk || !answersSet.has(f.answer)) continue;

        let tag = f.tag;
        if (!tag) {
          if (f.candidate != null && f.state == null) tag = 'CANDIDATE';
          else if (f.state != null && f.candidate == null) tag = 'STATE';
          else if (f.candidate == null && f.state == null) tag = 'CANDIDATE';
        }

        if (tag === 'CANDIDATE') {
          const targetCand = f.candidate ?? campaignTrail_temp.candidate_id;
          if (String(targetCand) === String(candPk)) {
            g += f.issue_score * f.issue_importance;
            b += f.issue_importance;
          }
        }
      }
    }

    const denom = candWeight + activeRmWeight + b;
    return denom > 0
      ? (baseObj.fields.issue_score * candWeight + rmScore * activeRmWeight + g) / denom
      : baseObj.fields.issue_score;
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
        ['D', 'R', 'I'][['#0487E6', '#DD2929', '#FFDE3A'].indexOf(winC)] === SENATE_INCUMBENT_PARTIES[abbr]
          ? { 'D': '#92C5DE', 'R': '#F48882', 'I': '#999999' } : { 'D': '#0671B0', 'R': '#CA0120', 'I': '#666666' }
      )[['D', 'R', 'I'][['#0487E6', '#DD2929', '#FFDE3A'].indexOf(winC)]];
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
                  const cScore = getEffectiveCandidateIssueScore(cand.pk, iss.pk);
                  const alignC = cScore != null ? getCandidateIssueAlignment(ss, cScore) : "#C9C9C9";
                  styleCache.candidate_issue_alignment[abbr][iIdx][cIdx] = { fill: alignC, hoverFill: darkenColor(alignC), alignment: cScore != null ? Math.abs(ss - cScore) : 999 };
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
                  const cScore = getEffectiveCandidateIssueScore(cand.pk, iss.pk);
                  if (cScore != null) { t += cScore; c++; }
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
    (campaignTrail_temp.states_json || []).sort((a, b) => a.fields.abbr.localeCompare(b.fields.abbr)).forEach(s => stateOpts.push({ v: s.fields.abbr, t: `${s.fields.abbr} - ${s.fields.name}` }));
    const stSel = sel('coalition_state_selector', stateOpts, coalitionTargetState, function () {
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
      let t = 0, ct = 0; campaignTrail_temp.issues_json.forEach(i => { const score = getEffectiveCandidateIssueScore(c.pk, i.pk); if (score != null) { t += score; ct++; } });
      cS = ct > 0 ? t / ct : 0; cN = getStanceNumber(cS);
    } else {
      const score = getEffectiveCandidateIssueScore(c.pk, iss.pk);
      if (score == null) return null; cS = score; cN = getStanceNumber(cS);
    }
    let bA = 2, wA = 0, bS = '', wS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const a = isA
        ? (styleCache.candidate_issue_alignment[r.abbr]?.average?.[cIdx]?.alignment ?? 999)
        : (styleCache.candidate_issue_alignment[r.abbr]?.[iIdx]?.[cIdx]?.alignment ?? 999);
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
      if (isA) { let tS = 0, ct = 0; campaignTrail_temp.issues_json.forEach(iss2 => { const score = getEffectiveCandidateIssueScore(c.pk, iss2.pk); if (score != null) { tS += score; ct++; } }); cS = ct > 0 ? tS / ct : 0; }
      else cS = getEffectiveCandidateIssueScore(c.pk, iss.pk) ?? 0;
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

// This is a catch-all mutation observer so that
// we keep one having them all run at once
(function () {
  'use strict';

  if (window.bobert) {
    window.bobert.disconnect();
  }

  window.bobertTasks = [];

  const initialTasks = () => {
    // data visualizer
    try { window.dataVisualizer?.refreshVisualization?.(); } catch (e) { }
  };

  window.bobertTasks.push(initialTasks);

  let scheduled = false;

  const runTasks = () => {
    scheduled = false;
    const tasks = window.bobertTasks;

    if (tasks.length === 0) {
      if (window.bobert) window.bobert.disconnect();
      return;
    }

    for (let i = tasks.length - 1; i >= 0; i--) {
      try {
        if (tasks[i]() === true) tasks.splice(i, 1);
      } catch (e) {
        console.error("bobert task failed:", e);
      }
    }

    if (tasks.length === 0 && window.bobert) {
      window.bobert.disconnect();
    }
  };

  const handleMutations = () => {
    if (scheduled || window.bobertTasks.length === 0) return;
    scheduled = true;
    requestAnimationFrame(runTasks);
  };

  const targetNode = document.getElementById("game_window");

  if (targetNode) {
    window.bobert = new MutationObserver(handleMutations);
    window.bobert.observe(targetNode, { childList: true, subtree: true });
    handleMutations();
    //console.log("bobert...");
  } else {
    console.warn("Zoinks! Bobert could not find game_window.");
  }
})();
// funny 3D effect for election night SVG, sort of
if (!document.getElementById("map-3d-styles")) {
    const style = document.createElement('style');
    style.id = "map-3d-styles";
    style.innerHTML = `
        #map_container svg path {
            transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), fill 0.5s ease;
            transform-origin: center;
            transform-box: fill-box;
        }

        .state-risen {
            transform: scale(1.05) translateY(-7px);
            filter: drop-shadow(0px 8px 4px rgba(0,0,0,0.4));
        }
    `;
    document.head.appendChild(style);
}

// wrap the existing updateUsMapStyles to apply the 'risen' class
const originalUpdateMapStyles = window.updateUsMapStyles;

window.updateUsMapStyles = function(config) {
    // run the original logic first to color the states
    originalUpdateMapStyles(config);

    if (!config || !config.stateSpecificStyles) return;

    const defaultColor = "#C9C9C9";

    Object.keys(config.stateSpecificStyles).forEach(abbr => {
        const style = config.stateSpecificStyles[abbr];
        const stateElement = document.querySelector(`#map_container svg path[name="${abbr}"]`);
        
        if (stateElement) {
            // if the state is not the default color, it means results have come in
            const isFilled = style.fill && style.fill.toUpperCase() !== defaultColor.toUpperCase();
            if (isFilled) {
                stateElement.classList.add('state-risen');
                stateElement.parentNode.appendChild(stateElement); 
            } else {
                stateElement.classList.remove('state-risen');
            }
        }
    });
};
console.log("bonk");
// This allows for the running mate screen to be skipped
// expanded from the original by munastronaut
(() => {
  const abortCtrl = new AbortController();
  const { signal } = abortCtrl;

  const teardown = () => {
    if (!signal.aborted) {
      abortCtrl.abort();
    }
  };

  signal.addEventListener('abort', () => {
    observer?.disconnect();
  }, { once: true });

  // click event handling
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.matches('#candidate_id_button')) {
      // defer to next microtask so candSel/vpSelect state transition registers
      queueMicrotask(() => {
        document.getElementById('running_mate_id_button')?.click();
      });
    } else if (target.matches('#opponent_selection_id_back')) {
      queueMicrotask(() => {
        document.getElementById('running_mate_id_back')?.click();
      });
    } else if (target.matches('#opponent_selection_id_button')) {
      // we're in the code 2
      teardown();
    }
  }, { signal });

  const targetRoot = document.getElementById('game_window') || document.body;

  const observer = new MutationObserver((_, obs) => {
    // if we're in the code 2, terminate observer and listener
    if (document.querySelector('.inner_window_question') || window.e?.code2Loaded) {
      obs.disconnect();
      teardown();
    }
  });

  observer.observe(targetRoot, {
    childList: true,
    subtree: true,
  });

  // if code 2 is already loaded, disconnect immediately
  if (document.querySelector('.inner_window_question') || window.e?.code2Loaded) {
    teardown();
  }
})();

// This is, essentially, for preventing candidates or running mates
// from being selected. Very useful if you're having a one-candidate
// mod but still want to list the other candidates
(function () {
  const BAD_CANDIDATE_IDS = new Set(['1200']);
  const RESET_CANDIDATE_ID = '1201';

  const IDS = {
    gameWindow: "game_window",
    candidateInput: "candidate_id",
    candidateButton: "candidate_id_button",
    backButton: "candidate_id_back",
    runningMateButton: "running_mate_id_button",
    finalNext: "opponent_selection_id_button",
    finalBack: "opponent_selection_id_back",
    initialContinue: "election_id_button",
    gameMapHeader: "inner_window_question"
  };

  let lastSelectedCandidateId = null;

  function automateStartSequence() {
    // check for the candidate input
    const candidateInput = document.getElementById(IDS.candidateInput);
    const finalNext = document.getElementById(IDS.finalNext);
    const finalBack = document.getElementById(IDS.finalBack);
    const gameMap = document.querySelector(IDS.gameMapHeader);

    // if the question screen is loaded, we are done with setup
    if (gameMap) {
      finished = true;
      return;
    }

    // if we are on the opponent selection screen, clean up and stop
    if (finalNext && finalBack) {
      let candidateId = lastSelectedCandidateId;

      // try to read candidate_id directly if available
      if (candidateInput?.value) {
        candidateId = candidateInput.value;
        lastSelectedCandidateId = candidateId;
      }

      if (BAD_CANDIDATE_IDS.has(candidateId)) {
        finalBack.remove();
      }
      return;
    }

    // candidate selection screen check
    if (candidateInput) {
      const currentId = candidateInput.value;
      lastSelectedCandidateId = currentId;

      const candidateButton = document.getElementById(IDS.candidateButton);
      const backButton = document.getElementById(IDS.backButton);

      // block 'bad' candidates by removing the Continue button
      if (BAD_CANDIDATE_IDS.has(currentId) && candidateButton) {
        candidateButton.remove();
      }

      // if a specific candidate should force a Back click
      else if (currentId === RESET_CANDIDATE_ID && backButton && !candidateButton) {
        backButton.click();

        // try to click the initial continue button if we got sent back to start
        const initialContinue = document.getElementById(IDS.initialContinue);
        if (initialContinue) {
          initialContinue.click();
        }
      }
    }
  }

  window.tctAutoStart = { tick: automateStartSequence };

})();

// This is a catch-all mutation observer so that
// we keep one having them all run at once
(function () {
  'use strict';

  if (window.glorble) {
    window.glorble.disconnect();
  }

  window.glorbleTasks = [];

  const initialTasks = () => {
    // candidate blocking
    if (window.tctAutoStart?.tick) {
      window.tctAutoStart.tick();
    }

    if (document.querySelector(".inner_window_question")) {
      return true; // removes this task from the list
    }
    return false;

  };

  window.glorbleTasks.push(initialTasks);

  let scheduled = false;

  const runTasks = () => {
    scheduled = false;
    const tasks = window.glorbleTasks;

    if (tasks.length === 0) {
      if (window.glorble) window.glorble.disconnect();
      return;
    }

    for (let i = tasks.length - 1; i >= 0; i--) {
      try {
        if (tasks[i]() === true) tasks.splice(i, 1);
      } catch (e) {
        console.error("glorble task failed:", e);
      }
    }

    if (tasks.length === 0 && window.glorble) {
      window.glorble.disconnect();
    }
  };

  const handleMutations = () => {
    if (scheduled || window.glorbleTasks.length === 0) return;
    scheduled = true;
    requestAnimationFrame(runTasks);
  };

  const targetNode = document.getElementById("game_window");

  if (targetNode) {
    window.glorble = new MutationObserver(handleMutations);
    window.glorble.observe(targetNode, { childList: true, subtree: true });
    handleMutations();
    //console.log("glorble...");
  } else {
    console.warn("Zoinks! Glorble could not find game_window.");
  }
})();
// This is a dynamic election night thingy,
// similar to that of The Political Process
(function () {
  //if (!window.campaignTrail_temp?.dynamicEN) return;

  var oldElectionNight = window.electionNight;

  // configure time increment if desired, defaults to 3 for high-frequency ticks. old was 15
  var timeIncrement = window.campaignTrail_temp?.en_time_increment ?? 3; // minutes per tick
  var isPaused = false;
  var tickRate = 300; // default MS per tick. old was 1000

  var activeStateAbbr = null;
  var stateBiases = {};
  var currentTickState = {};

  var stateNextUpdate = {};

  window.electionNight = function (type = 'general', timestep = 10, states = []) {
    const isGeneral = type === 'general';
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
      let sortedRes = [...resData.result].filter(r => r.votes > 0).sort((a, b) => b.votes - a.votes);
      let winner = sortedRes.length > 0 ? sortedRes[0].candidate : null;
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

    const s = PROPS.ELECTIONS.get(String(campaignTrail_temp.election_id));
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
          votes: resData.result.map(r => ({ ...r, sim_votes: 0, final_votes: r.votes })),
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
        let finalShare = resData.total_votes_final > 0 ? r.votes / resData.total_votes_final : 0;
        if (isNaN(finalShare)) finalShare = 0;

        let currentShare = 0;

        // only calculate shares for candidates active in this state
        if (r.votes > 0) {
          currentShare = finalShare;
          if (!isCalled) {
            // apply mirage
            if (r.candidate === biasData.biasCandidate) {
              currentShare += (biasData.biasStrength * decay);
            }

            // random noise (high noise early, low noise late)
            let noise = (Math.random() - 0.5) * 0.05 * decay;
            currentShare += noise;

            if (currentShare < 0) currentShare = 0;
          }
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
          percent: (normalizedShare * 100),
          final_votes: r.final_votes
        };
      });

      // find leader
      let activeSimulatedVotes = finalSimulatedVotes.filter(v => v.final_votes > 0);
      let sortedByVotes = [...activeSimulatedVotes].sort((a,b) => b.sim_votes - a.sim_votes);
      let leader = (sortedByVotes.length > 0 && sortedByVotes[0].sim_votes > 0) ? sortedByVotes[0].candidate : null;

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
        // Filter out candidates who aren't running in this state
        let activeVotes = snapshot.votes.filter(v => v.final_votes > 0);
        let sortedVotes = [...activeVotes].sort((a, b) => b.sim_votes - a.sim_votes);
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

            const candObj = PROPS.CANDIDATES.get(String(st.final_winner));
            const c = candObj ? candObj.color_hex : "#ccc";

            // flash state brightly if it was just called
            //if (snapshot.flashTicks > 0) {
            //    mapStyles[abbr] = { fill: "#ffffff", "fill-opacity": 0.8 };
            //} else {
            mapStyles[abbr] = { fill: c, "fill-opacity": campaignTrail_temp.stateOpacity };
            //}

          } else {
            if (snapshot.leader) {
              const candObj = PROPS.CANDIDATES.get(String(snapshot.leader));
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
