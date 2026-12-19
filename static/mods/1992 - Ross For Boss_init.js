RecReading=true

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
            "question_count": 30,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
]

// Below code taken from Moonbeam to make inner text white.

e.SelectText = "<span style='color:#ffffff;'>Please select the election you will run in:</span>"
e.CandidText = "<span style='color:#ffffff;'>Please select your candidate:</span>"
e.VpText = "<span style='color:#ffffff;'>Please select your running mate:</span>"

//Theme Swithcer code taken from 1924: The Silent Decade

const gameThemes = {
    "Rally Around Ross" : function() {
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#0B1D47";
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#821d36";
        document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;
        $("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
        $(".container")[0].style.backgroundColor = "#0B1D47";
        document.getElementById("header").src = "https://file.garden/ad7mzwx5M13uwHwL/RFB%201-4";
        document.body.background = "https://file.garden/ad7mzwx5M13uwHwL/RossFB%20Background%201";
        styling = document.createElement("style");
        document.head.appendChild(styling);          
        styling.innerHTML = `
        body {
            background-size: cover;
        }
        #custom_vp_switcher {
        background: #821d36;
    }
        `
    },
        "Clean Out The Barn" : function() { 
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#0A3161";
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#b22920";
        document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;
        $("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
        $(".container")[0].style.backgroundColor = "#0A3161";
        document.getElementById("header").src = "https://file.garden/ad7mzwx5M13uwHwL/RFB%20Banner%203";
        document.body.background = "https://file.garden/ad7mzwx5M13uwHwL/RFB%20Banner%202-1";
        styling = document.createElement("style");
        document.head.appendChild(styling);          
        styling.innerHTML = `
        body {
            background-size: cover;
        }
        #custom_vp_switcher {
        background: #b22920;
    }
        `
             },
    "Business Time" : function() {
        document.getElementById("header").src = "https://file.garden/ad7mzwx5M13uwHwL/Screenshot%202026-07-23%20143650.png";
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#b8aa60"
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#c0c0c0"
        document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;
        $("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
        $(".container")[0].style.backgroundColor = "#b8aa60"
        document.body.background = "https://file.garden/ad7mzwx5M13uwHwL/RossFB%20Background%202"
        styling = document.createElement("style");
        document.head.appendChild(styling);          
        styling.innerHTML = `
        body {
            background-size: cover;
        }
        #custom_vp_switcher {
        background: #c0c0c0;
    }
        `
    },
    "Sign Up Station" : function() { 
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#0B1D47";
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#821d36";
        document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;
        $("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
        $(".container")[0].style.backgroundColor = "#0B1D47";
        document.getElementById("header").src = "https://file.garden/ad7mzwx5M13uwHwL/RFB%20Banner%204";
        document.body.background = "https://file.garden/aaGBA-NNayasLE8D/signup.jpeg";
        styling = document.createElement("style");
        document.head.appendChild(styling);          
        styling.innerHTML = `
        body {
            background-size: auto;
        }
        #custom_vp_switcher {
        background: #821d36;
    }
        `
    }
}

// Replace old theme picker
const themePicker = document.getElementById("themePicker");
const newThemePicker = document.createElement("select");
newThemePicker.id = "themePicker";
newThemePicker.addEventListener("change", gameThemePicked);
let newInnerHTML = "";
for(theme in gameThemes) {
    newInnerHTML += `<option value="${theme}">${theme}</option>`;
}
newThemePicker.innerHTML = newInnerHTML;
themePicker.replaceWith(newThemePicker);

function gameThemePicked() {
    gameThemes[newThemePicker.value]();
}

gameThemePicked();

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 1992,
            "display_year": "1992 - Ross For Boss",
            "summary": "<p><strong>PEROT</strong>: I'm really not interested in public life. I’d be a square peg in a circle hole.\n\n<p><strong>KING</strong>: Is there any scenario in which you would run for President? Can you give me a scenario in which you'd say “Okay, I’m in”? \n\n<p><strong>PEROT</strong>: Well, number one, I don’t want to. Number two…I’ve got all these, everyday folks who make the world go ‘round writing me in longhand, now that touches me. But I don’t want to fail them. And so I would simply say to them, and all these folks who constantly call in and write: if you’re that serious—you, the people— are that serious? You register me in 50 states.\n",
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/RFB%20Starting%20Image",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://file.garden/ad7mzwx5M13uwHwL/RFBAdvisor",
            "recommended_reading": "<div style='overflow-y:scroll;height:370px;'><h2 style=\"margin-top: 0.5em;\"</a><h2>Sources</h2><strong>Books</strong><br><br>Citizen Perot: His Life and Times (1996) Gerald L. Posner<br>Mad As Hell: Revolt at the Ballot Box 1992 (1993) Jack Germond, Jules Witcover<br>United We Stand: How We Can Take Back Our Country (1992) Ross Perot<br><br><strong>Documentaries</strong><br><br>“Flirting with Power” by Joe Streit<br>“Reform!” Part 1, 2, and 3. Written and Directed by Jon Bois (@SecretBaseSBN)<br><br><strong>Speeches/Infomercials</strong><br><br>Ross Perot Infomercial: Plain Talk About Jobs, Debt, and the Washington Mess. C-SPAN. October 6th, 1992<br>Ross Perot Infomercial: Balancing the Budget; Reforming Government. C-SPAN. October 16th, 1992<br>Ross Perot Infomercial: Mr. Clinton’s Arkansas; Twelve Years of Voodoo. C-SPAN. October 30th, 1992<br>1992 Ross Perot Election Night Rally and Concession Speech. C-SPAN. November 3d, 1992<br>Eulogy by Ross Perot Jr for Father. July 16th, 2019<br><br><strong>Interviews</strong><br><br>Conversation with Ross Perot. Brian Lamb, C-SPAN. May 14th, 1992<br>A National Town Meeting: Who Is Ross Perot? ABC. June 29th, 1992<br>Campaign '92: Talking with David Frost. PBS IPTV. October 30th, 1992<br>Lehrer, Jim. “James Stockdale Interview” PBS.org. September 4th, 1999<br>Interview with u/HelloLyndon’s father, who voted for Perot. September 12th, 2025<br><br>And many, many news articles from many, many news sources. Including (but not limited to): The Los Angeles Times, The Washington Post, TIME, The New York Times, D Magazine, Newsweek, Tampa Bay Times, Deseret News, The Texas Jewish Post, and the New Yorker.</a><h2>Behind The Scenes</h2><strong>HelloLyndon</strong><br><br>I hope you liked the mod. I found Perot really fun to write. I’d like to credit 1992 Redux and 1992 (Perot) as inspiration for the questions, All The Way as inspiration for the writing style, and TTNW/Peace with Honor as inspiration for the ending's style. I want to thank Rbminer for starting this project in the first place, and I want to thank you, the player, for playing this mod, and I hope you enjoyed it. If you’re interested, there’s also some things I’d like to say about the mod:<br><br>To start, I’d like to acknowledge two small inaccuracies in the mod: The nationwide “Perot Convention” as described in Question 17 was an idea that was formed by two campaign officials (Tony Marsh and Sal Russo), but by the time Perot dropped out, he hadn’t decided whether to approve it or not. Admittedly, it’s unlikely he still could have pulled off the convention as envisioned in only a month, but it makes for a fun plot device. It’s also unlikely he would have announced his running mate at the convention, as the first deadlines for filing an official slate for the general election began in early August.<br><br>Finally, I’d like to address a major aspect of the mod. When we first released the mod, it received some criticism for being biased towards Ross Perot in how events were portrayed. These were in good-faith, and the honest answer to them is that the mod is biased towards Perot, as it’s technically from his perspective. We tried our best to let events speak for themselves, and occasionally dropped hints that there was more that Perot wasn’t telling us, but the mod as a whole should be treated as just one of many perspectives of the 1992 election and Ross Perot’s unique role in it.<br><br><strong>Rbminer456</strong><br><br>With the Redux, I thought it was appropriate to rewrite this message, as the original did not do justice to how much I appreciated StrawberryMaster's help on this project, because honestly, this would not have been possible without them, and I am so very thankful that they entertained my constant bugging and asking for help on this project.<br><br>Despite that, I am quite happy with what we were able to accomplish. But honestly, almost all credit should go to HelloLyndon, who did 90% of the work on this project. Especially during the Redux, he did the majority of the heavy lifting. In a way, that kind of makes me like Ross Perot in a way, does it not? He said it himself: EDS was mostly the work of other people; he just got them together. Throughout the making of the original mod, I was quite involved with planning and ideas and some of the writing, but over time I kind of drifted away, and HelloLyndon took over most of the writing. He even started doing some of the coding.<br><br>Throughout the Redux, I had just started my first job. While I quite like my job, it made it significantly harder to work on this project. I am so very sorry to HelloLyndon for having to take on most of the weight of the Redux, with me really just giving creative input. I hope for future projects we work on, I can be more involved in the writing and coding. Thank you—yes, you specifically. I mean, you played through this entire mod and are now reading my ramblings. God bless you, God bless America, and remember Jesus loves you!<br><br></div><br><br>",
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
        "display_year": "1992 - Ross For Boss"
        
//Credit format was taken from 1988: Gore
    }
]
  var changeGameDisp = (hide) => {
    disp = "";
    if (hide) {
      disp = "none";
    }
    document.getElementsByClassName("inner_window_w_desc")[0].style.display = disp
  };
  var changeGameDisp = (hide) => {
      disp = "";
      if (hide) {
        disp = "none";
      }
      document.getElementsByClassName("inner_window_w_desc")[0].style.display = disp
    };
    e.creditsPage = () => {
      credits_html = `
        <h2 style='color: #000000;'>Devs:</h2>
        <h3 style='color: #000000;'>HelloLyndon</h3>
        <p style='color: #000000;'>Lead Writer, Project Lead, Co-Coder, Co-Graphic Designer.</p>
        <h3 style='color: #000000;'>Rbminer456</h3>
        <p style='color: #000000;'>Team Lead, Co-Coder, Co-Graphic Designer.</p>
        <h3 style='color: #000000;'>Emmy</h3>
        <p style='color: #000000;'>Helped out, Came up with Q16.</p>
        <h3 style='color: #000000;'>StrawberryMaster</h3>
        <p style='color: #000000;'>Lead Coder.</p>
        <h3 style='color: #000000;'>Special Thanks To:</h3>
        <p style='color: #000000;'>No-Creme1061, KINGKRISH24, Jack_K1444, ItsAstronomics, and Tom1923.</p>
        <h3 style='color: #000000;'>Playtesters:</h3>
        <p style='color: #000000;'>Ryan, Environmental_Cap104, SHIBIthelonlyboy, Firetrucker74, Joctern, Friendly-Ferret-2681, rabootgamesYT, Edmund_Jackson_Davis, playfuleffect, PayIndividual4800, and AcceptableNoise2789.</p>
        <h3 style='color: #000000;'>Code Taken From:</h3>
        <p style='color: #000000;'> 1988: The Al Gore Mod (Credit Box), 1924: The Silent Decade (Theme Picker), 1880 (Variable Tracker), 2016: Tough As Texas (Achievement Code), Moonbeam (Inner text color changer), Duke (Tooltip Code), The White Whale (State Return Times) and Little Big Man (VP Switcher, Data Visualizer).</p>
      `
      changeGameDisp(true);
      var spacer = document.createElement("amongusspacerthisisntarealelement");
      spacer.innerHTML = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
      document
        .getElementsByClassName("inner_window_w_desc")[0]
        .children[1].appendChild(spacer);
        changeGameDisp(true);
        var menuHeader = document.createElement("div");
        menuHeader.classList.add("inner_window_front");
        menuHeader.innerHTML = `<h1 style='font-family: "Cinzel";'>This Mod Was Made Possible By:</font></h1>`;
        menuHeader.id = "SOTUheader";
        menuHeader.style = "height: 40px;background-color:#fff";
        var newMenu = document.createElement("div");
        newMenu.classList.add("inner_window_front");
        newMenu.id = "SOTUmenu";
        newMenu.style = `height:260px;background-color:#fff;color:white;overflow-y: scroll;`;
    
        newMenu.innerHTML = credits_html;
        let z = document.getElementById("game_window");
        var backButton = document.createElement("button");
        backButton.style =
          "position: relative; bottom: -13px; left: -380px; width: 150px; height: 80px;font-size:40px;padding-top:5px;padding-left:8px";
        backButton.id = "backSOTUBtn";
        backButton.innerHTML = `<b>BACK</b>`;
        backButton.onclick = function () {
          document.getElementById("SOTUheader").remove();
          document.getElementById("SOTUmenu").remove();
          document.getElementById("backSOTUBtn").remove();
          changeGameDisp(false);
        };
        z.appendChild(menuHeader);
        z.appendChild(newMenu);
        z.appendChild(backButton);
    
  }

  e.credits = "<button onclick='e.creditsPage()'>the Reform Mod Team</button>"

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 152,
        "fields": {
            "first_name": "Ross",
            "last_name": "Perot",
            "election": 20,
            "party": "Independent",
            "state": "Texas",
            "priority": 1,
            "description": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> You lived the American Dream.</strong> As a child, you were Texarkana's paperboy. Then you became a Boy Scout, then a naval officer. Now you’ve become one of the richest men in the world. \n\n<p>You were never the politician type, but now the American Dream is under attack. By soaring deficits, foreign wars, and trade deals that leave everyday Americans behind. Throughout your life, you were taught to stand on principle, and it’s time someone brought it back to this country. \n\n<p>The people have spoken, and they want you to run. Let's get to work.\n",
            "color_hex": "#B8AA60",
            "secondary_color_hex": "#471D3F",
            "is_active": 1,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/Perot%20Image%20Redux",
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
        "pk": 153,
        "fields": {
            "first_name": "George ",
            "last_name": "Bush",
            "election": 20,
            "party": "Republican",
            "state": "Texas",
            "priority": 1,
            "description": "<p>Out of touch career president.</p>",
            "color_hex": "#821D36",
            "secondary_color_hex": "#4F7F7A",
            "is_active": 0,
            "image_url": "img src=https://file.garden/aaGBA-NNayasLE8D/Dan.png",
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
        "pk": 154,
        "fields": {
            "first_name": "Bill",
            "last_name": "Clinton",
            "election": 20,
            "party": "Democrat",
            "state": "Arkansas",
            "priority": 1,
            "description": "<p>More genetics than substance.</p>",
            "color_hex": "#0B1D47",
            "secondary_color_hex": "#B5542F",
            "is_active": 0,
            "image_url": "img src=https://file.garden/aaGBA-NNayasLE8D/Algore.png",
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
        "pk": 155,
        "fields": {
            "first_name": "The",
            "last_name": "Others",
            "election": 20,
            "party": "Miscellaneous",
            "state": "",
            "priority": 1,
            "description": "<p>Kooks, communists, and weirdos.</p>",
            "color_hex": "#3F5F4F",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/RFB%20Others%20Image",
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
        "pk": 156,
        "fields": {
            "first_name": "James",
            "last_name": "Stockdale",
            "election": 20,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> The definition of patriotism.</strong>A former naval officer of 33 years, he spent 7 and a half of them as a prisoner of war during the Vietnam war, for which he got two Purple Hearts and the Medal of Honor .\n\nYou work with his wife’s organization representing POW’s from the Vietnam war, though she doesn’t share your suspicions that live American soldiers are still held in captivity.\n\nHe’s not your first choice for a running mate, nor is he really interested. But 25 states require a running mate to get ballot access, so he’s agreed to be on the ticket for the next few months until you find a replacement. Assuming you can find one.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/Stockdale%20Redux",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> The man of steel.</strong> Admiral Stockdale is the very definition of patriotism. He was a naval officer for 33 years, spending seven and a half of them as a POW during the Vietnam War. For his courage and leadership while in captivity, he received two Purple Hearts and the Medal of Honor. </p><p>You've known him for decades, having worked with his wife's organization representing American POWs. He’s not your first choice for a running mate, nor is he interested in politics. But 25 states require a running mate for ballot access, so he’s agreed to be on the ticket for the next few months until you find a replacement. </p><p>Assuming you can find one.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 157,
        "fields": {
            "first_name": "Jeane ",
            "last_name": "Kirkpatrick",
            "election": 20,
            "party": "Republican",
            "state": "Maryland",
            "priority": 1,
            "description": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> You'd make a great team.</strong> She was once a Democrat and a Professor at Georgetown. But she grew frustrated with the left's foreign policy, leading her to become Reagan's foreign policy advisor and eventually the ambassador to the United Nations. </p><p>Though she retired from government seven years ago, she wants to help you out of frustration with President Bush, who has shut her out of Washington ever since she criticized his foreign policy as too dovish.</p><p>She brings foreign policy experience, appeal to conservatives, experience in the executive branch, and the list goes on. In a climate that sees you as a joke, her selection would make it clear that you’re not just a serious candidate, but prepared to be President.</p>.\n",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/Kirkredx",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> You'd make a great team.</strong> She was once a Democrat and a Professor at Georgetown. But she grew frustrated with the left's foreign policy, leading her to become Reagan's foreign policy advisor and eventually the ambassador to the United Nations. </p><p>Though she retired from government seven years ago, she wants to help you out of frustration with President Bush, who has shut her out of Washington ever since she criticized his foreign policy as too dovish.</p><p>She brings foreign policy experience, appeal to conservatives, experience in the executive branch, and the list goes on. In a climate that sees you as a joke, her selection would make it clear that you’re not just a serious candidate, but prepared to be President.</p>.\n",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 158,
        "fields": {
            "first_name": " Lowell ",
            "last_name": "Weicker",
            "election": 20,
            "party": "A Connecticut Party",
            "state": "Connecticut",
            "priority": 1,
            "description": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> An actual politician.</strong> In the Senate, he was your run-of-the-mill Rockefeller Republican, serving for 18 years until he lost reelection in '88. But just two years ago, he ran for governor under a third-party banner on a centrist platform and won, shocking the establishment.</p><p>He brings decades of political experience, campaigning expertise, outsider credentials, and decent name recognition. He'd bring what you don't have to the table while doubling down on your appeal.</p><p>There are some things to worry about. He's somewhat unpopular in Connecticut because he implemented an income tax. And he has what you call “Washington Disease.” The man's used to politics as usual, he's comfortable talking with the media. And you can't help but feel he doesn't like you.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/Weicker%20Redux",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> An actual politician.</strong> In the Senate, he was your run-of-the-mill Rockefeller Republican, serving for 18 years until he lost reelection in '88. But just two years ago, he ran for governor under a third-party banner on a centrist platform and won, shocking the establishment.</p><p>He brings decades of political experience, campaigning expertise, outsider credentials, and decent name recognition. He'd bring what you don't have to the table while doubling down on your appeal.</p><p>There are some things to worry about. He's somewhat unpopular in Connecticut because he implemented an income tax. And he has what you call “Washington Disease.” The man's used to politics as usual, he's comfortable talking with the media. And you can't help but feel he doesn't like you.</p>",
            "candidate_score": 1,
            "running_mate": true
            }
    },
    {
            "model": "campaign_trail.candidate",
        "pk": 159,
        "fields": {
            "first_name": "Peter ",
            "last_name": "Ueberroth",
            "election": 20,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> You like him the best.</strong> A public-minded businessman who wants to give back to America, just like you. You're certain it'd be the dream ticket. Two can-do personalities without the stain of politics, ready to tackle this country’s biggest problems.</p><p>Pete has had a lifetime of success. He founded one of the largest travel companies in the world, he saved the 1984 LA Olympics, he revitalized baseball during his stint as commissioner, and was recently an executive at Coca-Cola until he took action and led Rebuild Los Angeles. He’s also a family friend.</p><p>Your team, however, is more divided on him. Most see him as a safe choice, but others worry he's too much of an unknown and not the game-changer you need. But when have you ever listened to them?</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/Ueberroth%20Image%202",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> You like him the best.</strong> A public-minded businessman who wants to give back to America, just like you. You're certain it'd be the dream ticket. Two can-do personalities without the stain of politics, ready to tackle this country’s biggest problems.</p><p>Pete has had a lifetime of success. He founded one of the largest travel companies in the world, he saved the 1984 LA Olympics, he revitalized baseball during his stint as commissioner, and was recently an executive at Coca-Cola until he took action and led Rebuild Los Angeles. He’s also a family friend.</p><p>Your team, however, is more divided on him. Most see him as a safe choice, but others worry he's too much of an unknown and not the game-changer you need. But when have you ever listened to them?</p>",
            "candidate_score": 1,
            "running_mate": true
            }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 160,
        "fields": {
            "first_name": "Douglas",
            "last_name": "Wilder",
            "election": 20,
            "party": "Democratic",
            "state": "Virginia",
            "priority": 1,
            "description": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> He comes cheap.</strong> Wilder craves the spotlight. In '91, when he was elected the first Black governor in the U.S., he received a great deal of attention. But since then, between his aborted presidential candidacy and infighting with Democratic leadership, his spotlight has waned. That's where you come in.</p><p>He brings 22 years of experience at all levels of Virginia politics, a bipartisan record, and solid accomplishments. He's been involved in some controversies in Virginia, but it's nothing you haven't dealt with before.</p><p>Your advisors are convinced he's just what you need: an accomplished Black politician who would give you experience and shut down rumors that you're a sheet-wearing racist. But you're unsure. You've never even met him, and you don't like the idea of having your hand forced.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/Wilder%20Image%202",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong> He comes cheap.</strong> Wilder craves the spotlight. In '91, when he was elected the first Black governor in the U.S., he received a great deal of attention. But since then, between his aborted presidential candidacy and infighting with Democratic leadership, his spotlight has waned. That's where you come in.</p><p>He brings 22 years of experience at all levels of Virginia politics, a bipartisan record, and solid accomplishments. He's been involved in some controversies in Virginia, but it's nothing you haven't dealt with before.</p><p>Your advisors are convinced he's just what you need: an accomplished Black politician who would give you experience and shut down rumors that you're a sheet-wearing racist. But you're unsure. You've never even met him, and you don't like the idea of having your hand forced.</p>",
            "candidate_score": 1,
            "running_mate": true
            }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 161,
        "fields": {
            "first_name": "Lee",
            "last_name": "Iacocca",
            "election": 20,
            "party": "Independent",
            "state": "Michigan",
            "priority": 1,
            "description": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong>Only you could convince him.</strong> In '88, there was an effort to draft him for the Democratic nomination. He turned them down. In '91, he was offered a Senate seat. He turned it down. In May, you asked him to be your VP. He turned you down. But this time, just for you, he'll say yes.</p><p>A Republican when things are good and a Democrat when things are bad, Iacocca isn't a politician. But he's known nationwide as a celebrity businessman and the self-made entrepreneur who saved the auto industry. And by the end of the year, he'll be retiring as CEO of Chrysler, giving him plenty of free time.</p><p>Lee does bring some baggage. It's well known that Chrysler only survived because of a government bailout. And he can only double down on your appeal. But a ticket of two charismatic CEOs is sure to make waves.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/LeeIacRedx",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<div style='overflow-y:scroll;height:200px;'><p style=\><strong>Only you could convince him.</strong> In '88, there was an effort to draft him for the Democratic nomination. He turned them down. In '91, he was offered a Senate seat. He turned it down. In May, you asked him to be your VP. He turned you down. But this time, just for you, he'll say yes.</p><p>A Republican when things are good and a Democrat when things are bad, Iacocca isn't a politician. But he's known nationwide as a celebrity businessman and the self-made entrepreneur who saved the auto industry. And by the end of the year, he'll be retiring as CEO of Chrysler, giving him plenty of free time.</p><p>Lee does bring some baggage. It's well known that Chrysler only survived because of a government bailout. And he can only double down on your appeal. But a ticket of two charismatic CEOs is sure to make waves.</p>",
            "candidate_score": 1,
            "running_mate": true
            }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 162,
        "fields": {
            "first_name": "James",
            "last_name": "Stockdale",
            "election": 20,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/ad7mzwx5M13uwHwL/Stockdale%20Redux",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<div style='overflow-y:scroll;height:200px;'><p style=\> <strong> STOCKDALE</strong>: Mr. Perot, I don’t understand. This isn’t what we agreed to. </p><p><strong>PEROT</strong>: I know, I’m sorry. We looked, but we just couldn’t find anyone else.</p><p><strong>STOCKDALE</strong>: I’m not sure about this. I’m not a politician, I wouldn’t have-</p><p><strong>PEROT</strong>: Well shucks, I’m new to all this too! Look, just having your name on the ballot would help. Your story, your experiences, they’re worth ten times what those other candidates have. \n\n<p><strong>STOCKDALE</strong>: Well, if it really means that much to you...(sigh). Will I have to participate in the debates? \n\n<p><strong>PEROT</strong>: Tell you what, we'll cross the bridge when we come to it. ",
            "candidate_score": 1,
            "running_mate": true
        }
    }
]

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 163721,
        "fields": {
            "candidate": 152,
            "running_mate": 156
        }
    }
]

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            152,
            153,
            154,
            155
        ]
    }
]

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            152,
            153,
            154,
            155
        ]
    }
]

