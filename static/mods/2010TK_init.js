campaignTrail_temp.global_parameter_json = [{
    "model"     : "campaign_trail.global_parameter",
    "pk"        : 1,
    "fields"    : {
        "vote_variable"             : 1.125,
        "max_swing"                 : 0.12,
        "start_point"               : 0.94,
        "candidate_issue_weight"    : 10,
        "running_mate_issue_weight" : 3,
        "issue_stance_1_max"        : -0.71,
        "issue_stance_2_max"        : -0.3,
        "issue_stance_3_max"        : -0.125,
        "issue_stance_4_max"        : 0.125,
        "issue_stance_5_max"        : 0.3,
        "issue_stance_6_max"        : 0.71,
        "global_variance"           : 0.01,
        "state_variance"            : 0.005,
        "question_count"            : 41,
        "default_map_color_hex"     : "#C9C9C9",
        "no_state_map_color_hex"    : "#999999"
    }
}]

campaignTrail_temp.election_json = [{
    "model"     : "campaign_trail.election",
    "pk"        : 20,
    "fields"    : {
        "year"                          : 2016,
        "display_year"                  : "2010TK",
        "site_description"              : "<div style=\"text-align: justify; line-height: 1.5; padding: 2px 4px;\"><p style=\"margin: 0 0 8px 0;\"><span style=\"float: left; font-weight: 700; font-size: 3.3em; line-height: 0.78; margin: 2px 6px 0 0; color: #006464;\">T</span><b style=\"color: #006464;\">akafuji Academy</b> has six thousand students, its own Metro Station, and a faculty that mostly stays out of student business. That leaves the Student Council running campus budgets, vendor contracts, and club charters almost like a city government. For years, three departments have split the whole thing: General Affairs, Treasury, and Security.</p><p style=\"margin: 0 0 8px 0;\">That setup broke this fall. The Oosawa Scandal knocked Security out of the race, leaving President Mouri without an heir apparent. Head Treasurer <b>Shinonome Satsuki</b> enters as the clear front-runner, running on a Club Reform Plan to audit student clubs and shut down any that don't pull their weight. Running against her, General Affairs' masked boss <b>Tatsumi Moheiji</b> is leaning on his campus network to block the cuts and take the chair himself.</p><p style=\"margin: 0;\">The Culinary Research Club is near the top of Satsuki's cut list, and second-year <b>Oojima Yuuki</b> has been roped into an Independent run just to keep the clubroom open. For context: no outsider has cleared the 10% Primary cutoff since 2003. Pick your candidate and see who's left standing by Election Day.</p></div>",
        "summary"                       : "<p>With Security unable to field a candidate after the Oosawa Scandal, the 2010 Takafuji Student Council Presidential Election leaves Treasury and General Affairs fighting for Mouri's seat. The winner controls departmental budgets, club charters, vendor contracts, and student aid for 6,000 students.</p><p><strong>Shinonome Satsuki</strong> starts ahead, pushing her Club Reform Plan while trying not to scare off moderates who think Treasury is going overboard. <strong>Tatsumi Moheiji</strong> trails in early polls, betting on General Affairs' campus network and anger over Satsuki's cuts to close the gap. Meanwhile, <strong>Oojima Yuuki</strong> has to clear the 10% Primary cutoff just to stay on the ballot and keep the Culinary Research Club from getting shut down.</p>",
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png",
        "winning_electoral_vote_number" : 3001,
        "advisor_url"                   : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Advisor.jpg",
        "recommended_reading"           : "",
        "has_visits"                    : 1,
        "no_electoral_majority_image"   : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png"
    }
}]

campaignTrail_temp.temp_election_list = [{
    "id"            : 20,
    "year"          : 2016,
    "is_premium"    : 0,
    "display_year"  : "2010TK"
}]

campaignTrail_temp.credits = "@Frittutisna with coding/English assistance by Gemini"

campaignTrail_temp.difficulty_level_json = [
    {"model": "campaign_trail.difficulty_level", "pk": 1, "fields": {"name": "Very Easy",   "multiplier": 1.24}},
    {"model": "campaign_trail.difficulty_level", "pk": 2, "fields": {"name": "Easy",        "multiplier": 1.12}},
    {"model": "campaign_trail.difficulty_level", "pk": 3, "fields": {"name": "Medium",      "multiplier": 1.00}},
    {"model": "campaign_trail.difficulty_level", "pk": 4, "fields": {"name": "Hard",        "multiplier": 0.88}},
    {"model": "campaign_trail.difficulty_level", "pk": 5, "fields": {"name": "Very Hard",   "multiplier": 0.76}}
];

campaignTrail_temp.candidate_json = [{
    "model"     : "campaign_trail.candidate",
    "pk"        : 1001,
    "fields"    : {
        "first_name"                    : "Oojima",
        "last_name"                     : "Yuuki",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "CRC",
        "priority"                      : 1,
        "description"                   : "<b style=\"color: #006464;\">[Start Here]</b> A second-year member of the Culinary Research Club who had zero interest in campus politics until Shinonome Satsuki put his club near the top of her dissolution list. Talked into running by his childhood friend Chisato, Yuuki is launching an Independent bid mostly to keep their clubroom open. He can keep it a scrappy single-issue protest, or turn it into a real headache for the Big Three. First, though, he has to survive the Primary free-for-all and clear 10%. Nobody outside the Big Three has pulled that off since 2003.",
        "color_hex"                     : "#d4882a",
        "secondary_color_hex"           : null,
        "is_active"                     : 1,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : false
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 1002,
    "fields"    : {
        "first_name"                    : "Shinonome",
        "last_name"                     : "Satsuki",
        "election"                      : 20,
        "party"                         : "Functional Groups",
        "state"                         : "Treasury",
        "priority"                      : 1,
        "description"                   : "Head Treasurer and the clear front-runner, Satsuki runs her department by the book and expects the rest of Takafuji to do the same. Her campaign centers on the Club Reform Plan: full audits of every campus club, with inactive groups defunded or disbanded. She has also floated turning underperforming FinAid grants into loans to close the budget gap, which gave her rivals an easy target. Keeping her lead means keeping her base happy, dealing with Asougi's press coverage, and keeping her feud with her half-sister Hazuki out of the papers.",
        "color_hex"                     : "#326496",
        "secondary_color_hex"           : null,
        "is_active"                     : 1,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : false
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 1003,
    "fields"    : {
        "first_name"                    : "Tatsumi",
        "last_name"                     : "Moheiji",
        "election"                      : 20,
        "party"                         : "Populist",
        "state"                         : "General Affairs",
        "priority"                      : 1,
        "description"                   : "<b style=\"color: #006464;\">[WIP]</b> Head of General Affairs and hard to miss in the full-face mask he refuses to take off, Tatsumi Moheiji (\"That Guy\" to his critics) plays the loud, friendly defender of regular students against Satsuki's cuts. Behind the jokes is General Affairs' campus machine: logistics, maintenance, and student work shifts, giving him a ground game no outsider can touch. With Security sitting out the race after the Oosawa Scandal, Moheiji is Treasury's main rival for the presidency. He trails Satsuki by some margin in early polling, so he'll have to work hard for it.",
        "color_hex"                     : "#c83232",
        "secondary_color_hex"           : null,
        "is_active"                     : 1,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Moheiji.webp",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : false
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 1004,
    "fields"    : {
        "first_name"                    : "Shirakawa",
        "last_name"                     : "Ayame",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "Katagiri Faction",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#4a3b5c",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : false
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 1005,
    "fields"    : {
        "first_name"                    : "Other",
        "last_name"                     : "Independents",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "Various",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#808080",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : false
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2001,
    "fields"    : {
        "first_name"                    : "",
        "last_name"                     : "CRC",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "CRC",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#d4882a",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Logo-Yuuki.png",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2002,
    "fields"    : {
        "first_name"                    : "Functional",
        "last_name"                     : "Groups",
        "election"                      : 20,
        "party"                         : "Functional Groups",
        "state"                         : "Treasury",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#326496",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Logo-Satsuki.png",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2003,
    "fields"    : {
        "first_name"                    : "General Affairs",
        "last_name"                     : "Lieutenants",
        "election"                      : 20,
        "party"                         : "Populist",
        "state"                         : "General Affairs",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#c83232",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2011,
    "fields"    : {
        "first_name"                    : "Sumiyoshi",
        "last_name"                     : "Chisato",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "CRC",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#d4882a",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Chisato.webp",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2012,
    "fields"    : {
        "first_name"                    : "Kiba",
        "last_name"                     : "Mifuyu",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "CRC",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#d4882a",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Mifuyu.webp",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2013,
    "fields"    : {
        "first_name"                    : "Edagawa",
        "last_name"                     : "Nozomi",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "CRC",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#d4882a",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Non-chan.webp",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2014,
    "fields"    : {
        "first_name"                    : "Yumeshima",
        "last_name"                     : "Oboro",
        "election"                      : 20,
        "party"                         : "Independent",
        "state"                         : "CRC",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#d4882a",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Oboro.webp",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2021,
    "fields"    : {
        "first_name"                    : "Tomoshita",
        "last_name"                     : "Ami",
        "election"                      : 20,
        "party"                         : "Functional Groups",
        "state"                         : "Treasury",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#326496",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Ami.png",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2022,
    "fields"    : {
        "first_name"                    : "Fujita",
        "last_name"                     : "Kotone",
        "election"                      : 20,
        "party"                         : "Functional Groups",
        "state"                         : "FinAid",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#326496",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Kotone.png",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2023,
    "fields"    : {
        "first_name"                    : "Hanami",
        "last_name"                     : "Saki",
        "election"                      : 20,
        "party"                         : "Functional Groups",
        "state"                         : "Athletic Field",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#326496",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Saki.png",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}, {
    "model"     : "campaign_trail.candidate",
    "pk"        : 2024,
    "fields"    : {
        "first_name"                    : "Tsukimura",
        "last_name"                     : "Temari",
        "election"                      : 20,
        "party"                         : "Functional Groups",
        "state"                         : "Treasury",
        "priority"                      : 1,
        "description"                   : "",
        "color_hex"                     : "#326496",
        "secondary_color_hex"           : null,
        "is_active"                     : 0,
        "image_url"                     : "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Temari.png",
        "electoral_victory_message"     : "",
        "electoral_loss_message"        : "",
        "no_electoral_majority_message" : "",
        "description_as_running_mate"   : null,
        "candidate_score"               : 1,
        "running_mate"                  : true
    }
}]

campaignTrail_temp.running_mate_json = [{
    "model"     : "campaign_trail.running_mate",
    "pk"        : 1,
    "fields"    : {
        "candidate"     : 1001,
        "running_mate"  : 2001
    }
}, {
    "model"     : "campaign_trail.running_mate",
    "pk"        : 2,
    "fields"    : {
        "candidate"     : 1002,
        "running_mate"  : 2002
    }
}, {
    "model"     : "campaign_trail.running_mate",
    "pk"        : 3,
    "fields"    : {
        "candidate"     : 1003,
        "running_mate"  : 2003
    }
}]

campaignTrail_temp.opponents_default_json   = [{"election": 20, "candidates": [1001, 1002, 1003, 1004, 1005]}]
campaignTrail_temp.opponents_weighted_json  = [{"election": 20, "candidates": [1001, 1002, 1003, 1004, 1005]}]

campaignTrail_temp.modBoxTheme = {
    "header_color"                  : "#005959",
    "header_text_color"             : "#ffffff",
    "description_text_color"        : "#142828",
    "description_background_color"  : "#f2f8f8",
    "main_color"                    : "#004d4d",
    "secondary_color"               : "#006464",
    "secondary_hover_color"         : "#007777",
    "ui_text_color"                 : "#ffffff",
    "image_border"                  : "2px solid #006464",
    "scrollbar_color"               : "#5f9696 #003e3e",
    "scrollbar_width"               : "thin"
};

campaignTrail_temp.achievements = {
    "19 for 19": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png",
        "description": "Carry all 19 precincts"
    },
    "2AM Intruder": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Hand Yuuki to the dorm monitors"
    },
    "80% Off": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Don't back down from the 80% Rule repeal and win the Presidency"
    },
    "Audit the Auditors": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Carry the Treasury HQ"
    },
    "Charter Rewrite": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png",
        "description": "Win with at least two-thirds of the popular vote"
    },
    "Cleared Her Desk": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Drop out of the race"
    },
    "Company Man": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Get pulled deeper into Mouri's machine than you intended"
    },
    "Degree in Marketing": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Approve the gratuitous cover"
    },
    "Den of Traitors": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Lose the Treasury HQ"
    },
    "Dirty Laundry": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Unearth Takafuji's darkest secrets and win the Presidency"
    },
    "Et Tu, Oojima?": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Double-cross Moheiji and win the Presidency"
    },
    "Fair Fight": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Swap speaking slots with Yuuki"
    },
    "First Since '03": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Clear the Primary threshold"
    },
    "Frenzy MAX": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png",
        "description": "Break the Primary so hard that the Runoff refuses to load"
    },
    "Hentai and Gundam": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Sell it in your booth"
    },
    "Hope and Change": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Mimic Obama on the campaign trail"
    },
    "Kenkou Hoken": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Get slashed"
    },
    "Long-Form Audit": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Roast the birther conspiracy with an audit joke"
    },
    "Margin of Error": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png",
        "description": "Win by less than 0.5%"
    },
    "Off the Leash": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Burn the bridge with Mouri"
    },
    "Offensive Coordinator": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Make Moheiji talk like one"
    },
    "Overqualified": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png",
        "description": "Win on Very Hard difficulty"
    },
    "Participation Ribbon": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Election.png",
        "description": "Lose on Very Easy difficulty"
    },
    "Public Disclosure": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Admit your relationship with Yuuki on stage and win the Presidency"
    },
    "Record Book": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Embarrass Mifuyu"
    },
    "Save the Date": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Get married"
    },
    "Six Dozen Dolphins": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Have Moheiji win by default"
    },
    "Snip-Snap Snip-Snap": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Swap your running mate twice in one run"
    },
    "Sponsored by BetterHelp": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Stop Hazuki from drinking away her woes"
    },
    "The Weave": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Ramble through your speech"
    },
    "Twelve Thousand Yen": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Yuuki.webp",
        "description": "Win on a pure grassroots campaign"
    },
    "Voted for the Cuts": {
        "image": "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Satsuki.webp",
        "description": "Carry the Arts and Hobbies Wing"
    }
};

const TAKAFUJI_ENDING_CATALOG = {
    "A1": {
        "title": "Co-Signed"
    },
    "A2": {
        "title": "Bass Player"
    },
    "A3": {
        "title": "Return to Sender"
    },
    "B1": {
        "title": "Split the Check"
    },
    "B2": {
        "title": "Line-Item Veto"
    },
    "B3": {
        "title": "Split the Difference"
    },
    "C1": {
        "title": "Twelve Thousand Yen"
    },
    "C2": {
        "title": "Ninety-Eight Votes"
    },
    "C3": {
        "title": "Since 2003"
    },
    "D1": {
        "title": "Shadow Minister"
    },
    "D2": {
        "title": "Non-Disclosure"
    },
    "D3": {
        "title": "Three Paces Back"
    },
    "E1": {
        "title": "Hostile Takeover"
    },
    "E2": {
        "title": "Frankenstein Gambit"
    },
    "E3": {
        "title": "Thanks, Kid"
    },
    "PA": {
        "title": "Equipment Return"
    },
    "PB": {
        "title": "9.8%"
    },
    "PD": {
        "title": "After Hours"
    },
    "PC": {
        "title": "House Odds"
    },
    "PK": {
        "title": "N21C-03-257"
    },
    "PM": {
        "title": "Ballot One"
    },
    "PS": {
        "title": "First-Round Audit"
    },
    "PX": {
        "title": "Missing Piece"
    },
    "PY": {
        "title": "Veritas Girls"
    },
    "S1": {
        "title": "Memo 04-11"
    },
    "S2": {
        "title": "Probation Track"
    },
    "S3": {
        "title": "Queen of Hearts"
    },
    "SM": {
        "title": "Deficit Spending"
    },
    "SX": {
        "title": "Voluntary Audit"
    },
    "SY": {
        "title": "Margin of Error"
    },
    "XS": {
        "title": "Bongcloud Opening"
    },
    "XY": {
        "title": "System Failure"
    },
    "Z1": {
        "title": "11:15"
    },
    "Z2": {
        "title": "Kenkou Hoken"
    },
    "Z3": {
        "title": "Clause 38-C"
    },
    "Z4": {
        "title": "2AM Intruder"
    }
};

var TAKAFUJI_QUOTES = {
    "yuuki": [
        "\"It's Oo-JI-ma, not Ooshima!\" - Ooshima Yuuki, whenever people mispronounce his name",
        "\"Sometimes, you just want to punch them right in their opinion.\" - Ooshima Yuuki, reading Twitter",
        "\"Why does the vending machine behind the gym only accept 500-yen coins from 1999?\" - Oojima Yuuki, kicking a panel",
        "\"Look, I just want to go home.\" - Oojima Yuuki, staring at a stack of Primary forms",
        "\"No, we are not dating. Please stop asking.\" - Oojima Yuuki, to Ariake",
        "\"Do you eat Oojima Rolls from the front or from the back?\" - Yumeshima Oboro, wondering over his plate",
        "\"These paper walls are really thin.\" - Sumiyoshi Chisato, hearing rustles from Yuuki's room at midnight",
        "\"Either you become President or I'm ripping out the stove.\" - Sumiyoshi Chisato, brandishing a whiteboard marker",
        "\"Anchovy flavor is delicious and no one can tell me otherwise.\" - Yumeshima Oboro, opening another box of Yaoi Sticks",
        "\"Do fish know they're wet, or do they think we're just really dry?\" - Yumeshima Oboro, at 11PM in the clubroom",
        "\"We can afford either flyer ink or ramen tonight. Not both.\" - Kiba Mifuyu, closing her binder",
        "\"Just stand three meters back and smile.\" - Edagawa Nozomi, tightening a car battery clamp",
        "\"Yakkun's so dramatic. Have a roll and take a nap!\" - Edagawa Nozomi, waving at the Student Council President",
        "\"... Really though, where is the donkey?\" - Morishita Michiru, staring at the menu again",
        "\"If you ever tell them I lost to a vending machine, I'm never speaking to you again.\" - Aomi Isara, shaking a can of corn soup",
        "\"Should I be proud or pouring another drink?\" - Shinonome Hazuki, leaning against the CRC door",
        "\"Why are WE always stuck hauling the boxes?\" - Monzennaka Kii and Sarue Ai, to Yuuki",
        "\"I can't walk anymore...\" - Ariake Mieru, at Tokyo Big Sight",
        "\"The boy is bribing voters with whipped cream. Somehow it's polling.\" - Shinonome Satsuki, pinching the bridge of her nose",
        "\"We should really check that email from Chihiro.\" - Veritas, on January 2nd"
    ],
    "satsuki": [
        "\"I don't hate fun. I hate unitemized receipts.\" - Shinonome Satsuki, holding a red pen",
        "\"No, I was not eyeing the croquembouche.\" - Shinonome Satsuki, walking very quickly",
        "\"I read Dokkei256 for fun.\" - Shinonome Satsuki, folding the broadsheet neatly",
        "\"Ew, the dropouts are doing something weird again.\" - Tsukimura Temari, walking past the lockers",
        "\"Anyone who questions the Treasury way is welcome in Records.\" - Tomoshita Ami, pushing up her glasses",
        "\"Do not mention foreign pastries or Hazuki before 9AM. That is your entire briefing.\" - Tomoshita Ami, onboarding a first-year aide",
        "\"VEIL is really good for sleeping.\" - Hanami Saki, teaching her sister",
        "\"She has the discipline of a Fed Chair and the warmth of an Azuki Bar.\" - Mouri Yakumo, scanning early polls",
        "\"I won't forgive you, Fujita Kotone.\" Hataya Misuzu, peeking behind a wall",
        "\"Can we do Times New Roman?\" - A junior staffer, on her knees"
    ],
    "moheiji": [
        "\"You know what they say about big hands.\" - Tatsumi Moheiji, talking to himself in the shower",
        "\"Take off the mask? Half my poll numbers are pure curiosity, pal.\" - Tatsumi Moheiji, dodging a press huddle",
        "\"Seriously though, when IS that monorail getting done?\" - Tatsumi Moheiji, waiting to cross the street",
        "\"His expense reports have a dedicated line for 'miscellaneous iced coffee.'\" - Tomoshita Ami, trembling with rage",
        "\"Surely Takos sells bombs, right?\" - Naoki, staring at an empty cooler"
    ]
};

