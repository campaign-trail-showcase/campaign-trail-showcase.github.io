campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 47,
        "fields": {
            "year": 2026,
            "display_year": "2026 MI Senate: A Pleasant Peninsula",
            "summary": "<p>It's time for the 2026 Midterm Elections! Republicans have a 53-45 majority in the Senate, but it could all fall down with this predicted 'blue wave.' Where better to begin than Michigan?</p><ul><li>We fly to Detroit, where we have the former Health Director of Detroit, Abdul El-Sayed, for the Democrats, running to catch a dream of Medicare for All.</li><li>For the Republicans, we have former congressman Mike Rogers. He has a lot to do, trying to become the first Republican senator in Michigan since Spencer Abraham in 1994.</li></ul><p>The polls are open, votes are coming in — let's head in...</p>",
            "image_url": "https://file.garden/aNtjn2887DiA_8HP/rhehehh2a.jpg",
            "winning_electoral_vote_number": 42,
            "advisor_url": "https://wdet.org/wp-content/uploads/2026/04/AP26098040025936-1024x683.jpg",
            "recommended_reading": "",
            "has_visits": 0,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg",
            "recommended_reading_enabled": true
        }
    }
];
 
campaignTrail_temp.temp_election_list = [
    {
        "id": 47,
        "year": 2026,
        "is_premium": 0,
        "display_year": "2026 MI Senate: A Pleasant Peninsula"
    }
];
 
RecReading = true;
 
campaignTrail_temp.credits = "AkoBako91 with assistance from Bigglesuede";

