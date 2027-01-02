;(() => {
    "use strict";

    const gameURL = "https://raw.githubusercontent.com/FlongydOlson/OlsonMods/refs/heads/main/Kerryexe.html";

    function installLauncher() {
        const slot = document.getElementById("election_id_button");
        if (!slot) {
            return Boolean(document.querySelector("[data-kerryexe-launcher], [data-jump-map]"));
        }

        const button = document.createElement("button");
        button.type = "button";
        button.id = "kerryexe-election-button";
        button.dataset.kerryexeLauncher = "";
        button.className = slot.className;
        button.textContent = "Play Kerry.exe";
        button.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            return openGame(button);
        });
        slot.replaceWith(button);
        return true;
    }

    async function openGame(launcher) {
        if (launcher.disabled) return;
        launcher.disabled = true;
        const controller = new AbortController();

        const dialog = document.createElement("dialog");
        dialog.setAttribute("aria-label", "Kerry.exe");
        dialog.style.cssText = "position:fixed;inset:0;margin:0;padding:0;border:0;"
            + "width:100%;height:100%;max-width:none;max-height:none;"
            + "background:#160e12;color:#fff0dd";

        const message = document.createElement("p");
        message.setAttribute("role", "status");
        message.style.cssText = "margin:60px 16px 16px;text-align:center";
        message.textContent = "Loading Kerry.exe…";

        const close = document.createElement("button");
        close.type = "button";
        close.textContent = "Close";
        close.style.cssText = "position:absolute;top:8px;left:8px;z-index:1";
        close.addEventListener("click", () => dialog.close());

        dialog.addEventListener("close", () => {
            controller.abort();
            dialog.remove();
            launcher.disabled = false;
            launcher.focus();
        }, { once: true });

        dialog.append(message, close);
        document.body.append(dialog);
        dialog.showModal();

        try {
            const response = await fetch(gameURL, {
                credentials: "omit",
                signal: controller.signal
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const html = await response.text();
            if (!/<(?:!doctype\s+html|html[\s>])/i.test(html)) {
                throw new Error("The response is not an HTML document.");
            }
            if (!dialog.open) return;

            const frame = document.createElement("iframe");
            frame.title = "Kerry.exe";
            frame.setAttribute("sandbox", "allow-scripts");
            frame.style.cssText = "display:block;width:100%;height:100%;border:0";
            frame.srcdoc = html;
            message.replaceWith(frame);
        } catch (error) {
            if (controller.signal.aborted) return;
            message.textContent = `Could not load Kerry.exe (${error.message}). Close and try again.`;
        }
    }

    requestAnimationFrame(() => {
        if (installLauncher()) return;
        const observer = new MutationObserver(() => {
            if (installLauncher()) observer.disconnect();
        });
        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["id"]
        });
    });
})();

campaignTrail_temp.election_json = JSON.parse("[{\"model\": \"campaign_trail.election\", \"pk\": 20, \"fields\": {\"year\": 2004, \"summary\": \"<div style='overflow-y:auto;height:21em;'><p></p></div>\", \"image_url\": \"https://raw.githubusercontent.com/FlongydOlson/OlsonMods/refs/heads/main/Kerry.exe/kerryelectionimage.png\", \"winning_electoral_vote_number\": 1, \"advisor_url\": \"/static/images/bannon-mook-2016.jpg\", \"recommended_reading\": \"\", \"site_description\": \"<p>Kerry.exe</p><br><br><br><br><br><br><br>\", \"has_visits\": 0, \"no_electoral_majority_image\": \"\", \"site_image\": \"https://raw.githubusercontent.com/FlongydOlson/OlsonMods/refs/heads/main/Kerry.exe/kerryelectionimage.png\"}}]");
campaignTrail_temp.temp_election_list = [{"id": 20, "year": 2004, "is_premium": 0, "display_year": "2004 - Kerry"}];