const TAKAFUJI_BANNER_URL       = "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Header.jpeg";
const TAKAFUJI_BACKGROUND_URL   = "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Background.png";

(function initTakafujiInitialQuote() {
    if (typeof window !== "undefined") window.takafujiQuotes = TAKAFUJI_QUOTES;

    const allQuotes = [].concat(TAKAFUJI_QUOTES.yuuki || [], TAKAFUJI_QUOTES.satsuki || [], TAKAFUJI_QUOTES.moheiji || []);
    const chosen    = allQuotes.length ? allQuotes[Math.floor(Math.random() * allQuotes.length)] : '"It\'s Oo-JI-ma, not Ooshima!" - Ooshima Yuuki, whenever people mispronounce his name';
    const esc       = String(chosen).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    if (typeof window !== "undefined") window.takafujiQuoteState = {initial: chosen, campaign: null, ending: null, endingKey: null};

    corrr = '\n              <h2>Takafuji Campaign Trail</h2><font id="wittyquote" size="4" color="white">' + esc + '</font>\n            ';
    if (typeof window !== "undefined") window.corrr = corrr;

    if (typeof document !== "undefined") {
        const wq = document.querySelector("#game_window .game_header #wittyquote");
        if (wq) wq.textContent = chosen;
    }
})();

nct_stuff.themes[nct_stuff.selectedTheme].coloring_title        = "#005959";
nct_stuff.themes[nct_stuff.selectedTheme].coloring_window       = "#004d4d";
nct_stuff.themes[nct_stuff.selectedTheme].coloring_container    = "#003838";
nct_stuff.themes[nct_stuff.selectedTheme].banner                = TAKAFUJI_BANNER_URL;
nct_stuff.themes[nct_stuff.selectedTheme].background            = TAKAFUJI_BACKGROUND_URL;

const takafujiGameHeaderEl = document.getElementsByClassName("game_header")[0];
if (takafujiGameHeaderEl) takafujiGameHeaderEl.style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;

const takafujiGameWindowEl = document.getElementById("game_window");
if (takafujiGameWindowEl) takafujiGameWindowEl.style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;

const takafujiContainerEl = document.querySelector(".container");
if (takafujiContainerEl) takafujiContainerEl.style.backgroundColor = "#003838";

const takafujiThemeMeta = document.querySelector('meta[name="theme-color"]');
if (takafujiThemeMeta) takafujiThemeMeta.setAttribute("content", "#004d4d");

const takafujiHeaderEl = document.getElementById("header");

if (takafujiHeaderEl) {
    takafujiHeaderEl.src            = TAKAFUJI_BANNER_URL;
    takafujiHeaderEl.style.display  = "block";
}

document.body.background = TAKAFUJI_BACKGROUND_URL;

