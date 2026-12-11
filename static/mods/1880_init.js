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


campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 5,
        "fields": {
            "year": 1896,
            "summary": "<p>Following the hotly contested election of 1876, both parties hope to leave it behind as the 1880 election seems just as contested - as President Hayes stays true to his word and declines a second term. The issues of tariffs, immigration, and civil service reform dominate discussion.\n</p><p><ul><li> The Republicans, split between reformists and spoilsmen, have nominated a dark horse named James Garfield after a long convention.\n</p><p><ul><li> Winfield Scott Hancock is the Democratic nominee; renowned for his wartime service but lacking in political experience. Democrats hope a popular figure can overcome 20 years of Republican rule. </p>",
            "image_url": "https://file.garden/aXK3gLDTlFOQKNZm/1880.png?v=1791582083174",
            "winning_electoral_vote_number": 185,
            "advisor_url": "https://file.garden/aXK3gLDTlFOQKNZm/Jewel-Barnum?v=1796447229877",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">General Resources</h4>  <a href=\"http://www.uselectionatlas.org/RESULTS/national.php?f=0&year=1896\" target=\"_blank\">Final 1896 Results</a> <br> <a href=\"http://projects.vassar.edu/1896/1896home.html\" target=\"_blank\">1896 Election -- Overview and Political Cartoons</a> <br>  <h4>By the Candidates</h4>  William Jennings Bryan - <a href=\"http://books.google.com/books/about/The_first_battle.html?id=9k4TAAAAYAAJ\" target=\"_blank\">The First Battle: A story of the campaign of 1896</a> <br>  William Jennings Bryan - <a href=\"http://www.youtube.com/watch?v=Ydrq2-j92cU\" target=\"_blank\">\"Cross of Gold\" speech</a> <br>  William McKinley - <a href=\"http://www.youtube.com/watch?v=m6ZUneyU7Vo\" target=\"_blank\">\"Front Porch\" speech</a> <br>  <h4>The Panic of 1893</h4> <a href=\"http://www.youtube.com/watch?v=Qu_b6N-G1Os\" target=\"_blank\">The Panic of 1893 with Lawrence Reed</a> (video) <br> <a href=\"http://eh.net/encyclopedia/article/Whitten.panic.1893\" target=\"_blank\">The Depression of 1893</a>  <h4>Misceallany</h4> <a href=\"http://www.oyez.org/cases/1851-1900/1895/1895_210/\" target=\"_blank\">Plessy v. Ferguson</a> <br> <a href=\"http://www.stfrancis.edu/content/ba/ghkickul/stuwebs/btopics/works/PullmanStrike.htm\" target=\"_blank\">Pullman Strike of 1894</a> <br> <a href=\"http://en.wikipedia.org/wiki/Wilson%E2%80%93Gorman_Tariff_Act\" target=\"_blank\">Wilson-Gorman Tariff</a> <br> <a href=\"http://prosperityuk.com/2001/01/a-wonderful-wizard-of-oz-a-monetary-reform-parable/\" target=\"_blank\">The Wonderful Wizard of Oz - A Monetary Reform Parable</a>",
            "has_visits": 0,
            "no_electoral_majority_image": "https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930",
            "creator": "Big Taco",
            "is_historical": true,
            "display_year": "1880",
            "recommended_reading_enabled": true
        }
    }
]


campaignTrail_temp.temp_election_list = [
    {
        "id": 5,
        "year": 1896,
        "is_premium": 0,
        "display_year": "1880"
    }
]


campaignTrail_temp.credits = "TacoMakesThings and General_Rise8708"


campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 20,
        "fields": {
            "first_name": "James A.",
            "last_name": "Garfield",
            "election": 5,
            "party": "Republican",
            "state": "Ohio",
            "priority": 1,
            "description": "<p>James Garfield is a Representative from Ohio's 19th. A Civil War veteran and former Radical Republican, Garfield entered the Republican convention as a virtually unknown name - he entered supporting Senator Sherman. After 19 rounds of balloting, Garfield was selected, as he is virtually unknown outside of his home state, he will need to build up his personal image throughout the campaign.\n<br><br>\nGarfield's party is divided between the Stalwart and Half Breed factions, each with different views on civil service and patronage. Garfield typically aligns with the latter; to win, he must remain non-committal and unite the party on popular Republican issues, such as support for high tariffs. He also must distance himself from his past scandals, namely, supposed involvement in Credit Mobilier. </p>",
            "color_hex": "#de5b5b",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://file.garden/aXK3gLDTlFOQKNZm/garfield1880?v=1796449560974",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1896 election.</h3><p>In spite of a real scare from Mr. Bryan, you have done your part to preserve good order in the United States.</p><p>None of that changes the fact that the country is facing a depression with millions out of work. Are you the man to lead the nation back into greatness?</p><p>Your first order of business will be tariff increases to stimulate industry, as well as a new commitment to the gold standard.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1896 election.</h3><p>The titans of American industry were counting on you to put down this nonsense idea of free silver, and to protect them from the other whims of the populist Democrats. Your defeat will go down as one of the most ignominious in the history of American politics.</p><p>Bryan's victory stings all the more because after the inept Cleveland Administration, this election shouldn't have been close. Needless to say, your political career is over.</p>",
            "no_electoral_majority_message": "<h3>Wow! You have won a true nail-biter.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Fortunately for you, the majority of U.S. states have Republican controlled congressional delegations, and they will cast their votes for you accordingly.</p><p>The important thing is that you won. Go about implementing your agenda accordingly, and pay no attention to Democrats and agitators who call for 'compromise' and 'conciliation'.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 21,
        "fields": {
            "first_name": "Winfield Scott",
            "last_name": "Hancock",
            "election": 5,
            "party": "Democrat",
            "state": "Pennsylvania",
            "priority": 2,
            "description": "<p> Winfield Scott Hancock is a famous Union general, and a career long military man, going back to the Mexican War. He was catapulted to national prominence with his command at the Battle of Gettysburg, earning wide praise and popularity. After the Civil War, Hancock forayed into the political arena, siding with Andrew Johnson’s lenient Reconstruction policies and favoring whites in his military district. <br><br> The Democrats have picked Hancock - their own Grant, and a blank slate after Tilden - to nullify concerns about the bloody shirt with an impeccable Unionist candidate. Hancock’s actual stances on most issues are unknown, but it is expected he will remain vague on policy and utilize his military appeal to carry him to victory. Hancock must also balance a distrustful Southern wing without being branded a traitor by Republicans. </p>",
            "color_hex": "#4d51b8",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://file.garden/aXK3gLDTlFOQKNZm/hancock.png?v=1791643548123",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1896 election.</h3><p>\"The Great Commoner\" will soon be President of the United States! Nobody with your political views has ever sniffed the Presidency, let alone won it, and with that in mind your supporters are rioting frenziedly in the streets. The sweetest speech of all will be your victory speech tomorrow in Lincoln, Nebraska. Prepare to enact your reform agenda and most importantly the free coinage of silver.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1896 election.</h3><p>With all of the maneuvering, chicanery, and propaganda that the Republicans threw at you, it's amazing that you even had a chance.</p><p>Regardless of the outcome this time, you have built a legion of devoted followers who will support anything you do. If you play your cards right, you just might get another shot against McKinley in four years...</p>",
            "no_electoral_majority_message": "<h3>Sorry! You have lost in a squeaker.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Unfortunately  for you, the majority of U.S. states have Republican controlled congressional delegations, and they will cast their votes for William McKinley.</p><p>Given the incredibly close nature of the election, you can certainly set your sights on a political comeback in 1900, if that is what you desire.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 22,
        "fields": {
            "first_name": "James",
            "last_name": "Weaver",
            "election": 5,
            "party": "Greenback",
            "state": "Iowa",
            "priority": 3,
            "description": "/efred",
            "color_hex": "#1f6506",
            "secondary_color_hex": "#b1ecbb",
            "is_active": 0,
            "image_url": null,
            "electoral_victory_message": "Congratulations!",
            "electoral_loss_message": "Better luck next time!",
            "no_electoral_majority_message": "Congratulations!",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 45,
        "fields": {
            "first_name": "Chester A.",
            "last_name": "Arthur",
            "election": 5,
            "party": "Republican",
            "state": "New York",
            "priority": 20,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://file.garden/aXK3gLDTlFOQKNZm/arthur.png?v=1791642265417",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Chester Arthur is a machine politician and stalwart. Formerly serving as the Collector for the Port of New York and current Chair of the New York Republican party a crucial role given New York's electoral standing. Arthur will be valuable in winning over the support of the Stalwarts and Roscoe Conkling's New York machine.<br><br>While Arthur would be a nice balancing act, he could serve to undercut your appeal and would alarm some Half-Breeds. In addition, the two of you have an icy relationship. Despite it all, is it worth the risk of losing New York and Conkling? </p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 46,
        "fields": {
            "first_name": "Lyman",
            "last_name": "Gage",
            "election": 5,
            "party": "Republican",
            "state": "Illinois",
            "priority": 21,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/lyman-gage-1896.jpg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Lyman Gage has jumped around quite a bit in his political career, changing parties already on a couple of occasions. While he is moderate on the tariff issue, he is fiercely pro-gold, for which he currently stands as a Republican.</p><p>Having Gage as a running mate may increase the appeal to disaffected Democrats who are put off by the radicalism of Bryan.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 47,
        "fields": {
            "first_name": "Blance K.",
            "last_name": "Bruce",
            "election": 5,
            "party": "Republican",
            "state": "Mississippi",
            "priority": 22,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://file.garden/aXK3gLDTlFOQKNZm/bruce.png?v=1791642951327",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p> Blanche K. Bruce is a former slave who rose against the odds to become a Senator from Mississippi. He is currently the only black member of the United States Senate, with his term expiring this year. <br><br> Bruce would be a truly earthshaking pick, and would redirect conversation to the issue of Civil Rights and black suffrage. Unfortunately, most Northerners have lost interest in the plight of the freedman. Most advisors recommend simply giving Bruce a cabinet role, but if you’d like to send a message, Bruce could re-affirm Republican support for racial equality. </p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 48,
        "fields": {
            "first_name": "Matthew",
            "last_name": "Quay",
            "election": 5,
            "party": "Republican",
            "state": "Pennsylvania",
            "priority": 23,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/matthew-quay-1896.jpg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Matthew Quay is a Senator from Pennsylvania, who has entertained his own aspirations on the Presidency. In 1896, Pennsylvania is still the second-largest state in the Union, and Quay could virtually ensure a victory there.</p><p>Quay is not the cleanest politician however, and his long history makes him unpalatable to potential crossover Democrats.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 49,
        "fields": {
            "first_name": "William H.",
            "last_name": "English",
            "election": 5,
            "party": "Democrat",
            "state": "Indiana",
            "priority": 24,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://file.garden/aXK3gLDTlFOQKNZm/english.png?v=1791644484593",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p> William Hayden English is a Former Representative from Indiana. He is most notable for passing a compromise to get Kansas admitted as a U.S. state. While English has been out of elected politics for the last twenty years, he is still influential and popular in his home state; which just so happens to be a valuable swing state.\n<br><br>\nEnglish hails from the conservative, \"Bourbon\" wing of the Democratic party, and his vast fortune could help finance a campaign where Democratic coffers are already low. However, he is not expected to provide much of an electoral benefit outside of his home state. </p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50,
        "fields": {
            "first_name": "Thomas F.",
            "last_name": "Bayard",
            "election": 5,
            "party": "Democrat",
            "state": "Delaware",
            "priority": 25,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://file.garden/aXK3gLDTlFOQKNZm/bayard.png?v=1791644954017",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p> Thomas Bayard is a Senator from Delaware; he was your chief opponent for the Democratic nomination, and the member of a prominent political family in Delaware. Bayard was a copperhead \"Peace Democrat\" during the Civil War, blaming the secession crisis on the policies of the Lincoln administration. On other issues, he is a Bourbon Democrat and a firm gold man. <br><br>\n\n Bayard viciously opposed Reconstruction and civil rights for African Americans, which could help in certain circles as much as it could hurt in others. His firm gold stance could help in states such as New York and the Eastern Seaboard, but would harm you in the West and South. In addition, his past as a Peace Democrat would likely require some explaining in the North. </p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 51,
        "fields": {
            "first_name": "Adlai",
            "last_name": "Stevenson",
            "election": 5,
            "party": "Democrat",
            "state": "Illinois",
            "priority": 26,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/adlai-stevenson-1896.jpg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Adlai Stevenson has served as Vice President in the second term of the Cleveland Administration. Unlike most of Cleveland's associates, he is not a Bourbon Democrat and has come out in favor of Bryan. Selecting him could help soften Bryan's rupture with that wing of the party.</p><p>However, Grover Cleveland is immensely unpopular due to the depression, and the Democrats may wish to avoid further association with his Administration.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 52,
        "fields": {
            "first_name": "Henry",
            "last_name": "Teller",
            "election": 5,
            "party": "Republican",
            "state": "Colorado",
            "priority": 27,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/henry-teller-1896.jpg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Henry Teller is a western Republican who was forced to leave his party's convention after their resolution on the silver issue. He could be an unorthodox option if the Democrats are looking to establish a moderate image on the issues outside of free-silver.</p><p>However, Teller adds little in terms of competing for electoral votes. The Western states are fanatically pro-silver and sparsely populated.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 53,
        "fields": {
            "first_name": "Horace",
            "last_name": "Boies",
            "election": 5,
            "party": "Democrat",
            "state": "Iowa",
            "priority": 28,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/horace-boies-1896.jpg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Horace Boies was swept into the Governor's chair in Iowa during the 1890 Democratic rout. He is strongly supportive of low tariffs and free silver, and has a lot of influence in some potentially important states. He is also more moderate on the Prohibition issue.</p><p>Boies will reinforce the Democrats' pivot to liberalism, which could be a plus or a minus depending on the area.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    }
]


campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 22,
        "fields": {
            "candidate": 20,
            "running_mate": 45
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 26,
        "fields": {
            "candidate": 21,
            "running_mate": 49
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 28,
        "fields": {
            "candidate": 21,
            "running_mate": 50
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 24,
        "fields": {
            "candidate": 20,
            "running_mate": 47
        }
    }
]


campaignTrail_temp.opponents_default_json = [
    {
        "election": 5,
        "candidates": [
            20,
            21,
            22
        ]
    }
]


campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 5,
        "candidates": [
            20,
            21,
            22
        ]
    }
]


campaignTrail_temp.modBoxTheme = {
    "header_color": "#700016",
    "header_text_color": "#ffffff",
    "description_background_color": "#f8f8f8",
    "description_text_color": "#000000",
    "main_color": "#bfe6ff",
    "secondary_color": "#006bad",
    "secondary_hover_color": "#a5c7df",
    "ui_text_color": "#000000"
}


jet_data = {
    "headerColor": "#700016",
    "windowColor": "#bfe6ff",
    "containerColor": "#ffffff",
    "innerWindowColor": "#e8fbff",
    "bannerImageUrl": "https://file.garden/aXK3gLDTlFOQKNZm/Screenshot%202026-10-10%20at%2010.30.52%E2%80%AFAM.png?v=1791646259900",
    "backgroundImageUrl": "https://www.jetsimon.com/public/static/images/background.jpg",
    "endingTextColor": "#000000",
    "customQuote": ""
}


//#startcode






nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#700016";


nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#bfe6ff";


document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;


$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;


$(".container")[0].style.backgroundColor = "#ffffff";


document.getElementById("header").src = "https://file.garden/aXK3gLDTlFOQKNZm/Screenshot%202026-10-10%20at%2010.30.52%E2%80%AFAM.png?v=1791646259900";


document.body.background = "https://www.jetsimon.com/public/static/images/background.jpg";


document.head.innerHTML += "<style>#results_container {color:#000000;} .inner_window_w_desc {background-color:#e8fbff!important;}</style>";
e.difficulty_level_json = [{"model":"campaign_trail.difficulty_level","pk":1,"fields":{"name":"Noob","multiplier":1.5}},{"model":"campaign_trail.difficulty_level","pk":2,"fields":{"name":"Babymode","multiplier":1.4}},{"model":"campaign_trail.difficulty_level","pk":3,"fields":{"name":"Cakewalk","multiplier":1.3}},{"model":"campaign_trail.difficulty_level","pk":4,"fields":{"name":"Very Easy","multiplier":1.2}},{"model":"campaign_trail.difficulty_level","pk":5,"fields":{"name":"Easy","multiplier":1.1}},{"model":"campaign_trail.difficulty_level","pk":6,"fields":{"name":"Quite Easy","multiplier":1.05}},{"model":"campaign_trail.difficulty_level","pk":7,"fields":{"name":"Normal","multiplier":1.00}},{"model":"campaign_trail.difficulty_level","pk":8,"fields":{"name":"Challenging","multiplier":0.95}},{"model":"campaign_trail.difficulty_level","pk":9,"fields":{"name":"Hard","multiplier":0.9}},{"model":"campaign_trail.difficulty_level","pk":10,"fields":{"name":"Very Hard","multiplier":0.85}},{"model":"campaign_trail.difficulty_level","pk":11,"fields":{"name":"Impossible","multiplier":0.8}},{"model":"campaign_trail.difficulty_level","pk":12,"fields":{"name":"Unthinkable","multiplier":0.7}},{"model":"campaign_trail.difficulty_level","pk":13,"fields":{"name":"Blowout","multiplier":0.6}},{"model":"campaign_trail.difficulty_level","pk":14,"fields":{"name":"Disaster","multiplier":0.5}},{"model":"campaign_trail.difficulty_level","pk":15,"fields":{"name":"Sabatoge","multiplier":0.001}}]
e=campaignTrail_temp


var changeGameDisp = (hide) => {
  disp = "";
  if (hide) {
    disp = "none";
  }
  document.getElementsByClassName("inner_window_w_desc")[0].style.display = disp
};


e.creditsPage = () => {
  credits_html = `
    <h3>Owner</h3>
    <p><font color='#65bc6d'>TacoMakesThings</font></p>
    <h3>Coding Help</h3>
    <p><font color='#65bc6d'>General_Rise8708</font></p>
    <h3>Writing</h3>
    <p><font color='#b665bc'>TacoMakesThings, with help from Rise.</font></p>
    <h3>Playtesting</h3>
    <p><em><b><font color='red'>General_Rise8708</font></b></em></p>
    <h3>Original Mod Developer</h3>
    <p>SnooAvacados</p><br>
    <h3>Banner</h3>
    <p>TacoMakesThings</p><br>
    <h3>Credits Code</h3>
    <p>DecstarG</p><br>
   <h3>Historical Research</h3>
    <p>Meerkat Historian</p><br>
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
    menuHeader.innerHTML = `<h1 style='font-family: "Times New Roman";'><font color='#0496f7'>Credits</font></h1>`;
    menuHeader.id = "SOTUheader";
    menuHeader.style = "height: 50px;background-color:#2d2d2d";
    var newMenu = document.createElement("div");
    newMenu.classList.add("inner_window_front");
    newMenu.id = "SOTUmenu";
    newMenu.style = `height:260px;background-color:#2d2d2d;color:white;overflow-y: scroll;`;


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


e.credits = "<button onclick='e.creditsPage()'>Credits</button>"
quotes = ["'The ideal college is Mark Hopkins on one end of a log and a student on the other.' - James A. Garfield", "'I do not care to die, but I pray to God I may never leave this field.' - Winfield Scott Hancock", "'He serves his party best who serves his country best.' - Rutherford B. Hayes", "'The office of the Vice-President is a greater honor than I ever dreamed of attaining.' - Chester A. Arthur", "'I still trust the people.' - Samuel Tilden", "Hancock the Superb","'Then drop it as you would a red hot shoe from a forge' - Roscoe Conkling", "'To perpetuate the Union and to abolish slavery were the work of war. To educate the uneducated is the appropriate work of peace.' -Rutherford B. Hayes" , "'We are serving no one man; we are serving our country.' -Winfield Scott Hancock" , "'Of course I deprecate war, but if it is brought to my door, the bringer will find me at home.' - James Garfield"]
customquote = quotes[Math.floor((Math.random() * quotes.length))]


const specialQuote = "'Next in importance to freedom and justice is popular education, without which neither freedom nor justice can be permanently maintained' - James A. Garfield";
                                
// 1% chance for funny quote
if (Math.random() < 0.01) {
  customquote = specialQuote; // specialQuote should be defined somewhere
} else {
  customquote = quotes[Math.floor(Math.random() * quotes.length)];
}


// Now safe to build HTML
corrr = `
<div style="background:linear-gradient(to bottom,#700016,#700016); color:white;">
  <h2>THE CAMPAIGN TRAIL</h2>
  <font id="wittyquote" size="3" color="white"><em>${customquote}</em></font>
</div>
`;


campaignTrail_temp.achievements = {
    "Triumph for Equality" : {
        "image" : "https://file.garden/aXK3gLDTlFOQKNZm/Equality?v=1796781731087",
        "description" : "Win the election with Blanche Bruce as your running mate.",
        "cannotBeCheated" : false
    }
}


//#endcode