campaignTrail_temp.achievements = {
"Lone Star": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/Lone%20Star1",
"description": "Show George Bush who the real Texan is.",
"cannotBeCheated": true
},
"Tax Break": {
"image": "https://file.garden/aaGBA-NNayasLE8D/tax%20(1).jpg",
"description": "Get the endorsement of the U.S. Taxpayers Party.",
"cannotBeCheated": true
},
"I’m All Ears": {
"image": "https://file.garden/aaGBA-NNayasLE8D/wiz%20(1).jpg",
"description": "Win over 35% of the popular vote.",
"cannotBeCheated": true
},
"Teddy Who?": {
"image": "https://file.garden/aaGBA-NNayasLE8D/teddy%20(1).jpg",
"description": "Become the most successful third party candidate.",
"cannotBeCheated": true
},
"Comeback Kid": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/Comeback%20Kid",
"description": "Win over 25% of the popular vote despite temporarily droping out. ",
"cannotBeCheated": true
},
"Wait!": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/Wait",
"description": "Announce late.",
"cannotBeCheated": true
},
"You Can’t Fire Me!": {
"image": "https://file.garden/aaGBA-NNayasLE8D/I%20QUIT%20(1).jpg",
"description": " Drop out and stay out.",
"cannotBeCheated": true
},
"Task Failed Successfully": {
"image": "https://file.garden/aaGBA-NNayasLE8D/failed.jpeg",
"description": "Win over 5% of the vote after dropping out.",
"cannotBeCheated": true
},
"Look Who's Back!": {
"image": "https://file.garden/aaGBA-NNayasLE8D/call%20(1).jpg",
"description": "Rejoin the race.",
"cannotBeCheated": true
},
"The Admiral": {
"image": "https://file.garden/aaGBA-NNayasLE8D/Dishonouravble%20(1).jpg",
"description": "Win with Stockdale as your VP.",
"cannotBeCheated": true
},
"Dishonourable Discharge": {
"image": "https://file.garden/aaGBA-NNayasLE8D/Admiral%20(1).png",
"description": "Alienate Stockdale so much he pulls the plug.",
"cannotBeCheated": true
},
"The Ambassador": {
"image": "https://file.garden/aaGBA-NNayasLE8D/Kirkpatrick%20(1).jpg",
"description": "Win with Jean Kirkpatrick as your VP.",
"cannotBeCheated": true
},
"The Outsider": {
"image": "https://file.garden/aaGBA-NNayasLE8D/Lowess%20(1).png",
"description": "Win with Lowell Weicker as your VP.",
"cannotBeCheated": true
},
"The Athlete": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/TheAthlete",
"description": "Win with Peter Ueberroth as your VP.",
"cannotBeCheated": true
},
"The Politician": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/PoliticianAchievement",
"description": "Win with Douglas Wilder as your VP.",
"cannotBeCheated": true
},
"The Showman": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/TheShowman",
"description": "Win with Lee Iacocca as your VP.",
"cannotBeCheated": true
},
"Matrix": {
"image": "https://file.garden/aaGBA-NNayasLE8D/matrix%20(1).png",
"description": "Take the Pill",
"cannotBeCheated": true
},
"New Hickory": {
"image": "https://file.garden/aaGBA-NNayasLE8D/640px-Tilden_or_blood_opt%20(1).jpg",
"description": "Deadlock the electoral college.",
"cannotBeCheated": true
},
"“Read My Lips”": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/TaxBreak",
"description": "Lose the U.S Taxpayer's Party Endorsement.",
"cannotBeCheated": true
},
"Genesis": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/Screenshot%202026-05-11%20150502.png",
"description": "Meet our maker.",
"cannotBeCheated": true
},
"Tricky": {
"image": "https://file.garden/ad7mzwx5M13uwHwL/PerotXNixon",
"description": "Get a letter from an old friend.",
"cannotBeCheated": true
},
"Paranoid": {
"image": "https://file.garden/aaGBA-NNayasLE8D/parinoid%20(1).jpg",
"description": "Win without compromising your personality.",
"cannotBeCheated": true
},
"Thanks A Lot": {
"image": "https://file.garden/aaGBA-NNayasLE8D/eua-rineyhalbylindasuescott-99_0%20(2)%20(1).png",
"description": "Use Riney’s ads after firing him.",
"cannotBeCheated": true
},
"Hey! I Paid For Those!": {
"image": "https://file.garden/aaGBA-NNayasLE8D/CBS%20(1).png",
"description": "Get stiffed by the news networks.",
"cannotBeCheated": true
},
}

