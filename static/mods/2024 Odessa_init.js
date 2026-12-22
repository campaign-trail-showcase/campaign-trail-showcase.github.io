campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 21,
        "fields": {
            "year": 2020,
            "summary": "<p>In the heart of the Permian Basin, Odessa’s 2024 nonpartisan mayoral election has erupted into a fierce battle over the future of City Hall.</p>\n\n<p>Incumbent Mayor <b>Javier Joven</b> and his conservative council bloc have made national headlines with culture-war ordinances and high-profile staff firings—even as residents endured a 48-hour citywide water outage, pothole-ridden streets, and delayed city audits. Challenging him is local attorney and political newcomer <b>Cal Hendrick</b>, leading a back-to-basics slate focused on fixing Odessa’s aging water pipes and restoring steady management.</p>\n",
            "image_url": "https://i.imgur.com/msn8b89.jpeg",
            "winning_electoral_vote_number": 3,
            "advisor_url": "https://i.imgur.com/FCCG8kE.png",
            "recommended_reading": "<ul>\n<li><a href=https://www.chicagotribune.com/opinion/editorials/ct-edit-chicago-tribune-biden-endorsement-20200925-lnyxsb5qvrftnjjmj3rnzj33jy-story.html>Our Case For Joe Biden</a></li>\n<li><a href=https://nationalinterest.org/feature/case-trump-166808>The Case For Trump</a></li>\n<li><a href=https://www.npr.org/2020/11/18/935730100/how-biden-won-ramping-up-the-base-and-expanding-margins-in-the-suburbs>How Biden Won: Ramping Up The Base And Expanding Margins In The Suburbs</a></li>\n<li><a href=https://www.prospectmagazine.co.uk/politics/donald-trump-joe-biden-us-election-almost-win-votes-concede>Why Did Trump Almost Win?</a></li>\n<li><a href=https://www.hoover.org/research/no-evidence-voter-fraud-guide-statistical-claims-about-2020-election>No Evidence For Voter Fraud: A Guide To Statistical Claims About The 2020 Election</a></li>\n</ul>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://www.jetsimon.com/public/static/images/2012-no-majority.jpg",
            "creator": "Dan Bryan",
            "display_year": "2024 Odessa",
            "recommended_reading_enabled": false
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 21,
        "year": 2020,
        "is_premium": 0,
        "display_year": "2024 Odessa"
    }
];

