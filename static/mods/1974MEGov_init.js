campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 1974,
            "display_year": "1974MEGov",
            "summary": "<p>It looked to be another average midterm. Then came Watergate and Richard Nixon’s resignation. Here in Maine, popular two-term governor Ken Curtis can’t run again.</p><p>In his place, the Democrats have nominated George Mitchell, a South Portland lawyer running on a “One Maine” platform.</p><p>His Republican opponent is James Erwin, the former attorney general who came within 890 votes of beating Curtis in 1970.</p><p>Then there’s Jim Longley. The Lewiston insurance man missed the filing deadline for the Democratic primary. Now he’s running as an independent on a promise to cut waste in Augusta.</p><p>With prices going up and public confidence in government at a low ebb, this ought to be a walk for Mitchell. Just how many votes can Longley take away from him?</p>",
            "image_url": "https://file.garden/aNtjn2887DiA_8HP/Maine74.png",
            "winning_electoral_vote_number": 0,
            "advisor_url": "https://file.garden/aNtjn2887DiA_8HP/ghrwe.png",
            "recommended_reading": "<div style='overflow-y:scroll;height:370px;'><p><h4 style='margin-top: 0.5em;'>Maine Lore</h4><a href='https://digitalarchives.maine.gov/view/334962' target='_blank'>Maine State Archives 1974 election returns</a><br><a href='https://mainepoliticaldata.com/data/#results' target='_blank'>Maine Political Data - Town and County results</a> <br><a href='https://digitalmaine.com/books/149/' target='_blank'>The Year of the Longley</a> <br><a href='https://en.wikipedia.org/wiki/1974_Maine_gubernatorial_election' target='_blank'>1974 Maine gubernatorial election</a> <br><a href='https://www.nytimes.com/1974/11/07/archives/maines-surprise-victor-james-b-longley-dire-predictions.html' target='_blank'>Maine's Surprise Victor James B. Longley</a><h4>Message from developers!</h4><p>Hey thanks for playing my first mod! This was something I wanted to do for a long time, New England politics is just as fascinating as it is confusing.  <br> This election really started New England's tendency to vote for independents. Like Lowell Weicker, Bernie Sanders, Angus King, and Lincoln Chafee. <br>IRL my grandpa actually knew most of these Maine figures like Kenneth Curtis, Ed Muskie, and Bill Hathaway. He also had a feud with Longley in the 1970s lmao. In the works is other Maine mods and even a Presidential election.... <br> <br> <br><img src='https://preview.redd.it/1974-maine-gubernatorial-election-v0-jgxh3urp6q7d1.jpeg?auto=webp&s=ad28b7c69fcf75b1565cf76f7b36f5ae4573190e' width='300px'></img><br> <br>Credits<br> Writing: TrickledownTwinkanomics, editing by bigglesuede. <br>Coding and music player: bigglesuede. Misc coding: HelloLyndon, and TrickledownTwinkanomics<br> Banner image: minticulus<br> Ending meme: u/franandwood <br> Misc photos: GettyImages and Maine Memory Network<br> Writing was checked using Grammarly</p></div>",
            "has_visits": 0,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg",
            "recommended_reading_enabled": true
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 20,
        "year": 1974,
        "is_premium": 0,
        "display_year": "1974MEGov - Think About It!"
    }
];

RecReading = true;

campaignTrail_temp.credits = "<button onclick='credits()'>trickledowntwinkanomics and bigglesuede</button>";

// necessary so that the right election files are loaded -SM
setInterval(() => {
    const electionSelect = document.getElementById("election_id");
    if (electionSelect) {
        if (electionSelect.value === "20") {
            campaignTrail_temp.code2_id = "1974MEGov";
        }
    }
}, 100);