campaignTrail_temp.modBoxTheme = {
  "header_color": "#000000",
  "header_text_color": "#000000",
  "image_border": "3px solid #000000",
  "description_text_color": "#FF0000",
  "description_background_color": "#000000",
  "main_color": "#000000",
  "secondary_color": "#000000",
  "ui_text_color": "#FF0000",
  "scrollbar_color": "#000000 #000000"
}

document.querySelectorAll("link[rel*='icon']").forEach(el => el.remove());
const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.type = "png";
favicon.href = "https://raw.githubusercontent.com/FlongydOlson/OlsonMods/refs/heads/main/Kerry.exe/webicon.png";
document.head.appendChild(favicon);
document.title = "Kerry.exe";

  document.getElementById("inner_window_1").children[0].innerHTML = `<i>Dear my fellow Campaign Trail player,</i>`
  document.getElementById("inner_window_1").children[1].style.marginLeft = "-40px";
  document.getElementById("inner_window_1").children[1].innerHTML = `<i><br>I can't take it anymore, I had to get rid of this thing somehow before it was too late, and I was hoping you'd do it for me.<br><br>I can't do it, he's after me, and if you don't collect three Purple Hearts, he'll come after you too, he's too fast for me....<br><br>Please bro, clear this god-forsaken mod before he comes after you too, it's too late for me.<br><br>Collect Purple Hearts, and you'll defeat him, but do it quick otherwise he'll catch you.<br><br>Please...<br><br> - FlongydOlson<br><br><br></i>'I didn't do what he asked me. After all it's just a normal TCT mod right?'`
  document.getElementById("game_start").innerHTML = "Boy, was I wrong about that...";

document.head.innerHTML += `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR&display=swap" rel="stylesheet">
`

function updateCreditForm() {
      const heading = document.querySelector("#credits");
      if (heading) {
        heading.innerHTML = "<button style = 'font-size: 2em;' onclick='credits()'>Credits</button>";
      }
}

  window.credits = function() {
    const text = "Made by FlongydOlson with coding help from ChatGPT\nIdea from Sonic.exe, JibJab, and The_47_Percenter's comment on Ophois07's Reddit post about John Kerry creepypasta\nBackground Music: Kerrychappu (JibJab) by CableHare\nGame Length: About 5 minutes\nWonderful Playtester: duplicator\n\nThis is a simple joke mod inspired by the old creepypasta called 'Sonic.exe'. Control your character and collect three Purple Hearts!\n(Hint: If you make it to the end without collecting a single Purple Heart, a special ending might be waiting for you…)";
  alert(text);
}

let changesInProgress = false;
let masterObserver = new MutationObserver(masterFunction);
function masterFunction() {
        if (changesInProgress) return;
        changesInProgress = true;
        masterObserver.disconnect();

        // Call all the functions here
        updateCreditForm();

        // Re-observe the document
        changesInProgress = false;
        masterObserver.observe(document.body, { childList: true, subtree: true });
}
masterObserver.observe(document.body, { childList: true, subtree: true });