(function injectTakafujiBaseCSS() {
    if (typeof document === "undefined" || !document.head) return;
    let st = document.getElementById("takafuji_code1_css");

    if (!st) {
        st      = document.createElement("style");
        st.id   = "takafuji_code1_css";

        document.head.appendChild(st);
    }

    st.textContent = `
:root {
    --tk-deepest                : #002e2e;
    --tk-container-solid        : #003838;
    --tk-dark                   : #003e3e;
    --tk-window-solid           : #004d4d;
    --tk-header-mid             : #005757;
    --tk-header-solid           : #005959;
    --tk-modal-head-bot         : #005555;
    --tk-base                   : #006464;
    --tk-bright                 : #007777;
    --tk-active-hover-top       : #008888;
    --tk-active-hover-border    : #004747;
    --tk-scrollbar-thumb        : #4a8a8a;
    --tk-border                 : #5f9696;
    --tk-border-soft            : #a9cfcf;
    --tk-border-subtle          : #b8d6d6;
    --tk-border-dashed          : #c7dddd;
    --tk-border-row             : #dceaea;
    --tk-surface-bot            : #f2f8f8;
    --tk-surface-alt            : #f5fbfb;
    --tk-surface-overlay        : #f3f9f9;
    --tk-head-top               : #e6f4f4;
    --tk-head-bot               : #d2eaea;
    --tk-btn-bot                : #f4fafa;
    --tk-btn-hover              : #d9eded;
    --tk-btn-active-top         : #dcecec;
    --tk-hover-bg               : #eef7f7;
    --tk-checked-bg             : #dff0f0;
    --tk-select-bg              : #f4fafa;
    --tk-select-hover-bot       : #d9eded;
    --tk-select-opt-hover       : #cde9e9;
    --tk-input-focus-bg         : #f7fcfc;
    --tk-ink                    : #142828;
    --tk-ink-strong             : #0b3a3a;
    --tk-ink-btn                : #0d2b2b;
    --tk-ink-checked            : #062b2b;
    --tk-tooltip-link           : #004d4d;
    --tk-ink-light              : #d7f2f2;
    --tk-ink-light-dim          : #b4dede;
    --tk-ink-light-bright       : #e4f5f5;
    --tk-witty-quote            : #dcf4f4;
    --tk-tooltip-bg             : #122828;
    --tk-tooltip-fg             : #f4fafa;
    --tk-tooltip-border         : #4aa3a3;
    --tk-map-tooltip-underline  : #8ad8d8;
    --tk-glass-bg               : rgba(0, 34, 34, 0.92);
    --tk-glass-footer           : rgba(0, 46, 46, 0.72);
    --tk-glass-track            : rgba(0, 34, 34, 0.6);
    --tk-card-border-alpha      : rgba(0, 100, 100, 0.32);
    --tk-credits-underline      : rgba(215, 242, 242, 0.45);
    --tk-select-arrow           : url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='none' stroke='%23005555' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' d='M2.5 4.5L6 8l3.5-3.5'/%3E%3C/svg%3E");
    --tk-select-arrow-hover     : url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='none' stroke='%23003d3d' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' d='M2.5 4.5L6 8l3.5-3.5'/%3E%3C/svg%3E");
    --tk-tv-bg-top              : rgba(0, 32, 36, 0.96);
    --tk-tv-border              : rgba(110, 195, 195, 0.36);
    --tk-tv-head-2              : #00353a;
    --tk-tv-text                : #f2fafa;
    --tk-tv-meta                : #cbe8e8;
    --tk-tv-sub                 : #9cc6c6;
    --tk-tv-avatar-bg           : #0c2628;
    --tk-tv-ticker-bg           : rgba(0, 14, 18, 0.72);
    --tk-tv-ticker-fg           : #c6e6e6;
    --tk-mp-bg-top              : rgba(0, 44, 46, 0.96);
    --tk-mp-top-2               : rgba(0, 52, 54, 0.35);
    --tk-mp-badge-bg            : rgba(0, 20, 22, 0.55);
    --tk-mp-badge-border        : rgba(110, 195, 195, 0.3);
    --tk-mp-badge-fg            : #a9dede;
    --tk-mp-eq                  : #6fd3d3;
    --tk-mp-artist              : #a6d4d4;
    --tk-mp-btn-fg              : #cdeaea;
    --tk-mp-btn-hover-border    : rgba(140, 215, 215, 0.28);
    --tk-mp-btn-focus-border    : #7ee0e0;
    --tk-mp-btn-active-bg       : rgba(0, 128, 128, 0.45);
    --tk-mp-btn-active-border   : rgba(111, 211, 211, 0.55);
    --tk-mp-play-bot            : #005b5b;
    --tk-mp-play-border         : rgba(152, 232, 232, 0.52);
    --tk-mp-play-hover-bot      : #006a6a;
    --tk-mp-play-hover-border   : rgba(190, 245, 245, 0.78);
    --tk-mp-time                : #a4d1d1;
    --tk-mp-buf                 : rgba(154, 224, 224, 0.26);
    --tk-mp-fill                : #4dc8c8;
    --tk-mp-thumb-bg            : #eafafa;
    --tk-font                   : "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif;
}

body {
    background-color        : var(--tk-deepest)                                                     !important;
    background-image        : url("https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Background.png")  !important;
    background-position     : center                                                                !important;
    background-size         : cover                                                                 !important;
    background-attachment   : fixed                                                                 !important;
    font-family             : var(--tk-font)                                                        !important;
    scrollbar-color         : var(--tk-scrollbar-thumb) var(--tk-deepest);
}

body, p, div, span, a, label, td, td span, th, li, li span, h1, h2, h3, h4, button, select, input, textarea                             {font-family: var(--tk-font)}
.terminal-body, .terminal-input, .terminal-ghost-hint, #modloaddiv textarea, #customModEditModal textarea {font-family: Consolas, Menlo, "DejaVu Sans Mono", monospace !important}

.container {
    background      : var(--tk-container-solid) !important;
    border          : 2px solid rgba(255, 255, 255, 0.22) !important;
    border-radius   : 6px !important;
    box-shadow      : none !important;
    margin          : auto !important;
    padding         : 0 !important;
    max-width       : 100% !important;
    box-sizing      : border-box !important;
}

.menu_bar_login,
.container      > br,
.content_single > br {display: none !important}

#header {
    display         : block !important;
    width           : 100% !important;
    max-width       : 100% !important;
    height          : auto !important;
    object-fit      : cover !important;
    border-bottom   : 2px solid rgba(255, 255, 255, 0.25) !important;
    border-radius   : 4px 4px 0 0 !important;
}

.content_box {
    margin  : 0 !important;
    padding : 0 !important;
}

.content_single {
    border      : none                  !important;
    padding     : 0.55em 0.75em 0.45em  !important;
    box-sizing  : border-box            !important;
}

#announcement {
    background      : var(--tk-surface-bot)     !important;
    border-bottom   : 2px solid var(--tk-base)  !important;
    color           : var(--tk-ink)             !important;
    font-size       : 13.5px                    !important;
    padding         : 9px 14px                  !important;
}

#announcement span  {color: var(--tk-base)          !important}
#announcement a     {color: var(--tk-header-mid)    !important}

#cheatIndicator {
    font-family     : var(--tk-font)                !important;
    font-size       : 13px                          !important;
    font-weight     : 600                           !important;
    color           : var(--tk-ink-strong)          !important;
    border          : 1.5px solid var(--tk-base)    !important;
    border-left     : none                          !important;
    border-radius   : 0 6px 6px 0                   !important;
    box-shadow      : none                          !important;
    padding         : 7px 12px                      !important;
}

#game_window {
    background      : var(--tk-window-solid) !important;
    border          : 1px solid rgba(255, 255, 255, 0.28) !important;
    border-radius   : 6px !important;
    box-shadow      : none !important;
    margin          : 0.5em auto 0.35em !important;
    height          : auto !important;
    min-height      : 0 !important;
    padding-bottom  : 16px !important;
    overflow        : visible !important;
}

#game_window::after {
    content : "";
    display : table;
    clear   : both;
}

.game_header {
    background      : var(--tk-header-solid) !important;
    border          : none !important;
    border-bottom   : 1px solid rgba(255, 255, 255, 0.28) !important;
    border-radius   : 5px 5px 0 0 !important;
    box-shadow      : none !important;
    box-sizing      : border-box !important;
    width           : 100% !important;
    padding         : 3px 12px 4px !important;
    margin          : 0 !important;
}

.game_header h2, .game_header em, #game_window .game_header #wittyquote, #game_window .game_header #wittyquote em {font-style: normal !important}

.game_header h2 {
    color           : #ffffff !important;
    letter-spacing  : 0.3px;
    text-shadow     : none !important;
    line-height     : 1.15 !important;
    padding         : 0 !important;
    margin          : 0 0 1px !important;
}

#wittyquote {display: none !important}

#game_window .game_header #wittyquote {
    display     : block                 !important;
    color       : var(--tk-witty-quote) !important;
    font-size   : 13.5px                !important;
    line-height : 1.25                  !important;
    margin      : 0                     !important;
    padding     : 0                     !important;
    opacity     : 0.92;
}

#inner_window_1, #inner_window_2, #inner_window_3, #inner_window_4, .inner_window_w_desc {
    background      : var(--tk-surface-bot)                 !important;
    border          : 1px solid var(--tk-card-border-alpha) !important;
    border-radius   : 6px                                   !important;
    box-shadow      : none                                  !important;
    color           : var(--tk-ink)                         !important;
    height          : auto                                  !important;
    min-height      : 0                                     !important;
    padding-top     : 0                                     !important;
    margin          : 16px 16px 0 16px                      !important;
}

#inner_window_1                 {padding-bottom : 12px      !important}
#inner_window_1 > p:last-child  {margin         : 4px 0 0 0 !important}

#inner_window_2         > div:first-child,  #inner_window_3         > div:first-child,  #inner_window_4 > div:first-child,
#inner_window_2         > form:first-child, #inner_window_3         > form:first-child, #inner_window_4 > form:first-child,
.inner_window_w_desc    > div:first-child,  .inner_window_w_desc    > form:first-child {
    margin-top  : 0 !important;
    padding-top : 0 !important;
}

#inner_window_1 .takafuji-prologue {
    padding     : 10px 22px 0   !important;
    text-align  : justify       !important;
    line-height : 1.56          !important;
    font-size   : 14.5px        !important;
    color       : var(--tk-ink) !important;
}

#inner_window_1 .takafuji-prologue p {
    margin      : 0 0 10px 0    !important;
    text-align  : justify       !important;
}

#inner_window_1 .takafuji-prologue p:last-child {margin-bottom: 6px !important}

#inner_window_1 .takafuji-prologue p:first-of-type::first-letter {
    float       : left;
    font-weight : 700;
    font-size   : 3.3em;
    line-height : 0.78;
    margin      : 3px 8px 0 0;
    color       : var(--tk-base);
}

#inner_window_1 .takafuji-prologue p:first-of-type > b:first-of-type {color: var(--tk-base)}

.inner_window_w_desc h3, #inner_window_1 h3, #inner_window_2 h3, #inner_window_3 h3, #inner_window_4 h3 {
    background      : var(--tk-head-bot)                !important;
    color           : var(--tk-ink-strong)              !important;
    border-bottom   : 1px solid var(--tk-border-soft)   !important;
    border-radius   : 5px 5px 0 0                       !important;
    padding         : 9px 14px                          !important;
    margin          : 0                                 !important;
    line-height     : 1.3                               !important;
    box-sizing      : border-box                        !important;
    text-transform  : none                              !important;
}

#election_description_window, .person_description_window, .description_window_small {
    border          : 1px solid var(--tk-border-subtle) !important;
    border-radius   : 6px !important;
    background      : #ffffff !important;
    box-shadow      : none !important;
}

#election_description_window {
    display     : flex          !important;
    align-items : center        !important;
    height      : auto          !important;
    padding     : 10px 12px     !important;
    margin      : 0 14px 0 14px !important;
    gap         : 14px          !important;
}

#election_image {
    display         : flex      !important;
    flex-flow       : column    !important;
    justify-content : center    !important;
    margin          : 0         !important;
    flex            : 0 0 auto  !important;
}

#election_image img {
    border          : 2px solid var(--tk-base)  !important;
    border-radius   : 5px                       !important;
    box-shadow      : none                      !important;
    object-fit      : cover                     !important;
}

#election_summary {
    display     : flex      !important;
    flex-flow   : column    !important;
    margin      : 0         !important;
    padding     : 4px 6px   !important;
    text-align  : justify   !important;
    line-height : 1.48      !important;
}

#election_summary p             {margin         : 0 0 10px 0    !important}
#election_summary p:last-child  {margin-bottom  : 0             !important}

#election_summary ul {
    margin  : 6px 0 0 18px  !important;
    padding : 0             !important;
}

#election_summary li {margin-bottom: 4px !important}

.campaign_trail_start_emphasis {
    background  : transparent   !important;
    border      : none          !important;
    box-shadow  : none          !important;
    padding     : 0             !important;
    margin      : 4px auto 0    !important;
}

#credits {display: none !important}

#election_year_form, #candidate_form, #running_mate_form, #game_options, #difficulty_level,
form[name="election_year"], form[name="candidate"], form[name="running mate"], form[name="game_type_selection"] {
    padding : 0 !important;
    margin  : 0 !important;
}

#election_year_form form p, #candidate_form form p,
#inner_window_2 > form,     #inner_window_3 > form,
#inner_window_2 > p,        #inner_window_3 > p {
    margin  : 0 !important;
    padding : 0 !important;
}

#election_year_form br, #candidate_form br {display: none !important}

.takafuji-inline-controls {
    display         : flex              !important;
    justify-content : center            !important;
    align-items     : center            !important;
    gap             : 8px               !important;
    margin          : 10px auto 10px    !important;
    padding         : 0                 !important;
}

#candidate_description_window, .person_description_window {
    height      : auto              !important;
    min-height  : 0                 !important;
    display     : flex              !important;
    align-items : center            !important;
    gap         : 14px              !important;
    padding     : 12px 14px         !important;
    margin      : 0 14px 14px 14px  !important;
}

#candidate_image, #running_mate_image {
    flex        : 0 0 auto      !important;
    width       : 100px         !important;
    height      : auto          !important;
    margin      : 0             !important;
    padding     : 0             !important;
    border      : none          !important;
    background  : transparent   !important;
}

#candidate_summary {
    flex        : 1 1 auto  !important;
    height      : auto      !important;
    margin      : 0         !important;
    padding     : 0         !important;
    text-align  : justify   !important;
    line-height : 1.48      !important;
}

#inner_window_4 {padding-bottom: 12px !important}

#opponent_selection_id_button_p, #inner_window_4 p:has(#opponent_selection_id_button), #inner_window_4 p:has(#opponent_selection_id_back) {
    margin-top      : 8px       !important;
    margin-bottom   : 4px       !important;
    display         : flex      !important;
    justify-content : center    !important;
    align-items     : center    !important;
    gap             : 10px      !important;
}

#opponent_selection_id_button_p:empty {
    display : none  !important;
    margin  : 0     !important;
}

#candidate_image img, #running_mate_image img {
    display         : block                     !important;
    width           : 100%                      !important;
    height          : auto                      !important;
    object-fit      : contain                   !important;
    object-position : center                    !important;
    border          : 2px solid var(--tk-base)  !important;
    border-radius   : 5px                       !important;
    box-shadow      : none                      !important;
    box-sizing      : border-box                !important;
}

.person_image {
    object-fit      : contain   !important;
    border-radius   : 5px       !important;
}

#candidate_summary ul {display: none !important}

#opponent_selection_description_window {
    height      : auto          !important;
    min-height  : 0             !important;
    padding     : 10px 14px     !important;
    margin      : 0 14px 0 14px !important;
    line-height : 1.5           !important;
}

#opponent_selection_description_window p {margin: 0 !important}

#game_window        button,
.overlay_window     button,
#map_footer         button,
.footer             button, #copyLinkButton,
#site_credits       button,
#achwindow          button:not(#achclose):not(.pin-button):not(.tk-milestone-tab),
#benefitwindow      button:not(#benefitclose),
#customAlertModal   button,
#customConfirmModal button,
#customModEditModal button {
    background      : var(--tk-btn-bot)                                     !important;
    border          : 1.5px solid var(--tk-border)                          !important;
    border-radius   : 5px                                                   !important;
    color           : var(--tk-ink-btn)                                     !important;
    cursor          : pointer                                               !important;
    font-weight     : normal                                                !important;
    font-size       : 13.5px                                                !important;
    height          : 30px                                                  !important;
    line-height     : 26px                                                  !important;
    padding         : 0 14px                                                !important;
    margin          : 0                                                     !important;
    box-sizing      : border-box                                            !important;
    box-shadow      : none                                                  !important;
    transition      : background-color 0.14s ease, border-color 0.14s ease  !important;
    text-transform  : none                                                  !important;
    vertical-align  : middle                                                !important;
    flex-grow       : 0                                                     !important;
    outline         : none                                                  !important;
}

#game_window        button strong,
.overlay_window     button strong,
.footer             button strong,
#site_credits       button strong,
#answer_select_button, #answer_select_button strong {font-weight: normal !important}

#game_window        button:hover,
.overlay_window     button:hover,
#map_footer         button:hover,
.footer             button:hover, #copyLinkButton:hover,
#site_credits       button:hover,
#achwindow          button:not(#achclose):not(.pin-button):not(.tk-milestone-tab):hover,
#benefitwindow      button:not(#benefitclose):hover,
#customAlertModal   button:hover,
#customConfirmModal button:hover,
#customModEditModal button:hover {
    background      : var(--tk-btn-hover)   !important;
    border-color    : var(--tk-base)        !important;
    box-shadow      : none                  !important;
}

#game_window        button:active,
.overlay_window     button:active,
#map_footer         button:active,
.footer             button:active,
#copyLinkButton:active,
#site_credits       button:active,
#achwindow          button:not(#achclose):not(.pin-button):not(.tk-milestone-tab):active,
#benefitwindow      button:not(#benefitclose):active,
#customAlertModal   button:active,
#customConfirmModal button:active,
#customModEditModal button:active {
    background  : var(--tk-btn-active-top)  !important;
    transform   : none                      !important;
    box-shadow  : none                      !important;
}

#game_window    button:disabled,
.footer         button:disabled,
#copyLinkButton:disabled,
#site_credits   button:disabled,
#achwindow      button:disabled {
    opacity     : 0.5           !important;
    cursor      : not-allowed   !important;
    box-shadow  : none          !important;
}

#customAlertOkBtn, #customConfirmOkBtn, #saveEditModBtn,
#achButton[aria-pressed="true"],
#variableChangesButton[aria-pressed="true"],
#takafujiCheatToggle[aria-pressed="true"],
#takafujiBenefitBtn[aria-pressed="true"],
#takafujiConsoleBtn[aria-pressed="true"],
.footer button[aria-pressed="true"],
#game_window button[aria-pressed="true"] {
    background      : var(--tk-header-mid) !important;
    border-color    : var(--tk-dark) !important;
    color           : #ffffff !important;
}

#customAlertOkBtn:hover, #customConfirmOkBtn:hover, #saveEditModBtn:hover,
#achButton[aria-pressed="true"]:hover,
#variableChangesButton[aria-pressed="true"]:hover,
#takafujiCheatToggle[aria-pressed="true"]:hover,
#takafujiBenefitBtn[aria-pressed="true"]:hover,
#takafujiConsoleBtn[aria-pressed="true"]:hover,
.footer button[aria-pressed="true"]:hover,
#game_window button[aria-pressed="true"]:hover {
    background      : var(--tk-active-hover-top) !important;
    border-color    : var(--tk-active-hover-border) !important;
    color           : #ffffff !important;
}

._answer_container ._answer_container_tooltip {display: none !important}

#game_window select, .footer select,
#election_id, #candidate_id, #running_mate_id, #game_type_id, #difficulty_level_id,
#sort_tab, #state_tab, #modSorting, #creator-filter-select {
    appearance          : none                          !important;
    -webkit-appearance  : none                          !important;
    -moz-appearance     : none                          !important;
    background-color    : var(--tk-select-bg)           !important;
    background-image    : var(--tk-select-arrow)        !important;
    background-repeat   : no-repeat                     !important;
    background-position : right 10px center             !important;
    background-size     : 12px 12px                     !important;
    border              : 1.5px solid var(--tk-border)  !important;
    border-radius       : 5px                           !important;
    color               : var(--tk-ink-btn)             !important;
    font-size           : 13.5px                        !important;
    font-weight         : 500                           !important;
    height              : 30px                          !important;
    line-height         : 26px                          !important;
    padding             : 0 32px 0 10px                 !important;
    margin              : 0                             !important;
    box-sizing          : border-box                    !important;
    box-shadow          : none                          !important;
    cursor              : pointer                       !important;
    outline             : none                          !important;
    vertical-align      : middle                        !important;
}

#game_window select:hover, .footer select:hover, #election_id:hover, #candidate_id:hover, #game_type_id:hover, #difficulty_level_id:hover, #sort_tab:hover, #state_tab:hover {
    border-color        : var(--tk-base)                !important;
    background-color    : var(--tk-select-hover-bot)    !important;
    background-image    : var(--tk-select-arrow-hover)  !important;
}

#game_window select:focus, .footer select:focus,
#election_id:focus, #candidate_id:focus, #game_type_id:focus, #difficulty_level_id:focus,
#sort_tab:focus, #state_tab:focus {
    border-color    : var(--tk-base)    !important;
    box-shadow      : none              !important;
}

#game_window select option, .footer select option {
    background-color    : #ffffff !important;
    color               : var(--tk-ink-btn) !important;
    padding             : 6px 10px !important;
    font-size           : 13.5px !important;
}

#game_window select option:nth-child(even), .footer select option:nth-child(even) {background-color: var(--tk-hover-bg) !important}

#game_window    select option:hover, #game_window   select option:focus,
.footer         select option:hover, .footer        select option:focus {
    background-color    : var(--tk-select-opt-hover)    !important;
    color               : var(--tk-ink-checked)         !important;
}

#game_window select option:checked, .footer select option:checked {
    background-color    : var(--tk-base) !important;
    color               : #ffffff !important;
}

input[type="checkbox"], input[type="radio"], input[type="range"] {accent-color: var(--tk-base) !important}

#autoplayMenu textarea,
#modloaddiv         input[type="text"], #modloaddiv         textarea,
#customModEditModal input[type="text"], #customModEditModal textarea {
    border          : 1.5px solid var(--tk-border) !important;
    border-radius   : 5px !important;
    background      : #ffffff !important;
    color           : var(--tk-ink-btn) !important;
    font-size       : 13.5px !important;
    font-weight     : normal !important;
    box-sizing      : border-box !important;
    outline         : none !important;
    transition      : border-color 0.14s ease !important;
}

#autoplayMenu       textarea:focus,
#modloaddiv         input[type="text"]:focus,
#modloaddiv         textarea:focus,
#customModEditModal input[type="text"]:focus,
#customModEditModal textarea:focus {
    border-color    : var(--tk-base)            !important;
    background      : var(--tk-input-focus-bg)  !important;
    box-shadow      : none                      !important;
}

.footer {
    border          : none          !important;
    margin          : 4px 0 0 0     !important;
    padding         : 4px 12px 2px  !important;
    font-size       : 13.5px        !important;
    text-align      : center        !important;
    display         : flex          !important;
    flex-wrap       : wrap          !important;
    justify-content : center        !important;
    align-items     : center        !important;
    gap             : 8px 10px      !important;
    clear           : both          !important;
}

.footer > br, .footer > h4, #theme_picker, #custom_theme_button_container, #showBenefitCheckButton, #cheatMenu, #dataTransferButton {display: none !important}

#takafujiCheatBar {
    flex            : 0 1 auto  !important;
    display         : none;
    flex-wrap       : wrap      !important;
    justify-content : center    !important;
    align-items     : center    !important;
    gap             : 8px 10px  !important;
    margin          : 0         !important;
    padding         : 0         !important;
}

#takafujiCheatBar.is-open {display: inline-flex !important}

#copyLinkButton {
    margin          : 0                 !important;
    font-family     : var(--tk-font)    !important;
    text-decoration : none              !important;
}

#music_player:not([style*="display: none"]):not([style*="display:none"]) {
    display     : inline-flex   !important;
    align-items : center        !important;
    gap         : 6px           !important;
}

#bonus_menu_area:empty {display: none !important}

#bonus_menu_area:not(:empty) {
    flex            : 0 0 100%;
    display         : flex;
    flex-wrap       : wrap;
    justify-content : center;
    align-items     : center;
    gap             : 8px;
    margin-top      : 4px;
}

.footer > hr {
    flex        : 0 0 auto !important;
    width       : 0 !important;
    height      : 22px !important;
    border      : none !important;
    border-left : 1px solid rgba(255, 255, 255, 0.22) !important;
    margin      : 0 2px !important;
    display     : none !important;
}

.footer > hr.is-open {display: inline-block !important}

#autoplayMenu {
    flex            : 0 0 100%                      !important;
    background      : var(--tk-surface-bot)         !important;
    border          : 1.5px solid var(--tk-border)  !important;
    border-radius   : 6px                           !important;
    box-shadow      : none                          !important;
    color           : var(--tk-ink)                 !important;
    padding         : 12px 14px                     !important;
    margin          : 0 auto 6px                    !important;
    box-sizing      : border-box                    !important;
    text-align      : center                        !important;
    max-width       : 520px                         !important;
}

#autoplayMenu label {color: var(--tk-ink-strong) !important}

#autoplayMenu textarea {
    width       : 100%      !important;
    max-width   : 440px     !important;
    padding     : 8px 10px  !important;
    margin      : 4px 0 8px !important;
}

#modloaddiv {
    flex        : 0 0 100%      !important;
    box-sizing  : border-box    !important;
    text-align  : center        !important;
}

#modloaddiv .custom-mod-label,  #modloaddiv .custom-mod-note    {color      : var(--tk-ink-light)   !important}
#modloaddiv textarea,           #modloaddiv input[type="text"]  {padding    : 8px 10px              !important}

#site_credits {
    display     : block !important;
    margin      : 6px 12px 2px !important;
    padding     : 8px 10px 4px !important;
    border-top  : 1px solid rgba(255, 255, 255, 0.14) !important;
    font-size   : 12px !important;
    line-height : 1.55 !important;
    color       : var(--tk-ink-light-dim) !important;
    text-align  : center !important;
    text-shadow : none !important;
}

#site_credits .tk-credits-mod, #site_credits .tk-credits-source {
    color       : #ffffff !important;
    font-size   : 12.5px !important;
    font-weight : 500 !important;
    margin      : 0 0 2px 0 !important;
}

#site_credits .tk-credits-mob-br, #site_credits .tk-credits-mob-break {display: none !important}

#site_credits .tk-credits-tip {
    display         : inline                                    !important;
    color           : inherit                                   !important;
    font-weight     : inherit                                   !important;
    cursor          : help                                      !important;
    border-bottom   : 1px solid currentColor                    !important;
    transition      : color 0.14s ease, border-color 0.14s ease !important;
}

#site_credits .tk-credits-tip:hover {
    color               : #ffffff !important;
    border-bottom-color : currentColor !important;
}

#takafuji_floating_tooltip {
    position            : fixed;
    z-index             : 999999;
    max-width           : 320px;
    background-color    : var(--tk-tooltip-bg, #122828);
    color               : var(--tk-tooltip-fg, #f4fafa);
    text-align          : justify;
    font-family         : var(--tk-font, "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif);
    font-weight         : normal;
    font-size           : 13px;
    line-height         : 1.45;
    border-radius       : 6px;
    border              : 1.5px solid var(--tk-tooltip-border, #4aa3a3);
    padding             : 9px 12px;
    box-shadow          : none;
    pointer-events      : none;
    display             : none;
}

#takafuji_floating_tooltip.has-img {max-width: calc(100vw - 24px)}

#takafuji_floating_tooltip .tk-tooltip-body {
    display     : flex;
    align-items : flex-start;
    gap         : 10px;
}

#takafuji_floating_tooltip .tk-tooltip-img {
    display         : block;
    flex            : 0 0 auto;
    width           : auto;
    max-width       : none;
    object-fit      : contain;
    border-radius   : 4px;
    border          : 1px solid var(--tk-tooltip-border, #4aa3a3);
    background      : rgba(255, 255, 255, 0.06);
    box-sizing      : border-box;
}

#takafuji_floating_tooltip .tk-tooltip-text {
    display     : block;
    flex        : 1 1 auto;
    min-width   : 0;
    text-align  : justify;
}

#takafuji_floating_tooltip .tk-tooltip-title {
    font-weight     : 700;
    color           : #ffffff;
    margin-bottom   : 3px;
    text-align      : left;
}

#takafuji_floating_tooltip .tk-tooltip-quote {
    text-align  : justify;
    white-space : pre-line;
}

#takafuji_floating_tooltip.is-list .tk-tooltip-quote {text-align: left}

#takafuji_floating_tooltip.has-img .tk-tooltip-text {
    flex        : 0 0 auto;
    width       : 296px;
    max-width   : calc(100vw - 48px);
}

#site_credits .tk-credits-row {
    display         : flex      !important;
    flex-wrap       : wrap      !important;
    justify-content : center    !important;
    align-items     : center    !important;
    gap             : 4px 12px  !important;
    margin          : 0         !important;
}

#site_credits .tk-credits-item, #site_credits a.tk-credits-item {
    display     : inline-flex           !important;
    align-items : center                !important;
    gap         : 4px                   !important;
    color       : var(--tk-ink-light)   !important;
    font-size   : 12px                  !important;
    line-height : 1.4                   !important;
    text-shadow : none                  !important;
}

#site_credits .tk-credits-item svg {
    width   : 13px      !important;
    height  : 13px      !important;
    flex    : 0 0 auto  !important;
    display : block     !important;
    opacity : 0.9       !important;
}

.container #site_credits p, .container #site_credits a, #site_credits p, #site_credits a {
    color       : var(--tk-ink-light)   !important;
    text-shadow : none                  !important;
}

.container #site_credits a, #site_credits a {
    text-decoration : none                                      !important;
    border-bottom   : 1px solid currentColor                    !important;
    transition      : color 0.14s ease, border-color 0.14s ease !important;
}

.container #site_credits a:hover, #site_credits a:hover {
    color               : #ffffff       !important;
    border-bottom-color : currentColor  !important;
}

@keyframes takafujiFadeIn {
    0%      {opacity: 0; transform: scale(0.95)}
    100%    {opacity: 1; transform: scale(1)}
}

.overlay {border-radius: 6px !important}

.overlay_window, #visit_window, #feedback_window, #election_night_window, #new_game_window, #confirm_info, #election_winner_window {
    animation       : takafujiFadeIn 0.2s ease-out forwards;
    background      : var(--tk-surface-overlay) !important;
    border          : 2px solid var(--tk-base)  !important;
    border-radius   : 7px                       !important;
    box-shadow      : none                      !important;
    width           : fit-content               !important;
    min-width       : min(280px, 90%)           !important;
    max-width       : min(400px, 90%)           !important;
    left            : 0                         !important;
    right           : 0                         !important;
    margin-left     : auto                      !important;
    margin-right    : auto                      !important;
    height          : auto                      !important;
    min-height      : 0                         !important;
    max-height      : 84vh                      !important;
    overflow-y      : auto                      !important;
    overflow-x      : hidden                    !important;
    padding         : 0 0 10px 0                !important;
    justify-content : flex-start                !important;
    color           : var(--tk-ink)             !important;
}

.overlay_window         h3,
#visit_window           h3,
#feedback_window        h3,
#election_night_window  h3,
#new_game_window        h3,
#confirm_info           h3,
#election_winner_window h3 {
    background      : var(--tk-modal-head-bot) !important;
    color           : #ffffff !important;
    border          : none !important;
    border-bottom   : 1px solid var(--tk-dark) !important;
    border-radius   : 5px 5px 0 0 !important;
    width           : 100% !important;
    box-sizing      : border-box !important;
    padding         : 4px !important;
    margin          : 0 0 8px 0 !important;
    font-size       : 16px !important;
    line-height     : 1.25 !important;
    font-weight     : 600 !important;
    text-transform  : none !important;
}

.overlay_window img {
    display         : block                     !important;
    max-width       : calc(100% - 36px)         !important;
    height          : auto                      !important;
    border          : 2px solid var(--tk-base)  !important;
    border-radius   : 5px                       !important;
    box-shadow      : none                      !important;
    margin          : 0 auto 4px auto           !important;
}

.overlay_window_content {
    height      : auto          !important;
    min-height  : 0             !important;
    max-height  : none          !important;
    overflow    : visible       !important;
    flex        : 0 0 auto      !important;
    margin      : 0             !important;
    padding     : 0             !important;
    line-height : 1.48          !important;
    color       : var(--tk-ink) !important;
    width       : 100%          !important;
    box-sizing  : border-box    !important;
}

.overlay_window_content p, .overlay_window_content p strong, #visit_window p, #visit_window p strong {
    padding     : 0 18px    !important;
    margin      : 2px 0     !important;
    font-weight : normal    !important;
}

#feedback_content p                                         {text-align     : justify   !important}
#feedback_content p:first-of-type                           {margin-top     : 0         !important}
.overlay_window_content p strong, #visit_window p strong    {padding        : 0         !important}
.overlay_window_content p:last-child                        {margin-bottom  : 0         !important}

.overlay_window_content::after {
    content : "";
    display : table;
    clear   : both;
}

.overlay_buttons, #visit_buttons {
    position        : static    !important;
    top             : auto      !important;
    bottom          : auto      !important;
    clear           : both      !important;
    flex            : 0 0 auto  !important;
    height          : auto      !important;
    min-height      : 0         !important;
    margin-top      : 6px       !important;
    padding-top     : 0         !important;
    display         : flex      !important;
    justify-content : center    !important;
    align-items     : center    !important;
    gap             : 8px       !important;
}

#feedback_window #visit_buttons, #feedback_window .overlay_buttons              {margin-top : 5px   !important}
.overlay_buttons br, #visit_buttons br, .overlay_buttons #no_feedback_button    {display    : none  !important}

#benefitwindow, #achwindow {
    position        : fixed !important;
    background      : var(--tk-glass-bg) !important;
    backdrop-filter : none !important;
    border          : 2px solid var(--tk-base) !important;
    border-radius   : 7px !important;
    box-shadow      : none !important;
    color           : #ffffff !important;
    z-index         : 1000 !important;
    overflow        : hidden !important;
    height          : auto !important;
}

#benefitwindow {max-height: 86vh !important}

#achwindow {
    width       : min(680px, 92vw)  !important;
    max-height  : 82vh              !important;
    padding     : 0                 !important;
    text-align  : left              !important;
}

#benefitwindowheader, #achwindowheader {
    position        : relative !important;
    display         : block !important;
    text-align      : center !important;
    background      : var(--tk-modal-head-bot) !important;
    color           : #ffffff !important;
    border-bottom   : 1px solid var(--tk-dark) !important;
    font-size       : 15.5px !important;
    font-weight     : 600 !important;
    padding         : 9px 38px !important;
    text-shadow     : none !important;
    cursor          : move !important;
}

#benefitclose, #achclose, .terminal-close {
    position        : absolute !important;
    top             : 50% !important;
    bottom          : auto !important;
    left            : 8px !important;
    transform       : translateY(-50%) !important;
    width           : 26px !important;
    height          : 26px !important;
    padding         : 0 !important;
    margin          : 0 !important;
    background      : transparent !important;
    border          : none !important;
    outline         : none !important;
    border-radius   : 4px !important;
    color           : #ffffff !important;
    font-size       : 14px !important;
    font-weight     : 400 !important;
    line-height     : 26px !important;
    cursor          : pointer !important;
    box-shadow      : none !important;
}

#benefitclose:hover, #achclose:hover, .terminal-close:hover {
    background      : rgba(255, 255, 255, 0.18) !important;
    border          : none !important;
    outline         : none !important;
}

#benefitcontent {
    margin          : 0 !important;
    padding         : 10px 12px !important;
    height          : auto !important;
    max-height      : calc(86vh - 44px) !important;
    overflow-y      : auto !important;
    box-sizing      : border-box !important;
    text-align      : left !important;
    font-size       : 13px !important;
    line-height     : 1.48 !important;
    color           : #ffffff !important;
    scrollbar-width : thin;
    scrollbar-color : var(--tk-border) var(--tk-glass-track);
}

#benefitcontent p {
    background      : rgba(255, 255, 255, 0.06) !important;
    border          : 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius   : 5px !important;
    padding         : 8px 10px !important;
    margin          : 0 0 8px 0 !important;
    color           : #ffffff !important;
}

#benefitcontent p:last-child {margin-bottom: 0 !important}

#benefitcontent b, #benefitcontent em {
    font-style  : normal !important;
    font-weight : 700 !important;
    font-size   : inherit !important;
    color       : #ffffff !important;
}

#benefitcontent > br {display: none !important}

#achcontent {
    display         : block !important;
    margin          : 0 !important;
    padding         : 10px 12px !important;
    width           : 100% !important;
    height          : auto !important;
    max-height      : 350px !important;
    overflow-y      : auto !important;
    overflow-x      : hidden !important;
    box-sizing      : border-box !important;
    text-align      : left !important;
    color           : #ffffff !important;
    scrollbar-width : thin;
    scrollbar-color : var(--tk-border) var(--tk-glass-track);
}

.ach-search-container, .ach-controls, .ach-pagination, #legacyViewCheckbox {display: none !important}

.tk-ach-grid {
    display                 : grid;
    grid-template-columns   : repeat(2, minmax(0, 1fr));
    gap                     : 7px;
    width                   : 100%;
    box-sizing              : border-box;
}

.tk-ach-card {
    display         : flex;
    align-items     : center;
    gap             : 9px;
    padding         : 5px 9px;
    border-radius   : 5px;
    background      : rgba(255, 255, 255, 0.06);
    border          : 1px solid rgba(255, 255, 255, 0.16);
    box-sizing      : border-box;
    text-align      : left;
    transition      : background-color 0.15s ease, border-color 0.15s ease;
}

.tk-ach-card.is-unlocked {
    background      : rgba(255, 255, 255, 0.11);
    border-color    : var(--tk-mp-btn-active-border);
}

.tk-ach-card.is-locked {opacity: 0.72}

.tk-ach-icon {
    width           : 46px;
    height          : 46px;
    flex            : 0 0 46px;
    border-radius   : 5px;
    overflow        : hidden;
    background      : var(--tk-tv-avatar-bg);
    border          : 1.5px solid rgba(255, 255, 255, 0.22);
    display         : flex;
    align-items     : center;
    justify-content : center;
    box-sizing      : border-box;
}

.tk-ach-card.is-unlocked .tk-ach-icon {border-color: var(--tk-border)}

.tk-ach-icon img {
    width       : 100%;
    height      : 100%;
    object-fit  : cover;
    display     : block;
}

.tk-ach-card.is-locked .tk-ach-icon img {filter: grayscale(85%) brightness(0.75)}

.tk-ach-icon-fallback {
    font-size   : 18px;
    line-height : 1;
    color       : var(--tk-tv-sub);
    user-select : none;
}

.tk-ach-card.is-unlocked .tk-ach-icon-fallback {color: var(--tk-mp-eq)}

.tk-ach-body {
    min-width       : 0;
    flex            : 1 1 auto;
    display         : flex;
    flex-direction  : column;
    gap             : 2px;
}

.tk-ach-title {
    font-size   : 13px;
    font-weight : 600;
    color       : #ffffff;
    line-height : 1.22;
    word-break  : break-word;
}

.tk-ach-desc {
    font-size   : 12px;
    line-height : 1.36;
    color       : var(--tk-tv-meta);
    word-break  : break-word;
}

.tk-ach-empty {
    background      : rgba(255, 255, 255, 0.06);
    border          : 1px solid rgba(255, 255, 255, 0.16);
    border-radius   : 5px;
    padding         : 16px 14px;
    text-align      : center;
    color           : var(--tk-tv-meta);
    font-size       : 13px;
    line-height     : 1.5;
}

#achwindow.is-endings {width: min(320px, 92vw) !important}

.tk-milestone-tabs {
    display         : flex;
    align-items     : center;
    justify-content : center;
    gap             : 20px;
    padding         : 7px 12px 0 12px;
    background      : transparent;
    border-bottom   : 1px solid rgba(255, 255, 255, 0.14);
    box-sizing      : border-box;
}

.tk-milestone-tab {
    flex            : 0 0 auto;
    padding         : 4px 2px 7px 2px !important;
    margin          : 0 0 -1px 0 !important;
    border          : none !important;
    border-bottom   : 2px solid transparent !important;
    border-radius   : 0 !important;
    background      : transparent !important;
    box-shadow      : none !important;
    color           : rgba(255, 255, 255, 0.62) !important;
    font-size       : 13px !important;
    font-weight     : 500 !important;
    cursor          : pointer !important;
    transition      : color 0.15s ease, border-color 0.15s ease;
}

.tk-milestone-tab:hover {
    background  : transparent !important;
    color       : rgba(255, 255, 255, 0.9) !important;
}

.tk-milestone-tab.is-active {
    background      : transparent !important;
    border-bottom   : 2px solid var(--tk-mp-eq, #8ad8d8) !important;
    color           : #ffffff !important;
    font-weight     : 600 !important;
}

.tk-end-grid {
    display                 : grid;
    grid-template-columns   : repeat(4, minmax(0, 1fr));
    gap                     : 7px;
    width                   : 100%;
    box-sizing              : border-box;
}

.tk-end-card, .tk-end-card.mytooltip {
    display         : flex !important;
    align-items     : center;
    justify-content : center;
    aspect-ratio    : 1 / 1;
    padding         : 4px;
    border-radius   : 5px;
    background      : rgba(255, 255, 255, 0.05);
    border          : 1px solid rgba(255, 255, 255, 0.16) !important;
    box-sizing      : border-box;
    text-align      : center;
    cursor          : default !important;
    color           : inherit !important;
    text-decoration : none !important;
    transition      : background-color 0.15s ease, border-color 0.15s ease;
}

.tk-end-card.is-unlocked {
    background      : rgba(255, 255, 255, 0.13);
    border-color    : var(--tk-mp-btn-active-border, #5f9696) !important;
}

.tk-end-card.is-locked {opacity: 0.58}

.tk-end-code {
    font-size       : 21px;
    font-weight     : 700;
    letter-spacing  : 0.04em;
    color           : #ffffff;
    line-height     : 1;
    user-select     : none;
}

.tk-end-card.is-locked .tk-end-code {color: var(--tk-tv-sub, rgba(255, 255, 255, 0.68))}

.tk-end-spacer {
    aspect-ratio    : 1 / 1;
    visibility      : hidden;
    pointer-events  : none;
}

.tk-settings-strip {
    display         : flex;
    flex-wrap       : wrap;
    align-items     : center;
    justify-content : center;
    gap             : 7px;
    margin          : 10px auto 0 auto;
    padding         : 0;
    background      : transparent;
    border          : none;
    box-sizing      : border-box;
}

.tk-setting-btn {
    display         : inline-flex   !important;
    align-items     : center        !important;
    padding         : 4px 10px      !important;
    margin          : 0             !important;
    font-size       : 12px          !important;
    font-weight     : 600           !important;
    border-radius   : 4px           !important;
    cursor          : pointer       !important;
}

body.tk-tooltips-off .mytooltip:not(.tk-credits-tip):not(.tk-end-tip):not(.tk-stat-tip) {
    border-bottom   : none      !important;
    text-decoration : none      !important;
    font-weight     : inherit   !important;
    cursor          : inherit   !important;
    color           : inherit   !important;
}

.tk-ach-toast-stack {
    position        : fixed;
    right           : 16px;
    bottom          : 16px;
    z-index         : 10050;
    display         : flex;
    flex-direction  : column;
    gap             : 8px;
    pointer-events  : none;
    max-width       : min(360px, calc(100vw - 32px));
}

.tk-ach-toast {
    display         : flex;
    align-items     : center;
    gap             : 11px;
    padding         : 10px 12px;
    border-radius   : 7px;
    background      : var(--tk-glass-bg);
    border          : 2px solid var(--tk-base);
    color           : #ffffff;
    box-sizing      : border-box;
    pointer-events  : auto;
    opacity         : 0;
    transform       : translateY(10px);
    transition      : opacity 0.22s ease, transform 0.22s ease;
}

.tk-ach-toast.is-visible {
    opacity     : 1;
    transform   : translateY(0);
}

.tk-ach-toast-kicker {
    font-size       : 10.5px;
    font-weight     : 600;
    letter-spacing  : 0.4px;
    color           : var(--tk-mp-eq);
    line-height     : 1.2;
}

#customAlertModal   > div,
#customConfirmModal > div,
#customModEditModal > div {
    background      : var(--tk-surface-overlay) !important;
    border          : 2px solid var(--tk-base)  !important;
    border-radius   : 7px                       !important;
    box-shadow      : none                      !important;
    font-family     : var(--tk-font)            !important;
    color           : var(--tk-ink)             !important;
}

#customAlertModal   > div > div:first-child,
#customConfirmModal > div > div:first-child,
#customModEditModal > div > div:first-child {
    background      : var(--tk-modal-head-bot) !important;
    color           : #ffffff !important;
    border-bottom   : 1px solid var(--tk-dark) !important;
    font-weight     : 600 !important;
    font-size       : 16px !important;
    padding         : 10px 16px !important;
}

#customModEditModal label {color: var(--tk-ink-strong) !important}

.terminal-container {
    position            : fixed                     !important;
    background-color    : var(--tk-glass-bg)        !important;
    border              : 2px solid var(--tk-base)  !important;
    border-radius       : 7px                       !important;
    box-shadow          : none                      !important;
    height              : auto                      !important;
    max-height          : 360px                     !important;
}

.terminal-body {
    flex-grow   : 0     !important;
    max-height  : 260px !important;
    overflow-y  : auto  !important;
}

.terminal-header {
    position        : relative !important;
    display         : block !important;
    text-align      : center !important;
    background      : var(--tk-modal-head-bot) !important;
    color           : #ffffff !important;
    border-bottom   : 1px solid var(--tk-dark) !important;
    font-size       : 15.5px !important;
    font-weight     : 600 !important;
    padding         : 9px 38px !important;
    text-shadow     : none !important;
    cursor          : move !important;
}

.terminal-footer {
    border-top          : 1px solid rgba(255, 255, 255, 0.18) !important;
    background-color    : var(--tk-glass-footer) !important;
}

.terminal-footer .submit-button {
    font-size       : 13px          !important;
    display         : inline-flex   !important;
    align-items     : center        !important;
    justify-content : center        !important;
}

#question_form input[type="radio"], #question_form input[type="radio"].cheat-hint-applied {
    appearance          : none !important;
    -webkit-appearance  : none !important;
    width               : 16px !important;
    height              : 16px !important;
    min-width           : 16px !important;
    min-height          : 16px !important;
    border-radius       : 50% !important;
    background-color    : #ffffff !important;
    border              : 2px solid var(--tk-border, #5f9696) !important;
    box-shadow          : none !important;
    margin              : 5px 6px 0 2px !important;
    padding             : 0 !important;
    display             : inline-flex !important;
    align-items         : center !important;
    justify-content     : center !important;
    cursor              : pointer !important;
    box-sizing          : border-box !important;
    transition          : border-color 0.14s ease, box-shadow 0.14s ease, background-color 0.14s ease !important;
}

#question_form input[type="radio"]::before, #question_form input[type="radio"].cheat-hint-applied::before {
    content             : ""                                                !important;
    width               : 8px                                               !important;
    height              : 8px                                               !important;
    border-radius       : 50%                                               !important;
    background-color    : transparent                                       !important;
    transition          : background-color 0.14s ease, transform 0.14s ease !important;
}

#question_form input[type="radio"]:hover, #question_form input[type="radio"].cheat-hint-applied:hover {
    border-color        : var(--tk-base,        #006464) !important;
    background-color    : var(--tk-hover-bg,    #eef7f7) !important;
}

#question_form input[type="radio"]:checked, #question_form input[type="radio"].cheat-hint-applied:checked {
    border-color        : var(--tk-base, #006464) !important;
    background-color    : #ffffff !important;
}

#question_form input[type="radio"]:checked::before, #question_form input[type="radio"].cheat-hint-applied:checked::before {background-color: var(--tk-base, #006464) !important}

#question_form input[type="radio"].takafuji-answer-hint {
    border-color        : var(--tk-hint-color)  !important;
    background-color    : var(--tk-hint-bg)     !important;
    box-shadow          : none                  !important;
}

#question_form input[type="radio"].takafuji-answer-hint:hover {
    border-color        : var(--tk-hint-color)      !important;
    background-color    : var(--tk-hint-bg-hover)   !important;
}

#question_form input[type="radio"].takafuji-answer-hint:checked {
    border-color        : var(--tk-hint-color) !important;
    background-color    : #ffffff !important;
    box-shadow          : none !important;
}

#question_form input[type="radio"].takafuji-answer-hint:checked::before {background-color: var(--tk-hint-color) !important}

#question_form label.takafuji-answer-hint {
    background-color    : var(--tk-hint-bg)     !important;
    border-bottom-color : var(--tk-hint-ring)   !important;
}

#question_form label.takafuji-answer-hint:hover                         {background-color: var(--tk-hint-bg-hover)  !important}
#question_form input[type="radio"]:checked + label.takafuji-answer-hint {background-color: var(--tk-hint-bg-active) !important}

#question_form .vs-inline {
    background      : var(--tk-base, #006464)               !important;
    color           : #ffffff                               !important;
    border          : 1px solid var(--tk-base, #006464)     !important;
    border-radius   : 4px                                   !important;
    padding         : 1px 6px                               !important;
    font-family     : inherit                               !important;
    font-weight     : 600                                   !important;
}

#results_container, #final_results_description, #final_results_description h3, #final_results_description p {color: #ffffff !important}

#game_window:has(#running_mate_id_button) .inner_window_w_desc,
#game_window:has(#running_mate_id_button) #running_mate_form,
#game_window:has(#running_mate_id_button) #running_mate_description_window,
#running_mate_id_button, #running_mate_id_back {
    visibility  : hidden    !important;
    opacity     : 0         !important;
}

#mobileModeButton {display: none !important}

@media only screen and (max-width: 768px) {
    .container {
        width           : 100% !important;
        border-left     : none !important;
        border-right    : none !important;
    }

    .content_single {
        display         : flex      !important;
        flex-direction  : column    !important;
    }

    #game_window {
        order           : 0             !important;
        width           : 100%          !important;
        max-width       : 100%          !important;
        margin-top      : 0             !important;
        margin-bottom   : 4px           !important;
        padding-bottom  : 10px          !important;
        box-sizing      : border-box    !important;
        overflow        : visible       !important;
    }

    .footer {
        order       : 1             !important;
        margin-top  : 0             !important;
        padding     : 4px 8px 6px   !important;
        gap         : 6px 8px       !important;
    }

    #takafujiCheatBar {
        flex    : 0 0 100%  !important;
        margin  : 2px 0 0 0 !important;
    }

    #takafujiCheatBar.is-open {display: flex !important}

    .footer > hr {
        flex        : 0 0 100% !important;
        width       : 100% !important;
        height      : 0 !important;
        border-left : none !important;
        border-top  : 1px solid rgba(255, 255, 255, 0.16) !important;
        margin      : 2px 0 0 0 !important;
    }

    .footer > hr.is-open {display: block !important}

    #site_credits {
        order       : 2 !important;
        margin      : 2px 8px 6px !important;
        padding     : 8px 6px 2px !important;
        border-top  : 1px solid rgba(255, 255, 255, 0.16) !important;
    }

    #site_credits .tk-credits-mob-br {display: inline !important}

    #site_credits .tk-credits-mob-break {
        display : block     !important;
        flex    : 0 0 100%  !important;
        height  : 0         !important;
    }

    .game_header, #credits                                                                      {display    : none              !important}
    #inner_window_1, #inner_window_2, #inner_window_3, #inner_window_4, .inner_window_w_desc    {margin     : 10px 8px 0 8px    !important}

    #election_description_window, #candidate_description_window, .person_description_window {
        flex-direction  : column            !important;
        align-items     : stretch           !important;
        padding         : 10px              !important;
        margin          : 0 10px 10px 10px  !important;
        gap             : 10px              !important;
        box-sizing      : border-box        !important;
    }

    #election_image, #candidate_image, #running_mate_image {
        width       : 100%          !important;
        max-width   : 100%          !important;
        height      : auto          !important;
        margin      : 0             !important;
        padding     : 0             !important;
        box-sizing  : border-box    !important;
    }

    #election_image img, #candidate_image img, #running_mate_image img {
        display     : block         !important;
        width       : 100%          !important;
        max-width   : 100%          !important;
        height      : auto          !important;
        object-fit  : cover         !important;
        box-sizing  : border-box    !important;
    }

    .overlay_window, #visit_window, #feedback_window, #election_night_window, #new_game_window, #confirm_info, #election_winner_window {
        width           : 92vw          !important;
        min-width       : 92vw          !important;
        max-width       : 92vw          !important;
        top             : 10px          !important;
        bottom          : auto          !important;
        left            : 0             !important;
        right           : 0             !important;
        margin-left     : auto          !important;
        margin-right    : auto          !important;
        z-index         : 9999          !important;
        box-sizing      : border-box    !important;
    }

    .overlay_window img {
        width       : calc(100% - 28px) !important;
        max-width   : calc(100% - 28px) !important;
        height      : auto              !important;
        object-fit  : cover             !important;
    }

    #benefitwindow, .terminal-container {
        width       : min(680px, 92vw)  !important;
        max-width   : 92vw              !important;
        max-height  : 86vh              !important;
        height      : auto              !important;
        left        : 4vw               !important;
        right       : 4vw               !important;
        box-sizing  : border-box        !important;
    }

    #benefitcontent {max-height: min(350px, calc(86vh - 44px)) !important}

    #achwindow {
        max-height  : 86vh !important;
        height      : auto !important;
    }

    #achcontent     {max-height             : min(350px, calc(86vh - 44px)) !important}
    .tk-ach-grid    {grid-template-columns  : 1fr}
}
`;
})();

