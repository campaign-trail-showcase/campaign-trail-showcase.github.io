RecReading = true;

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
            "question_count": 33,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
]

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 2016,
            "display_year": "2004: MHD",
            "summary": "<div style='box-sizing:border-box;overflow-y:auto;max-height:220px;padding:0 8px 0 0;line-height:1.35;'><p style='margin:0 0 9px;line-height:1.35;'>Joe Lieberman’s narrow victory four years earlier left him with a divided party and an uneasy public. The Iraq War initially rallied support behind his steady, security‑first message, but with the conflict dragging on and frustrations mounting, confidence in his leadership has begun to erode, causing an organized anti-war movement to take hold, the first of its kind since Vietnam.</p><p style='margin:0 0 9px;line-height:1.35;'>Lieberman must defend his foreign‑policy record, reassure a war‑weary electorate, and hold together a fractious Democratic coalition.</p><p style='margin:0;line-height:1.35;'>Riding a wave of anti-war sentiment, Clint Eastwood has clinched the Republican nomination. He must channel grassroots anger over Iraq while convincing traditional Republicans that his insurgent campaign can be trusted to lead.</p></div>",
            "summary": "<p style='margin:0 0 9px;line-height:1.35;'>Joe Lieberman’s narrow victory four years earlier left him with a divided party and an uneasy public. The Iraq War initially rallied support behind his steady, security‑first message, but with the conflict dragging on and frustrations mounting, confidence in his leadership has begun to erode, causing an organized anti-war movement to take hold, the first of its kind since Vietnam.</p><p style='margin:0 0 9px;line-height:1.35;'>Lieberman must defend his foreign‑policy record, reassure a war‑weary electorate, and hold together a fractious Democratic coalition.</p><p style='margin:0;line-height:1.35;'>Riding a wave of anti-war sentiment, Clint Eastwood has clinched the Republican nomination. He must channel grassroots anger over Iraq while convincing traditional Republicans that his insurgent campaign can be trusted to lead.</p>",
            "image_url": "https://i.imgur.com/2lPRMrX.png",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://i.imgur.com/yAiaQHr.png",
            "recommended_reading": "<div id=\"eastwood-further-reading\" style=\"box-sizing:border-box;width:100%;margin:0 auto;background:#f5eee0;color:#24201b;border:1px solid #a68d70;text-align:left;overflow-y:auto;max-height:420px;max-height:min(420px,58vh);\"><h2 style=\"margin:0;padding:13px 10px;background:#660000;color:#fff4df;text-align:center;font-family:Georgia,serif;font-size:clamp(17px,2.1vw,25px);line-height:1.25;font-weight:bold;text-shadow:none;\">🕊️ RIP - CLINT EASTWOOD (1930 - 2026) 🕊️</h2><div style=\"padding:14px 20px 20px;box-sizing:border-box;font-family:Arial,sans-serif;font-size:15px;line-height:1.55;\"><p style=\"margin:0 0 12px;text-align:left;\">Hello! I hope you all enjoyed this latest mod of mine! Clint Eastwood has always held a special place in my heart: I remember my dad telling me how he learned English from <i>Dirty Harry</i> and <i>Escape from Alcatraz</i>, and I remember that same joy when my dad put on <i>Gran Torino</i> for me.</p><p style=\"margin:0 0 22px;text-align:left;\">I really love that joy and what Clint represented. To me, at least, Clint Eastwood represents a kind of American optimism, patriotism, and excitement that I think we need to get back to. In all of Clint’s movies, there was always something so magical and special about this great place called “America.” I’ve always thought of myself as a “Clint Eastwood Republican,” and even beyond that, I think what he represented—his America—is something we should all celebrate, forever and forever.</p><p style=\"margin:0 0 12px;text-align:left;\">Special thanks to Burrito for the mod styling, Rosmary for the alternate banners, and my numerous playtesters for their help.</p><p style=\"margin:0 0 12px;text-align:left;\">Oh, and if you’ve stuck around here, amazing!! I have a server now where you can keep up with my projects: <a href=\"https://discord.gg/TJDgybYc\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#660000;font-weight:bold;text-decoration:underline;overflow-wrap:anywhere;\">https://discord.gg/TJDgybYc</a>. And rest assured, stuff is coming from me in 2027!! That’s all. Take care!!</p><img src=\"https://file.garden/aUjAupxGEFbQH4RI/Screenshot_11508.webp\" alt=\"Clint Eastwood tribute\" style=\"display:block;width:auto;max-width:100%;height:auto;margin:18px auto 0;border:1px solid #a68d70;box-sizing:border-box;\"></div></div>",
            "has_visits": 1,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg"
        }
    }
]