const style = document.createElement("style");
  style.textContent = `
  #game_start {
    font-family: IBM Plex Sans KR, Ariel, "Helvetica Neue", Helvetica, sans-serif;
    color: #FF0000;
    background: black;
    border: 2px solid #FF0000;
    border-radius: 0.5em;
    height: 2em;
  }

  #game_start:hover {
    font-family: IBM Plex Sans KR, Ariel, "Helvetica Neue", Helvetica, sans-serif;
    color: #FF0000;
    background: black;
    border: 2px solid #FF0000;
    border-radius: 0.5em;
    height: 2em;
  }
  .base {
    font-family: IBM Plex Sans KR, Ariel, "Helvetica Neue", Helvetica, sans-serif;
  }

  button {
    font-family: IBM Plex Sans KR, Ariel, "Helvetica Neue", Helvetica, sans-serif;
line-height: 1.3em;
  }

  select {
    font-family: IBM Plex Sans KR, Ariel, "Helvetica Neue", Helvetica, sans-serif;
  }

      .game_header {
        border-color: black;
        background-color: #000000;
	border: none;
      }

      #inner_window_1 {
        background: black;
	color: white;
        border: none;
      }

      #theme_picker, .footer h4 {
    display: none;
      }

      #election_year_form {
    display: none;
      }

      .footer {
    border-color: black;
      }

      .content_single {
    border-color: rgb(0,0,0,0);
      }

      #site_credits p, div#site_credits a {
    color: black !important;
      }

      .footer hr {
    border-color: black;
    border-style: solid;
      }

      #inner_window_2 {
        background: #000000;
        color: black;
    border: none;
      }

      #election_description_window {
        background-color: black;
        color: white;
        height: 250px;
    border-color: #000000;
    border-width: 2px;
    border-style: solid;
    border-image: initial;
      }

     .container {
        border-color: #000000;
      }

      .inner_window_w_desc {
        height: 87%;
      }

      #kerryexe-election-button {
    margin-top: 8em;
    font-size: 2em;
      }

      #credits {
    margin-top: 2.5em;
      }

      #election_image {
            margin-top: 45px;
            display: none;
      }

      #achButton {
            display: none;
      }

button {
    appearance: none;
    background-color: #000000;
    border-color: #FF0000;
    color: #FF0000;
    border-radius: 3px;
    border-width: 2px;
    border-style: solid;
    border-image: initial;
}

button:active {
    appearance: none;
    background-color: #000000;
    border-color: #FF0000;
    color: #FF0000;
    border-radius: 3px;
    border-width: 2px;
    border-style: solid;
    border-image: initial;
}

button:hover {
    appearance: none;
    background-color: #000000;
    border-color: #FF0000;
    color: #FF0000;
    border-radius: 3px;
    border-width: 2px;
    border-style: solid;
    border-image: initial;
}

select {
    color: #FF0000;
    border-color: #FF0000 !important;
    background-color: #000000;
    border-width: 2px;
    border-style: solid;
    border-color: #FF0000;
    border-image: initial;
    border-radius: 3px;
}

select:hover {
    color: #FF0000;
    border-color: #FF0000 !important;
    background-color: #000000;
    border-width: 2px;
    border-style: solid;
    border-color: #FF0000;
    border-image: initial;
    border-radius: 3px;
}

::-webkit-scrollbar {
    width: 14px;
    height: 14px;
}

::-webkit-scrollbar-track { 
    background-color: #000000;
}

::-webkit-scrollbar-thumb { 
    background-color: #FFFFFF;
    border-radius: 2px;
    border: 3px solid #000000;
}

::-webkit-scrollbar-button {
    display: none;
}

::-webkit-scrollbar-thumb:hover {
    background-color: #FFFFFF;
}

      #election_id_button {
    margin-top: 2.5em;
      }

      #credits {
    margin-top: 2.5em;
      }

  `;
document.head.appendChild(style);


nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#000000";
nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#000000";
document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;
$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
$(".container")[0].style.backgroundColor = "#000000";
$("#game_window")[0].style.borderColor = "#000000"
document.getElementById("header").src = "https://raw.githubusercontent.com/FlongydOlson/OlsonMods/main/1968c/black.png"
document.body.background = "https://raw.githubusercontent.com/FlongydOlson/OlsonMods/main/1968c/black.png";
$("#game_window")[0].style.backgroundImage = "url(https://raw.githubusercontent.com/FlongydOlson/OlsonMods/main/1968c/black.png)"
corrr=`\n<h2></h2><font id='wittyquote' size='4' color='black'>`

$(".footer a").css({"color":"#000000"});
nct_stuff.themes[nct_stuff.selectedTheme].text_col = "#000000"

let babyt = document.createElement('style');
babyt.type = 'text/css';
babyt.id = 'dynamic-style';
babyt.innerHTML = `
  .campaign_trail_start_emphasis {
    background-color: transparent;
  }
  a:-webkit-any-link {
  	color: #000000;
  }
`;
document.head.appendChild(babyt);
