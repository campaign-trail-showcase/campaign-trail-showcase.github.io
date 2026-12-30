campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 3,
        "fields": {
            "year": 2010,
            "summary": "<div style='overflow-y:scroll;height:200px;'><p>Since a special election in 1989, Mississippi’s Gulf Coast has been safely represented by Gary Eugene Taylor, previously a member of the State Senate and the Coast Guard Reserve. Throughout his career, Taylor has built a reputation as a staunch Blue Dog Democrat, breaking with his party on many national issues, from NAFTA, healthcare, and spending to even voting for John McCain in 2008. Never in the last 20 years has his district been anywhere close to being competitive.</p><p>Now, however, the winds have changed.</p><p>The country is swinging hard against the Washington Democrats and President Obama, and Republicans, including a State Representative, Steven Palazzo, are hoping to reclaim both chambers of Congress. Can Taylor survive this red wave year, or is the era of rural Democrats coming to an end?</p></div>",
            "site_description": "<p>Since a special election in 1989, Mississippi’s Gulf Coast has been safely represented by Gary Eugene Taylor, previously a member of the State Senate and the Coast Guard Reserve. Throughout his career, Taylor has built a reputation as a staunch Blue Dog Democrat, breaking with his party on many national issues, from NAFTA, healthcare, and spending to even voting for John McCain in 2008. Never in the last 20 years has his district been anywhere close to being competitive.</p><p>Now, however, the winds have changed.</p><p>The country is swinging hard against the Washington Democrats and President Obama, and Republicans, including a State Representative, Steven Palazzo, are hoping to reclaim both chambers of Congress. Can Taylor survive this red wave year, or is the era of rural Democrats coming to an end?</p>",
            "image_url": "https://i.imgur.com/b3kdRcX.jpeg",
            "winning_electoral_vote_number": 1,
            "advisor_url": "https://i.imgur.com/j3A3TBx.png",
            "recommended_reading": "",
            "has_visits": 0,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/2012-no-majority.jpg",
            "creator": "Dan Bryan",
            "is_historical": true,
            "display_year": "2010 - Mississippi's 4th Congressional District",
            "recommended_reading_enabled": false
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 3,
        "year": 2010,
        "is_premium": 0,
        "display_year": "2010 - Mississippi's 4th Congressional District"
    }
];

campaignTrail_temp.credits = "u/stanthefax";

// necessary so that the right election files are loaded -SM
setInterval(() => {
    const electionSelect = document.getElementById("election_id");
    if (electionSelect) {
        if (electionSelect.value === "3") {
            campaignTrail_temp.code2_id = "2010 Mississippi";
        }
    }
}, 100);

