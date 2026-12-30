if(!campaignTrail_temp.loaded1){
campaignTrail_temp.global_parameter_json = [
    {
        "model": "campaign_trail.global_parameter",
        "pk": 1,
        "fields": {
            "vote_variable": 1.125,
            "max_swing": 0.07,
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
        "pk": 4,
        "fields": {
            "year": 1972,
            "display_year": "1972",
            "site_description": "<style>  .use-bahnschrift {    font-family: \"Bahnschrift SemiBold\", \"Bahnschrift\", sans-serif;    font-weight: normal;  }</style>𝗧𝗵𝗶𝗻𝗴𝘀 𝗧𝗵𝗮𝘁 𝗡𝗲𝘃𝗲𝗿 𝗪𝗲𝗿𝗲<br><b><small>Prologue</small></b><br><br>This is a story.<br>This is a story about the leading characters of Midcentury American life. It is not events as they happened. It is about an America that lived through the Summer of '68, the violence of Vietnam, and the mismanagement of Johnson. It is one where people could tell themselves that the embers of liberal optimism still burned, that America's children need not perish at home and abroad. It is a story about Robert Kennedy.<br><br>He believed he understood what America—the real America—cried out for. He understood that the people had been abandoned by a White House more invested in intra-party machinations than the burdens of war. Kennedy dreamed of a better tomorrow. He sided with love over hate, with peace over war. He would fight not for the few but We the People. And with his victory over the doubters, he would demonstrate the American Dream could still triumph.<br><br>This is the truth as he believed it to be. It is the story he told with absolute devotion. We are nothing without stories and, so, we invite you to believe as he did. If only for a moment, we ask that you believe in things that never were.",
            "summary": "<p>⠀⠀⠀⠀A stage divided into two halves, joined by the suggestion of marble columns. The scene is nonrealistic, exaggerated. The lighting is dim and poetic. Images of chaos and uncertainty are projected onto the performers as two scenes play out simultaneously.<br><br>⠀⠀⠀⠀At stage left stands <b style=\"text-shadow: -2px 2px 6px rgba(187, 49, 30, 1); font-size: 14px;\">Bobby Kennedy</b> surrounded by the trappings of power—an American flag, a desk, a red telephone. It is minimalist. Hollow. He does not face the audience but instead a large painting of John F. Kennedy. As he stares, his phone begins to flash. He does not move to answer.<br><br>⠀⠀⠀⠀On the right side of the stage sits <b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1); font-size: 14px;\">Rogers Morton</b>, RNC Chairman, a symbol of decline. His leather-backed chair is worn. His black rotary phone chipped. Overhead are a set of faded paintings—Lincoln. Roosevelt. Eisenhower. An empty space is left for a successor who never came. Morton’s head is in his hands. When his phone begins to ring, he appears paralyzed.<br><br>The images intensify. The phones screech. Now impossible to ignore, the two men move to answer.<br><br></p>",
            "image_url": "https://i.imgur.com/tbKq0P2.gif",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://i.imgur.com/7HAVxcn.gif",
            "recommended_reading": "<div id=\\\"tab-select\\\" style=\\\"width: 100%;height: 49px;border: 0;display: flex;justify-content: center;margin-bottom:1em;\\\"></div>",
            "has_visits": 1,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg"
        }
    }
]

campaignTrail_temp.difficulty_level_json = JSON.parse("[{\"model\": \"campaign_trail.difficulty_level\", \"pk\": 1, \"fields\": {\"name\": \"Beginner\", \"multiplier\": 1.05}}, {\"model\": \"campaign_trail.difficulty_level\", \"pk\": 2, \"fields\": {\"name\": \"Normal\", \"multiplier\": 0.97}}, {\"model\": \"campaign_trail.difficulty_level\", \"pk\": 3, \"fields\": {\"name\": \"Difficult\", \"multiplier\": 0.92}}, {\"model\": \"campaign_trail.difficulty_level\", \"pk\": 4, \"fields\": {\"name\": \"Challenge\", \"multiplier\": 0.90}}]");

document.getElementById("inner_window_1").children[0].innerHTML = `<h3 style=\"color:#BB311C;\">𝗧𝗵𝗶𝗻𝗴𝘀 𝗧𝗵𝗮𝘁 𝗡𝗲𝘃𝗲𝗿 𝗪𝗲𝗿𝗲</h3>`
document.getElementById("inner_window_1").children[1].style.marginLeft = "-20px";
document.getElementById("inner_window_1").children[1].style.width = "calc(100% + -40px)"; // Adjust the value as needed
document.getElementById("inner_window_1").children[1].innerHTML = `<b style=\"color:#BB311C;\">Prologue</b><br><br><img src="https://i.imgur.com/pCcMLOb.png" alt="Image" style="width: %;"><p>This is a story.<br><br>This is a story about the leading characters of Midcentury American life. It is not events as they happened. It is about an America that lived through the Summer of '68, the violence of Vietnam, and the mismanagement of Johnson. It is one where people could tell themselves that the embers of liberal optimism still burned, that America's children need not perish at home and abroad. It is a story about Robert Kennedy.<br><br>He believed he understood what America—the real America—cried out for. He understood that the people had been abandoned by a White House more invested in intra-party machinations than the burdens of war. Kennedy dreamed of a better tomorrow. He sided with love over hate, with peace over war. He would fight not for the few but We the People. And with his victory over the doubters, he would demonstrate the American Dream could still triumph.<br><br>This is the truth as he believed it to be. It is the story he told with absolute devotion. We are nothing without stories and, so, we invite you to believe as he did. If only for a moment, we ask that you believe in things that never were.</p>`;
document.getElementById("game_start").innerHTML = "<strong>The curtain rises.</strong>";

campaignTrail_temp.modBoxTheme = {
  "header_color": "#2D4443",
  "header_image_url": "https://i.imgur.com/qkNzdKZ.png",
  "header_text_color": "#ffffff",
  "description_text_color": "#000000",
  "description_background_color": "#ffffff",
  "main_color": "#2D4443",
  "secondary_color": "#1F1D19",
  "ui_text_color": "#FFFFFF"
}

campaignTrail_temp.temp_election_list = [
    {
        "id": 4,
        "year": 1968,
        "is_premium": 0,
        "display_year": "1969-1972"
    }
]

campaignTrail_temp.credits = "<button onclick='credits()'>The 𝐖. Team</button>"

let savedX = null;
let savedY = null;

credits = function() {
  let questions = document.querySelector(".inner_window_question");

    // Check if the menu already exists
    let popOutMenu = document.getElementById('popOutMenu');
    if (!popOutMenu) {
        // Create the pop-out menu container
        popOutMenu = document.createElement('div');
        popOutMenu.id = 'popOutMenu';
        popOutMenu.style.position = 'absolute'; // Change to absolute for relative positioning
        popOutMenu.style.width = '430px';
        popOutMenu.style.padding = '15px';
        popOutMenu.style.backgroundColor = '#fff';
        popOutMenu.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.1)';
        popOutMenu.style.border = '1px solid #ccc';
        popOutMenu.style.zIndex = '1000';
        popOutMenu.style.backgroundImage = 'url("https://i.imgur.com/sjCE31d.png")';
        popOutMenu.style.backgroundSize = 'cover';
        popOutMenu.style.backgroundPosition = 'bottom';
        popOutMenu.style.alignItems = 'center';     

        // Create the menu title
        const menuTitle = document.createElement('h1');
        menuTitle.innerText = 'File';
        menuTitle.style.textAlign = 'center';
            menuTitle.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            menuTitle.style.color = '#B62C1A';
            menuTitle.style.textShadow = '2px 2px 3px #000000';
        menuTitle.style.top = '-04px';   
        menuTitle.style.position = 'relative';
        menuTitle.style.marginTop = '-04px'; 
        menuTitle.style.marginBottom = '-04px'; 
        menuTitle.style.lineHeight = '0.7';
        // menuTitle.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        menuTitle.style.padding = '2px';            
        menuTitle.style.borderRadius = '1px';    
        menuTitle.style.display = 'block';     
        menuTitle.style.fontSize = '24px';
        // menuTitle.style.outline = '1px solid #0F0E0C';
        popOutMenu.appendChild(menuTitle);

        const pests = document.createElement('h2');
        pests.innerText = 'Codefront';
            pests.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            pests.style.color = '#B62C1A';
            pests.style.textShadow = '2px 2px 3px #000000';
            pests.style.fontSize = '24px';
        pests.style.textAlign = 'right';
        pests.style.position = 'relative';
        pests.style.marginTop = '-4px'; 
        pests.style.lineHeight = '0.7';
        // pests.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        pests.style.padding = '2px';            
        pests.style.borderRadius = '1px';       
        pests.style.display = 'block';    
        // pests.style.outline = '1px solid #0F0E0C';
        popOutMenu.appendChild(pests);
        
        const pestssubtxt = document.createElement('h3');
        pestssubtxt.innerText = 'Those who handled the coding for this project.';
            pestssubtxt.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            pestssubtxt.style.color = '#B62C1A';
            pestssubtxt.style.textShadow = '2px 2px 3px #000000';
            pestssubtxt.style.fontSize = '13px';
        pestssubtxt.style.marginBottom = '-04px'; 
        pestssubtxt.style.textAlign = 'right';
        pestssubtxt.style.top = '-04px';   
        pestssubtxt.style.position = 'relative';
        pestssubtxt.style.marginTop = '-04px'; 
        pestssubtxt.style.lineHeight = '0.7';
        // pestssubtxt.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        // pestssubtxt.style.padding = '2px';            
        // pestssubtxt.style.borderRadius = '1px';    
        pestssubtxt.style.display = 'block';    
        // pestssubtxt.style.outline = '1px solid #0F0E0C';
        pestssubtxt.style.marginTop = '-8px';
        popOutMenu.appendChild(pestssubtxt);

        // Create the menu list
        const menuListA = document.createElement('ul');
        menuListA.style.listStyle = 'none';
        menuListA.style.padding = '0';
        menuListA.style.maxHeight = '140px'; 
        menuListA.style.overflowY = 'auto'; 

        // Add menu items from the array
        creditListA.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.style.background = 'linear-gradient(rgba(81, 87, 84, 0.9), rgba(81, 87, 84, 0.5)), url("https://i.imgur.com/6xxWTMg.png")';
            menuItem.style.display = 'flex';
            menuItem.style.alignItems = 'flex-start';
            menuItem.style.marginBottom = '10px';
            menuItem.style.padding = '3px';            
            menuItem.style.borderRadius = '3px';     
            menuItem.style.outline = '1px solid #0F0E0C';

            const photo = document.createElement('img');
            photo.src = item.photo;
            photo.style.border = "1px solid #C9C9C9"; 
            photo.style.padding = "1px"; 
            photo.style.width = '100px';
            photo.style.height = '100px';
            photo.style.marginRight = '10px';

            const textAndButton = document.createElement('div');

            const text = document.createElement('p');
            text.style.fontSize = "13px"; 
            text.innerHTML = item.text; 
            text.style.margin = '0';

            textAndButton.appendChild(text);
            menuItem.appendChild(photo);
            menuItem.appendChild(textAndButton);

            menuListA.appendChild(menuItem);
        });
        popOutMenu.appendChild(menuListA);

        const enemies = document.createElement('h2');
        enemies.innerText = 'Writingfront';
            enemies.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            enemies.style.color = '#B62C1A';
            enemies.style.textShadow = '2px 2px 3px #000000';
        enemies.style.fontSize = '24px';
        enemies.style.textAlign = 'left';
        enemies.style.top = '0px';   
        enemies.style.position = 'relative';
        enemies.style.marginTop = '6px'; 
        enemies.style.lineHeight = '0.7';
        // enemies.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        enemies.style.padding = '2px';            
        enemies.style.borderRadius = '1px';    
        enemies.style.display = 'block';    
        // enemies.style.outline = '1px solid #0F0E0C';
        popOutMenu.appendChild(enemies);
        const enemiessubtxt = document.createElement('h3');
        enemiessubtxt.innerText = 'Those who wrote for this project.';
            enemiessubtxt.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            enemiessubtxt.style.color = '#B62C1A';
            enemiessubtxt.style.textShadow = '2px 2px 3px #000000';
            enemiessubtxt.style.fontSize = '13px';
        enemiessubtxt.style.textAlign = 'left';
        enemiessubtxt.style.top = '-04px';   
        enemiessubtxt.style.position = 'relative';
        enemiessubtxt.style.marginTop = '-04px'; 
        enemiessubtxt.style.lineHeight = '0.7';
        // enemiessubtxt.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        enemiessubtxt.style.padding = '2px';            
        enemiessubtxt.style.borderRadius = '1px';    
        enemiessubtxt.style.display = 'block';    
        // enemiessubtxt.style.outline = '1px solid #0F0E0C';
        enemiessubtxt.style.marginTop = '-8px';
        enemiessubtxt.style.marginBottom = '-04px'; 
        popOutMenu.appendChild(enemiessubtxt);
        
        // Create the menu list
        const menuListB = document.createElement('ul');
        menuListB.style.listStyle = 'none';
        menuListB.style.padding = '0';
        menuListB.style.maxHeight = '310px'; 
        menuListB.style.overflowY = 'auto'; 

        // Add menu items from the array
        creditListB.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.style.background = 'linear-gradient(rgba(81, 87, 84, 0.9), rgba(81, 87, 84, 0.5)), url("https://i.imgur.com/jjKgAwb.png")';
            menuItem.style.display = 'flex';
            menuItem.style.alignItems = 'flex-start';
            menuItem.style.marginBottom = '10px';
            menuItem.style.backgroundColor = 'rgba(128, 142, 142, 0.5)'; 
            menuItem.style.padding = '3px';            
            menuItem.style.borderRadius = '3px';     
            menuItem.style.outline = '1px solid #0F0E0C';

            const photo = document.createElement('img');
            photo.src = item.photo;
            photo.style.border = "1px solid #C9C9C9"; 
            photo.style.padding = "1px"; 
            photo.style.width = '100px';
            photo.style.height = '100px';
            photo.style.marginRight = '10px';

            const textAndButton = document.createElement('div');

            const text = document.createElement('p');
            text.style.fontSize = "13px"; 
            text.innerHTML = item.text; 
            text.style.margin = '0';

            textAndButton.appendChild(text);
            menuItem.appendChild(photo);
            menuItem.appendChild(textAndButton);

            menuListB.appendChild(menuItem);
        });
        popOutMenu.appendChild(menuListB);        

        const closeButton = document.createElement('button');
        closeButton.innerText = 'Close';
        closeButton.onclick = closeCredits;
        popOutMenu.appendChild(closeButton);

        document.body.appendChild(popOutMenu);

        makeDraggable(popOutMenu);
    } 

    if (savedX !== null && savedY !== null) {
        popOutMenu.style.left = savedX + 'px';
        popOutMenu.style.top = savedY + 'px';
    }
    else {
        const buttonRect = event.target.getBoundingClientRect();
        popOutMenu.style.left = buttonRect.right + 382 + 'px'; // Offset X
        popOutMenu.style.top = buttonRect.top - 406 + 'px'; // Offset Y
        savedX = popOutMenu.getBoundingClientRect().left;
        savedY = popOutMenu.getBoundingClientRect().top;
    }

    // Display the menu
    popOutMenu.style.display = 'block';
  // credits = ["Coding: Mangolith", "Writing: Mangolith, QuoProQuid, Ettingermentum, CTA, Neo, Atom_Heart_Mother, StockdaleForTCT, River"]
  // text = "CREDITS:\n\n"
  // for (i in credits) {
  //     text += credits[i] + "\n"
  // }
  // alert(text)
}
function closeCredits() {
  const popOutMenu = document.getElementById('popOutMenu');
  if (popOutMenu) {
      savedX = popOutMenu.getBoundingClientRect().left;
      savedY = popOutMenu.getBoundingClientRect().top;

      popOutMenu.remove();
  }
}
function makeDraggable(element) {
    let isDragging = false;
    let offsetX, offsetY;

    element.onmousedown = function(event) {
        isDragging = true;
        offsetX = event.clientX - element.getBoundingClientRect().left;
        offsetY = event.clientY - element.getBoundingClientRect().top;

        document.onmousemove = function(event) {
            if (isDragging) {
                const newX = event.clientX - offsetX;
                const newY = event.clientY - offsetY;

                // Update the position of the element
                element.style.left = newX + 'px';
                element.style.top = newY + 'px';

                // Save the position in global variables
                savedX = newX;
                savedY = newY;
            }
        };

        document.onmouseup = function() {
            isDragging = false;
            document.onmousemove = null;
            document.onmouseup = null;
        };
    };
}