// Tooltips Partially Taken from Duke and Tough as Texas
function addDynamicCSS() {
    const css = `
  .inner_window_question h3 .mytooltip{
      background-color: #E8D66D;
      border-bottom: 1px #2d2c3a;
  }

  .mytooltip {
      position: relative;
      display: inline-block;
      cursor: pointer;
      line-height: 0.9em;
      background-color: #E8D66D;
      border-bottom: 1px #2d2c3a;
  }

  .mytooltip .mytooltiptext {
      width: 240px;
      background-color: #E8D66D;
      text-align: center;
      border-radius: 6px;
      padding: 10px;
      position: absolute;
      z-index: 99;
      bottom: -1000%;
      left: 20%;
      margin-left: 60px;
      opacity: 0;
      transition: opacity 0.3s;
      border: 1px solid black;
      pointer-events: none;
      font-size: 13px !important;
      line-height: 1.5em !important;
      font-weight: normal !important;
      font-style: normal !important;
  }

  .mytooltip .mytooltiptext img {
      max-width: 240px;
      height: auto;
  }

  .mytooltip:hover .mytooltiptext {
      opacity: 1;
      transition-delay: 1;
  }


.mytooltip:hover .bubble {
opacity: 1;
transition-delay: 0.5s;
}
.bubble {
  width: 240px;
  background-color: #E8D66D;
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
}

.mytooltip:hover .bubble-bottom-left:before,
.mytooltip:hover .bubble-bottom-left:after {
opacity: 1;
}
    `;

    if (!document.getElementById('dynamic-tooltip-styles')) {
        const styleElem = document.createElement('style');
        styleElem.id = 'dynamic-tooltip-styles';
        styleElem.textContent = css;
        document.head.appendChild(styleElem);
    }
}