credits = function() {
    c = [
        "Writing: TrickledownTwinkanomics, editing by bigglesuede.",
        "Coding and music player: bigglesuede. Misc coding: HelloLyndon, and TrickledownTwinkanomics",
        "Banner image: minticulus",
        "Ending meme: u/franandwood",
        "Misc photos: GettyImages and Maine Memory Network",
        "Writing was checked using Grammarly"
    ]
    text = "CREDITS:\n\n"
    for (i in c) {
        text += c[i] + "\n"
    }
    alert(text)
}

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
            "global_variance": 0.01,
            "state_variance": 0.005,
            "question_count": 15,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 92,
        "fields": {
            "first_name": "James B.",
            "last_name": "Longley",
            "election": 20,
            "party": "Independent",
            "state": "Lewiston",
            "priority": 1,
            "description": "<p>Jim Longley is the owner of Longley Associates of Lewiston. He has made a name for himself serving on Governor Curtis’s Maine Management and Cost Survey Commission. He attempted to run for the Democratic nomination, but forgot to submit the paperwork on time. Therefore, he is running as an independent against Muskie protégé George Mitchell and former Attorney General of Maine James Erwin.</p><p>His outsider credentials are being put to the test in a year when distrust in government has hit an all-time high. The polls show him third behind Mitchell and Erwin. Can he ride the waves of dissatisfaction to the Blaine House? Or will Gerry Ford's pardon make Mitchell Maine's next governor?</p>",
            "color_hex": "#858981",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://file.garden/aNtjn2887DiA_8HP/longley-2.jpg",
            "electoral_victory_message": "<h3>Holy smokes, Jim, you won!</h3><p>Everyone thought Mitchell had it in the bag, but I guess the media was wrong. You get some calls from Mitchell and Erwin, and they are all polite. You embrace your wife and kids before stepping in front of the cameras.</p><p>You honor your pledge to serve one term and retire in 1979. Your time is defined by spats with the state legislature, Native American activists, banning billboards, and trying to keep the peace.</p><p>Joe Brennan will succeed you in the Blaine House. You make it a year of retirement before succumbing to cancer in 1980. Your son, Jim Jr., will go on to be a congressman before losing to Angus King in 1998.</p>",
            "electoral_loss_message": "<h3>Well, Jim, this was to be expected.</h3><p>Mitchell has ridden the blue wave to the Blaine House, and from the looks of it, most Republicans have been victims. Though that Bill Cohen has somehow survived and won in a landslide. Maybe he will be important someday? And down in the 1st District, some 26-year-old named Dave Emery beat Peter Kyros.</p><p>As for you, go home and get some rest. You still have your insurance agency to look after.</p>",
            "no_electoral_majority_message": "",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 93,
        "fields": {
            "first_name": "George J.",
            "last_name": "Mitchell",
            "election": 20,
            "party": "Democrat",
            "state": "Maine",
            "priority": 2,
            "description": "",
            "color_hex": "#1874b2",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.irishamerica.com/wp-content/uploads/2022/05/1999-george-mitchell-945x1024.jpg",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": "",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 94,
        "fields": {
            "first_name": "James",
            "last_name": "Erwin",
            "election": 20,
            "party": "Republican",
            "state": "Maine",
            "priority": 3,
            "description": "",
            "color_hex": "#c32932",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": "",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 95,
        "fields": {
            "first_name": "Stanley",
            "last_name": "Leen Jr./Others",
            "election": 20,
            "party": "Independent / Others",
            "state": "Maine",
            "priority": 4,
            "description": "",
            "color_hex": "#b28535",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": "",
            "description_as_running_mate": "",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 99,
        "fields": {
            "first_name": "",
            "last_name": "",
            "election": 20,
            "party": "",
            "state": "Maine",
            "priority": 7,
            "description": "",
            "color_hex": "#999999",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "",
            "electoral_loss_message": "",
            "no_electoral_majority_message": "",
            "description_as_running_mate": "",
            "candidate_score": 1,
            "running_mate": true
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 1,
        "fields": {
            "candidate": 92,
            "running_mate": 99
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            92,
            93,
            94,
            95
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            92,
            93,
            94,
            95
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#38571a",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#f8f8f8",
    "description_text_color": "#000000",
    "main_color": "#002e7a",
    "secondary_color": "#38571a",
    "secondary_hover_color": "",
    "scrollbar_color": "#38571a #e7eadf",
    "scrollbar_width": "auto",
    "image_border": "4px solid #ffffff",
    "ui_text_color": "#ffffff"
};

jet_data = {
    "headerColor": "#38571a",
    "headerTextColor": "#ffffff",
    "windowColor": "#002e7a",
    "containerColor": "#002e7a",
    "innerWindowColor": "#38571a",
    "innerWindowTextColor": "#000000",
    "descriptionWindowColor": "#f8f8f8",
    "descriptionWindowTextColor": "#000000",
    "startButtonColor": "#38571a",
    "bannerImageUrl": "https://file.garden/aNtjn2887DiA_8HP/me%20(2).png",
    "backgroundImageUrl": "https://www.portlandoldport.com/wp-content/uploads/2023/12/TBT-XMAS.jpg",
    "gameTitle": "The Pine Tree Trail",
    "customQuote": "\"My election says the voters are no longer going to tolerate partisan politics\" - James B. Longley",
    "quoteTextColor": "#ffffff",
    "endingTextColor": "#ffffff",
    "modBoxTheme": {
        "header_color": "#38571a",
        "header_text_color": "#ffffff",
        "header_image_url": "",
        "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
        "header_font": "",
        "header_margin": "",
        "description_background_color": "#f8f8f8",
        "description_text_color": "#000000",
        "main_color": "#002e7a",
        "secondary_color": "#002e7a",
        "secondary_hover_color": "#264d8e",
        "scrollbar_color": "#38571a #e7eadf",
        "scrollbar_width": "auto",
        "image_border": "4px solid #ffffff",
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
      #game_window #state_info h3, #game_window #overall_result h3,
      #game_window #state_result h3, #game_window .overlay_window h3,
      #game_window .inner_window_question h3 {
          background-color: #38571a;
          background-image: linear-gradient(#3e5e20, #365419) !important;
          color: #fff;
          border-color: #284310;
      }
  #map_container {
    background: #F8F8F8;
    border-radius: 2px;
    overflow: hidden;
  }
      #game_window .inner_window_sign_display {
          background-image: linear-gradient(#fafbf8, #f3f5f0);
          border-color: #c7cdbf;
      }
      #game_window #difficulty_mult, #game_window #difficulty_mult *,
      #game_window #final_results_description, #game_window #final_results_description * {
          color: #fff !important;
      }
      #game_window #final_results_description h3 {
          font-size: 1.65em;
          font-weight: 800;
          line-height: 1.12;
          padding: .42em .4em .12em;
          margin: 0;
          text-align: center;
      }
      #game_window #final_results_description p {
          line-height: 1.36;
          margin: .75em 1em 0;
      }
      #game_window #results_container { overflow-y: auto; }
      #game_window #menu_container, #game_window #overall_result_container,
      #game_window #state_result_container { background: transparent !important; }
      #game_window #overall_vote_statistics table { color: #111; }
      #game_window #overall_vote_statistics table span { color: transparent !important; }
      #wittyquote { color: #ffffff; }
      .game_header h2 { color: #ffffff; }
      .inner_window_w_desc { background-color: #38571a !important; color: #000000; }
      .inner_window_front, .person_description_window, .election_description_window, .description_window_small { background-color: #f8f8f8 !important; color: #000000; }
      .campaign_trail_start_emphasis { background-color: #38571a !important; }
      #game_window { background-image: linear-gradient(#04337d, #002d76) !important; }
      #game_window .game_header, #game_window .inner_window_w_desc { background-image: linear-gradient(#3c5b1e, #365419) !important; }
      #game_window .election_description_window, #election_description_window {
          max-height: 245px;
          overflow-y: scroll !important;
          scrollbar-color: #38571a #e7eadf;
          scrollbar-gutter: stable;
          box-sizing: border-box;
          line-height: 1.36;
          padding: 8px 12px;
      }
      #game_window #election_summary { display: flow-root; padding: 1em 1em 1em 0; }
      #game_window #election_summary p:first-child { margin-top: 0; }
      #game_window .person_description_window { overflow-y: auto; line-height: 1.32; }
      #game_window #inner_window_4:has(#running_mate_form) { visibility: hidden; }
      #game_window #game_options select { color: #142409; opacity: 1; }
      #game_window #state_result, #game_window #overall_election_details, #menu_container, #game_window #state_info, #game_window #overall_result, #game_window #state_result_data_summary { overflow-y: auto; }
    `;
    document.head.appendChild(style);
}

corrr = "\n              <h2>The Pine Tree Trail</h2><font id=\"wittyquote\" size=\"4\"><em>\"My election says the voters are no longer going to tolerate partisan politics\" - James B. Longley</em></font>\n            ";

(function () {
const theme = window.nct_stuff?.themes?.[window.nct_stuff.selectedTheme] || {};

theme.coloring_title     = "#38571a";
theme.coloring_window    = "#002e7a";
theme.coloring_container = "#002e7a";
theme.header_image = "https://i.imgur.com/1DVRiXN.png";
theme.body_background = "https://www.portlandoldport.com/wp-content/uploads/2023/12/TBT-XMAS.jpg";

applyTheme(theme);
const game = document.getElementById("game_window");
campaignTrail_temp.HomeStateText = "Hometown:";
campaignTrail_temp.candidate_dropout_json = [];
const direct = campaignTrail_temp.game_types?.find(type => type.id === 0);
if (direct) {
    direct.active = true;
    direct.name = "Statewide popular vote";
    direct.desc = "The candidate with the most votes across Maine’s 16 counties wins the Blaine House.";
    campaignTrail_temp.default_game_type = 0;
}
let back = false;
document.addEventListener("click", event => {
    back = !!event.target.closest("#opponent_selection_id_back");
}, true);
const observer = new MutationObserver(records => {
    if (campaignTrail_temp.election_json[0]?.fields.display_year !== "1974MEGov") {
        observer.disconnect();
        return;
    }
    const game = document.getElementById("game_window");
    if (!game) return;
    if (game.querySelector("#running_mate_id_button")) {
        game.querySelector(back ? "#running_mate_id_back" : "#running_mate_id_button").click();
        return;
    }
    const mode = game.querySelector("#game_type_id");
    if (mode && !mode.disabled) {
        mode.value = direct ? "0" : "1";
        mode.selectedOptions[0].textContent = "Statewide popular vote";
        mode.disabled = true;
        game.querySelector("#opponent_selection_description_window").textContent =
            "The candidate with the most votes across Maine’s 16 counties wins the Blaine House.";
    }
    game.querySelector('#sort_tab option[value="2"]')?.remove();
    for (const record of records) {
        for (const root of record.addedNodes) {
            if (!root.isConnected || !game.contains(root)) continue;
            const nodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            for (let node = root; node; node = nodes.nextNode()) {
                if (node.nodeType !== 3 || node.parentElement?.closest("script,style")) continue;
                const label = node.data.replace(/STATE RESULTS/g, "COUNTY RESULTS")
                    .replace(/STATE SUMMARY/g, "COUNTY SUMMARY")
                    .replace(/State Results/g, "County Results").replace(/Results by State/g, "Results by County")
                    .replace(/State Summary/g, "County Summary").replace(/State Details/g, "County Details")
                    .replace(/ELECTORAL VOTES/g, "STATEWIDE VOTE").replace(/Latest Polls\/Electoral Map/g, "Latest Polls/County Map")
                    .replace(/Data by State/g, "Data by County").replace(/Closest States/g, "Closest Counties")
                    .replace(/View states by/g, "View counties by").replace(/a state to view/g, "a county to view")
                    .replace(/for that state/g, "for that county").replace(/Select a state/g, "Select a county")
                    .replace(/No state selected/g, "No county selected").replace(/No state results/g, "No county results")
                    .replace(/National Results/g, "Statewide Results").replace(/NATIONAL RESULTS/g, "STATEWIDE RESULTS")
                    .replace(/Select a State/g, "Select a County").replace(/this state are/g, "this county are")
                    .replace(/State Margins/g, "County Margins").replace(/National Polls/g, "Statewide Polls");
                if (label !== node.data) node.data = label;
            }
        }
    }
});
observer.observe(document.body, { childList: true, subtree: true });

})();

window.maineTooltipCleanup?.();

(function () {
    window.maineRadioCleanup?.();
    const game = document.getElementById("game_window");
    if (!game) return;

    const songs = [
        { title: "King of the Road", artist: "Roger Miller", youtube: "oHtoayjVLAY" },
        { title: "Help Me", artist: "Joni Mitchell", youtube: "edUhlRxyGOY" },
        { title: "Heroes Are Hard to Find", artist: "Fleetwood Mac", youtube: "Id8e30G6064" },
        { title: "Whatever Gets You Thru the Night", artist: "John Lennon", youtube: "6lFTD9O-XMw" },
        { title: "Rock Your Baby", artist: "George McCrae", youtube: "6Q15-kql1YE" },
        { title: "Crying in the Night", artist: "Buckingham Nicks", youtube: "zEdKlpeJOi0" },
	{ title: "Mockingbird", artist: "James Taylor and Carly Simon", youtube: "pcK5U3J0i_8" }
    ];
    const radioPhoto = "data:image/webp;base64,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cz0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3JpZ2h0cy8iIHhtbG5zOmNycz0iaHR0cDovL25zLmFkb2JlLmNvbS9jYW1lcmEtcmF3LXNldHRpbmdzLzEuMC8iIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTggKE1hY2ludG9zaCkiIHhtcDpDcmVhdGVEYXRlPSIyMDE5LTA2LTA2VDE4OjEwOjUxIiB4bXA6TW9kaWZ5RGF0ZT0iMjAxOS0wNi0xOFQxMzo0MjoxMC0wNDowMCIgeG1wOlJhdGluZz0iMSIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAxOS0wNi0xOFQxMzo0MjoxMC0wNDowMCIgeG1wOkxhYmVsPSIkJCQvQnJpZGdlL1ByZWZlcmVuY2VzL0xhYmVsL0dyZWVuPUFwcHJvdmVkIiBhdXg6U2VyaWFsTnVtYmVyPSIzMDE3NzY3IiBhdXg6TGVuc0luZm89IjI0MC8xMCA3MDAvMTAgMjgvMTAgMjgvMTAiIGF1eDpMZW5zPSIyNC4wLTcwLjAgbW0gZi8yLjgiIGF1eDpMZW5zSUQ9IjE0NyIgYXV4OkltYWdlTnVtYmVyPSIxNDA5NjIiIGF1eDpBcHByb3hpbWF0ZUZvY3VzRGlzdGFuY2U9IjUwLzEwMCIgcGhvdG9zaG9wOkRhdGVDcmVhdGVkPSIyMDE5LTA2LTA2VDE4OjEwOjUxLjA5NiIgcGhvdG9zaG9wOkNyZWRpdD0iRGFyaW4gU2NobmFiZWwgwqkyMDE5IENvdXJ0ZXN5IG9mIFJNIFNvdGhlYnkncyIgcGhvdG9zaG9wOlNvdXJjZT0iRGFyaW4gU2NobmFiZWwgwqkyMDE5IENvdXJ0ZXN5IG9mIFJNIFNvdGhlYnkncyIgcGhvdG9zaG9wOkNvbG9yTW9kZT0iMyIgcGhvdG9zaG9wOklDQ1Byb2ZpbGU9InNSR0IgSUVDNjE5NjYtMi4xIiBwaG90b3Nob3A6SGlzdG9yeT0iMjAxOS0wNi0xOFQxMzo0MjowOS0wNDowMCYjeDk7RmlsZSBURzE5X3IwMDA0XzAyMS50aWYgb3BlbmVkJiN4QTsiIHhtcE1NOkRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDo4MzJmMzk4Ni0yNGY2LWQ1NDItOGE5Yy1hYmY5ZDAwZTAzYzAiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0iMEQ3MDM2QzZFQUE4NzFBODUxOTdEOENCM0MzQzNCRUUiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MDNmMTJmZjMtZmE5Yy00MmJiLWEzMWYtZWY0OTE3MzczNmFiIiBkYzpmb3JtYXQ9ImltYWdlL2pwZWciIHhtcFJpZ2h0czpNYXJrZWQ9IlRydWUiIGNyczpWZXJzaW9uPSIxMS4zLjEiIGNyczpQcm9jZXNzVmVyc2lvbj0iMTEuMCIgY3JzOldoaXRlQmFsYW5jZT0iQ3VzdG9tIiBjcnM6VGVtcGVyYXR1cmU9IjUyNTAiIGNyczpUaW50PSIrMiIgY3JzOlNhdHVyYXRpb249Ii0yNSIgY3JzOlNoYXJwbmVzcz0iMTI5IiBjcnM6THVtaW5hbmNlU21vb3RoaW5nPSIwIiBjcnM6Q29sb3JOb2lzZVJlZHVjdGlvbj0iMjUiIGNyczpWaWduZXR0ZUFtb3VudD0iMCIgY3JzOlNoYWRvd1RpbnQ9IjAiIGNyczpSZWRIdWU9IjAiIGNyczpSZWRTYXR1cmF0aW9uPSIwIiBjcnM6R3JlZW5IdWU9IjAiIGNyczpHcmVlblNhdHVyYXRpb249IjAiIGNyczpCbHVlSHVlPSIwIiBjcnM6Qmx1ZVNhdHVyYXRpb249IjAiIGNyczpWaWJyYW5jZT0iMCIgY3JzOkh1ZUFkanVzdG1lbnRSZWQ9IjAiIGNyczpIdWVBZGp1c3RtZW50T3JhbmdlPSIwIiBjcnM6SHVlQWRqdXN0bWVudFllbGxvdz0iMCIgY3JzOkh1ZUFkanVzdG1lbnRHcmVlbj0iMCIgY3JzOkh1ZUFkanVzdG1lbnRBcXVhPSIwIiBjcnM6SHVlQWRqdXN0bWVudEJsdWU9IjAiIGNyczpIdWVBZGp1c3RtZW50UHVycGxlPSIwIiBjcnM6SHVlQWRqdXN0bWVudE1hZ2VudGE9IjAiIGNyczpTYXR1cmF0aW9uQWRqdXN0bWVudFJlZD0iMCIgY3JzOlNhdHVyYXRpb25BZGp1c3RtZW50T3JhbmdlPSIwIiBjcnM6U2F0dXJhdGlvbkFkanVzdG1lbnRZZWxsb3c9IjAiIGNyczpTYXR1cmF0aW9uQWRqdXN0bWVudEdyZWVuPSIwIiBjcnM6U2F0dXJhdGlvbkFkanVzdG1lbnRBcXVhPSIwIiBjcnM6U2F0dXJhdGlvbkFkanVzdG1lbnRCbHVlPSIwIiBjcnM6U2F0dXJhdGlvbkFkanVzdG1lbnRQdXJwbGU9IjAiIGNyczpTYXR1cmF0aW9uQWRqdXN0bWVudE1hZ2VudGE9IjAiIGNyczpMdW1pbmFuY2VBZGp1c3RtZW50UmVkPSIwIiBjcnM6THVtaW5hbmNlQWRqdXN0bWVudE9yYW5nZT0iMCIgY3JzOkx1bWluYW5jZUFkanVzdG1lbnRZZWxsb3c9IjAiIGNyczpMdW1pbmFuY2VBZGp1c3RtZW50R3JlZW49IjAiIGNyczpMdW1pbmFuY2VBZGp1c3RtZW50QXF1YT0iMCIgY3JzOkx1bWluYW5jZUFkanVzdG1lbnRCbHVlPSIwIiBjcnM6THVtaW5hbmNlQWRqdXN0bWVudFB1cnBsZT0iMCIgY3JzOkx1bWluYW5jZUFkanVzdG1lbnRNYWdlbnRhPSIwIiBjcnM6U3BsaXRUb25pbmdTaGFkb3dIdWU9IjAiIGNyczpTcGxpdFRvbmluZ1NoYWRvd1NhdHVyYXRpb249IjAiIGNyczpTcGxpdFRvbmluZ0hpZ2hsaWdodEh1ZT0iMCIgY3JzOlNwbGl0VG9uaW5nSGlnaGxpZ2h0U2F0dXJhdGlvbj0iMCIgY3JzOlNwbGl0VG9uaW5nQmFsYW5jZT0iMCIgY3JzOlBhcmFtZXRyaWNTaGFkb3dzPSIwIiBjcnM6UGFyYW1ldHJpY0RhcmtzPSIwIiBjcnM6UGFyYW1ldHJpY0xpZ2h0cz0iMCIgY3JzOlBhcmFtZXRyaWNIaWdobGlnaHRzPSIwIiBjcnM6UGFyYW1ldHJpY1NoYWRvd1NwbGl0PSIyNSIgY3JzOlBhcmFtZXRyaWNNaWR0b25lU3BsaXQ9IjUwIiBjcnM6UGFyYW1ldHJpY0hpZ2hsaWdodFNwbGl0PSI3NSIgY3JzOlNoYXJwZW5SYWRpdXM9IisxLjAiIGNyczpTaGFycGVuRGV0YWlsPSIyNSIgY3JzOlNoYXJwZW5FZGdlTWFza2luZz0iMCIgY3JzOlBvc3RDcm9wVmlnbmV0dGVBbW91bnQ9IjAiIGNyczpHcmFpbkFtb3VudD0iMCIgY3JzOkNvbG9yTm9pc2VSZWR1Y3Rpb25EZXRhaWw9IjUwIiBjcnM6Q29sb3JOb2lzZVJlZHVjdGlvblNtb290aG5lc3M9IjUwIiBjcnM6TGVuc1Byb2ZpbGVFbmFibGU9IjAiIGNyczpMZW5zTWFudWFsRGlzdG9ydGlvbkFtb3VudD0iMCIgY3JzOlBlcnNwZWN0aXZlVmVydGljYWw9IjAiIGNyczpQZXJzcGVjdGl2ZUhvcml6b250YWw9IjAiIGNyczpQZXJzcGVjdGl2ZVJvdGF0ZT0iMC4wIiBjcnM6UGVyc3BlY3RpdmVTY2FsZT0iMTAwIiBjcnM6UGVyc3BlY3RpdmVBc3BlY3Q9IjAiIGNyczpQZXJzcGVjdGl2ZVVwcmlnaHQ9IjAiIGNyczpQZXJzcGVjdGl2ZVg9IjAuMDAiIGNyczpQZXJzcGVjdGl2ZVk9IjAuMDAiIGNyczpBdXRvTGF0ZXJhbENBPSIwIiBjcnM6RXhwb3N1cmUyMDEyPSIrMS43NSIgY3JzOkNvbnRyYXN0MjAxMj0iKzEyIiBjcnM6SGlnaGxpZ2h0czIwMTI9Ii03OSIgY3JzOlNoYWRvd3MyMDEyPSIrODciIGNyczpXaGl0ZXMyMDEyPSItNDUiIGNyczpCbGFja3MyMDEyPSItMjUiIGNyczpDbGFyaXR5MjAxMj0iMCIgY3JzOkRlZnJpbmdlUHVycGxlQW1vdW50PSIwIiBjcnM6RGVmcmluZ2VQdXJwbGVIdWVMbz0iMzAiIGNyczpEZWZyaW5nZVB1cnBsZUh1ZUhpPSI3MCIgY3JzOkRlZnJpbmdlR3JlZW5BbW91bnQ9IjAiIGNyczpEZWZyaW5nZUdyZWVuSHVlTG89IjQwIiBjcnM6RGVmcmluZ2VHcmVlbkh1ZUhpPSI2MCIgY3JzOkRlaGF6ZT0iMCIgY3JzOlRleHR1cmU9IjAiIGNyczpUb25lTWFwU3RyZW5ndGg9IjAiIGNyczpDb252ZXJ0VG9HcmF5c2NhbGU9IkZhbHNlIiBjcnM6T3ZlcnJpZGVMb29rVmlnbmV0dGU9IkZhbHNlIiBjcnM6VG9uZUN1cnZlTmFtZT0iTWVkaXVtIENvbnRyYXN0IiBjcnM6VG9uZUN1cnZlTmFtZTIwMTI9IkN1c3RvbSIgY3JzOkNhbWVyYVByb2ZpbGU9IkFkb2JlIFN0YW5kYXJkIiBjcnM6Q2FtZXJhUHJvZmlsZURpZ2VzdD0iNzQ1M0IzQjRFMDQ0QzAwOTk3QTU1QzMwRDIwMDJBRUYiIGNyczpMZW5zUHJvZmlsZVNldHVwPSJMZW5zRGVmYXVsdHMiIGNyczpVcHJpZ2h0VmVyc2lvbj0iMTUxMzg4MTYwIiBjcnM6VXByaWdodENlbnRlck1vZGU9IjAiIGNyczpVcHJpZ2h0Q2VudGVyTm9ybVg9IjAuNSIgY3JzOlVwcmlnaHRDZW50ZXJOb3JtWT0iMC41IiBjcnM6VXByaWdodEZvY2FsTW9kZT0iMCIgY3JzOlVwcmlnaHRGb2NhbExlbmd0aDM1bW09IjM1IiBjcnM6VXByaWdodFByZXZpZXc9IkZhbHNlIiBjcnM6VXByaWdodFRyYW5zZm9ybUNvdW50PSI2IiBjcnM6VXByaWdodEZvdXJTZWdtZW50c0NvdW50PSIwIiBjcnM6SGFzU2V0dGluZ3M9IlRydWUiIGNyczpIYXNDcm9wPSJGYWxzZSIgY3JzOkFscmVhZHlBcHBsaWVkPSJUcnVlIiBjcnM6UmF3RmlsZU5hbWU9IlRHMTlfcjAwMDRfMDIxLk5FRiI+IDx4bXBNTTpIaXN0b3J5PiA8cmRmOlNlcT4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjZmMzE0NmQ0LWFmM2QtNDJlYy04ZjEyLWI4NTI5YjJiZDQzOSIgc3RFdnQ6d2hlbj0iMjAxOS0wNi0xMVQxMTowNzo1OC0wNDowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIENhbWVyYSBSYXcgMTEuMyIgc3RFdnQ6Y2hhbmdlZD0iL21ldGFkYXRhIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDowZjIyOWQ2ZC0wMjIyLTQxM2UtYWNiOS02OWZjODk5ZDRmY2IiIHN0RXZ0OndoZW49IjIwMTktMDYtMTFUMTQ6NDY6MTQtMDQ6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCBDYW1lcmEgUmF3IDExLjMuMSAoTWFjaW50b3NoKSIgc3RFdnQ6Y2hhbmdlZD0iL21ldGFkYXRhIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJkZXJpdmVkIiBzdEV2dDpwYXJhbWV0ZXJzPSJjb252ZXJ0ZWQgZnJvbSBpbWFnZS94LW5pa29uLW5lZiB0byBpbWFnZS90aWZmIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZjM4YWQxMi0wM2VjLTQ4NjQtODVmNi05YWYzY2I4NzRhNjEiIHN0RXZ0OndoZW49IjIwMTktMDYtMTFUMTY6MDI6MjItMDQ6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCBDYW1lcmEgUmF3IDExLjMuMSAoTWFjaW50b3NoKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0ic2F2ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6ZWFkZWVkNTYtMTFkMy00MGI0LWJjMTctY2QxNjAwZTI1NWI4IiBzdEV2dDp3aGVuPSIyMDE5LTA2LTE4VDEzOjQyOjEwLTA0OjAwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoTWFjaW50b3NoKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iY29udmVydGVkIiBzdEV2dDpwYXJhbWV0ZXJzPSJmcm9tIGltYWdlL3RpZmYgdG8gaW1hZ2UvanBlZyIvPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iZGVyaXZlZCIgc3RFdnQ6cGFyYW1ldGVycz0iY29udmVydGVkIGZyb20gaW1hZ2UvdGlmZiB0byBpbWFnZS9qcGVnIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDowM2YxMmZmMy1mYTljLTQyYmItYTMxZi1lZjQ5MTczNzM2YWIiIHN0RXZ0OndoZW49IjIwMTktMDYtMThUMTM6NDI6MTAtMDQ6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE5IChNYWNpbnRvc2gpIiBzdEV2dDpjaGFuZ2VkPSIvIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDplYWRlZWQ1Ni0xMWQzLTQwYjQtYmMxNy1jZDE2MDBlMjU1YjgiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNDJjYzM3NC0yNTJiLTFkNDYtYjBjMy1lNDY3YTE4ZTA0ODAiIHN0UmVmOm9yaWdpbmFsRG9jdW1lbnRJRD0iMEQ3MDM2QzZFQUE4NzFBODUxOTdEOENCM0MzQzNCRUUiLz4gPGRjOmNyZWF0b3I+IDxyZGY6U2VxPiA8cmRmOmxpPkRhcmluIFNjaG5hYmVsIMKpMjAxOSBDb3VydGVzeSBvZiBSTSBTb3RoZWJ5J3M8L3JkZjpsaT4gPC9yZGY6U2VxPiA8L2RjOmNyZWF0b3I+IDxkYzpyaWdodHM+IDxyZGY6QWx0PiA8cmRmOmxpIHhtbDpsYW5nPSJ4LWRlZmF1bHQiPkRhcmluIFNjaG5hYmVsIMKpMjAxOSBDb3VydGVzeSBvZiBSTSBTb3RoZWJ5J3M8L3JkZjpsaT4gPC9yZGY6QWx0PiA8L2RjOnJpZ2h0cz4gPHhtcFJpZ2h0czpVc2FnZVRlcm1zPiA8cmRmOkFsdD4gPHJkZjpsaSB4bWw6bGFuZz0ieC1kZWZhdWx0Ij5EYXJpbiBTY2huYWJlbCDCqTIwMTkgQ291cnRlc3kgb2YgUk0gU290aGVieSdzPC9yZGY6bGk+IDwvcmRmOkFsdD4gPC94bXBSaWdodHM6VXNhZ2VUZXJtcz4gPGNyczpUb25lQ3VydmU+IDxyZGY6U2VxPiA8cmRmOmxpPjAsIDA8L3JkZjpsaT4gPHJkZjpsaT4zMiwgMjI8L3JkZjpsaT4gPHJkZjpsaT42NCwgNTY8L3JkZjpsaT4gPHJkZjpsaT4xMjgsIDEyODwvcmRmOmxpPiA8cmRmOmxpPjE5MiwgMTk2PC9yZGY6bGk+IDxyZGY6bGk+MjU1LCAyNTU8L3JkZjpsaT4gPC9yZGY6U2VxPiA8L2NyczpUb25lQ3VydmU+IDxjcnM6VG9uZUN1cnZlUmVkPiA8cmRmOlNlcT4gPHJkZjpsaT4wLCAwPC9yZGY6bGk+IDxyZGY6bGk+MjU1LCAyNTU8L3JkZjpsaT4gPC9yZGY6U2VxPiA8L2NyczpUb25lQ3VydmVSZWQ+IDxjcnM6VG9uZUN1cnZlR3JlZW4+IDxyZGY6U2VxPiA8cmRmOmxpPjAsIDA8L3JkZjpsaT4gPHJkZjpsaT4yNTUsIDI1NTwvcmRmOmxpPiA8L3JkZjpTZXE+IDwvY3JzOlRvbmVDdXJ2ZUdyZWVuPiA8Y3JzOlRvbmVDdXJ2ZUJsdWU+IDxyZGY6U2VxPiA8cmRmOmxpPjAsIDA8L3JkZjpsaT4gPHJkZjpsaT4yNTUsIDI1NTwvcmRmOmxpPiA8L3JkZjpTZXE+IDwvY3JzOlRvbmVDdXJ2ZUJsdWU+IDxjcnM6VG9uZUN1cnZlUFYyMDEyPiA8cmRmOlNlcT4gPHJkZjpsaT40LCAzMTwvcmRmOmxpPiA8cmRmOmxpPjY1LCA0OTwvcmRmOmxpPiA8cmRmOmxpPjEzMCwgMTI5PC9yZGY6bGk+IDxyZGY6bGk+MjA0LCAyMTM8L3JkZjpsaT4gPHJkZjpsaT4yNTUsIDIzMjwvcmRmOmxpPiA8L3JkZjpTZXE+IDwvY3JzOlRvbmVDdXJ2ZVBWMjAxMj4gPGNyczpUb25lQ3VydmVQVjIwMTJSZWQ+IDxyZGY6U2VxPiA8cmRmOmxpPjAsIDA8L3JkZjpsaT4gPHJkZjpsaT4yNTUsIDI1NTwvcmRmOmxpPiA8L3JkZjpTZXE+IDwvY3JzOlRvbmVDdXJ2ZVBWMjAxMlJlZD4gPGNyczpUb25lQ3VydmVQVjIwMTJHcmVlbj4gPHJkZjpTZXE+IDxyZGY6bGk+MCwgMDwvcmRmOmxpPiA8cmRmOmxpPjI1NSwgMjU1PC9yZGY6bGk+IDwvcmRmOlNlcT4gPC9jcnM6VG9uZUN1cnZlUFYyMDEyR3JlZW4+IDxjcnM6VG9uZUN1cnZlUFYyMDEyQmx1ZT4gPHJkZjpTZXE+IDxyZGY6bGk+MCwgMDwvcmRmOmxpPiA8cmRmOmxpPjI1NSwgMjU1PC9yZGY6bGk+IDwvcmRmOlNlcT4gPC9jcnM6VG9uZUN1cnZlUFYyMDEyQmx1ZT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+ICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPD94cGFja2V0IGVuZD0idyI/Pg==";
    const leatherTexture = "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Black_Leather.jpg/500px-Black_Leather.jpg";
    let current = 0;
    let shuffle = false;
    let lastVolume = .4;
    const style = document.createElement("style");
    style.id = "maine-radio-style";
    style.textContent = `
        #maine-radio, #maine-radio * { box-sizing: border-box; }
        #maine-radio { width: min(100%, 580px); margin: 8px auto 14px; padding: 9px; border: 1px solid #10110f; border-radius: 12px; color: #e5dfcb; font: 11px Arial, sans-serif; background: repeating-linear-gradient(117deg,#ffffff04 0 1px,#00000004 1px 3px),linear-gradient(145deg,#444540,#242521 42%,#1c1d1a); box-shadow: inset 0 1px 1px #74746b,inset 0 -2px 3px #0f100e,0 3px 7px #0005; }
        #maine-radio .radio-face { display: grid; grid-template-columns: 76px minmax(0,1fr) 76px; align-items: center; gap: 10px; padding: 9px 10px 10px; border: 1px solid #11120f; border-radius: 8px; background: repeating-linear-gradient(37deg,#ffffff05 0 1px,#00000006 1px 3px),linear-gradient(#33342f,#21221e); box-shadow: inset 0 1px 4px #10110f,0 1px #56574e; }
        #maine-radio .radio-side { display: grid; justify-items: center; gap: 5px; min-width: 0; }
        #maine-radio .radio-side label { color: #d4d0c1; font: bold 10px/1.15 Arial,sans-serif; letter-spacing: .07em; }
        #maine-radio button { font-family: Arial,sans-serif; cursor: pointer; }
        #maine-radio button:focus-visible, #maine-radio input:focus-visible { outline: 2px solid #f5b960; outline-offset: 3px; }
        #maine-radio button:disabled { opacity: 1 !important; cursor: default; color: #aaa79c; }
        #maine-radio .radio-knob { position: relative; display: grid; place-items: center; width: 53px; height: 53px; padding: 0; border: 2px solid #11120e; border-radius: 50%; background: radial-gradient(circle at 35% 28%,#53554e,#292b27 47%,#171814 69%,#080907 77%); color: #e8e0cd; box-shadow: 0 0 0 1px #87887b, 0 3px 4px #0009,inset 0 1px 2px #858477; }
        #maine-radio .radio-knob::before { content: ""; position: absolute; inset: 7px; border-radius: 50%; border: 1px solid #58594f; background: repeating-conic-gradient(#ffffff08 0deg 4deg,#00000012 4deg 8deg),radial-gradient(#393b32,#262821); }
        #maine-radio .radio-knob span { z-index: 1; font-size: 19px; color: #ded7c1; text-shadow: 0 1px #000; }
        #maine-radio .radio-knob[aria-pressed="true"] span { color: #eeba71; }
        #maine-radio .radio-volume-knob { cursor: default; }
        #maine-radio .radio-volume-knob::after { content: ""; position: absolute; width: 2px; height: 9px; top: 4px; left: calc(50% - 1px); background: #ddd6bd; transform-origin: 1px 21px; transform: rotate(var(--volume-angle,-27deg)); }
        #maine-radio .radio-volume { width: 64px; height: 16px; margin: 0; accent-color: #c6b79b; cursor: pointer; }
        #maine-radio .radio-middle { min-width: 0; }
        #maine-radio .radio-glass { border: 2px solid #97998d; border-top-color: #dbdcd0; border-left-color: #c3c3b6; border-bottom-color: #66675e; border-radius: 5px; background: linear-gradient(169deg,#ffffff0d 0 28%,transparent 29%),linear-gradient(#131511,#24251c); padding: 7px 8px 6px; box-shadow: 0 0 0 1px #080907,inset 0 0 5px #000; }
        #maine-radio .radio-scale { position: relative; height: 25px; border-top: 1px solid #b2a88c; border-bottom: 1px solid #b2a88c; display: flex; align-items: center; justify-content: space-between; padding: 0 4px; margin: 0 0 5px; color: #e0d7b9; background: repeating-linear-gradient(90deg,transparent 0 calc(5% - 1px),#b3ac8c99 calc(5% - 1px) 5%) top/100% 5px no-repeat; font: bold 12px/1 "Arial Narrow",Arial,sans-serif; letter-spacing: -.03em; }
        #maine-radio .radio-scale span { text-shadow: 0 1px 2px #000; }
        #maine-radio .radio-needle { position: absolute; height: 100%; width: 2px; left: var(--tune,0%); top: 0; background: #e98943; box-shadow: 0 0 3px #ffb16e88; pointer-events: none; }
        #maine-radio .radio-seek { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
        #maine-radio .radio-scale:focus-within { outline: 1px solid #eaba68; }
        #maine-radio .radio-track { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #f0dfb6; font: bold 12px/1.25 Arial,sans-serif; text-align: left; }
        #maine-radio .radio-meta { display: flex; gap: 6px; justify-content: space-between; color: #c6bfa7; font: 10px/1.3 Arial,sans-serif; margin-top: 2px; }
        #maine-radio .radio-artist { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        #maine-radio .radio-time { white-space: nowrap; font-variant-numeric: tabular-nums; }
        #maine-radio .radio-buttons { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 3px; margin-top: 6px; }
        #maine-radio .radio-buttons button { min-height: 29px; border: 1px solid #12130f; border-top-color: #66675d; border-radius: 4px 4px 3px 3px; box-shadow: inset 0 2px #77786b,inset 0 -4px #171814,0 2px 2px #0008; background: linear-gradient(#484a42,#242620 43%,#1a1b17); padding: 3px 0 5px; font: bold 10px/1 Arial,sans-serif; color: #e1dcc9; text-shadow: 0 1px 1px #000; white-space: nowrap; }
        #maine-radio .radio-buttons button:active,#maine-radio .radio-buttons button[aria-pressed="true"] { transform: translateY(1px); box-shadow: inset 0 2px 4px #0c0d0a; color: #ffcd83; border-top-color: #25251e; }
        #maine-radio {
            background: linear-gradient(180deg,#ffffff13,#00000038), url("${leatherTexture}") center / 260px 260px repeat, #30302d;
            border: 2px solid #1a1a19;
            box-shadow: inset 0 1px 2px #a9a9a577, inset 0 -2px 3px #0009, 0 3px 8px #0005;
        }
        #maine-radio .radio-face {
            background: linear-gradient(#0002,#0006), url("${leatherTexture}") center / 230px 230px repeat, #252523;
            border: 1px solid #0e0e0d;
            box-shadow: inset 0 1px 2px #8a8a8055, inset 0 -2px 3px #000b;
        }
        #maine-radio .radio-knob {
            background-image: url("${radioPhoto}");
            background-size: 870% auto;
            background-repeat: no-repeat;
            border: 1px solid #161616;
            cursor: pointer;
            box-shadow: 0 1px 3px #000b;
        }
        #maine-radio .radio-power { background-position: 21% 54.3%; }
        #maine-radio .radio-volume-knob { background-position: 80% 52.5%; }
        #maine-radio .radio-knob::before, #maine-radio .radio-volume-knob::after { display: none; }
        #maine-radio .radio-knob span {
            align-self: end; justify-self: end; margin: 0 0 1px;
            font-size: 12px; line-height: 17px; width: 17px; height: 17px; text-align: center;
            border-radius: 50%; background: #171714; border: 1px solid #777467;
        }
        #maine-radio .radio-knob[aria-pressed="true"] span { color: #ffd38e; border-color: #d8944d; }
        #maine-radio .radio-glass {
            border: 3px solid #aaa9a2; border-top-color: #e0ded6; border-left-color: #c7c5bd; border-bottom-color: #62615a;
            box-shadow: 0 0 0 1px #0e0e0d,inset 0 0 5px #000;
        }
        #maine-radio .radio-track {
            appearance: auto; width: 100%; background: #171713; border: 0; border-bottom: 1px solid #5b584a;
            border-radius: 0; padding: 2px 1px; color: #f0dfb6; cursor: pointer;
            font: bold 12px/1.25 Arial,sans-serif;
        }
        #maine-radio .radio-track:disabled { opacity: 1; cursor: default; }
        #maine-radio .radio-track option { background: #242421; color: #f0dfb6; }
        #maine-radio .radio-buttons button {
            appearance: none !important;
            background-color: #33332f !important;
            background-image: linear-gradient(180deg,#62615a 0%,#494843 12%,#343431 48%,#292927 82%,#1b1b19 100%) !important;
            opacity: 1 !important;
            border: 1px solid #111110 !important;
            border-top: 1px solid #8f8d84 !important;
            border-radius: 5px 5px 3px 3px !important;
            min-height: 33px;
            color: #f5edda;
            box-shadow: inset 0 2px 1px #77766f,inset 0 -5px #151514,0 3px 2px #0c0c0b !important;
            text-shadow: 0 -1px #10100e;
            transition: transform 80ms ease, box-shadow 80ms ease;
        }
        #maine-radio .radio-buttons button:hover:not(:disabled) {
            background-color: #41413a !important;
            background-image: linear-gradient(#73716a,#45443f 17%,#35342f 70%,#242421) !important;
        }
        #maine-radio .radio-buttons button:active:not(:disabled),
        #maine-radio .radio-buttons button[aria-pressed="true"] {
            transform: translateY(2px);
            background-color: #292927 !important;
            background-image: linear-gradient(#1f1f1d,#41403b 35%,#292927) !important;
            border-top-color: #282823 !important;
            box-shadow: inset 0 3px 5px #10100e,inset 0 -2px #151514,0 1px #080808 !important;
            color: #ffd18b;
        }
        #maine-radio .radio-buttons button:disabled { color: #aaa79c; }
        #maine-radio .radio-knob { opacity: 1 !important; background-color: #222221 !important; }
        #maine-radio .radio-knob:active { transform: scale(.96); box-shadow: inset 0 2px 6px #000; }
        #maine-radio.video-open {
            width: min(100%, 800px);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        #maine-radio.video-open .radio-face { flex: 1 1 450px; min-width: 0; }
        #maine-radio .radio-youtube { flex: 0 0 200px; width: 200px; margin: 0; text-align: center; }
        #maine-radio .radio-youtube-actions { display: flex; justify-content: space-between; align-items: center; gap: 4px; margin-top: 4px; }
        #maine-radio .radio-youtube-actions button {
            opacity: 1 !important;
            color: #e5dfcb;
            background: #292927 !important;
            border: 1px solid #77746b;
            border-radius: 3px;
            padding: 3px 5px;
            font-size: 10px;
        }
        #maine-radio .radio-youtube[hidden] { display: none !important; }
        #maine-radio .radio-youtube iframe, #maine-radio .radio-youtube-slot {
            display: block; width: 200px; min-width: 200px; height: 200px;
            margin: 0 auto; background: #151513; border: 0;
        }
        #maine-radio .radio-source { display: inline-block; margin: 0; color: #dfd5bc; font-size: 10px; }
        @media(max-width: 430px) { #maine-radio .radio-face { grid-template-columns: 48px minmax(0,1fr) 48px; gap: 5px; padding: 7px 4px; } #maine-radio .radio-knob { width: 39px; height: 39px; } #maine-radio .radio-volume-knob::after { transform-origin: 1px 14px; } #maine-radio .radio-volume { width: 46px; } #maine-radio .radio-buttons button { font-size: 9px; } #maine-radio .radio-scale { font-size: 10px; } }
    `;
    document.head.appendChild(style);
    const radio = document.createElement("section");
    radio.id = "maine-radio";
    radio.setAttribute("aria-label", "Campaign radio");
    radio.innerHTML = `
        <div class="radio-face">
            <div class="radio-side">
                <button type="button" class="radio-knob radio-power" aria-label="Play or pause radio" aria-pressed="false" title="Power / play-pause"><span>⏻</span></button>
                <label>POWER</label>
            </div>
            <div class="radio-middle">
                <div class="radio-glass">
                    <div class="radio-scale">
                        <span>AM</span><span>5</span><span>6</span><span>8</span><span>10</span><span>12</span><span>14</span><span>16</span>
                        <i class="radio-needle"></i><input class="radio-seek" type="range" min="0" max="1000" value="0" aria-label="Track position">
                    </div>
                    <select class="radio-track" aria-label="Soundtrack selection"><option value="">Radio off</option></select>
                    <div class="radio-meta"><span class="radio-artist"></span><span class="radio-time">0:00 / 0:00</span></div>
                </div>
                <div class="radio-buttons">
                    <button type="button" class="radio-prev" title="Previous track" aria-label="Previous track">◀◀</button>
                    <button type="button" class="radio-play" title="Play / pause" aria-label="Play or pause">PLAY</button>
                    <button type="button" class="radio-next" title="Next track" aria-label="Next track">▶▶</button>
                    <button type="button" class="radio-shuffle" aria-pressed="false" title="Shuffle">SHUF</button>
                </div>
            </div>
            <div class="radio-side">
                <button type="button" class="radio-knob radio-volume-knob" aria-label="Mute or unmute" title="Mute / unmute" aria-pressed="false"><span>♪</span></button>
                <label for="maine-radio-volume">VOL</label>
                <input class="radio-volume" id="maine-radio-volume" type="range" min="0" max="100" value="40" aria-label="Volume">
            </div>
        </div>
        <div class="radio-youtube" hidden>
            <div class="radio-youtube-slot" id="maine-radio-youtube"></div>
            <div class="radio-youtube-actions">
                <a class="radio-source" target="_blank" rel="noopener noreferrer">YouTube</a>
                <button class="radio-collapse" type="button">Pause &amp; hide</button>
            </div>
        </div>
        <audio preload="metadata"></audio>
    `;
    game.insertAdjacentElement("afterend", radio);

    const $r = selector => radio.querySelector(selector);
    const audio = $r("audio");
    const power = $r(".radio-power");
    const play = $r(".radio-play");
    const volume = $r(".radio-volume");
    const volumeKnob = $r(".radio-volume-knob");
    const seek = $r(".radio-seek");
    const scale = $r(".radio-scale");
    const track = $r(".radio-track");
    const artist = $r(".radio-artist");
    const time = $r(".radio-time");
    if (songs.length) {
        track.replaceChildren();
        songs.forEach((song, i) => {
            const option = document.createElement("option");
            option.value = i;
            option.textContent = song.title;
            track.appendChild(option);
        });
    }
    const youtubePanel = $r(".radio-youtube");
    const source = $r(".radio-source");
    let yt = null;
    let ytReady = false;
    let ytWait = null;
    let ytPlaying = false;
    let playWanted = false;
    let closed = false;
    let pausedPosition = 0;
    let pausedDuration = 0;
    const isYouTube = () => !!songs[current]?.youtube;
    const isPlaying = () => isYouTube() ? (ytPlaying || playWanted) : !audio.paused;
    const formatTime = sec => Number.isFinite(sec) ? Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0") : "0:00";

    function updatePosition() {
        const duration = isYouTube() ? (ytReady ? yt.getDuration() : pausedDuration) : audio.duration;
        const position = isYouTube() ? (ytReady ? yt.getCurrentTime() : pausedPosition) : audio.currentTime;
        const progress = duration > 0 ? Math.max(0, Math.min(1, position / duration)) : 0;
        seek.value = Math.round(progress * 1000);
        seek.disabled = !(duration > 0 && Number.isFinite(duration));
        scale.style.setProperty("--tune", progress * 100 + "%");
        time.textContent = formatTime(position) + " / " + formatTime(duration);
    }
    function updateButtons() {
        power.setAttribute("aria-pressed", String(isPlaying()));
        play.textContent = isPlaying() ? "PAUSE" : "PLAY";
        power.disabled = !songs.length;
        play.disabled = !songs.length;
        $r(".radio-prev").disabled = songs.length < 2;
        $r(".radio-next").disabled = songs.length < 2;
        $r(".radio-shuffle").disabled = songs.length < 2;
    }
    function youtubeUnavailable(message) {
        playWanted = false;
        ytPlaying = false;
        artist.textContent = message;
        updateButtons();
    }
    function loadYouTube() {
        if (!ytReady || !isYouTube()) return;
        const id = songs[current].youtube;
        if (playWanted && !document.hidden) yt.loadVideoById({videoId: id, startSeconds: pausedPosition});
        else {
            playWanted = false;
            yt.cueVideoById({videoId: id, startSeconds: pausedPosition});
        }
    }
    function prepareYouTube() {
        if (yt || ytWait || closed) return;
        function createPlayer() {
            if (closed || !isYouTube() || yt || !window.YT?.Player) return;
            yt = new window.YT.Player("maine-radio-youtube", {
                width: 200,
                height: 200,
                videoId: songs[current].youtube,
                playerVars: { autoplay: 0, playsinline: 1, controls: 0, rel: 0 },
                events: {
                    onReady(event) {
                        if (closed || event.target !== yt) return;
                        ytReady = true;
                        yt.setVolume(Math.round(Number(volume.value)));
                        loadYouTube();
                        updatePosition();
                    },
                    onStateChange(event) {
                        if (closed || event.target !== yt || !isYouTube()) return;
                        if (event.data === 1 || event.data === 3) {
                            if (document.hidden) {
                                pause();
                                return;
                            }
                            ytPlaying = true;
                            playWanted = false;
                        } else if (event.data === 2 || event.data === 0) {
                            ytPlaying = false;
                            playWanted = false;
                        } else if (event.data === 5) {
                            ytPlaying = false;
                        }
                        updateButtons();
                        updatePosition();
                        if (event.data === 0) change(1, true);
                    },
                    onError(event) {
                        if (event.target === yt && !closed) youtubeUnavailable("Track unavailable in this player — use the source link");
                    },
                    onAutoplayBlocked() {
                        if (!closed) youtubeUnavailable("Press play on the YouTube player");
                    }
                }
            });
        }
        if (window.YT?.Player) { createPlayer(); return; }
        if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
            const script = document.createElement("script");
            script.src = "https://www.youtube.com/iframe_api";
            document.head.appendChild(script);
        }
        let attempts = 0;
        ytWait = setInterval(() => {
            if (closed || !isYouTube() || window.YT?.Player || ++attempts >= 80) {
                clearInterval(ytWait);
                ytWait = null;
                if (!closed && isYouTube()) {
                    if (window.YT?.Player) createPlayer();
                    else youtubeUnavailable("YouTube unavailable — use the source link");
                }
            }
        }, 150);
    }
    function stopYouTube(remember = false) {
        if (remember && ytReady) {
            pausedPosition = Number(yt.getCurrentTime()) || 0;
            pausedDuration = Number(yt.getDuration()) || 0;
        }
        if (ytWait) clearInterval(ytWait);
        ytWait = null;
        const oldPlayer = yt;
        yt = null;
        if (oldPlayer) oldPlayer.destroy();
        ytReady = false;
        ytPlaying = false;
        playWanted = false;
        if (!youtubePanel.querySelector("#maine-radio-youtube")) {
            const slot = document.createElement("div");
            slot.id = "maine-radio-youtube";
            slot.className = "radio-youtube-slot";
            youtubePanel.insertBefore(slot, youtubePanel.querySelector(".radio-youtube-actions"));
        }
        youtubePanel.hidden = true;
        radio.classList.remove("video-open");
    }
    function start() {
        if (!songs.length) return;
        if (isYouTube()) {
            if (document.hidden) return;
            playWanted = true;
            youtubePanel.hidden = false;
            radio.classList.add("video-open");
            if (ytReady) yt.playVideo();
            else prepareYouTube();
            updateButtons();
        } else {
            audio.play().catch(() => { artist.textContent = "Unable to play this track"; updateButtons(); });
        }
    }
    function pause() {
        playWanted = false;
        ytPlaying = false;
        if (isYouTube()) {
            stopYouTube(true);
            updatePosition();
        } else audio.pause();
        updateButtons();
    }
    function loadSong(autoplay) {
        const song = songs[current];
        if (!song) return;
        audio.pause();
        track.value = String(current);
        track.title = song.title;
        artist.textContent = song.artist || "";
        pausedPosition = 0;
        pausedDuration = 0;
        if (isYouTube()) {
            audio.removeAttribute("src");
            audio.load();
            source.href = "https://www.youtube.com/watch?v=" + song.youtube;
            ytPlaying = false;
            playWanted = !!autoplay && !document.hidden;
            if (playWanted) {
                youtubePanel.hidden = false;
                radio.classList.add("video-open");
                if (ytReady) loadYouTube();
                else prepareYouTube();
            } else stopYouTube();
        } else {
            stopYouTube();
            audio.src = song.url;
            audio.load();
            if (autoplay) start();
        }
        updatePosition();
        updateButtons();
    }
    function toggle() {
        if (isPlaying()) pause();
        else start();
    }
    function change(dir, ended) {
        if (!songs.length) return;
        const wasPlaying = isPlaying() || ended;
        if (shuffle && dir > 0 && songs.length > 1) current = (current + 1 + Math.floor(Math.random() * (songs.length - 1))) % songs.length;
        else current = (current + dir + songs.length) % songs.length;
        loadSong(wasPlaying);
    }
    function setVolume(v) {
        audio.volume = v;
        if (ytReady) yt.setVolume(Math.round(v * 100));
        if (v > 0) lastVolume = v;
        volume.value = Math.round(v * 100);
        volumeKnob.setAttribute("aria-pressed", String(v === 0));
    }
    track.disabled = songs.length < 2;
    track.addEventListener("change", () => {
        const wasPlaying = isPlaying();
        current = Number(track.value);
        loadSong(wasPlaying);
    });
    $r(".radio-collapse").addEventListener("click", pause);
    power.addEventListener("click", toggle);
    play.addEventListener("click", toggle);
    $r(".radio-prev").addEventListener("click", () => change(-1, false));
    $r(".radio-next").addEventListener("click", () => change(1, false));
    $r(".radio-shuffle").addEventListener("click", event => { shuffle = !shuffle; event.currentTarget.setAttribute("aria-pressed", String(shuffle)); });
    volume.addEventListener("input", () => setVolume(Number(volume.value) / 100));
    volumeKnob.addEventListener("click", () => setVolume(Number(volume.value) ? 0 : lastVolume));
    seek.addEventListener("input", () => {
        const fraction = Number(seek.value) / 1000;
        if (isYouTube()) {
            if (ytReady && yt.getDuration() > 0) yt.seekTo(yt.getDuration() * fraction, true);
            else if (pausedDuration > 0) {
                pausedPosition = pausedDuration * fraction;
                updatePosition();
            }
        } else if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration * fraction;
    });
    for (const event of ["loadedmetadata", "timeupdate", "durationchange", "emptied"]) audio.addEventListener(event, updatePosition);
    for (const event of ["play", "pause", "ended"]) audio.addEventListener(event, updateButtons);
    audio.addEventListener("error", () => { if (songs.length && !isYouTube()) artist.textContent = "Audio unavailable — try another track"; });
    audio.addEventListener("ended", () => { if (!isYouTube()) change(1, true); });
    const onVisibility = () => { if (document.hidden && isYouTube()) pause(); };
    document.addEventListener("visibilitychange", onVisibility);
    const progressTimer = setInterval(() => {
        if (isYouTube()) updatePosition();
    }, 500);
    setVolume(lastVolume);
    if (songs.length) loadSong(false);
    updateButtons();
    updatePosition();
    const observer = new MutationObserver(() => {
        if (campaignTrail_temp.election_json[0]?.fields.display_year !== "1974MEGov" || !game.isConnected) window.maineRadioCleanup?.();
    });
    observer.observe(game, { childList: true, subtree: true });
    window.maineRadioCleanup = () => {
        closed = true;
        observer.disconnect();
        clearInterval(progressTimer);
        document.removeEventListener("visibilitychange", onVisibility);
        stopYouTube();
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        radio.remove();
        style.remove();
    };
})();

//#endcode