campaignTrail_temp.temp_election_list = [
    {
        "id": 20,
        "year": 2016,
        "is_premium": 0,
        "display_year": "2004: MHD"
    }
]

campaignTrail_temp.credits = "Ohas. Full Credits in further reading"

// necessary so that the right election files are loaded -SM
setInterval(() => {
    const electionSelect = document.getElementById("election_id");
    if (electionSelect) {
        if (electionSelect.value === "20") {
            campaignTrail_temp.code2_id = "2004 Eastwood";
        }
    }
}, 100);


campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 77,
        "fields": {
            "first_name": "Clint",
            "last_name": "Eastwood",
            "election": 20,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description":" <p>Clint Eastwood is one of the Hollywood Greats – a good man, a bad man, an ugly man, but above all, a spectacular man. Getting his start in low-budget horror flicks, he made his name in the Spaghetti Westerns, rolling in on a horse as the all-American cowboy, a living embodiment of the Western freedom zeal of the country’s myths and legends. From that, he strolled into the mayoralty of Carmel by the Sea, leading a fairly uneventful term.<br><br>Always out in front of the cameras talking, Eastwood has become a new leader to a faction of disgruntled Republicans, mad about the Iraq War, and yet madder still about a Republican establishment that won’t do a damn thing to oppose it. Hardly a traditional Republican, a grassroots movement has led him to the Republican nomination, with him now facing the tall task of keeping traditional Republicans in line while not selling out the movement that got him here—only one thing is certain: the nation better saddle up.</p>\n",
            "color_hex": "#932525",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://i.imgur.com/xBtom49.png",
        "electoral_victory_message": "<h2 style='font-size: 36px; font-weight: 800; margin-bottom: 12px;'><b>EASTWOOD ELECTED !!</b></h2><p>Congratulations! You’ve been elected president, ending twelve straight years of Democratic control of the White House. That alone is a terrific accomplishment for you and for the Republican Party as a whole. After years out of power, the party is ecstatic at returning, and there are a myriad of different ways you can go now that you're elected.</p><p>No doubt your base wants you to end the war in Iraq, but there's also the matter of reforming America's tax system, and finally hunting down Osama Bin Laden. You're also by far the most unconventional President America’s had, and the news media is in utter shock that you're even here in the first place. But you're not surprised.</p><p>It’s just like one of your old stories - the outlaw runs through the desert, the hero, America, runs quickly behind, and then, one, two and a couple more shots, and you look out into the Sun. This world is ugly; it’s a monster; it’s rocks and deserts and everything in between - but in your corner, with you guys, ordinary guys, there's all the love to last a lifetime. Godspeed, President Eastwood.</p>",
            "electoral_loss_message": "<h2 style='font-size: 36px; font-weight: 800; margin-bottom: 12px;'><b>LIEBERMAN RE-ELECTED !!</b></h2><p>Sorry, you’re short. It appears you weren’t ready for the political world. Perhaps politics is just too cynical a craft for people like you. Regardless, Republicans are disappointed at failing to retake the White House, and will likely steer back to the center come 2008.</p><p>No doubt, every gaffe, every failing, and every misstep is running through your brain right about now. The news media are playing them on repeat, as they gloat about their victory. But yet one extinguished candle does not damper a movement - the Iraq war is not magically a popular thing, you know it’ll go down, it’ll sink, and when it happens, you’ll be vindicated.</p><p>You can find solace in no longer having to play the game. You're unchained now. And Hollywood's still out there; you're still there to make movies. You’ve slipped down a mountain, no doubt. The river at its bottom is beautiful.</p>",
            "no_electoral_majority_message": "<h3>No Majority</h3><p>The map got strange enough to break the script, but not enough to give anyone a mandate.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1002,
        "fields": {
            "first_name": "Chuck",
            "last_name": "Hagel",
            "election": 20,
            "party": "Republican",
            "state": "Nebraska",
            "priority": 1,
            "description_as_running_mate": "<p>Chuck Hagel is a senator from Nebraska and was previously a squadron commander in Vietnam, where he earned two Purple Hearts. While initially voting in favor of the Iraq resolution, Hagel has quickly become one of the war's most outspoken Republican opponents, comparing it to Vietnam, while questioning President Lieberman's military preparedness and strategy. He has differed from the majority of Republican critics of the war, who argue that Lieberman is mismanaging it; rather, Hagel has questioned the wisdom of continued US involvement in Iraq.<br><br>Being from Nebraska, Hagel is not likely to net you any immediate electoral benefits. Despite that, his military background and ardent opposition to the war would give you much needed foreign policy credentials in an election dominated by issues abroad. Additionally, Hagel has received crossover support from disillusioned Democrats, which might transfer over should you pick him.</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/eC39F7r.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50000,
        "fields": {
            "first_name": "Bill",
            "last_name": "Frist",
            "election": 20,
            "party": "Republican",
            "state": "Tennessee",
            "priority": 1,
            "description_as_running_mate":"<p>Bill Frist is a senator from Tennessee and the Senate minority leader. Voting for the Iraq war, First has struggled to keep an ever-crumbling Republican Party united on it, displicning and marshalling rhetoric broadly against it, but from a hawkish disposition. He has done little to quash efforts led by Senator John McCain of Arizona to lend Republican support for the war, and President Liberman on large.<br><br>Picking Frist would irritate your anti-war base, while reassuring more establishment Republicans. It’s also likely his command of the Republican caucus could keep them in line behind you, something that's been thrown into question given your improbable rise to the Republican nomination.</p>",
            "color_hex": "#2c2c87",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/XB9KbqT.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50001,
        "fields": {
            "first_name": "John",
            "last_name": "Warner",
            "election": 20,
            "party": "Republican",
            "state": "Virginia",
            "priority": 1,
           "description_as_running_mate": "<p>John Warner is a longtime senator from Virginia. Warner has broken ranks with the party line to back abortion and gun control measures. This, in turn, has earned him a reputation as a sensible moderate, which, when coupled with his longevity, has made him a force to be reckoned with on Capitol Hill. While initially supportive of the war, Warner has grown more critical as it’s dragged on.<br><br>Picking Warner might give you crossover appeal to Democrats, while reassuring those skeptical of your lack of national political experience. On the other hand, your unorthodox views, coupled with Warner’s moderate to liberal ones, might only add to the rage felt by those on the Christian Right. Additionally, Warner’s on the older side, which, when added to your already older age, might put some voters off.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/YkL7vMw.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50003,
        "fields": {
            "first_name": "Richard",
            "last_name": "Lugar",
            "election": 20,
            "party": "Republican",
            "state": "Indiana",
            "priority": 1,
            "description_as_running_mate": "<p>Richard Lugar is a longtime senator from Indiana. Socially conservative, he has been a stalwart opponent of abortion and same-sex marriage, something that stands in notable contrast to your own support for both in decades past. Voting for the Iraq war, Lugar has generally supported Lieberman's conduct regarding it, only departing from the president to criticize the war from a hawkish perspective.<br><br>Picking Lugar would likely significantly hurt your reputation with your base, but could also prove the crucial band-aid needed to repair your relationship with the Christian right. Like with Warner, age could also be a concern with Lugar.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/fzuxboZ.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 78,
        "fields": {
            "first_name": "Joe",
            "last_name": "Lieberman",
            "election": 20,
            "party": "Democratic",
            "state": "Connecticut",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#2c2c8c",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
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
        "pk": 79,
        "fields": {
            "first_name": "Mark",
            "last_name": "Levin",
            "election": 20,
            "party": "Turbo Team",
            "state": "Idaho",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#56045f",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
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
        "pk": 80,
        "fields": {
            "first_name": "",
            "last_name": "Others",
            "election": 20,
            "party": "Turbo Team",
            "state": "Idaho",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#2d8b44",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    }
]

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 109261,
        "fields": {
            "candidate": 77,
            "running_mate": 1002
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 137941,
        "fields": {
            "candidate": 77,
            "running_mate": 50001
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 125012,
        "fields": {
            "candidate": 77,
            "running_mate": 50000
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 168376,
        "fields": {
            "candidate": 77,
            "running_mate": 50003
        }
    }
]

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            77,
            78,
            79,
            80
        ]
    }
]

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            77,
            78,
            79,
            80
        ]
    }
]

campaignTrail_temp.modBoxTheme = {
    "header_color": "#660000",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#f8f8f8",
    "description_text_color": "#000000",
    "main_color": "#e2d1b0",
    "secondary_color": "#ffffff",
    "secondary_hover_color": "#dbdcdf",
    "scrollbar_color": "#ffffff #e2d1b0",
    "scrollbar_width": "auto",
    "image_border": "4px solid #111827",
    "ui_text_color": "#111827"
};


jet_data = {
    "headerColor": "#660000",
    "windowColor": "#ffffff",
    "containerColor": "#e2d1b0",
    "innerWindowColor": "#ffffff",
    "bannerImageUrl": "https://i.imgur.com/PWkQzXU.gif",
    "backgroundImageUrl": "https://i.imgur.com/pxbi1oR.png",
    "endingTextColor": "#000000",
    "customQuote": "",
    "gameTitle": "The Campaign Trail"
}

//#startcode

;(function () {
    const tribute = campaignTrail_temp.election_json[0].fields.recommended_reading;
    const modYear = campaignTrail_temp.election_json[0].fields.display_year;

    function restoreReading() {
        const election = (campaignTrail_temp.election_json || []).find(row =>
            row.fields && row.fields.display_year === modYear
        );
        if (!election) return false;
        RecReading = true;
        election.fields.recommended_reading = tribute;
        return true;
    }

    function updateReadingScreen() {
        const game = document.getElementById("game_window");
        if (!game) return;
        const headings = Array.from(game.querySelectorAll("h1,h2,h3,h4,h5,h6"));
        if (!headings.some(el => el.textContent.trim() === "Further Reading")) return;
        if (!restoreReading()) return;

        const notes = headings.find(el => el.textContent.trim() === "Scenario Notes");
        if (notes && notes.parentElement && notes.parentElement.textContent.includes("leftover Bush scaffold")) {
            notes.parentElement.innerHTML = tribute;
        }
        for (const el of game.querySelectorAll("p,div")) {
            if (el.children.length) continue;
            const text = el.textContent.trim();
            if (/^Are you interested in exploring the \d{4} election further\?/i.test(text)) {
                el.remove();
            } else if (text === "This election has no further reading." && !game.querySelector("#eastwood-further-reading")) {
                el.innerHTML = tribute;
            }
        }
        const memorial = game.querySelector("#eastwood-further-reading");
        if (memorial) {
            for (const el of game.querySelectorAll("p,div,span")) {
                if (el === memorial || el.contains(memorial) || memorial.contains(el)) continue;
                if (/^Are you interested in exploring the \d{4} election further\?/i.test(el.textContent.trim()) && !el.children.length) {
                    el.remove();
                }
            }
        }
    }

    function installReadingHook() {
        const original = window.furtherReadingHtml;
        if (typeof original !== "function") return false;
        if (original.__eastwoodTributeHook) return true;
        const wrapped = function () {
            if (!restoreReading()) return original.apply(this, arguments);
            const out = original.apply(this, arguments);
            updateReadingScreen();
            return out;
        };
        wrapped.__eastwoodTributeHook = true;
        window.furtherReadingHtml = wrapped;
        return true;
    }

    if (!installReadingHook()) {
        let attempts = 0;
        const retry = setInterval(function () {
            if (installReadingHook() || ++attempts >= 40) clearInterval(retry);
        }, 250);
    }

    if (window.__eastwoodReadingObserver) window.__eastwoodReadingObserver.disconnect();
    if (typeof MutationObserver === "function" && document.body) {
        window.__eastwoodReadingObserver = new MutationObserver(updateReadingScreen);
        window.__eastwoodReadingObserver.observe(document.body, { childList: true, subtree: true });
    }
})();


corrr = '\n              <h2>The Campaign Trail</h2>\n            ';


nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#660000";

nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#ffffff";

document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;

$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;

$(".container")[0].style.backgroundColor = "#e2d1b0";

document.getElementById("header").src = "https://i.imgur.com/PWkQzXU.gif";

(function () {
    const banners = [
        "https://i.imgur.com/PWkQzXU.gif",
        "https://file.garden/aUjAupxGEFbQH4RI/Untitled1424_20261226233402.webp",
        "https://file.garden/aUjAupxGEFbQH4RI/Untitled1424_20261226231956.webp",
        "https://file.garden/aUjAupxGEFbQH4RI/Untitled1424_20261227000143.webp",
        "https://file.garden/aUjAupxGEFbQH4RI/Untitled1424_20261231185641.webp"

    ];
    let currentBanner = 0;
    const header = document.getElementById("header");
    if (!header) return;

    const oldControl = document.getElementById("eastwood-banner-control");
    if (oldControl) oldControl.remove();

    const control = document.createElement("div");
    control.id = "eastwood-banner-control";
    control.style.cssText = "text-align:right;padding:3px 6px;box-sizing:border-box;";

    const button = document.createElement("button");
    button.id = "eastwood-banner-changer";
    button.type = "button";
    button.textContent = "Banner Changer";
    button.style.cssText = "cursor:pointer;";

    function applyBanner() {
        const url = banners[currentBanner];
        const image = document.getElementById("header");
        if (image) image.src = url;
        jet_data.bannerImageUrl = url;
        button.title = "Banner " + (currentBanner + 1) + " of " + banners.length + " — click to change";
        button.setAttribute("aria-label", "Banner Changer: banner " + (currentBanner + 1) + " of " + banners.length);
    }

    button.addEventListener("click", function () {
        currentBanner = (currentBanner + 1) % banners.length;
        applyBanner();
    });
    control.appendChild(button);
    const anchor = document.getElementById("game_window");
    anchor.insertAdjacentElement("afterend", control);
    applyBanner();
})();

document.body.background = "https://i.imgur.com/pxbi1oR.png";

document.head.innerHTML += "<style>#results_container {color:#000000;} .inner_window_w_desc {background-color:#ffffff!important;}</style>";

$("#game_window")[0].style.backgroundImage = "url(https://i.imgur.com/9KgWvGa.png)" 

 styling = document.createElement("style");
            document.head.appendChild(styling);          
            styling.innerHTML = `
.container {
                background-image: url(https://i.imgur.com/NVH9LTh.png);
                background-repeat: repeat;
				border: .5em solid rgba(0, 0, 0, 0.5);
				padding: 0;
			}

            #new_game_window {
                z-index: 1000;
            }
`
const style = document.createElement('style');
style.innerHTML = `
  @keyframes scanlineFlicker {
    0%, 100% { opacity: 0.15; }
    50% { opacity: 0.3; }
  }

  .scanlines-overlay::after {
    content: "";
    position: fixed;
    top: 0; left: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 9999;
    background: repeating-linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.15) 0px,
      rgba(0, 0, 0, 0.15) 1px,
      transparent 3px,
      transparent 4px
    );
    animation: scanlineFlicker 1.5s infinite;
  }
`;
document.head.appendChild(style);

document.body.classList.add('scanlines-overlay');

document.head.innerHTML +=`
<style>
.inner_window_question h3 {
  background-color: #660000;
  border-color: #780101;
  color: #ffffff; 
  text-shadow: 0 0 6px rgba(255, 255, 255, 0.8);     
}
</style>
`;

// Initialise custom music

$("#music_player")[0].children[0].style.display="none"
$("#music_player")[0].children[1].style.display="none"

document.getElementById("modLoadReveal").style.display="none"
document.getElementById("modloaddiv").style.display="none"

musicBox = document.getElementById("music_player")
musicBox.style.display=""

var trackSel;
e = campaignTrail_temp
e.selectedSoundtrack = 0

toTime = (seconds) => {
  var date = new Date(null);
  date.setSeconds(seconds);
  return date.toISOString().substr(11, 8);
}

generateTime = () => {
    // Get the audio element
    var audio = document.getElementById("campaigntrailmusic");

    timeTracker = document.createElement("div");
    timeTracker.style = `
      text-align:left;
      border-style:solid;
      border-width:3px;
      height:150px;
      width:200px;
      background-color:#660000;
      color:#fff;
      float:right;
      padding: 10px;
    `
    $("#trackSelParent")[0].prepend(timeTracker);
    $("#trackSelParent")[0].prepend(document.createElement("br"));

    // Create a new element to display the current position of the audio
    var positionDisplay = document.createElement("gg");
    positionDisplay.id = "position-display";

    // Create a new slider element to change the time
    var timeSlider = document.createElement("input");
    timeSlider.type = "range";
    timeSlider.min = 0;
    timeSlider.max = 1;
    timeSlider.step = 0.001;
    timeSlider.value = 0;
    timeSlider.style.width = "200px";
    timeSlider.id = "time-slider";

    var pausePlay = document.createElement("button");
    pausePlay.id = "position-display";
    pausePlay.innerHTML = "<b>Pause</b>"
    pausePlay.style.width = "100%";


    pausePlay.addEventListener("click", event => {
      event.preventDefault();
      updatePositionDisplay();
      let audio = document.getElementById("campaigntrailmusic");
      if (audio.paused) {
        audio.play();
        event.target.innerHTML = "<b>Pause</b>";
        return;
      }
      audio.pause();
      event.target.innerHTML = "<b>Play</b>";
      return;
    })

    var volumeLabel = document.createElement("gg");
    volumeLabel.id = "volume-label";
    volumeLabel.innerHTML = "<br><b>Volume: </b>"

    var volumeSlider = document.createElement("input");
    volumeSlider.type = "range";
    volumeSlider.min = 0;
    volumeSlider.max = 1;
    volumeSlider.step = 0.001;
    volumeSlider.value = 0;
    volumeSlider.style.width = "200px";
    volumeSlider.id = "volume-slider";

    volumeSlider.value = audio.volume;

    timeTracker.appendChild(pausePlay);
    timeTracker.appendChild(document.createElement("br"));
    timeTracker.appendChild(document.createElement("br"));
    timeTracker.appendChild(positionDisplay);
    timeTracker.appendChild(timeSlider);
    timeTracker.appendChild(volumeLabel);
    timeTracker.appendChild(volumeSlider);

    updatePositionDisplay();

    //for (let i = 0; i < 10; i++)
    //timeTracker.append(document.createElement("br"));


    // Function to update the position display
    function updatePositionDisplay() {
      positionDisplay.innerHTML = "<b>Time:</b> " + toTime(audio.currentTime) + "<br>";
      timeSlider.value = audio.duration ? audio.currentTime / audio.duration : 0;
    }

    // Function to change the time of the audio
    function changeTime() {
      positionDisplay.innerHTML = "<b>Time:</b> " + toTime(audio.currentTime) + "<br>";
      audio.currentTime = timeSlider.value * audio.duration;
    }

    updateVolume = event => {
      audio.volume = event.target.value;
    }
    
    // Update the position display and slider every second
    setInterval(updatePositionDisplay, 1000);

    // Listen for changes to the time slider and change the time of the audio
    timeSlider.addEventListener("input", changeTime);
    volumeSlider.addEventListener("input", updateVolume)
}

function newMusicPlayer() {
  trackSel = document.createElement("div");
  trackSel.id = "trackSelParent"
  let z = `<br><br><br><br><br><br><br><br><br><br><div id='trackSel' style="text-align:left;border-style:solid;border-width:3px;overflow-y: scroll;overflow-x: hidden;height:200px; width:400px;background-color:#660000;color:#fff;float:right;">`
  z += `<b><select id='selectSoundtrack'><option value='`+soundtracks[e.selectedSoundtrack].name+`'>`+soundtracks[e.selectedSoundtrack].name+"</option>"
  for (i in soundtracks) {
    if (soundtracks[e.selectedSoundtrack] != soundtracks[i]) {
      z += `<option value='`+soundtracks[i].name+`'>`+soundtracks[i].name+`</option>`
    }
  }
  z += `</select></b><br><br>`
  // <label><input type="radio" name="option" value="option1">Option 1</label><br>
  for (i in soundtracks[e.selectedSoundtrack].tracklist) {
    let a = soundtracks[e.selectedSoundtrack].tracklist[i]
    let b = `<label><input class="trackSelector" type="radio" name="trackSelector" value="`+i+`">`+a.name+`</label><br>`
    z += b
  }
  z += "</div><br><br>"
  trackSel.innerHTML = z

  // select correct song

  musicBox.appendChild(trackSel);
  Array.from(document.getElementById("trackSel").children).filter(f=>{
    return f.tagName == "LABEL"
  }).map(f=>f.children[0])[0].checked = true

  // set soundtrack changer

  soundtrackSelector = document.getElementById("selectSoundtrack")
  soundtrackSelector.onchange = function() {
    for (i in soundtracks) {
      if (soundtracks[i].name == soundtrackSelector.value) {
        e.selectedSoundtrack = i
        break
      }
    }
    document.getElementById("trackSelParent").remove()
    newMusicPlayer()
  }

  var matches = document.querySelectorAll('.trackSelector');

  for (match in matches) {
    matches[match].onchange = function() {
      audio = $("#campaigntrailmusic")[0];
      audio.src = soundtracks[e.selectedSoundtrack].tracklist[this.value].url
      audio.currentTime = 0
    }
  }

  musicBox.children[2].loop = false
  musicBox.children[2].src = soundtracks[e.selectedSoundtrack].tracklist[0].url

  musicBox.children[2].onended = function() {
    console.log("next track")
    let selected = Number(document.querySelector('input[name="trackSelector"]:checked').value);
    let newSel = clamp(selected+1, soundtracks[e.selectedSoundtrack].tracklist.length-1, 0)
    let buttons = Array.from(document.getElementById("trackSel").children).filter(f=>{
      return f.tagName == "LABEL"
    }).map(f=>f.children[0])
    //let selectedIndex = buttons.map(f=>f.children[0]).map(f=>f.checked)
    buttons[newSel].click()
  }

  for (w = 0; w < 7; w++) {
    document.getElementById("trackSelParent").appendChild(document.createElement("br"))
  }
  
  generateTime();
}

clamp = function(a, max, min, overflow=true) {
  if (overflow) {
    return a > max ? min : a < min ? max : a;
  }
  return a > max ? max : a < min ? min : a;
}


// Track list

var soundtracks = {
  0: {
    name: "Soundtrack",
    tracklist: [
{
        "name": "A Fistful of Dollars - Ennio Morricone",
        "url": "https://audio.jukehost.co.uk/nBUzs81aJrjyRJ706Z3UpfDTfubtI6Cv"
      },
      {
        "name": "The Braying Mule - Ennio Morricone",
        "url": "https://audio.jukehost.co.uk/s21MnCD7JyOm8q31WU23UzKPtaPYBWBC"
      },
      {
        "name": "Trinity Titoli - Annibale E I Cantori Moderni",
        "url": "https://audio.jukehost.co.uk/Af1e8ZmUmLbIf3kVCgyKrhMJaLMEK902"
      },
	  {
        "name": "Magnum Force Theme - Lalo Schifrin",
        "url": "https://audio.jukehost.co.uk/GX3eDGTqut537hBjmumtfn0NWs31JvQh"
      },
	  {
        "name": "Dirty Harry Main Title - Lalo Schifrin",
        "url": "https://audio.jukehost.co.uk/MhxFfdbD2Vb7itUhbzECVsysk1ub1zlF"
      },
      {
        "name": "Sudden Impact Main Title - Lalo Schifrin",
        "url": "https://audio.jukehost.co.uk/JiE4bnEFocv5wXUWFCoLoqtmNL4t5u4c"
      },
     {
        "name": "Bouquet Of Roses - Clint Eastwood",
        "url": "https://audio.jukehost.co.uk/F54CAweZ5EmTK9uzJiTKJXZfFH2I4x7L"
      }
    ]
  }
}

// Set up new music player

newMusicPlayer()

//#endcod