var takafujiRmDir = "fwd";

$(document).off("click.takafujiSkipRM").on("click.takafujiSkipRM", "#candidate_id_button", function (ev) {
    const sel = document.getElementById("candidate_id");

    if (sel && String(sel.value) === "1003") {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        return false;
    }

    takafujiRmDir = "fwd";
    setTimeout(function () {const b = document.getElementById("running_mate_id_button"); if (b) b.click()}, 0);
});

$(document).off("click.takafujiBackRM").on("click.takafujiBackRM", "#opponent_selection_id_back", function () {
    takafujiRmDir = "back";
    setTimeout(function () {const b = document.getElementById("running_mate_id_back"); if (b) b.click()}, 0);
});

(function initTakafujiGameMode() {
    function syncMoheijiContinue() {
        const candSel = document.getElementById("candidate_id");
        const candBtn = document.getElementById("candidate_id_button");

        if (!candSel || !candBtn) return;

        if (!candSel.dataset.takafujiMoheijiBound) {
            candSel.dataset.takafujiMoheijiBound = "1";
            candSel.addEventListener("change", syncMoheijiContinue);
        }

        const isMoheiji         = String(candSel.value) === "1003";
        candBtn.style.display   = "";
        candBtn.disabled        = isMoheiji;
    }

    function patchIntroScreen() {
        const inner = document.getElementById("inner_window_1");

        if (inner && !inner.dataset.takafujiIntroPatched) {
            inner.dataset.takafujiIntroPatched = "1";

            const headingEl = inner.querySelector("h3");
            if (headingEl) headingEl.textContent = "October 5th, 2010";

            const gameStart = document.getElementById("game_start");

            if (gameStart) {
                gameStart.textContent           = "Start";
                gameStart.style.fontWeight      = "normal";
                gameStart.style.textTransform   = "none";
            }

            const contentEl = inner.children.length >= 2 ? inner.children[1] : null;

            const prologueHtml =
                "<p><b>Takafuji Academy</b> has six thousand students, its own Metro Station, and a faculty that mostly stays out of student business. That leaves the Student Council running campus budgets, vendor contracts, and club charters almost like a city government. For years, three departments have split the whole thing: General Affairs, Treasury, and Security.</p>" +
                "<p>That setup broke this fall. The Oosawa Scandal knocked Security out of the race, leaving President Mouri without an heir apparent. Head Treasurer <b>Shinonome Satsuki</b> enters as the clear front-runner, running on a Club Reform Plan to audit student clubs and shut down any that don't pull their weight. Running against her, General Affairs' masked boss <b>Tatsumi Moheiji</b> is leaning on his campus network to block the cuts and take the chair himself.</p>" +
                "<p>The Culinary Research Club is near the top of Satsuki's cut list, and second-year <b>Oojima Yuuki</b> has been roped into an Independent run just to keep the clubroom open. For context: no outsider has cleared the 10% Primary cutoff since 2003. Pick your candidate and see who's left standing by Election Day.</p>";

            if (contentEl && contentEl !== gameStart && !contentEl.contains(gameStart)) {
                if (contentEl.tagName === "P") {
                    const wrap      = document.createElement("div");
                    wrap.className  = "takafuji-prologue";
                    wrap.innerHTML  = prologueHtml;

                    contentEl.replaceWith(wrap);
                } else {
                    contentEl.classList.add("takafuji-prologue");
                    contentEl.innerHTML = prologueHtml;
                }
            }
        }

        const startBtn = document.getElementById("game_start");

        if (startBtn && (startBtn.textContent || "").trim() !== "Start") {
            startBtn.textContent        = "Start";
            startBtn.style.fontWeight   = "normal";
        }
    }

    function patchSetupScreens() {
        patchIntroScreen();
        const rmBtn = document.getElementById(takafujiRmDir === "back" ? "running_mate_id_back" : "running_mate_id_button");

        if (rmBtn && !rmBtn.dataset.takafujiClicked) {
            rmBtn.dataset.takafujiClicked = "1";
            rmBtn.click();

            return;
        }

        syncMoheijiContinue();

        document.querySelectorAll("#game_window button").forEach(function (btn) {
            if (/^CONTINUE$/i.test((btn.textContent || "").trim()) && btn.textContent.trim() !== "Next") {
                btn.textContent         = "Next";
                btn.style.textTransform = "none";
                btn.style.fontWeight    = "normal";
            } else if ((btn.textContent || "").trim() === "Next" && btn.style.fontWeight !== "normal") btn.style.fontWeight = "normal";
        });

        ["inner_window_2", "inner_window_3", "inner_window_4"].forEach(function (id) {
            const win = document.getElementById(id);
            if (!win) return;

            win.querySelectorAll("h3").forEach(function (h3) {
                let prev = h3.previousElementSibling;

                while (prev && (prev.tagName === "BR" || (prev.tagName === "P" && !prev.textContent.trim() && !prev.querySelector("select, button, input")))) {
                    const toRemove  = prev;
                    prev            = prev.previousElementSibling;

                    toRemove.remove();
                }
            });
        });

        const elecSel   = document.getElementById("election_id");
        const elecNext  = document.getElementById("election_id_button");

        if (elecSel && elecNext && !elecSel.dataset.takafujiInlineRow) {
            elecSel.dataset.takafujiInlineRow = "1";

            const row       = document.createElement("div");
            row.className   = "takafuji-inline-controls";
            const oldParent = elecNext.parentElement;

            elecSel.parentNode.insertBefore(row, elecSel);

            row.appendChild(elecSel);
            row.appendChild(elecNext);

            if (oldParent && oldParent !== row && !oldParent.textContent.trim() && !oldParent.querySelector("button, select, input")) oldParent.style.display = "none";
            const win2 = document.getElementById("inner_window_2");

            if (win2) Array.from(win2.querySelectorAll("p, br")).forEach(function (el) {
                if      (el.tagName === "BR")                                                                                                       el.style.display = "none";
                else if (!el.textContent.trim() && !el.querySelector("button, select, input, img") && !el.closest("#election_description_window"))  el.style.display = "none";
            });
        }

        const creditsEl = document.getElementById("credits");

        if (creditsEl && /This scenario was made by\s+@Frittutisna/i.test(creditsEl.textContent || "")) {
            const tw = document.createTreeWalker(creditsEl, NodeFilter.SHOW_TEXT, null, false);
            let tn;

            while ((tn = tw.nextNode())) {
                if (tn.nodeValue && /This scenario was made by\s+@Frittutisna/i.test(tn.nodeValue)) {
                    tn.nodeValue = tn.nodeValue.replace(/This scenario was made by\s+@Frittutisna[^.]*\.?/i, "Made by @Frittutisna with coding and English assistance by Gemini");
                }
            }
        }

        const candSel   = document.getElementById("candidate_id");
        const candBack  = document.getElementById("candidate_id_back");
        const candNext  = document.getElementById("candidate_id_button");

        if (candSel && (candBack || candNext) && !candSel.dataset.takafujiInlineRow) {
            candSel.dataset.takafujiInlineRow = "1";

            const row       = document.createElement("div");
            row.className   = "takafuji-inline-controls";
            const oldParent = (candNext && candNext.parentElement) || (candBack && candBack.parentElement);

            candSel.parentNode.insertBefore(row, candSel);
            row.appendChild(candSel);

            if (candBack) row.appendChild(candBack);
            if (candNext) row.appendChild(candNext);

            if (oldParent && oldParent !== row && !oldParent.textContent.trim() && !oldParent.querySelector("button, select, input")) oldParent.style.display = "none";
            const win3 = document.getElementById("inner_window_3");

            if (win3) Array.from(win3.querySelectorAll("p, br")).forEach(function (el) {
                if      (el.tagName === "BR")                                                                                                                                   el.style.display = "none";
                else if (!el.textContent.trim() && !el.querySelector("button, select, input, img") && !el.closest("#candidate_description_window, .person_description_window")) el.style.display = "none";
            });
        }

        const candSum = document.getElementById("candidate_summary");

        if (candSum) candSum.querySelectorAll("li, p").forEach(function (el) {
            const txt = (el.textContent || "").trim();
            if (/^(Name|Party|Home State)\s*:/i.test(txt)) el.style.display = "none";
        });

        const win4      = document.getElementById("inner_window_4");
        const sel       = document.getElementById("game_type_id");
        const diffSel   = document.getElementById("difficulty_level_id");

        if (sel && !sel.dataset.takafujiPatched) {
            sel.innerHTML   = '<option value="2" selected>Two-Round Runoff</option>';
            sel.value       = "2";

            sel.dataset.takafujiPatched = "1";
        }

        if (diffSel && !diffSel.dataset.takafujiPatched) {
            diffSel.dataset.takafujiPatched = "1";
            const medOpt = Array.from(diffSel.options).find(function (o) {return o.textContent.trim().toLowerCase() === "medium" || o.value === "3"});

            if (medOpt) {
                diffSel.value = medOpt.value;
                diffSel.dispatchEvent(new Event("change", {bubbles: true}));
            }
        }

        if (win4 && !win4.dataset.takafujiModeReordered) {
            win4.dataset.takafujiModeReordered = "1";
            win4.querySelectorAll("h3").forEach(function (h3) {if (/select your game mode/i.test((h3.textContent || "").trim())) h3.style.display = "none"});

            if (sel) {
                const selForm = sel.closest("#game_options, form");

                if (selForm)    selForm .style.display = "none";
                else            sel     .style.display = "none";
            }

            const descBox = document.getElementById("opponent_selection_description_window");
            const oppBack = document.getElementById("opponent_selection_id_back");
            const oppNext = document.getElementById("opponent_selection_id_button");

            if (descBox) descBox.innerHTML =
                "The Takafuji Student Council Presidential Election is contested across two rounds:<br>" +
                "<strong>Primary:</strong> Over 100 candidates compete during the campus festival. Candidates must clear the <strong>10%</strong> popular vote threshold to advance.<br>" +
                "<strong>Runoff:</strong> The surviving candidates face off in the Runoff, with the Presidency going to the FPTP winner.";

            if (descBox && !document.getElementById("takafuji_settings_strip")) {
                const strip         = document.createElement("div");
                strip.id            = "takafuji_settings_strip";
                strip.className     = "tk-settings-strip";
                const SPEED_ORDER   = ["slow", "normal", "fast"];
                const SPEED_LABELS  = {slow: "Slow", normal: "Normal", fast: "Fast"};

                const defs = [
                    {key: "music",          label: "Music",     bool: true},
                    {key: "sfx",            label: "SFX",       bool: true},
                    {key: "tooltips",       label: "Tooltips",  bool: true},
                    {key: "electionSpeed",  label: "Returns",   bool: false},
                ];

                function refreshStripButtons() {
                    const cfg = (typeof window.takafujiGetSettings === "function") ? window.takafujiGetSettings() : {music: true, sfx: true, tooltips: true, electionSpeed: "normal"};

                    strip.querySelectorAll(".tk-setting-btn").forEach(function (btn) {
                        const k = btn.dataset.settingKey;

                        const def = defs.find(function (d) {return d.key === k});
                        if (!def) return;

                        if (def.bool) {
                            const isOn      = Boolean(cfg[k]);
                            btn.textContent = def.label;

                            btn.setAttribute("aria-pressed", String(isOn));
                        } else {
                            const sp        = SPEED_LABELS[cfg[k]] ? cfg[k] : "normal";
                            btn.textContent = def.label + ": " + SPEED_LABELS[sp];

                            btn.removeAttribute("aria-pressed");
                        }
                    });
                }

                defs.forEach(function (def) {
                    const btn               = document.createElement("button");
                    btn.type                = "button";
                    btn.className           = "tk-setting-btn";
                    btn.dataset.settingKey  = def.key;

                    btn.addEventListener("click", function (ev) {
                        ev.preventDefault();
                        const cfg = (typeof window.takafujiGetSettings === "function") ? window.takafujiGetSettings() : {music: true, sfx: true, tooltips: true, electionSpeed: "normal"};

                        if (typeof window.takafujiSetSetting === "function") {
                            if (def.bool) window.takafujiSetSetting(def.key, !cfg[def.key]);
                            else {
                                const curIdx = SPEED_ORDER.indexOf(cfg[def.key]);
                                const nextSp = SPEED_ORDER[(curIdx === -1 ? 1 : curIdx + 1) % SPEED_ORDER.length];

                                window.takafujiSetSetting(def.key, nextSp);
                            }
                        }

                        refreshStripButtons();
                    });

                    strip.appendChild(btn);
                });

                descBox.insertAdjacentElement("afterend", strip);
                refreshStripButtons();
            }

            const diffH3 = Array.from(win4.querySelectorAll("h3")).find(function (h3) {return /difficulty/i.test((h3.textContent || "").trim())});

            if (diffSel) {
                const topWrap = document.createElement("div");

                topWrap.style.margin    = "0";
                topWrap.style.padding   = "0";

                if (diffH3) topWrap.appendChild(diffH3);

                const row           = document.createElement("div");
                row.className       = "takafuji-inline-controls";
                const oldBtnParent  = (oppNext && oppNext.parentElement) || (oppBack && oppBack.parentElement);

                row.appendChild(diffSel);

                if (oppBack) row.appendChild(oppBack);
                if (oppNext) row.appendChild(oppNext);

                topWrap.appendChild(row);

                if (oldBtnParent && oldBtnParent !== row && !oldBtnParent.textContent.trim() && !oldBtnParent.querySelector("button, select, input")) {
                    oldBtnParent.innerHTML = "";
                    oldBtnParent.style.setProperty("display", "none", "important");
                }

                const diffForm = document.getElementById("difficulty_level");
                if (diffForm && !diffForm.querySelector("select, input, button")) diffForm.style.display = "none";

                win4.insertBefore(topWrap, win4.firstChild);

                Array.from(win4.children).forEach(function (ch) {
                    if (ch === topWrap || ch === descBox || ch.id === "takafuji_settings_strip")    return;
                    if (descBox && ch.contains(descBox))                                            return;

                    if (ch.querySelector && ch.querySelector("#game_type_id")) {
                        ch.style.display = "none";
                        return;
                    }

                    if (!ch.textContent.trim() && !ch.querySelector("button, select, input")) ch.style.display = "none";
                });
            }
        }

        const diffRadios    = document.querySelectorAll('input[name="difficulty_level_id"], #difficulty_level input[type="radio"]');
        const diffWrap      = diffRadios.length ? (diffRadios[0].closest("#difficulty_level, form") || diffRadios[0].parentElement) : null;

        if (diffWrap && !diffWrap.dataset.takafujiDiffRadioPatched) {
            const medRadio = Array.from(diffRadios).find(function (r) {return r.value === "3" || (r.nextSibling && /medium/i.test(r.nextSibling.textContent || ""))});

            if (medRadio) {
                diffWrap.dataset.takafujiDiffRadioPatched   = "1";
                medRadio.checked                            = true;

                medRadio.dispatchEvent(new Event("change", {bubbles: true}));
            }
        }
    }

    if (typeof MutationObserver !== "undefined") {
        const obs   = new MutationObserver(patchSetupScreens);
        const gw    = document.getElementById("game_window") || document.body;

        if (gw && gw.nodeType === 1) obs.observe(gw, {childList: true, subtree: true});
    }

    patchSetupScreens();
})();