const creditListA = [ 
    { photo: 'https://i.imgur.com/8slrhyZ.png', text: '<b>Mangolith</b><br><b>CLASS: <span style="color: #8f1204;">F</b></span><br>', button: 'Defer', id: 'MANGO_A'},
]
const creditListB = [ 
    { photo: 'https://i.imgur.com/4jUjdBF.png', text: '<b>QuoProQuid</b><br><b>CLASS: <span style="color: #D9321E;">A</b></span><br>', button: 'Defer', id: 'QUO_A'},
    { photo: 'https://i.imgur.com/9BG8sNI.png', text: '<b>Neo</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'NEO_A'},
    { photo: 'https://i.imgur.com/xFc9GM4.png', text: '<b>CTA</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'CTA_A'},
    { photo: 'https://i.imgur.com/W171JPz.png', text: '<b>Ettingermentum</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'ETTINGERMENTUM_A'},
    { photo: 'https://i.imgur.com/DDNKTeK.png', text: '<b>Atom_Heart_Mother</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'ATOMHEART_A'},
    { photo: 'https://i.imgur.com/q65bK0A.png', text: '<b>StockdaleForTCT</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'STOCKDALE_A'},
    { photo: 'https://i.imgur.com/dVVbMnO.png', text: '<b>River</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'RIVER_A'},
    { photo: 'https://i.imgur.com/CGUIcAG.png', text: '<b>RouteVenus</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'ROUTEVENUS_A'},
]

RecReading=true
e.altcolors=false
e.kennedyPic = "https://i.imgur.com/7Tljgem.png"
e.difficultychosen= 0

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 80,
        "fields": {
            "first_name": "Robert",
            "last_name": "Kennedy",
            "election": 4,
            "party": "Democratic",
            "state": "New York",
            "priority": 1,
            "description": "Bobby Kennedy is the President of the United States and a mass of contradictions. He is an agent of the shadows and a magnetic and hypnotizing performer. He oversaw integration of the South and is a figure of white rage. He is an anti-establishment icon and princeling. A hawkish dove. A radical liberal. A popular loner. He has no great legislative legacy, has founded no great institutions, and yet embodies in himself the possibility of redemptive change.<br><br>The performer playing this role should be able to capture Kennedy’s intensity, his adolescent, self-aggrandizing conviction that he alone must end an inherited war, heal a fractured party, undo his predecessor’s welfare system, and shepherd a nation still trying to decide if it should grow past the traumas of the previous decade or regress to an earlier age. While disguised by a constant, simmering rage, Bobby’s most essential characteristic is a deep loneliness, spurred by a fear that allowing others in will only bring him more hurt.<br><br>Ideal performer for this role is a male in their mid 40s in the tenor range.<br><br>",
            "color_hex": "#911834",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://i.imgur.com/DByf48V.png",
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
        "pk": 1002,
        "fields": {
            "first_name": "Russell",
            "last_name": "Long",
            "election": 4,
            "party": "Democratic",
            "state": "Louisiana",
            "priority": 1,
            "description": "<p></p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/B8ziXug.png",
            "ingame_image_url": "https://i.imgur.com/T57rMr5.png",
            "role": "Vice President",
            "fullname": "Russell Long",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Russell Long</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • Louisiana</b></center><p>⠀⠀⠀⠀Russell Long distinguished himself as a failure the moment he entered the national stage. While liberals were willing to ignore his presence on the ticket as a necessary sacrifice for winning, the segregationist scion proved incapable of holding up his end of the bargain. While Kennedy won the election, he did so without carrying any of the former Confederate states Long was supposed to win over. For this alone, Long was written off as dead weight before he had even assumed his position.<br><br>⠀⠀⠀⠀These estimations proved correct. Over the past four years, the son of a fascist has moldered away in the Naval Observatory, playing no meaningful role in any of the administration’s initiatives. Kept on the stage solely by inertia and spite, he is now little more than a piece of the background than a true character.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 81,
        "fields": {
            "first_name": "Rogers",
            "last_name": "Morton",
            "election": 4,
            "party": "Republican",
            "state": "Maryland",
            "priority": 1,
            "description": "Rogers Morton is the Chairman of the Republican National Committee. While he is physically imposing—standing six foot and eight inches tall—he is always trying to make himself smaller, more marginal. He does not want to be the central player in this drama of American politics. He yearns for a place outside the spotlight, in a supporting role, the chorus, or—better yet—as a mere spectator.<br><br>The performer playing this role should capture Morton’s geniality, his excessive deference for others. Highly expressive and almost childlike in his earnestness, Morton wants to fulfill his obligations to the flagging party that Nixon put him in charge of. This desire, in turn, allows him to rationalize various unsavory and dubious actions. Beneath his Boy Scout demeanor, Rogers’s most essential characteristics are his desire to be well-liked and a deep fear that people only tolerate him because he is useful.<br><br>Ideal performer for this role is a male in their late 50s in the bass-baritone range.<br><br>",
            "color_hex": "#3f6989",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://i.imgur.com/prhGixm.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },

    // Republican VPs
    
    {
        "model": "campaign_trail.candidate",
        "pk": 50001,
        "fields": {
            "first_name": "Chuck",
            "last_name": "Percy",
            "election": 4,
            "party": "Republican",
            "state": "Illinois",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/Xs4bGCd.png",
            "ingame_image_url": "https://i.imgur.com/9D4xPxL.png",
            "role": "Senator",
            "fullname": "Chuck Percy",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Chuck Percy</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Illinois</b></center><p>⠀⠀⠀⠀Senator Charles Percy finds himself at a crossroads. Wait four years for another chance at the presidency, or latch himself onto a potentially unsuccessful ticket? A major figure within the Republican Party despite a relatively short time in office, it seems like all but fate for Percy to be the GOP nominee someday, and many thought 1972 to be the year. Despite his best effort, the Illinois moderate has found himself relinquished to the backbench, waiting his turn once again.<br><br>⠀⠀⠀⠀A strong moderate with close ties to the Rockefeller wing of the party, Chuck Percy offers foreign policy credentials, a chance to unite the Republican Party, and an extremely charismatic spokesman to fight back against Kennedy. Just make sure not to let him usurp your role on the ticket.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50002,
      "fields": {
          "first_name": "John",
          "last_name": "Lindsay",
          "election": 4,
          "party": "Republican",
          "state": "New York",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/ay1xuSB.png",
          "ingame_image_url": "https://i.imgur.com/kgwlK8K.png",
          "role": "Mayor",
          "fullname": "John Lindsay",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">John Lindsay</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • New York</b></center><p>⠀⠀⠀⠀He draws ire from the rest of his party. Even his ideological similars, like Governor Rockefeller, roll their eyes at his name. The Mayor of New York is a black sheep within a Republican Party that thirsts for conservatism. He keeps careful watch over a city that seems to be breaking at the seams—and is forced to take the blunt force trauma of any NYC mayor's political prospects.<br><br>⠀⠀⠀⠀Given the range of emotions expressed about Mayor John Vilet Lindsay seems to range from uncaring to loathing, why him? Well, in early attempts to show him off as a potential candidate for the Republican nomination, he was advertised as a charismatic force who could pull the rug right from underneath Kennedy—stealing his base with ease. It's said that if he's picked for the Vice Presidential nomination, millions of New Yorkers will cheer that he’s finally leaving the city.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50003,
      "fields": {
          "first_name": "George",
          "last_name": "Bush",
          "election": 4,
          "party": "Republican",
          "state": "Texas",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/jM7lpkp.png",
          "ingame_image_url": "https://i.imgur.com/4mH2SlA.png",
          "role": "Senator",
          "fullname": "George Bush",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">George Bush</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Texas</b></center><p>⠀⠀⠀⠀Newly minted Senator George Bush of Texas is a bit of a jack of all trades in his career. A former war hero who hails not from the hills of Texas. But from the elite halls of Maine, Massachusetts, and Connecticut. His family name made him a hot commodity in the Houston political swamp, and he soon found himself being pushed toward a political career.<br><br>⠀⠀⠀⠀After a failed campaign for the Senate and a brief stint in the House of Representatives, he was urged by the RNC to attempt a rematch against Senator Yarborough—although in the end, he faced a mudslinging contest against Representative Lloyd Bentsen which saw Bush's conservative credentials ripped to shreds. He won that election—and has made himself a comfy seat as a middle-of-the-road conservative, loyal to the party but willing to speak out against immoral happenings.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50004,
      "fields": {
          "first_name": "Caspar",
          "last_name": "Weinberger",
          "election": 4,
          "party": "Republican",
          "state": "California",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/ytfMkpE.png",
          "ingame_image_url": "https://i.imgur.com/y06pM1C.png",
          "role": "Representative",
          "fullname": "Caspar Weinberger",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Caspar Weinberger</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • California</b></center><p>⠀⠀⠀⠀A hawk of all trades—from welfare to the Cold War—newly elected Congressman Caspar W. Weinberger has quickly made his name as a fierce fighter against the excesses of the Kennedy economy. The vigilant Californian has made his way around state politics for much of the '50s and '60s. From State Assemblyman and chairman of the California GOP to the Department of Finance, he has finally found his home as a member of the House of Representatives.<br><br>⠀⠀⠀⠀Described by his fellow Congressmen as an annoying force against administration policy, he has specifically found himself an enemy of the White House's welfare policy, which allowed the name Weinberger to become well known within the Republican Party. Some have expressed concerns about his inexperience, others have called him a one-trick pony, but there's no doubt he's willing to take the job.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50005,
      "fields": {
          "first_name": "Jim",
          "last_name": "Rhodes",
          "election": 4,
          "party": "Republican",
          "state": "Ohio",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/eEH2LHT.png",
          "ingame_image_url": "https://i.imgur.com/mH0gaG7.png",
          "role": "Senator",
          "fullname": "Jim Rhodes",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Jim Rhodes</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Ohio</b></center><p>Jim Rhodes sits upon a throne within Ohio politics. The former governor—now a senator—finds himself at the seat of national intrigue as a potential running mate at the Republican National Convention. Despite his greatest attempts during his storied career to play coy on the offers and the issues—Rhodes cannot hide his ambition.<br><br>⠀⠀⠀⠀A popular moderate, two terms as the most beloved Governor of Ohio in God knows how many years wasn't enough to quench his thirst for power, and in 1970, he powered through Bob Taft and the Democrats to stake his claim within the United States Senate. Now, at the peak of his influence and power, he has finally cleared his voice and made his willingness to serve as Vice President of the United States known.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50006,
      "fields": {
          "first_name": "John",
          "last_name": "Tower",
          "election": 4,
          "party": "Republican",
          "state": "Texas",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/TnPPBuW.png",
          "ingame_image_url": "https://i.imgur.com/eGhF7Wq.png",
          "role": "Senator",
          "fullname": "John Tower",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">John Tower</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Texas</b></center><p>⠀⠀⠀⠀For a man of such short stature, Senator John Tower looms large within the current Republican Party. John Tower broke ground for the GOP within the South when he managed to flip Lyndon Johnson's old seat for the Republicans—since then, he has established himself as a new icon of conservatism within the party. Barry Goldwater, Strom Thurmond, and John Tower—these three find themselves the faces of a movement prime to take the White House come November '72. <br><br>⠀⠀⠀⠀A professional by all means, Tower wouldn't attempt to pull anything uncouth or make himself the star of the election—he merely sees himself as a man doing his job. His mission is to help defeat Bobby Kennedy and the Democrats, and he will see to it that it's done.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50007,
      "fields": {
          "first_name": "Mark",
          "last_name": "Hatfield",
          "election": 4,
          "party": "Republican",
          "state": "Oregon",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/2oW1R7L.png",
          "ingame_image_url": "https://i.imgur.com/shzvtMf.png",
          "role": "Senator",
          "fullname": "Mark Hatfield",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Mark Hatfield</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Oregon</b></center><p>⠀⠀⠀⠀Saint Mark of Oregon can balance this ticket. That's what they say. That's what party leaders continue to mutter as they once again send another memo to the Nixon office about how Senator Hatfield offers the best 'electoral quality' compared to other prospective candidates. The true thoughts behind their prayers are obfuscated behind a wall of concern for the Republican Party as America barrels towards a Nixon-Kennedy rematch.<br><br>⠀⠀⠀⠀Senator Hatfield, a man honest to his true feelings and unafraid to say what he means—seems neutral about the entire affair. The liberal Oregon Senator, like most Republicans, seems hesitant to tie himself to the current iteration of Richard Nixon—especially given some of the stances he has stood for before. However, we believe he would accept if Nixon stopped brooding and asked him personally.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50008,
        "fields": {
            "first_name": "George",
            "last_name": "Wallace",
            "election": 4,
            "party": "Democatic",
            "state": "Alabama",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/8uNA0Nh.png",
            "ingame_image_url": "https://i.imgur.com/y16hInv.png",
            "role": "Governor",
            "fullname": "George Wallace",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">George Wallace</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Independent • Alabama</b></center><p>⠀⠀⠀⠀When confronted with the idea of George Wallace switching parties and joining the Republican field against President Kennedy, Republican leadership scoffed, gave a brief remark about how the party is welcoming to all who seek shelter from the current occupants, and waved the question off. After all, the actual idea seemed nearly impossible. Mayor Sam seems to have changed that.<br><br>⠀⠀⠀⠀George Corley Wallace—his name evokes emotion—whether it be love or wrath. His best attempts to drag down the Democratic ticket in '68 may have failed, but the former, current, and future Governor of Alabama birthed a movement that could very well decide the upcoming election. However, controversy follows the segregationist wherever he roams—and don't we already have enough of that?</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50009,
        "fields": {
            "first_name": "Bob",
            "last_name": "Dole",
            "election": 4,
            "party": "Republican",
            "state": "Kansas",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/wvZjOX8.png",
            "ingame_image_url": "https://i.imgur.com/rpZUfUU.png",
            "role": "Senator",
            "fullname": "Bob Dole",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Robert Dole</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Kansas</b></center><p>⠀⠀⠀⠀Rising quickly through the GOP backbenches, Senator Bob Dole offers a look into the next generation of the Republican Party. The young war hero's characteristics reflect many of the values of the upcoming era. A solid conservative with a panache for fiery speeches on the Senate floor, there's no doubt he'd be willing to do the dirty work when it comes time to start mudslinging.<br><br>⠀⠀⠀⠀For you, Dole offers a contrast. A chance to move the makeup of the Republican ticket straight into the middle. With the conservative wing ever hesitant to embrace a man modeling himself after the Kennedys, you'll need someone who can whip them back in line. Just be careful. His bravado might lead to unnecessary mistakes in the heat of the campaign.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50010,
        "fields": {
            "first_name": "Bob",
            "last_name": "Dole",
            "election": 4,
            "party": "Republican",
            "state": "Kansas",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/wvZjOX8.png",
            "ingame_image_url": "https://i.imgur.com/rpZUfUU.png",
            "role": "Senator",
            "fullname": "Bob Dole",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Robert Dole</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Kansas</b></center><p>⠀⠀⠀⠀Rising quickly through the GOP backbenches, Senator Bob Dole offers a look into the next generation of the Republican Party. The young war hero's characteristics reflect many of the values of the upcoming era. A solid conservative with a panache for fiery speeches on the Senate floor, there's no doubt he'd be willing to do the dirty work when it comes time to start mudslinging.<br><br>⠀⠀⠀⠀For you, Dole offers a chance. A mouthpiece who will gladly go on the offensive against the Democrats. There's no doubt you could manipulate him into becoming an attack dog, allowing you to focus on far more important things. Just be careful. His mouth might be too big for his brain.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
         "model": "campaign_trail.candidate",
          "pk": 50011,
          "fields": {
              "first_name": "Robert",
              "last_name": "Byrd",
              "election": 4,
              "party": "Democratic",
              "state": "West Virginia",
              "priority": 1,
              "description": "<p>Put description here</p>",
              "color_hex": "#0000FF",
              "secondary_color_hex": null,
              "is_active": 0,
              "image_url": "https://i.imgur.com/neNqrJ8.png",
              "ingame_image_url": "https://i.imgur.com/qwUYoUd.png",
              "role": "Majority Whip",
              "fullname": "Robert Byrd",
              "electoral_victory_message": "This guy wins!",
              "electoral_loss_message": "This guy loses!",
              "no_electoral_majority_message": "We all win?",
              "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Robert Byrd</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • West Virginia</b></center><p>⠀⠀⠀⠀Ever since he escaped from his cell of Appalachian poverty to haunt the basements of the Hill, liberals have looked at the face of Robert Byrd and seen the devil. When he outwitted the Senate’s liberals to take the title of Majority Whip, it was yet another example of how far the nation and the party had fallen. But worry they did not. Men like Byrd were exactly why they had elected you—to fight against the reactionary right and its agents in the halls of power.<br><br>⠀⠀⠀⠀You saw things differently. You saw yourself in the man, how he came from nothing. You saw him not as an obstacle, but a vehicle. It’s hard to say you were right. For years, Byrd has been the face of a rightward shift in your administration that has left liberals by the wayside. While this might make him a logical choice for your next partner in your eyes, it also means you could risk an outright mutiny if you can’t manage a smooth landing at the convention.</p>",
              "candidate_score": 1,
              "running_mate": true
          }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50012,
        "fields": {
            "first_name": "Strom",
            "last_name": "Thurmond",
            "election": 4,
            "party": "Republican",
            "state": "South Carolina",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/uamNBch.png",
            "ingame_image_url": "https://i.imgur.com/GH9IyJ1.png",
            "role": "Senator",
            "fullname": "Strom Thurmond",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Strom Thurmond</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • South Carolina</b></center><p>⠀⠀⠀⠀You’ve been snared in a trap—some kind of plot to kill any chance of victory over Kennedy—because you know goddamn well that the South Carolina delegation, even with the rest of their ’like-minded’ allies in the area, didn't have the delegates to hoist Thurmond of all people onto the ticket. There’s got to be something bigger going on. Regardless, there’s nothing you can do now, as throwing the staunch segregationist off the ticket would be political suicide in the key southern states you need to win over.<br><br>⠀⠀⠀⠀If there is some long-con to his placement as your running mate, Thurmond is none the wiser, smiling and waving to the crowds gathered in Charleston. It’s almost as if he genuinely believes he’s going to be vice president. It enrages you that he’s either too dumb to see the realities of your position against Bobby, or that he simply doesn’t care about you at all.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50013,
        "fields": {
            "first_name": "Richard",
            "last_name": "Nixon",
            "election": 4,
            "party": "Republican",
            "state": "South Carolina",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/PXiYolb.png",
            "ingame_image_url": "https://i.imgur.com/pfNVC3r.png",
            "role": "Former Vice President",
            "fullname": "Richard Nixon",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>You're fucked</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
          "model": "campaign_trail.candidate", // Good Long Desc
          "pk": 50014,
          "fields": {
              "first_name": "Russell",
              "last_name": "Long",
              "election": 4,
              "party": "Democratic",
              "state": "Louisiana",
              "priority": 1,
              "description": "<p></p>",
              "color_hex": "#0000FF",
              "secondary_color_hex": null,
              "is_active": 0,
              "image_url": "https://i.imgur.com/B8ziXug.png",
              "ingame_image_url": "https://i.imgur.com/T57rMr5.png",
              "role": "Vice President",
              "fullname": "Russell Long",
              "electoral_victory_message": "This guy wins!",
              "electoral_loss_message": "This guy loses!",
              "no_electoral_majority_message": "We all win?",
              "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Russell Long</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • Louisiana</b></center><p>⠀⠀⠀⠀Russell Long distinguished himself as a failure the moment he entered the national stage. While liberals were willing to ignore his presence on the ticket as a necessary sacrifice for winning, the segregationist scion proved incapable of holding up his end of the bargain. While Kennedy won the election, he did so without carrying any of the former Confederate states Long was supposed to win over. For this alone, Long was written off as dead weight before he had even assumed his position.<br><br>⠀⠀⠀⠀But quietly, this son of a fascist has begun to come into his own over the past few years. Whether it be by hook or by crook, Long has managed to stamp his name on the administration’s signature accomplishments. Although far from a star in any show, he can now claim something of a role. For him, that is more than enough.</p>",
              "candidate_score": 1,
              "running_mate": true
          }
      },
      {
          "model": "campaign_trail.candidate", // Good Byrd Desc
          "pk": 50015,
          "fields": {
              "first_name": "Robert",
              "last_name": "Byrd",
              "election": 4,
              "party": "Democratic",
              "state": "West Virginia",
              "priority": 1,
              "description": "<p>Put description here</p>",
              "color_hex": "#0000FF",
              "secondary_color_hex": null,
              "is_active": 0,
              "image_url": "https://i.imgur.com/neNqrJ8.png",
              "ingame_image_url": "https://i.imgur.com/qwUYoUd.png",
              "role": "Majority Whip",
              "fullname": "Robert Byrd",
              "electoral_victory_message": "This guy wins!",
              "electoral_loss_message": "This guy loses!",
              "no_electoral_majority_message": "We all win?",
              "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Robert Byrd</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • West Virginia</b></center><p>⠀⠀⠀⠀Ever since he escaped from his cell of Appalachian poverty to haunt the basements of the Hill, liberals have looked at the face of Robert Byrd and seen the devil. When he outwitted the Senate’s liberals to take the title of Majority Whip, it was yet another example of how far the nation and the party had fallen. But worry they did not. Men like Byrd were exactly why they had elected you—to fight against the reactionary right and its agents in the halls of power.<br><br>⠀⠀⠀⠀You saw things differently. You saw yourself in the man, how he came from nothing. You saw him not as an obstacle, but a vehicle. You’re convinced you were right. For years, Byrd has been your arm in the Senate, employing his manic work ethic to maneuver around the chamber’s dinosaurs. Now, with Long halfway back to his swamp, Byrd’s staff has informed yours of his willingness to be on your ticket. To you, nothing could make more sense.</p>",
              "candidate_score": 1,
              "running_mate": true
          }
      },
    // Third Party Trash
    {
        "model": "campaign_trail.candidate",
        "pk": 82,
        "fields": {
            "first_name": "",
            "last_name": "Bumpkin",
            "election": 4,
            "party": "Outrage",
            "state": "",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#75715e",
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
        "pk": 83,
        "fields": {
            "first_name": "",
            "last_name": "Fairies",
            "election": 4,
            "party": "Peace and Love",
            "state": "",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#c5dca0",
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
            "candidate": 80,
            "running_mate": 1002
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 1,
        "fields": {
            "candidate": 81,
            "running_mate": 50001
        }
    }
]

campaignTrail_temp.opponents_default_json = [
    {
        "election": 4,
        "candidates": [
            80,
            81,
            82,
            83
        ]
    }
]

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 4,
        "candidates": [
            80,
            81,
            82,
            83
        ]
    }
]

jet_data = {
    "headerColor": "#2d4443",
    "windowColor": "#e2dedc",
    "containerColor": "#2d4443",
    "innerWindowColor": "#dfdfd9",
    "bannerImageUrl": "https://imgur.com/Vzxjx7V",
    "backgroundImageUrl": "https://imgur.com/CH5WNG0",
    "endingTextColor": "#000000",
    "gameTitle": "Things That Never Were"
}

//#startcode

const containers = document.querySelectorAll('.container');
containers.forEach(function(container) {
    container.style.border = '1px solid #C9C9C9';  
});
const gameWindow = document.getElementById('game_window');
if (gameWindow) {
  gameWindow.style.border = '1px solid #C9C9C9';  
}

$("#dynamic-favicon").attr("href","https://i.imgur.com/mR2eKr1.png");
corrr = `<div style="font-size: 8px; font-family: monospace; color: white;">
    </div>
    `;
nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#2d4443";

nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#2D4443";

document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;

$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
$("#game_window")[0].style.backgroundImage = "url(https://i.imgur.com/39bg8Op.png)" 

$(".container")[0].style.backgroundColor = "#1F1D19";

document.body.background = "https://i.imgur.com/lRtDE0o.png";

document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";

document.body.background = "https://i.imgur.com/AW3OKHP.png";

document.head.innerHTML += "<style>#results_container {color:#000000;}</style>";

                
let changesInProgress = false;

// Define the MutationObserver
let masterObserver = new MutationObserver(masterFunction);


// Master function
function masterFunction() {
    if (changesInProgress) return;
    changesInProgress = true;
    masterObserver.disconnect();

    if(localStorage.getItem("hasAltColors")){
      addAltColorDropDown()
    }

    changesInProgress = false;
    masterObserver.observe(document.body, { childList: true, subtree: true });
}

masterObserver.observe(document.body, { childList: true, subtree: true });

function applyColorStyles() {
    let wordsToFind = ['Advisor Mode?','Change Election Night?', 'Select coalition difficulty:', 'Please select the election you will run in:', 'This scenario was made by', 'Please select your party:', 'Please select your candidate:', 'How would you like the seats to be allocated?', 'Select campaign difficulty:', 'Enable tooltips?'];

    walkAndReplace(document.body, wordsToFind);
}

const bodyElement = document.body;

async function appendStyle() {
    var metaTag=document.createElement('meta');
    metaTag.name = "viewport";
    metaTag.content = "width=device-width, initial-scale=1";
    document.getElementsByTagName('head')[0].appendChild(metaTag);

    if (!document.querySelector('#radio-option-style')) {
        let style = document.createElement('style');
        style.type = 'text/css';
        style.id = 'radio-option-style';
        style.innerHTML = `
        @font-face {
            font-family: 'Playbill';
            src: url('/fonts/Playbill.woff2') format('woff2'),
                url('/fonts/Playbill.ttf') format('truetype');
            font-weight: normal;
            font-style: normal;
        }
        .playbill-logo {
            background-color: #FFDC00; /* Yellow background */
            color: black;
            font-family: 'Playbill', serif;
            font-weight: bold;
            font-size: 24px;
            text-align: center;
            width: 541px;
            height: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .playbill-logo span {
            display: inline-block;
            transform: scaleX(1.3); /* Stretches the text horizontally */
            letter-spacing: 3px; /* Adjust letter spacing if needed */
        }

        @keyframes pulseGlow {
          0% {
            text-shadow: 0 0 5px #1F1D19, 0 0 10px #555045, 0 0 15px #BC331E;
          }
          50% {
            text-shadow: 0 0 10px #1F1D19, 0 0 20px #555045, 0 0 30px #BC331E;
          }
          100% {
            text-shadow: 0 0 5px #1F1D19, 0 0 10px #555045, 0 0 15px #BC331E;
          }
        }
        @keyframes txtcolor {
          0% {
            color: 0 0 5px #F8F8F8, 0 0 10px #555045, 0 0 15px #BC331E;
            text-shadow: 0 0 5px #1F1D19, 0 0 10px #555045, 0 0 15px #BC331E;
          }
          100% {
            color: 0 0 5px #040404, 0 0 10px #555045, 0 0 15px #F8F8F8;
            text-shadow: 0 0 5px #F8F8F8, 0 0 10px #F8F8F8, 0 0 15px #F8F8F8;
          }
        }
        #inner_window_1 {
          background-color: #1F1D19;
          height: 494px; 
          color: #F8F8F8;
        }
        #inner_window_1 p {
          animation: pulseGlow 2s infinite alternate;
        }

        @keyframes bgFadeS1 {
          0% {
            background-color: #1F1D19;
          }
          20% {
            background-color: #1F1D19;
          }
          100% {
            background-color: #3A3934;
          }
        }
        @keyframes bgFadeS2 {
          0% {
            background-color: #3A3934;
          }
          20% {
            background-color: #3A3934;
          }
          100% {
            background-color: #56524B;
          }
        }
        @keyframes bgFadeS3 {
          0% {
            background-color: #56524B;
          }
          20% {
            background-color: #56524B;
          }
          100% {
            background-color: #87857E;
          }
        }
        @keyframes bgFade2 {
          0% {
            background-color: #1F1D19;
          }
          20% {
            background-color: #1F1D19;
          }
          100% {
            background-color: #F8F8F8;
          }
        }
        @keyframes picFade {
         0% {
            opacity: 0; /* Fully transparent */
          }
          20% {
            opacity: 0;
          }
          100% {
            opacity: 1; /* Fully dark */
          }
        }

        #election_image {
          margin-left: 0px;
          margin-top: 0px;
          width:448px;
          height: 317px;
          background-image: 
            linear-gradient(to right, transparent, rgba(32, 30, 26, 1)), 
            url('https://i.imgur.com/nyGmGWf.gif'); 
          background-size: cover; 
          z-index: 1;
        }
        #election_image img{
          padding: 1px 1px; 
          border: 1px solid #C9C9C9;
          z-index: 0;
          opacity: 0;
        }
        

        #inner_window_2{
          background-color: #DFDFD9; 
          animation: bgFadeS1 1s ease-in-out forwards !important;
        }
        #election_description_window{
          background-color: #1F1D19;
          font-size:12.6px;
          height: 317px;          
        }
        #election_summary{
          text-align: right;
          width:auto;
          z-index: 0;
          color: #DFDFD9;
          position: absolute; 
          left:652px;
          top: 50px;
          text-shadow: 
            0px 0px 6px rgba(32, 29, 26, 0.3),
            0px 0px 8px rgba(32, 29, 26, 0.8),
            0px 0px 1px rgba(32, 29, 26, 1); 
        }
        #election_summary p {
          font-size: 14px;
          width: 645px;
          margin-left: -400px;
        }
        #election_id_button {
          position: absolute; 
          left:auto;
          top:auto;
          margin-left:-260px;
          margin-top:-4px;
        }
        #credits {
          position: relative;
          left:-253px;
          bottom: -90px;
        }
        #candidate_description_window {
          background-color: #1F1D19;
          overflow:hidden;
        }
        #running_mate_description_window {
          background-color: #1F1D19;
          overflow:hidden;
        }
  
        #opponent_selection_description_window {
            margin-left: 0px;
            margin-top: 0px;
            width: 912px;
            height: 317px;
            background-color: #1F1D19; /* Fallback background */
            // background-image: 
            //     linear-gradient(to right, transparent, rgba(32, 30, 26, 1)) , 
            //     url('https://i.imgur.com/1n3gWGS.png');
            background-repeat: no-repeat;
            background-size: 50% 100%, auto 100%; /* Ensures the gradient is only as wide as the image */
            background-position: left, left; /* Aligns both gradient and image to the left */
            z-index: 1;
            font-size: 12.6px;
        }

        #opponent_selection_description_window p:nth-of-type(1) {
          color: #DFDFD9;
          content: "";
        }
        #opponent_selection_description_window p:nth-of-type(2) {
          color: #DFDFD9;
          position: absolute; 
          top: 66px;
          left: 290px;
          width: 620px;
          text-align: left;
        }
        #opponent_selection_description_window p:nth-of-type(3) {
          color: #DFDFD9;
          content: "";
        }

        #inner_window_3 {
          animation: bgFadeS2 1s ease-in-out forwards !important;
        }
        #inner_window_4 {
          animation: bgFadeS3 1s ease-in-out forwards !important;
        }

        :root {
          --stroke-color: #BB321E;
          --fill-color: #1F1D19;
          --left-space: -434px; 
          --from-Scroll: 340%;
          --to-Scroll: -275.82%%;
        }

        #candidate_summary {
          margin-top: -15px;
          font-size: 15.6px;
          z-index: 0;
          color: #DFDFD9;
        }
        #running_mate_summary ul {
          padding-left: 0;
        }
        #running_mate_summary li:not(:first-child) {
            display: none;
        }
        #running_mate_summary li {
          margin-bottom: 4px; /* Adjust as needed */
        }
        #running_mate_summary {
          margin-top: -15px;
          font-size: 15px;
          z-index: 0;
          color: #DFDFD9;
        }

        #running_mate_summary li {
            display: block;
            text-indent: -9999px; /* Push "Name: " off-screen */
            overflow: hidden;
            white-space: nowrap;
        }

        #running_mate_summary li::after {
            content: " " attr(data-name); /* Keep only the actual name */
            text-indent: 0; /* Reset indent */
            display: inline-block;
        }

        @keyframes scrollLeft {
          from {
            transform: translateX(var(--from-Scroll));
          }
          to {
            transform: translateX(var(--to-Scroll));
          }
        }
        @keyframes scrollLeft {
          from {
            transform: translateX(320%);
          }
          to {
            transform: translateX(-295.82%);
          }
        }

        #candidate_summary p {
          font-family: "Bahnschrift SemiBold", "Bahnschrift", sans-serif;
          font-size: 26px;
          font-weight: bold;
          text-align: center;
          position: relative;
          color: #1F1D19; 
          display: inline-block;
          white-space: nowrap;
          margin-top: -2px;
          z-index: 1;
          animation: scrollLeft 32s linear infinite;
        }

        #candidate_summary p::before,
        #candidate_summary p::after {
          content: var(--text-content, "Default Text");
          position: absolute;
          top: 0;
          width: 100%;
          white-space: nowrap;
          color: var(--fill-color);
          z-index: -1; 
        }

        #candidate_summary p::before {
          transform: translateX(var(--left-space));
        }
        #candidate_summary p::after {
          transform: translateX(5px);
        }
        #candidate_summary p::before,
        #candidate_summary p::after {
          font-size: 24px;
          text-shadow: 
            1px 0 0 var(--stroke-color), 
            1px 1px 0 var(--stroke-color), 

            -1px 0 0 var(--stroke-color), 
            -1px 1px 0 var(--stroke-color), 

            -1px -1px 0 var(--stroke-color), 
            1px -1px 0 var(--stroke-color); 
        }

        #running_mate_image {
          width: 253px;
          height: 341px;
          margin-right: 20px;
          border:none;
          outline:none;
        }
        #running_mate_image img{
          width: 253px;
          height: 301px;
          padding: 1px 1px; 
          outline: 1px solid #C9C9C9;
          margin-top: 24px;
        }

        #candidate_image{
          width: 253px;
          height: 341px;
          margin-right: 20px;
          border:none;
          outline:none;
        }
        #candidate_image img{
          width: 253px;
          height: 301px;
          padding: 1px 1px; 
          outline: 1px solid #C9C9C9;
          margin-top: 24px;
        }
        #inner_window_4,
        #inner_window_3{
          background-color: #DFDFD9; 
          overflow: hidden;
        }

        .button_container {
            position: absolute;
            top: 265px;
            left: 13px; 
            display: flex; 
            gap: 20px;
            margin-top: 10px; 
        }

        .final_results_table {
            width: 432px !important;    
        }

        .final_results_table th, .final_results_table td {
            padding: 2px 1px; 
            border: 1px solid #ddd;
        }
        
        .map_footer {
            gap: 0px !important;  
        }

        #overall_election_details a, #recommended_reading_box a {color: #00f;}
        #recommended_reading_box { margin-left: auto; margin-right: auto; border-width: 2px; border-style: none none double; width: auto; background-image: url('https://i.imgur.com/7QVq556.png'); height: 27em; }

        #question_form   {
            font-family: Arial, "Helvetica Neue", Helvetica, sans-serif!important;
            font-size:1.12em!important;
            line-height: 1;
        }
        #question_form form[name="question"] input[type="radio"][name="game_answers"] {
            //accent-color: #4CAF50; 
            margin-left: -6px; /* Adjust this value to move the button left */
        }
        // #question_form .radio-group input[type="radio"] {
        //     margin-left: -30px; /* Adjust this value to move the button left */
        // }
        #question_form form[name="question"] label {
            display: inline-block;
            vertical-align: top;
            max-width: 97%; /* Limit the label width so it wraps at an appropriate length */
            margin-bottom: 7px; 
        }
        .inner_inner_window {
          display: flex;
          flex-direction: column;
        }
        .inner_inner_window h3{
            padding: 5px;
        }
        
        .campaign_trail_start_emphasis {
          background-color: #1F1D19;
        }

        #candidate_pic,
        #running_mate_pic,
        .inner_window_sign_display {
            height: 14em;
        }
        #candidate_pic {
            margin-left: 159px;
        }
        #running_mate_pic {
            margin-right: 159px;
        }
        .inner_window_sign_display {
            width: 27%;
        }
        #visit_window {
            height: auto;
        }
        #visit_content {
            height: 79%;
        }
        
        @keyframes show {
            0% {
                opacity: 0;
            }
            100% {
                opacity: 1;
            }
        }
        #election_night_content h3 {
            display: none;
        }
        #visit_content h3 {
            display: none;
        }
        #election_night_window img {
            opacity: 0.95;
            width: 260px; /* Adjust as needed */
            height: auto; /* Maintain aspect ratio */
            border: 1px solid transparent;
            outline: 1px solid #201F1A;
            box-shadow: none !important;
        }

        #visit_content img {
            opacity: 0.95;
            width: 260px; /* Adjust as needed */
            height: auto; /* Maintain aspect ratio */
            border: 1px solid transparent;
            outline: 1px solid #201F1A;
            box-shadow: none !important;
        }

        .overlay_window {
            border: none !important;
            top: 23px !important;
            box-shadow: rgba(0, 0, 0, 0.7) 0px 10px 15px;
            background: none !important;
            opacity: 0; 
            animation: show 150ms ease-in-out forwards;
        }

        .overlay_window:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #DFDFD9 !important;
            opacity: 0.95;
            border: 1px solid #201F1A;
            border-radius: 6px;
            z-index: -1;
        }

        #map_container {
          height: 30.78em
        }
        .description_window_small{
            height: 50%;
        }
        #map_footer{
            margin-top: auto !important;
        }

        #overall_details_container{
                height: 98%;
                overflow: auto;
        }

        #overall_result,
        #final_results_description,
        #election_summary{
            overflow: auto;
            overflow-x:hidden;
        }
        .overlay_window_content h3 {
            background-color: #DBD0D0;
        }
        .inner_inner_window h3 {
            background-color: #DBD0D0;
        }


    .text-box {
      position: relative;
      display: inline-block;
      color: white;
      padding: 10px;
    }

    .text-box::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: black;
      opacity: 0.5; /* Adjust transparency */
      z-index: -1; /* Puts it behind the text */
      border-radius: 5px;
    }

    .tooltip {
        position: absolute; 
        visibility: hidden; 
        opacity: 0;
        transition: opacity 0.3s ease, visibility 0s 0.3s; 
        pointer-events: none; 
    }

    .tooltip-container:hover .tooltip {
        pointer-events: auto; 
        transition-delay: 0s; 
        background-color: #201F1A;
        background-Image: url("https://i.imgur.com/sjCE31d.png");
        background-size: cover; 
        font-family: Arial, sans-serif !important;
        font-style: normal !important;
        box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
        text-align: left; 
        line-height: 1.2; 
    }

    .tooltip img {
        display: block; 
        margin: 0 auto -13px;
        // border: 1px solid #C9C9C9;
    }

    .mytooltipBLUE {
        position: relative;
        display: inline-block;
        cursor: pointer;
        text-decoration: none;
        font-style: italic; 
        color: #1F1E19;
        text-shadow: 0px 0px 2px rgba(44, 162, 215, 0.6); 
    }

    .mytooltipRED {
        position: relative;
        display: inline-block;
        cursor: pointer;
        text-decoration: none;
        font-style: italic; 
        color: #1F1E19;
        text-shadow: 0px 0px 2px rgba(187, 50, 30, 0.6);
    }

    .mytooltipBLUE .mytooltiptext {
        width: 240px;
        background: linear-gradient(rgba(81, 87, 84, 0.98), rgba(158, 168, 163, 0.95));
        color: black;
        text-align: center;
        border-radius: 6px;
        padding: 10px;
        position: absolute;
        z-index: 99;
        bottom: 60%;
        left: 30%;
        margin-left: -90px;
        opacity: 0;
        transition: opacity 0.3s;
        border: 1px solid black;
        pointer-events: none;
        font-size: 13px !important;
        line-height: 1.5em !important;
        font-weight: normal !important;
        font-style: normal !important;
        color: black !important;
        text-shadow: none !important;
    }

    .mytooltipRED .mytooltiptext {
        width: 240px;
        background: linear-gradient(rgba(81, 87, 84, 0.98), rgba(158, 168, 163, 0.95));
        color: black;
        text-align: center;
        border-radius: 6px;
        padding: 10px;
        position: absolute;
        z-index: 99;
        bottom: 60%;
        left: 30%;
        margin-left: -90px;
        opacity: 0;
        transition: opacity 0.3s;
        border: 1px solid black;
        pointer-events: none;
        font-size: 13px !important;
        line-height: 1.5em !important;
        font-weight: normal !important;
        font-style: normal !important;
        color: black !important;
        text-shadow: none !important;
    }

    .mytooltipBLUE .mytooltiptext img {
        max-width: 240px;
        height: auto;
        border: 1px solid black;
    }

    .mytooltipRED .mytooltiptext img {
        max-width: 240px;
        height: auto;
        border: 1px solid black;
    }

    .mytooltipBLUE:hover .mytooltiptext {
        opacity: 1;
        transition-delay: 0.5s;
    }

    .mytooltipRED:hover .mytooltiptext {
        opacity: 1;
        transition-delay: 0.5s;
    }

    .mytooltipBLUE:hover .bubble {
      opacity: 1;
      transition-delay: 0.5s;
    }

    .mytooltipRED:hover .bubble {
      opacity: 1;
      transition-delay: 0.5s;
    }
    .bubble {
      position: absolute;
      text-shadow: none;
      width: 250px;
      background: #fff;
      border-radius: 40px;
      padding: 24px;
      text-align: center;
      color: #000;
      opacity: 0;
      z-index: 99;
      bottom: 150%;  /* Shifted up further */
      left: -60px;  /* Shifted left more */
      margin-bottom: 10px;
      border: 1px solid black;
      pointer-events: none;
    }

    .bubble-bottom-left:before, .bubble-bottom-left:after {
    content: "";
    width: 0px;
    height: 0px;
    position: absolute;
    pointer-events: none;
    left: 62px;  /* Adjusted positioning */
    bottom: -28px;  /* Adjusted positioning */
    }

    .bubble-bottom-left:after {
    border-left: 35px solid black;
    border-right: 1px solid transparent;
    border-top: 1px solid transparent;
    border-bottom: 28px solid transparent;
    }

    .bubble-bottom-left:before {
    border-left: 24px solid #fff;
    border-right: 12px solid transparent;
    border-top: 12px solid #fff;
    border-bottom: 20px solid transparent;
    left: 63px;  /* Slight adjustment to position over the black triangle */
    bottom: -27px;  /* Slight adjustment to position over the black triangle */
    z-index: 100;  /* Make sure this is above the black triangle */
    }

    .mytooltip:hover .bubble-bottom-left:before,
    .mytooltip:hover .bubble-bottom-left:after {
    opacity: 1;
    }
    #election_image img {
    float: left;
    height:214px;
    width:300px;
    margin-right: 10px; /* To give some space between the image and the text */
    margin-bottom: -10px; /* To ensure there's space between the image and any content below */
    }

    #election_summary{
    overflow: visible;
    overflow-x:visible;
    margin-left: 5px;
    height: auto;
    }

    #inner_window_2,
    #inner_window_3,
    #inner_window_4{
    width:938px;
    height:562px;
    margin-left: auto;
    margin-right: auto;
    margin-top: auto;
    margin-top: auto;
    }
    #recommended_reading_box{
    height: 80%;
    overflow: auto;
    }
    .person_button{
    margin-top:0.2em
    }
        @media only screen and (max-width: 768px) {
            .inner_window_question,
            #results_container,
            #overall_details_container,
            #main_content_area_reading,
            #inner_window_2,
            #inner_window_3,
            #inner_window_4,
            #advisors{
                font-size: 1.8em;
            }#inner_window_2,
            #inner_window_3{

                height:82%;
            }
            .inner_window_question{
              max-height:395px;
            }
            #headquarter{
            overflow:auto;
            font-size:1.5em;
            }
            #inner_window_2 select,
                #inner_window_3 select,
                #inner_window_4 select {
                    font-size: 1em;
                    padding: 10px;
                }

                #inner_window_2 button,
                #inner_window_3 button,
                #inner_window_4 button,
                #game_window button,
                #headquarter button,
                #advisorsDiv button{
                    font-size: 1em;
                    line-height: 2em;
                }

            #inner_window_2,
            #inner_window_3,
            #inner_window_4{
                overflow:auto;
            }
            #opponent_selection_description_window,
            #election_year_form,
            #candidate_description_window,
            #running_mate_description_window,
            #opponent_selection_description_window{
                height: auto;
                overflow: visible;
                line-height: 1 !important; /* Adjust the number to your desired line height */
            }
            .person_summary#running_mate_summary p {
                line-height: 1 !important; /* Adjust the number to your desired line height */
            }
            #title_container{
              font-size:1.2em
            }
            #visit_window {
                font-size: 1.8em;
                width: 90%;
                left:5%;
            }
            .mobile-hide {
                display: none;
            }
            #drop_down_area_state {
                margin-left: auto;
                margin-right: auto;
            }
        }

        .tooltip-container {
          opacity: 1;
          transition-delay: 0.5s;
          border-bottom: 1px dotted blue; 
        }
        
        .tooltip {
            position: absolute;
            background-color: #333;
            color: #fff;
            padding: 8px;
            border-radius: 6px;
            opacity: 0;
            transition: opacity 0.3s;
            z-index: 1;
            max-width: 200px; 
            text-align: center; 
            left: 61%; 
            top: 4%; 
            transform: translate(-50px, 0px); 
        }
        
        .tooltip img {
            max-width: 50%; 
        }

        .rounded-box {
            display: flex;
            flex-direction: column;
            justify-content: center;
            border: 2px solid black;
            margin: 10px;
            background-color: white;
            border-radius: 4px;
            overflow: hidden;
        }

        #achievement-box {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background-color: #4CAF50;
          color: white;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 18px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          opacity: 0;
          transition: opacity 1s ease-in-out;
          z-index: 1000;
        }

        #achievement-box.visible {
          opacity: 1;
        }
        
        .hidden {
          display: none;
        }
        #game_window{
          display: flex;
          flex-direction: column;
          min-height: 587px;
        }
        #new_footer {
            margin: 0;
            padding: 0;
            margin-top: auto;
            transform: translateY(-8px); 
        }
        .inner_window_question {
            min-height: 321px;
            height: auto !important;
            display: flex;
            flex-direction: column;
        }
        .inner_inner_window {
            height: auto;
            transition: height 0.3s ease;
        }
        .inner_window_question p {
            margin: 0;
            padding: 0;
            margin-top: auto;
            transform: translateY(-4px); 
        }

        #question_form br { display: none; }

        #question_form form {
            display: grid;
            grid-template-columns: auto 1fr; 
            align-items: start;         
            row-gap: 0;
            max-width: 930px
        }

        #question_form input[type="radio"] {
            grid-column: 1;
            margin: 0;
            margin-right: -3px;
            align-self: center;           
            transform: translateY(-1px); 
        }

        #question_form input[type="radio"] + label {
            grid-column: 2;
            display: block;                  
            padding: 3px 6px; 
            margin: 0;      
            line-height: 1.2;
            border: none; 
            border-bottom: 1px solid #ccc; 
            background: #f9f9f9;
            transition: background-color .2s, border-color .2s;
            cursor: pointer;
            width: min(100%, 930px);
        }

        #question_form form > input[type="radio"]:last-of-type + label {
            border-bottom: none;
        }

        #question_form label {
            font-size: 14px;
            font-weight: 400; 
            margin: 1px; /* prevent any bottom margin */
            line-height: 1.2;
        }

        #question_form input[type="radio"]:checked + label {
            background: #EDF3F7;
            border-bottom-color: #548EAD;
        }

        #question_form input[type="radio"] + label:hover,
        #question_form input[type="radio"] + label:focus {
            font-size: 14px;
            font-weight: 400; 
            background: #f1f1f1;
        }

        @media only screen and (max-width: 768px) {
            .inner_window_question {
                height: auto !important;
                min-height: 0 !important;
                max-height: none !important;
                position: static !important;
                top: auto !important;
                bottom: auto !important;
                flex: 0 1 auto !important;
                align-self: auto !important;
                grid-row: auto !important;
                grid-column: auto !important;
                justify-self: auto !important;
                display: flow-root !important;  
                overflow: visible !important;
                box-sizing: border-box !important;
                max-height: 395px;
            }
            .inner_window_question > :first-child { margin-top: 0; }
            .inner_window_question > :last-child  { margin-bottom: 0; }

            .inner_window_question,
            #results_container,
            #overall_details_container,
            #main_content_area_reading,
            #inner_window_2,
            #inner_window_3,
            #inner_window_4,
            #advisors {
                font-size: 1.8em;
            }

            #inner_window_2,
            #inner_window_3 {
                height: 82%;
            }

            #headquarter {
                overflow: auto;
                font-size: 1.5em;
            }

            #inner_window_2 select,
            #inner_window_3 select,
            #inner_window_4 select {
                font-size: 1em;
                padding: 10px;
            }

            #inner_window_2 button,
            #inner_window_3 button,
            #inner_window_4 button,
            #game_window button,
            #headquarter button,
            #advisorsDiv button {
                font-size: 1em;
                line-height: 2em;
            }

            #inner_window_2,
            #inner_window_3,
            #inner_window_4 {
                overflow: auto;
            }

            #opponent_selection_description_window,
            #election_year_form,
            #candidate_description_window,
            #running_mate_description_window,
            #opponent_selection_description_window {
                height: auto;
                overflow: visible;
                line-height: 1 !important;
            }

            .person_summary#running_mate_summary p {
                line-height: 1 !important;
            }

            #title_container {
                font-size: 1.2em;
            }

            #visit_window {
                font-size: 1.8em;
                width: 90%;
                left: 5%;
            }

            .mobile-hide {
                display: none;
            }

            #drop_down_area_state {
                margin-left: auto;
                margin-right: auto;
            }

            html, body {
                height: 100%;
                margin: 0;
                padding: 0;
            }
            body {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
            }

            #main_content_area_reading {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
                min-height: 100dvh;
                flex: 1 1 auto;
            }

            #game_window {
                flex: 1 1 auto;
                min-height: clamp(360px, 40vh, 587px); 
                height: auto;
                align-self: stretch;
                overflow: visible;
                box-sizing: border-box;
                background-position: center bottom;
                background-repeat: no-repeat;
                background-size: cover;
            }

            body #new_footer {
                order: 9999;                
                margin-top: auto;     
                position: static !important;   
                display: flex !important;   
                flex-wrap: nowrap !important;
                justify-content: center; 
                align-items: center;            
                gap: 10px;                    
                align-self: center !important;
                width: auto !important;
                max-width: 900px !important;
                margin: 12px auto 0 !important;
                padding-inline: 12px;
                overflow: hidden;
                box-sizing: border-box;
            }

            #new_footer img,
            #new_footer video,
            #new_footer canvas {
                width: 100%;       
                height: auto; 
                max-width: 100%;
                display: block;
                object-fit: contain;
            }

            #new_footer {
                container-type: inline-size;
            }

            #new_footer > * {
                min-width: 0;
                flex: 0 1 auto;
            }

            #new_footer :is(p, span, a, button) {
                white-space: nowrap;               
                overflow: hidden;                  
                text-overflow: ellipsis;           
                font-size: clamp(12px, 3.2cqw, 16px);
                line-height: 1.2;
            }

            #question_form input[type="radio"] {
                width: 1.3em;
                height: 1.3em;
                margin: 0 10px 0 0;
                transform: none;
                align-self: center;
            }

            #question_form input[type="radio"] {
                width: 1.3em;
                height: 1.3em;
                margin: 0 10px 0 0;
                transform: none;
                align-self: center;
            }

            #question_form input[type="radio"] + label {
                font-size: clamp(16px, 4.2vw, 20px);
                line-height: 1.3;
                padding: 10px 12px;
                min-height: 44px;
            }

            #question_form button,
            #inner_window_2 button,
            #inner_window_3 button,
            #inner_window_4 button,
            #game_window button,
            #headquarter button,
            #advisorsDiv button {
                font-size: clamp(16px, 4.2vw, 20px);
                line-height: 1.2;
                padding: 10px 16px;
                min-height: 44px;
            }

            // img.person_image {
            //     transform: scale(0.7);
            //     transform-origin: top left;
            // }
            #final_results_description {
                font-size: initial !important;   
                line-height: normal !important; 
                width: auto !important;       
                max-width: 100% !important;  
            }

            #opponent_selection_description_window {
                min-height:288px;
                width:auto;
            }
        }
        `;
        
        document.head.appendChild(style);
    }
}
appendStyle();

var invisibleElement = document.createElement('div');
invisibleElement.style.display = 'none';
invisibleElement.id = 'my-invisible-element';
document.body.appendChild(invisibleElement);

e = campaignTrail_temp

var c = 80;
var storedChar = 0;
const startScreenUpdater = setInterval(function() {
	const initialButton = document.getElementById("election_id_button");
	const runningMateButton = document.getElementById("running_mate_id_button");
	const candidateButton = document.getElementById("candidate_id_button");
	const finalScreenBB = document.getElementById("opponent_selection_id_back");
	const difficultySelect = document.getElementById("difficulty_level_id");
	const finalScreenID = document.getElementById("opponent_selection_id_button");
	const modeSelection = document.getElementById("opponent_selection_description_window");
	const window = document.getElementById("inner_window_4");
	const gamemode = document.getElementById("game_options");
  const candbackb = document.getElementById("candidate_id_back");
  var selectElement = document.getElementById('candidate_id');
  var gamemodElem = document.getElementById('game_type_id');
  if(!(localStorage.getItem("hasWon"))){
    for (let i = selectElement.options.length - 1; i >= 0; i--) {
      if (selectElement.options[i].value === '81') {
          selectElement.remove(i);
      }
    }
  }

	if(initialButton) { // reset theme at main menu
		document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";
    document.forms["election_year"].querySelector("h3").innerHTML = "<span style=\"color:#BB311C; text-shadow: 2px 2px rgb(0, 0, 0);\">Act I, Scene One</span>"
    document.getElementById("election_id_button").textContent = "\"Hello?\"";
    if(c && c != 80){
      c = 80;
      storedChar = 99;
    }
	}
  
	if(runningMateButton) { // skip VP for Republican
		// if(e.candidate_id == 81) {
			console.log("clicked");
			runningMateButton.click();
      observer.disconnect()
		// }
	}
	if(runningMateButton) { // skip VP for Republican
		if(e.candidate_id == 81) {
			console.log("clicked");
			runningMateButton.click();
      observer.disconnect()
		}
	}
	if(candidateButton) { // change theme on candidate viewing
    if(candbackb){
      candbackb.remove()
    }
		c = document.getElementById("candidate_id").value;
    console.log(c + "   " + storedChar);
		if(c == 80 && storedChar != 80) {
      e.ElectionPopup = "Election night is here. Make a wish, Bobby."
      setTimeout(() => {
        document.forms["candidate"].querySelector("h3").innerHTML = "<span style=\"color:#BB311C; text-shadow: 2px 2px rgb(0, 0, 0);\">Please select your character:</span>"
        document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";
        document.getElementById("candidate_summary").innerHTML = "<p class=\"descstats\" style=\"color:#BB321E;\">Robert Kennedy</p><span style=\"font-size:14px;\">⠀<br><span>⠀⠀⠀⠀<b style=\"color:#BB321E; font-size: 17px;\">Bobby Kennedy</b> is the President of the United States and a mass of contradictions. He is an agent of the shadows and a magnetic and hypnotizing performer. He oversaw integration of the South and is a figure of white rage. He is an anti-establishment icon and princeling. A hawkish dove. A radical liberal. A popular loner. He has no great legislative legacy, has founded no great institutions, and yet embodies in himself the possibility of redemptive change.<br><br>⠀⠀⠀⠀The performer playing this role should be able to capture Kennedy’s intensity, his adolescent, self-aggrandizing conviction that he alone must end an inherited war, heal a fractured party, undo his predecessor’s welfare system, and shepherd a nation still trying to decide if it should grow past the traumas of the previous decade or regress to an earlier age. While disguised by a constant, simmering rage, Bobby’s most essential characteristic is a deep loneliness, spurred by a fear that allowing others in will only bring him more hurt.<br><br><i>Ideal performer for this role is a male in their mid 40s in the tenor range.</i><br><br></div>";
        let descText = "• Robert Kennedy • Robert Kennedy • Robert Kennedy • Robert Kennedy • Robert Kennedy • Robert Kennedy •"
        document.documentElement.style.setProperty("--left-space", -1155 + "px");
        document.documentElement.style.setProperty("--stroke-color", "#BB321E");
        document.documentElement.style.setProperty("--text-content", `"${descText}"`);
        //document.getElementById("candidate_summary").innerHTML = "<ul><li>Role: Robert Kennedy</li>        <li>Attributes: Male, Mid 40s</li>        <li>Voice: Tenor</li>        </ul><span style=\"color:#BB321E\">Bobby Kennedy</span> is the President of the United States and a mass of contradictions. He is an agent of the shadows and a magnetic and hypnotizing performer. He oversaw integration of the South and is a figure of white rage. He is an anti-establishment icon and princeling. A hawkish dove. A radical liberal. A popular loner. He has no great legislative legacy, has founded no great institutions, and yet embodies in himself the possibility of redemptive change.<br><br>The performer playing this role should be able to capture Kennedy’s intensity, his adolescent, self-aggrandizing conviction that he alone must end an inherited war, heal a fractured party, undo his predecessor’s welfare system, and shepherd a nation still trying to decide if it should grow past the traumas of the previous decade or regress to an earlier age. While disguised by a constant, simmering rage, Bobby’s most essential characteristic is a deep loneliness, spurred by a fear that allowing others in will only bring him more hurt.<br><br></div>";
        storedChar = c;
      }, 15);
      if(playlist != rfk_playlist){
        changePlaylist(rfk_playlist);
        changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
        color = "#B42D1B";
        document.documentElement.style.setProperty('--slider-color', color);
        const style = document.createElement("style");
        style.textContent = `
          #player {
              border: 1px solid #C9C9C9; /* Add your desired border style */
              display: flex;
              flex-direction: row;
              height:191px;
              background-Image: url("https://i.imgur.com/nNt9E10.png");
            }
          
            #display-box {
              display: flex;
              align-items: center;
              width: 50%;
            }
          
            #cover {
              width: 176px;
              height:176px;
            }
          
            #info-container {
              display: flex;
              flex-direction: row;
              height:173px;
              width:800px;
              margin-top: 0px;
            }
            #info-container p {
              white-space: nowrap;
            }
            #info-container h3 {
              white-space: nowrap;
            }
            #controls-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin: 10px;
              width:100%;
              padding-top:15px;
            }
            #controls {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-direction: row;
              margin-left: -298px;
              margin-top: 135px;
              width: 100%;
              gap: 0px
            }
            #progress-bar-container {
              height:18px;
              width:558px;
              margin-left: -230px;
              margin-Top: -45px;
              border-radius: 5px
            }
            
            #progress-bar {
              width: 100%;
              height: 100%;
              margin-left: -29px;
              margin-Top: 124px;
              appearance: none;
              background-image: url("https://i.imgur.com/eFPTv7f.png");
              border: none; 
            }
          
            #song-info {
              margin-left: 109px;
              margin-top: 13px;
              width: 100%;
              padding:5px;
            }
            .is-vertical #volumeSlider {
              width: 173px;
            }

            #prevButton {
                width: auto;
                height: auto;
                max-width: none;
                max-height: none;
            }
            #progress-bar::-webkit-progress-bar {
                background-color: transparent; /* Background color of the progress bar */
            }
            #progress-bar::-webkit-progress-value {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-moz-progress-bar {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-ms-fill {
                background-color: ${color}; /* Color of the progress value */
            }

            .is-vertical {
              height: 173px;
              width: 30px;
              display: flex;
              justify-content: center;
              align-items: center;
              transform: rotate(-90deg); /* Rotate to make it vertical */
              transform-origin: center;
            }

            #volume-container {
              display: flex;
              flex-direction: column;
              align-items: center;
            }

            .is-vertical {
              writing-mode: bt-lr; /* bottom to top */
              -webkit-appearance: slider-vertical;
              appearance: none;
              width: 20px;
              height: 200px;
              display: flex;
              justify-content: center;
            }

            /* Slider base */
            #volumeSlider {
              width: 100%;
              height: 100%;
              -webkit-appearance: none;
              appearance: none;
              background: transparent;
              cursor: pointer;
              border-left: 3px solid var(--slider-color);
              border-right: 3px solid var(--slider-color);
              padding-top: 3px;
              padding-bottom: 3px;
            }

            /* Track */
            #volumeSlider::-webkit-slider-runnable-track {
              width: 100%;
              height: 100%;
              background: var(--slider-color);
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-track {
              background: var(--slider-color);
              width: 100%;
              height: 100%;
              border-radius: 0px;
            }

            /* Thumb */
            #volumeSlider::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              background: var(--slider-color);
              border: none;
              width: 15px;
              height: 4px;
              margin-top: -4px;
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-thumb {
              background: var(--slider-color);
              border: 1px solid var(--slider-color); 
              width: 15px;
              height: 4px;
              border-radius: 0px;
            }
          `;
        document.head.appendChild(style);
      }
		}
		else if(c == 81 && storedChar != 81) {
      e.ElectionPopup = "Election night is here. Cross your fingers, Rogers."
      setTimeout(() => {
        document.forms["candidate"].querySelector("h3").innerHTML = "<span style=\"color:#2DA3D7; text-shadow: 2px 2px rgb(0, 0, 0);\">Please select your character:</span>"
        document.getElementById("header").src = "https://i.imgur.com/8i09vEG.png";
        document.getElementById("candidate_summary").innerHTML = "<p class=\"descstats\" style=\"color:#2DA3D7;\">Rogers Morton</p><span style=\"font-size:14px;\">⠀<br><span>⠀⠀⠀⠀<b style=\"color:#2DA3D7; font-size: 17px;\">Rogers Morton</b> is the Chairman of the Republican National Committee. While he is physically imposing—standing six foot and eight inches tall—he is always trying to make himself smaller, more marginal. He does not want to be the central player in this drama of American politics. He yearns for a place outside the spotlight, in a supporting role, the chorus, or—better yet—as a mere spectator. <br><br>⠀⠀⠀⠀The performer playing this role should capture Morton’s geniality, his excessive deference for others. Highly expressive and almost childlike in his earnestness, Morton wants to fulfill his obligations to the flagging party that Nixon put him in charge of. This desire, in turn, allows him to rationalize various unsavory and dubious actions. Beneath his Boy Scout demeanor, Rogers’s most essential characteristics are his desire to be well-liked and a deep fear that people only tolerate him because he is useful.<br><br><i>Ideal performer for this role is a male in their late 50s in the bass-baritone range.</i><br><br></div>";
        let descText = "• Rogers Morton • Rogers Morton • Rogers Morton • Rogers Morton • Rogers Morton • Rogers Morton •"
        document.documentElement.style.setProperty("--left-space", -1086 + "px");
        document.documentElement.style.setProperty("--stroke-color", "#2DA3D7");
        document.documentElement.style.setProperty("--text-content", `"${descText}"`);
        //document.getElementById("candidate_summary").innerHTML = "<ul><li>Role: Rogers Morton</li><li>Attributes: Male, Later 50s</li><li>Voice: Bass-Baritone </li></ul>Rogers Morton is the Chairman of the Republican National Committee. While he is physically imposing—standing six foot and eight inches tall—he is always trying to make himself smaller, more marginal. He does not want to be the central player in this drama of American politics. He yearns for a place outside the spotlight, in a supporting role, the chorus, or—better yet—as a mere spectator. <br><br>The performer playing this role should capture Morton’s geniality, his excessive deference for others. Highly expressive and almost childlike in his earnestness, Morton wants to fulfill his obligations to the flagging party that Nixon put him in charge of. This desire, in turn, allows him to rationalize various unsavory and dubious actions. Beneath his Boy Scout demeanor, Rogers’s most essential characteristics are his desire to be well-liked and a deep fear that people only tolerate him because he is useful.<br><br></div>";
        storedChar = c;
      }, 15);
      if(playlist != rep_playlist){
        changePlaylist(rep_playlist);
        changePlayerStyle("https://i.imgur.com/8SKzKLX.png", "#02A6CF");
        color = "#02A6CF";
        document.documentElement.style.setProperty('--slider-color', color);
        const style = document.createElement("style");
        style.textContent = `
          #player {
              border: 1px solid #C9C9C9; /* Add your desired border style */
              display: flex;
              flex-direction: row;
              height:191px;
              background-Image: url("https://i.imgur.com/nNt9E10.png");
            }
          
            #display-box {
              display: flex;
              align-items: center;
              width: 50%;
            }
          
            #cover {
              width: 176px;
              height:176px;
            }
          
            #info-container {
              display: flex;
              flex-direction: row;
              height:173px;
              width:800px;
              margin-top: 0px;
            }
            #info-container p {
              white-space: nowrap;
            }
            #info-container h3 {
              white-space: nowrap;
            }
            #controls-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin: 10px;
              width:100%;
              padding-top:15px;
            }
            #controls {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-direction: row;
              margin-left: -298px;
              margin-top: 135px;
              width: 100%;
              gap: 0px
            }
            #progress-bar-container {
              height:18px;
              width:558px;
              margin-left: -230px;
              margin-Top: -45px;
              border-radius: 5px
            }
            
            #progress-bar {
              width: 100%;
              height: 100%;
              margin-left: -29px;
              margin-Top: 124px;
              appearance: none;
              background-image: url("https://i.imgur.com/eFPTv7f.png");
              border: none; 
            }
          
            #song-info {
              margin-left: 109px;
              margin-top: 13px;
              width: 100%;
              padding:5px;
            }
            .is-vertical #volumeSlider {
              width: 173px;
            }

            #prevButton {
                width: auto;
                height: auto;
                max-width: none;
                max-height: none;
            }
            #progress-bar::-webkit-progress-bar {
                background-color: transparent; /* Background color of the progress bar */
            }
            #progress-bar::-webkit-progress-value {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-moz-progress-bar {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-ms-fill {
                background-color: ${color}; /* Color of the progress value */
            }

            .is-vertical {
              height: 173px;
              width: 30px;
              display: flex;
              justify-content: center;
              align-items: center;
              transform: rotate(-90deg); /* Rotate to make it vertical */
              transform-origin: center;
            }

            #volume-container {
              display: flex;
              flex-direction: column;
              align-items: center;
            }

            .is-vertical {
              writing-mode: bt-lr; /* bottom to top */
              -webkit-appearance: slider-vertical;
              appearance: none;
              width: 20px;
              height: 200px;
              display: flex;
              justify-content: center;
            }

            /* Slider base */
            #volumeSlider {
              width: 100%;
              height: 100%;
              -webkit-appearance: none;
              appearance: none;
              background: transparent;
              cursor: pointer;
              border-left: 3px solid var(--slider-color);
              border-right: 3px solid var(--slider-color);
              padding-top: 3px;
              padding-bottom: 3px;
            }

            /* Track */
            #volumeSlider::-webkit-slider-runnable-track {
              width: 100%;
              height: 100%;
              background: var(--slider-color);
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-track {
              background: var(--slider-color);
              width: 100%;
              height: 100%;
              border-radius: 0px;
            }

            /* Thumb */
            #volumeSlider::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              background: var(--slider-color);
              border: none;
              width: 15px;
              height: 4px;
              margin-top: -4px;
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-thumb {
              background: var(--slider-color);
              border: 1px solid var(--slider-color); 
              width: 15px;
              height: 4px;
              border-radius: 0px;
            }
          `;
        document.head.appendChild(style);
      }
		}
	}
  if(gamemode){
    setTimeout(() => {
        let paragraphs = document.querySelectorAll("#opponent_selection_description_window p");
        if (paragraphs.length > 0) paragraphs[0].innerHTML = "";
        if (paragraphs.length > 2) paragraphs[2].innerHTML = "";
        if(c == 80){
          if (paragraphs.length > 1) paragraphs[1].innerHTML = "<b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: Hey, Bob. It’s Kenneth O’Donnell. Returning your call on the uhh… upcoming cycle.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Yeah? <br><br><b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: Rough business. You’re winning on personality right now, but, well, I’m looking at the numbers and I think the honeymoon period is over. Between the economy, Vietnam… People don’t see you as in control.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Christ. What do you suggest?<br><br><b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: To get the numbers up? Wouldn’t hurt to get some accomplishments under your belt. Ease up on the sermons. Maybe make nice with the usual critics. Hoover. Byrd.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Mm-hm.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: Look, I’m not trying to blow smoke up your ass. Winning here will be tough.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Jack never would have had these problems, you know."
          let bgSet = document.getElementById("opponent_selection_description_window");
          if (bgSet) {
              let lastBg = "https://i.imgur.com/stTPGfB.png";
              bgSet.style.backgroundImage = 
                  `linear-gradient(to right, transparent, rgba(32, 30, 26, 1)), url(${lastBg})`;
          }
        }
        else{
          if (paragraphs.length > 1) paragraphs[1].innerHTML = "<b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: Rogers. It's Nixon. I've been uhhh... monitoring the situation, as it were.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1);\">MORTON</b>: Oh God.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: It seems to me that the problem this cycle is two-fold. First, you have the matter of Congress. The system's rigged against Republicans. Always has been. Gumming up the works requires the party to be creative. New alliances. You know.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1);\">MORTON</b>: And the second...?<br><br><b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: It's getting the nuts to play ball. Goldwater. The, uh, Buckleys. They have no... strategy... but they have the enthusiasm. They're who the party needs for a comeback. The kind of people I need for... well...<br><br><b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1);\">MORTON</b>: Dick, I'm sorry, but I'm getting another call. Is there anything else?<br><br><b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: No. No... I... uh... You're a good man. There'll be a lot of fellows trying to take advantage of that. Just... keep the faith.";
          let bgSet = document.getElementById("opponent_selection_description_window");
          if (bgSet) {
              let lastBg = "https://i.imgur.com/1n3gWGS.png";
              bgSet.style.backgroundImage = 
                  `linear-gradient(to right, transparent, rgba(32, 30, 26, 1)), url(${lastBg})`;
          }
        }
    }, 15);
    for (let i = gamemodElem.options.length - 1; i >= 0; i--) {
      if (gamemodElem.options[i].value === '2') {
          gamemodElem.remove(i);
      }
    }
  }
	if(finalScreenID) { // delete back button and delete the interval

		finalScreenBB.remove();
		const dropdown = document.getElementById("difficulty_level_id");

    dropdown.addEventListener("input", () => {
        e.difficultychosen = dropdown.value;
    });

		//modeSelection.remove();
		
		//window.remove();
		
		// const gameplay = document.createElement("div");
		// gameplay.className("description_window_small");
		// window.appendChild(gameplay);
				
		// if(e.candidate_id == 1001) {
		// 	const kennedyGameplay = document.createElement("p");
		// 	const node = document.createTextNode("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
		// 	kennedyGameplay.appendChild(node);
		// 	document.getElementById("gameplay").appendChild(kennedyGameplay);
		// }
		if(e.candidate_id == 81) {
      campaignTrail_temp.election_json[0].fields.advisor_url = "https://i.imgur.com/vQqeIRx.gif"
		}

		var id = e.candidate_json.map(p=>p.pk).indexOf(81)
        e.candidate_json[id].fields.first_name = ""
        e.candidate_json[id].fields.last_name = "The Republicans"
        ///campaignTrail_temp.election_json[0].fields.advisor_url = "https://i.imgur.com/vQqeIRx.gif"
		clearInterval(startScreenUpdater);
	}
}, 1);



const callback = (mutationList, observer) => {
    visitWindow = document.getElementsByClassName("overlay_window")[0];

    if(visitWindow == null || visitWindow.classList.contains("done")) {
        return;
    }
    visitWindow.classList.add("done");
    visitWindow.classList.add("window");
    let titleBar = visitWindow.querySelector("h3");
    titleBar.classList.add("title-bar");
    titleBar.classList.add("title-bar-text")
    titleBar.style.paddingLeft = "3px";
};

class Song {
  constructor(title, artist, coverLink, audioLink) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;
    this.audioLink = audioLink;
  }
  getTitle() {
    return this.title;
  }

  getArtist() {
    return this.artist;
  }

  getCoverLink() {
    return this.coverLink;
  }

  getAudioLink() {
    return this.audioLink;
  }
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
    this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
  }

  playPrevious() {
    this.currentSongIndex = (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
  }
}
window.Playlist=Playlist
window.Song=Song

function changePlaylist(newPlaylist) {
  playlist = newPlaylist;
  playlist.currentSongIndex = 0;
  updateUI(playlist);
  const audio = document.getElementById("audio");
  audio.src = playlist.getCurrentSong().audioLink;
  audio.play();
}
window.changePlaylist=changePlaylist

function updateUI(playlist) {
    const currentSong = playlist.getCurrentSong();
    var player = document.getElementById("player");
    player.querySelector("#cover").src = currentSong.getCoverLink();
    player.querySelector("#title").textContent = currentSong.getTitle();
    player.querySelector("#artist").textContent = currentSong.getArtist();
}

window.updateUI=updateUI

function setupMusicPlayer() {
  playlist = new Playlist();
  rfk_playlist = new Playlist();
  rep_playlist = new Playlist();

  const song1_RFK = new Song(
    "Dean Jones",
    "Company",
    "https://i.imgur.com/4aRIys9.png",
    "https://audio.jukehost.co.uk/1MrAYcjHVGI1ldMQoLvEFkByR0qNtldI"
  );
  const song1_REP = new Song(
    "Robert Morse",
    "I Believe in You",
    "https://i.imgur.com/Ets8X5z.png",
    "https://audio.jukehost.co.uk/mADm02cj0T8ouVlDG94zb9BxGN2yx6Tr"
  );
  
  const song2 = new Song(
    "Paul McCartney",
    "Dear Boy",
    "https://i.imgur.com/cMRraQk.png",
    "https://audio.jukehost.co.uk/ZZVLpos0tLqOCSi0CSKFdlSoAbfbfRZl"
  );

  const song3 = new Song(
    "Paul McCartney",
    "Uncle Albert/Admiral Halsey",
    "https://i.imgur.com/cMRraQk.png",
    "https://audio.jukehost.co.uk/bKLFsbsVrlir9M2QXxm27CMzdW85113U"
  );

  const song4 = new Song(
    "Al Green",
    "I'm Still in Love with You",
    "https://i.imgur.com/Pw9Jidu.png",
    "https://audio.jukehost.co.uk/Be83hVY5wR1x2xcjVLaxHguuZ2Quyy0A"
  );

  const song5 = new Song(
    "David Ruffin",
    "My Whole World Ended",
    "https://i.imgur.com/qVVtZuR.png",
    "https://audio.jukehost.co.uk/GLV4WY4TywEf4sA1n4nOdVk9zqTaWkjO"
  );

  const song6 = new Song(
    "The Moody Blues",
    "Nights In White Satin",
    "https://i.imgur.com/0FbXJ7e.png",
    "https://audio.jukehost.co.uk/UP4ZQQVhMJXrRIJEkIdoCDOAKGAPdYsB"
  );

    playlist.addSong(song1_RFK);
    playlist.addSong(song2);
    playlist.addSong(song3);
    playlist.addSong(song4);
    playlist.addSong(song5);
    playlist.addSong(song6);

    rfk_playlist.addSong(song1_RFK);
    rfk_playlist.addSong(song2);
    rfk_playlist.addSong(song3);
    rfk_playlist.addSong(song4);
    rfk_playlist.addSong(song5);
    rfk_playlist.addSong(song6);

    rep_playlist.addSong(song1_REP);
    rep_playlist.addSong(song2);
    rep_playlist.addSong(song3);
    rep_playlist.addSong(song4);
    rep_playlist.addSong(song5);
    rep_playlist.addSong(song6);
  
    const playerContainer = document.createElement("div");
    playerContainer.id = "player";
  
   const displayBox = document.createElement("div");
  displayBox.id = "display-box";
  
  const coverElement = document.createElement("img");
  coverElement.id = "cover";
  displayBox.appendChild(coverElement);
  coverElement.style.marginLeft = "10px";
  
  const infoContainer = document.createElement("div");
  infoContainer.id = "info-container";
  infoContainer.style.color = "#B42D1B"; // Set text color to white
  
  const songInfo = document.createElement("div");
  songInfo.id = "song-info";
  
  const titleElement = document.createElement("h3");
  titleElement.id = "title";
  titleElement.style.fontFamily = "Arial, sans-serif"; 
  titleElement.style.fontSize = "18px";
  titleElement.style.fontWeight = 'bold'; 
  titleElement.style.marginBottom = "1px"; 
  songInfo.appendChild(titleElement);
  
  const artistElement = document.createElement("p");
  artistElement.id = "artist";
  artistElement.style.fontFamily = "Arial, sans-serif"; 
  artistElement.style.fontSize = "28px";
  artistElement.style.fontWeight = 'bold'; 
  artistElement.style.marginTop = "1px"; 
  songInfo.appendChild(artistElement);
  
  infoContainer.appendChild(songInfo);
  displayBox.appendChild(infoContainer);
  
  playerContainer.appendChild(displayBox);
  
  const controlsContainer = document.createElement("div");
  controlsContainer.id = "controls-container";
  
  const controls = document.createElement("div");
  controls.id = "controls";

  const progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progress-bar-container";
  
    const progressBar = document.createElement("progress");
    progressBar.type = "range";
    progressBar.id = "progress-bar";
    progressBar.value = "0";
    progressBar.max = "100";
  
  
    progressBarContainer.appendChild(progressBar);
    controlsContainer.appendChild(progressBarContainer);
    playerContainer.appendChild(controlsContainer);

  const prevButton = document.createElement("img");
  prevButton.id = "prevButton";
  prevButton.src = "https://i.imgur.com/xMYtRDA.png";
  prevButton.alt = "Previous";
  prevButton.style.width = "38px"; 
  prevButton.style.height = "35px"; 
  prevButton.style.marginRight = "18px";
  //prevButton.style.marginTop = "10px"; 
  controls.appendChild(prevButton);
  
  const playPauseButton = document.createElement("img");
  playPauseButton.id = "playPauseButton";
  playPauseButton.src = "https://i.imgur.com/KRddgx9.png"; // Set the default play image
  playPauseButton.alt = "Play/Pause";
  playPauseButton.style.width = "57px"; 
  playPauseButton.style.height = "35px"; 
  controls.appendChild(playPauseButton);
  
  const nextButton = document.createElement("img");
  nextButton.id = "nextButton";
  nextButton.src = "https://i.imgur.com/4NPX2k5.png";
  nextButton.alt = "Next";
  nextButton.style.width = "38px"; 
  nextButton.style.height = "35px"; 
  nextButton.style.marginLeft = "18px";
  controls.appendChild(nextButton);
  
  controlsContainer.appendChild(controls);
  
  playPauseButton.addEventListener("click", function () {
    const audio = document.getElementById("audio");
    if (audio.paused) {
      audio.play();
      playPauseButton.src = ppBTN; // Set the pause image
    } else {
      audio.pause();
      playPauseButton.src = ppBTN_pause; 
    }
  });
  
  nextButton.addEventListener("click", function () {
    playlist.playNext();
    updateUI(playlist);
    const audio = document.getElementById("audio");
    audio.src = playlist.getCurrentSong().audioLink;
    audio.play();
  });
  
  prevButton.addEventListener("click", function () {
    playlist.playPrevious();
    updateUI(playlist);
    const audio = document.getElementById("audio");
    audio.src = playlist.getCurrentSong().audioLink;
    audio.play();
  });
  
   const volumeContainer = document.createElement("div");
      volumeContainer.style.position = "relative";
      volumeContainer.id = "volume-container";
  
      const volumeSliderContainer = document.createElement("div");
      volumeSliderContainer.classList.add("is-vertical");
      volumeSliderContainer.style.marginLeft = "0%"; // 23
      volumeSliderContainer.style.height = "0px"; // 126
  
      const volumeSlider = document.createElement("input");
      volumeSlider.type = "range";
      volumeSlider.id = "volumeSlider";
      volumeSlider.min = 0;
      volumeSlider.max = 9;
      volumeSlider.step = 1;
      volumeSlider.value = 1; // Initial volume


      volumeSlider.style.position = "absolute";
      volumeSlider.style.bottom = "-6px";
      volumeSlider.style.right = "14px"; 

      volumeSliderContainer.appendChild(volumeSlider);
  
      const volumeDisplay = document.createElement("span");
      volumeDisplay.id = "volume-display";
      volumeDisplay.style.fontWeight = 'bold'; 
      volumeDisplay.style.display = 'none';
      volumeDisplay.textContent = "1";
  
      volumeContainer.appendChild(volumeSliderContainer);
      volumeContainer.appendChild(volumeDisplay);
    
      playerContainer.appendChild(volumeContainer);
  
    gameWindow_player.insertAdjacentElement("afterend", playerContainer);
  
  
    function updateProgressBar() {
      const audio = document.getElementById("audio");
      const progress = (audio.currentTime / audio.duration) * 100;
      try{progressBar.value = progress}
      catch{}
    }
  
   
    progressBar.addEventListener("input", function () {
      const audio = document.getElementById("audio");
      const seekTime = (progressBar.value / 100) * audio.duration;
      audio.currentTime = seekTime;
    });
  
    const audio = document.createElement("audio");
    audio.id = "audio";
    audio.src = playlist.getCurrentSong().audioLink;
    audio.volume = 1/9;
  
    audio.addEventListener("timeupdate", updateProgressBar);
    audio.addEventListener("ended", function () {
        // Play the next song when the current song ends
        playlist.playNext();
        updateUI(playlist);
        audio.src = playlist.getCurrentSong().audioLink;
        audio.play();
      });
  
      let currentVolume = 1; // Initial volume
  
      volumeSlider.addEventListener("input", function () {
        currentVolume = parseInt(volumeSlider.value, 10); 
        updateVolumeDisplay();
        updateAudioVolume();
      });
  
      function updateVolumeDisplay() {
        volumeDisplay.textContent = currentVolume;
      }
  
     function updateAudioVolume() {
      const audio = document.getElementById("audio");
      audio.volume = currentVolume / 9; // Set volume between 0 and 1
    }
  
    document.body.appendChild(audio);
    audio.play();
  
    // Update the UI when the page loads
    updateUI(playlist);
  }
  function changePlayerStyle(bgImage, txtColor) {
      
      const progBar_BG = document.getElementById("progress-bar");
      const prevBTN_src = document.getElementById("prevButton");
      const ppBTN_src = document.getElementById("playPauseButton");
      const ffBTN_src = document.getElementById("nextButton");

      const playerElement = document.getElementById("player");
      playerElement.style.backgroundImage = `url("${bgImage}")`;
        
      const infoContainer = document.getElementById("info-container");
      infoContainer.style.color = txtColor;

      if(bgImage == "https://i.imgur.com/8SKzKLX.png"){

        progBar_BG.style.backgroundImage = `url("${"https://i.imgur.com/rnjhNUP.png"}")`;
        prevBTN_src.src = "https://i.imgur.com/ve5zlYr.png";
        ppBTN_src.src = "https://i.imgur.com/JvAtC7d.png";
        ffBTN_src.src = "https://i.imgur.com/AEr4q3y.png";

        ppBTN = "https://i.imgur.com/JvAtC7d.png";
        ppBTN_pause = "https://i.imgur.com/XbvsrNf.png";
      }
      else{
        
        progBar_BG.style.backgroundImage = `url("${"https://i.imgur.com/eFPTv7f.png"}")`;
        prevBTN_src.src = "https://i.imgur.com/JacXKcT.png";
        ppBTN_src.src = "https://i.imgur.com/KRddgx9.png";
        ffBTN_src.src = "https://i.imgur.com/btmG7j2.png";

        ppBTN = "https://i.imgur.com/KRddgx9.png";
        ppBTN_pause = "https://i.imgur.com/IO44pbG.png";
      }

  }

  var color = "#B42D1B";
  document.documentElement.style.setProperty('--slider-color', color);
  const style = document.createElement("style");
  style.textContent = `
  #player {
      border: 1px solid #C9C9C9; /* Add your desired border style */
      display: flex;
      flex-direction: row;
      height:191px;
      background-Image: url("https://i.imgur.com/nNt9E10.png");
    }
  
    #display-box {
      display: flex;
      align-items: center;
      width: 50%;
    }
  
    #cover {
      width: 176px;
      height:176px;
    }
  
    #info-container {
      display: flex;
      flex-direction: row;
      height:173px;
      width:800px;
      margin-top: 0px;
    }
    #info-container p {
      white-space: nowrap;
    }
    #info-container h3 {
      white-space: nowrap;
    }
    #controls-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 10px;
      width:100%;
      padding-top:15px;
    }
    #controls {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: row;
      margin-left: -298px;
      margin-top: 135px;
      width: 100%;
      gap: 0px
    }
    #progress-bar-container {
      height:18px;
      width:558px;
      margin-left: -230px;
      margin-Top: -45px;
      border-radius: 5px
    }
    
    #progress-bar {
      width: 100%;
      height: 100%;
      margin-left: -29px;
      margin-Top: 124px;
      appearance: none;
      background-image: url("https://i.imgur.com/eFPTv7f.png");
      border: none; 
    }
  
    #song-info {
      margin-left: 109px;
      margin-top: 13px;
      width: 100%;
      padding:5px;
    }
    .is-vertical #volumeSlider {
      width: 173px;
    }

    #prevButton {
        width: auto;
        height: auto;
        max-width: none;
        max-height: none;
    }
    #progress-bar::-webkit-progress-bar {
        background-color: transparent; /* Background color of the progress bar */
    }
    #progress-bar::-webkit-progress-value {
        background-color: ${color}; /* Color of the progress value */
    }
    #progress-bar::-moz-progress-bar {
        background-color: ${color}; /* Color of the progress value */
    }
    #progress-bar::-ms-fill {
        background-color: ${color}; /* Color of the progress value */
    }

    .is-vertical {
      height: 173px;
      width: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      transform: rotate(-90deg); /* Rotate to make it vertical */
      transform-origin: center;
    }

    #volume-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .is-vertical {
      writing-mode: bt-lr; /* bottom to top */
      -webkit-appearance: slider-vertical;
      appearance: none;
      width: 20px;
      height: 200px;
      display: flex;
      justify-content: center;
    }

    /* Slider base */
    #volumeSlider {
      width: 100%;
      height: 100%;
      -webkit-appearance: none;
      appearance: none;
      background: transparent;
      cursor: pointer;
      border-left: 3px solid var(--slider-color);
      border-right: 3px solid var(--slider-color);
      padding-top: 3px;
      padding-bottom: 3px;
    }

    /* Track */
    #volumeSlider::-webkit-slider-runnable-track {
      width: 100%;
      height: 100%;
      background: var(--slider-color);
      border-radius: 0px;
    }

    #volumeSlider::-moz-range-track {
      background: var(--slider-color);
      width: 100%;
      height: 100%;
      border-radius: 0px;
    }

    /* Thumb */
    #volumeSlider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      background: var(--slider-color);
      border: none;
      width: 15px;
      height: 4px;
      margin-top: -4px;
      border-radius: 0px;
    }

    #volumeSlider::-moz-range-thumb {
      background: var(--slider-color);
      border: 1px solid var(--slider-color); 
      width: 15px;
      height: 4px;
      border-radius: 0px;
    }
  `;
  document.head.appendChild(style);
  
  const gameWindow_player = document.getElementById("game_window");
  //use this function directly or put it in an event listener to start the music on the press of a certain button
  setupMusicPlayer();
  changePlaylist(rfk_playlist);
  changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
  }
  var changeGameDisp = (hide) => {
    disp = "";
    if (hide) {
      disp = "none";
    }
    document.getElementsByClassName("inner_window_w_desc")[0].style.display = disp
  };

  function addAltColorDropDown() {
    var difficultyDiv = document.getElementById("difficulty_level");
    if (difficultyDiv && !AltColors){
      var AltColors = document.createElement("form");
      AltColors.name = "realistic_polls_selection";
      var AltColorsHeader = document.createElement("h3");
      AltColorsHeader.textContent = "⠀⠀Alt. Colors⠀⠀";
      AltColors.appendChild(AltColorsHeader);
      var AltColorsCheckbox = document.createElement("input");
      AltColorsCheckbox.type = "checkbox";
      AltColorsCheckbox.id = "AltColorsCheckbox";
      AltColorsCheckbox.checked = e.altcolors;
      AltColors.appendChild(AltColorsCheckbox);
      difficultyDiv.appendChild(AltColors);
      difficultyDiv.style.display = "flex";
      difficultyDiv.style.flexDirection = "row";
      difficultyDiv.style.justifyContent = "center"; 
      difficultyDiv.style.alignItems = "center"; 

      AltColorsCheckbox.addEventListener("change", function() {
          e.altcolors = this.checked;
          if(e.altcolors == true){
            if(e.candidate_id == 81) {
              document.getElementById("header").src = "https://i.imgur.com/7ULxFwo.png";
              changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
              color = "#B42D1B";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: bt-lr; /* bottom to top */
                    -webkit-appearance: slider-vertical;
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
            else{
              e.kennedyPic = "https://i.imgur.com/EhC1mtT.png"
              document.getElementById("header").src = "https://i.imgur.com/Vzxjx7V.png";
              changePlayerStyle("https://i.imgur.com/8SKzKLX.png", "#02A6CF");
              color = "#02A6CF";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: bt-lr; /* bottom to top */
                    -webkit-appearance: slider-vertical;
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
          }
          if(e.altcolors == false){
            if(e.candidate_id == 81){
              document.getElementById("header").src = "https://i.imgur.com/8i09vEG.png";
              changePlayerStyle("https://i.imgur.com/8SKzKLX.png", "#02A6CF");
              color = "#02A6CF";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: bt-lr; /* bottom to top */
                    -webkit-appearance: slider-vertical;
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
            else{
              e.kennedyPic = "https://i.imgur.com/7Tljgem.png"
              document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";
              changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
              color = "#B42D1B";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: bt-lr; /* bottom to top */
                    -webkit-appearance: slider-vertical;
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
          }
      });
      masterObserver.disconnect();
    }
  }

let lastKey = null;
e.colorBlind = false;

document.addEventListener('keydown', function(event) {
  if (lastKey === 'c' && event.key === 'b') {
    e.colorBlind = true
    lastKey = null;
  } 
  else {
    lastKey = event.key;
  }
});

campaignTrail_temp.achievements = {
  "Fidelity<br>⠀" : {
    "image" : "https://i.imgur.com/3kWc1Q4.png",
    "description" : "Win re-election with Long by your side.",
    "cannotBeCheated" : true
  },
  "Obedience<br>⠀" : {
    "image" : "https://i.imgur.com/sAqWotP.png",
    "description" : "Win re-election with the assistance of Mephistopheles.",
    "cannotBeCheated" : true
  },  
  "Principalities<br>⠀" : {
    "image" : "https://i.imgur.com/MX1Lmzb.png",
    "description" : "Defeat Nelson Rockefeller.",
    "cannotBeCheated" : true
  },
  "Virtues<br>⠀" : {
    "image" : "https://i.imgur.com/43ulV7K.png",
    "description" : "Defeat Chuck Percy.",
    "cannotBeCheated" : true
  },
  "Powers<br>⠀" : {
    "image" : "https://i.imgur.com/N5JTglP.png",
    "description" : "Defeat Barry Goldwater.",
    "cannotBeCheated" : true
  },
  "Cherubim<br>⠀" : {
    "image" : "https://i.imgur.com/sVvGpRZ.png",
    "description" : "Defeat John Lindsay.",
    "cannotBeCheated" : true
  },
  "Angels<br>⠀" : {
    "image" : "https://i.imgur.com/6mldUV3.png",
    "description" : "Defeat Ted Agnew.",
    "cannotBeCheated" : true
  },
  "Archangels<br>⠀" : {
    "image" : "https://i.imgur.com/gbRcOgf.png",
    "description" : "Defeat Ronald Reagan.",
    "cannotBeCheated" : true
  },
  "Dominions<br>⠀" : {
    "image" : "https://i.imgur.com/nyJa6Gb.png",
    "description" : "Defeat Sam Yorty.",
    "cannotBeCheated" : true
  },
  "Thrones<br>⠀" : {
    "image" : "https://i.imgur.com/1CSzJlA.png",
    "description" : "Defeat Richard Nixon.",
    "cannotBeCheated" : true
  },
  "Seraphim<br>⠀" : {
    "image" : "https://i.imgur.com/xrrrsBi.png",
    "description" : "Defeat the husk.",
    "cannotBeCheated" : true
  },
  "Harrowing of Hell" : {
    "image" : "https://i.imgur.com/Wdh1bIL.png",
    "description" : "Withdraw from Vietnam.",
    "cannotBeCheated" : true
  },
  "Magisterium<br>⠀" : {
    "image" : "https://i.imgur.com/dGnULOe.png",
    "description" : "Tame the nation's security organizations.",
    "cannotBeCheated" : true
  },
  "Foot of the Blessed Virgin" : {
    "image" : "https://i.imgur.com/7i7MBgw.png",
    "description" : "Wag the dog.",
    "cannotBeCheated" : true
  },
  "Barabbas<br>⠀" : {
    "image" : "https://i.imgur.com/fdwqBd9.png",
    "description" : "Deliver justice to your Republican opponent.",
    "cannotBeCheated" : true
  },
  "Metanoia<br>⠀" : {
    "image" : "https://i.imgur.com/UkVJJmh.png",
    "description" : "Win re-relection with no one against you.",
    "cannotBeCheated" : true
  },
  "Sword of St. Michael" : {
    "image" : "https://i.imgur.com/sPeg643.png",
    "description" : "Banish evil.",
    "cannotBeCheated" : true
  },  
  "Prudence<br>⠀" : {
    "image" : "https://i.imgur.com/PhXvD4I.png",
    "description" : "Win despite Vietnam falling.",
    "cannotBeCheated" : true
  },
  "Fortitude<br>⠀" : {
    "image" : "https://i.imgur.com/NM9PjUe.png",
    "description" : "Win despite economic calamity.",
    "cannotBeCheated" : true
  },
  "Temperance<br>⠀" : {
    "image" : "https://i.imgur.com/Y7k7iir.png",
    "description" : "Live to fight for today.",
    "cannotBeCheated" : true
  },
  "Justice<br>⠀" : {
    "image" : "https://i.imgur.com/lIgerk7.png",
    "description" : "Face punishment in the wake of national malaise.",
    "cannotBeCheated" : true
  },
  "Kenosis<br>⠀" : {
    "image" : "https://i.imgur.com/K0EKhYu.png",
    "description" : "Get what you want.",
    "cannotBeCheated" : true
  },
  "Cleansing of the Temple" : {
    "image" : "https://i.imgur.com/pyiQrLp.png",
    "description" : "Expose the national mystery.",
    "cannotBeCheated" : true
  },
  "Armageddon<br>⠀" : {
    "image" : "https://i.imgur.com/pD5uVgi.png",
    "description" : "Lose the nation.",
    "cannotBeCheated" : true
  },
  "Assumption of the Virgin" : {
    "image" : "https://i.imgur.com/ULde6i0.png",
    "description" : "Win on Challenge Mode.",
    "cannotBeCheated" : true
  },
  "Salvation<br>⠀" : {
    "image" : "https://i.imgur.com/fudg5vu.png",
    "description" : "Complete The File.",
    "cannotBeCheated" : true
  },
  // Republican achievements

  "Friend of Aeolos<br>⠀" : {
    "image" : "https://i.imgur.com/sUWbONL.png",
    "description" : "Shephard a candidate through the primaries.",
    "cannotBeCheated" : true
  },
  "Hated by Aeolos<br>⠀" : {
    "image" : "https://i.imgur.com/mCXnIxd.png",
    "description" : "Organize a last minute campaign.",
    "cannotBeCheated" : true
  },
  "Calypso<br>⠀" : {
    "image" : "https://i.imgur.com/6DNuDxe.png",
    "description" : "Win as Nelson Rockefeller.",
    "cannotBeCheated" : true
  },
  "Penelope<br>⠀" : {
    "image" : "https://i.imgur.com/7Z1W61i.png",
    "description" : "Win as Chuck Percy.",
    "cannotBeCheated" : true
  },
  "Lotophages<br>⠀" : {
    "image" : "https://i.imgur.com/OoGJRnF.png",
    "description" : "Win as Barry Goldwater.",
    "cannotBeCheated" : true
  },
  "Polyphemus<br>⠀" : {
    "image" : "https://i.imgur.com/QWw4dnw.png",
    "description" : "Win as Ronald Reagan.",
    "cannotBeCheated" : true
  },
  "Scylla<br>⠀" : {
    "image" : "https://i.imgur.com/CUHX5at.png",
    "description" : "Win as John Lindsay.",
    "cannotBeCheated" : true
  },
  "Charybdis<br>⠀" : {
    "image" : "https://i.imgur.com/dAd6uDX.png",
    "description" : "Win as Spiro Agnew.",
    "cannotBeCheated" : true
  },
  "Siren<br>⠀" : {
    "image" : "https://i.imgur.com/ljU5neT.png",
    "description" : "Win as Sam Yorty.",
    "cannotBeCheated" : true
  },
  "Skia<br>⠀" : {
    "image" : "https://i.imgur.com/HQxGbEe.png",
    "description" : "Win as Richard Nixon.",
    "cannotBeCheated" : true
  },
  "Circe<br>⠀" : {
    "image" : "https://i.imgur.com/ArYSzvV.png",
    "description" : "Win with the national mystery.",
    "cannotBeCheated" : true
  },
  "Nekyia<br>⠀" : {
    "image" : "https://i.imgur.com/ojemy9h.png",
    "description" : "Win despite crushing power.",
    "cannotBeCheated" : true
  },
  "Eurymachus<br>⠀" : {
    "image" : "https://i.imgur.com/LCMb9Ho.png",
    "description" : "Win despite a disaster.",
    "cannotBeCheated" : true
  },
  "Tied to the Mast<br>⠀" : {
    "image" : "https://i.imgur.com/FYmqDcw.png",
    "description" : "Turn down the tempters and win.",
    "cannotBeCheated" : true
  },
}


REPtooltipList = [
  {searchString: "It is not a fair world.", explanationText: "<img src=https://i.imgur.com/7yHh0cM.png>."},
  {searchString: "Chesapeake Bay", explanationText: "<img src=https://i.imgur.com/ERopfXB.png> Quiet spot."},
  {searchString: "Chesapeake", explanationText: "<img src=https://i.imgur.com/ERopfXB.png> Quiet spot."},
  {searchString: "Bobby Kennedy", explanationText: "<img src=https://i.imgur.com/cQ9VKv8.png> The President."},
  {searchString: "Robert Kennedy", explanationText: "<img src=https://i.imgur.com/cQ9VKv8.png> The President."},
  {searchString: "Bobby", explanationText: "<img src=https://i.imgur.com/cQ9VKv8.png> The President."},
  {searchString: "Rockefellers, Du Ponts", explanationText: "<img src=https://i.imgur.com/g8w5A9K.png> That clinking-clanking sound."},
  {searchString: "Mac", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Secretary of Defense, still."},
  {searchString: "McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Secretary of Defense, still."},
  {searchString: "Robert McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Secretary of Defense, still."},
  {searchString: "Mason-Dixon", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> The old-er boys club."},
  {searchString: "Clarke Reed", explanationText: "<img src=https://i.imgur.com/9bQ26uR.png> Changing the map."},
  {searchString: "Those headliners are something", explanationText: "<img src=https://i.imgur.com/gbdhk9J.png> The smart ones."},
  {searchString: "Eagle Forum", explanationText: "<img src=https://i.imgur.com/L9hccXl.png> Siren."},
  {searchString: "Schlafly", explanationText: "<img src=https://i.imgur.com/L9hccXl.png> Siren."},
  {searchString: "Phyllis Schlafly", explanationText: "<img src=https://i.imgur.com/L9hccXl.png> Siren."},
  {searchString: "Kissinger", explanationText: "<img src=https://i.imgur.com/CF5FryM.png> One of Rockefeller's."},
  {searchString: "Henry Kissinger", explanationText: "<img src=https://i.imgur.com/CF5FryM.png> One of Rockefeller's."},
  {searchString: "Dr. Kissinger", explanationText: "<img src=https://i.imgur.com/CF5FryM.png> One of Rockefeller's."},
  {searchString: "The National Review", explanationText: "<img src=https://i.imgur.com/KYSvzDK.png> An idea of an intellectual."},
  {searchString: "Buckley", explanationText: "<img src=https://i.imgur.com/KYSvzDK.png> An idea of an intellectual."},
  {searchString: "William F. Buckley", explanationText: "<img src=https://i.imgur.com/b9e7gBH.png> An intellectual."},
  {searchString: "Joseph P. Kennedy, Sr.", explanationText: "<img src=https://i.imgur.com/OQ62Yyw.png> The patriarch."},
  {searchString: "Saturday Night Specials", explanationText: "<img src=https://i.imgur.com/cgYGWGY.png> The patriarch."},
  {searchString: "The National Rifle Association ", explanationText: "<img src=https://i.imgur.com/SsHxPg6.png> Getting a bit crazy."},
  {searchString: "Roman Hruska", explanationText: "<img src=https://i.imgur.com/IpKkSeK.png> Not in the running."},
  {searchString: "Hruska", explanationText: "<img src=https://i.imgur.com/IpKkSeK.png> Not in the running. Thankfully."},
  {searchString: "Lyndon Johnson", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Lyndon", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Johnny Carson", explanationText: "<img src=https://i.imgur.com/pTgcPxL.png> Host of The Tonight Show."},
  {searchString: "Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Breathing down our necks. Keeps us safe."},
  {searchString: "J. Edgar Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Breathing down our necks. Keeps us safe."},
  {searchString: "Pat", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Has a few good points."},
  {searchString: "Daniel P. Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Has a few good points."},
  {searchString: "Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Has a few good points."},
  {searchString: "Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Just another Kennedy stooge."},
  {searchString: "Sargent Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Just another Kennedy stooge."},
  {searchString: "Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Can be a bit harsh."},
  {searchString: "George Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Can be a bit harsh."},
  {searchString: "Kỳ", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Worth backing."},
  {searchString: "Saigon", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Our boys."},
  {searchString: "South Vietnam", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Our boys."},
  {searchString: "Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Not a true believer in whatever Kennedy is spewing."},
  {searchString: "John Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Not a true believer in whatever Kennedy is spewing."},
  {searchString: "Family Assistance Program", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Kennedy's number one goal. Bloat the roles and sink the budget."},
  {searchString: "Family Assistance Act", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Kennedy's number one goal. Bloat the roles and sink the budget."},
  {searchString: "FAP", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Kennedy's number one goal. Bloat the roles and sink the budget."},
  {searchString: "Eugene McCarthy", explanationText: "<img src=https://i.imgur.com/8TAKLwM.png> A useful idiot."},
  {searchString: "Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Georges Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "The French", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Sơn Mỹ", explanationText: "<img src=https://i.imgur.com/ye3NPGq.png> Unsure."},
  {searchString: "Jack Kennedy", explanationText: "<img src=https://i.imgur.com/diwfCJ0.png> 35th President of The United States."},
  {searchString: "William Roth", explanationText: "<img src=https://i.imgur.com/YmvKpBf.png> On the frontlines of the bussing battle."},
  {searchString: "Swann v. Charlotte", explanationText: "<img src=https://i.imgur.com/BmP8O5J.png> The crowning achievement of the activist judiciary."},
  {searchString: "Russell Long", explanationText: "<img src=https://i.imgur.com/lOrBqIh.png> A harmless drunk."},
  {searchString: "Robert Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> A man of some sense."},
  {searchString: "Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> A man of some sense."},
  {searchString: "Soviet Union", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Soviets", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Leonid Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Mao Zedong", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "Mao", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "Red China", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "Beijing", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "ERA", explanationText: "<img src=https://i.imgur.com/VgjROzW.png> Destabilizing to the family unit."},
  {searchString: "Equal Rights Amendment", explanationText: "<img src=https://i.imgur.com/VgjROzW.png> Destabilizing to the family unit."},
  {searchString: "Chiang", explanationText: "<img src=https://i.imgur.com/LycZjBX.png> Waiting to be unleashed."},
  {searchString: "Chiang Kai-shek", explanationText: "<img src=https://i.imgur.com/LycZjBX.png> Waiting to be unleashed."},
  {searchString: "Satō", explanationText: "<img src=https://i.imgur.com/IXSutAe.png> A tolerable dynast."},
  {searchString: "under Hoover", explanationText: "<img src=https://i.imgur.com/YAYMJ1j.png> Ahead of his time."},
  {searchString: "Herbert Hoover", explanationText: "<img src=https://i.imgur.com/YAYMJ1j.png> Ahead of his time."},
  {searchString: "Ike", explanationText: "<img src=https://i.imgur.com/TrFlQvh.png> Half-blood."},
  {searchString: "Eisenhower", explanationText: "<img src=https://i.imgur.com/TrFlQvh.png> Half-blood."},
  {searchString: "John Singlaub", explanationText: "<img src=https://i.imgur.com/Igy1Gse.png> A brave man, a thorough patriot, and a keen observer."},
  {searchString: "George Beall", explanationText: "<img src=https://i.imgur.com/Rr7rhFw.png> U.S. Attorney for Maryland. Leading a probe in hopes of toppling Baltimore County's Democratic political boss, but he's found something else along the way."},
  {searchString: "Chesapeake Bay Bridge", explanationText: "<img src=https://i.imgur.com/4xBFwbx.png> A complicated land deal Agnew was entangled in during the 1966 election. He was forced to sell his stake and won anyway."},
  {searchString: "Lester Matz", explanationText: "<img src=https://i.imgur.com/PiI9RIk.png> An old friend and associate of Agnew's. Very mod, very dapper, and <i>very</i> guilty."},
  {searchString: "J. Walter Jones", explanationText: "<img src=https://i.imgur.com/QJvcU13.png> A wealthy real-estate man and banker in Towson. As county executive, Agnew used Jones' bank for deposits."},
  {searchString: "Matz", explanationText: "<img src=https://i.imgur.com/PiI9RIk.png> An old friend and associate of Agnew's. Very mod, very dapper, and <i>very</i> guilty."},
  {searchString: "Jones", explanationText: "<img src=https://i.imgur.com/QJvcU13.png> A wealthy real-estate man and banker in Towson. As county executive, Agnew used Jones' bank for deposits."},
  {searchString: "Hubert Humphrey", explanationText: "<img src=https://i.imgur.com/zaKd26t.png> Yesterday's men."},
  {searchString: "Humphrey", explanationText: "<img src=https://i.imgur.com/zaKd26t.png> Yesterday's men."},
  {searchString: "XXX", explanationText: "<img src=https://i.imgur.com/Igy1Gse.png> XXX"},
]

DEMtooltipList = [
  {searchString: "Bedford-Stuyvesant", explanationText: "<img src=https://i.imgur.com/Zj7xBJ1.png> Setting of the community restoration project that guides the Administation's domestic policy."},
  {searchString: "Bretton-Woods", explanationText: "<img src=https://i.imgur.com/ENUAiUM.png> Rules for american based global monetary exchange."},
  {searchString: "Phil Burton", explanationText: "<img src=https://i.imgur.com/Aimf9RL.png> A ruthless son of a bitch."},
  {searchString: "Robert Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> The devil in the modern world."},
  {searchString: "Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> The devil in the modern world."},
  {searchString: "Johnny Carson", explanationText: "<img src=https://i.imgur.com/pTgcPxL.png> Host of The Tonight Show."},
  {searchString: "Cesar Chavez", explanationText: "<img src=https://i.imgur.com/s4QCua9.png> President of the United Farm Workers."},
  {searchString: "Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Head of the Texan Mafia that remain in your cabinet."},
  {searchString: "John Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Head of the Texan Mafia that remain in your cabinet."},
  {searchString: "LBJ-loving sycophants", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> Vermin."},
  {searchString: "eight or so snakes", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> Vermin."},
  {searchString: "dixie", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> Vermin."},
  {searchString: "Family Assistance Program", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Top priority of your legislative agenda. Consolidation and streamlining of welfare."},
  {searchString: "FAP", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Top priority of your legislative agenda. Consolidation and streamlining of welfare."},
  {searchString: "Hatfield", explanationText: "<img src=https://i.imgur.com/UZQLSjH.png> Senator from Oregon playing both sides."},
  {searchString: "McGovern", explanationText: "<img src=https://i.imgur.com/uzUmKoY.png> Senator from South Dakota loyal to no sides."},
  {searchString: "Tom Hayden", explanationText: "<img src=https://i.imgur.com/kAsneV3.png> A new politics brat looking to grow up."},
  {searchString: "FBI boys", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Pees sitting down."},
  {searchString: "Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Pees sitting down."},
  {searchString: "J. Edgar Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Pees sitting down."},
  {searchString: "Humphrey", explanationText: "<img src=https://i.imgur.com/hffjx7L.png> Back in action, taking his loss well."},
  {searchString: "Hubert Humphrey", explanationText: "<img src=https://i.imgur.com/hffjx7L.png> Back in action, taking his loss well."},
  {searchString: "Jack Kemp", explanationText: "<img src=https://i.imgur.com/4pcmnpE.png> Pitches a log cabin when he sees Reagan."},
  {searchString: "Jack", explanationText: "<img src=https://i.imgur.com/diwfCJ0.png> 35th President of The United States."},
  {searchString: "John—", explanationText: "<img src=https://i.imgur.com/diwfCJ0.png> 35th President of The United States."},
  {searchString: "Lyndon Johnson", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Lyndon", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Johnson", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "John Lennon and Yoko Ono", explanationText: "<img src=https://i.imgur.com/B4NYfV1.png> Two virgins."},
  {searchString: "Russell Long", explanationText: "<img src=https://i.imgur.com/lOrBqIh.png> A harmless drunk."},
  {searchString: "Sơn Mỹ", explanationText: "<img src=https://i.imgur.com/ye3NPGq.png> Great tragedy."},
  {searchString: "Maxwell Taylor", explanationText: "<img src=https://i.imgur.com/MY897ta.png> Director of the CIA."},
  {searchString: "Taylor", explanationText: "<img src=https://i.imgur.com/MY897ta.png> Director of the CIA."},
  {searchString: "General Taylor", explanationText: "<img src=https://i.imgur.com/MY897ta.png> Director of the CIA."},
  {searchString: "Eugene McCarthy", explanationText: "<img src=https://i.imgur.com/8TAKLwM.png> Doesn't get politics."},
  {searchString: "Robert McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Jack's choice, righting wrongs."},
  {searchString: "McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Jack's choice, righting wrongs."},
  {searchString: "Mac", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Jack's choice, righting wrongs."},
  {searchString: "George Meany", explanationText: "<img src=https://i.imgur.com/s5qzFAn.png> President of the AFL-CIO."},
  {searchString: "Meany", explanationText: "<img src=https://i.imgur.com/s5qzFAn.png> President of the AFL-CIO."},
  {searchString: "Walter Reuther", explanationText: "<img src=https://i.imgur.com/3j3RMfG.png> President of the UAW."},
  {searchString: "Reuther", explanationText: "<img src=https://i.imgur.com/3j3RMfG.png> President of the UAW."},
  {searchString: "Pat", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Well meaning, surely."},
  {searchString: "Daniel P. Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Well meaning, surely."},
  {searchString: "Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Well meaning, surely."},
  {searchString: "It is not a fair world.", explanationText: "<img src=https://i.imgur.com/LNIqdDi.png>"},
  {searchString: "Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Georges Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Satō", explanationText: "<img src=https://i.imgur.com/IXSutAe.png> Dynsast of his own."},
  {searchString: "Roy Wilkins", explanationText: "<img src=https://i.imgur.com/3Xbg6Lz.png> Secretary of the NAACP"},
  {searchString: "Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Not a Kennedy. Here to help."},
  {searchString: "Sargent Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Not a Kennedy. Here to help."},
  {searchString: "Ted", explanationText: "<img src=https://i.imgur.com/8cSvJ8w.png> Taking Jack's spot."},
  {searchString: "Thiệu", explanationText: "<img src=https://i.imgur.com/Bao2OHo.png> Deposed in another power struggle."},
  {searchString: "Nguyễn Văn Thiệu", explanationText: "<img src=https://i.imgur.com/Bao2OHo.png> Deposed in another power struggle."},
  {searchString: "Clyde Tolson", explanationText: "<img src=https://i.imgur.com/pGJVinH.png> Lawfully wedded."},
  {searchString: "Tolson", explanationText: "<img src=https://i.imgur.com/pGJVinH.png> Lawfully wedded."},
  {searchString: "Unruh", explanationText: "<img src=https://i.imgur.com/tRM8ctF.png> Bagman in the Treasury and in California."},
  {searchString: "Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Tyrant."},
  {searchString: "George Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Tyrant."},
  {searchString: "Saigon", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Dead weight."},
  {searchString: "South Vietnam", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Dead weight."},
  {searchString: "Kỳ", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Dictator of the month."},
  {searchString: "Kỳ,", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Dictator of the month."},
  {searchString: "flimsy new government", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Dictator of the month."},
  {searchString: "Schlesinger", explanationText: "<img src=https://i.imgur.com/xaDqgt1.png> Dictionary definition of <i>Kennedycrat</i>."},
  {searchString: "Soviet Union", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Soviets", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Leonid Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Mao Zedong", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Mao", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Red China", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Beijing", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Edmund Muskie", explanationText: "<img src=https://i.imgur.com/F85DJ5l.png> Missed out."},
  {searchString: "Jane Fonda", explanationText: "<img src=https://i.imgur.com/ybtVaXJ.png> Better than that Hayden."},
  {searchString: "Russell Means", explanationText: "<img src=https://i.imgur.com/j6y1us9.png> AIM national director and protester for indigenous causes."},
]