// necessary so that the right election files are loaded -SM
setInterval(() => {
    const electionSelect = document.getElementById("election_id");
    if (electionSelect) {
        if (electionSelect.value === "47") {
            campaignTrail_temp.code2_id = "2026MI";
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
            "question_count": 27,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
];
 
campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 8000,
        "fields": {
            "first_name": "Abdul",
            "last_name": "El-Sayed",
            "election": 47,
            "party": "Democratic Party",
            "state": "Oakland",
            "priority": 1,
            "description": "<p>Dr. Abdul El-Sayed is a physician, epidemiologist, and public health official, so you know he's passionate about his healthcare! Graduating with a bachelor's from the University of Michigan and a master's &amp; doctorate from Oxford, he's like the cousin your parents compare you to. He was the health director of Detroit, working in public health, and then resigned to run for Governor of Michigan. Though he fell short in the primaries, he wasn't done!</p><p>A Democrat from the progressive wing of the party, he's found quite a following amongst younger voters, though some within his own party aren't so convinced that his politics will sell in a state like Michigan.</p><p>Now, in 2026, he runs for U.S. Senate to achieve the goal of being the first Muslim U.S. Senator — to bring Medicare for All!</p>",
            "color_hex": "#6d6ddf",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://file.garden/aNtjn2887DiA_8HP/abdul.jpg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "WTF?? You managed to draw the popular vote??",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 8001,
        "fields": {
            "first_name": "Mike",
            "last_name": "Rogers",
            "election": 47,
            "party": "Republican Party",
            "state": "Livingston",
            "priority": 1,
            "description": "<p>Former Army officer, former FBI agent, he's a military man! After he was done with his service, his attention went to politics. He went into the Michigan State Senate and then even became a U.S. representative for Michigan. During his time in Congress, Rogers was chair of the House Intelligence Committee, which fits his former FBI resume. He needed to reach the very top, though!</p><p>In 2024, he ran for Senate just like now but lost to Democratic nominee Elissa Slotkin. But he wasn't done!!! Now, he runs again and seems to stand unopposed in the primaries, ready to finish what he started two years ago. Let's go, Rogers. (WILLBEPLAYABLE)</p>",
            "color_hex": "#cc6161",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://file.garden/aNtjn2887DiA_8HP/mike2.jpg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 27283,
        "fields": {
            "first_name": "Democratic",
            "last_name": "Party",
            "election": 47,
            "party": "Democratic",
            "state": "Andrew Jackson",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqLYk2xIBvKywa_5HmIA0kW_pvX5B2ONK-zUwyIXo6hg&s=10",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "The Blues!",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50001,
        "fields": {
            "first_name": "Republican",
            "last_name": "Party",
            "election": 47,
            "party": "Republican",
            "state": "Wisconsin",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#ff7070",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Republican_Disc.svg/1280px-Republican_Disc.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "The Reds!",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 8002,
        "fields": {
            "first_name": "Lydia",
            "last_name": "Christensen",
            "election": 47,
            "party": "Libertarian Party",
            "state": "Michigan",
            "priority": 3,
            "description": "",
            "color_hex": "#D4B749",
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
        "pk": 27284,
        "fields": {
            "first_name": "Libertarian Party",
            "last_name": "",
            "election": 47,
            "party": "Libertarian Party",
            "state": "Michigan",
            "priority": 1,
            "description": "",
            "color_hex": "#D4B749",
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
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 8003,
        "fields": {
            "first_name": "Tim",
            "last_name": "Long/Others",
            "election": 47,
            "party": "U.S. Taxpayers Party / Others",
            "state": "Michigan",
            "priority": 4,
            "description": "",
            "color_hex": "#82b566",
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
        "pk": 27285,
        "fields": {
            "first_name": "U.S. Taxpayers Party / Others",
            "last_name": "",
            "election": 47,
            "party": "U.S. Taxpayers Party / Others",
            "state": "Michigan",
            "priority": 1,
            "description": "",
            "color_hex": "#82b566",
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
        "pk": 134663,
        "fields": {
            "candidate": 8001,
            "running_mate": 50001
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 106016,
        "fields": {
            "candidate": 8000,
            "running_mate": 27283
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 134664,
        "fields": {
            "candidate": 8002,
            "running_mate": 27284
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 134665,
        "fields": {
            "candidate": 8003,
            "running_mate": 27285
        }
    }
];
 
campaignTrail_temp.opponents_default_json = [
    {
        "election": 47,
        "candidates": [
            8000,
            8001,
            8002,
            8003
        ]
    }
];
 
campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 47,
        "candidates": [
            8000,
            8001,
            8002,
            8003
        ]
    }
];
 
HistHexcolour = ["#6d6ddf", "#cc6161", "#D4B749", "#82b566"];
HistName = ["Abdul El-Sayed", "Mike Rogers", "Lydia Christensen", "Tim Long/Others"];
HistEV = [14, 69, 0, 0];
HistPV = ["2,521,908", "2,180,444", "49,699", "46,352"];
HistPVP = ["52.56%", "45.44%", "1.04%", "0.97%"];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#00287E",
    "header_text_color": "#ffffff",
    "description_background_color": "#ffffff",
    "description_text_color": "#111827",
    "main_color": "#123b83",
    "secondary_color": "#86473F",
    "ui_text_color": "#ffffff"
};
 
jet_data = {
    "headerColor": "#00287E",
    "headerTextColor": "#ffffff",
    "windowColor": "#00205b",
    "containerColor": "#ffffff",
    "innerWindowColor": "#00287E",
    "innerWindowTextColor": "#ffffff",
    "descriptionWindowColor": "#86473F",
    "descriptionWindowTextColor": "#ffffff",
    "startButtonColor": "#86473F",
    "bannerImageUrl": "https://file.garden/aNtjn2887DiA_8HP/ihdwHVpa.jpg",
    "backgroundImageUrl": "https://www.hudsons-detroit.com/wp-content/uploads/2025/10/DetroitSkyline-Aerial-20250623-011-1920x1080.jpg",
    "gameTitle": "A Pleasant Peninsula",
    "customQuote": "",
    "quoteTextColor": "#ffffff",
    "endingTextColor": "#ffffff",
    "modBoxTheme": {
        "header_color": "#00287E",
        "header_text_color": "#ffffff",
        "header_image_url": "",
        "header_text_shadow": "",
        "header_font": "",
        "header_margin": "",
        "description_background_color": "#ffffff",
        "description_text_color": "#111827",
        "main_color": "#123b83",
        "secondary_color": "#86473F",
        "secondary_hover_color": "",
        "scrollbar_color": "",
        "scrollbar_width": "",
        "image_border": "",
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
      #game_window {
        background-color: #00205b;
        background-image: linear-gradient(to bottom, rgba(5, 37, 96, .6), rgba(0, 32, 91, .55)), url("https://file.garden/aNtjn2887DiA_8HP/image%20(2).jpg");
        background-position: center bottom;
        background-size: cover;
      }
      #game_window:has(#results_container, #overall_details_container, #main_content_area_reading) {
        background-image: linear-gradient(to bottom, rgba(5, 37, 96, .82), rgba(0, 32, 91, .82)), url("https://file.garden/aNtjn2887DiA_8HP/image%20(2).jpg");
      }
      .game_header {
        background-color: #00287E;
        background-image: linear-gradient(to bottom, #052d83, #00287E);
        border-width: 3px;
      }
      .game_header h2 { color: #ffffff; font-style: normal; }
      .container {
        background-color: #ffffff;
        background-image: linear-gradient(to bottom, #ffffff, #fafbfd);
      }
      .game_header, .container, #game_window, .content_single, .footer, .footer hr {
        border-color: #e5ebf4;
      }
      .inner_window_w_desc {
        background-color: transparent !important;
        background-image: linear-gradient(to bottom, rgba(5, 45, 131, .7), rgba(0, 40, 126, .7));
        color: #ffffff;
      }
      .inner_window_front, .person_description_window, .election_description_window, .description_window_small {
        background-color: #86473F !important;
        background-image: linear-gradient(to bottom, #894a42, #83443c);
        color: #ffffff;
      }
      .campaign_trail_start_emphasis {
        background-color: #86473F !important;
        background-image: linear-gradient(to bottom, #894a42, #83443c);
      }
      #menu_container, #overall_result_container, #state_result_container {
        background-color: #3B6299 !important;
        background-image: linear-gradient(to bottom, #3B6299, #305991) !important;
      }
      #state_info, #overall_result, #state_result {
        background-color: #f7f9fc;
        color: #17253c;
        border-color: #d0dbea;
      }
      #state_info h3, #overall_result h3, #state_result h3,
      .overlay_window h3, .inner_window_question h3 {
        background-color: #86473F;
        background-image: linear-gradient(to bottom, #894a42, #83443c) !important;
        color: #ffffff;
        border-color: #e5ebf4;
      }
      .inner_window_question h3 { margin-top: .1em; }
      #game_window:has(.inner_window_question) {
        position: relative;
        display: flex;
        flex-direction: column;
        min-height: 595px;
        height: auto !important;
        overflow: visible !important;
      }
      .inner_window_question {
        accent-color: #00287E;
        box-sizing: border-box;
        min-height: 348px;
        height: auto !important;
        max-height: none;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
      }
      .inner_window_question > .inner_inner_window {
        height: auto !important;
        max-height: none !important;
        flex-shrink: 0;
        overflow: visible;
      }
      .inner_window_question > p:last-of-type {
        position: static;
        margin: auto auto .5em auto;
        padding-top: .4em;
        flex-shrink: 0;
      }
      #game_window:has(.inner_window_question) g:has(> #candidate_pic):has(> .inner_window_sign_display) {
        display: flex !important;
        flex-flow: row wrap;
        justify-content: center;
        align-items: center;
        flex: 0 0 auto;
        width: 100%;
        height: auto !important;
        min-height: 0;
        margin: 0;
        padding: 0;
        gap: 0;
      }
      #game_window:has(.inner_window_question) #candidate_pic,
      #game_window:has(.inner_window_question) #running_mate_pic {
        position: relative !important;
        inset: auto !important;
        float: none !important;
        box-sizing: border-box;
        flex: 0 0 12em;
        width: 12em !important;
        height: 12em !important;
        max-width: 100%;
        max-height: none !important;
        margin: 0 !important;
        background-color: #00205b;
        object-fit: contain;
      }
      #game_window:has(.inner_window_question) #candidate_pic { order: 1; }
      #game_window:has(.inner_window_question) #running_mate_pic { order: 3; }
      #game_window:has(.inner_window_question) .inner_window_sign_display {
        position: relative !important;
        inset: auto !important;
        float: none !important;
        box-sizing: border-box;
        order: 2;
        flex: 0 1 20.5em;
        width: 20.5em !important;
        height: 12em !important;
        min-height: 0 !important;
        max-height: none !important;
        max-width: 100%;
        margin: 0 !important;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
      .inner_window_sign_display {
        background-color: #f7f9fc;
        background-image: linear-gradient(to bottom, #ffffff, #f9fafc);
        border-style: double;
        border-color: #b9c8de;
      }
      #map_container {
        background-color: #f7f9fc;
        border-radius: 1px;
        box-shadow: inset 0 0 4px rgba(0, 32, 91, .12), 0 0 0 2px rgba(213, 224, 241, .8);
      }
      #map_footer { color: #ffffff; }
      #visit_window button, #election_night_window button, #new_game_window button, #feedback_window button {
        margin: .5em 0;
      }
      .overlay_window { height: auto; }
      #results_container, #overall_details_container, #main_content_area_reading { color: #ffffff; }
      #final_results_description { scrollbar-color: #aebfda #00205b; }
      #results_container > .person_image { border-color: #b9c8de; }
      #wittyquote { color: #ffffff; }
      .footer {
        border-width: .375em 0 .1em;
        border-style: double none solid;
        padding: .5em;
        margin-bottom: 1em;
      }
      .footer hr { display: none; }
      #site_credits p, #site_credits a { color: #ffffff; }
      .person_description_window a, .election_description_window a,
      .description_window_small a, #final_results_description a, #overall_details_container a { color: #e1edff; }
      #state_info a, #overall_result a, #state_result a { color: #00287E; }
    `;
    document.head.appendChild(style);
}
 
corrr = "\n              <h2>A PLEASANT PENINSULA</h2>\n            ";
 
const theme = nct_stuff.themes[nct_stuff.selectedTheme];
 
// define / override theme values
theme.coloring_title     = "#00287E";
theme.coloring_window    = "#00205b";
theme.coloring_container = "#ffffff";
theme.header_image = "https://file.garden/aNtjn2887DiA_8HP/ihdwHVpa.jpg";
theme.body_background = "https://www.hudsons-detroit.com/wp-content/uploads/2025/10/DetroitSkyline-Aerial-20250623-011-1920x1080.jpg";
 
applyTheme(theme);
(function(){
  const norm = s => s.replace(/[\u00a0\s]+/g,' ').trim().toLowerCase();
  const swaps = [
["do you have what it takes to win a presidential election?",
 "Do you have what it takes to win a Senate election?"],
    ["select a year and a candidate to find out.",
     "We're here in 2026, up north in Michigan. Pick Dr. Abdul El-Sayed or Big Mike Rogers and see who wins the race."],
    ["you will answer questions about your platform and positions, and also about your campaign strategy.",
     "You'll answer questions on things like healthcare, cost-of-living and abortion, and maybe even your faith."],
    ["the answers will affect your popularity for better or worse, both nationally and in individual states.",
     "The answers will affect your popularity for better or worse, in counties or sometimes statewide."],
    ["walk the fine line between appealing to your base and winning a majority of the votes.",
     "Appeal to the people's needs and speak courageously at debates."],
    ["additionally, the game has been modified to support unofficial, community-made custom scenarios. (or, mods.)",
     "Choose your answers wisely if you want to surf this blue wave, or stabilize this red line. Good luck!"]
  ];
  const hideStarts = ["to load a mod, scroll down", "alternatively, click the"];
  function run(){
    document.querySelectorAll('li, p, h2, h3, div, span').forEach(el=>{
      if (el.children.length > 0) return;
      const t = norm(el.textContent);
      for (const [a,b] of swaps){ if (t === a){ el.textContent = b; return; } }
      if (hideStarts.some(s => t.startsWith(s))) el.style.display = 'none';
    });
    document.querySelectorAll('input[type=button], input[type=submit], button').forEach(b=>{
      if (b.value === "Click here to begin!") b.value = "Hit the campaign trail!";
    });
    const labels = {
      "STATE SUMMARY": "COUNTY SUMMARY", "STATE RESULTS": "COUNTY RESULTS",
      "State Summary": "County Summary", "State Results": "County Results",
      "Results by State": "Results by County", "Election Results and Data by State": "Election Results and Data by County",
      "Closest States": "Closest Counties", "Switch to State Estimate": "Switch to County Estimate",
      "State Estimate": "County Estimate", "Electoral Vote Estimate": "Counties Won Estimate",
      "ELECTORAL VOTES": "COUNTIES WON", "Electoral Votes": "Counties Won",
      "State": "County", "States": "Counties",
      "Click on a state to view final results.": "Click on a county to view final results.",
      "Click on a state to view detailed results (once returns for that state arrive).": "Click on a county to view detailed results (once returns for that county arrive).",
      "Returns for this state are not yet available!": "Returns for this county are not yet available!",
      "Select a state:": "Select a county:", "View states by:": "View counties by:"
    };
    document.querySelectorAll('#state_info, #state_result, #overall_result, #state_results_button, #ev_est, #pvswitcher, #sort_tab_area, #state_tab_area, #overall_election_details, #state_result_data_summary, .final_results_table, .title_h3').forEach(root => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const value = node.nodeValue.trim();
        if (Object.prototype.hasOwnProperty.call(labels, value) && labels[value] !== value) node.nodeValue = node.nodeValue.replace(value, labels[value]);
      }
    });
    document.querySelectorAll("#sort_tab_area input, #state_results_button, #pvswitcher input, #state_tab_area input").forEach(b => {
      if (labels[b.value]) b.value = labels[b.value];
    });
    const estimate = document.getElementById('ev_est');
    if (estimate && estimate.textContent.trim() !== 'Counties Won Estimate') estimate.textContent = 'Counties Won Estimate';
    for (const id of ['state_info', 'state_result']) {
      const panel = document.getElementById(id);
      if (panel) for (const item of panel.children) {
        if (/^(Electoral Votes|Counties Won)\s*:/i.test(item.textContent.trim())) item.style.display = 'none';
      }
    }
  }
  run();
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
})();
e.HomeStateText = "Home County:";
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
(function () {
  const BAD_CANDIDATE_IDS = new Set(['8001', '8002', '8003', '18', '19']);
  const RESET_CANDIDATE_ID = '16';

  const IDS = {
    gameWindow: "game_window",
    candidateInput: "candidate_id",
    candidateButton: "candidate_id_button",
    backButton: "candidate_id_back",
    runningMateButton: "running_mate_id_button",
    finalNext: "opponent_selection_id_button",
    finalBack: "opponent_selection_id_back",
    initialContinue: "election_id_button",
    gameMapHeader: ".inner_window_question"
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

      if (candidateButton && candidateButton.disabled !== BAD_CANDIDATE_IDS.has(currentId)) {
        candidateButton.disabled = BAD_CANDIDATE_IDS.has(currentId);
      }

      // if a specific candidate should force a Back click
      if (currentId === RESET_CANDIDATE_ID && backButton && !candidateButton) {
        backButton.click();

        // try to click the initial continue button if we got sent back to start
        const initialContinue = document.getElementById(IDS.initialContinue);
        if (initialContinue) {
          initialContinue.click();
        }
      }
    }
  }

  document.addEventListener("change", event => {
    if (event.target.id === IDS.candidateInput) automateStartSequence();
  });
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

class Song {
  constructor(title, artist, coverLink, audioOrYouTube) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;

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

const ASSETS = {
  bg: "https://i.imgur.com/Ok791w6.png",
  infoBg: "https://i.imgur.com/BB1ejv6.png",
  btnPrev: "https://i.imgur.com/imIqTEA.png",
  btnPlay: "https://i.imgur.com/ttdoyfG.png",
  btnPause: "https://i.imgur.com/oQbfTxw.png",
  btnNext: "https://i.imgur.com/7TtaN04.png",
  volIcon: "https://i.imgur.com/0BJYsXt.png"
};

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

(function injectYouTubeAPI() {
  if (document.getElementById("yt-iframe-api")) return;
  const tag = document.createElement("script");
  tag.id = "yt-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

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

  return audio.play().catch(e => {
    console.log("Playback deferred for user interaction.", e);
  });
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

function changePlaylist(newPlaylist) {
  activePlaylist = newPlaylist;
  activePlaylist.currentSongIndex = 0;

  updateUI(activePlaylist);

  const audio = getAudioElement();
  const song = activePlaylist.getCurrentSong();

  if (song) {
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
    backendPlay(audio);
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

  if (cover) {
    cover.alt = "Album artwork";
    const fallback = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="176" height="176" viewBox="0 0 176 176"><rect width="176" height="176" fill="#20252b"/><circle cx="88" cy="88" r="53" fill="#111820" stroke="#59616b" stroke-width="2"/><circle cx="88" cy="88" r="17" fill="#8395aa"/><circle cx="88" cy="88" r="4" fill="#20252b"/></svg>');
    cover.onerror = () => { cover.onerror = null; cover.src = fallback; };
    cover.src = currentSong.getCoverLink() || fallback;
  }
  if (title) title.textContent = currentSong.getTitle();
  if (artist) artist.textContent = currentSong.getArtist();
}
window.updateUI = updateUI;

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
function setupMusicPlayer() {
  const gameWindow = document.getElementById("game_window");
  if (!gameWindow) {
    console.warn("game_window element not found. Player will not be attached.");
    return;
  }

  if (document.getElementById("player")) return;

  const defaultSongs = [
    ["The Promised Land", "Bruce Springsteen ", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRteEnfTlsqCNE5dNYXtxu2j2mVNImnjMAvhryzGbf2ZJEbhqxTU8AcWEj&s=10", "https://www.image2url.com/r2/default/audio/1796518986895-88e92544-73c3-46af-9a29-04b80dafc494.mp3"],
    ["Lose Yourself", "Eminem", "https://i.scdn.co/image/ab67616d0000b273968da85f248a7e7747767801", "https://www.image2url.com/r2/default/audio/1796518987928-3e2d6229-398f-4ced-8e9e-eed820adbdb6.mp3"],
    ["Power To The People", "John Lennon", "https://www.johnlennon.com/wp-content/uploads/2018/01/Power-to-The-People-John-Lennon-Plastic-Ono-Band-single-cover-min.jpg", "https://www.image2url.com/r2/default/audio/1796519156769-75f02ce2-3ed8-4cba-971f-7fad25a21752.mp3"],
    ["The Rising", "Bruce Springsteen", "https://upload.wikimedia.org/wikipedia/en/b/b6/Springsteen_The_Rising.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", "https://www.image2url.com/r2/default/audio/1796518953589-02a2e580-acac-4be0-99a3-f93942145887.mp3"],
  ];

  if (activePlaylist.songs.length === 0) {
    defaultSongs.forEach(data => activePlaylist.addSong(new Song(...data)));
  }

  const style = document.createElement("style");
  style.textContent = `
    #player {
      border: 3px solid #e5ebf4;
      display: flex;
      flex-direction: row;
      height: 191px;
      background-image: url("${ASSETS.bg}");
      font-family: sans-serif;
	  padding: 0 .5em;
    }
    #display-box { display: flex; align-items: center; width: 50%; }
    #cover { width: 176px; height: 176px; object-fit: cover; }
    #info-container {
      display: flex;
      height: 178px; width: 127px; margin-top: 3px;
      background-image: url("${ASSETS.infoBg}");
      background-size: cover; color: white;
    }
    #song-info { width: 100%; padding: 5px; box-sizing: border-box; }
    #artist { margin: 0; font-size: 12px; opacity: 0.9; }
    #controls-container {
      display: flex; flex-direction: column; align-items: center;
      margin: 10px; width: 100%; padding-top: 15px;
    }
    #controls { display: flex; flex-direction: row; justify-content: center; gap: 10px; cursor: pointer; }
    #controls img { transition: transform 0.1s; }
    #controls img:active { transform: scale(0.95); }
    #progress-bar-container { width: 100%; margin-top: 15px; text-align: center; }
    #progress-bar { width: 80%; cursor: pointer; }
    #volume-container { display: flex; flex-direction: column; align-items: center; justify-content: center; margin-top: -1em; }
    .vol-wrapper { position: relative; height: 126px; margin-top: 5px; }
    #volumeSlider {
      width: 8px; height: 100%;
	  writing-mode: vertical-lr;
	  direction: rtl;
    }
    #volume-display { font-weight: bold; display: none; }
  `;
  document.head.appendChild(style);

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
        <input type="range" id="progress-bar" value="0" max="100" step="0.1">
      </div>
    </div>
    <div id="volume-container">
      <img src="${ASSETS.volIcon}" alt="Volume">
      <div class="vol-wrapper">
        <input type="range" id="volumeSlider" min="0" max="9" step="1" value="1" orient="vertical">
      </div>
      <span id="volume-display">1</span>
    </div>
  `;

  gameWindow.insertAdjacentElement("afterend", playerContainer);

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

  playPauseBtn.addEventListener("click", () => {
    if (isYouTubeSong(activePlaylist.getCurrentSong())) {
      const isPlaying = window.YT?.PlayerState
        ? ytPlayer?.getPlayerState?.() === YT.PlayerState.PLAYING
        : false;
      if (isPlaying) {
        backendPause(audio);
        updatePlayPauseIcon(false);
      } else {
        backendPlay(audio);
        updatePlayPauseIcon(true);
      }
      return;
    }

    if (audio.paused) {
      audio.play();
      updatePlayPauseIcon(true);
    } else {
      audio.pause();
      updatePlayPauseIcon(false);
    }
  });

  const playSongAtIndex = () => {
    const song = activePlaylist.getCurrentSong();
    if (!song) return;

    updateUI(activePlaylist);
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
    backendPlay(audio);
    updatePlayPauseIcon(true);
  };

  ytHooks.onEnded = () => {
    activePlaylist.playNext();
    playSongAtIndex();
  };

  ytHooks.onProgress = (current, duration) => {
    if (duration > 0) progressBar.value = (current / duration) * 100;
  };

  nextBtn.addEventListener("click", () => {
    if (window.__endingMode) return; // ending song is playing: ignore
    activePlaylist.playNext();
    playSongAtIndex();
  });

  prevBtn.addEventListener("click", () => {
    if (window.__endingMode) return; // ending song is playing: ignore
    activePlaylist.playPrevious();
    playSongAtIndex();
  });

  audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration)) {
      const progress = (audio.currentTime / audio.duration) * 100;
      progressBar.value = progress;
    }
  });

  audio.addEventListener("ended", () => {
    if (window.__endingMode) return; // ending song is playing: ignore
    activePlaylist.playNext();
    playSongAtIndex();
  });

  progressBar.addEventListener("input", () => {
    const duration = backendGetDuration();
    if (duration > 0) backendSeekTo((progressBar.value / 100) * duration);
  });

  volumeSlider.addEventListener("input", (e) => {
    currentVolume = parseInt(e.target.value, 10);
    volDisplay.textContent = currentVolume;
    backendSetVolume(audio, currentVolume / 9);
  });

  updateUI(activePlaylist);
  startYTProgressPump();
  backendPlay(audio)
    .then(() => updatePlayPauseIcon(true))
    .catch(() => updatePlayPauseIcon(false));
}
setupMusicPlayer();