campaignTrail_temp.global_parameter_json = [
    {
        "model": "campaign_trail.global_parameter",
        "pk": 1,
        "fields": {
            "vote_variable": 1.18,
            "max_swing": 0.12,
            "start_point": 0.94,
            "candidate_issue_weight": 14,
            "running_mate_issue_weight": 0,
            "issue_stance_1_max": -0.71,
            "issue_stance_2_max": -0.3,
            "issue_stance_3_max": -0.125,
            "issue_stance_4_max": 0.125,
            "issue_stance_5_max": 0.3,
            "issue_stance_6_max": 0.71,
            "global_variance": 0.0075,
            "state_variance": 0.005,
            "question_count": 17,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 16,
        "fields": {
            "first_name": "Gene",
            "last_name": "Taylor",
            "election": 3,
            "party": "Democratic",
            "state": "Hancock",
            "priority": 1,
            "description": "<p>Gary Eugene “Gene” Taylor has represented the Mississippi Gulf Coast for over 20 years now, and in that time, he has made a career out of not acting much like a Democrat. He opposes the stimulus. He opposes Obama’s healthcare proposal. He’s as comfortable with the NRA as he is uncomfortable with his party’s leadership.</p><p>But Taylor’s conservatism may not be enough this year. He is running for an eleventh term in a district that voted heavily for McCain, and Republicans have seized on his vote for Nancy Pelosi as Speaker. With a Republican wave building nationally, can twenty years of independence from his party and a Blue Dog record carry him through one more election?</p>",
            "color_hex": "#67b7e3",
            "secondary_color_hex": "#f0f6fc",
            "is_active": 1,
            "image_url": "https://i.imgur.com/WFGaVf0.jpeg",
            "electoral_victory_message": "<h3>Congrats, you have survived the 2010 midterms!</h3><p>What an awful night that turned out to be. Democrats lost 6 seats in the Senate and a staggering 66 in the House! It seems the voters have staunchly rejected the policies of Washington and of the president. So many of your colleagues have lost their seats, many of them your Blue Dog friends. Thankfully, you were not among them.</p><p>Whether it was thanks to your voting record or a smart campaign against Palazzo, you have managed to survive this disaster of a midterm and will live for another term. Despite the celebrations with your family and friends, you can’t help but think about the future.</p><p>You can only hope you can win another term in 2012, while Obama will surely lose. There are already talks about a revolt against Pelosi come the next Speaker vote. But oh well, that’s 2 years from now.</p><p>For the moment, I think you’ve earned some good rest.</p>",
            "electoral_loss_message": "<h3>Sorry, you have not survived the 2010 midterms.</h3><p>I suppose it was always going to be like this, considering the results nationwide. Candidates in the House who won by upwards of 35 points just two years ago have now lost by, in many cases, double digits. You, unfortunately, have joined many of your Blue Dog colleagues after having spent 20 years representing the Mississippi Gulf Coast.</p><p>As you take the stage at the Island View Casino Resort to address your supporters and concede the race, you hope you can make a return eventually. Whether you’ll return in 2014 after Obama surely loses, or if you’ll switch parties and try to primary Palazzo, only time will tell.</p><p>For now, however, it’s best to spend some quality time with your friends and family; you have certainly earned it.</p>",
            "no_electoral_majority_message": "<h3>The election is tied.</h3><p>The two leading candidates have received the same number of votes.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 17,
        "fields": {
            "first_name": "Steven",
            "last_name": "Palazzo",
            "election": 3,
            "party": "Republican",
            "state": "Harrison",
            "priority": 2,
            "description": "<p>Steven Palazzo, a Republican state representative from the Gulf Coast, is challenging incumbent Congressman Gene Taylor in a difficult year for Democrats.</p>",
            "color_hex": "#f73233",
            "secondary_color_hex": "#feeaea",
            "is_active": 0,
            "image_url": "https://i.imgur.com/E3FoM17.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You have won the election in Mississippi’s 4th congressional district.</h3><p>You have received the most votes in the district and will serve in the next Congress.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the election in Mississippi’s 4th congressional district.</h3><p>Your opponent has received more votes across the district.</p>",
            "no_electoral_majority_message": "<h3>The election is tied.</h3><p>The two leading candidates have received the same number of votes.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 36,
        "fields": {
            "first_name": "Tim",
            "last_name": "Hampton",
            "election": 3,
            "party": "Libertarian",
            "state": "Mississippi",
            "priority": 3,
            "description": "<p>Tim Hampton is the Libertarian nominee.</p>",
            "color_hex": "#f2c14e",
            "secondary_color_hex": "#fdf8ed",
            "is_active": 0,
            "image_url": null,
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 19,
        "fields": {
            "first_name": "Anna Jewel",
            "last_name": "Revies",
            "election": 3,
            "party": "Reform",
            "state": "Mississippi",
            "priority": 4,
            "description": "<p>Anna Jewel Revies is the Reform Party nominee.</p>",
            "color_hex": "#B784E3",
            "secondary_color_hex": "#f7f2fc",
            "is_active": 0,
            "image_url": null,
            "electoral_victory_message": "<h3>Wow! You have won the election.</h3><p>This has to rank as one of the biggest upsets in political history. Prepare to implement your radically progressive agenda in the United States of America!</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost.</h3><p>This was about what everyone expected. Good job. Good effort.</p>",
            "no_electoral_majority_message": "<h3>Sorry, you have lost.</h3><p>This was about what everyone expected. Good job. Good effort.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 30,
        "fields": {
            "first_name": "Mississippi Democratic",
            "last_name": "Party",
            "election": 3,
            "party": "Democratic",
            "state": "Statewide",
            "priority": 7,
            "description": "<p>Mississippi Democratic Party</p>",
            "color_hex": "#1ac1dd",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://i.imgur.com/j0R8AqN.jpeg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>By 2010, being a Democrat in Mississippi, along with the rest of the Deep South, is far harder than it used to be. While the black-majority Delta continues to be reliably supportive of the Democrats, the white-majority eastern half of the state has become reliably Republican in all elections but House elections. With the election of Barack Obama, the Grand Old Party is hoping to finally gain these rural southern seats, all of which voted heavily for John McCain in the 2008 election.</p><p>The Mississippi Democratic Party can offer Taylor and, up north, Travis Childers their help and money, but this time, those cannot help them cruise to an easy victory. If anything, the capital “(D)” next to his name on the ballot will be Taylor’s biggest liability in this campaign.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 31,
        "fields": {
            "first_name": "Mississippi Republican",
            "last_name": "Party",
            "election": 3,
            "party": "Republican",
            "state": "Mississippi",
            "priority": 8,
            "description": "<p>Mississippi Republican Party</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": null,
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Mississippi Republican Party</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 1,
        "fields": {
            "candidate": 16,
            "running_mate": 30
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 3,
        "fields": {
            "candidate": 17,
            "running_mate": 31
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 3,
        "candidates": [
            16,
            17,
            36,
            19
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 3,
        "candidates": [
            16,
            17,
            36,
            19
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#628dad",
    "header_text_color": "#ffffff",
    "description_background_color": "#eef5f9",
    "description_text_color": "#000000",
    "main_color": "#efd8b5",
    "secondary_color": "#a3c6de",
    "secondary_hover_color": "#8dacc3",
    "scrollbar_color": "#a3c6de #e6f0f6",
    "scrollbar_width": "auto",
    "image_border": "4px solid #111827",
    "ui_text_color": "#111827"
};

jet_data = {
    "headerColor": "#67b7e3",
    "headerTextColor": "#ffffff",
    "windowColor": "#f3d9a4",
    "containerColor": "#bfe8d4",
    "innerWindowColor": "#f3d9a4",
    "innerWindowTextColor": "#000000",
    "descriptionWindowColor": "#f8f8f8",
    "descriptionWindowTextColor": "#000000",
    "startButtonColor": "#f3d9a4",
    "bannerImageUrl": "https://i.imgur.com/OL2IyQr.png",
    "backgroundImageUrl": "https://i.imgur.com/Pxe3TGJ.jpeg",
    "gameTitle": "THE CAMPAIGN TRAIL",
    "customQuote": "",
    "quoteTextColor": "#ffffff",
    "endingTextColor": "#000000",
    "modBoxTheme": {
        "header_color": "#628dad",
        "header_text_color": "#ffffff",
        "header_image_url": "",
        "header_text_shadow": "",
        "header_font": "",
        "header_margin": "",
        "description_background_color": "#eef5f9",
        "description_text_color": "#000000",
        "main_color": "#efd8b5",
        "secondary_color": "#a3c6de",
        "secondary_hover_color": "#8dacc3",
        "scrollbar_color": "#a3c6de #e6f0f6",
        "scrollbar_width": "auto",
        "image_border": "4px solid #111827",
        "election_image_display": "",
        "ui_text_color": "#111827"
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
        document.body.style.backgroundSize = "contain";
        document.body.style.backgroundRepeat = "repeat";
        document.body.style.backgroundPosition = "center top";
        document.body.style.backgroundAttachment = "fixed";
    }

    const style = document.createElement("style");
    style.textContent = `
      #game_window {
        background: linear-gradient(to bottom, #f3d9a4 15%, #f0d6a1 60%, #ecd09a 100%) !important;
        color: #111827;
      }
      .container {
        background-image: linear-gradient(to bottom, #bfe8d4, #b3deca);
      }
      .game_header, .container, #game_window, .content_single, .footer, .footer hr {
        border-color: #f8f8f8;
      }
      .game_header {
        background-color: #67b7e3;
        background-image: linear-gradient(to bottom, #67b7e3, #5ba9d4);
      }
      .game_header h2 { color: #ffffff; }
      #state_info h3, #overall_result h3, #state_result h3,
      .overlay_window h3, .inner_window_question h3, #game_window .title_h3 {
        background-color: #a3c6de !important;
        background-image: linear-gradient(to bottom, #b5d3e6, #a3c6de) !important;
        color: #111827 !important;
        border-color: #8dacc3;
      }
      .inner_window_question h3 {
        margin-top: .1em;
      }
      .inner_window_question {
        accent-color: #628dad;
        color: #111827;
      }
      #overall_result_container, #state_result_container, #menu_container {
        background-color: #f3d9a4 !important;
        background-image: linear-gradient(to bottom, #f3d9a4, #efd8b5) !important;
        color: #111827;
        border-color: #c6b48d;
      }
      #state_info, #overall_result, #state_result {
        color: #111827;
      }
      #map_container {
        background: #f8f8f8;
        border-radius: 1px;
        box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.08), 0 0 0 2px rgba(0, 0, 0, 0.04);
        overflow: hidden;
      }
      #ev_est { display: none; }
      #results_container, #final_results_description { color: #000000; }
      #game_window .final_results_table th, #overall_election_details th, #state_result_data_summary th {
        background-color: #e6f0f6;
        color: #111827;
        border-color: #a3c6de;
      }
      .mytooltip {
        position: relative;
        display: inline-block;
        cursor: help;
        background-color: #d5e9f4;
        padding: 0 .15em;
        border-radius: .2em;
      }
      .mytooltip::after {
        content: attr(data-tooltip);
        position: absolute;
        z-index: 999;
        bottom: calc(100% + 6px);
        left: 50%;
        transform: translateX(-50%);
        width: 240px;
        max-width: 75vw;
        box-sizing: border-box;
        padding: 10px;
        background-color: #e6f0f6;
        border: 1px solid #628dad;
        border-radius: 4px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, .25);
        color: #111827;
        font: normal 13px/1.5 Arial, sans-serif;
        text-align: center;
        white-space: normal;
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
      }
      .mytooltip:hover::after, .mytooltip:focus::after {
        visibility: visible;
        opacity: 1;
      }
      #wittyquote { color: #ffffff; }
      .inner_window_w_desc { background-color: #f3d9a4 !important; color: #000000; }
      .inner_window_front, .person_description_window, .election_description_window, .description_window_small { background-color: #f8f8f8 !important; color: #000000; }
      .inner_window_sign_display {
        background-color: #f8f8f8;
        background-image: linear-gradient(to bottom, #fafafa, #f5f5f5);
        border-color: #a3c6de;
      }
      .campaign_trail_start_emphasis {
        background-color: #f3d9a4 !important;
        background-image: linear-gradient(to bottom, #f3d9a4, #efd8b5);
      }
      .overlay_window { height: auto; }
      #visit_window button, #election_night_window button, #new_game_window button, #feedback_window button {
        margin: .5em 0;
      }
      .footer {
        border-width: .375em 0 .1em;
        padding: .5em;
        margin-bottom: 1em;
        border-style: double none solid;
      }
      .footer hr { display: none; }
      #game_window a, .overlay_window a { color: #315e7d; }
      #game_window, .overlay_window {
        scrollbar-color: #a3c6de #e6f0f6;
      }
    `;
    document.head.appendChild(style);
}



const theme = nct_stuff.themes[nct_stuff.selectedTheme];

// define / override theme values
theme.coloring_title     = "#67b7e3";
theme.coloring_window    = "#f3d9a4";
theme.coloring_container = "#bfe8d4";
theme.header_image = "https://i.imgur.com/OL2IyQr.png";
theme.body_background = "https://i.postimg.cc/b8nXJhRG/genius-ms-2010.jpg";

applyTheme(theme);

HistName = ["Steven Palazzo", "Gene Taylor", "Tim Hampton", "Anna Jewel Revies"];
HistHexcolour = ["#f73233", "#67b7e3", "#F2C14E", "#B784E3"];
HistEV = [9, 6, 0, 0];
HistPV = ["105,613", "95,243", "1,741", "787"];
HistPVP = ["51.93%", "46.83%", "0.86%", "0.39%"];
e.HomeStateText = "Home County:";
e.ElectionPopup = "The polls have closed in Mississippi’s 4th congressional district. It is time to see the results.";
const startWindow = document.getElementById("inner_window_1");
if (startWindow && startWindow.children[0] && startWindow.children[1]) {
    startWindow.children[0].textContent = "Do you have what it takes to win a Congressional Election?";
    startWindow.children[1].innerHTML = "<li>Select a year and a candidate to find out.</li><li>You will answer questions about your platform and campaign strategy.</li><li>The answers will affect your popularity across the district and in individual counties.</li><li>The candidate with the most votes across the district wins.</li>";
}
let observerRunning = false;
function handleMutations(mutationsList, observer) {
    if (observerRunning) return;
    observerRunning = true;

    observer.disconnect();

    try {
 const pvswitcher_button = document.getElementById("pvswitcher");
    if (pvswitcher_button) {
        if (pvswitcher_button.textContent === "PV Estimate") {
            pvswitcher_button.textContent = "PV Estimate";
        } else if (pvswitcher_button.textContent === "Switch to State Estimate") {
            pvswitcher_button.textContent = "Switch to County Estimate";
        }
    }

    const replaceUpTo = "Electoral Votes".length;
    const mapButton = document.getElementById("view_electoral_map");
    if (mapButton && mapButton.textContent !== "Latest Polls/Election Map") mapButton.textContent = "Latest Polls/Election Map";
    const gameType = document.querySelector('form[name="game_type_selection"] select[name="game_type_id"]');
    if (gameType) {
        const option = gameType.querySelector('option[value="1"]');
        if (option) option.textContent = "Default (Plurality Voting)";
        for (const other of Array.from(gameType.options)) if (other.value !== "1") other.remove();
        gameType.value = "1";
    }
    const opponentDescription = document.getElementById("opponent_selection_description_window");
    if (opponentDescription) opponentDescription.innerHTML = "<p>The candidate who receives the most votes across Mississippi’s 4th congressional district wins. Counties do not award electoral votes.</p>";
    const pollPrompt = document.querySelector("#overall_result > p");
    if (pollPrompt && pollPrompt.textContent === "Click on a state to view more info.") pollPrompt.textContent = "Click on a county to view more info.";
    const countyPrompt = document.querySelector("#state_info > p");
    if (countyPrompt && countyPrompt.textContent === "Click/hover on a state to view more info.") countyPrompt.textContent = "Click/hover on a county to view more info.";


    const ev_button = document.getElementById("ev_est");
    const seat_text = "Counties Won Estimate";
    if (ev_button && ev_button.textContent !== seat_text) {
        ev_button.textContent = seat_text;
    }

    const state_info = document.getElementById("state_info")
    if (state_info) {
        const state_info_header = state_info.children[0];
        if (state_info_header && state_info_header.textContent.includes("STATE SUMMARY")) {
            state_info_header.textContent = "COUNTY SUMMARY";
        }

        const ev_number = state_info.children[3];
        if (ev_number && ev_number.textContent.slice(0, replaceUpTo) === "Electoral Votes") {
            ev_number.textContent = " ";
        }
    }

    const overall_result = document.getElementById("overall_result");
    if (overall_result) {
        const overall_result_header = overall_result.children[0];
        if (overall_result_header && (overall_result_header.textContent.includes("ELECTORAL VOTES") || overall_result_header.textContent.includes("DELEGATES"))) {
            overall_result_header.textContent = "DISTRICT RESULTS";
        }
    }

    const state_result = document.getElementById("state_result");
    if (state_result) {
        const state_result_header = state_result.children[0];
        if (state_result_header && state_result_header.textContent.includes("STATE RESULTS")) {
            state_result_header.textContent = "COUNTY RESULTS";
        }
        const state_result_text = state_result.children[1];
        if (state_result_text) {
            if (state_result_text.textContent === "Click on a state to view final results.") {
                state_result_text.textContent = "Click on a county to view final results.";
            } else if (state_result_text.textContent === "Click on a state to view detailed results (once returns for that state arrive).") {
                state_result_text.textContent = "Click on a county to view detailed results (once returns for that county arrive).";
            } else if (state_result_text.textContent === "Returns for this state are not yet available!") {
                state_result_text.textContent = "Returns for this county are not yet available!";
            }
        }
        const state_result_evs = state_result.children[2];
        if (state_result_evs && state_result_evs.textContent.slice(0, replaceUpTo) === "Electoral Votes") {
            state_result_evs.textContent = " ";
        }
    }

    const final_results = document.getElementsByClassName("final_results_table");
    if (final_results && final_results.length > 0) {
        replaceTableHeaders(final_results[0], true)
    }

    const overall_details = document.querySelectorAll("#overall_election_details, #state_result_data_summary");
    for (const table_container of overall_details) {
        replaceTableHeaders(table_container.querySelector("table"), table_container.id === "overall_election_details" && table_container.firstElementChild.textContent.includes("This Game"))
    }

    const state_results_button = document.getElementById("state_results_button");
    if (state_results_button && state_results_button.textContent === "Results by State") {
        state_results_button.textContent = "Results by County";      
    }

    const headers = document.getElementsByClassName("title_h3");
    for (const header of headers) {
        if (header.textContent === "Election Results and Data by State") {
            header.textContent = "Election Results and Data by County";
        }
    }

    const sort_tab = document.getElementById("sort_tab");
    if (sort_tab && sort_tab.querySelector('option[value="2"]')) {
        const queryTwo = sort_tab.querySelector('option[value="2"]');
        if (queryTwo) {
            queryTwo.remove();
        }
    }
    if (sort_tab && sort_tab.querySelector('option[value="3"]')) {
        const queryThree = sort_tab.querySelector('option[value="3"]');
        if (queryThree.textContent === "Closest States") {
            queryThree.textContent = "Closest Counties"
        }
    }

    const sort_tab_area = document.getElementById("sort_tab_area");
    if (sort_tab_area && sort_tab_area.firstElementChild) {
        const sort_text = sort_tab_area.firstElementChild.firstChild;
        if (sort_text && sort_text.textContent && sort_text.textContent.startsWith("View states by:")) {
            sort_text.textContent = "View counties by:" + sort_text.textContent.slice("View states by:".length);
        }
    }

    const state_tab_area = document.getElementById("state_tab_area");
    if (state_tab_area && state_tab_area.firstElementChild) {
        const state_text = state_tab_area.firstElementChild.firstChild;
        if (state_text && state_text.textContent && state_text.textContent.startsWith("Select a state:")) {
            state_text.textContent = "Select a County:" + state_text.textContent.slice("Select a state:".length);
        }
    }

    } catch (err) {
        console.error("Observer error:", err);
    } finally {
        observer.observe(document.documentElement, { childList: true, subtree: true });
        observerRunning = false;
    }
}

function replaceTableHeaders(table, showCounties = false) {
    if (table && table.firstElementChild && table.firstElementChild.firstElementChild) {
        const table_headers_container = table.firstElementChild.firstElementChild;
        if (showCounties && table_headers_container.children[1]?.textContent.trim() === "Popular Votes") {
            const countyWins = {};
            for (const county of campaignTrail_temp.final_state_results || []) {
                const ranked = county.result.slice().sort((a, b) => b.votes - a.votes);
                if (ranked.length && ranked[0].votes > (ranked[1]?.votes || 0)) {
                    const winner = ranked[0].candidate;
                    countyWins[winner] = (countyWins[winner] || 0) + 1;
                }
            }
            const header = document.createElement("th");
            header.textContent = "Counties Won";
            table_headers_container.insertBefore(header, table_headers_container.children[1]);
            for (const row of Array.from(table.rows).slice(1)) {
                if (row.cells.length !== 3) continue;
                const name = row.cells[0].textContent.replace(/^[-\s]+/, "").trim();
                const candidate = campaignTrail_temp.candidate_json.find(c => `${c.fields.first_name} ${c.fields.last_name}` === name);
                if (!candidate) continue;
                row.insertCell(1).textContent = countyWins[candidate.pk] || 0;
            }
        }
        const ev_header = table_headers_container.children[1];
        if (ev_header && ev_header.textContent === "Electoral Votes") {
            ev_header.textContent = "Counties Won";
        }
        const ev_header_alt = table_headers_container.children[3];
        if (ev_header_alt && ev_header_alt.textContent === "Electoral Votes") {
            ev_header_alt.textContent = "Counties Won";
        }
    }
}

let singleObserver = new MutationObserver(handleMutations);
handleMutations([], singleObserver);

// This is the music player
// used in the mod Biden '08.
class Song {
  constructor(title, artist, coverLink, audioOrYouTube) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;
    // detect and parse YouTube IDs, otherwise treat as a standard audio link
    this.youtubeId = extractYouTubeId(audioOrYouTube);
    this.audioLink = this.youtubeId ? null : (audioOrYouTube || null);
  }
  getTitle() { return this.title; }
  getArtist() { return this.artist; }
  getCoverLink() { return this.coverLink; }
  getAudioLink() { return this.audioLink; }
  getYouTubeId() { return this.youtubeId; }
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

// YouTube URL support
let ytApiReady = false;
let ytPlayer = null;
let ytPlayerReady = false;
let ytConstructing = false;
let ytProgressTimer = null;
let backendVolume = 1;

const ytHooks = {
  onEnded: null,
  onProgress: null
};

const ytCallbacks = [];

function flushYTCallbacks() {
  if (!ytPlayer || typeof ytPlayer.loadVideoById !== "function") return;
  while (ytCallbacks.length) {
    const cb = ytCallbacks.shift();
    try {
      cb?.();
    } catch (e) {
      console.log("YouTube player callback failed.", e);
    }
  }
}

function extractYouTubeId(url) {
  if (typeof url !== "string") return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([\w-]{11})/);
  return match ? match[1] : null;
}

function isYouTubeSong(song) {
  return !!song?.getYouTubeId?.();
}

function injectYouTubeAPI() {
  if (document.getElementById("yt-iframe-api")) return;
  const tag = document.createElement("script");
  tag.id = "yt-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
}

window.onYouTubeIframeAPIReady = function () {
  ytApiReady = true;
};

function applyVolumeToYT() {
  if (!ytPlayer || typeof ytPlayer.setVolume !== "function") return;
  try {
    ytPlayer.setVolume(Math.round(backendVolume * 100));
    if (backendVolume === 0) ytPlayer.mute();
    else ytPlayer.unMute();
  } catch (e) {}
}

function ensureYTPlayer(onReady) {
  injectYouTubeAPI();
  if (onReady) ytCallbacks.push(onReady);
  if (ytPlayer && ytPlayerReady && typeof ytPlayer.loadVideoById === "function") {
    flushYTCallbacks();
    return;
  }
  if (ytConstructing) return;

  const createPlayer = () => {
    let holder = document.getElementById("ytplayer");
    if (!holder) {
      const el = document.createElement("div");
      el.id = "ytplayer";
      el.style.width = "0px";
      el.style.height = "0px";
      el.style.position = "absolute";
      el.style.overflow = "hidden";
      el.style.pointerEvents = "none";
      document.body.appendChild(el);
      return el;
    }

    ytConstructing = true;
    try {
      ytPlayer = new YT.Player("ytplayer", {
        height: "0",
        width: "0",
        videoId: "",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          playsinline: 1
        },
        events: {
          onReady: (event) => {
            ytConstructing = false;
            ytPlayer = event.target;
            ytPlayerReady = true;
            applyVolumeToYT();
            flushYTCallbacks();
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) {
              ytHooks.onEnded?.();
            }
            if (e.data === YT.PlayerState.PLAYING) {
              applyVolumeToYT();
            }
          }
        }
      });
    } catch (e) {
      ytConstructing = false;
      console.log("Could not create the YouTube player.", e);
      return;
    }

  };

  if (ytApiReady && window.YT && window.YT.Player) {
    createPlayer();
  } else {
    const timer = setInterval(() => {
      if (ytApiReady && window.YT && window.YT.Player) {
        clearInterval(timer);
        createPlayer();
      }
    }, 50);
  }
}

function stopYTProgressPump() {
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
}

function startYTProgressPump() {
  stopYTProgressPump();
  if (!isYouTubeSong(ytCurrentSong())) return;
  ytProgressTimer = setInterval(() => {
    ytHooks.onProgress?.(backendGetCurrentTime(), backendGetDuration());
  }, 250);
}

function backendSetSrcAndLoad(song, audio) {
  if (!song) return;

  if (isYouTubeSong(song)) {
    stopYTProgressPump();
    ensureYTPlayer(() => {
      ytPlayer.loadVideoById(song.getYouTubeId());
      applyVolumeToYT();
    });
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  } else {
    stopYTProgressPump();
    if (ytPlayer) {
      try { ytPlayer.stopVideo(); } catch (e) {}
    }
    audio.src = song.getAudioLink() || "";
    audio.load();
  }
}

function ytCurrentSong() { return activePlaylist.getCurrentSong(); }
function ytAudioElement() { return getAudioElement(); }

function backendPlay(audio) {
  const song = ytCurrentSong();
  if (!song) return Promise.resolve();

  if (isYouTubeSong(song)) {
    return new Promise((resolve) => {
      ensureYTPlayer(() => {
        ytPlayer.playVideo();
        resolve();
      });
    });
  }

  return audio.play();
}

function backendPause(audio) {
  const song = ytCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    ytPlayer?.pauseVideo?.();
  } else {
    audio.pause();
  }
}

function backendSetVolume(audio, volume) {
  backendVolume = volume;
  audio.volume = volume;
  if (isYouTubeSong(ytCurrentSong())) applyVolumeToYT();
}

function backendGetCurrentTime() {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) return ytPlayer.getCurrentTime?.() || 0;
  const audio = ytAudioElement();
  return audio ? audio.currentTime || 0 : 0;
}

function backendGetDuration() {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) return ytPlayer.getDuration?.() || 0;
  const audio = ytAudioElement();
  return audio ? audio.duration || 0 : 0;
}

function backendSeekTo(seconds) {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    ytPlayer.seekTo(seconds, true);
  } else {
    const audio = ytAudioElement();
    if (audio && Number.isFinite(audio.duration)) audio.currentTime = seconds;
  }
}

// assets
const ASSETS = {
  bg: "https://i.postimg.cc/43VRTVXv/Qbn-Mi4s-Imgur-(1).png",
  infoBg: "",
  btnPrev: "https://file.garden/aNxawo8jlVkymd8s/joe%2008/election%20%2B%20music%20play/emaVVZr%20-%20Imgur.png",
  btnPlay: "https://file.garden/aNxawo8jlVkymd8s/joe%2008/election%20%2B%20music%20play/roCPjJ7%20-%20Imgur.png",
  btnPause: "https://file.garden/aNxawo8jlVkymd8s/joe%2008/election%20%2B%20music%20play/CxAJHDS%20-%20Imgur.png",
  btnNext: "https://file.garden/aNxawo8jlVkymd8s/joe%2008/election%20%2B%20music%20play/prB8JyH%20-%20Imgur.png",
  volIcon: "https://file.garden/aNxawo8jlVkymd8s/joe%2008/election%20%2B%20music%20play/fIQkAed%20-%20Imgur.png"
};

function changePlaylist(newPlaylist) {
  activePlaylist = newPlaylist;
  activePlaylist.currentSongIndex = 0;

  updateUI(activePlaylist);

  const audio = getAudioElement();
  const song = activePlaylist.getCurrentSong();

  if (song) {
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
    backendPlay(audio)
      .then(() => updatePlayPauseIcon(true))
      .catch(() => updatePlayPauseIcon(false));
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
    ["Mississippi Girl", "Faith Hill", "https://i.postimg.cc/kGXCmsfr/Faith-Hill-Mississippi-Girl.jpg", "https://audio.jukehost.co.uk/01a25483-826c-71a5-9147-6d77f82d692a"],
    ["As Good As I Once Was", "Toby Keith", "https://i.postimg.cc/FKZn44qy/As-Good-as-I-Once-Was.png", "https://audio.jukehost.co.uk/01a25486-9a5b-7238-b750-b4452f1e38f2"],
    ["Viva La Vida", "Coldplay", "https://i.postimg.cc/0yNCwwH9/Coldplay-Viva-la-Vida.jpg", "https://audio.jukehost.co.uk/01a25488-c508-73be-9af9-6c0cff327326"]
  ];

  if (activePlaylist.songs.length === 0) {
    defaultSongs.forEach(data => activePlaylist.addSong(new Song(...data)));
  }

  // inject CSS
  const style = document.createElement("style");
  style.textContent = `
    #player {
      border: 3px solid #F8F8F8;
      display: flex;
      flex-direction: row;
      height: 191px;
      background:
          url("${ASSETS.bg}") center / 100% 100% no-repeat,
          linear-gradient(128deg, #f4f7fb 0%, #dce6ed 30%, #9cb4c7 53%, #f2f6fa 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 2px 8px rgba(0,0,0,.18);
      font-family: sans-serif;
    }
    #display-box { display: flex; align-items: center; width: 50%; }
    #cover { width: 176px; height: 176px; object-fit: contain; border: .125em solid #243956; box-shadow: inset 0 0 0 1px rgba(255,255,255,.4), 0 2px 6px rgba(0,0,0,.25); }
    #info-container {
      display: flex;
      flex-direction: row;
      height: 178px; width: 127px; margin-top: 3px;
      color: black;
      background:
          linear-gradient(
              180deg,
              rgba(255,255,255,.88),
              rgba(238,243,251,.82),
              rgba(214,223,239,.78)
          );
      border-left: 1px solid rgba(90,110,150,.35);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.75);
    }
    #song-info { width: 100%; padding: 5px; }
    #title { font-weight: bold; font-size: 16px; color: #243956; text-shadow: 0 1px 0 rgba(255,255,255,.95); }
    #artist { font-size: 12px; color: #17191e; letter-spacing: .15px; }
    #controls-container {
      display: flex; flex-direction: column; align-items: center;
      margin: 10px; width: 100%; padding-top: 15px;
    }
    #player .is-vertical #volumeSlider {
      width: 125px; margin: 0;
    }
    #controls { display: flex; flex-direction: row; justify-content: center; width: 80%; gap: 5px; cursor: pointer; }
    #controls img { transition: transform 0.1s; }
    #controls img:active { transform: scale(0.95); }
    #progress-bar-container { width: 100%; }
    #progress-bar { width: 80%; margin: auto; display: flex; margin-top: 20px; cursor: pointer; }
    #volume-container { display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 1em; }
    #volume-display { font-weight: bold; display: none; }

    #player {
      --w7-sdt-w: 10px;
      --w7-sdt-h: 18px;
      --w7-surface: #f0f0f0;
      --w7-sdt-icon: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAASCAYAAABit09LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAC7SURBVHgBlZLBCYQwEEVj9CDYgRfbswF7sRAbsArPdhBICDmEzPoDE9CdXeKH0eHP48fINOrSPM+k/mhd16YDtCyLmqZJhM7zxIs6PAF570WQAzJIRLkksd89DUl939eB1Ym3b0wpiQBmIYSXiTFGZYwRgWEY6o8uIPQLZGlu2rYtP54L3g3c912N45gHSEahh4dZERZj2zZyztFxHLnQw/vaLIattbmeULkMdg6XxLFaa3WB7MlCirTIHxVUkxicbwSEAAAAAElFTkSuQmCC");
      --w7-sdt-icon-h: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAASCAMAAABVab95AAAAWlBMVEUAAAAAjf8AVpo8f7G44/v5/f7l9P3g8/za8Pzp9v32+/7u+f695v2z4PmWvdjr9/1onMKu3vjQ4e2Zv9l+pcJLc5GTu9eMtNGCqseLrcVhlbt0l7BWfptOdpOMIi2BAAAAA3RSTlMADUenYG6gAAAAWklEQVQI113GRwKAIAwEwCBBRaUo9vL/b0qWG3MaaqKG2FBcDCw3aWPB6NwW6nYgHUoHaQ9VxwlGKUPVwC7joOlIgeeZQ3pJnd46Z/2miNTqbZl8918efj2yH/8dBY1fB+zGAAAAAElFTkSuQmCC");
      --w7-sdt-icon-a: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAASCAYAAABit09LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACsSURBVHgB3ZKxCoMwEIYvJWOn0r10LHTuVDp1KIU+RN+gT9FZ6AP0LYqDY+nQWXAScXMQdRYh+ouRqEF0cPGHHJfcl7sbfkaFroYlqEefx5lxQK/blu6rjRZ6R34RLcFxAWSkmRZEbUkeLWigZgVymZhuoid264lGjwMvTkhmtYsqvKEGMQQY43jYNwoy//7t0j31b8DPXyBOcVYe5Kr9mDpKdoY6ndoCrDNyDnRZRNbxQWFyAAAAAElFTkSuQmCC");
    }

        #player input[type=range] {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          background: transparent;
          padding: 10px 1px;
          width: 100%;
        }
        #player input[type=range]:focus-visible {
          outline: 1px dotted #000;
        }

        #player input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          background: var(--w7-sdt-icon);
          filter: drop-shadow(1px 1px 0 rgba(0, 0, 0, 0.125));
          height: var(--w7-sdt-h);
          transform: translateY(-7px);
          width: var(--w7-sdt-w);
        }
        #player input[type=range]::-webkit-slider-thumb:hover {
          background: var(--w7-sdt-icon-h);
        }
        #player input[type=range]::-webkit-slider-thumb:active {
          background: var(--w7-sdt-icon-a);
        }

        #player input[type=range]::-moz-range-thumb {
          background: var(--w7-sdt-icon);
          border: 0;
          border-radius: 0;
          filter: drop-shadow(1px 1px 0 rgba(0, 0, 0, 0.125));
          height: var(--w7-sdt-h);
          width: var(--w7-sdt-w);
        }
        #player input[type=range]::-moz-range-thumb:hover {
          background: var(--w7-sdt-icon-h);
        }
        #player input[type=range]::-moz-range-thumb:active {
          background: var(--w7-sdt-icon-a);
        }

        #player input[type=range]::-webkit-slider-runnable-track {
          background: var(--w7-surface);
          box-shadow: inset 1px 1px 1px #999, inset -1px 0 #999, 0 1px #fff;
          box-sizing: border-box;
          height: 3px;
          width: 100%;
        }
        #player input[type=range]::-moz-range-track {
          background: var(--w7-surface);
          box-shadow: inset 1px 1px 1px #999, inset -1px 0 #999, 0 1px #fff;
          box-sizing: border-box;
          height: 3px;
          width: 100%;
        }

        #player .is-vertical {
          display: inline-block;
          height: 150px;
          transform: translateY(50%);
          width: 4px;
        }
        #player .is-vertical > input[type=range] {
          height: 4px;
          margin: 0 16px 0 10px;
          transform: rotate(270deg) translateX(calc(-50% + 8px));
          transform-origin: left;
          width: 150px;
        }
        #player .is-vertical > input[type=range]::-webkit-slider-thumb {
          transform: translateY(-8px) scaleX(-1);
        }
        #player .is-vertical > input[type=range]::-moz-range-thumb {
          transform: translateY(2px) scaleX(-1);
        }

  `;
  document.head.appendChild(style);

  // create HTML
  const playerContainer = document.createElement("div");
corrr = '\n              <h2>THE CONGRESSIONAL TRAIL</h2>            \n';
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
      <img src="${ASSETS.volIcon}" alt="Volume" style="margin-bottom: 1em;">
      <div class="is-vertical" style="height: 126px;">
        <input type="range" id="volumeSlider" min="0" max="9" step="1" value="1">
      </div>
      <span id="volume-display" style="font-weight: bold; display: none;">1</span>
    </div>
  `;

  gameWindow.insertAdjacentElement("afterend", playerContainer);

  // set up audio & logic
  const audio = getAudioElement();
  const startSong = activePlaylist.getCurrentSong();
  if (startSong) backendSetSrcAndLoad(startSong, audio);
  backendSetVolume(audio, currentVolume / 9);

  const playPauseBtn = document.getElementById("playPauseButton");
  const prevBtn = document.getElementById("prevButton");
  const nextBtn = document.getElementById("nextButton");
  const progressBar = document.getElementById("progress-bar");
  const volumeSlider = document.getElementById("volumeSlider");
  const volDisplay = document.getElementById("volume-display");

  // play/pause
  playPauseBtn.addEventListener("click", () => {
    if (isYouTubeSong(ytCurrentSong())) {
      const isPlaying = window.YT?.PlayerState
        ? ytPlayer?.getPlayerState?.() === YT.PlayerState.PLAYING
        : false;
      if (isPlaying) {
        backendPause(audio);
        updatePlayPauseIcon(false);
      } else {
        backendPlay(audio)
          .then(() => updatePlayPauseIcon(true))
          .catch(() => updatePlayPauseIcon(false));
      }
      return;
    }

    if (audio.paused) {
      backendPlay(audio)
        .then(() => updatePlayPauseIcon(true))
        .catch(() => updatePlayPauseIcon(false));
    } else {
      backendPause(audio);
      updatePlayPauseIcon(false);
    }
  });

  // next/prev
  const playSongAtIndex = () => {
    const song = activePlaylist.getCurrentSong();
    if (!song) return;
    updateUI(activePlaylist);
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
    progressBar.value = 0;
    backendPlay(audio)
      .then(() => updatePlayPauseIcon(true))
      .catch(() => updatePlayPauseIcon(false));
  };

  ytHooks.onEnded = () => {
    activePlaylist.playNext();
    playSongAtIndex();
  };

  ytHooks.onProgress = (current, duration) => {
    if (duration > 0) progressBar.value = (current / duration) * 100;
  };

  nextBtn.addEventListener("click", () => {
    activePlaylist.playNext();
    playSongAtIndex();
  });

  prevBtn.addEventListener("click", () => {
    activePlaylist.playPrevious();
    playSongAtIndex();
  });

  // progress bar
  audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration)) {
      const progress = (audio.currentTime / audio.duration) * 100;
      progressBar.value = progress;
    }
  });

  const advancePlaylist = () => {
    activePlaylist.playNext();
    playSongAtIndex();
  };

  audio.addEventListener("ended", advancePlaylist);

  // native progress click-to-seek functionality
  progressBar.addEventListener("click", (e) => {
    const duration = backendGetDuration();
    if (duration > 0) {
      const rect = progressBar.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.right - rect.left;
      backendSeekTo((clickX / width) * duration);
    }
  });

  // volume
  volumeSlider.addEventListener("input", (e) => {
    currentVolume = parseInt(e.target.value, 10);
    volDisplay.textContent = currentVolume;
    backendSetVolume(audio, currentVolume / 9);
  });

  // initial play
  updateUI(activePlaylist);
  startYTProgressPump();
  backendPlay(audio)
    .then(() => updatePlayPauseIcon(true))
    .catch(() => updatePlayPauseIcon(false));
}
setupMusicPlayer();
//#endcode