(function initTakafujiShellUI() {
    if (typeof document === "undefined") return;

    const SETTINGS_KEY          = "takafuji_settings_v1";
    const MUSIC_STORAGE_KEY     = "takafuji_music_state_v2";
    const ENDINGS_STORAGE_KEY   = "takafuji_unlocked_endings_v1";
    const STINGER_SFX_URL       = "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Music/Effect/Stinger.mp3";
    const DEFAULT_SETTINGS      = {music: true, sfx: true, tooltips: true, electionSpeed: "normal"};
    let lastStingerTs           = 0;

    function getTakafujiSettings() {
        let parsed = {};

        try {
            const raw = localStorage.getItem(SETTINGS_KEY);
            if (raw) parsed = JSON.parse(raw) || {};
        } catch (e) {}

        const out = Object.assign({}, DEFAULT_SETTINGS, parsed);

        try {
            const mRaw = localStorage.getItem(MUSIC_STORAGE_KEY);

            if (mRaw) {
                const mParsed = JSON.parse(mRaw);
                if (mParsed && typeof mParsed.muted === "boolean" && typeof parsed.music !== "boolean") out.music = !mParsed.muted;
            }
        } catch (e) {}

        return out;
    }

    function applyTakafujiSettingsDOM(cfg) {if (document.body) document.body.classList.toggle("tk-tooltips-off", cfg.tooltips === false)}

    function setTakafujiSetting(key, val) {
        const cur   = getTakafujiSettings();
        cur[key]    = val;

        try {localStorage.setItem(SETTINGS_KEY, JSON.stringify(cur))} catch (e) {}

        if (key === "music") {try {
            const mRaw      = localStorage.getItem(MUSIC_STORAGE_KEY);
            const mParsed   = mRaw ? JSON.parse(mRaw) : {};
            mParsed.muted   = !val;

            localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(mParsed));
        } catch (e) {}}

        applyTakafujiSettingsDOM(cur);
        return cur;
    }

    function playTakafujiStinger() {
        const cfg = getTakafujiSettings();
        if (!cfg.sfx) return;

        const now = Date.now();
        if (now - lastStingerTs < 250) return;

        lastStingerTs = now;

        try {
            let vol = 0.25;

            try {
                const mRaw = localStorage.getItem(MUSIC_STORAGE_KEY);

                if (mRaw) {
                    const mParsed = JSON.parse(mRaw);
                    if (mParsed && typeof mParsed.volume === "number" && mParsed.volume > 0) vol = Math.min(1, Math.max(0.22, mParsed.volume * 1.6));
                }
            } catch (e) {}

            const url   = (typeof TAKAFUJI_STINGER_SFX_URL !== "undefined" && TAKAFUJI_STINGER_SFX_URL) ? TAKAFUJI_STINGER_SFX_URL : STINGER_SFX_URL;
            const sfx   = new Audio(url);
            sfx.volume  = vol;

            const p = sfx.play();
            if (p && typeof p.catch === "function") p.catch(function () {});
        } catch (e) {}
    }

    if (typeof window !== "undefined") {
        window.takafujiGetSettings  = getTakafujiSettings;
        window.takafujiSetSetting   = setTakafujiSetting;
        window.takafujiPlayStinger  = playTakafujiStinger;
    }

    applyTakafujiSettingsDOM(getTakafujiSettings());

    function clampFloatingWindowPos(el, left, top, fallbackW, fallbackH) {
        const w     = el.offsetWidth    || fallbackW || 420;
        const h     = el.offsetHeight   || fallbackH || 280;
        const maxL  = Math.max(8, window.innerWidth  - w - 8);
        const maxT  = Math.max(8, window.innerHeight - Math.min(h, window.innerHeight - 16) - 8);

        return {
            left    : Math.max(8, Math.min(maxL, Math.round(left))),
            top     : Math.max(8, Math.min(maxT, Math.round(top)))
        };
    }

    function applyClampedFloatingPos(el, left, top, fallbackW, fallbackH) {
        if (!el) return;
        const pos = clampFloatingWindowPos(el, left, top, fallbackW, fallbackH);

        el.style.right  = "auto";
        el.style.bottom = "auto";
        el.style.left   = pos.left + "px";
        el.style.top    = pos.top  + "px";
    }

    function bindClampedFloatingDrag(el, handle) {
        if (!el || !handle || handle.dataset.takafujiDragBound) return;
        handle.dataset.takafujiDragBound = "1";

        handle.onmousedown  = null;
        handle.ontouchstart = null;
        el.onmousedown      = null;
        el.ontouchstart     = null;

        if (typeof $ !== "undefined" && typeof $(el).draggable === "function" && $(el).hasClass("ui-draggable")) try {$(el).draggable("destroy")} catch (e) {}

        function startDrag(ev) {
            if (ev.target && ev.target.closest("button, a, input, select, textarea")) return;

            const isTouch   = ev.type === "touchstart";
            const pt        = isTouch ? (ev.touches && ev.touches[0]) : ev;

            if (!pt)        return;
            if (!isTouch)   ev.preventDefault();

            const rect  = el.getBoundingClientRect();
            const offX  = pt.clientX - rect.left;
            const offY  = pt.clientY - rect.top;

            function onMove(e) {
                const mPt = e.type === "touchmove" ? (e.touches && e.touches[0]) : e;
                if (!mPt) return;

                if (e.type === "touchmove") e.preventDefault();
                applyClampedFloatingPos(el, mPt.clientX - offX, mPt.clientY - offY);
            }

            function onEnd(e) {
                if (e.touches && e.touches.length > 0) return;

                document.removeEventListener("mousemove",   onMove);
                document.removeEventListener("mouseup",     onEnd);
                document.removeEventListener("touchmove",   onMove);
                document.removeEventListener("touchend",    onEnd);
                document.removeEventListener("touchcancel", onEnd);
            }

            document.addEventListener("mousemove",      onMove);
            document.addEventListener("mouseup",        onEnd);
            document.addEventListener("touchmove",      onMove, {passive: false});
            document.addEventListener("touchend",       onEnd);
            document.addEventListener("touchcancel",    onEnd);
        }

        handle.addEventListener("mousedown",    startDrag);
        handle.addEventListener("touchstart",   startDrag, {passive: true});
    }

    function centerFloatingWindowOnce(el, fallbackW, fallbackH) {
        if (!el) return;

        if (el.dataset.takafujiCentered) {
            requestAnimationFrame(function () {
                const rect = el.getBoundingClientRect();
                applyClampedFloatingPos(el, rect.left, rect.top, fallbackW, fallbackH);
            });

            return;
        }

        el.dataset.takafujiCentered = "1";

        requestAnimationFrame(function () {
            const w = el.offsetWidth    || fallbackW || 420;
            const h = el.offsetHeight   || fallbackH || 280;

            applyClampedFloatingPos(el, (window.innerWidth - w) / 2, (window.innerHeight - h) / 2, fallbackW, fallbackH);
        });
    }

    window.addEventListener("resize", function () {
        ["achwindow", "benefitwindow"].forEach(function (id) {
            const el = document.getElementById(id);
            if (!el || el.style.display === "none" || getComputedStyle(el).display === "none") return;

            const rect = el.getBoundingClientRect();
            applyClampedFloatingPos(el, rect.left, rect.top);
        });

        const term = document.querySelector(".terminal-container");

        if (term && term.style.display !== "none" && getComputedStyle(term).display !== "none") {
            const rect = term.getBoundingClientRect();
            applyClampedFloatingPos(term, rect.left, rect.top);
        }
    });

    function syncBenefitButton() {
        const btn = document.getElementById("takafujiBenefitBtn");
        if (!btn) return;

        const bw        = document.getElementById("benefitwindow");
        const isOpen    = Boolean(bw && bw.style.display !== "none" && getComputedStyle(bw).display !== "none");

        btn.setAttribute("aria-pressed", String(isOpen));
    }

    function syncConsoleButton() {
        const btn = document.getElementById("takafujiConsoleBtn");
        if (!btn) return;

        const term      = document.querySelector(".terminal-container");
        const isOpen    = Boolean(term && term.style.display !== "none" && getComputedStyle(term).display !== "none");

        btn.setAttribute("aria-pressed", String(isOpen));
    }

    function syncAchButton() {
        const btn = document.getElementById("achButton");
        if (!btn) return;

        const aw        = document.getElementById("achwindow");
        const isOpen    = Boolean(aw && aw.style.display !== "none" && getComputedStyle(aw).display !== "none");

        btn.setAttribute("aria-pressed", String(isOpen));
    }

    function getTakafujiAchievements() {
        if (typeof campaignTrail_temp !== "undefined" && campaignTrail_temp && campaignTrail_temp.achievements && Object.keys(campaignTrail_temp.achievements).length > 0) {
            return campaignTrail_temp.achievements;
        }

        const modName = (typeof getCurrentModName === "function" && getCurrentModName()) || window.modBeingPlayed;
        if (modName && typeof allAch === "object" && allAch && allAch[modName]) return allAch[modName];

        return {};
    }

    function isTakafujiAchUnlocked(achName, achData) {
        const modName = (typeof getCurrentModName === "function" && getCurrentModName()) || window.modBeingPlayed || "2010TK";
        if (typeof isAchievementUnlocked === "function") try {if (isAchievementUnlocked(modName, achName, achData)) return true} catch (e) {}

        try {
            const raw = localStorage.getItem("unlockedAch");

            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && (parsed[modName + ":" + achName] != null || parsed[achName] != null)) return true;
            }
        } catch (e) {}

        return false;
    }

    const TAKAFUJI_ENDING_ROWS = [
        ["A1", "A2", "A3", "PA"],
        ["B1", "B2", "B3", "PB"],
        ["C1", "C2", "C3", "PC"],
        ["D1", "D2", "D3", "PD"],
        ["E1", "E2", "E3", "PX"],
        ["PK", "PM", "PS", "PY"],
        ["Z1", "Z2", "Z3", "Z4"],
        ["S1", "S2", "S3", "SX"],
        ["SM", "SY", "XS", "XY"],
    ];

    let activeMilestoneTab = "achievements";

    function getUnlockedEndingsMap() {try {
        const raw = localStorage.getItem(ENDINGS_STORAGE_KEY);
        return raw ? (JSON.parse(raw) || {}) : {};
    } catch (e) {return {}}}

    function unlockTakafujiEnding(code) {
        const clean = code ? String(code).trim() : "";
        if (!clean) return;

        const map = getUnlockedEndingsMap();
        if (map[clean]) return;

        map[clean] = true;
        try {localStorage.setItem(ENDINGS_STORAGE_KEY, JSON.stringify(map))} catch (e) {}

        renderTakafujiMilestone();
    }

    if (typeof window !== "undefined") window.takafujiUnlockEnding = unlockTakafujiEnding;

    function getEndingTitle(code) {
        if (typeof TAKAFUJI_ENDING_CATALOG  === "object" && TAKAFUJI_ENDING_CATALOG && TAKAFUJI_ENDING_CATALOG  [code] && TAKAFUJI_ENDING_CATALOG   [code].title) return TAKAFUJI_ENDING_CATALOG    [code].title;
        if (typeof takafujiEndings          === "object" && takafujiEndings         && takafujiEndings          [code] && takafujiEndings           [code].title) return takafujiEndings            [code].title;

        return code;
    }

    function syncMilestoneTabsUI() {
        const aw = document.getElementById("achwindow");
        if (!aw) return;

        const tabAch = aw.querySelector('.tk-milestone-tab[data-tab="achievements"]');
        const tabEnd = aw.querySelector('.tk-milestone-tab[data-tab="endings"]');

        if (tabAch) {
            tabAch.textContent = "Achievements";
            tabAch.classList.toggle("is-active", activeMilestoneTab === "achievements");
        }

        if (tabEnd) {
            tabEnd.textContent = "Endings";
            tabEnd.classList.toggle("is-active", activeMilestoneTab === "endings");
        }
    }

    function renderTakafujiEndings(contentEl) {
        const unlockedMap   = getUnlockedEndingsMap();
        contentEl.innerHTML = "";
        const grid          = document.createElement("div");
        grid.className      = "tk-end-grid";

        TAKAFUJI_ENDING_ROWS.forEach(function (row) {row.forEach(function (code) {
            if (!code) {
                const sp        = document.createElement("div");
                sp.className    = "tk-end-spacer";

                sp.setAttribute("aria-hidden", "true");
                grid.appendChild(sp);

                return;
            }

            const unlocked  = Boolean(unlockedMap[code]);
            const card      = document.createElement("div");
            card.className  = "tk-end-card " + (unlocked ? "mytooltip tk-end-tip is-unlocked" : "is-locked");

            if (unlocked) card.setAttribute("data-tip", getEndingTitle(code));

            const codeEl        = document.createElement("div");
            codeEl.className    = "tk-end-code";
            codeEl.textContent  = code;

            card.appendChild(codeEl);
            grid.appendChild(card);
        })});

        contentEl.appendChild(grid);
        contentEl.style.setProperty("max-height", "440px", "important");
    }

    function renderTakafujiMilestone() {
        const contentEl = document.getElementById("achcontent");
        if (!contentEl) return;

        const aw        = document.getElementById("achwindow");
        const isEndings = activeMilestoneTab === "endings";

        if (aw) {
            const wasEndings    = aw.classList.contains("is-endings");
            const isVisible     = aw.style.display !== "none" && getComputedStyle(aw).display !== "none";
            const prevRect      = (wasEndings !== isEndings && isVisible) ? aw.getBoundingClientRect() : null;

            aw.classList.toggle("is-endings", isEndings);

            if (prevRect) {
                const anchorCenterX = prevRect.left + prevRect.width / 2;
                const anchorTop     = prevRect.top;

                requestAnimationFrame(function () {
                    const w = aw.offsetWidth    || (isEndings ? 320 : 680);
                    const h = aw.offsetHeight   || 420;

                    applyClampedFloatingPos(aw, anchorCenterX - w / 2, anchorTop, w, h);
                });
            }
        }

        syncMilestoneTabsUI();

        if (isEndings) {
            renderTakafujiEndings(contentEl);
            return;
        }

        const achMap        = getTakafujiAchievements();
        const entries       = Object.entries(achMap).sort(function (a, b) {return a[0].localeCompare(b[0])});
        contentEl.innerHTML = "";

        if (entries.length === 0) {
            const empty         = document.createElement("div");
            empty.className     = "tk-ach-empty";
            empty.textContent   = "No achievements have been configured for this mod yet";

            contentEl.appendChild(empty);
            return;
        }

        const grid      = document.createElement("div");
        grid.className  = "tk-ach-grid";

        entries.forEach(function (pair) {
            const name          = pair[0];
            const data          = pair[1] || {};
            const unlocked      = isTakafujiAchUnlocked(name, data);
            const card          = document.createElement("div");
            card.className      = "tk-ach-card " + (unlocked ? "is-unlocked" : "is-locked");
            const iconWrap      = document.createElement("div");
            iconWrap.className  = "tk-ach-icon";

            function mountFallbackIcon() {
                iconWrap.innerHTML  = "";
                const glyph         = document.createElement("span");
                glyph.className     = "tk-ach-icon-fallback";
                glyph.textContent   = unlocked ? "★" : "✦";

                iconWrap.appendChild(glyph);
            }

            if (data.image) {
                const img   = document.createElement("img");
                img.src     = data.image;
                img.alt     = name;
                img.loading = "lazy";
                img.onerror = mountFallbackIcon;

                iconWrap.appendChild(img);
            } else mountFallbackIcon();

            const body          = document.createElement("div");
            body.className      = "tk-ach-body";
            const title         = document.createElement("div");
            title.className     = "tk-ach-title";
            title.textContent   = name;
            const desc          = document.createElement("div");
            desc.className      = "tk-ach-desc";
            desc.textContent    = data.description || "";

            body.appendChild(title);
            body.appendChild(desc);
            card.appendChild(iconWrap);
            card.appendChild(body);
            grid.appendChild(card);
        });

        contentEl.appendChild(grid);

        requestAnimationFrame(function () {
            const cards = grid.querySelectorAll(".tk-ach-card");
            const cols  = window.innerWidth <= 768 ? 1 : 2;

            const rows = Math.min(5, Math.ceil(cards.length / cols));
            if (rows <= 0) return;

            const endIdx = Math.min(cards.length, rows * cols) - 1;

            const lastCard = cards[endIdx];
            if (!lastCard) return;

            const bottom = lastCard.offsetTop + lastCard.offsetHeight;
            if (bottom > 0) contentEl.style.setProperty("max-height", (bottom + 10) + "px", "important");
        });
    }

    function renderTakafujiAchievements() {renderTakafujiMilestone()}

    function patchAchievementsWindow() {
        const aw = document.getElementById("achwindow");

        if (aw && !aw.dataset.takafujiAchVisObserved && typeof MutationObserver !== "undefined") {
            aw.dataset.takafujiAchVisObserved = "1";
            new MutationObserver(syncAchButton).observe(aw, {attributes: true, attributeFilter: ["style", "class"]});
        }

        const closeBtn = document.getElementById("achclose");
        if (closeBtn && closeBtn.textContent.trim() !== "✕") closeBtn.textContent = "✕";

        const headerEl = document.getElementById("achwindowheader");

        if (headerEl) {
            Array.from(headerEl.childNodes).forEach(function (node) {
                if (node.nodeType === 3 && /Achievement/i.test(node.nodeValue || "")) {
                    if (node.nodeValue.trim() !== "Milestone") node.nodeValue = " Milestone";
                }
            });
        }

        if (aw && !aw.querySelector(".tk-milestone-tabs")) {
            const tabs      = document.createElement("div");
            tabs.className  = "tk-milestone-tabs";

            [{id: "achievements", label: "Achievements"}, {id: "endings", label: "Endings"}].forEach(function (def) {
                const btn       = document.createElement("button");
                btn.type        = "button";
                btn.className   = "tk-milestone-tab";
                btn.dataset.tab = def.id;
                btn.textContent = def.label;

                btn.addEventListener("click", function (ev) {
                    ev.preventDefault();

                    activeMilestoneTab = def.id;
                    renderTakafujiMilestone();
                });

                tabs.appendChild(btn);
            });

            const contentEl = document.getElementById("achcontent");

            if      (contentEl  && contentEl    .parentNode === aw) aw.insertBefore(tabs, contentEl);
            else if (headerEl   && headerEl     .parentNode === aw) headerEl.insertAdjacentElement("afterend", tabs);
        }

        bindClampedFloatingDrag (aw, headerEl);
        syncMilestoneTabsUI     ();
        syncAchButton           ();
    }

    function openTakafujiAchievements() {
        const aw = document.getElementById("achwindow");
        if (!aw) return;

        patchAchievementsWindow     ();
        renderTakafujiAchievements  ();

        aw.style.display = "block";

        centerFloatingWindowOnce    (aw, 680, 420);
        syncAchButton               ();
    }

    function closeTakafujiAchievements() {
        const aw = document.getElementById("achwindow");
        if (aw) aw.style.display = "none";

        syncAchButton();
    }

    function toggleAchievementsWindow() {
        const aw        = document.getElementById("achwindow");
        const isOpen    = Boolean(aw && aw.style.display !== "none" && getComputedStyle(aw).display !== "none");

        if (isOpen) closeTakafujiAchievements   ();
        else        openTakafujiAchievements    ();
    }

    function showTakafujiToast(opts) {
        if (typeof document === "undefined" || !document.body) return;
        let stack = document.getElementById("tk-ach-toast-stack");

        if (!stack) {
            stack           = document.createElement("div");
            stack.id        = "tk-ach-toast-stack";
            stack.className = "tk-ach-toast-stack";

            document.body.appendChild(stack);
        }

        const toast         = document.createElement("div");
        toast.className     = "tk-ach-toast";
        const iconWrap      = document.createElement("div");
        iconWrap.className  = "tk-ach-icon";

        function mountFallback() {
            iconWrap.innerHTML  = "";
            const glyph         = document.createElement("span");
            glyph.className     = "tk-ach-icon-fallback";

            if (opts && opts.iconHtml)  glyph.innerHTML     = opts.iconHtml;
            else                        glyph.textContent   = (opts && opts.iconGlyph) || "★";

            iconWrap.appendChild(glyph);
        }

        if (opts && opts.image) {
            const img   = document.createElement("img");
            img.src     = opts.image;
            img.alt     = opts.title || "";
            img.onerror = mountFallback;

            iconWrap.appendChild(img);
        } else mountFallback();

        const body          = document.createElement("div");
        body.className      = "tk-ach-body";
        const kicker        = document.createElement("div");
        kicker.className    = "tk-ach-toast-kicker";
        kicker.textContent  = (opts && opts.kicker) || "";
        const title         = document.createElement("div");
        title.className     = "tk-ach-title";
        title.textContent   = (opts && opts.title) || "";
        const desc          = document.createElement("div");
        desc.className      = "tk-ach-desc";
        desc.textContent    = (opts && opts.desc) || "";

        if (kicker  .textContent) body.appendChild(kicker);
        if (title   .textContent) body.appendChild(title);
        if (desc    .textContent) body.appendChild(desc);

        toast   .appendChild(iconWrap);
        toast   .appendChild(body);
        stack   .appendChild(toast);

        requestAnimationFrame(function () {toast.classList.add("is-visible")});

        setTimeout(function () {
            toast.classList.remove("is-visible");
            setTimeout(function () {toast.remove()}, 260);
        }, (opts && opts.durationMs) || 4800);
    }

    function showTakafujiAchToast(achName, achData) {showTakafujiToast({
        kicker      : "Achievement Unlocked",
        title       : achName,
        desc        : (achData && achData.description) || "",
        image       : achData && achData.image,
        iconGlyph   : "★",
        durationMs  : 4800
    })}

    function getTakafujiModLink() {
        try {
            const url       = new URL(window.location.href);
            const modName   = (typeof getCurrentModName === "function" && getCurrentModName()) || window.modBeingPlayed || url.searchParams.get("modName");

            if (modName) url.searchParams.set("modName", modName);
            return url.toString();
        } catch (e) {return window.location.href}
    }

    function copyTakafujiModLink() {
        const link      = getTakafujiModLink();
        const linkSvg   = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';

        function notifyResult(ok) {showTakafujiToast({
            kicker      : ok ? "Link Copied" : "Copy Failed",
            title       : "Takafuji Campaign Trail",
            desc        : ok ? "Link copied to clipboard" : "Could not copy link to clipboard",
            iconHtml    : linkSvg,
            durationMs  : 3600
        })}

        function fallbackCopy() {try {
            const ta = document.createElement("textarea");
            ta.value = link;

            ta.setAttribute("readonly", "");

            ta.style.position   = "fixed";
            ta.style.opacity    = "0";

            document.body.appendChild(ta);
            ta.select();

            const ok = document.execCommand("copy");

            ta.remove       ();
            notifyResult    (Boolean(ok));
        } catch (e) {notifyResult(false)}}

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(link).then(function () {notifyResult(true)}, fallbackCopy);
        } else fallbackCopy();
    }

    if (typeof window !== "undefined") window.takafujiCopyModLink = copyTakafujiModLink;

    function patchCopyLinkButton() {
        const btn = document.getElementById("copyLinkButton");
        if (!btn) return;

        if (btn.textContent.trim() !== "Copy")  btn.textContent = "Copy";
        if (btn.hasAttribute("onclick"))        btn.removeAttribute("onclick");
        if (btn.dataset.takafujiCopyMoved)      return;

        btn.dataset.takafujiCopyMoved = "1";

        const footer    = document.querySelector        (".footer");
        const achBtn    = document.getElementById       ("achButton");
        const hr        = footer ? footer.querySelector (":scope > hr") : null;

        if (footer && btn.parentElement === footer) {
            if      (achBtn     && achBtn.parentElement === footer  && btn.nextElementSibling !== achBtn)   footer.insertBefore(btn, achBtn);
            else if (!achBtn    && hr                               && btn.nextElementSibling !== hr)       footer.insertBefore(btn, hr);
        }
    }

    if (typeof document !== "undefined" && !document._takafujiCopyLinkBound) {
        document._takafujiCopyLinkBound = true;

        document.addEventListener("click", function (ev) {
            const btn = ev.target && ev.target.closest ? ev.target.closest("#copyLinkButton") : null;
            if (!btn) return;

            ev.preventDefault           ();
            ev.stopImmediatePropagation ();
            ev.stopPropagation          ();
            copyTakafujiModLink         ();
        }, true);
    }

    function unlockTakafujiAchievement(achName) {
        const achMap    = getTakafujiAchievements();
        const achData   = achMap[achName];

        if (!achData)                                   return;
        if (isTakafujiAchUnlocked(achName, achData))    return;

        const modName   = (typeof getCurrentModName === "function" && getCurrentModName()) || window.modBeingPlayed || "2010TK";
        const key       = modName + ":" + achName;
        const record    = Object.assign({}, achData, {modName: modName, achName: achName});

        try {
            const raw       = localStorage.getItem("unlockedAch");
            const stored    = raw ? JSON.parse(raw) : {};
            stored[key]     = record;

            localStorage.setItem("unlockedAch", JSON.stringify(stored));
        } catch (e) {}

        try {if (typeof window.unlockedAch === "object" && window.unlockedAch !== null) window.unlockedAch[key] = record} catch (e) {}

        renderTakafujiAchievements  ();
        showTakafujiAchToast        (achName, achData);
        playTakafujiStinger         ();
    }

    if (typeof window !== "undefined") {
        window.openAchievements             = openTakafujiAchievements;
        window.closeAchievements            = closeTakafujiAchievements;
        window.addAllAchievements           = renderTakafujiAchievements;
        window.takafujiUnlockAchievement    = unlockTakafujiAchievement;
        window.unlockAchievement            = unlockTakafujiAchievement;
    }

    if (typeof window !== "undefined") {
        window.syncVariableChangesButton = function () {
            const button = document.getElementById("variableChangesButton");
            if (!button) return;

            const isEnabled = typeof variableChanges !== "undefined" && Boolean(variableChanges.enabled);

            button.setAttribute("aria-pressed", String(isEnabled));
            button.textContent = "Variables";
        };
    }

    window.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;

        const tgt = ev.target;
        if (tgt && (tgt.tagName === "INPUT" || tgt.tagName === "TEXTAREA" || (tgt.closest && tgt.closest("#takafuji_music_player")))) return;

        if (ev.key === "ArrowLeft" && document.querySelector("#question_form")) {
            ev.stopImmediatePropagation ();
            ev.stopPropagation          ();

            return;
        }

        if (document.querySelector(".final_menu_button, #results_container, #final_results_description")) {
            ev.stopImmediatePropagation ();
            ev.stopPropagation          ();
        }
    }, true);

    function patchBenefitCheckerWindow() {
        const bw = document.getElementById("benefitwindow");

        if (bw && !bw.dataset.takafujiBenefitVisObserved && typeof MutationObserver !== "undefined") {
            bw.dataset.takafujiBenefitVisObserved = "1";
            new MutationObserver(syncBenefitButton).observe(bw, {attributes: true, attributeFilter: ["style", "class"]});
        }

        syncBenefitButton();

        const closeBtn = document.getElementById("benefitclose");
        if (closeBtn && closeBtn.textContent.trim() !== "✕") closeBtn.textContent = "✕";

        const headerEl = document.getElementById("benefitwindowheader");

        if (headerEl) {
            bindClampedFloatingDrag(bw, headerEl);

            Array.from(headerEl.childNodes).forEach(function (node) {
                if (node.nodeType === 3 && /Benefit/i.test(node.nodeValue || "")) {
                    if (node.nodeValue.trim() !== "Benefits") node.nodeValue = " Benefits";
                }
            });
        }

        const contentEl = document.getElementById("benefitcontent");
        if (!contentEl) return;

        let patchingBenefit = false;

        function formatBenefitContent() {
            if (patchingBenefit) return;
            patchingBenefit = true;

            try {
                Array.from(contentEl.childNodes).forEach(function (node) {
                    if      (node.nodeType === 3 && /Benefit Checker code/i.test(node.nodeValue || "")) node.remove();
                    else if (node.nodeType === 1 && node.tagName === "BR")                              node.remove();
                });

                contentEl.querySelectorAll("p").forEach(function (p) {
                    let html = p.innerHTML;

                    html = html.replace(/(<b>Answer:\s*<\/b>)'([\s\S]*?)'(?=<br\s*\/?>|$)/i, "$1$2");
                    html = html.replace(/Feedback:\s*<b>([\s\S]*?)<\/b>/gi, "<b>Feedback: </b>$1");
                    html = html.replace(/(^|<br\s*\/?>)\s*Feedback:\s*(?=<br\s*\/?>|$)/gi, "$1<b>Feedback: </b>");
                    html = html.replace(/(<br\s*\/?>\s*){2,}/gi, "<br>");
                    html = html.replace(/(<br\s*\/?>\s*)+$/gi, "");

                    if (p.innerHTML !== html) p.innerHTML = html;
                });
            } finally {patchingBenefit = false}
        }

        if (!contentEl.dataset.takafujiBenefitObserved && typeof MutationObserver !== "undefined") {
            contentEl.dataset.takafujiBenefitObserved = "1";
            new MutationObserver(formatBenefitContent).observe(contentEl, {childList: true, subtree: true, characterData: true});
        }

        formatBenefitContent();
    }

    function patchConsoleWindow(container) {
        if (!container) return;

        container.classList.remove("minimized");
        const header = container.querySelector(".terminal-header");

        if (header && !header.dataset.takafujiPatched) {
            header.dataset.takafujiPatched  = "1";
            header.innerHTML                = "";

            const closeBtn          = document.createElement("button");
            closeBtn.type           = "button";
            closeBtn.className      = "terminal-close";
            closeBtn.textContent    = "✕";

            closeBtn.addEventListener("click", function (ev) {
                ev.stopPropagation();

                container.style.display = "none";
                syncConsoleButton();
            });

            header.appendChild(closeBtn);
            header.appendChild(document.createTextNode("Console"));
        }

        bindClampedFloatingDrag(container, header);

        const submitBtn = container.querySelector(".terminal-footer .submit-button");
        if (submitBtn && submitBtn.textContent.trim() !== "▶") submitBtn.textContent = "▶";

        const body = container.querySelector(".terminal-body");

        if (body && !body.dataset.takafujiTextPatched) {
            body.dataset.takafujiTextPatched = "1";

            const helpLines = [
                "global Oojima Yuuki; 0.05 # Boosts Yuuki globally by 0.05",
                "precinct Satsuki; TR; 0.02 # Boosts Satsuki in the Treasury HQ by 0.02",
                "optrng on # Toggles optimal RNG rolls",
                "answerhints on # Toggles color-coded answer hints",
                "sortanswers on # Sorts answers from best to worst",
                "reset # Resets all cheats",
            ];

            body.innerHTML = "";

            helpLines.forEach(function (text) {
                const line              = document.createElement("div");
                line.textContent        = text;
                line.style.color        = "#aaa";
                line.style.whiteSpace   = "pre-wrap";

                body.appendChild(line);
            });
        }

        if (body && !body.dataset.takafujiBodyObserved && typeof MutationObserver !== "undefined") {
            body.dataset.takafujiBodyObserved = "1";

            new MutationObserver(function (mutations) {
                let touched = false;

                for (let i = 0; i < mutations.length; i++) {
                    const added = mutations[i].addedNodes;

                    for (let j = 0; j < added.length; j++) {
                        const node = added[j];
                        if (!node || node.nodeType !== 1) continue;

                        const raw = node.textContent || "";

                        if (raw.startsWith("> ")) {
                            node.textContent        = "▶ " + raw.slice(2);
                            node.style.marginTop    = "1em";
                            touched                 = true;

                            const cmd   = raw.slice(2).trim();
                            const mh    = cmd.match(/^answerhints\s+(on|off)\b/i);
                            const ms    = cmd.match(/^sortanswers\s+(on|off)\b/i);

                            if (mh) {
                                takafujiAnswerHintsEnabled = mh[1].toLowerCase() === "on";
                                applyTakafujiQuestionCheats();
                            } else if (ms) {
                                takafujiSortAnswersEnabled = ms[1].toLowerCase() === "on";
                                applyTakafujiQuestionCheats();
                            } else if (/^reset\b/i.test(cmd)) {
                                takafujiAnswerHintsEnabled = false;
                                takafujiSortAnswersEnabled = false;

                                applyTakafujiQuestionCheats();
                            }
                        } else if (/Turned answer hints on/i.test(raw)) {
                            takafujiAnswerHintsEnabled = true;
                            applyTakafujiQuestionCheats();
                        } else if (/Turned answer hints off/i.test(raw)) {
                            takafujiAnswerHintsEnabled = false;
                            applyTakafujiQuestionCheats();
                        } else if (/Turned on answer sorting/i.test(raw)) {
                            takafujiSortAnswersEnabled = true;
                            applyTakafujiQuestionCheats();
                        } else if (/Turned off answer sorting/i.test(raw)) {
                            takafujiSortAnswersEnabled = false;
                            applyTakafujiQuestionCheats();
                        }
                    }
                }

                if (touched) body.scrollTop = body.scrollHeight;
            }).observe(body, {childList: true});
        }

        if (body && !body.dataset.takafujiHeightLocked) {
            requestAnimationFrame(function () {
                if (body.dataset.takafujiHeightLocked) return;
                const h = body.scrollHeight;

                if (h > 0) {
                    body.dataset.takafujiHeightLocked = "1";

                    body.style.setProperty("height",        h + "px", "important");
                    body.style.setProperty("max-height",    h + "px", "important");
                }
            });
        }

        if (!container.dataset.takafujiTermVisObserved && typeof MutationObserver !== "undefined") {
            container.dataset.takafujiTermVisObserved = "1";
            new MutationObserver(syncConsoleButton).observe(container, {attributes: true, attributeFilter: ["style", "class"]});
        }

        syncConsoleButton           ();
        centerFloatingWindowOnce    (container, 520, 320);

        window.toggleCampaignTerminal = function () {
            const isHidden          = container.style.display === "none";
            container.style.display = isHidden ? "flex" : "none";

            container.classList.remove("minimized");

            if (isHidden) centerFloatingWindowOnce(container, 520, 320);
            syncConsoleButton();

            return isHidden;
        };
    }

    let takafujiAnswerHintsEnabled      = false;
    let takafujiSortAnswersEnabled      = false;
    let takafujiCheatsMutating          = false;
    let takafujiReachedFirstQuestion    = false;
    let takafujiCoverageWasActive       = false;

    function closeTakafujiFloatingWindows() {
        const bw = document.getElementById("benefitwindow");

        if (bw && bw.style.display !== "none") {
            if (typeof hideBenefitChecker === "function")   hideBenefitChecker();
            else                                            bw.style.display = "none";
        }

        const term = document.querySelector(".terminal-container");
        if (term && term.style.display !== "none") term.style.display = "none";

        syncBenefitButton();
        syncConsoleButton();
    }

    function syncCheatAvailability() {
        const cheatToggleBtn = document.getElementById("takafujiCheatToggle");
        if (!cheatToggleBtn) return;

        const isCoverageActive  = (typeof takafujiState !== "undefined" && takafujiState && Boolean(takafujiState.primaryActive)) || Boolean(document.querySelector("#takafuji_tv_broadcast, #election_night_window, #election_night_buttons, #final_result_button, #main_content_area.takafuji-election-night"));
        const isEndingScreen    = Boolean(document.querySelector("#results_container, #final_results_description, #play_again_button, .final_menu_button, .takafuji-end-nav"));

        if (isCoverageActive && !takafujiCoverageWasActive) closeTakafujiFloatingWindows();
        takafujiCoverageWasActive = isCoverageActive;

        if      (isCoverageActive || isEndingScreen)                                                            takafujiReachedFirstQuestion = false;
        else if (document.querySelector("#question_form"))                                                      takafujiReachedFirstQuestion = true;
        else if (document.querySelector("#inner_window_1, #inner_window_2, #inner_window_3, #inner_window_4"))  takafujiReachedFirstQuestion = false;

        if (!takafujiReachedFirstQuestion && cheatToggleBtn.getAttribute("aria-pressed") === "true") {
            cheatToggleBtn.setAttribute("aria-pressed", "false");

            const footer    = document.querySelector(".footer");
            const hr        = footer ? footer.querySelector(":scope > hr") : null;
            const cheatBar  = document.getElementById("takafujiCheatBar");

            if (hr)         hr          .classList.remove("is-open");
            if (cheatBar)   cheatBar    .classList.remove("is-open");
        }

        cheatToggleBtn.disabled = !takafujiReachedFirstQuestion;
    }

    if (typeof window !== "undefined") window.takafujiSyncCheatAvailability = syncCheatAvailability;

    function lerpHintRgb(n) {
        const clamped = Math.max(0, Math.min(1, n));
        let r, g, b;

        if (clamped < 0.5) {
            const t = clamped * 2;

            r = Math.round(192 + (201 - 192) * t);
            g = Math.round(68  + (138 - 68)  * t);
            b = Math.round(68  + (28  - 68)  * t);
        } else {
            const t = (clamped - 0.5) * 2;

            r = Math.round(201 + (42  - 201) * t);
            g = Math.round(138 + (148 - 138) * t);
            b = Math.round(28  + (88  - 28)  * t);
        }

        return [r, g, b];
    }

    function scoreAnswerLive(aPk) {
        const ct = typeof campaignTrail_temp !== "undefined" ? campaignTrail_temp : null;
        if (!ct) return 0;

        const candId    = ct.candidate_id;
        const states    = ct.states_json || [];
        const statePop  = new Map();
        let totalPop    = 0;

        for (let i = 0; i < states.length; i++) {
            const pop = Number(states[i].fields.popular_votes) || 1;
            statePop.set(states[i].pk, pop);
            totalPop += pop;
        }

        const candIssues = new Map();
        (ct.candidate_issue_score_json || []).forEach(function (item) {if (item.fields.candidate == candId) candIssues.set(item.fields.issue, Number(item.fields.issue_score) || 0)});

        let score = 0;

        (ct.answer_score_issue_json || []).forEach(function (item) {
            if (Number(item.fields.answer) !== aPk) return;

            const issId     = item.fields.issue;
            const ansScore  = Number(item.fields.issue_score)       || 0;
            const imp       = Number(item.fields.issue_importance)  || 1;
            const baseScore = candIssues.has(issId) ? candIssues.get(issId) : 0;

            (ct.state_issue_score_json || []).forEach(function (sis) {
                if (sis.fields.issue !== issId) return;

                const stScore   = Number(sis.fields.state_issue_score)  || 0;
                const w         = Number(sis.fields.weight)             || 1;
                const pop       = statePop.get(sis.fields.state)        || 1;

                score += pop * w * imp * (Math.abs(stScore - baseScore) - Math.abs(stScore - ansScore));
            });
        });

        (ct.answer_score_global_json || []).forEach(function (item) {
            if (Number(item.fields.answer) !== aPk)                                 return;
            if (item.fields.candidate != null && item.fields.candidate != candId)   return;

            const mult  =   Number(item.fields.global_multiplier) || 0;
            score       +=  (item.fields.affected_candidate == candId ? 1 : -0.5) * mult * totalPop * 10;
        });

        (ct.answer_score_state_json || []).forEach(function (item) {
            if (Number(item.fields.answer) !== aPk)                                 return;
            if (item.fields.candidate != null && item.fields.candidate != candId)   return;

            const mult  =   Number(item.fields.state_multiplier)    || 0;
            const pop   =   statePop.get(item.fields.state)         || 1;
            score       +=  (item.fields.affected_candidate == candId ? 1 : -0.5) * mult * pop * 10;
        });

        return score;
    }

    const takafujiAnswerOrderCache = new Map();

    function getAnswerLabel(inp) {
        if (inp.nextElementSibling && inp.nextElementSibling.tagName === "LABEL") return inp.nextElementSibling;
        return inp.id ? document.querySelector('#question_form label[for="' + CSS.escape(inp.id) + '"]') : null;
    }

    function applyTakafujiQuestionCheats() {
        const form = document.querySelector("#question_form form");

        if (!form) {
            if (takafujiAnswerOrderCache.size && document.querySelector("#election_id_button, #candidate_id_button, #running_mate_id_button, #game_start, #play_again_button")) {
                takafujiAnswerOrderCache.clear();
            }

            return;
        }

        const inputs = Array.from(form.querySelectorAll("input[name='game_answers']"));
        if (!inputs.length) return;

        const qKey = inputs.map(function (inp) {return Number(inp.value)}).sort(function (a, b) {return a - b}).join(",");
        if (!takafujiAnswerOrderCache.has(qKey)) takafujiAnswerOrderCache.set(qKey, inputs.map(function (inp) {return Number(inp.value)}));

        const savedOrder        = takafujiAnswerOrderCache.get(qKey);
        takafujiCheatsMutating  = true;

        try {
            const items = inputs.map(function (inp, idx) {
                const label     = getAnswerLabel(inp);
                const br        = label && label.nextElementSibling && label.nextElementSibling.tagName === "BR" ? label.nextElementSibling : null;
                const aPk       = Number(inp.value);
                const savedIdx  = savedOrder.indexOf(aPk);

                return {
                    inp     : inp,
                    label   : label,
                    br      : br,
                    aPk     : aPk,
                    origIdx : savedIdx !== -1 ? savedIdx : idx,
                    score   : scoreAnswerLive(aPk),
                };
            });

            if (takafujiSortAnswersEnabled) {
                const sorted = items.slice().sort(function (a, b) {
                    if (Math.abs(b.score - a.score) > 1e-6) return b.score - a.score;
                    return a.origIdx - b.origIdx;
                });

                let needsReorder = false;

                for (let i = 0; i < sorted.length; i++) {
                    if (sorted[i].inp !== inputs[i]) {
                        needsReorder = true;
                        break;
                    }
                }

                if (needsReorder) {
                    const checkedInp = form.querySelector("input[name='game_answers']:checked");

                    sorted.forEach(function (it) {
                        form.appendChild(it.inp);

                        if (it.label)   form.appendChild(it.label);
                        if (it.br)      form.appendChild(it.br);
                    });

                    if (checkedInp) checkedInp.checked = true;
                }
            } else {
                const restored = items.slice().sort(function (a, b) {return a.origIdx - b.origIdx});
                let needsRestore = false;

                for (let i = 0; i < restored.length; i++) {
                    if (restored[i].inp !== inputs[i]) {
                        needsRestore = true;
                        break;
                    }
                }

                if (needsRestore) {
                    const checkedInp = form.querySelector("input[name='game_answers']:checked");

                    restored.forEach(function (it) {
                        form.appendChild(it.inp);

                        if (it.label)   form.appendChild(it.label);
                        if (it.br)      form.appendChild(it.br);
                    });

                    if (checkedInp) checkedInp.checked = true;
                }
            }

            if (!takafujiAnswerHintsEnabled) {
                items.forEach(function (it) {
                    [it.inp, it.label].forEach(function (el) {
                        if (!el) return;
                        el.classList.remove("takafuji-answer-hint");

                        el.style.removeProperty("--tk-hint-color");
                        el.style.removeProperty("--tk-hint-ring");
                        el.style.removeProperty("--tk-hint-bg");
                        el.style.removeProperty("--tk-hint-bg-hover");
                        el.style.removeProperty("--tk-hint-bg-active");
                    });

                    if (it.inp)     it.inp      .removeAttribute("title");
                    if (it.label)   it.label    .removeAttribute("title");
                });

                return;
            }

            let minScore = Infinity;
            let maxScore = -Infinity;

            items.forEach(function (it) {
                if (it.score < minScore) minScore = it.score;
                if (it.score > maxScore) maxScore = it.score;
            });

            const range = maxScore - minScore;

            items.forEach(function (it) {
                const norm      = range > 1e-6 ? (it.score - minScore) / range : 0.5;
                const rgb       = lerpHintRgb(norm);
                const rgbStr    = rgb[0] + ", " + rgb[1] + ", " + rgb[2];
                const solid     = "rgb(" + rgbStr + ")";
                const ring      = "rgba(" + rgbStr + ", 0.24)";
                const bg        = "rgba(" + rgbStr + ", 0.11)";
                const bgHover   = "rgba(" + rgbStr + ", 0.18)";
                const bgActive  = "rgba(" + rgbStr + ", 0.24)";

                [it.inp, it.label].forEach(function (el) {
                    if (!el) return;
                    el.classList.add("takafuji-answer-hint");

                    el.style.setProperty("--tk-hint-color",     solid);
                    el.style.setProperty("--tk-hint-ring",      ring);
                    el.style.setProperty("--tk-hint-bg",        bg);
                    el.style.setProperty("--tk-hint-bg-hover",  bgHover);
                    el.style.setProperty("--tk-hint-bg-active", bgActive);

                    el.removeAttribute("title");
                });
            });
        } finally {takafujiCheatsMutating = false}
    }

    if (typeof MutationObserver !== "undefined") {
        const gw = document.getElementById("game_window");

        if (gw) {
            let cheatRaf = false;

            new MutationObserver(function () {
                syncCheatAvailability();

                if (takafujiCheatsMutating || cheatRaf) return;

                const hasQForm  = Boolean(document.querySelector("#question_form form"));
                const hasReset  = takafujiAnswerOrderCache.size > 0 && Boolean(document.querySelector("#election_id_button, #candidate_id_button, #running_mate_id_button, #game_start, #play_again_button"));

                if (!hasQForm && !hasReset && !takafujiAnswerHintsEnabled && !takafujiSortAnswersEnabled) return;
                cheatRaf = true;

                requestAnimationFrame(function () {
                    cheatRaf = false;
                    applyTakafujiQuestionCheats();
                });
            }).observe(gw, {childList: true, subtree: true, attributes: true, attributeFilter: ["title"]});
        }
    }

    function toggleConsoleWindow() {
        let term = document.querySelector(".terminal-container");

        if (!term) {
            if (typeof useConsoleCheats === "function") useConsoleCheats();
            term = document.querySelector(".terminal-container");

            if (term) {
                term.style.display = "flex";
                patchConsoleWindow(term);
            }

            syncConsoleButton();
            return;
        }

        const isHidden      = term.style.display === "none";
        term.style.display  = isHidden ? "flex" : "none";

        patchConsoleWindow  (term);
        syncConsoleButton   ();
    }

    function patchFooterAndCredits() {
        const footer = document.querySelector(".footer");

        if (footer && !footer.dataset.takafujiFooterPatched) {
            footer.dataset.takafujiFooterPatched = "1";
            footer.querySelectorAll(":scope > h4").forEach(function (h4) {if (/theme picker/i.test((h4.textContent || "").trim())) h4.remove()});

            const themePicker = document.getElementById("theme_picker");
            if (themePicker) themePicker.remove();

            const customThemeBtn = document.getElementById("custom_theme_button_container");
            if (customThemeBtn) customThemeBtn.remove();

            const goBackBtn = document.getElementById("goBackButton");
            if (goBackBtn) goBackBtn.textContent = "Exit";

            let hr = footer.querySelector(":scope > hr");

            if (!hr) {
                hr = document.createElement("hr");
                footer.appendChild(hr);
            }

            const cheatBar          = document.createElement("div");
            cheatBar.id             = "takafujiCheatBar";
            const benefitBtn        = document.createElement("button");
            benefitBtn.type         = "button";
            benefitBtn.id           = "takafujiBenefitBtn";
            benefitBtn.textContent  = "Benefits";

            benefitBtn.setAttribute("aria-pressed", "false");

            benefitBtn.addEventListener("click", function () {
                const bw = document.getElementById("benefitwindow");

                if (bw && bw.style.display !== "none") {
                    if      (typeof hideBenefitChecker      === "function") hideBenefitChecker();
                    else                                                    bw.style.display = "none";
                } else {
                    if      (typeof activateBenefitCheck    === "function") activateBenefitCheck();
                    else if (bw)                                            bw.style.display = "block";

                    patchBenefitCheckerWindow   ();
                    centerFloatingWindowOnce    (bw, 360, 260);
                }

                syncBenefitButton();
            });

            const consoleBtn        = document.createElement("button");
            consoleBtn.type         = "button";
            consoleBtn.id           = "takafujiConsoleBtn";
            consoleBtn.textContent  = "Console";

            consoleBtn.setAttribute     ("aria-pressed",    "false");
            consoleBtn.addEventListener ("click",           toggleConsoleWindow);

            cheatBar.appendChild(benefitBtn);
            cheatBar.appendChild(consoleBtn);

            let varBtn = document.getElementById("variableChangesButton");

            if (varBtn) {
                varBtn.removeAttribute("style");
                varBtn.textContent = "Variables";
                cheatBar.appendChild(varBtn);
            } else {
                varBtn              = document.createElement("button");
                varBtn.type         = "button";
                varBtn.id           = "variableChangesButton";
                varBtn.textContent  = "Variables";

                varBtn.setAttribute     ("aria-pressed", "false");
                varBtn.addEventListener ("click", function () {if (typeof toggleVariableChanges === "function") toggleVariableChanges()});
                cheatBar.appendChild    (varBtn);
            }

            if (varBtn && !varBtn.dataset.takafujiVarObserved && typeof MutationObserver !== "undefined") {
                varBtn.dataset.takafujiVarObserved = "1";
                new MutationObserver(function () {if (varBtn.textContent.trim() !== "Variables") varBtn.textContent = "Variables"}).observe(varBtn, {childList: true, characterData: true, subtree: true});
            }

            hr.insertAdjacentElement("afterend", cheatBar);

            const cheatToggleBtn        = document.createElement("button");
            cheatToggleBtn.type         = "button";
            cheatToggleBtn.id           = "takafujiCheatToggle";
            cheatToggleBtn.textContent  = "Cheat";

            cheatToggleBtn.setAttribute("aria-pressed", "false");

            cheatToggleBtn.addEventListener("click", function () {
                if (cheatToggleBtn.disabled) return;

                const cheatOn = cheatToggleBtn.getAttribute("aria-pressed") !== "true";
                cheatToggleBtn.setAttribute("aria-pressed", String(cheatOn));

                hr          .classList.toggle("is-open", cheatOn);
                cheatBar    .classList.toggle("is-open", cheatOn);
            });

            const siteCredits   = document.getElementById("site_credits");
            const copyLinkInit  = document.getElementById("copyLinkButton");
            const achBtnInit    = document.getElementById("achButton");

            if (copyLinkInit)   footer.insertBefore(copyLinkInit,   hr);
            if (achBtnInit)     footer.insertBefore(achBtnInit,     hr);

            footer.insertBefore(cheatToggleBtn, hr);
            if (goBackBtn) footer.insertBefore(goBackBtn, hr);

            if (siteCredits) {
                const mobileBtn     = document.getElementById("mobileModeButton");
                const transferBtn   = document.getElementById("dataTransferButton");
                const yearEl        = siteCredits.querySelector("#year");
                const yearText      = (yearEl && yearEl.textContent.trim()) || String(new Date().getFullYear());

                if (mobileBtn)      mobileBtn   .remove();
                if (transferBtn)    transferBtn .remove();

                const icDiscord = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.68 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.9.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/></svg>';
                const icGithub  = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.56 2.56 0 0 1 .76-1.61c-2.67-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.31 4.31 0 0 1 .12-3.18s1.01-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23a4.31 4.31 0 0 1 .12 3.18 4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.63-5.48 5.92a2.87 2.87 0 0 1 .82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5z"/></svg>';
                const icWeb     = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
                const icImage   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';

                const TAKAFUJI_CREDITS_ASSISTANCE_TIP = "Gemini assisted with the custom UI/CYOA code and ESL copy-editing. All scenario design, branching, Takafuji lore, and initial drafts were created by @Frittutisna.";
                function escapeAttr(s) {return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}

                siteCredits.innerHTML =
                    '<p class="tk-credits-mod">Made by @Frittutisna with <span class="mytooltip tk-credits-tip" data-tip="' + escapeAttr(TAKAFUJI_CREDITS_ASSISTANCE_TIP) + '">coding<br class="tk-credits-mob-br"> and English assistance</span> by Gemini</p>' +
                    '<p class="tk-credits-source">Based on Love, Election and Chocolate by Sprite @ 2010</p>' +
                    '<div class="tk-credits-row">' +
                        '<a class="tk-credits-item" href="https://discord.gg/cqgVSNRKDP" target="_blank" rel="noopener noreferrer">'        + icDiscord + '<span>CTS</span></a>' +
                        '<a class="tk-credits-item" href="https://discord.gg/thecampaigntrail" target="_blank" rel="noopener noreferrer">'  + icDiscord + '<span>TCT</span></a>' +
                        '<a class="tk-credits-item" href="https://github.com/campaign-trail-showcase/campaign-trail-showcase.github.io/blob/main/How%20Tos/How%20to%20Get%20Your%20Mod%20in%20The%20Showcase.md" target="_blank" rel="noopener noreferrer" title="How to Get Your Mod in the Showcase">' + icGithub + '<span>Mod Submission</span></a>' +
                        '<span class="tk-credits-mob-break" aria-hidden="true"></span>' +
                        '<a class="tk-credits-item" href="https://www.newcampaigntrail.com/campaign-trail/index.html" target="_blank" rel="noopener noreferrer" title="Fork of NCT by Decstar and NCT Staff">'  + icWeb + '<span>NCT</span></a>' +
                        '<a class="tk-credits-item" href="https://www.americanhistoryusa.com" target="_blank" rel="noopener noreferrer" title="Original site by Dan Bryan © 2012-' + yearText + '">'            + icWeb + '<span>Dan Bryan</span></a>' +
                        '<span class="tk-credits-item" title="DBA award images by cherrymeringue">' + icImage + '<span>cherrymeringue</span></span>' +
                    '</div>';

                siteCredits.style.display = "";
                footer.insertAdjacentElement("afterend", siteCredits);
            }
        }

        const achBtn = document.getElementById("achButton");
        if (achBtn && achBtn.textContent.trim() !== "Milestone") achBtn.textContent = "Milestone";

        if (achBtn && !achBtn.dataset.takafujiAchBound) {
            achBtn.dataset.takafujiAchBound = "1";

            achBtn.removeAttribute  ("onclick");
            achBtn.setAttribute     ("aria-pressed", "false");
            achBtn.addEventListener ("click", toggleAchievementsWindow);
        }

        const strayTransferBtn = document.getElementById("dataTransferButton");
        if (strayTransferBtn) strayTransferBtn.remove();

        const goBackBtn = document.getElementById("goBackButton");
        if (goBackBtn && goBackBtn.textContent.trim() !== "Exit") goBackBtn.textContent = "Exit";

        if (goBackBtn && !goBackBtn.dataset.takafujiExitBound) {
            goBackBtn.dataset.takafujiExitBound = "1";
            goBackBtn.removeAttribute("onclick");

            goBackBtn.addEventListener("click", function (ev) {
                ev.preventDefault   ();
                ev.stopPropagation  ();

                const gw = document.getElementById("game_window") || document.body;

                if (!gw) {
                    window.location.href = "index.html";
                    return;
                }

                const oldOv     = document.getElementById("exit_mod_overlay");
                const oldWin    = document.getElementById("exit_mod_window");

                if (oldOv)  oldOv   .remove();
                if (oldWin) oldWin  .remove();

                const ct            = typeof campaignTrail_temp !== "undefined" ? campaignTrail_temp : null;
                const advisorUrl    = (ct && ct.election_json && ct.election_json[0] && ct.election_json[0].fields && ct.election_json[0].fields.advisor_url) || "https://raw.githubusercontent.com/Frittutisna/Takafuji/main/Image/Advisor.jpg";
                const ov            = document.createElement("div");
                ov.className        = "overlay";
                ov.id               = "exit_mod_overlay";
                const win           = document.createElement("div");
                win.className       = "overlay_window";
                win.id              = "exit_mod_window";

                win.innerHTML =
                    '<div class="overlay_window_content" id="election_night_content">' +
                        '<h3>Advisor Feedback</h3>' +
                        '<img src="' + advisorUrl + '" width="208" height="128"/>' +
                        '<p>Are you sure you want to exit Takafuji Campaign Trail and return to the mod loader?</p>' +
                    '</div>' +
                    '<div class="overlay_buttons" id="exit_mod_buttons">' +
                        '<button id="confirm_exit_mod_button">Yes</button>' +
                        '<button id="cancel_exit_mod_button">No</button>' +
                    '</div>';

                gw.appendChild(ov);
                gw.appendChild(win);

                const yesBtn    = document.getElementById("confirm_exit_mod_button");
                const noBtn     = document.getElementById("cancel_exit_mod_button");

                if (yesBtn) yesBtn.addEventListener("click", function () {
                    if (typeof window._takafujiMusicCleanup === "function") try {window._takafujiMusicCleanup()} catch (e) {}
                    window.location.href = "index.html";
                });

                if (noBtn)  noBtn.addEventListener("click", function () {
                    ov  .remove();
                    win .remove();
                });
            });
        }

        syncBenefitButton       ();
        syncConsoleButton       ();
        syncAchButton           ();
        syncCheatAvailability   ();
        patchCopyLinkButton     ();

        if (typeof window.syncVariableChangesButton === "function") window.syncVariableChangesButton();

        patchBenefitCheckerWindow   ();
        patchAchievementsWindow     ();

        const term = document.querySelector(".terminal-container");
        if (term) patchConsoleWindow(term);
    }

    if (typeof MutationObserver !== "undefined" && document.body) {
        new MutationObserver(function (mutations) {
            for (let i = 0; i < mutations.length; i++) {
                const added = mutations[i].addedNodes;

                for (let j = 0; j < added.length; j++) {
                    const node = added[j];
                    if (node && node.nodeType === 1 && node.classList && node.classList.contains("terminal-container")) patchConsoleWindow(node);
                }
            }
        }).observe(document.body, {childList: true});

        const footerEl = document.querySelector(".footer");

        if (footerEl && !footerEl.dataset.takafujiCopyObserved) {
            footerEl.dataset.takafujiCopyObserved = "1";

            new MutationObserver(function (mutations) {
                for (let i = 0; i < mutations.length; i++) {
                    const added = mutations[i].addedNodes;

                    for (let j = 0; j < added.length; j++) {
                        const node = added[j];
                        if (node && node.nodeType === 1 && node.id === "copyLinkButton") patchCopyLinkButton();
                    }
                }
            }).observe(footerEl, {childList: true});
        }
    }

    if (typeof document !== "undefined" && !document._takafujiTooltipBound) {
        document._takafujiTooltipBound  = true;
        let activeTooltipTarget         = null;

        function getTooltipPortal() {
            if (!document.body) return null;
            let box = document.getElementById("takafuji_floating_tooltip");

            if (!box) {
                box     = document.createElement("div");
                box.id  = "takafuji_floating_tooltip";

                document.body.appendChild(box);
            }

            return box;
        }

        function hideTooltip() {
            activeTooltipTarget = null;

            const box = document.getElementById("takafuji_floating_tooltip");
            if (box) box.style.display = "none";
        }

        function syncTooltipImageHeight(box) {
            const img   = box.querySelector(".tk-tooltip-img");
            const txtEl = box.querySelector(".tk-tooltip-text");

            if (!img || !txtEl || img.style.display === "none") return;

            if (window.innerWidth <= 768) {
                img.style.height    = "";
                img.style.width     = "";

                return;
            }

            const h = txtEl.getBoundingClientRect().height;

            if (h > 0) {
                img.style.height    = h.toFixed(2) + "px";
                img.style.width     = "auto";
            }
        }

        function positionTooltip(target, box) {
            syncTooltipImageHeight(box);

            const rect      = target.getBoundingClientRect();
            const isMobile  = window.innerWidth <= 768 && !box.classList.contains("is-list");
            const bw        = isMobile ? (window.innerWidth - 24) : (box.offsetWidth || 200);
            const bh        = box.offsetHeight || 80;
            let top         = rect.bottom + 8;

            if (top + bh > window.innerHeight - 12 && rect.top - bh - 8 > 12) top = rect.top - bh - 8;
            top = Math.max(8, Math.min(window.innerHeight - bh - 8, top));

            let left        = isMobile ? 12 : Math.max(12, Math.min(window.innerWidth - bw - 12, rect.left + rect.width / 2 - bw / 2));
            box.style.top   = Math.round(top)   + "px";
            box.style.left  = Math.round(left)  + "px";
        }

        function showTooltipFor(target) {
            if (!target.classList.contains("tk-credits-tip") && !target.classList.contains("tk-end-tip") && !target.classList.contains("tk-stat-tip") && getTakafujiSettings().tooltips === false) {
                hideTooltip();
                return;
            }

            const text      = target.getAttribute("data-tip");
            const title     = target.getAttribute("data-tip-title");
            const imgUrl    = target.getAttribute("data-tip-img");
            const box       = getTooltipPortal();

            if ((!text && !title) || !box) {
                hideTooltip();
                return;
            }

            activeTooltipTarget = target;
            box.textContent     = "";

            box.classList.toggle("has-img", Boolean(imgUrl));
            box.classList.toggle("is-list", Boolean(target.classList.contains("tk-ib-prec") || (text && text.indexOf("\n") !== -1)));

            const bodyEl        = document.createElement("div");
            bodyEl.className    = "tk-tooltip-body";

            if (imgUrl) {
                const img       = document.createElement("img");
                img.className   = "tk-tooltip-img";
                img.alt         = "";
                img.src         = imgUrl;

                img.addEventListener("load", function () {if (activeTooltipTarget === target && box.style.display !== "none") positionTooltip(target, box)});

                img.addEventListener("error", function () {
                    img.style.display = "none";
                    box.classList.remove("has-img");

                    if (activeTooltipTarget === target && box.style.display !== "none") positionTooltip(target, box);
                });

                bodyEl.appendChild(img);
            }

            const txtEl     = document.createElement("div");
            txtEl.className = "tk-tooltip-text";

            if (title) {
                const titleEl       = document.createElement("div");
                titleEl.className   = "tk-tooltip-title";
                titleEl.textContent = title;

                txtEl.appendChild(titleEl);
            }

            if (text) {
                const quoteEl       = document.createElement("div");
                quoteEl.className   = "tk-tooltip-quote";
                quoteEl.textContent = text;

                txtEl.appendChild(quoteEl);
            }

            bodyEl  .appendChild(txtEl);
            box     .appendChild(bodyEl);

            box.style.display = "block";
            positionTooltip(target, box);
        }

        document.addEventListener("mouseover", function (ev) {
            const target = ev.target && ev.target.closest ? ev.target.closest(".mytooltip") : null;

            if (!target) {
                if (activeTooltipTarget) hideTooltip();
                return;
            }

            if (target !== activeTooltipTarget) showTooltipFor(target);
        });

        document.addEventListener("pointermove", function (ev) {
            if (!activeTooltipTarget) return;

            if (!activeTooltipTarget.isConnected) {
                hideTooltip();
                return;
            }

            const target = ev.target && ev.target.closest ? ev.target.closest(".mytooltip") : null;
            if (!target) hideTooltip();
        }, {passive: true});

        document.addEventListener("mouseout", function (ev) {
            if (!activeTooltipTarget) return;

            const next = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest(".mytooltip") : null;
            if (!next) hideTooltip();
        });

        document.addEventListener("pointerdown", function (ev) {
            const target = ev.target && ev.target.closest ? ev.target.closest(".mytooltip") : null;
            if (!target) hideTooltip();
        }, true);

        document.addEventListener("click", function (ev) {
            const target = ev.target && ev.target.closest ? ev.target.closest(".mytooltip") : null;

            if (target) {
                ev.preventDefault   ();
                ev.stopPropagation  ();

                if (activeTooltipTarget === target) hideTooltip     ();
                else                                showTooltipFor  (target);

                return;
            }

            hideTooltip();
        }, true);

        document    .addEventListener("scroll", hideTooltip, true);
        window      .addEventListener("blur",   hideTooltip);

        if (document.documentElement) document.documentElement.addEventListener("mouseleave", hideTooltip);
    }

    patchFooterAndCredits();
})();