// Lets code 2 stop the campaign music when an ending starts
window.stopCampaignMusic = function () {
  window.__endingMode = true; // from now on the player controls the ending song
  try { backendPause(getAudioElement()); } catch (e) {}
  try { updatePlayPauseIcon(false); } catch (e) {}
};

(function () {
    function customizeGameModeScreen() {
        var modeSelect = document.getElementById("game_type_id");
        if (!modeSelect) return;

        if (!modeSelect.dataset.customized) {
            modeSelect.dataset.customized = "1";

            var label = document.querySelector("label[for='game_type_id']") || modeSelect.previousElementSibling;
            if (label) {
                label.textContent = "Select your campaign rules.";
            }

            for (var i = modeSelect.options.length - 1; i >= 0; i--) {
                var opt = modeSelect.options[i];
                if (opt.value === "1") {
                    opt.textContent = "Plurality(County-by-County)";
                } else {
                    modeSelect.remove(i);
                }
            }
        }

        // Only replace the text inside the exact <p> elements inside the brown box
        var paragraphs = document.querySelectorAll("#game_window p");
        for (var j = 0; j < paragraphs.length; j++) {
            var p = paragraphs[j];
            if (p.dataset.customized) continue;

            if (p.textContent.indexOf("Use the default method of allocating electoral votes") !== -1) {
                p.innerHTML = "<strong>Play the 2026 Michigan U.S. Senate election under standard state rules.</strong>";
                p.dataset.customized = "1";
            } else if (p.textContent.indexOf("In the vast majority of cases") !== -1) {
                p.textContent = "Each of Michigan's 83 counties awards 1 map point to its plurality winner, while the overall election winner is decided by the statewide popular vote.";
                p.dataset.customized = "1";
            } else if (p.textContent.indexOf("This method tends to concentrate") !== -1) {
                p.textContent = "Focus on building a broad coalition across Metro Detroit, the suburbs, college towns, and outstate Michigan to carry the state!";
                p.dataset.customized = "1";
            }
        }
    }

    var target = document.getElementById("game_window");
    if (target) {
        var obs = new MutationObserver(customizeGameModeScreen);
        obs.observe(target, { childList: true, subtree: true });
        customizeGameModeScreen();
    }
})();


//#endcode
 
