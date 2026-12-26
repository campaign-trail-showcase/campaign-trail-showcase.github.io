// Code 1 | - Mudkip 2008 -

campaignTrail_temp.temp_election_list = [
    {
        "id": 9,
        "year": 2008,
        "display_year": "- Mudkip 2008 -",
        "is_premium": 0
    }
];

// necessary so that the right election files are loaded -SM
setInterval(() => {
    const electionSelect = document.getElementById("election_id");
    if (electionSelect) {
        if (electionSelect.value === "9") {
            campaignTrail_temp.code2_id = "2008 Mudkip";
        }
    }
}, 100);

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 9,
        "fields": {
            "year": 2008,
            "summary": "<p>Senators Barack Obama and John McCain face off in a highly contested 2008 election campaign. Held in the midst of the Great Recession and the War on Terror, backlash against the current Bush administration is at an all-time high. Can John McCain walk the tightrope between the Bush administration and those opposed to it, or will Barack Obama lead a wave into the White House?</p>",
            "image_url": "https://i.imgur.com/JwSHJ7U.jpg",
            "advisor_url": "https://i.imgur.com/R8vNWpB.png",
            "has_visits": 1,
            "winning_electoral_vote_number": 270,
            "recommended_reading": "<ul><li><a href=\"https://en.wikipedia.org/wiki/2008_United_States_presidential_election\" target=\"_blank\" rel=\"noopener noreferrer\">Wikipedia entry for the 2008 presidential election</a></li><li><a href=\"https://www.youtube.com/watch?v=3DkqMjfqqPc\" target=\"_blank\" rel=\"noopener noreferrer\">Mudkip 2008 presidential debate</a></li></ul>",
            "no_electoral_majority_image": "https://i.imgur.com/JwSHJ7U.jpg",
            "no_electoral_majority_message": "https://i.imgur.com/JwSHJ7U.jpg"
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 100,
        "fields": {
            "election": 9,
            "first_name": "Left",
            "last_name": "Demokip",
            "party": "Democratic",
            "state": "Hoenn",
            "description": "Mud.",
            "description_as_running_mate": "Mud.",
            "image_url": "https://i.imgur.com/a620423.png",
            "tdPollCard": "off",
            "color_hex": "#428fff",
            "secondary_color_hex": "#428fff",
            "priority": 1,
            "is_active": 1,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 101,
        "fields": {
            "election": 9,
            "first_name": "Right",
            "last_name": "Republikip",
            "party": "Republican",
            "state": "Hoenn",
            "description": "Kip.",
            "description_as_running_mate": "Kip.",
            "image_url": "https://i.imgur.com/wZVTrjL.png",
            "tdPollCard": "off",
            "color_hex": "#ff4242",
            "secondary_color_hex": "#ff4242",
            "priority": 2,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 102,
        "fields": {
            "election": 9,
            "first_name": "Killua",
            "last_name": "Zoldyck",
            "party": "All Day, Every Day",
            "state": "The Republic of Padokea",
            "description": "Killua Zoldyck was raised by a family of assassins to be, well, an assassin. But he met Gon during the Hunter Exam, and now he doesn't want to do that anymore.&nbsp;<div>Nowadays, he hangs around with him, and while not on a quest, he does things like, I don't know, play some niche web-based election game like <i>The Campaign Trail</i>.</div>",
            "description_as_running_mate": "Killua Zoldyck was raised by a family of assassins to be, well, an assassin. But he met Gon during the Hunter Exam, and now he doesn't want to do that anymore.&nbsp;<div>Nowadays, he hangs around with him, and while not on a quest, he does things like, I don't know, play some niche web-based election game like <i>The Campaign Trail</i>.</div>",
            "image_url": "https://i.imgur.com/sunjZxP.png",
            "tdPollCard": "off",
            "color_hex": "#f5f5f5",
            "secondary_color_hex": "#f5f5f5",
            "priority": 3,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 103,
        "fields": {
            "election": 9,
            "first_name": "Gon",
            "last_name": "Freeccs",
            "party": "All Day, Every Day",
            "state": "Whale Island",
            "description": "Gon wanted to become a Hunter because his father was one. And he wanted to find his father. It's just never as easy as it sounds, especially when so many people, himself included, hold him in high respect<div>Anyway, he's hanging out with his best friend, Killua, these days, just going along with him and doing stuff. That includes playing whatever niche games that his friend picks up over the span of a week before moving on to something else.</div>",
            "description_as_running_mate": "Gon wanted to become a Hunter because his father was one. And he wanted to find his father. It's just never as easy as it sounds, especially when so many people, himself included, hold him in high respect<div>Anyway, he's hanging out with his best friend, Killua, these days, just going along with him and doing stuff. That includes playing whatever niche games that his friend picks up over the span of a week before moving on to something else.</div>",
            "image_url": "https://i.imgur.com/2mdfHUC.png",
            "tdPollCard": "off",
            "color_hex": "#43b145",
            "secondary_color_hex": "#43b145",
            "priority": 4,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 104,
        "fields": {
            "election": 9,
            "first_name": "Barack",
            "last_name": "Kipbama",
            "party": "Democratic",
            "state": "Illinois",
            "description": "Barack Kipbama is the Junior Senator from Illinois. His swift political rise began with his keynote speech at the 2004 Democratic National Convention, and concluded with a stunning victory in the primaries, upsetting the frontrunner Hillary Rodham Kipton. Obama presents himself as the face of a new generation, drawing comparisons with John F. Kipnedy.<div><br></div><div>To win, Kipbama must harness his image as a standard bearer of hope and change, having already dazzled crowds at home and around the world. He will have to define his positions on the Iraq War, the Great Recession, and other issues of the time -- playing up his readiness for office without dampening support from moderates with the liberal positions his base expects him to adopt.</div>",
            "description_as_running_mate": "Barack Kipbama is the Junior Senator from Illinois. His swift political rise began with his keynote speech at the 2004 Democratic National Convention, and concluded with a stunning victory in the primaries, upsetting the frontrunner Hillary Rodham Kipton. Obama presents himself as the face of a new generation, drawing comparisons with John F. Kipnedy.<div><br></div><div>To win, Kipbama must harness his image as a standard bearer of hope and change, having already dazzled crowds at home and around the world. He will have to define his positions on the Iraq War, the Great Recession, and other issues of the time -- playing up his readiness for office without dampening support from moderates with the liberal positions his base expects him to adopt.</div>",
            "image_url": "https://i.imgur.com/ZzdVLNl.jpg",
            "tdPollCard": "off",
            "color_hex": "#428fff",
            "secondary_color_hex": "#428fff",
            "priority": 5,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 105,
        "fields": {
            "election": 9,
            "first_name": "John",
            "last_name": "McKip",
            "party": "Republican",
            "state": "Arizona",
            "description": "John S. McKip III is a bona fide war hero, and a Senator from Arizona since 1986. Captured during his service in Vietnam, he endured years of torture at the hands of the NVA. Upon his release, he received a hero’s welcome before entering the political arena as a Republican. He made a bid for the Presidency in 2000, losing an acrimonious primary to Mudge Bush.<div><br></div><div>McCain is known as the “Maverick”, due to his frequent willingness to break with the party on many issues - this can be as much an asset as a liability. He is known for his unorthodox positions on key social issues. To win, McCain can either emphasize his independent streak, or cozy up to the party’s conservative wing. There is also the matter of how closely he should associate himself with Mudge W. Bush to consider - Bush is incredibly unpopular, but straying too far from the administration may hurt you with the base.</div>",
            "description_as_running_mate": "John S. McKip III is a bona fide war hero, and a Senator from Arizona since 1986. Captured during his service in Vietnam, he endured years of torture at the hands of the NVA. Upon his release, he received a hero’s welcome before entering the political arena as a Republican. He made a bid for the Presidency in 2000, losing an acrimonious primary to Mudge Bush.<div><br></div><div>McCain is known as the “Maverick”, due to his frequent willingness to break with the party on many issues - this can be as much an asset as a liability. He is known for his unorthodox positions on key social issues. To win, McCain can either emphasize his independent streak, or cozy up to the party’s conservative wing. There is also the matter of how closely he should associate himself with Mudge W. Bush to consider - Bush is incredibly unpopular, but straying too far from the administration may hurt you with the base.</div>",
            "image_url": "https://i.imgur.com/Cf5iBrL.png",
            "tdPollCard": "off",
            "color_hex": "#ff4242",
            "secondary_color_hex": "#ff4242",
            "priority": 6,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 106,
        "fields": {
            "election": 9,
            "first_name": "Undecided /",
            "last_name": "Others",
            "party": "Independent",
            "state": "Various",
            "description": "",
            "description_as_running_mate": "",
            "image_url": "",
            "tdPollCard": "off",
            "color_hex": "#b99aff",
            "secondary_color_hex": "#b99aff",
            "priority": 7,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 107,
        "fields": {
            "election": 9,
            "first_name": "Joe",
            "last_name": "Kipden",
            "party": "Democratic",
            "state": "Delaware",
            "description": "Joseph R. Kipden Jr. has represented Delaware for six terms in the Senate, fostering a reputation as a bipartisan dealmaker and presiding over the Mudnita Hill hearings as Chairman of the Judiciary Committee.<div><br></div><div>Kipden has made two failed presidential campaigns already; now sitting atop the powerful Foreign Relations Committee, Joe Kipden would add three decades of experience to your ticket and bridge the gaps in your resumé, especially on foreign policy. Kipden is known to occasionally make gaffes which draw media attention; his presence on the stump will be unpredictable.</div>",
            "description_as_running_mate": "Joseph R. Kipden Jr. has represented Delaware for six terms in the Senate, fostering a reputation as a bipartisan dealmaker and presiding over the Mudnita Hill hearings as Chairman of the Judiciary Committee.<div><br></div><div>Kipden has made two failed presidential campaigns already; now sitting atop the powerful Foreign Relations Committee, Joe Kipden would add three decades of experience to your ticket and bridge the gaps in your resumé, especially on foreign policy. Kipden is known to occasionally make gaffes which draw media attention; his presence on the stump will be unpredictable.</div>",
            "image_url": "https://i.imgur.com/eZKSFsO.png",
            "tdPollCard": "off",
            "color_hex": "#428fff",
            "secondary_color_hex": "#428fff",
            "priority": 8,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 108,
        "fields": {
            "election": 9,
            "first_name": "Sarah",
            "last_name": "Kiplin",
            "party": "Republican",
            "state": "Alaska",
            "description": "Sarah Kiplin is the popular first-term Governor of Alaska, recommended by many of your closest advisors as a game changing figure who could generate enthusiasm from conservatives and women voters. In her home state she has shaken up the political landscape, taking on party elders and charting her own course. Her patented brand of ‘straight talk’ and speaking her mind has generated many favorable comparisons to you.<div><br></div><div>Some people in the establishment say Kiplin is a risky choice, known to be a loose cannon, but the enthusiasm she generates from the party base is undeniable. She would make history as the nation’s first woman Vice President, and lock up Alaska, which looks shaky this year. Her youth, especially in comparison to you, could also be an asset in the face of Kipbama’s message of change.</div>",
            "description_as_running_mate": "Sarah Kiplin is the popular first-term Governor of Alaska, recommended by many of your closest advisors as a game changing figure who could generate enthusiasm from conservatives and women voters. In her home state she has shaken up the political landscape, taking on party elders and charting her own course. Her patented brand of ‘straight talk’ and speaking her mind has generated many favorable comparisons to you.<div><br></div><div>Some people in the establishment say Kiplin is a risky choice, known to be a loose cannon, but the enthusiasm she generates from the party base is undeniable. She would make history as the nation’s first woman Vice President, and lock up Alaska, which looks shaky this year. Her youth, especially in comparison to you, could also be an asset in the face of Kipbama’s message of change.</div>",
            "image_url": "https://i.imgur.com/01rTEyw.jpg",
            "tdPollCard": "off",
            "color_hex": "#ff4242",
            "secondary_color_hex": "#ff4242",
            "priority": 9,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 109,
        "fields": {
            "election": 9,
            "first_name": "oh",
            "last_name": "hell nah",
            "party": "All Day, Every Day",
            "state": "i don't even know, man",
            "description": "Epstein",
            "description_as_running_mate": "Epstein",
            "image_url": "https://i.imgur.com/aB1cZ57.png",
            "tdPollCard": "off",
            "color_hex": "#4f4f4f",
            "secondary_color_hex": "#4f4f4f",
            "priority": 10,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 110,
        "fields": {
            "election": 9,
            "first_name": "Shikamaru",
            "last_name": "Nara",
            "party": "Konoha Faction",
            "state": "Konohagakure",
            "description": "Look, guys, a real genius. What a drag.<div>Born into a line of master strategists, Shikamaru enjoys and actively plays tactical games like shogi to keep his mind sharp. But with the advent of the internet in pre-industrial Konohagakure (don't ask how), his father has suggested some web-based tactician games (or what are supposed to be tactician games) to him, such as... <i>The Campaign Trail</i>.</div>",
            "description_as_running_mate": "Look, guys, a real genius. What a drag.<div>Born into a line of master strategists, Shikamaru enjoys and actively plays tactical games like shogi to keep his mind sharp. But with the advent of the internet in pre-industrial Konohagakure (don't ask how), his father has suggested some web-based tactician games (or what are supposed to be tactician games) to him, such as... <i>The Campaign Trail</i>.</div>",
            "image_url": "https://i.imgur.com/wLTJt9G.png",
            "tdPollCard": "off",
            "color_hex": "#4d4d4d",
            "secondary_color_hex": "#4d4d4d",
            "priority": 11,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 111,
        "fields": {
            "election": 9,
            "first_name": "Naruto",
            "last_name": "Uzumaki",
            "party": "Konoha Faction",
            "state": "Konohagakure",
            "description": "Well, wouldn't you believe it?<div>The kind of guy that everybody says they know and like despite being mind-boggling haters for most of his life, Naruto is the character who never let what other people think of him get in the way of becoming Hokage, the highest government position in the land. Despite having insanely high Battle IQ (or maybe just plot armor), he can be quite dumb. That's why he's tagging along with Shikamaru, a real genius.</div>",
            "description_as_running_mate": "Well, wouldn't you believe it?<div>The kind of guy that everybody says they know and like despite being mind-boggling haters for most of his life, Naruto is the character who never let what other people think of him get in the way of becoming Hokage, the highest government position in the land. Despite having insanely high Battle IQ (or maybe just plot armor), he can be quite dumb. That's why he's tagging along with Shikamaru, a real genius.</div>",
            "image_url": "https://i.imgur.com/HWCqIVv.png",
            "tdPollCard": "off",
            "color_hex": "#c9a831",
            "secondary_color_hex": "#c9a831",
            "priority": 12,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 112,
        "fields": {
            "election": 9,
            "first_name": "Pizza:",
            "last_name": "Frozen",
            "party": "Konoha Faction",
            "state": "",
            "description": "Frozen pizza. Who would want that?",
            "description_as_running_mate": "Frozen pizza. Who would want that?",
            "image_url": "",
            "tdPollCard": "off",
            "color_hex": "#6bd9ef",
            "secondary_color_hex": "#6bd9ef",
            "priority": 13,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 113,
        "fields": {
            "election": 9,
            "first_name": "Pizza:",
            "last_name": "Cooked",
            "party": "Konoha Faction",
            "state": "",
            "description": "Cooked pizza, good job.",
            "description_as_running_mate": "Cooked pizza, good job.",
            "image_url": "",
            "tdPollCard": "off",
            "color_hex": "#ebbf1e",
            "secondary_color_hex": "#ebbf1e",
            "priority": 14,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 114,
        "fields": {
            "election": 9,
            "first_name": "Pizza:",
            "last_name": "Crust / Burnt",
            "party": "Konoha Faction",
            "state": "",
            "description": "Hell nah. At least with frozen pizza, you can actually cook it a little more to be cooked.",
            "description_as_running_mate": "Hell nah. At least with frozen pizza, you can actually cook it a little more to be cooked.",
            "image_url": "",
            "tdPollCard": "off",
            "color_hex": "#3a3636",
            "secondary_color_hex": "#3a3636",
            "priority": 15,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 115,
        "fields": {
            "election": 9,
            "first_name": "Pizza:",
            "last_name": "Pepperoni",
            "party": "Konoha Faction",
            "state": "",
            "description": "",
            "description_as_running_mate": "",
            "image_url": "",
            "tdPollCard": "off",
            "color_hex": "#bf1d29",
            "secondary_color_hex": "#bf1d29",
            "priority": 16,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 116,
        "fields": {
            "election": 9,
            "first_name": "Some",
            "last_name": "Ranch",
            "party": "Konoha Faction",
            "state": "",
            "description": "Ranch",
            "description_as_running_mate": "Ranch",
            "image_url": "",
            "tdPollCard": "off",
            "color_hex": "#d4d4d4",
            "secondary_color_hex": "#d4d4d4",
            "priority": 17,
            "is_active": 0,
            "candidate_score": 1,
            "electoral_victory_message": "No custom ending matched this result.",
            "electoral_loss_message": "No custom ending matched this result.",
            "no_electoral_majority_message": "No custom ending matched this result."
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 1,
        "fields": {
            "candidate": 100,
            "running_mate": 100
        }
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 9,
        "candidates": [
            100,
            101
        ]
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 9,
        "candidates": [
            100,
            101
        ]
    }
];

campaignTrail_temp.global_parameter_json = [
    {
        "model": "campaign_trail.global_parameter",
        "pk": 1,
        "fields": {
            "vote_variable": 1.125,
            "max_swing": 0.12,
            "start_point": 0.94,
            "candidate_issue_weight": 10,
            "running_mate_issue_weight": 0,
            "issue_stance_1_max": -0.71,
            "issue_stance_2_max": -0.3,
            "issue_stance_3_max": -0.125,
            "issue_stance_4_max": 0.125,
            "issue_stance_5_max": 0.3,
            "issue_stance_6_max": 0.71,
            "global_variance": 0,
            "state_variance": 0.03,
            "question_count": 37,
            "default_map_color_hex": "#cccccc",
            "no_state_map_color_hex": "#999999"
        }
    }
];

document.getElementById("scenario-ui-achievement-art")?.remove();

// Showcase achievements
campaignTrail_temp.achievements = {
    "Yorknew City": {
        "image": "https://i.imgur.com/7gv53RJ.png",
        "description": "Unlock Secret Ending 1"
    },
    "No More Ramen": {
        "image": "https://i.imgur.com/oQRPXJu.jpeg",
        "description": "Unlock Secret Ending 2"
    }
};

// Keeps the artwork square and aligns the text within each tile.
{
    const achievementStyles = document.createElement("style");
    achievementStyles.id = "scenario-ui-achievement-art";
    achievementStyles.textContent = `
        .achBox:has(
            .achImage[alt="Yorknew City"]:is(
                [src="https://i.imgur.com/7gv53RJ.png"],
                [data-src="https://i.imgur.com/7gv53RJ.png"]
            ),
            .achImage[alt="No More Ramen"]:is(
                [src="https://i.imgur.com/oQRPXJu.jpeg"],
                [data-src="https://i.imgur.com/oQRPXJu.jpeg"]
            )
        ) {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            grid-template-rows: minmax(0, 1fr) auto minmax(0, 1fr);
            gap: 6px;
            width: 150px;
            min-width: 0;
            justify-items: center;

            & > .achImageHolder {
                box-sizing: border-box;
                width: 80%;
                height: auto;
                aspect-ratio: 1;
                margin: 0;
                overflow: hidden;
            }

            & > .achImageHolder > .achImage {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            & > :is(.achTitle, .achText) {
                box-sizing: border-box;
                width: 100%;
                height: auto;
                max-height: none;
                margin: 0;
                align-content: start;
                overflow: auto;
            }
        }
    `;
    document.head.append(achievementStyles);
}

document.getElementById("scenario-ui-campaign-tracker")?.scenarioUiDispose?.();

// Scenario presentation

(function installOpeningPartyPicker(labels){
    const root=document.getElementById("game_window")
    if(!root)return
    root.scenarioUiOpeningPartyPicker?.disconnect()
    if(!Object.keys(labels).length)return
    function update(){
        const selector=root.querySelector("#candidate_id")
        if(!selector?.options||selector.closest(".scenario-ui-ticket-selection"))return
        for(const option of selector.options){
            const label=labels[option.value]
            if(label&&option.textContent!==label)option.textContent=label
        }
        const heading=selector.closest("form")?.querySelector("h3")
        if(heading&&heading.textContent!=="Select a party to play")heading.textContent="Select a party to play"
    }
    const observer=new MutationObserver(update)
    root.scenarioUiOpeningPartyPicker=observer
    observer.observe(root,{childList:true,subtree:true})
    update()
})(
    {}
);

campaignTrail_temp.credits="Mud D. Kip and his undisclosed private editor";

// Showcase scenario card colors
campaignTrail_temp.modBoxTheme = {
    "header_color": "#136294",
    "header_text_color": "#fdb872",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#136294",
    "description_text_color": "#ffc994",
    "main_color": "#3b90bc",
    "secondary_color": "#fafafa",
    "secondary_hover_color": "#ac6b78",
    "scrollbar_color": "#9d5160 #e5d1d5",
    "scrollbar_width": "auto",
    "image_border": "4px solid #111827",
    "ui_text_color": "#273348"
};

document.getElementById("scenario-ui-appearance")?.remove();

// Results and map layout
(function install(game,css,historical,reading){
    const root=document.getElementById("game_window")
    if(!root)return
    const previous=document.getElementById("scenario-ui-results-layout")
    if(previous){previous.textContent=css;return}
    const style=document.createElement("style")
    style.id="scenario-ui-results-layout"
    style.textContent=css
    document.head.append(style)
    const resultsPortrait="#results_container > .person_image"
    root.addEventListener("error",event=>{
        const image=event.target
        if(image.matches?.(resultsPortrait))image.setAttribute("data-scenario-ui-image-failed","")
        if(image.matches?.("#final_results_description [data-scenario-ui-ending-image]"))image.remove()
    },true)
    root.addEventListener("load",event=>{
        if(event.target.matches?.(resultsPortrait))event.target.removeAttribute("data-scenario-ui-image-failed")
    },true)
    function fitElectionMapPanels(){
        const state=root.querySelector("#menu_container #state_result")
        const overall=state?.closest("#menu_container")?.querySelector("#overall_result")
        const list=overall?.querySelector(":scope > ul")
        if(!list||!overall.clientHeight)return
        const px=value=>parseFloat(value)||0
        const panel=getComputedStyle(overall),listStyle=getComputedStyle(list)
        const rect=list.getBoundingClientRect(),last=overall.lastElementChild
        // Leave room for the winning threshold below the scrollable list.
        const reserved=last.getBoundingClientRect().bottom-rect.bottom+px(getComputedStyle(last).marginBottom)
        const inset=listStyle.boxSizing==="border-box"?0:px(listStyle.paddingTop)+px(listStyle.paddingBottom)+px(listStyle.borderTopWidth)+px(listStyle.borderBottomWidth)
        const bottom=overall.getBoundingClientRect().bottom-px(panel.borderBottomWidth)-px(panel.paddingBottom)
        const limit=Math.max(0,Math.floor(bottom-rect.top-reserved-inset))+"px"
        if(list.style.getPropertyValue("--scenario-ui-ev-list-height")!==limit)list.style.setProperty("--scenario-ui-ev-list-height",limit)
        for(const [area,heading] of [[list,overall.firstElementChild],[state,state.firstElementChild]]){
            area.tabIndex=0
            area.setAttribute("role","region")
            area.setAttribute("aria-label",heading?.textContent?.trim()||"Election results")
        }
    }
    window.addEventListener("resize",fitElectionMapPanels)
    function update(){
        fitElectionMapPanels()
        const portrait=root.querySelector(resultsPortrait)
        const override=root.querySelector("#final_results_description [data-scenario-ui-result-portrait]")?.getAttribute("data-scenario-ui-result-portrait")
        if(portrait&&override&&!portrait.hasAttribute("data-scenario-ui-portrait-override")){
            portrait.setAttribute("data-scenario-ui-portrait-override","")
            portrait.removeAttribute("data-scenario-ui-image-failed")
            if(portrait.getAttribute("src")!==override)portrait.setAttribute("src",override)
        }
        const readingPage=root.querySelector("#main_content_area_reading")
        const links=reading+(game.scenarioUiEndingReading||"")
        if(readingPage&&links&&!readingPage.dataset.scenarioUiReading){
            readingPage.dataset.scenarioUiReading="true"
            let list=readingPage.querySelector("#recommended_reading_box")
            if(!list){
                readingPage.querySelector("p")?.remove()
                list=document.createElement("div")
                list.id="recommended_reading_box"
                readingPage.append(list)
            }
            list.innerHTML=links
        }
        if(historical!==null)for(const heading of root.querySelectorAll("#overall_details_container h4")){
            if(heading.textContent.trim()!=="Results - Historical")continue
            const table=heading.nextElementSibling
            if(table?.tagName!=="TABLE"||table.dataset.scenarioUiHistorical)continue
            if(!historical){table.remove();heading.remove();continue}
            const template=document.createElement("template")
            template.innerHTML=historical
            table.dataset.scenarioUiHistorical="true"
            heading.textContent=template.content.querySelector("h4").textContent
            table.replaceChildren(...template.content.querySelector("table").children)
        }
        for(const panel of root.querySelectorAll("#menu_container:has(#state_info) #overall_result > ul,#switchingEst")){
            panel.tabIndex=0
            panel.setAttribute("role","region")
            panel.setAttribute("aria-label",panel.querySelector("h3")?.textContent||(panel.id==="switchingEst"?"Candidate estimates":"Election results"))
        }
        const table=root.querySelector("#overall_vote_statistics .final_results_table")
        if(!table||table.dataset.scenarioUiPrepared)return
        table.dataset.scenarioUiPrepared="true"
        const panel=table.closest("#main_content_area")
        if(panel){
            panel.tabIndex=0
            panel.setAttribute("role","region")
            panel.setAttribute("aria-label","Final election results")
        }
        const rows=Array.from(table.rows).filter(row=>row.cells.length&&!row.querySelector("th"))
        if(rows.length<=5)return
        const extraRows=rows.slice(5)
        const toggle=document.createElement("button")
        toggle.type="button"
        toggle.className="scenario-ui-results-toggle"
        table.id=table.id||"scenario-ui-final-results"
        toggle.setAttribute("aria-controls",table.id)
        let expanded=false
        function showRows(){
            for(const row of extraRows)row.hidden=!expanded
            toggle.textContent=expanded?"Show top 5":"Show all "+rows.length+" candidates"
            toggle.setAttribute("aria-expanded",String(expanded))
        }
        toggle.addEventListener("click",()=>{expanded=!expanded;showRows()})
        showRows()
        table.before(toggle)
    }
    new MutationObserver(update).observe(root,{childList:true,subtree:true})
    update()
})(
    campaignTrail_temp,
    `#game_window #main_content_area:has(.final_results_table) {
    overflow: auto;
    scrollbar-gutter: stable;
}

#game_window #main_content_area:has(.final_results_table) #results_container {
    height: auto;
    padding-bottom: 1em;
}

#game_window #main_content_area:has(.final_results_table) .final_results_table {
    width: calc(100% - 2em);
    max-width: 700px;
}

#game_window #main_content_area:has(.final_results_table) + #map_footer {
    position: static;
    margin-top: .3em;
}

#game_window #final_results_description [data-scenario-ui-ending-content] {
    text-align: left;
}

#game_window #final_results_description [data-scenario-ui-ending-content] > h3 {
    text-align: center;
}

#game_window #menu_container:has(#state_result) #overall_result > ul {
    max-height: var(--scenario-ui-ev-list-height, none);
    overflow-y: auto;
    overscroll-behavior-y: contain;
}

#game_window #menu_container:has(#state_result) #state_result {
    overflow-y: auto;
    overscroll-behavior-y: contain;
}

#game_window #menu_container:has(#state_result) #state_result > h3 {
    position: sticky;
    top: 0;
    z-index: 1;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) {
    width: 193px;
    background: transparent;
    overflow: visible;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #overall_result_container {
    height: 200px;
    background: transparent;
    overflow: visible;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #state_result_container {
    height: auto;
    background: transparent;
    overflow: visible;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) :is(#overall_result,#state_info) {
    box-sizing: border-box;
    margin: 0;
    overflow: visible;
    scrollbar-gutter: auto;
    background: #f8f8f8;
    border: 3px double #c9c9c9;
    font: 13px/1.4 Arial,sans-serif;
    color: #000;
    text-align: center;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #overall_result {
    height: 195px;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #state_info {
    height: auto;
    min-height: 225px;
    margin-top: 9.625px;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) :is(#overall_result,#state_info) > h3 {
    margin: 0;
    padding: 0;
    border-bottom: 2px solid #c9c9c9;
    font: 700 15.21px Arial,sans-serif;
    text-align: center;
    background: #e1eaeb;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #overall_result > h3 {
    line-height: 14.3px;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #state_info > h3 {
    margin-bottom: 7.6px;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #switchingEst {
    box-sizing: border-box;
    margin: 14.3px 0;
    padding: 0 6px 0 14.3px;
    font: 14.3px/1.44 Arial,sans-serif;
    text-align: left;
    max-height: 100px;
    overflow-y: auto;
    overscroll-behavior: contain;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #overall_result > button {
    display: block;
    width: auto;
    max-width: none;
    margin: 0 auto;
    white-space: nowrap;
    font: 13.333px Arial,sans-serif;
    padding: 1px 6px;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) :is(#overall_result,#state_info) > p {
    padding: 0;
    margin: 6.5px 0;
    line-height: 1.44;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #state_info > ul {
    margin: 0;
    padding: 2.08px 2.08px 2.08px 5.2px;
    font: 10.4px/1.44 Arial,sans-serif;
    text-align: left;
}

#game_window :is(#menu_container,#menu_container_poll):has(#state_info) #state_info > ul > li {
    margin: 0 0 5.2px 2.08px;
    padding: 0;
    list-style: none;
}

#game_window #results_container > .person_image:is([data-scenario-ui-image-failed],:not([src]),[src=''],[src='undefined'],[src='null']) {
    display: none!important;
}

#game_window #results_container > .person_image[data-scenario-ui-portrait-override] {
    width: auto;
    height: auto;
    max-width: 24%;
    max-height: 250px;
    object-fit: contain;
}

#game_window .final_results_table tr[hidden] {
    display: none!important;
}

#game_window .scenario-ui-results-toggle {
    margin: .35em 0 .55em;
}

.scenario-ui-history-swatch {
    display: inline-block;
    width: .9em;
    height: .9em;
    margin-inline-end: .4em;
}`,
    `<h4>Historical result</h4>
<table>
    <tbody>
        <tr>
            <th scope=col>Candidate</th>
            <th scope=col>Electoral Votes</th>
            <th scope=col>Popular Votes</th>
            <th scope=col>Popular Vote %</th>
        </tr>
        <tr>
            <td style="text-align:left"><span style="background-color:#428fff;color:#428fff" aria-hidden=true>----</span> Barack H. Obama</td>
            <td>365</td>
            <td>69,498,516</td>
            <td>52.93%</td>
        </tr>
        <tr>
            <td style="text-align:left"><span style="background-color:#ff4242;color:#ff4242" aria-hidden=true>----</span> John McCain</td>
            <td>173</td>
            <td>59,948,323</td>
            <td>45.65%</td>
        </tr>
        <tr>
            <td style="text-align:left"><span style="background-color:#8791a1;color:#8791a1" aria-hidden=true>----</span> Others</td>
            <td>0</td>
            <td>1,866,981</td>
            <td>1.42%</td>
        </tr>
    </tbody>
</table>`,
    "<ul><li><a href=\"https://en.wikipedia.org/wiki/2008_United_States_presidential_election\" target=\"_blank\" rel=\"noopener noreferrer\">Wikipedia entry for the 2008 presidential election</a></li><li><a href=\"https://www.youtube.com/watch?v=3DkqMjfqqPc\" target=\"_blank\" rel=\"noopener noreferrer\">Mudkip 2008 presidential debate</a></li></ul>"
);

// Poll cards and state tooltips
(function installExportedPolls(profiles,issueProfiles,disclosure,install,css,format){
    const root=document.getElementById("game_window")
    if(!root)return
    const byName=new Map(),byId=new Map()
    for(const [label,profile] of profiles){
        byName.set(label,byName.has(label)?null:profile)
        byId.set(String(profile.id),{label,profile})
    }
    const stateRows=new WeakMap()
    const currentStatePoll=window.setStatePollText
    const originalStatePoll=currentStatePoll?.scenarioUiOriginal||currentStatePoll
    if(typeof originalStatePoll==="function"){
        const identifyStateRows=function(state,results){
            const result=originalStatePoll.apply(this,arguments)
            const list=root.querySelector("#switchingEst")
            const stateResult=Array.isArray(results)?results.find(row=>row.abbr===state?.fields?.abbr):null
            if(list&&Array.isArray(stateResult?.result)){
                const ids=stateResult.result.filter(row=>row.percent>=.1).sort((a,b)=>b.percent-a.percent).map(row=>row.candidate)
                stateRows.set(list,ids)
            }
            return result
        }
        identifyStateRows.scenarioUiOriginal=originalStatePoll
        window.setStatePollText=identifyStateRows
    }
    install(root,css)
    root.scenarioUiPollObserver?.disconnect()
    const byIssueId=new Map(issueProfiles)
    const byIssueName=new Map()
    for(const [,profile] of issueProfiles){
        byIssueName.set(profile.name,byIssueName.has(profile.name)?null:profile)
    }
    if(!root.scenarioUiPollToggle){
        root.scenarioUiPollToggle=true
        root.addEventListener("click",event=>{
            // The loader compares this HTML to tell which polling view is open.
            if(!event.target.closest?.("#pvswitcher"))return
            const native=root.querySelector("#switchingEst")
            for(const detail of native?.querySelectorAll(":scope > .td-poll-float")||[]){
                const name=document.createElement("b")
                name.textContent=detail.firstElementChild.textContent
                detail.replaceWith(name)
            }
        },true)
    }
    function update(){
        const list=root.querySelector("#switchingEst")
        const rows=list?[...list.querySelectorAll(":scope > b, :scope > .td-poll-detail")]:[]
        const switcher=root.querySelector("#pvswitcher")
        const electoral=root.querySelector("#ev_est")?.style.display==="none"
        const national=electoral||switcher?.textContent.trim()==="Switch to State Estimate"
        const ids=national&&Array.isArray(window.nn2)?window.nn2.filter(c=>electoral?c.evvs>0:c.popvs!==0||c.evvs!==0).map(c=>c.pk):stateRows.get(list)
        rows.forEach((name,i)=>{
            if(name.tagName!=="B"||name.attributes.length||name.childElementCount)return
            const label=name.textContent.trim()
            const identified=ids?.length===rows.length?byId.get(String(ids[i])):null
            const profile=identified?.label===label?identified.profile:byName.get(label)
            if(profile&&(profile.photo||profile.bio))name.outerHTML=disclosure(label,profile,true,format)
        })
        for(const item of root.querySelectorAll("#state_info li")){
            const label=item.firstChild
            if(label?.classList?.contains("td-poll-detail")){
                label.classList.add("td-poll-float")
                continue
            }
            const nameTooltip=item.firstElementChild?.querySelector(":scope > .tooltiptext")
            if(nameTooltip){
                const name=nameTooltip.parentElement.firstChild?.textContent.trim()
                const bio=byIssueName.get(name)?.bio||nameTooltip.textContent.trim()
                if(name&&bio&&bio!==name)nameTooltip.parentElement.outerHTML=disclosure(name,{bio},false,format)
                continue
            }
            // New Campaign Trail emits a bare issue name followed by its stance.
            const profile=byIssueId.get(item.id)
            if(!profile?.bio||label?.nodeType!==3||!label.nodeValue.startsWith(profile.name+" -- "))continue
            label.nodeValue=label.nodeValue.slice(profile.name.length)
            item.insertAdjacentHTML("afterbegin",disclosure(profile.name,{bio:profile.bio},false,format))
        }
    }
    const observer=new MutationObserver(update)
    root.scenarioUiPollObserver=observer
    observer.observe(root,{childList:true,subtree:true})
    update()
})(
    [
        [
            "Demokip",
            {
                "id": 100
            }
        ],
        [
            "Republikip",
            {
                "id": 101
            }
        ],
        [
            "Zoldyck",
            {
                "id": 102
            }
        ],
        [
            "Freeccs",
            {
                "id": 103
            }
        ],
        [
            "Kipbama",
            {
                "id": 104
            }
        ],
        [
            "McKip",
            {
                "id": 105
            }
        ],
        [
            "Others",
            {
                "id": 106
            }
        ],
        [
            "Kipden",
            {
                "id": 107
            }
        ],
        [
            "Kiplin",
            {
                "id": 108
            }
        ],
        [
            "hell nah",
            {
                "id": 109
            }
        ],
        [
            "Nara",
            {
                "id": 110
            }
        ],
        [
            "Uzumaki",
            {
                "id": 111
            }
        ],
        [
            "Frozen",
            {
                "id": 112
            }
        ],
        [
            "Cooked",
            {
                "id": 113
            }
        ],
        [
            "Crust / Burnt",
            {
                "id": 114
            }
        ],
        [
            "Pepperoni",
            {
                "id": 115
            }
        ],
        [
            "Ranch",
            {
                "id": 116
            }
        ]
    ],
    [
        [
            "issue_1",
            {
                "name": "Mudkip",
                "bio": "so i herd u liek mudkips"
            }
        ]
    ],
    function pollDisclosure(label,profile,candidate=false,format=proseMarkup){
        const encode=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch])
        const image=/^(https?:\/\/|data:image\/(png|jpeg|gif|webp);base64,)/i.test(profile.photo)?
        '<span class=td-poll-portrait style="--td-poll-image-size:'+(Number.isFinite(profile.size)?profile.size:112)+'px"><img alt="" src="'+encode(profile.photo)+'" style="'+encode(profile.framing)+'"'+
        (profile.fallback?' data-fallback="'+encode(profile.fallback)+'" data-fallback-framing="'+encode(profile.fallbackFraming)+'"':"")+'></span>':""
        const text=profile.bio?'<span class=td-poll-text>'+format(profile.bio)+'</span>':""
        if(!image&&!text)return candidate?'<b class=td-poll-candidate>'+encode(label)+'</b>':encode(label)
        const name=profile.namePosition==="hidden"?"":'<span class=td-poll-name>'+encode(profile.name||label)+'</span>'
        const content=profile.namePosition==="bottom"?image+text+name:name+image+text
        return '<span class="td-poll-detail td-poll-float"><button type=button aria-expanded=false>'+encode(label)+'</button><span class=td-poll-card hidden>'+content+'</span></span>'
    },
    function installPollDetails(root,css){
        const doc=root.ownerDocument||root
        const previous=doc.getElementById("td-poll-details-style")
        if(previous){previous.textContent=css;return}
        const style=doc.createElement("style")
        style.id="td-poll-details-style"
        style.textContent=css
        doc.head.append(style)
        root.addEventListener("error",event=>{
            if(event.target.matches?.(".td-poll-card img")){
                const image=event.target
                if(image.dataset.fallback){
                    const fallback=image.dataset.fallback
                    delete image.dataset.fallback
                    image.style.cssText=image.dataset.fallbackFraming||""
                    image.src=fallback
                    return
                }
                const frame=image.closest(".td-poll-portrait")
                const card=image.closest(".td-poll-card")
                frame?.remove()
                if(card&&!card.querySelector(".td-poll-text")){
                    const label=doc.createElement("b")
                    label.className="td-poll-candidate"
                    label.textContent=card.previousElementSibling.textContent
                    card.parentElement.replaceWith(label)
                }
            }
        },true)
        let active=null,pinned=false
        function setOpen(detail,open){
            const trigger=detail.firstElementChild
            const card=detail.lastElementChild
            trigger.setAttribute("aria-expanded",String(open))
            card.hidden=!open
            if(open&&detail.classList.contains("td-poll-float")){
                const bounds=trigger.getBoundingClientRect()
                const width=card.offsetWidth,height=card.offsetHeight
                const viewport=doc.documentElement
                const left=bounds.left>=width+8?bounds.left-width:Math.min(bounds.right,viewport.clientWidth-width-8)
                card.style.left=Math.max(8,left)+"px"
                card.style.top=Math.max(8,Math.min(bounds.top,viewport.clientHeight-height-8))+"px"
            }
        }
        function close(){
            if(active)setOpen(active,false)
            active=null
            pinned=false
        }
        function open(detail){
            if(active===detail)return
            close()
            active=detail
            setOpen(detail,true)
        }
        root.addEventListener("pointerover",event=>{
            if(event.pointerType==="touch")return
            const detail=event.target.closest?.(".td-poll-detail")
            if(active&&!active.isConnected)close()
            if(detail&&!detail.contains(event.relatedTarget)&&!pinned)open(detail)
        })
        root.addEventListener("pointerout",event=>{
            if(event.pointerType==="touch"||!active||pinned)return
            if(active.contains(event.target)&&!active.contains(event.relatedTarget)&&!active.contains(doc.activeElement))close()
        })
        root.addEventListener("focusin",event=>{
            const trigger=event.target.closest?.(".td-poll-detail > button")
            if(trigger?.matches(":focus-visible"))open(trigger.parentElement)
        })
        root.addEventListener("focusout",event=>{
            if(active?.contains(event.target)&&!active.contains(event.relatedTarget)&&!active.matches(":hover"))close()
        })
        root.addEventListener("click",event=>{
            const trigger=event.target.closest?.(".td-poll-detail > button")
            if(!trigger)return
            event.stopPropagation()
            if(active===trigger.parentElement&&pinned)close()
            else{
                open(trigger.parentElement)
                pinned=true
            }
        },true)
        doc.addEventListener("scroll",event=>{
            if(active?.classList.contains("td-poll-float")&&!active.contains(event.target))close()
        },true)
        root.addEventListener("keydown",event=>{
            if(event.key!=="Escape"||!active?.isConnected)return
            event.preventDefault()
            event.stopPropagation()
            close()
        })
    },
    `
.td-poll-detail{display:inline;position:relative}
:is(#pollInfo,#overall_result,#state_info,#pollStateSummary) .td-poll-detail>button{display:inline;width:auto;min-width:0;min-height:0;margin:0;font:inherit;color:inherit;background:transparent;border:0;border-radius:2px;text-decoration:underline dotted;text-underline-offset:.18em;cursor:pointer;padding:2px}
:is(#pollInfo,#overall_result) .td-poll-float>button{font-weight:700;line-height:inherit;padding:0;vertical-align:baseline}
:is(#state_info,#pollStateSummary) .td-poll-detail>button{padding:0;line-height:inherit;vertical-align:baseline}
.td-poll-detail>button:focus-visible{outline:2px solid #227eb8;outline-offset:2px}
.td-poll-card[hidden]{display:none!important}
.td-poll-card{display:grid;align-content:start;gap:5px;box-sizing:border-box;max-width:100%;max-height:14rem;overflow:auto;overflow-wrap:anywhere;margin:4px 0 6px;padding:8px;text-align:left;font:inherit;line-height:1.35;color:#182631;background:#f9fbfc;border:1px solid #9aabba;border-radius:4px}
.td-poll-name{display:block;text-align:center;font-weight:700}
:is(#state_info,#pollStateSummary) .td-poll-card{font-size:13px;line-height:1.4}
.td-poll-portrait{display:block;position:relative;width:min(100%,var(--td-poll-image-size,112px));aspect-ratio:1;overflow:hidden;margin:0 auto;border:1px solid #c6cbd1}
.td-poll-portrait img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover}
.td-poll-text{display:block;white-space:pre-line}
.td-poll-text :where(p,ul,ol){margin-block:0}
.td-poll-float .td-poll-card{position:fixed;inset:auto;z-index:10000;width:min(225px,calc(100vw - 16px));margin:0;overscroll-behavior:contain}
`,
    function proseMarkup(value,preserveCustom=false){
        const text=String(value??"")
        const safe=text.replace(/<[^<>]*>|</g,tag=>{
            if(/^<(?:\/?(?:b|i|u|strong|em|div|p|ul|ol|li)>|br\s*\/?>)$/i.test(tag))return tag
            const styled=tag.match(/^<(div|p|ul|ol|li)\s+style=(["'])\s*text-align\s*:\s*(left|center|right|justify)\s*;?\s*\2\s*>$/i)
            const aligned=tag.match(/^<(div|p|ul|ol|li)\s+align=(["']?)(left|center|right|justify)\2\s*>$/i)
            const match=styled||aligned
            return match?'<'+match[1].toLowerCase()+' style="text-align:'+match[3].toLowerCase()+'">':"&lt;"+tag.slice(1)
        })
        return preserveCustom&&text!==safe?text:safe.replace(/\r\n?|\n/g,"<br>")
    }
);

(function questionPortraitFix(standardSign){
    const id="scenario-ui-question-portrait-size"
    const style=document.getElementById(id)||document.createElement("style")
    style.id=id
    const sign="#game_window .inner_window_sign_display #campaign_sign:not(.scenario-ui-art-sign)"
    style.textContent=
    '#game_window img:is(#candidate_pic,#running_mate_pic){box-sizing:border-box!important;width:150px!important;height:170px!important;max-width:150px!important;max-height:170px!important;object-fit:cover!important;object-position:50% 50%;padding:0!important;border:3px double #aaa!important;border-radius:0}'+
    '#game_window #running_mate_pic[src=""]{display:none!important}'+
    sign+'{box-sizing:border-box;min-height:0;height:auto;padding:2px;border:6px solid #85182b;border-radius:0;'+(standardSign?'background:#143e88;color:#fff;':"")+'}'+
    sign+' p{margin:0;padding:0;font:700 34px/1 Arial,sans-serif;color:inherit}'

    if(!style.parentNode)document.head.append(style)
})(true);

(function captureMatchupChoosers(doc,records=[]){
    doc.trailStopChooserCapture?.()
    doc.trailMatchupChoosers={profiles:new Map(records.map(row=>[Number(row.pk),{...row.fields}]))}
})(document,campaignTrail_temp.candidate_json);

(function skipMate(game){
    const root=document.getElementById("game_window")
    if(!root)return
    root.scenarioUiSkipMateCleanup?.()
    let returning=null
    function restoreCandidate(){
        const selector=root.querySelector("#candidate_id")
        if(!selector||returning===null)return
        const value=String(returning)
        returning=null
        if(selector.value===value||!Array.from(selector.options).some(option=>option.value===value))return
        selector.value=value
        selector.dispatchEvent(new Event("change",{bubbles:true}))
    }
    const observer=new MutationObserver(()=>{
        const sel=root.querySelector("#running_mate_id")
        if(sel&&!sel.closest(".scenario-ui-ticket-selection")&&sel.options.length===1){
            const button=returning===null?"#running_mate_id_button":"#running_mate_id_back"
            root.querySelector(button)?.click()
        }
        restoreCandidate()
        const photo=root.querySelector("#running_mate_pic")
        if(photo)photo.hidden=game.trailVP!==true
    })
    observer.observe(root,{childList:true,subtree:true})
    function backFromGameMode(event){
        if(!event.target.closest?.("#opponent_selection_id_back"))return
        returning=game.candidate_id
        // Skip the running-mate screen on the way back, too.
        if(typeof window.candSel!=="function")return
        event.preventDefault()
        event.stopImmediatePropagation()
        window.candSel(event)
        restoreCandidate()
    }
    root.addEventListener("click",backFromGameMode,true)
    root.scenarioUiSkipMateCleanup=()=>{
        observer.disconnect()
        root.removeEventListener("click",backFromGameMode,true)
    }
})(campaignTrail_temp);