addDynamicCSS();

tooltipList = [
    { searchString: "supporters across the US", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/The%20Volunteers> Millions are willing to spend their weekend to get you on the ballot after a lifetime of bad leadership." },
    { searchString: "Larry King Live", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/LarryKingRFB> Can't take no for an answer." },
    { searchString: "my wife", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/yQFcOhG.png> Margot. She’s shy, but she’s more important to you than anything." },
    { searchString: "Margot", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/yQFcOhG.png> Your wife. She’s shy, but she’s more important to you than anything." },
    { searchString: "The media", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/The%20Media> Subjects you to a hazing process of wise-guy questions and bad press." },
    { searchString: "the media", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/The%20Media> Subjects you to a hazing process of wise-guy questions and bad press." },
    { searchString: "cops beat up a black perp", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Rodney%20King> The beating of Rodney King. When the four cops were acquitted, the LA riots started. 54 dead, 2,500 injured." },
    { searchString: "SNL", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/hbgVq8v.png> Dana Carvey plays you. Your advisors are mad at their sketches, but you find them hilarious." },
    { searchString: "Tom Luce", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/TomLuce> Trusted friend, personal attorney, and your campaign chairman." },
    { searchString: "your pledge", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Gay%20Rights%20Protests> You told ABC that to avoid controversy, you wouldn't allow gay people or adulterers in government." },
    { searchString: "North Vietnamese", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/unnamed.png> From 1969-1973, they plotted your assassination due to your work uncovering conditions in POW camps." },
    { searchString: "Jesse Jackson", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Jesse%20Jackson> Civil Rights Leader, former presidential candidate. Controls the Black vote." },
    { searchString: "loyalty pledges", explanationText: "You asked your electors to sign contracts promising to vote for you in the electoral college, just to be safe." },
    { searchString: "Hal Riney", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Hal%20Riney> Wrote the infamous ‘Morning in America’ ad. He also once spent $100,000 putting a goat on top of a mountain." },
    { searchString: "Murphy Martin", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Murphy%20Martin> A media consultant who reported on your efforts on the POW issue back in the day." },
    { searchString: "NAFTA", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/NAFTA%201> Will cause American companies to close their factories and move to Mexico for cheaper labor and less regulation." },
     { searchString: "Gore", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Gore> Pro-war, pro-NAFTA, tree-hugging nepotism baby." },
     { searchString: "poultry industry", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Arkansas%20Poultry>After 12 years of Clinton, chickens keep clucking and people keep plucking." },
     { searchString: "foreign lobbyists", explanationText: "The men with $1000 suits and alligator boots who lobby Congress and help elect free-trade candidates." },
     { searchString: "Senator Gore", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Gore> Pro-war, pro-NAFTA, tree-hugging nepotism baby." },
     { searchString: "Reagan", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Screenshot%202026-08-10%20185210.png> You thought he was a good president, until you saw him repeat a cue card twice when you met." },
     { searchString: "Buchanan", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Buchanan> You offered him a place in the campaign. He gave that up for a prime time speech." },
      { searchString: "Pat Buchanan", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Buchanan> You offered him a place in the campaign. He gave that up for a prime time speech." },
      { searchString: "James Squires", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Squires> Campaign press spokesman. He shares your contempt for the media." },
      { searchString: "NAACP", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/NAACP> Jesse Jackson Fanclub." },
      { searchString: "Jordan", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Jordan> Co-Campaign Manager. Former Chief of Staff to Jimmy Carter. Gives bad advice." },
      { searchString: "Orson", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Orson> Former POW, your friend, and your new chief advisor. He's a loyal soldier." },
      { searchString: "Orson Swindle", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Orson> Former POW, your friend, and your new chief advisor. He's a loyal soldier." },
      { searchString: "Rollins", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Ed%20Rollins> Co-Campaign Manager.  Reagan’s 1984 Campaign Director. You’re certain he’s a spy for Bush." },
      { searchString: "Ed Rollins", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Rollins> Bush's spy sent to infiltrate and derail your campaign." },
      { searchString: "Scott Barnes", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Scott%20Barnes> Mystery Box. Claims to be an undercover CIA Agent and discovered hundreds of missing POWs." },
      { searchString: "Barnes", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Scott%20Barnes> Mystery Box. Claims to have been an undercover CIA Agent and discovered hundreds of missing POWs." },
      { searchString: "Ms. Flowers", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Screenshot%202026-04-26%20000440.png> Claims to have had a 12-year affair with Clinton. Secretly recorded conversations with him." },
      { searchString: "father’s illness", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Father.png> You tried to leave the Navy early. Then Dad died, and you stayed another two years to grieve alone at sea." },
      { searchString: "John P. White", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/White> An economist from the Carter Administration. You hired him to write your deficit plan." },
      { searchString: "White deficit plan", explanationText: "Would balance the budget in 5 years by raising taxes on the rich, increasing the gas tax, and cutting federal spending across the board, especially to welfare and the military. It also admits this would slow economic recovery." },
      { searchString: "national debt", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/National%20Debt%201> The crazy aunt in the basement that politicians don’t like talking about." },
      { searchString: "balance the budget", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Balance%20the%20budget> Your top priority." },
      { searchString: "healthcare", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Healthcare%201> We spend the most, yet we’re dead last." },
      { searchString: "United We Stand", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Book.png> 118 pages of you discussing your plan for America. It comes with a leaflet asking for donations." },
      { searchString: "John Anderson", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Anderson.png> Independent candidate for President in 1980. Got 6.6% of the vote." },
      { searchString: "Hagelin", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Hagelin> Harvard-trained scientist with a PHD in Physics. He also thinks meditating will cause world peace." },
      { searchString: "U.S Taxpayer's Party",explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Tax.png> A splinter group of Republicans mad that Bush broke his promise and raised taxes." },
      { searchString: "A Connecticut Party", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/A%20Conneticut%20Party> Formed in 1990, it starts with 'A' so it's at the top of the ballot." },
       { searchString: "no expense for the convention", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Convention.png> There’ll be five stadiums so that anybody from around the US can attend their local Perot Convention." },
       { searchString: "Jack Gargan", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Gargan> Started the T.H.R.O. movement, which drafted you into the race. He has no influence over your decisions." },
       { searchString: "John Jay Hooker", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Hooker> Perennial candidate. He wanted you to run so badly that he convinced Larry King to ask you." },
       { searchString: "Quayle", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Dan%20Quayle> He can't spell, but he can attack." },
       { searchString: "Vice President Quayle", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Dan%20Quayle> He can't spell, but he can attack." },
       { searchString: "POW/MIA", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/POW.png> After Vietnam, thousands of soldiers remained missing. You believe they’re still alive but imprisoned." },
       { searchString: "Nguyet Thi O'Rourke", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Affair.png> Vietnamese Immigrant. All you know is: if you have a photo of them together, so does the Viet Cong." },
       { searchString: "Armitage", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Armitage> You think he’s the center of a government cover-up involving POWs and drug-running in Laos." },
       { searchString: "Hurricane Andrew", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Hurricane%20Andrew> 65 confirmed dead and a million evacuated. $27.3 billion in damages." },
       { searchString: "United We Stand America", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/United.png> Citizen Action Organization opposed to NAFTA. Basically your fan club." },
       { searchString: "Graphs and ability", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Graphs.png> Giving information to voters in plain talk with graphs you made yourself." },
       { searchString: "infomercial", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Graphs.png> Giving information to voters in plain talk with graphs you made yourself." },
       { searchString: "Desert Storm", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Desert.png> Iraq invaded Kuwait, so we kicked Iraq out in an attempt to start a new cold war." },
       { searchString: "Kissinger", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Henery.png> For some reason, whenever you briefed them on your findings they’d ask about campaign contributions." },
       { searchString: "intercontinental missiles", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Intercontinental%20Missile> The type that can reach the US from halfway across the world." },
       { searchString: "Iran-Contra", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Iran.png> Reagan and Bush sold weapons to Iran in exchange for hostages being freed, and used the money raised to fund pro-American drug dealers in Nicaragua." },
       { searchString: "Talking with David Frost", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/Frost.png> Everyone else was going on his show, so you figured you should too." },
       { searchString: "George Shultz", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/George%20Shultz> Former Secretary of State under Reagan. Also apparently a world-class bed-wetter." },
       { searchString: "Al Sharpton", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Sharpton> Wannabe Jesse Jackson." },
       { searchString: "Bernie Sanders", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Sanders> The establishment's token Independent." },
       { searchString: "Patsy Cline’s “Crazy”", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Crazy> Bush and Clinton kept saying you were crazy, so you made that your campaign theme song." },
       { searchString: "adventure in Iran", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Adventure%20in%20Iran> It's a long story, but you saved 2 people. They made a book and movie about it. <i>On Wings of Eagles</i>." },
       { searchString: "Electronic Townhalls", explanationText: "An idea of yours. Whenever you wanted to discuss an issue with the people, you'd hold a nationally televised infomercial. Like the State of the Union but more often." },
       { searchString: "Caspar Weinberger", explanationText: "<img src=https://file.garden/aaGBA-NNayasLE8D/pres_pardon_weinberger.jpg> Under indictment and facing jail time for lying to Congress about Iran-Contra." },
       { searchString: "Disshílahche Akbilíikkilee", explanationText: "You found out later that it means 'Dancing Clown'" },
       { searchString: "subcontractor", explanationText: "Thanks to the Medicare contract, EDS went from a  mediocore start-up to a massive company with exorbitant profit." },
       { searchString: "Washington D.C.", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Washington%20D.C> A city of soundbites, shell games, handlers and stuntmen who talk but never accomplish anything." },
       { searchString: "Medicare and Medicaid", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Medicare%20and%20Medicaid%20Redux> Runaway spending." },
       { searchString: "Russ Monroe", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Russ%20Monroe> Your tax accountant and the campaign's Regional Field Coordinator." },
       { searchString: "foreign aid", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Military%20Spending%20RFB> We drain our treasury to defend them." },
       { searchString: "domestic spending", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Domestic%20Spending%202> We have more people and more land, yet spend less money building the future." },
       { searchString: "S&L Crisis", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/S%26L%20Crisis> Lobbyists convinced Congress and regulators to ignore the issue for years. Then the day after the 1988 Election, they revealed the crisis cost taxpayers hundreds of billions." },
       { searchString: "A lot of people were hurt", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/A%20lot%20of%20people%20were%20hurt> You never dreamed people would feel as angry and betrayed as they were." },
       { searchString: "William French Smith", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/William%20French%20Smith> You saw his name on a list at one point." },
       { searchString: "died two years ago", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/dead%20for%20two%20years.> R.I.P William French Smith.<br> Also R.I.P your campaign." },
       { searchString: "Senator Chuck Robb", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/ChuckRobb> Accused of having an affair and attending parties where cocaine was used. Wilder's on-again, off-again rival." },
       { searchString: "they leaked it", explanationText: "The 1988 recording showed Wilder declaring that the rumors were the end of Robb's political career and bragging about pushing reporters to cover the story. Robb's aides leaked the recording in 1991 to distract from the Senator's scandals and make it look like Wilder was out to get Robb." },
       { searchString: "Alphonse and Gaston", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Alphonse%20and%20Gaston> Comic strip about two polite Frenchmen both insisting the other go first." },
       { searchString: "Chrysler", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Chrysler> America's favorite car company. Much better than General Motors." },
       { searchString: "public education", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Education> Putting more money in the same system gets the same results." },
       { searchString: "crack babies", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/Crackbaby> Emotionally and genetically damaged due to drug use during the pregnancy." },
       { searchString: "intra-district choice", explanationText: "Form of school choice where parents can choose which school in their district their children will attend." },
       { searchString: "wouldn't shave his beard", explanationText: "Just because a federal judge and the EEOC said you discriminated against him doesn't mean its true." },
       { searchString: "threw up on", explanationText: "<img src=https://file.garden/ad7mzwx5M13uwHwL/BushJapan> \"If you had to eat raw fish, and sit across from Lee Iacocca, you'd throw up too.\"<br>~ Johnny Carson" },
       

];

//#startcode
quotes = ["“If you see a snake, just kill it. Don’t appoint a committee on snakes.” ~ Ross Perot", "“If someone as blessed as I am is not willing to clean out the barn, who will?” ~ Ross Perot", "“War has rules, mud wrestling has rules - politics has no rules.” ~ Ross Perot", "“In plain Texas talk, it's 'do the right thing.” ~ Ross Perot", "“We're the owners of this country. We don't act like the owners.” ~ Ross Perot", "“I never had a single conversation about politics with Ross Perot in my life; still haven't.” ~ James Stockdale", "“I'm not playing Lawrence Welk music tonight.” ~ Ross Perot", "“Who am I?  Why am I here?” - James Stockdale", "“The ’92 presidential race was defined by Ross Perot.” - Eileen Baumgartner", "“I hold it that a little rebellion now and then is a good thing.” - Thomas Jefferson"]

customquote = quotes[Math.floor((Math.random() * quotes.length))]

corrr=`\n<h2>THE CAMPAIGN TRAIL</h2><font id='wittyquote' size='4' color='white'><em>`+customquote+`</em></font>`
const customStyling = document.createElement("style");

HistHexcolour=["#0B1D47","#821D36","#B8AA60","#3F5F4F"]; HistName=[" Bill Clinton"," George Bush"," Ross Perot"," The Others"]; HistEV=[370,168,0,0]; HistPV=["44,909,889","39,104,545","19,742,267","669,958"]; HistPVP=["43.0%","37.5%","18.9%","0.6%"];

//#endcode

// Music player
class Song {
  constructor(title, artist, coverLink, audioOrYouTube) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;

    // detect and parse YouTube IDs, otherwise treat as a standard audio link
    const ytMatch = audioOrYouTube?.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([\w-]{11})/
    );

    if (ytMatch) {
      this.youtubeId = ytMatch[1];
      this.audioLink = null;
    } else {
      this.youtubeId = null;
      this.audioLink = audioOrYouTube || null;
    }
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
  addSong(song) {
    this.songs.push(song);
  }
  getCurrentSong() {
    return this.songs[this.currentSongIndex];
  }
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

let playlist = null;
let isRepeat = false;

let ytApiReady = false;
let ytPlayer = null;
let ytPlayerReady = false;
let ytProgressTimer = null;
let ytAutoAdvancing = false;

// assets
const SVG_PREV = `<svg viewBox="0 0 32 28" width="22" height="22" fill="currentColor" style="transform: scaleX(-1);"><path d="M18.14 20.68c.365 0 .672-.107 1.038-.323l8.508-4.997c.623-.365.938-.814.938-1.37 0-.564-.307-.988-.938-1.361l-8.508-4.997c-.366-.216-.68-.324-1.046-.324-.73 0-1.337.556-1.337 1.569v4.773c-.108-.399-.406-.73-.904-1.021L7.382 7.632c-.357-.216-.672-.324-1.037-.324-.73 0-1.345.556-1.345 1.569v10.235c0 1.013.614 1.569 1.345 1.569.365 0 .68-.108 1.037-.324l8.509-4.997c.49-.29.796-.631.904-1.038v4.79c0 1.013.615 1.569 1.345 1.569z"/></svg>`;
const SVG_NEXT = `<svg viewBox="0 0 32 28" width="22" height="22" fill="currentColor"><path d="M18.14 20.68c.365 0 .672-.107 1.038-.323l8.508-4.997c.623-.365.938-.814.938-1.37 0-.564-.307-.988-.938-1.361l-8.508-4.997c-.366-.216-.68-.324-1.046-.324-.73 0-1.337.556-1.337 1.569v4.773c-.108-.399-.406-.73-.904-1.021L7.382 7.632c-.357-.216-.672-.324-1.037-.324-.73 0-1.345.556-1.345 1.569v10.235c0 1.013.614 1.569 1.345 1.569.365 0 .68-.108 1.037-.324l8.509-4.997c.49-.29.796-.631.904-1.038v4.79c0 1.013.615 1.569 1.345 1.569z"/></svg>`;
const SVG_PLAY = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const SVG_PAUSE = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
const SVG_REPEAT = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>`;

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

const defaultSongs = [
  ["Life is a Highway", "Tom Cochrane", "https://file.garden/aaGBA-NNayasLE8D/tom.png", "https://audio.jukehost.co.uk/019fbfe6-1051-7138-84c6-b4b100863573"],
  ["Losing my Religion", "R.E.M", "https://file.garden/aaGBA-NNayasLE8D/vlOdhiu.jpeg", "https://audio.jukehost.co.uk/BMKNeb37K613H04f10FzDlWquhYTj9CR"],
  ["Rodeo", "Garth Brooks", "https://file.garden/aaGBA-NNayasLE8D/rodeo.png", "https://audio.jukehost.co.uk/019fbfeb-f28f-7150-8169-fc4762e85e75"],
  ["Into The Great Wide Open", "Tom Petty", "https://file.garden/aaGBA-NNayasLE8D/unnamed%20(1).png", "https://audio.jukehost.co.uk/019fbfee-189d-71fc-84d4-be8df808a021"],
  ["Walkin'", "Cleve Francis", "https://file.garden/aaGBA-NNayasLE8D/Walkin'.png", "https://audio.jukehost.co.uk/019fbfef-95cd-70c3-a9da-f5e5cba2fd5c"],
  ["Mystery of Life", "Johnny Cash", "https://file.garden/aaGBA-NNayasLE8D/unnamed%20(2).png", "https://audio.jukehost.co.uk/019fbff3-aeeb-72e3-91a0-d48e0f3b4037"],
  ["Hope of Deliverance", "Paul McCartney", "https://file.garden/aaGBA-NNayasLE8D/hope.png", "https://audio.jukehost.co.uk/019fc110-351d-71d4-ba62-28e26092cd10"]
];

function isYouTubeSong(song) {
  return !!song?.getYouTubeId?.();
}

function getScaledVolume(volumeStep) {
  const normalized = volumeStep / 9;
  return Math.pow(normalized, 3);
}

function formatTime(seconds) {
  if (!seconds || isNaN(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updateTimeDisplays() {
  const timeEl = document.getElementById("time-display");
  const totalEl = document.getElementById("total-display");
  if (timeEl) timeEl.textContent = formatTime(backendGetCurrentTime());
  if (totalEl) totalEl.textContent = formatTime(backendGetDuration());
}

function setPlayPauseUI(isPaused) {
  const btn = document.getElementById("playPauseButton");
  if (btn) btn.innerHTML = isPaused ? SVG_PLAY : SVG_PAUSE;
}

function updateRepeatUI() {
  const repeatBtn = document.getElementById("repeatButton");
  if (!repeatBtn) return;
  if (isRepeat) {
    repeatBtn.classList.add("active");
  } else {
    repeatBtn.classList.remove("active");
  }
}

function stopYTProgressPump() {
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
}

function startYTProgressPump(progressBar) {
  stopYTProgressPump();
  ytProgressTimer = setInterval(() => {
    if (!progressBar) return;
    const duration = backendGetDuration();
    const current = backendGetCurrentTime();
    const progress = duration > 0 ? (current / duration) * 100 : 0;
    progressBar.value = progress;
    progressBar.style.background =
      `linear-gradient(to right, #38f2d5 ${progress}%, #0d2b27 ${progress}%)`;
    updateTimeDisplays();
  }, 250);
}

function syncYTVolumeFromSlider() {
  const volumeSlider = document.getElementById("volumeSlider");
  if (!volumeSlider || !ytPlayer) return;

  const volumeStep = parseInt(volumeSlider.value, 10);
  const scaled = getScaledVolume(volumeStep);

  ytPlayer.setVolume(Math.round(scaled * 100));
  if (scaled === 0) ytPlayer.mute();
  else ytPlayer.unMute();
}

function ensureYTPlayer(onReady) {
  const createPlayer = () => {
    if (ytPlayer) {
      onReady?.();
      return;
    }

    const holder = document.getElementById("ytplayer") || (() => {
      const el = document.createElement("div");
      el.id = "ytplayer";
      el.style.width = "0px";
      el.style.height = "0px";
      el.style.position = "absolute";
      el.style.overflow = "hidden";
      el.style.pointerEvents = "none";
      document.body.appendChild(el);
      return el;
    })();

    ytPlayer = new YT.Player(holder, {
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
        onReady: () => {
          ytPlayerReady = true;
          syncYTVolumeFromSlider();
          onReady?.();
        },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED) {
            ytAutoAdvancing = true;
            window._spotifyOnYTEnded?.();
          }
          if (e.data === YT.PlayerState.PLAYING && ytAutoAdvancing) {
            syncYTVolumeFromSlider();
            ytAutoAdvancing = false;
          }
        }
      }
    });
  };

  if (!ytApiReady || !window.YT || !window.YT.Player) {
    const timer = setInterval(() => {
      if (ytApiReady && window.YT && window.YT.Player) {
        clearInterval(timer);
        createPlayer();
      }
    }, 50);
  } else {
    createPlayer();
  }
}

function backendSetSrcAndLoad(song, audio, progressBar) {
  if (!song) return;

  if (isYouTubeSong(song)) {
    ensureYTPlayer(() => {
      const id = song.getYouTubeId();
      if (ytAutoAdvancing) {
        try { ytPlayer.mute(); } catch (e) {}
        ytPlayer?.loadVideoById?.(id);
      } else {
        ytPlayer?.loadVideoById?.(id);
        syncYTVolumeFromSlider();
      }
      if (progressBar) startYTProgressPump(progressBar);
    });

    audio.pause();
    audio.src = "";
    audio.load();
  } else {
    stopYTProgressPump();
    if (ytPlayer) ytPlayer.stopVideo?.();
    audio.src = song.getAudioLink() || "";
    audio.load();
  }
}

function backendPlay(audio) {
  const song = playlist?.getCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    ensureYTPlayer(() => {
      ytPlayer?.playVideo?.();
    });
  } else {
    audio.play().catch(e => console.log("Direct playback deferred for user interaction.", e));
  }
  setPlayPauseUI(false);
}

function backendPause(audio) {
  const song = playlist?.getCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    ytPlayer?.pauseVideo?.();
  } else {
    audio.pause();
  }
  setPlayPauseUI(true);
}

function backendSetVolume(audio, volume) {
  audio.volume = volume;
  const song = playlist?.getCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    ytPlayer.setVolume(Math.round(volume * 100));
    if (volume === 0) ytPlayer.mute();
    else ytPlayer.unMute();
  }
}

function backendGetCurrentTime() {
  const song = playlist?.getCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    return ytPlayer.getCurrentTime?.() || 0;
  }
  const audio = document.getElementById("audio");
  return audio ? audio.currentTime || 0 : 0;
}

function backendGetDuration() {
  const song = playlist?.getCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    return ytPlayer.getDuration?.() || 0;
  }
  const audio = document.getElementById("audio");
  return audio ? audio.duration || 0 : 0;
}

function backendSeekTo(seconds) {
  const song = playlist?.getCurrentSong();
  const audio = document.getElementById("audio");
  if (isYouTubeSong(song) && ytPlayer) {
    ytPlayer.seekTo(seconds, true);
  } else if (audio && audio.duration > 0) {
    audio.currentTime = seconds;
  }
}

function updateUI(activePlaylist) {
  const currentSong = activePlaylist.getCurrentSong();
  const player = document.getElementById("player");
  if (!player || !currentSong) return;

  player.querySelector("#cover").src = currentSong.getCoverLink() || "";
  player.querySelector("#title").textContent = currentSong.getTitle();
  player.querySelector("#artist").textContent = currentSong.getArtist();
  updateTimeDisplays();
}
window.updateUI = updateUI;

function changePlaylist(newPlaylist) {
  const currentSong = playlist?.getCurrentSong();
  const nextSong = newPlaylist?.getCurrentSong();

  // check if the song is already loaded/playing
  const isSameSong = currentSong && nextSong && (
    (nextSong.audioLink && currentSong.audioLink === nextSong.audioLink) ||
    (nextSong.youtubeId && currentSong.youtubeId === nextSong.youtubeId) ||
    (nextSong.title === currentSong.title && nextSong.artist === currentSong.artist)
  );

  playlist = newPlaylist;
  updateUI(playlist);

  // if the same track is already active, don't restart or reload it
  if (isSameSong) {
    return;
  }

  if (playlist) {
    playlist.currentSongIndex = 0;
  }

  const audio = document.getElementById("audio");
  const progressBar = document.getElementById("progress-bar");

  if (audio && progressBar && playlist?.getCurrentSong()) {
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
    backendPlay(audio);
  }
}
window.changePlaylist = changePlaylist;

function setupMusicPlayer() {
  const gameWindow = document.getElementById("game_window");
  if (!gameWindow) return;
  if (document.getElementById("player")) return;

  isRepeat = localStorage.getItem("RFB_repeat_mode") === "true";
  const savedVolume = localStorage.getItem("RFB_musRFB_volume");
  const initialVolume = savedVolume !== null ? parseInt(savedVolume, 10) : 1;

  playlist = new Playlist();
  defaultSongs.forEach(songData => {
    playlist.addSong(new Song(songData[0], songData[1], songData[2], songData[3]));
  });
  playlist.currentSongIndex = 0;

  const fontImport = document.createElement("link");
  fontImport.rel = "stylesheet";
  fontImport.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@800;900&family=VT323&display=swap";
  document.head.appendChild(fontImport);

  const style = document.createElement("style");
  style.textContent = `
    #player {
      display: flex;
      flex-direction: row;
      height: 191px;
      width: 100%;
      background: #232427;
      border: 3px solid #111;
      box-shadow: 0 4px 15px rgba(0,0,0,0.6);
      font-family: 'VT323', monospace;
      box-sizing: border-box;
      user-select: none;
      overflow: hidden;
    }

    #display-box-left {
      width: 191px;
      height: 191px;
      flex-shrink: 0;
      background: #000;
      border-right: 2px solid #111;
    }
    #cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    #center-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: #18191c;
      padding: 6px;
      box-sizing: border-box;
      justify-content: space-between;
    }

    #lcd-screen {
      background: #02070a;
      border: 3px inset #10161b;
      border-radius: 4px;
      padding: 6px 12px;
      box-shadow: inset 0 0 10px rgba(0,0,0,0.9);
      color: #38f2d5;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 112px;
      box-sizing: border-box;
    }

    .lcd-header {
      display: flex;
      justify-content: space-between;
      font-size: 15px;
      letter-spacing: 2px;
      color: #38f2d5;
      text-shadow: 0 0 4px rgba(56, 242, 213, 0.7);
    }
    .lcd-header-track { flex: 2.2; text-align: left; }
    .lcd-header-time { flex: 1; text-align: center; }
    .lcd-header-total { flex: 1; text-align: right; }

    .lcd-body {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-top: 1px;
    }
    .lcd-song-info {
      flex: 2.2;
      overflow: hidden;
      padding-right: 6px;
    }
    #title {
      font-size: 21px;
      line-height: 1.0;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-transform: uppercase;
      text-shadow: 0 0 5px rgba(56, 242, 213, 0.9);
      font-weight: normal;
    }
    #artist {
      font-size: 17px;
      margin: 2px 0 0 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-transform: uppercase;
      opacity: 0.9;
      text-shadow: 0 0 4px rgba(56, 242, 213, 0.6);
    }

    #time-display {
      flex: 1;
      text-align: center;
      font-size: 26px;
      line-height: 1;
      text-shadow: 0 0 6px rgba(56, 242, 213, 0.9);
    }
    #total-display {
      flex: 1;
      text-align: right;
      font-size: 26px;
      line-height: 1;
      text-shadow: 0 0 6px rgba(56, 242, 213, 0.9);
    }

    .lcd-controls-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 4px;
    }
    #progress-bar {
      flex: 1;
      appearance: none;
      height: 6px;
      background: #0b221e;
      border: 1px solid #1c524b;
      border-radius: 3px;
      outline: none;
      cursor: pointer;
    }
    #progress-bar::-webkit-slider-thumb {
      appearance: none;
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: #555;
      border: 1px solid #222;
      box-shadow: 0 0 3px #000;
      cursor: pointer;
    }
    #progress-bar::-moz-range-thumb {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: #555;
      border: 1px solid #222;
      box-shadow: 0 0 3px #000;
      cursor: pointer;
    }

    .lcd-signal-icon {
      font-size: 11px;
      color: #38f2d5;
      opacity: 0.8;
      white-space: nowrap;
    }

    #controls-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      height: 58px;
      padding: 0 4px;
    }

    .retro-btn {
      background: linear-gradient(180deg, #38393c 0%, #1a1b1d 100%);
      border: 2px solid #0a0b0c;
      border-radius: 6px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.6), 0 3px 4px rgba(0,0,0,0.8);
      color: #ffffff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 46px;
      transition: all 0.05s ease;
      user-select: none;
    }
    .retro-btn:active {
      transform: translateY(2px);
      box-shadow: inset 0 1px 3px rgba(0,0,0,0.9);
      background: linear-gradient(180deg, #18191b 0%, #292a2c 100%);
    }

    #prevButton { flex: 1.2; }
    #playPauseButton { flex: 1.8; }
    #nextButton { flex: 1.2; }
    #repeatButton { flex: 0.9; color: #888; }

    #repeatButton.active {
      color: #38f2d5;
      border-color: #1c524b;
      box-shadow: inset 0 0 6px rgba(56, 242, 213, 0.4), 0 0 6px rgba(56, 242, 213, 0.3);
    }

    #volume-container {
      width: 75px;
      height: 191px;
      background: #1a1b1d;
      border-left: 2px solid #1c1c1c;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 8px 0 14px 0;
      box-sizing: border-box;
      flex-shrink: 0;
    }
    .volume-label {
      color: #ffffff;
      font-family: 'Orbitron', sans-serif;
      font-weight: 900;
      font-size: 11px;
      letter-spacing: 2px;
      text-shadow: 0 1px 3px rgba(0,0,0,0.9);
      margin-bottom: 2px;
      text-transform: uppercase;
    }
    #volume-slider-container {
      height: 140px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    #volumeSlider {
      appearance: none;
      transform: rotate(-90deg);
      width: 120px;
      height: 6px;
      background: #38393c;
      border: 1px solid #555;
      border-radius: 3px;
      outline: none;
      cursor: pointer;
    }
    #volumeSlider::-webkit-slider-thumb {
      appearance: none;
      width: 22px;
      height: 14px;
      background: #ffffff;
      border: 2px solid #888;
      border-radius: 2px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.6), inset 0 1px 0 #fff;
      cursor: pointer;
    }
    #volumeSlider::-moz-range-thumb {
      width: 22px;
      height: 14px;
      background: #ffffff;
      border: 2px solid #888;
      border-radius: 2px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.6), inset 0 1px 0 #fff;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const playerContainer = document.createElement("div");
  playerContainer.id = "player";
  playerContainer.innerHTML = `
    <div id="display-box-left">
      <img id="cover" src="" alt="Album Cover">
    </div>
    <div id="center-section">
      <div id="lcd-screen">
        <div class="lcd-header">
          <span class="lcd-header-track">TRACK</span>
          <span class="lcd-header-time">TIME</span>
          <span class="lcd-header-total">TOTAL</span>
        </div>
        <div class="lcd-body">
          <div class="lcd-song-info">
            <div id="title">TITLE</div>
            <div id="artist">ARTIST</div>
          </div>
          <div id="time-display">0:00</div>
          <div id="total-display">0:00</div>
        </div>
        <div class="lcd-controls-row">
          <input type="range" id="progress-bar" min="0" max="100" value="0" step="0.1">
          <span class="lcd-signal-icon">..▲</span>
        </div>
      </div>
      <div id="controls-container">
        <button id="prevButton" class="retro-btn" title="Previous">${SVG_PREV}</button>
        <button id="playPauseButton" class="retro-btn" title="Play/Pause">${SVG_PAUSE}</button>
        <button id="nextButton" class="retro-btn" title="Next">${SVG_NEXT}</button>
        <button id="repeatButton" class="retro-btn" title="Repeat">${SVG_REPEAT}</button>
      </div>
    </div>
    <div id="volume-container">
      <div class="volume-label">VOLUME</div>
      <div id="volume-slider-container">
        <input type="range" id="volumeSlider" min="0" max="9" step="1">
      </div>
    </div>
  `;

  gameWindow.insertAdjacentElement("afterend", playerContainer);

  const playPauseButton = document.getElementById("playPauseButton");
  const prevButton = document.getElementById("prevButton");
  const nextButton = document.getElementById("nextButton");
  const repeatButton = document.getElementById("repeatButton");
  const progressBar = document.getElementById("progress-bar");
  const volumeSlider = document.getElementById("volumeSlider");

  const audio = document.createElement("audio");
  audio.id = "audio";
  document.body.appendChild(audio);

  volumeSlider.value = initialVolume;
  audio.volume = getScaledVolume(initialVolume);

  updateRepeatUI();

  window._spotifyOnYTEnded = function () {
    if (isRepeat) {
      backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
      backendPlay(audio);
    } else {
      playlist.playNext();
      updateUI(playlist);
      backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
      backendPlay(audio);
    }
  };

  audio.addEventListener("timeupdate", () => {
    const duration = backendGetDuration();
    const current = backendGetCurrentTime();
    const progress = duration > 0 ? (current / duration) * 100 : 0;
    progressBar.value = progress;
    progressBar.style.background = `linear-gradient(to right, #38f2d5 ${progress}%, #0b221e ${progress}%)`;
    updateTimeDisplays();
  });

  audio.addEventListener("ended", () => {
    window._spotifyOnYTEnded();
  });

  progressBar.addEventListener("input", () => {
    const duration = backendGetDuration();
    const seekTime = (progressBar.value / 100) * duration;
    backendSeekTo(seekTime);
  });

  volumeSlider.addEventListener("input", () => {
    const volumeStep = parseInt(volumeSlider.value, 10);
    const scaled = getScaledVolume(volumeStep);
    backendSetVolume(audio, scaled);
    localStorage.setItem("RFB_musRFB_volume", volumeStep);
  });

  playPauseButton.addEventListener("click", () => {
    const song = playlist.getCurrentSong();
    let isPaused = true;

    if (isYouTubeSong(song)) {
      const state = ytPlayer?.getPlayerState?.();
      isPaused = !(state === YT.PlayerState.PLAYING);
    } else {
      isPaused = audio.paused;
    }

    if (isPaused) {
      backendPlay(audio);
    } else {
      backendPause(audio);
    }
  });

  prevButton.addEventListener("click", () => {
    playlist.playPrevious();
    updateUI(playlist);
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
    backendPlay(audio);
  });

  nextButton.addEventListener("click", () => {
    playlist.playNext();
    updateUI(playlist);
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
    backendPlay(audio);
  });

  repeatButton.addEventListener("click", () => {
    isRepeat = !isRepeat;
    updateRepeatUI();
    localStorage.setItem("RFB_repeat_mode", isRepeat);
  });

  updateUI(playlist);
  backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
  backendPlay(audio);
}

setupMusicPlayer();

campaignTrail_temp.modBoxTheme = {
    "header_color": "#0B1D47",
    "header_text_color": "#ffffff",
    "description_background_color": "#fff",
    "description_text_color": "#111827",
    "main_color": "#821D36",
    "secondary_color": "#E8D66D",
    "ui_text_color": "#000",
    "site_title": "",
    "site_image_url": ""
};

//#endcode