campaignTrail_temp.credits = "Sucessful_knight";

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
            "question_count": 12,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 300,
        "fields": {
            "first_name": "Cal",
            "last_name": "Hendrick",
            "election": 21,
            "party": "Nonpartisan",
            "state": "Texas",
            "priority": 1,
            "description": "<p>A UT Austin Law graduate, cattle rancher, and longtime Odessa insurance attorney, <b>Cal Hendrick</b> entered the 2024 mayoral race as a political newcomer fed up with dysfunction at City Hall.</p>\n\n<p>Pitching himself as a pragmatic, back-to-basics conservative, Hendrick has hammered Mayor Javier Joven over 48-hour citywide water outages, delayed trash pickups, and high staff turnover. His path to victory is straightforward: keep the focus strictly on fixing Odessa’s 700 miles of aging water pipes and potholes without getting dragged into ideological distractions.</p>\n",
            "color_hex": "#ffea00",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://i.imgur.com/FycacYb.jpeg",
            "electoral_victory_message": "<p><b>Congratulations, Cal!</b> You have won the <b>2024 Odessa Mayoral Election</b> and have also ousted all of Javier's buddies from City Hall once and for all.</p>",
            "electoral_loss_message": "<p><b>Sorry, Cal.</b> You have lost the <b>2024 Odessa Mayoral Election</b>, leaving Javier Joven and his allies firmly in control of City Hall. You can always go back to the private sector, and while your career as a politician might be over, there is still hope for the future.</p>",
            "no_electoral_majority_message": "<p><b>It’s a Deadlock, Cal!</b> Under the Texas Election Code, an exact tie in the <b>2024 Odessa Mayoral Election</b> triggers an automatic recount—and if neither candidate pulls ahead, the Ector County Elections Office will hold a second runoff election within 20 to 45 days to finally settle control of City Hall.</p>",
            "description_as_running_mate": "",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 301,
        "fields": {
            "first_name": "Javier",
            "last_name": "Joven",
            "election": 21,
            "party": "Nonpartisan",
            "state": "Texas",
            "priority": 2,
            "description": "<p>Elected in 2020 alongside a tight-knit conservative council bloc nicknamed \"The Squad,\" Mayor <b>Javier Joven</b> transformed Odessa City Hall into a national battleground over social issues—passing an anti-abortion \"sanctuary city\" ordinance and a transgender restroom ban.</p>\n\n<p>Now facing a ferocious backlash from local business leaders and frustrated residents over aging water infrastructure, delayed city audits, and firing top officials, Joven is fighting for his political life. Can you rally your faith-based grassroots coalition and turn the race into a referendum on conservative values, or will broken water mains sink your second term?</p>\n",
            "color_hex": "#bb00ff",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://i.imgur.com/19BHdvx.jpeg",
            "electoral_victory_message": "<p><b>Congratulations, Javier!</b> Against all odds, you have won a second term in the <b>2024 Odessa, TX Mayoral Election</b>—fending off Cal Hendrick’s business-backed challenge and keeping your conservative council bloc firmly in charge of City Hall.</p>",
            "electoral_loss_message": "<p><b>Sorry, Javier.</b> You have lost the <b>2024 Odessa, TX Mayoral Election</b>, ending your four-year tenure as voters swept out your council allies and handed City Hall back to the business establishment.</p>",
            "no_electoral_majority_message": "<p><b>It’s a tie, Javier!</b> Neither you nor Cal Hendrick managed to break the deadlock in the <b>2024 Odessa, TX Mayoral Election</b>. Under Texas law, Ector County officials now have to run a full recount—and if the numbers still hold, you’re headed straight into a tense runoff election in a few weeks to decide who actually gets the mayor's office.</p>",
            "description_as_running_mate": "",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50002,
        "fields": {
            "first_name": "No",
            "last_name": "Running mate",
            "election": 21,
            "party": "Nonpartisan",
            "state": "Texas",
            "priority": 1,
            "description": "<p>Odessa elects its mayor individually in a nonpartisan citywide election without an official running mate.</p>\n",
            "color_hex": "#1100ff",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/FCCG8kE.png",
            "electoral_victory_message": "<p>Odessa elects its mayor individually in a nonpartisan citywide election without an official running mate.</p>\n",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "<p>Odessa elects its mayor individually in a nonpartisan citywide election without an official running mate.</p>\n",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50003,
        "fields": {
            "first_name": "No",
            "last_name": "Running mate",
            "election": 21,
            "party": "Nonpartisan",
            "state": "Texas",
            "priority": 1,
            "description": "",
            "color_hex": "#0040ff",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/FCCG8kE.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Odessa elects its mayor individually in a nonpartisan citywide election without an official running mate.</p>\n",
            "candidate_score": 1,
            "running_mate": true
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 88225,
        "fields": {
            "candidate": 300,
            "running_mate": 50002
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 141313,
        "fields": {
            "candidate": 301,
            "running_mate": 50003
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 21,
        "candidates": [
            300,
            301
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 21,
        "candidates": [
            300,
            301
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#5c4f1d",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#f7f3e4",
    "description_text_color": "#1b1912",
    "main_color": "#4e4628",
    "secondary_color": "#9c4a1a",
    "secondary_hover_color": "#7d3b14",
    "scrollbar_color": "#c9a227 #f7f3e4",
    "scrollbar_width": "auto",
    "image_border": "4px solid #c9a227",
    "ui_text_color": "#f7f3e4"
};

jet_data = {
    "headerColor": "#5c4f1d",
    "headerTextColor": "#ffffff",
    "windowColor": "#4e4628",
    "containerColor": "#2b2720",
    "innerWindowColor": "#f7f3e4",
    "innerWindowTextColor": "#1b1912",
    "descriptionWindowColor": "#fbf9f2",
    "descriptionWindowTextColor": "#1b1912",
    "startButtonColor": "#9c4a1a",
    "bannerImageUrl": "https://i.imgur.com/sEjv9JK.png",
    "backgroundImageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Odessa%2C_Texas.jpg",
    "gameTitle": "2024 Odessa, TX Mayoral",
    "customQuote": "\"i'm not from the government i promise\"",
    "quoteTextColor": "#f6e39b",
    "endingTextColor": "#1b1912",
    "modBoxTheme": {
        "header_color": "#5c4f1d",
        "header_text_color": "#ffffff",
        "header_image_url": "",
        "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
        "header_font": "",
        "header_margin": "",
        "description_background_color": "#f7f3e4",
        "description_text_color": "#1b1912",
        "main_color": "#4e4628",
        "secondary_color": "#9c4a1a",
        "secondary_hover_color": "#7d3b14",
        "scrollbar_color": "#c9a227 #f7f3e4",
        "scrollbar_width": "auto",
        "image_border": "4px solid #c9a227",
        "election_image_display": "",
        "ui_text_color": "#f7f3e4"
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
        document.body.style.backgroundImage = `linear-gradient(rgba(30, 26, 18, 0.35), rgba(30, 26, 18, 0.45)), url("${theme.body_background}")`;
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundAttachment = "fixed";
    }

    if (!document.getElementById("odessa_theme_style")) {
        const style = document.createElement("style");
        style.id = "odessa_theme_style";
        style.textContent = `
            #results_container { color: #1b1912; }
            #wittyquote { color: #f6e39b; }
            .game_header h2 { color: #ffffff; }

            .inner_window_w_desc {
                background-color: #f7f3e4 !important;
                color: #1b1912;
            }
            .inner_window_front,
            .person_description_window,
            .election_description_window,
            .description_window_small {
                background-color: #fbf9f2 !important;
                color: #1b1912;
            }
            .campaign_trail_start_emphasis {
                background-color: #9c4a1a !important;
                color: #ffffff !important;
            }

            #game_window {
                border-color: #c9a227;
                position: relative;
                display: flex;
                flex-direction: column;
                min-height: 575px;
                height: auto;
                /* necessary so tooltips don't break */
                overflow-x: visible !important;
                overflow-y: visible !important;
            }

            .inner_window_question {
                min-height: 305px;
                height: auto !important;
                display: flex;
                flex-direction: column;
            }

            .inner_window_question h3,
            .overlay_window h3 {
                background: #efe9d4;
                border-color: #5c4f1d;
                color: #1b1912;
                padding: .2em .5em;
            }

            #campaign_sign {
                border-color: #5c4f1d;
            }

            #map_container {
                background-color: #f4f1e6;
                height: 30.78em;
            }

            #menu_container,
            #overall_result_container,
            #overall_result {
                background-color: #fbf9f2;
                color: #1b1912;
            }

            #menu_container h3 {
                background-color: #e5dec5;
                color: #1b1912;
            }

            #results_container .person_image {
                width: 230px;
                object-fit: cover;
                object-position: top;
            }

            .overlay_window {
                height: auto;
            }

            .person_image img {
                object-fit: cover;
                object-position: top;
            }

            #game_window g {
                display: flex;
                flex-flow: row wrap;
                justify-content: center;
                align-items: center;
                gap: 10px;
                padding: 5px 0;
            }

            #candidate_pic,
            img#candidate_pic {
                order: 1;
                width: 13em;
                height: 14em;
                object-fit: cover;
                object-position: top;
                flex-shrink: 0;
                margin: 0;
            }

            .inner_window_sign_display {
                order: 2;
                flex: 1;
                min-width: 180px;
                max-width: 290px;
                min-height: 160px;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                margin: .5em;
            }

            .person_description_window {
                display: flex;
                height: 320px;
            }

            .person_summary ul {
                padding: 0;
            }

            #map_footer {
                margin: 2.5em;
            }

            #election_description_window {
                height: 210px;
            }

            #inner_window_2 {
                height: 465px;
            }

            #inner_window_3,
            #inner_window_4 {
                height: 475px;
            }

            #game_window:has(#overall_results_button) table th {
                background: #5c4f1d !important;
                color: #ffffff !important;
            }

            #game_window:has(#overall_results_button) table td {
                background: #f7f3e4 !important;
                color: #1b1912 !important;
            }
			
			div.center:has(#header) {
				background-color: #ffffff;
				width: 100%;
				height: 350px;
				overflow: hidden;
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 0;
				margin: 0;
			}

			#header {
				background-color: #ffffff;
				width: auto;
				height: 100%;
				object-fit: cover;
				object-position: center 32px;
				transform: scale(1.6);
				transform-origin: center;
				margin: 0;
				padding: 0;
				border: none;
			}
        `;
        document.head.appendChild(style);
    }
}

corrr = "\n              <h2>2024 Odessa, TX Mayoral</h2><font id=\"wittyquote\" size=\"4\"><em>\"i'm not from the government i promise\"</em></font>\n            ";

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

theme.coloring_title     = "#5c4f1d";
theme.coloring_window    = "#8c7d48";
theme.coloring_container = "#2b2720";
theme.header_image       = "https://i.imgur.com/sEjv9JK.png";
theme.body_background    = "https://upload.wikimedia.org/wikipedia/commons/e/e9/Odessa%2C_Texas.jpg";

applyTheme(theme);
//#endcode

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

// fix to get this working
// this is because both candidates use the same Code 2
;(function() {
    if (typeof window.fetch !== "function") return;

    const originalFetch = window.fetch;
    window.fetch = function(input, init) {
        if (
            typeof input === "string" &&
            input.includes("2024 Odessa_JovenRunning mate") &&
            input.endsWith(".js")
        ) {
            input = input.replace("_JovenRunning mate", "_HendrickRunning mate");
        }
        return originalFetch.call(window, input, init);
    };
})();