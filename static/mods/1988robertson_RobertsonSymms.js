e=campaignTrail_temp
campaignTrail_temp.cyoa = true
let polling = e.current_results;

function tunnel(new_q) {
    return e.questions_json[e.questions_json.map(f=>f.pk).indexOf(new_q)]; 
}
function wasAnsPicked(ans) {
	if (e.player_answers.includes(ans)) {
		return true;
    }
	return false;
}
function ctsAchievement(achievement, difficultyChecker = true){
	if ((difficultyChecker && campaignTrail_temp.difficulty_level_multiplier<=1.2)||!difficultyChecker)
		if(campaignTrail_temp.CTS){
		unlockAchievement(achievement);
	}
}

// CANDIDATES
// //
candidateDukakis = function() {
    HistHexcolour=["#0043E4","#FA002F","#FFCD26","#19E625"];
    HistName=[" Michael Dukakis"," Pat Robertson"," Ron Paul"," Lenora Fulani/Various"];
    HistEV=[376,162,"-","-"];
    HistPV=["48,205,957","41,427,811","847,516","1,240,812"];
    HistPVP=["52.6%","45.2%","0.9%","1.4%"];
    e.candidate_json[1].fields.first_name = "Michael"
    e.candidate_json[1].fields.last_name = "Dukakis"
    e.candidate_json[1].fields.color_hex = "#0043E4"
    e.candidate_json[1].fields.secondary_color_hex = "#a1bdff"
    e.questions_json[9] = dukakisQuestions[0];
    e.questions_json[14] = dukakisQuestions[1];
    e.questions_json[19] = dukakisQuestions[2];
    e.questions_json[20] = dukakisQuestions[3];
    e.questions_json[27] = dukakisQuestions[4];
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 457)[0].fields.state_multiplier += 0.16;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 458)[0].fields.state_multiplier += 0.38;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 462)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 467)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 471)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 474)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 476)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 481)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 482)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 484)[0].fields.state_multiplier += 0.4;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 487)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 489)[0].fields.state_multiplier += 0.07;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 491)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 498)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 500)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 506)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 463)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 473)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 475)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 459)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 468)[0].fields.state_multiplier += 0.17;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 472)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 477)[0].fields.state_multiplier += 0.12;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 478)[0].fields.state_multiplier += 0.04;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 480)[0].fields.state_multiplier += 0.06;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 483)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 485)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 486)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 490)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 493)[0].fields.state_multiplier += 0.13;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 497)[0].fields.state_multiplier += 0.04;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 504)[0].fields.state_multiplier += 0.158;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 505)[0].fields.state_multiplier += 0.1;
}
candidateBabbitt = function() {
    HistHexcolour=["#00EFB5","#FA002F","#FFCD26","#19E625"];
    HistName=[" Bruce Babbitt"," Pat Robertson"," Ron Paul"," Lenora Fulani/Various"];
    HistEV=[363,175,"-","-"];
    HistPV=["46,264,082","41,509,818","1,352,375","2,752,401"];
    HistPVP=["50.4%","45.2%","1.5%","3.0%"];
    e.candidate_json[1].fields.first_name = "Bruce"
    e.candidate_json[1].fields.last_name = "Babbitt"
    e.candidate_json[1].fields.color_hex = "#00EFB5"
    e.candidate_json[1].fields.secondary_color_hex = "#a5fde7"
    e.questions_json[9] = babbittQuestions[0];
    e.questions_json[14] = babbittQuestions[1];
    e.questions_json[19] = babbittQuestions[2];
    e.questions_json[20] = babbittQuestions[3];
    e.questions_json[27] = babbittQuestions[4];
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 456)[0].fields.state_multiplier += 0.2;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 457)[0].fields.state_multiplier += 0.12;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 458)[0].fields.state_multiplier += 0.75;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 461)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 464)[0].fields.state_multiplier -= 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 465)[0].fields.state_multiplier += 0.19;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 467)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 469)[0].fields.state_multiplier += 0.07;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 471)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 479)[0].fields.state_multiplier += 0.11;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 484)[0].fields.state_multiplier += 0.3;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 491)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 495)[0].fields.state_multiplier += 0.35;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 497)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 499)[0].fields.state_multiplier += 0.58;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 501)[0].fields.state_multiplier += 0.15;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 506)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 459)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 463)[0].fields.state_multiplier += 0.12;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 468)[0].fields.state_multiplier += 0.22;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 470)[0].fields.state_multiplier += 0.14;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 472)[0].fields.state_multiplier += 0.12;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 473)[0].fields.state_multiplier += 0.06;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 474)[0].fields.state_multiplier += 0.16;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 475)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 477)[0].fields.state_multiplier += 0.19;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 478)[0].fields.state_multiplier += 0.18;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 480)[0].fields.state_multiplier += 0.2;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 482)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 485)[0].fields.state_multiplier += 0.09;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 486)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 488)[0].fields.state_multiplier += 0.01;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 490)[0].fields.state_multiplier += 0.15;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 493)[0].fields.state_multiplier += 0.16;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 498)[0].fields.state_multiplier += 0.12;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 504)[0].fields.state_multiplier += 0.185;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 505)[0].fields.state_multiplier += 0.15;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 460)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 462)[0].fields.state_multiplier += 0.06;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 464)[0].fields.state_multiplier += 0.01;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 466)[0].fields.state_multiplier += 0.11;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 476)[0].fields.state_multiplier += 0.07;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 487)[0].fields.state_multiplier += 0.07;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 492)[0].fields.state_multiplier += 0.15;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 494)[0].fields.state_multiplier += 0.13;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 500)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 502)[0].fields.state_multiplier += 0.09;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 503)[0].fields.state_multiplier += 0.25;
}
candidateHart = function() {
    HistHexcolour=["#00407A","#FA002F","#FFCD26","#19E625"];
    HistName=[" Gary Hart"," Pat Robertson"," Ron Paul"," Lenora Fulani/Various"];
    HistEV=[399,139,"-","-"];
    HistPV=["48,700,634","40,786,190","971,390","845,486"];
    HistPVP=["53.3%","44.7%","1.1%","0.9%"];
    e.candidate_json[1].fields.first_name = "Gary"
    e.candidate_json[1].fields.last_name = "Hart"
    e.candidate_json[1].fields.color_hex = "#00407A"
    e.candidate_json[1].fields.secondary_color_hex = "#8ac0f3"
    e.questions_json[9] = hartQuestions[0];
    e.questions_json[14] = hartQuestions[1];
    e.questions_json[19] = hartQuestions[2];
    e.questions_json[20] = hartQuestions[3];
    e.questions_json[27] = hartQuestions[4];
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 456)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 457)[0].fields.state_multiplier += 0.5;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 458)[0].fields.state_multiplier += 0.58;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 461)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 464)[0].fields.state_multiplier += 0.2;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 465)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 479)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 481)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 484)[0].fields.state_multiplier += 0.4;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 495)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 497)[0].fields.state_multiplier += 0.013;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 459)[0].fields.state_multiplier += 0.08;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 463)[0].fields.state_multiplier += 0.11;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 468)[0].fields.state_multiplier += 0.18;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 470)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 472)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 473)[0].fields.state_multiplier += 0.02;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 475)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 477)[0].fields.state_multiplier += 0.12;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 478)[0].fields.state_multiplier += 0.14;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 480)[0].fields.state_multiplier += 0.06;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 485)[0].fields.state_multiplier += 0.07;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 486)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 490)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 493)[0].fields.state_multiplier += 0.16;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 498)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 504)[0].fields.state_multiplier += 0.18;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 505)[0].fields.state_multiplier += 0.14;
}
stateSilentMajority = function() {
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 460)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 468)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 470)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 477)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 478)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 480)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 490)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 493)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 502)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 503)[0].fields.state_multiplier -= 0.9;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 504)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 152 && x.fields.state == 505)[0].fields.state_multiplier += 0.03;
}
stateDukakisMajority = function() {
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 459)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 460)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 472)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 473)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 476)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 484)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 488)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 498)[0].fields.state_multiplier += 0.03;
}
stateBabbittMajority = function() {
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 456)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 458)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 459)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 465)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 473)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 479)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 486)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 488)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 495)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 497)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 501)[0].fields.state_multiplier += 0.03;
}
stateHartMajority = function() {
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 457)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 458)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 459)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 461)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 464)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 473)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 483)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 486)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 488)[0].fields.state_multiplier += 0.03;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 153 && x.fields.state == 490)[0].fields.state_multiplier += 0.03;
}
statePaulMajority = function() {
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 457)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 458)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 461)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 464)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 483)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 484)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 498)[0].fields.state_multiplier += 0.1;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 154 && x.fields.state == 502)[0].fields.state_multiplier += 0.05;
}
stateFulaniMajority = function() {
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 458)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 476)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 478)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 487)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 494)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 500)[0].fields.state_multiplier += 0.05;
    e.candidate_state_multiplier_json.filter((x) => x.fields.candidate == 155 && x.fields.state == 503)[0].fields.state_multiplier += 0.05;
}
// PORTRAITS
// //
michaelDukakis = function() {
    campaignTrail_temp.candidate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/dukakis.jpg';
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/bentsen.jpg';
    campaignTrail_temp.candidate_last_name = 'Dukakis';
    campaignTrail_temp.running_mate_last_name = 'Bentsen';
}
bruceBabbitt = function() {
    campaignTrail_temp.candidate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/babbitt.jpg';
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/gore.jpg';
    campaignTrail_temp.candidate_last_name = 'Babbitt';
    campaignTrail_temp.running_mate_last_name = 'Gore';
}
garyHart = function() {
    campaignTrail_temp.candidate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/hart.jpg';
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/metzenbaum.jpg';
    campaignTrail_temp.candidate_last_name = 'Hart';
    campaignTrail_temp.running_mate_last_name = 'Metzenbaum';
}
patRobertson = function() {
    campaignTrail_temp.candidate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/robertson.jpg';
    campaignTrail_temp.candidate_last_name = 'Robertson';
}
steveSymms = function() {
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/symms.jpg';
    campaignTrail_temp.running_mate_last_name = 'Symms';
}
danQuayle = function() {
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/quayle.jpg';
    campaignTrail_temp.running_mate_last_name = 'Quayle';
}
jackKemp = function() {
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/kemp.jpg';
    campaignTrail_temp.running_mate_last_name = 'Kemp';
}
paulLaxalt = function() {
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/laxalt.jpg';
    campaignTrail_temp.running_mate_last_name = 'Laxalt';
}
bobDornan = function() {
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/dornan.jpg';
    campaignTrail_temp.running_mate_last_name = 'Dornan';
}
// VISUALS
// //
republicanVisuals = function() {
    const republicanVisual = document.createElement("style");
    republicanVisual.innerHTML = `
    #campaign_sign {
        background-color: #FFA6C6;
        border-color: #990038;
    }
    #campaign_sign p {
        color: #262626;
    }
    `;
    document.head.appendChild(republicanVisual);
}
democraticVisuals = function() {
    const democraticVisual = document.createElement("style");
    democraticVisual.innerHTML = `
    #campaign_sign {
        background-color: #BFFFFF;
        border-color: #005699;
    }
    #campaign_sign p {
        color: #262626;
    }
    `;
    document.head.appendChild(democraticVisual);
}

// VARIABLES
// // RHETORIC
var newWave = 0;
var consensusSolution = 0; // 6
var meansTesting = 0; // 8
var boldVision = 0; // 9
var reaganAdmin = 0; // 11
var trickleDown = 0; // 7
var toughOnCrime = 0; // 5
var religiousRhetoric = 0; // 8
var redDawn = 0; // 4
var newWorldOrder = 0; // 7
// // CAMPAIGN
var cand = 0;
var estab = -5; // 7
var popu = 0; // 23
var rhet = 0; // 12
var reag = 0; // 9
var prim = 1;

cyoAdventure = function (a) {
ans = campaignTrail_temp.player_answers[campaignTrail_temp.player_answers.length - 1]
let pop_vote = e.current_results[0];
let playerPolling = (pop_vote.find(p => p.pk === 152)).pvp

// DEMOCRATIC CANDIDATES
// // CANDIDATES
// //
if (ans == 4405 || ans == 4406 || ans == 5010 || ans == 5011) {
    democraticVisuals()
    if (prim >= 3) {
        cand ++
        candidateDukakis()
        michaelDukakis()
    }
    if (prim >= 1 && prim <= 2) {
        cand += 2
        candidateBabbitt()
        bruceBabbitt()
    }
    if (prim <= 0) {
        cand += 3
        candidateHart()
        garyHart()
    }
}
if ((ans == 4501 || ans == 4502 || ans == 4503) || (ans == 4511 || ans == 4512 || ans == 4513 || ans == 4514) || (ans == 5022 || ans == 5023 || ans == 5024 || ans == 5025)) {
    democraticVisuals()
    if (cand == 1) {
        michaelDukakis()
    }
    if (cand == 2) {
        bruceBabbitt()
    }
    if (cand == 3) {
        garyHart()
    }
}
// PAT ROBERTSON
// // OCTOBER SURPRISE
// //
if ((playerPolling >= 0.45)) {
    if (rhet > 8) {
        e.questions_json[32] = octobersurpriseQuestions[2];
    }
    else if (rhet > 4 && rhet < 9) {
        e.questions_json[32] = octobersurpriseQuestions[1];
    }
    else {
        e.questions_json[32] = octobersurpriseQuestions[0];
    }
}
else if ((playerPolling < 0.45)) {
    if (cand == 3) {
        e.questions_json[32] = octobersurpriseQuestions[5];
    }
    else if (cand == 2) {
        e.questions_json[32] = octobersurpriseQuestions[4];
    }
    else if (cand == 1) {
        e.questions_json[32] = octobersurpriseQuestions[3];
    }
}
// // REPUBLICANS
// //
if ((playerPolling < 0.45) || (estab > 4)) {
    if (reag > 5 && rhet < 6 && popu < 12) {
        e.questions_json[33] = moderaterepublicansQuestions[0];
    }
    else if (rhet < 6 && popu < 12) {
        e.questions_json[33] = moderaterepublicansQuestions[1];
    }
    else {
        e.questions_json[33] = moderaterepublicansQuestions[2];
    }
}
else {
    if (estab < 5 && popu > 11) {
        e.questions_json[33] = moderaterepublicansQuestions[5];
    }
    else if (estab < 5 && (popu > 5 && popu < 12)) {
        e.questions_json[33] = moderaterepublicansQuestions[4];
    }
    else {
        e.questions_json[33] = moderaterepublicansQuestions[3];
    }
}
// // RUNNING MATES
// //
if ((ans == 5037 || ans == 5038 || ans == 5039 || ans == 5040 || ans == 5045 || ans == 5046 || ans == 5047 || ans == 5067 || ans == 5068 || ans == 5069 || ans == 5070 || ans == 5071 || ans == 5072 || ans == 5073) || (ans == 5088 || ans == 5089 || ans == 5090 || ans == 5091 || ans == 5048 || ans == 5049 || ans == 5050 || ans == 5092 || ans == 5093 || ans == 5094 || ans == 5095 || ans == 5074 || ans == 5075 || ans == 5076) || (ans == 5041 || ans == 5042 || ans == 5043 || ans == 5044 || ans == 5051 || ans == 5052 || ans == 5053 || ans == 5057 || ans == 5058 || ans == 5059 || ans == 5060 || ans == 5077 || ans == 5078 || ans == 5079)) {
    patRobertson()
    republicanVisuals()
    if (wasAnsPicked(5003) || wasAnsPicked(5080) || wasAnsPicked(5081)) {
        steveSymms()
        e.questions_json[16] = runningmateQuestions[5];
        e.questions_json[24] = runningmateQuestions[10];
    }
    if (wasAnsPicked(5004) || wasAnsPicked(5082) || wasAnsPicked(5083)) {
        danQuayle()
        e.questions_json[16] = runningmateQuestions[6];
        e.questions_json[24] = runningmateQuestions[11];
    }
    if (wasAnsPicked(5005) || wasAnsPicked(5084) || wasAnsPicked(5085)) {
        jackKemp()
        e.questions_json[16] = runningmateQuestions[7];
        e.questions_json[24] = runningmateQuestions[12];
    }
    if (wasAnsPicked(5006) || wasAnsPicked(5086) || wasAnsPicked(5087)) {
        paulLaxalt()
        e.questions_json[16] = runningmateQuestions[8];
        e.questions_json[24] = runningmateQuestions[13];
    }
    if (wasAnsPicked(5007)) {
        bobDornan()
        e.questions_json[16] = runningmateQuestions[9];
        e.questions_json[24] = runningmateQuestions[14];
    }
}
if (ans == 4523 || ans == 4524) {
	window.setTimeout(e.vpSwitcher, 20)
}
if (ans == 5007) {
    campaignTrail_temp.running_mate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/dornan.jpg';
    campaignTrail_temp.running_mate_last_name = 'Dornan';
}
// // END RESULTS
// //
if (ans == 5015 || ans == 5016 || ans == 5017 || ans == 5018) {
    stateSilentMajority()
    statePaulMajority()
    stateFulaniMajority()
}
// VARS
// //
// // QUESTION 1
if (ans == 4366) {
    prim ++
    console.log("+1 prim");
}
if (ans == 4367) {
    estab --
    prim ++
    console.log("-1 estab");
    console.log("+1 prim");
}
if (ans == 4368) {
    prim --
    console.log("-1 prim");
}
if (ans == 4369) {
    popu --
    prim --
    console.log("-1 popu");
    console.log("-1 prim");
}
// // QUESTION 2
if (ans == 4371) {
    estab --
    popu ++
    reag --
    prim --
    console.log("-1 estab");
    console.log("+1 popu");
    console.log("-1 reag");
    console.log("-1 prim");
}
if (ans == 4372) {
    popu --
    console.log("-1 popu");
}
// // QUESTION 3
if (ans == 4402) {
    estab --
    rhet ++
    prim --
    console.log("-1 estab");
    console.log("+1 rhet");
    console.log("-1 prim");
}
if (ans == 4403) {
    prim += 2
    console.log("+2 prim");
}
// // QUESTION 4
if (ans == 4373) {
    prim ++
    console.log("+1 prim");
}
if (ans == 4374) {
    prim --
    console.log("-1 prim");
}
if (ans == 4375) {
    prim ++
    console.log("+1 prim");
}
// // QUESTION 5
if (ans == 4523) {
    estab --
    popu ++
    console.log("-1 estab");
    console.log("+1 popu");
}
if (ans == 4524) {
    estab --
    popu += 2
    prim --
    console.log("-1 estab");
    console.log("+2 popu");
    console.log("-1 prim");
}
// // QUESTION 6
if (ans == 4382) {
    reaganAdmin ++
    estab ++
    popu --
    reag ++
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("-1 popu");
    console.log("+1 reag");
}
if (ans == 4383) {
    newWorldOrder ++
    rhet ++
    console.log("+1 newWorldOrder");
    console.log("+1 rhet");
}
if (ans == 4384) {
    religiousRhetoric ++
    rhet ++
    console.log("+1 religiousRhetoric");
    console.log("+1 rhet");
}
if (ans == 5001) {
    reag ++
    console.log("+1 reag");
}
// // QUESTION 7
// // STEVE SYMMS
if (ans == 5003) {
    estab ++
    popu ++
    console.log("+1 estab");
    console.log("+1 popu");
}
if (ans == 5080) {
    estab --
    popu ++
    console.log("-1 estab");
    console.log("+1 popu");
}
if (ans == 5081) {
    popu ++
    rhet ++
    console.log("+1 popu");
    console.log("+1 rhet");
}
// // DAN QUAYLE
if (ans == 5004) {
    estab ++
    reag ++
    console.log("+1 estab");
    console.log("+1 reag");
}
if (ans == 5082) {
    estab ++
    popu --
    console.log("+1 estab");
    console.log("-1 popu");
}
if (ans == 5083) {
    estab ++
    popu ++
    console.log("+1 estab");
    console.log("+1 popu");
}
// // JACK KEMP
if (ans == 5005) {
    estab += 2
    popu --
    console.log("+2 estab");
    console.log("-1 popu");
}
if (ans == 5084) {
    estab +=2
    reag ++
    console.log("+2 estab");
    console.log("+1 reag");
}
if (ans == 5085) {
    estab += 2
    popu ++
    console.log("+2 estab");
    console.log("+1 popu");
}
// // PAUL LAXALT
if (ans == 5006) {
    estab ++
    reag += 2
    console.log("+1 estab");
    console.log("+2 reag");
}
if (ans == 5086) {
    popu ++
    reag += 2
    console.log("+1 popu");
    console.log("+2 reag");
}
if (ans == 5087) {
    estab ++
    reag += 2
    console.log("+1 estab");
    console.log("+2 reag");
}
// // BOB DORNAN
if (ans == 5007) {
    estab --
    popu += 2
    console.log("-1 estab");
    console.log("+2 popu");
}
// // QUESTION 8
if (ans == 4388) {
    popu ++
    console.log("+1 popu");
}
if (ans == 4389) {
    reaganAdmin ++
    estab ++
    popu --
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("-1 popu");
}
if (ans == 4390) {
    toughOnCrime ++
    popu ++
    reag ++
    console.log("+1 toughOnCrime");
    console.log("+1 popu");
    console.log("+1 reag");
}
// // QUESTION 9
if (ans == 4405) {
    newWave ++
    console.log("+1 newWave");
}
if (ans == 5010) {
    reaganAdmin ++
    estab ++
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
}
if (ans == 5011) {
    estab --
    popu ++
    console.log("-1 estab");
    console.log("+1 popu");
}
// // QUESTION 10
// // MICHAEL DUKAKIS
if (ans == 5038) {
    consensusSolution --
    console.log("-1 consensusSolution");
}
if (ans == 5039) {
    consensusSolution --
    console.log("-1 consensusSolution");
}
if (ans == 5040) {
    consensusSolution += 2
    console.log("+2 consensusSolution");
}
// // BRUCE BABBITT
if (ans == 5088) {
    meansTesting ++
    console.log("+1 meansTesting");
}
if (ans == 5089) {
    meansTesting += 2
    console.log("+2 meansTesting");
}
if (ans == 5090) {
    meansTesting -- 
    console.log("-1 meansTesting");
}
// // GARY HART
if (ans == 5041) {
    boldVision += 2
    console.log("+2 boldVision");
}
if (ans == 5042) {
    boldVision ++
    console.log("+1 boldVision");
}
if (ans == 5043) {
    boldVision ++
    console.log("+1 boldVision");
}
if (ans == 5044) {
    boldVision += 2
    console.log("+2 boldVision");
}
// // QUESTION 11
if (ans == 4515) {
    popu ++
    console.log("+1 popu");
}
if (ans == 4516) {
    religiousRhetoric ++
    rhet ++
    console.log("+1 religiousRhetoric");
    console.log("+1 rhet");
}
if (ans == 4517) {
    popu ++
    rhet ++
    console.log("+1 popu");
    console.log("+1 rhet");
}
// // QUESTION 12
if (ans == 4395) {
    estab ++
    reag ++
    console.log("+1 estab");
    console.log("+1 reag");
}
if (ans == 4396) {
    estab ++
    popu ++
    console.log("+1 estab");
    console.log("+1 popu");
}
if (ans == 5012) {
    trickleDown ++
    estab ++
    popu --
    console.log("+1 trickleDown");
    console.log("+1 estab");
    console.log("-1 popu");
}
// // QUESTION 13
if (ans == 4385) {
    reaganAdmin ++
    trickleDown ++
    estab ++
    popu ++
    console.log("+1 reaganAdmin");
    console.log("+1 trickleDown");
    console.log("+1 estab");
    console.log("+1 popu");
}
if (ans == 4386) {
    reaganAdmin ++
    estab ++
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
}
if (ans == 4387) {
    reaganAdmin ++
    estab ++
    popu --
    reag ++
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("-1 popu");
    console.log("+1 reag");
}
// // QUESTION 14
if (ans == 4501) {
    toughOnCrime ++
    popu += 2
    rhet ++
    console.log("+1 toughOnCrime");
    console.log("+2 popu");
    console.log("+1 rhet");
}
if (ans == 4502) {
    estab --
    popu --
    rhet ++
    console.log("-1 estab");
    console.log("-1 popu");
    console.log("+1 rhet");
}
if (ans == 4503) {
    toughOnCrime ++
    popu ++
    console.log("+1 toughOnCrime");
    console.log("+1 popu");
}
// // QUESTION 15
// // MICHAEL DUKAKIS
if (ans == 5045) {
    consensusSolution ++
    console.log("+1 consensusSolution");
}
if (ans == 5047) {
    consensusSolution ++
    console.log("+1 consensusSolution");
}
// // BRUCE BABBITT
if (ans == 5048) {
    meansTesting ++
    console.log("+1 meansTesting");
}
if (ans == 5049) {
    meansTesting -= 2
    console.log("-2 meansTesting");
}
if (ans == 5050) {
    meansTesting += 2
    console.log("+2 meansTesting");
}
// // GARY HART
if (ans == 5051) {
    boldVision ++
    console.log("+1 boldVision");
}
if (ans == 5052) {
    boldVision --
    console.log("-1 boldVision");
}
if (ans == 5053) {
    boldVision --
    console.log("-1 boldVision");
}
// // QUESTION 16
if (ans == 4481) {
    newWorldOrder ++
    popu ++
    console.log("+1 newWorldOrder");
    console.log("+1 popu");
}
if (ans == 4482) {
    popu --
    console.log("-1 popu");
}
if (ans == 4483) {
    reaganAdmin ++
    trickleDown ++
    estab ++
    popu --
    console.log("+1 reaganAdmin");
    console.log("+1 trickleDown");
    console.log("+1 estab");
    console.log("-1 popu");
}
// // QUESTION 17
// // STEVE SYMMS
if (ans == 5096) {
    rhet ++
    console.log("+1 rhet");
}
if (ans == 5097) {
    estab ++
    console.log("+1 estab");
}
if (ans == 5098) {
    popu ++
    console.log("+1 popu");
}
// // DAN QUAYLE
if (ans == 5099) {
    reag ++
    console.log("+1 reag");
}
if (ans == 5100) {
    estab ++
    console.log("+1 estab");
}
if (ans == 5101) {
    popu ++
    console.log("+1 popu");
}
// // JACK KEMP
if (ans == 5102) {
    estab ++
    console.log("+1 estab");
}
if (ans == 5103) {
    popu --
    console.log("-1 popu");
}
if (ans == 5104) {
    reag ++
    console.log("+1 reag");
}
// // PAUL LAXALT
if (ans == 5105) {
    popu ++
    console.log("+1 popu");
}
if (ans == 5106) {
    estab ++
    console.log("+1 estab");
}
if (ans == 5107) {
    reag ++
    console.log("+1 reag");
}
// // BOB DORNAN
if (ans == 5108) {
    popu ++
    console.log("+1 popu");
}
if (ans == 5109) {
    estab --
    console.log("-1 estab");
}
if (ans == 5110) {
    rhet ++
    console.log("+1 rhet");
}
// // QUESTION 18
if (ans == 4489) {
    religiousRhetoric ++
    redDawn ++
    estab ++
    popu ++
    rhet ++
    reag ++
    console.log("+1 religiousRhetoric");
    console.log("+1 redDawn");
    console.log("+1 estab");
    console.log("+1 rhet");
    console.log("+1 reag");
}
if (ans == 4490) {
    newWorldOrder ++
    estab --
    popu ++
    reag ++
    console.log("+1 newWorldOrder");
    console.log("-1 estab");
    console.log("+1 popu");
    console.log("+1 reag");
}
if (ans == 4491) {
    reaganAdmin ++
    estab ++
    popu ++
    rhet ++
    reag ++
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("+1 popu");
    console.log("+1 rhet");
    console.log("+1 reag");
}
// // QUESTION 19
if (ans == 4513) {
    newWave ++
    console.log("+1 newWave");
}
if (ans == 4514) {
    popu ++
    rhet ++
    console.log("+1 popu");
    console.log("+1 rhet");
}
// // QUESTION 20
// // MICHAEL DUKAKIS
if (ans == 5064) {
    consensusSolution -= 2
    console.log("-2 consensusSolution");
}
if (ans == 5065) {
    consensusSolution --
    console.log("-1 consensusSolution");
}
// // BRUCE BABBITT
if (ans == 5061) {
    meansTesting -- 
    console.log("-1 meansTesting");
}
if (ans == 5063) {
    meansTesting -= 2
    console.log("-2 meansTesting");
}
// // GARY HART
if (ans == 5054) {
    boldVision -= 2
    console.log("-2 boldVision");
}
if (ans == 5055) {
    boldVision += 2
    console.log("+2 boldVision");
}
if (ans == 5056) {
    boldVision --
    console.log("-1 boldVision");
}
// // QUESTION 21
// // MICHAEL DUKAKIS
if (ans == 5067) {
    consensusSolution --
    console.log("-1 consensusSolution");
}
if (ans == 5068) {
    consensusSolution ++
    console.log("+1 consensusSolution");
}
if (ans == 5069) {
    consensusSolution -= 2
    console.log("-2 consensusSolution");
}
if (ans == 5070) {
    consensusSolution += 2
    console.log("+2 consensusSolution");
}
// // BRUCE BABBITT
if (ans == 5092) {
    meansTesting ++
    console.log("+1 meansTesting");
}
if (ans == 5093) {
    meansTesting += 2
    console.log("+2 meansTesting");
}
if (ans == 5094) {
    meansTesting -- 
    console.log("-1 meansTesting");
}
if (ans == 5095) {
    meansTesting -= 2
    console.log("-2 meansTesting");
}
// // GARY HART
if (ans == 5057) {
    boldVision -= 2
    console.log("-2 boldVision");
}
if (ans == 5058) {
    boldVision += 2
    console.log("+2 boldVision");
}
if (ans == 5059) {
    boldVision ++
    console.log("+1 boldVision");
}
if (ans == 5060) {
    boldVision ++
    console.log("+1 boldVision");
}
// // QUESTION 22
if (ans == 4506) {
    popu ++
    console.log("+1 popu");
}
if (ans == 4507) {
    rhet ++
    console.log("+1 rhet");
}
if (ans == 5013) {
    redDawn ++
    popu ++
    console.log("+1 redDawn");
    console.log("+1 popu");
}
// // QUESTION 23
if (ans == 4495) {
    religiousRhetoric ++
    estab --
    popu += 2
    rhet ++
    console.log("+1 religiousRhetoric");
    console.log("-1 estab");
    console.log("+2 popu");
    console.log("+1 rhet");
}
if (ans == 4496) {
    reaganAdmin ++
    estab ++
    popu --
    reag ++
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("-1 popu");
    console.log("+1 reag");
}
if (ans == 4497) {
    estab ++
    popu ++
    rhet ++
    console.log("+1 estab");
    console.log("+1 popu");
    console.log("+1 rhet");
}
// // QUESTION 24
if (ans == 4379) {
    estab ++
    popu --
    rhet ++
    console.log("+1 estab");
    console.log("-1 popu");
    console.log("+1 rhet");
}
if (ans == 4380) {
    redDawn ++
    estab ++
    reag ++
    console.log("+1 redDawn");
    console.log("+1 estab");
    console.log("+1 reag");
}
if (ans == 4381) {
    trickleDown ++
    estab ++
    reag ++
    console.log("+1 trickleDown");
    console.log("+1 estab");
    console.log("+1 reag");
}
if (ans == 5014) {
    reaganAdmin ++
    newWorldOrder ++
    estab ++
    reag ++
    console.log("+1 reaganAdmin");
    console.log("+1 newWorldOrder");
    console.log("+1 estab");
    console.log("+1 reag");
}
// // QUESTION 25
// // STEVE SYMMS
if (ans == 5111) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5112) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5113) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
// // DAN QUAYLE
if (ans == 5114) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5115) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5116) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
// // JACK KEMP
if (ans == 5117) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5118) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5119) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
// // PAUL LAXALT
if (ans == 5120) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5121) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
if (ans == 5122) {
    estab --
    popu --
    console.log("-1 estab");
    console.log("-1 popu");
}
// // BOB DORNAN
if (ans == 5123) {
    estab -= 2
    popu -= 2
    console.log("-2 estab");
    console.log("-2 popu");
}
if (ans == 5124) {
    estab -= 2
    popu -= 2
    console.log("-2 estab");
    console.log("-2 popu");
}
if (ans == 5125) {
    estab -= 2
    popu -= 2
    console.log("-2 estab");
    console.log("-2 popu");
}
// // QUESTION 26
if (ans == 5019) {
    toughOnCrime ++
    popu ++
    rhet ++
    console.log("+1 toughOnCrime");
    console.log("+1 popu");
    console.log("+1 rhet");
}
if (ans == 5020) {
    religiousRhetoric ++
    newWorldOrder ++
    estab --
    popu ++
    rhet ++
    console.log("+1 religiousRhetoric");
    console.log("+1 newWorldOrder");
    console.log("+1 estab");
    console.log("+1 popu");
    console.log("+1 rhet");
}
if (ans == 5021) {
    religiousRhetoric ++
    popu ++
    rhet ++
    console.log("+1 religiousRhetoric");
    console.log("+1 popu");
    console.log("+1 rhet");
}
// // QUESTION 27
if (ans == 5022) {
    religiousRhetoric ++
    estab ++
    popu ++
    console.log("+1 religiousRhetoric");
    console.log("+1 estab");
    console.log("+1 popu");
}
if (ans == 5023) {
    trickleDown ++
    estab --
    popu ++
    console.log("+1 trickleDown");
    console.log("-1 estab");
    console.log("+1 popu");
}
if (ans == 5024) {
    newWave ++
    reaganAdmin ++
    estab ++
    reag --
    console.log("+1 newWave");
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("-1 reag");
}
if (ans == 5025) {
    reaganAdmin ++
    trickleDown ++
    estab ++
    popu ++
    console.log("+1 trickleDown");
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("+1 popu");
}
// // QUESTION 28
// // MICHAEL DUKAKIS
if (ans == 5071) {
    consensusSolution --
    console.log("-1 consensusSolution");
}
if (ans == 5072) {
    consensusSolution ++
    console.log("+1 consensusSolution");
}
if (ans == 5073) {
    consensusSolution --
    console.log("-1 consensusSolution");
}
// // BRUCE BABBITT
if (ans == 5074) {
    meansTesting += 2
    console.log("+2 meansTesting");
}
if (ans == 5075) {
    meansTesting -- 
    console.log("-1 meansTesting");
}
if (ans == 5076) {
    meansTesting -- 
    console.log("-1 meansTesting");
}
// // GARY HART
if (ans == 5077) {
    boldVision ++
    console.log("+1 boldVision");
}
if (ans == 5079) {
    boldVision += 2
    console.log("+2 boldVision");
}
// // QUESTION 29
if (ans == 5155) {
    popu --
    rhet --
    console.log("-1 popu");
    console.log("-1 rhet");
}
if (ans == 5156) {
    religiousRhetoric ++
    estab --
    popu += 2
    rhet ++
    console.log("+1 religiousRhetoric");
    console.log("-1 estab");
    console.log("+2 popu");
    console.log("+1 rhet");
}
if (ans == 5157) {
    religiousRhetoric ++
    estab ++
    popu --
    rhet ++
    console.log("+1 religiousRhetoric");
    console.log("+1 estab");
    console.log("-1 popu");
    console.log("+1 rhet");
}
// // QUESTION 30
if (ans == 5026) {
    reaganAdmin ++
    estab ++
    popu ++
    console.log("+1 reaganAdmin");
    console.log("+1 estab");
    console.log("+1 popu");
}
if (ans == 5027) {
    reaganAdmin ++
    trickleDown ++
    estab ++
    popu --
    reag ++
    console.log("+1 reaganAdmin");
    console.log("+1 trickleDown");
    console.log("+1 estab");
    console.log("-1 popu");
    console.log("+1 reag");
}
if (ans == 5028) {
    toughOnCrime ++
    trickleDown ++
    popu ++
    reag ++
    console.log("+1 toughOnCrime");
    console.log("+1 trickleDown");
    console.log("+1 popu");
    console.log("+1 reag");
}
// // QUESTION 31
if (ans == 5029) {
    estab --
    reag --
    console.log("-1 estab");
    console.log("-1 reag");
}
if (ans == 5030) {
    reaganAdmin ++
    trickleDown ++
    estab ++
    popu --
    reag ++
    console.log("+1 reaganAdmin");
    console.log("+1 trickleDown");
    console.log("+1 estab");
    console.log("-1 popu");
    console.log("+1 reag");
}
if (ans == 5151) {
    newWorldOrder ++
    estab --
    popu ++
    reag ++
    console.log("+1 newWorldOrder");
    console.log("-1 estab");
    console.log("+1 popu");
    console.log("+1 reag");
}
// // QUESTION 32
if (ans == 5152) {
    toughOnCrime ++
    newWorldOrder ++
    redDawn ++
    popu ++
    rhet ++
    console.log("+1 toughOnCrime");
    console.log("+1 newWorldOrder");
    console.log("+1 redDawn");
    console.log("+1 popu");
    console.log("+1 rhet");
}
if (ans == 5153) {
    estab --
    popu ++
    rhet ++
    console.log("-1 estab");
    console.log("+1 popu");
    console.log("+1 rhet");
}
if (ans == 5154) {
    religiousRhetoric ++
    newWorldOrder ++
    popu ++
    rhet ++
    console.log("+ 1 religiousRhetoric");
    console.log("+1 newWorldOrder");
    console.log("+1 popu");
    console.log("+1 rhet");
}
// // QUESTION 35
if (ans == 5016) {
    newWave ++
    console.log("+1 newWave");
}
}

// constructs endings based on header and pages
construct = (a = 1) => {
	
    e.page = e.page + a < e.pages.length ? e.page + a : 0
    let html = e.header;
    html += e.pages[e.page] + "<br>";
    if (e.page > 0) {
    
    html += `<button onclick='endingConstructor(a = -1)'>Back</button>`
    }
    if (e.page < e.pages.length - 1) {
    
    html += `<button onclick='endingConstructor(a = 1)'>Next</button>`
    }
    
    for (i in e.executable) {
    if (e.executable[i][0] == e.page) {
        e.executable[i][1]();
      
    }
    }
    
    if (e.image == true)
    setTimeout(()=>{
      candImg = $(".person_image")[0]
      if (candImg) {
        candImg.remove()
      console.log("TRYING");
        $("#final_results_description")[0].style = `
          text-align:left;
		  width: 72%;
		  height:71%;
		  display: block;
		  margin-left: auto;
		  margin-right: auto;
		  overflow: auto;
        `
       console.log("RESULTS UPDATED");
      }
    }, 10)
    else if (e.image)
    setTimeout(()=>{
      candImg = $(".person_image")[0];
      if (candImg) {
        candImg.src = e.image;
      console.log("TRYING");
        $("#final_results_description")[0].style = `
          text-align:left;
          width: 72%;
          height:71%;
          display: block;
          margin-left: auto;
          margin-right: auto;
          overflow: auto;
        `
       console.log("RESULTS UPDATED");
      }		
    }, 10)
    
    return html;
}
    
  endingConstructor = (a = 1) => {
    $("#final_results_description")[0].innerHTML = construct(a);
  }

    // ENDINGS -- this is slightly more reliable than the ending code method
    
    e.multiple_endings = true;
    
    e.header = "<h1>error</h1>";
    e.pages = ["<p>This is an error handler</p>"];
    e.page = 0;

    endingPicker = (out, totv, aa, quickstats) => {
    //out = "win", "loss", or "tie" for your candidate
    //totv = total votes in entire election
    //aa = all final overall results data
    //quickstat = relevant data on candidate performance (format: your candidate's electoral vote count, your candidate's popular vote share, your candidate's raw vote total)
    
    let winner = aa[0]["candidate"]
    let akResult = campaignTrail_temp.final_state_results.find((x) => x.state == 457);
    let gaResult = campaignTrail_temp.final_state_results.find((x) => x.state == 465);
    
    /*
    e.header = "<h2></h2>"
    e.pages = ["<p></p>",
            "<p></p>"]
    */
  
    e.pages = []
    e.header = "";
    e.executable = []

// ACHIEVEMENTS
// //

    if (wasAnsPicked(5141)) {
        ctsAchievement("broadcast");
    }

    if (wasAnsPicked(5140)) {
        ctsAchievement("sinned");
    }

    if (wasAnsPicked(5139)) {
        ctsAchievement("fraud");
    }

    if (popu > 19) {
        ctsAchievement("everyone wants a good thing");
    }

    if (estab > 5) {
        ctsAchievement("everyones a captain kirk");
    }
    
    if (rhet > 9) {
        ctsAchievement("i see danger");
    }

    if (winner == 152 && wasAnsPicked(5141)) {
        ctsAchievement("mother proud today");
    }

    if ((winner == 152 && (aa[1].popular_votes < aa[0].popular_votes))) {
        ctsAchievement("your laserbeam");
    }

    if (winner == 152) {
        ctsAchievement("push, push, struggle");
    }

    if (winner == 153 && cand == 3) {
        ctsAchievement("material boy");
    }

    if (winner == 153 && cand == 2) {
        ctsAchievement("babbitt goes to hollywood");
    }

    if (winner == 153 && cand == 1) {
        ctsAchievement("the dukakis league");
    }

// ENDINGS
// //
// PAGE 1 \ ELECTION BROADCAST
// PAGE 2 \ VARIOUS EVENTS
// PAGE 3 \ DEMOCRATIC CANDIDATE
// PAGE 4 \ PAT ROBERTSON
// //
// ELECTION BROADCAST
// //

    if (aa[0].electoral_votes < 270 && aa[1].electoral_votes < 270) {
            e.pages.push(`<h2>The House Is Now In Session / History Is Being Made...</h2>
                <p>A week before certification. While those in Washington are going about things business as usual, the red phone is ringing eager to be picked up. The election is a foregone conclusion, what could this possibly be about? The person on the other line, he's desperate for an answer.</p>
                <p>Two hours go by and the phone is still ringing. Desperate. He continues antogonizing the line.</p>
                <p>Another hour and it's still going. This time, tired with incessant ringing, the Commander-in-Chief instructs his Chief of Staff to handle it. Clearly being done with this and going back to watching the Classics.</p>
                <p>The phone is picked up, phone in ear and awaiting the other end of the line. The call starts.</p>
                <p>ROBERTSON: "Good... it's been so much waiting now look I'm sorry to occupy your time but Mr. Pres-"</p>
                <p>DUBERSTEIN: "Sorry Mr. Robertson? The president is unavaliable at the moment but you can talk straight to me and I'll relay it to Ronnie."</p>
                <p>ROBERTSON: "O-Oh... I see. Well you've heard of the Congress going to certify the results right? I believe we have an avenue to continue another four years. Now I've been speaking with some guys over at the Heritage. I'll tell you, they're really stand up fellas. I've been speaking with them and the Tanks, they got this neat little constitutional theory that'll keep us in office. Those results, the Electoral College and its electors, well they have to certify the state's vote. Understand? Now if we were to... put up an entirely new slate, up on these contentious states, well... you'd see our legislatures put them up as opposed to the Democrat slate. Ain't that swell? I couldn't believe it when they first talked to me about it."</p>
                <p>DUBERSTEIN: "Yes, yes, I understand but what you're suggesting sounds illegal doesn't it? I mean we're talking... alternate electors?"</p>
                <p>ROBERTSON: "I'm not suggesting, I'm stating. If you don't want to get me in the White House and keep all of you above board, then fine by me, but I got my people. My people that understand that sacrifices have to be made to ensure our Republic is kept intact from these anti-social freaks and Satan worshippers. I'm telling you once those Democrats get in office they're going to throw the President, Defense, State, you, just about everyone on trial. You can't trust them, you just can't. They're feigning civility but the knives are getting ready to stab us, to kill our people. Isn't that so troublesome?"</p>
                <p>DUBERSTEIN: "Okay... got it."</p>
                <p>ROBERTSON: "We're going to show these Democrats, show these traitorous Republicans, show everyone that the people aren't going to take it anymore. We're the majority and we're going to act like it. The Christians against the false believers. I need your hel- the President's help, I trust you'll make the right decision."</p>
                <p>DUBERSTEIN: "..."</p>
                <p>DUBERSTEIN: "We'll look into it. I'll notify the president."</p>
                <p>On January 6th, 1989 an unprecedented attack on American democracy took place. Just a few hours earlier before the invasion took place, Southern Baptist Pat Robertson gave what has now been seen as an inciting call to action for his base of fervent supporters. While many conservatives, to this day, attempt to reason what the true intentions of his speech was the intent was on full display. To disrupt the transfer of power and seize the presidency in a clear authoritarian powergrab.</p>
                <p>Thankfully, due to the brave Capitol Hill police officers during that day democracy in the United States was kept intact. Though subsequent investigations into the attempted insurrection saw criminal prosecution for all those involved. Among the conspirators many within the Reagan Administration were implicated, though investigation into Reagan's involvement could not be further substantiated leaving him out of being pressed. Even today, many conservative intellectuals have tried to paint the January 6th insurrection in a more favorable light. Claiming it was peaceful, that it was intentionally started by government agents and that Pat Robertson did nothing wrong.</p>
                <p>Fortunately the American experiment continues on intact. Even with this harrowing event, many people still have faith in democracy.</p>`)
            //e.image = ""
            e.executable.push([0, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/electionDeadlock.jpg'})])
    }

    else if (winner == 152) {
            e.pages.push(`<h2>Say Hello To Another Reagan Term / Church And State Finally Merged</h2>
                <p>The night settles in, it's finally time. Everyone watching on their television screens. Some eagerly awaiting a surprise they prayed into being, some watching in fear of the country being set back, others dejected and simply looking for something to pass the time. Simply put, everyone is watching.</p>
                <p>"Reporting for NBC for tonight's election night coverage. Now it'll be a while before polls close so we'll be awaiting those results and we'll discuss the implications of this campaign with a couple of experts throughout the night so stay tuned."</p>
                <p>The first few states are called.</p>
                <p>"Okay, so we've got the polls closed in Texas, Florida, Tennessee and Missouri. We're expecting some interesting results here so keep this going forward when the rest of these southern states are closed. Robertson's leading... he's leading by around fifteen in South Carolina, twelve in Florida. Expect these to go down as the night goes on, but it's a much more deflated vote for Robertson than expected so we'll keep any calls for now."</p>
                <p>A few of the states from early on are called.</p>
                <p>"We're seeing, truly, some intersting shifts around here. If you look into the exit polls in Ohio and Pennsylvania you'd see that those that identify within the working class, there was a near fifty-fifty split between them on the major candidates. This is definitely a positive for the Robertson campaign, although certainly not the numbers they would've hoped for when comparing against the campaign of Ronald Reagan in the previous two campaigns. It's certainly showing, there's ground support for Robertson's campaign and we'll keep an eye on these as the night goes on."</p>
                <p>The western states are called.</p>
                <p>"While it's neatly in the Democratic column, I'd like to take a look at this. These are the exit polls, just freshly sent and they paint an unfavorable picture if your a Democrat right now. We're seeing African-Americans, Latinos, Asian-Americans, you get it, we're seeing some interesting shifts. Now, as expected African-Americans haven't really budged too much, but where it gets interesting is with Latinos and white ethnics. We're seeing a near fifty-fifty split between the major candidates which is definitely a positive for Republicans. If you're Robertson right now, you would be happy about these results."</p>
                <p>The close states' polls are closed.</p>
                <p>"Now, now... this isn't anything we would've expected tonight. Ladies and gentlemen, NBC forecasts show that Pat Robertson has reached the threshold of two hundred and seventy electoral votes... and will be... the nation's forty-first president of the United States."</p>
                <p>The network subsequently broadcasts the Robertson watch party, immediately is seen the jubilation of the attendants and of Pat Robertson holding his wife, Dede Robertson closely as the camera focuses on them. Balloons are floating down, confetti is raining on people, everyone in the room is ecstatic at what has come to fruition. This wasn't a surprise, this was prayed to being.</p>
                <p>Robertson tells the attendants to settle down as he gives his victory speech.</p>
                <p>"As I stand before you all. The true believers of this campaign. Everyone doubted me. The news networks, the journalists, the politicians, but... you people, have just shook America to the core. As I have said throughout this campaign. We're a nation in decline, we're seeing the values of America be drained from it's very being as years go on. When I announced my campaign, I saw the problems that this nation was dealing with. How our politicians aren't doing much to combat the rot that is incessant in our institutions. Being deliberately sabotaged by sinister influences. We've won a major victory tonight and the work is only getting started. I vow, right here, to the people all across the nation. That we will bring morality back to this nation, bring industry back, bring ethics back, everything that a moral man would be concerned about. I'll bring it back these four years. I lend my arms all across the country and say let's get to work why don't we?"</p>`)
            //e.image = ""
            e.executable.push([0, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/electionNight.jpg'})])
    }

    else if (winner == 153) {

        if (cand == 3) {
            e.pages.push(`<h2>Democrats Return After 8 Years / Hart Promises 'Bold Action'</h2>
                <p>The night settles in, it's finally time. Everyone watching on their television screens. Some eagerly awaiting a surprise they prayed into being, some watching in fear of the country being set back, others dejected and simply looking for something to pass the time. Simply put, everyone is watching.</p>
                <p>"Reporting for NBC for tonight's election night coverage. Now it'll be a while before polls close so we'll be awaiting those results and we'll discuss the implications of this campaign with a couple of experts throughout the night so stay tuned."</p>
                <p>The first few states are called.</p>
                <p>"So the polls out in Texas, Virginia, Tennessee and Ohio have closed. Keep in mind, to the people watching, on the early returns as we're expecting these to really showcase how this night's going to go going forward. Alright and Ohio, it's a battleground state that both major candidates were campaigning extensively in, Ohio seems to be narrowly within Robertson's column. Now, the exit polls show some interesting swings. We're seeing little sway from Hart, which is something that Robertson desperately needs if he is to win this state as well as a lot of the other industrial states. The so-called 'Reagan Democrats' are looking to return back if these results are any indication, but we still have a long night ahead of us."</p>
                <p>The western states are called.</p>
                <p>"Perhaps, not surprisingly, we're seeing Hart's home region and it's showing a shift towards the Democrats. Now, let's take a look at Arizona. This state has safely been with the Republicans and as we look into the results we're seeing Robertson's deficit against Hart. Not a good sign, especially as we look at the rest of the West as it seems to show a wave of support for Hart. Now, an interesting thing we can show you folks are the exit polls. Dividing by income, you see Hart does well with middle-class voters. This is something that is massive for the Democrats and especially for Hart as this may come to indicate the party's shifting voter blocs. Robertson, doing better with working-class voters than previous Republican candidates. We're seeing a slight shift, but it's too early to make any definite statements."</p>
                <p>The close states' polls are closed.</p>
                <p>"We can now say, with certainty ladies and gentlemen, NBC forecasts that Gary Hart has reached the threshold of two hundred and seventy electoral votes and will be the nation's forty-first president of the United States."</p>
                <p>The network subsequently broadcasts the Hart watch party, the happiness on the faces of attendants is clear to see. This wasn't just a victory for the country, it was a victory for the future of these people and the country. The balloons coming down, the confetti covering everyone, the cheers at the vision for the country that Hart espoused got them to truly believe. Young people seemingly out of college, are dancing with each other. Working class men suspicious of the young upstart, are clapping it up. Feminists eagerly awaiting his promise for gender equality. Everyone truly is hopeful for the future.</p>
                <p>Hart tells the attendants to settle down as he gives his victory speech.</p>
                <p>"Thank you, thank you all for attending today. This is a big moment, not just for me, but for everyone around the country. We're given, at the start of our lives as people, a desire to do something. I thought that trying to help people was the path best suited for me and therefore got into politics. Looking at the vision for America, it looks ever distant doesn't it? I believe we can have hope for the future. For the young people today, our children in the future and for humanity going forward. I aim to truly invest into America. When we push investments that grow our industries, giving those destitute a lifeline, we're giving an arm for care. When we properly invest into education, we're giving our children the abilities to properly learn and do much more. The future has yet to be written and I intend to write it and make it better for all people around the world."</p>`)
            //e.image = ""
            e.executable.push([0, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/electionNightHart.jpg'})])
        }

        if (cand == 2) {
            e.pages.push(`<h2>Democrats Return After 8 Years / Babbitt's Ambitious Reforms Face Scrutiny</h2>
                <p>The night settles in, it's finally time. Everyone watching on their television screens. Some eagerly awaiting a surprise they prayed into being, some watching in fear of the country being set back, others dejected and simply looking for something to pass the time. Simply put, everyone is watching.</p>
                <p>"Reporting for NBC for tonight's election night coverage. Now it'll be a while before polls close so we'll be awaiting those results and we'll discuss the implications of this campaign with a couple of experts throughout the night so stay tuned."</p>
                <p>The first few states are called.</p>
                <p>"Polls out South have closed and we're quite surprised at the returns they're showing. Now keep in mind, that these are the early returns and as the night progresses some of these states will go towards either Robertson or Babbitt. For instance, North Carolina is seeing a surge for Babbitt and if the exit polls are any indication. We might need to call the state early for him, but we'll keep you in the know. One thing I want to show, however, are the exit polls in the abstract. We're seeing a lot of support for Babbitt among more middle-class voters than expected, but even more interesting is the amount of support from self-identified Republicans that he's gotten. Robertson still has them, but we're seeing sixty-forty rather than, say eighty-twenty."</p>
                <p>The western states are called.</p>
                <p>"Now, not so shocking to anyone, is Babbitt's home state of Arizona seeing a surge in support for their governor. While it's a safe conservative state, it seems they're sticking to loyalty rather than ideological dogma, but what we should more focus on are the surrounding states. If we take a look at them, the drop off in support is more apparent. Now, it's nothing too disastrous for Babbitt, but if your the Babbitt campaign you would've hoped for more strong support in the West. Robertson, however, is struggling in these polls besides the safe Republican strongholds. If your Robertson, your definitely hoping for the returns late into the night show a more favorable position, but so far it's looking to be far from the case as we see it."</p>
                <p>The close states' polls are closed.</p>
                <p>"We can now say, with certainty ladies and gentlemen, NBC forecasts that Bruce Babbitt has reached the threshold of two hundred and seventy electoral votes and will be the nation's forty-first president of the United States."</p>
                <p>The network subsequently broadcasts the Babbitt watch party, it's rather dull in appearance with some of the attendants being reporters. Despite that, the air indicated something of hope, a vision for America that can truly be great. A nation that can truly benefit the disabled, those in poverty, minorities, the middle-class, everyone. While the typical celebrations can be seen, it was rather muted than expected. The confetti, the balloons, the quiet clapping, it almost seemed more of a formality rather than a celebration. Yet everyone looked eager, looking forward to an America that can work for everyone.</p>
                <p>Babbitt tells the attendants to settle down as he gives his victory speech.</p>
                <p>"Thank you folks for attending today. This is a truly great moment for our nation, we have the moment to push forward reform that will benefit the people. As many of you know, I've given numerous of my policy proposals to all of you and you've affirmed just these goals. I intend to tackle the deficit that has been so needlessly added to by this administration. I intend to push through reforms to our social programs so that those in deep poverty and disabled can truly get the care they need. I intend to make sure our tax system truly is reformed so that those that are abundant pair their fair share. You all have put your trust in me and I will push forward to give this nation the prosperity that every American desires."</p>`)
            //e.image = ""
            e.executable.push([0, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/electionNightBabbitt.jpg'})])
        }

        if (cand == 1) {
            e.pages.push(`<h2>Democrats Return After 8 Years / Dukakis Declares 'Integrity' Is Back</h2>
                <p>The night settles in, it's finally time. Everyone watching on their television screens. Some eagerly awaiting a surprise they prayed into being, some watching in fear of the country being set back, others dejected and simply looking for something to pass the time. Simply put, everyone is watching.</p>
                <p>"Reporting for NBC for tonight's election night coverage. Now it'll be a while before polls close so we'll be awaiting those results and we'll discuss the implications of this campaign with a couple of experts throughout the night so stay tuned."</p>
                <p>The first few states are called.</p>
                <p>"The South is closing its polls and it's not so much of a surprise here. Now, Dukakis needs some good margins here to, as we think is the case, to have a comfortable lead. Now, looking at the exit polls in these specific states. Texas, Florida, Tennessee and Louisiana. When you see those self-identified not sticking to Robertson at expected levels, you'll see problems. While a lot of these states are yet to be called, Robertson is in the lead in most of the South besides the Upper and South-West. Keep that in mind as the night goes on, especially Texas tonight. Robertson's campaign has been trying to reach out to disaffected voters and those Reagan Democrats while Dukakis focused on appealing to those lukewarm Republicans and uneasy independents. We'll see who's got the coalition to get into office."</p>
                <p>The western states are called.</p>
                <p>"Okay, now take a look at this. Arizona. Not so much of a surprise, maybe a few points in Dukakis' favor but Robertson's got it rather comfortably. When you look around the rest of the West however, you'll see Dukakis' lead grow. The exit polls in this region see a shift from self-identified Republicans towards Dukakis. Now, this isn't much of a surprise if you've seen the coverage of the campaign. Major Republicans have stayed mum on the presidential race, rather focusing on their elections instead and we're seeing quite the discrepancy with the swings from this."</p>
                <p>The close states' polls are closed.</p>
                <p>"We can now say, with certainty ladies and gentlemen, NBC forecasts that Michael Dukakis has reached the threshold of two hundred and seventy electoral votes and will be the nation's forty-first president of the United States."</p>
                <p>The network subsequently broadcasts the Dukakis watch party. Everyone seems to be calm, yet jubilant. Like this was the expected outcome and nothing surprising but easily great nonetheless. Business suits numerate the crowd. Everyone so serious, looking at the podium waiting for the president-in-waiting to give his speech. Something of unity, acceptance and a kindling for the flame of liberalism. Nothing of the past that has gone far past the excesses, but proven and results-driven. Performance over outcomes. Enumerated by men, those that are women are scarce and towards the back. Activists, leaders and young students eagerly awaiting.</p>
                <p>Dukakis tells the attendants to settle down as he gives his victory speech.</p>
                <p>"It's a great night to be with you all today, as we look towards the next four years and the next century. We have an opportunity, right at this moment, to build a bridge for our children towards the American dream. We're given the keys to our success and I intend to turn them the right way. We're going to push through results-based reforms to our government. The people of tomorrow cannot live on bought out money, but if we properly tune our programs, our government and our influence we will see everlasting change. It will not be an easy term, which is why I will pursue a consensus-based administration. I am a Democrat, but I'm not a partisan. I will work, these four years, for the American people. That much, is guranteed."</p>`)
            //e.image = ""
            e.executable.push([0, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/electionNightDukakis.jpg'})])
        }
    }

    else {
        e.pages.push(`did you know that catgirls are the cutest people ever?</br><img src='https://media.tenor.com/db0yF9G7qn4AAAAM/cat-dance.gif' width='135px'></br><3 catgirls :333333333 ><`)
        //e.image = ""
        e.executable.push([0, (() => {e.image = e.image = 'https://media.tenor.com/xfcvDzNksMkAAAAM/catgirl.gif'})])
    }

// VARIOUS EVENTS
// // SPECIAL CONDITIONS
// //

    if (newWave == 4) { // SYNTH MAKES A COMEBACK (2024)
        ctsAchievement("catch the wave");
            e.pages.push(`<h2>The New Sound Taking America / Let's Look Back On The 80s / 2026</h2>
                <p>As the radio and streaming platforms keep on playing this new hits, pop music has taken a surprising turn back in time as their sounds are seemingly making reference to the sounds of the 80s and early 90s. With the advancements in technology, the sounds of before are enhanced by a factor that makes these good vibrations seem otherworldly. And to the music audience, they are taking it with lots of positivity.</p>
                <p>The start of this trend has been noticeable to those that stay in all day and go on the internet, with "Synthwave" becoming increasingly popular in the late 2010s. Though there are now different ways of people using synthetic sounds to make music that has been listened to millions of times. The ability for even average teens to make music within the ease of their bedrooms has given opportunities to people that would otherwise not have them, giving different perspectives that is always appreciated.</p>
                <p>The aesthetics are amazing. The sounds are soothing. The vibes are relaxing. No wonder everything seems so fine.</p>
                <p>This has been such a trend that even the president is getting in on it. With Joe Biden posting on his Twitter an image of himself with sunglasses shooting laserbeams while a track from one of these songs plays. It's quite clear that this trend is something that has some staying power after the 2020 surge in popularity they got. What happens in the future, and how consistent the popularity can go on for, is something that music labels are keeping an eye on. Though the counterculture has been resistant to the attempts at trying to water down something of individual creativity.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/wave.jpg'})])
    }

    else if ((winner == 152) && toughOnCrime == 5 && religiousRhetoric > 4) { // LOS ANGELES RIOTS SPARK NATIONWIDE RIOTS (1991)
        ctsAchievement("ultimatum");
            e.pages.push(`<h2>Cities Across America Are Ablaze / Robertson Declares Martial Law In Nation's Modern Use / 1991</h2>
                <p>The cities of America are on fire due to the ruling that acquitted the officers that violently beat Rodney King that would be taped and seared into the memories of Angelenos, inflaming existing racial tensions to an extreme degree. Sparking a city-wide riot that would be one of the most violent moments in the state's history. Though other cities would see a similar discontent at the clear preferential treatment that allowed the officers to be acquitted, though most wouldn't be as violent or last as long as that of the LA Riots.</p>
                <p>President Robertson during this period authorized a deployment of National Guardsmen to secure the perimeter of the riot and disperse and clamp down on the violence and hostility, through lethal force if necessary. What nobody expected, however, was the president issuing a state of emergency and that through the power of the executive declares martial law to protect "the good, moral people of America from the violent thugs and rapists and degenerates."</p>
                <p>This was widely panned, even within his own administration. As numerous respected Republicans resigned from the administration once it was clarified by Robertson that this would not be rescinded and that he "would use all the power within the executive to complete the directive." Even members of the military were weary-eyed at the thought of actually having to shoot their own countrymen, with many protesting and refusing to partake in the president's orders. Pretty much much of the people of America is opposed to the president's declaration, yet Robertson has dug his feet in.</p>
                <p>The cities of America ablaze and the authority of the president in the gutter, many are losing hope in the American Experiment with the ascension of the country's first seemingly fascist president. In the White House, the perimeter being guarded by the military and looking to shoot at anything that even breaths in the direction of them. In comes Colin Powell, the widely respected commander within the United States, alongside him a number of other decorated generals that have said that enough is enough. Robertson locked in the Oval Office with guards at the entrance, the generals enter and tell him plainly: the gig is over. Resign from the presidency.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/ultimat.jpg'})])
    }

    else if (religiousRhetoric == 8 && rhet > 7) { // SUPREME COURT RULES ON TRANSGENDER RIGHTS (2023)
        ctsAchievement("big deal");
            e.pages.push(`<h2>Joe Biden Establishes A Transgender Day Of Remembrance / Supreme Court Deems Restriction On Healthcare Unconstitutional / 2023</h2>
                <p>Another historic ruling, one that supports the dignity of a marginalized group, has the streets of New York City, San Francisco, Chicago, and Orlando with joy and hope. Like with the ruling that allowed the essential ability for same-sex couples to marry, this ruling has given access to critical healthcare that has been at the core of a targeted campaign to limit and harm transgender people from being able to pursue gender-affirming care and other procedures to affirm their identity.</p>
                <p>Transgender healthcare was "under the radar" in a way pre-2016 as understanding of gender-affirming care for transgender people was left to the doctors and associations, besides the more conservative-minded Americans that were reactionary to such procedures. Though this would take a massive step in the wrong direction when Ted Cruz won the presidential election largely on stringent conservatism that invigorated evangelicals and fiscal conservatives alike. Thus leading to many states, especially in Republican-led states, to pursue socially conservative policies that purported to support the moral fabric of the nation from an increasing liberal influence.</p>
                <p>States such as North Carolina, Indiana, Alabama, Texas, Oklahoma, etc. would restrict gender-affirming care through a number of regulations. Such as needing to be 21 to proceed with it, entirely blocking puberty-blockers for transgender children in their entirety, and require a waiting period alongside screened information before going forward with procedures to name a few. Many businesses signaled a depature from the state until the discriminatory laws were repealed, the most famous of these being in North Carolina and Indiana in which the state's draconian bathroom bills, which would ban transgender people of their preferred gender from entering bathrooms affirming their identity, would be quickly repealed due to the boycott of business, activists, and citizens alike.</p>
                <p>Though perhaps more groundbreaking would be President Joe Biden's address straight from the White House lawn, in which he celebrated the landmark ruling as progress in the battle for civil rights for the LGBTQ+ community. Stating that the administration would make sure they were heard and that they were representing them despite the bullying and discrimination that they receive from bigoted folks. Even stating that March 31 would be Transgender Day of Visbility, a shocking statement but a definite positive that shines positivity to transgender people stating "When I was thrown down my dad told me. He told me. Joe you g-g-g you get right back up from where you fell. A-a-a-and and you get right back up. Bullies have no place in America, and the work that needs to be down to lift the LGBTQ+ community is still ongoing. When they push you around you just get right back up!"</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/big.jpg'})])
    }

// // VICTORY
// //

    else if (winner == 152) {

        if (popu > 9 && religiousRhetoric > 3) { // PRAYER AMENDMENT FAILED TO RATIFY (1997)
            e.pages.push(`<h2>In Narrow Vote, Texas Reverts Support For Prayer Amendment / Is Public Prayer Dead? / 1997</h2>
                <p>In major news for the pathway to the 28th Amendment, the state of Texas has gone back and rescinded its ratification in a close vote in the legislature.</p>
                <p>When the president, Pat Robertson, was elected to the highest office in the land it gave a feeling of vindication to those within evangelical circles. True to that, they felt their policies in the mold of Christianity has proven to be palatable to the median American. While it was early to take the victory lap, it definitely felt as if this was the case. A slew of executive orders were signed that made it clear that, whether or not the other branches of government didn't sign on they would get their goal of a 'Christian government' in place.</p>
                <p>When President Robertson went on air, in a presidential address, voicing his full support for a school prayer amendment; there were lines in the sand being drawn at that moment. You were either for giving Christian students the autonomy to practice their religion or working with 'degrading influences' to harm American's children. This verocity right out of the gate made as many allies as it did foes. Christian organizations would set up drives to get state governments to ratify it while everyone else had to play catch up.</p>
                <p>Indeed, this level of organization was impressive. Netting a total of 34 states ratifying the amendment, very close to reaching the threshold of a 3/4th majority. The conversation seems to have shifted however with states such as Florida, Missouri, Michigan and Ohio going back on their ratification. Primarily from the concerted efforts from feminist, gay rights, free speech and secular organizations.</p>
                <p>The biggest story to come out from this would be Texas. As the grassroots opposition proved to be successful in getting stuck-in-the-middle legislators to dissent and oppose the ratification. Despite the effort of the Lieutenant Governor to push delaying the vote through Special Sessions for critical government needs and even shutting out legislators from the Capitol. The pressure seemed to have been too much, as they would relent and let it go to a vote in the next session scheduled.</p>
                <p>By a 3 vote margin, the legislature would rescind its support for the 28th Amendment and bring the total states that have ratified to 25 states.</p>
                <p>A longstanding feminist and member of the 'Dirty Dozen', Sissy Farenthold, was elated at the news. Indeed this was a big moment in a state that has seen a drastic increase in evangelical participation and shows where the wind is going on this and similar initiatives by the Republicans. With the deadline nearing by next year, its all but certain that the amendment will not have enough support to be ratified.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image4.jpg'})])
        }

        else if (rhet > 5 && religiousRhetoric > 3) { // LGBTQ ACTIVISTS PROTEST DISCRIMINATION LAW (2003)
            e.pages.push(`<h2>Gay Rights Organizations March On / History Of Anti-LGBT Discrimination / 2003</h2>
                <p>A significant march across America is set to be underway this weekend, as per confirmation from the various gay rights groups that made announcements regarding their participation. This comes in light of the administration's continued support for the 'anti-social laws' that have been used to discriminate against gay people among other minorities since its passing in 1990.</p>
                <p>During the presidential campaign of 1988, law and order was a key component that voters were looking at what the candidates were offering. The Republican candidate Pat Robertson took a hardline stance, even more so than typical conservative rhetoric and it seemed to have resonated largely with voters winning the election and putting forward his agenda.</p>
                <p>The Robertson Administration (1989 - 1993) was one of incompetence with the people behind the scenes largely keeping it intact. With the president himself largely being the messanger for conservative policy, with the odd executive order here and there to command authority. Despite the lack of success pushing forward his agenda from his campaign, one policy that was able to get through the Congress would be an increase to police authority alongside funding.</p>
                <p>The Anti-Social Crime Control and Law Enforcement Act of 1990 was made to address the uptick of crime and 'antisocial behavior' cropping up across the United States. With a drastic increase in funding for police departments and prisons in the nation's history paired with harsh penalties for crimes across the board, this would see bipartisan support when it was finalized in the Senate and signed by the president. In the contents of the bill, there would be a particularly vague portion that gave authorities the ability to detain people exhibiting or supporting 'antisocial behavior'.</p>
                <p>This being a point of contention from civil liberties and gay rights organizations, criticizing the language for allowing a crackdown on protests and going after groups. Ever since its passage, these organizations alongside supporters have fought against these laws to limited success. While it initially had support from a broad majority of Americans; it has since continually declined in support, in part due to its discrimination against minorities. With a recent poll showing record low support for the bill, many Democratic politicians have supported a full repeal of the bill with a new crime bill in its stead.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image5.jpg'})])
        }

        else if (estab > 2 && newWorldOrder > 2) { // UNITED NATIONS SCOFFS AT JUBILEE PROPOSAL (1990)
            e.pages.push(`<h2>United Nations General Assembly / President Robertson's Speech Met With A Thud / 1990</h2>
                <p>Yesterday's United Nations General Assembly left many of its attendants perplexed. Not by any saber-rattling, but instead from a confusing tirade from the President of the United States.</p>
                <p>Indeed as Americans elected the evangelical preacher Pat Robertson to the highest office, many of the United States' allies feared for the worst. Considerable given his penchant use of rhetoric that antagonizes those receiving his words. Surprisingly, his foreign policy has been restrained for the most part. Perhaps due to keeping much of Reagan's cabinet going into his own. This has led to the perception of the administration itself really driving the country's geopolitical goals in its entirety instead of the Commander-in-Chief.</p>
                <p>That perception has been shown in force as President Robertson was given the opportunity to speak.</p>
                <p>"We're seeing a depreciation of values that are inherent in man. Those that have built civilizations, built strong families, built a moral people. One of the principle values that has led to this destruction of our people and I mean all of humanity, is that of responsibility. Let's face it, we're seeing nations across the world spend like kings. Not once thinking what the reprecussions will be for our children and grandchildren into the future. They believe that by using their nation's economy like a credit card they'll be able to hand the burden onto the taxpayer. Talk about a foolhardly task!"</p>
                <p>"Which is why I believe it's best if we cut the slate clean. We know that there are consequences to too much debt in our economies; which is why I'm proposing a 'Jubilee Celebration' in which the world's debt is erased. Allowing a lifeline to the third world in which these global organizations have seized their growth as an opportunity to saddle them with a debt that is undoubtedly unpayable. This erasal of debt will allow unimaginable growth to the emerging industries and economies in Africa, South-Asia and South America."</p>
                <p>This has caused quite the commotion among leaders, religious scholars and economists. To the effect that clearing the world's debt would have on the economies' of nations is unclear as of now, but many experts claim it would lead to disastrous results. As much as leaders crow about a nation's debt, there is to such a problem in having no debt at all.</p>
                <p>With many economists stating that a country should not be compared to a family's finances. As it distorts the real microeconomic and macroeconomic policies that could be pushed to restrain drastic debt increases among nations. To the president, however, these criticims for his proposal is simply influences out to keep the United States, as he says, restrained from activating it's true potential as an economic powerhouse.</p>
                <p>The State Department, for its part, has kept silent on its support when asked for comment.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image6.jpg'})])
        }

        else if (reaganAdmin > 3 && popu > 9) { // CONSERVATIVES PROTEST AGAINST LGBTQ FEDERAL HOLIDAY (2023)
            e.pages.push(`<h2>Second Year Of Pride Month / Conservatives Advocate Boycott Of Goods And Services / 2023</h2>
                <p>As the United States celebrates its second year of Pride Month, a slew of conservative pundits and alternative media personalities have supported a boycott of businesses that acknowledge the recognized holiday. This has brought a conversation, at least on internet channels, regarding the qualifications of recognizing a holiday.</p>
                <p>Put forward by Democratic lawmakers, it passed through the halls of Congress with approval from both chambers. Though not without any controversial moments as Senator Mike Braun would filibuster when it was first introduced in the Senate. When asked for his reasoning Bruan simply stated that coddling protected groups should not be the purpose of the government. He would come under fire for this comment, with some particularly looking back on previous attempts by conservative lawmakers to block federal holidays like MLK Jr. Day during the 80s.</p>
                <p>When signed by President Joe Biden, it was a big celebration especially among the LGBTQ+ community. Bigotry against queer people has been something that the country has had to tackle and this is a big moment in attempting to shine a spotlight to these communities. In the case of government activities the White House has announced that they would host events throughout June, federal departments will focus on LGBTQ+ achievements throughout its history and official internet accounts will shine a light on the advancements that the country has made regarding gay rights.</p>
                <p>For businesses this has been an opportunity to sell themed goods, state governments to spotlight their own history and general acceptance among communities around the LGBTQ+ community.</p>
                <p>This has had its fair share of anger however as, particularly conservative people, have voiced their anger around this holiday. Believing that allowing depravity to continue at this level will provoke a slippery slope and 'brainwash our children into dangerous delusion'. Some alternative personalities such as Ben Shapiro from the Daily Wire has shown some level of support for a boycott in companies that sell or acknowledge Pride Month. Even businesses have tried to get on the train marketing themselves as 'anti-woke' and 'patriotic' against the rising tide of progressive overreach.</p>
                <p>Though signs of these types of boycotts seem scarce as besides social media posts showcasing supposed decline in business at establishments and marketplaces, there isn't a clear shift. Understandable as polls, though a bit early considering how recent Pride Month is, has shown support for it at near 80%.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image8.jpg'})])
        }

        else { // SOCIAL ISSUES OVERCOME ECONOMIC ISSUES (2024)
            e.pages.push(`<h2>Looking Into The Campaign / Despite Economic Success, Americans Focus On Social Issues / 2024</h2>
                <p>As the Summer season passes on and transitions to Fall, the general campaign heats up and people are being inundated with support for candidate's campaign. The general spending for races across the country are breaking new records on how much money is being dumped into them. For instance the Senate race in Texas is looking really dicey for Senator Ted Cruz as Gina Ortiz Jones is being elevated to prominence and this pattern is across multiple races.</p>
                <p>This has led to columnists and analysts to understand how we've gotten into this type of political climate today.</p>
                <p>In 1988 the televangelist Pat Robertson would bring about a demographic and ideological change within the Republican banner. While evangelicals and Christian nationalists were welcomed into the party, they were kept at an arm's distance. Believing that their ideological ferventness would be a liability if promoted further than where they were in the bleachers. With his primary and electoral victory, this dynamic shifted quickly. The party would initially attempt to resist this with party insiders trying to tank the electoral prospects of the candidates that this group supported, but it would come to whimper for the old guard as the electoral results of 1998 showed that Robertson's cohort was now fully behind the wheel.</p>
                <p>Going into the 21st century, the Republican party seemed to be a much more radical party in its rhetoric. With the 2008 election really pushing this to its limits with the party pushing forward planks that were outwardly extremist compared to the Country-Club Republicanism of years prior. A blanket ban on abortion, outlawing gay marriage, allow excerpts of the Bible to be displayed on schools, restrict immigration wholesale, an increase in persecution against 'anti-social behavior'. This was the most extreme Republican platform in history and it faired badly then and it might be detrimental today.</p>
                <p>While President Scott Walker initially saw his favorability at a good level compared to previous Republicans, recent polling has show a noticeable downturn from the early days of the administration that can prove disastrous. When asked further, many voters polled indicated that the extremism of the Republicans as a party has played a considerable effect in influencing their decision. With further polls showing a number of key issues in the Democrats favor such as immigration, trans rights, LGBTQ+ rights, education, the economy, disability rights and infrastructure. Despite Scott Walker's attempt at potraying himself as a good steward overseeing a strong economy, many Americans feel as if they don't feel much of this as Republicans have been promoting.</p>
                <p>With this presidential race, many Americans are looking more into the social issues that have faired badly on the Republicans than the economy which has often been their biggest advantage in previous campaigns.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image3.jpg'})])
        }
    }

// // LOSS
// //

    else if (winner == 153) {

    if (popu > 9 && religiousRhetoric > 4) { // DEMOCRATS THREATENS FUNDING FOR RELIGIOUS INSTITUTIONS (2008)
            e.pages.push(`<h2>In A Bold Move, Democrats Threaten Religious Institutions' Funding / Senate Democrats Split / 2008</h2>
                <p>Conservative advocacy groups are up in arms in recent news, due in part to suggestions from a subset of Democratic lawmakers in stripping exemptions that religious organizations have been able to coast off of. Claiming that this would slip into further authoritarian tendencies from the federal government if the threat does indeed go through.</p>
                <p>Perhaps the biggest source of this move, at least according to watch dog organizations, is that of the John Ashcroft Administration implementing reforms to how assistance is primarily given. With a focus on private institutions and particularly religious institutions, given a huge sum of the work that the administration believed would best tackle charitable assistance. Believing that through the benevolence of the private sector, the bureaucracy of the government would be able to tackle more pressing matters.</p>
                <p>This thought, unfortunately, proved to be idealistic at best and intentionally malicious at worst. With reports of private organizations witholding assistance for majority black communities or not accounting for accurate reports of their funding or how much aid they dispersed. The most emblematic of this entire scandal would be when Hurricane Katrina hit, devastating New Orleans and the Ashcroft Administration being slow to respond. Further investigations into the government's response found these private charities and institutions intentionally witholding their resources until FEMA declared the situation under control.</p>
                <p>Outrage by the citizens of New Orleans, alongside protests from other communities affected by these organizations have opened an eye to the seemingly shady nature of private sector charities. Democrats have decided to use this as a wedge issue in local races with devastating results nationwide. As President Ashcroft has attempted to rationalize his decisions ahead of the campaign trail, many independents are souring on the administration and wish for a real change.</p>
                <p>Already, Democrats in the House have passed a bill regarding this and is set to pass in the Senate. The president, however, has claimed he'll defend moral values no matter what. Indicating a veto of the bill.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image1.jpg'})])
    }

    else if (trickleDown > 3 && reag > 3) { // SCHOOL VOUCHERS AND THEIR INEFFECTIVENESS (2011)
            e.pages.push(`<h2>The Education Experiment / Private Schools Show No Noticeable Difference From Public Schools / 2011</h2>
                <p>In districts across the United States, there has been a call for more substantive action in regards to the educational needs of children. What seemed like common sense policy, in the way of expanding the use school vouchers, has turned into a game of winners and losers. With the well-off able to help their children with their specific needs and those that are in poverty unable to give their children opportunities outside of their neighborhood. This problem has been raised all across America and people want a substantive solution.</p>
                <p>During the 1990s in the United States there was a conversation going on in what should best be done to lift children's educational prospects. While Democrats largely pointed towards a targeted bill at raising the standards of education alongside increases in spending, Republicans focused on a more free market solution. They, alongside school choice advocates, pushed the belief that due to government interference in children's educations, it led to the decrease in a number of national scores. If instead of governments controlling all facets of life, but instead let the curriculum and parents dictate their child's pathway to graduating, you would see a considerable rise.</p>
                <p>Thus a Republican-sponsored bill, the Better Education Opportunities and Investment Act of 1995, was sent and signed by the White House. Through amendments and revisions from its original wording, the finalized bill would only allow a public school within distance to private schools as long as they don't intersect and burden other schools districts. Though Democrats best tried to salvage public education, this would bring about the private school rise.</p>
                <p>Coming back to the modern day, President Barack Obama has lamented how constricted the government is in regards to education. With school districts around the country facing looming decrease in staff and funding due to the legacy of this bill. The Democrats in Congress are deciding to play hardball, forcing a vote on the Expansive Educational Opportunities and Potential Act of 2011 which passed through the House and heads for the Senate. While the Republicans have a slim majority, depending on the votes it could pass. Barack Obama, however, is making education a forefront of his reelection campaign and is certainly finding a favorable audience to the communities that have felt abandoned by the education system.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image2.jpg'})])
    }

    else if (popu > 9 && newWorldOrder > 3) { // RELIGIOUS AFFILIATION HITS NEW LOW (2022)
            e.pages.push(`<h2>Religious Turnaround / Why Are Americans Becoming Less Religious? / 2022</h2>
                <p>A recent poll from Pew Research has sparked some interesting discussions on internet spaces and it's clear to see why. As per the poll's findings, 30% of young adults in the United States identify with a religion. With a massive decrease in Christian identification comparing the previous generations. As many are saying, this might be a start of the 'Irreligious Generation' which has been the trend in countries within the western world.</p>
                <p>When trying to understand how it came to this, we first have to understand the grasp that Christian organizations have had on a number of institutions such as hospitals, schools, charities and other assorted assemblies. While these private organizations were free to use it as they themselves see fit, this has been the source of controversy. Many pro-choice activists reprimanded these Christian hopsitals that intentionally turned down operating on abortions, gay activists criticized the actions charities took in rejecting any aid to queer people within Africa and various other activities that have damaged the face of organized religion.</p>
                <p>Looking further into the demographics of the survey, it seems to be that white participants are disproportionate in their irreligiousness compared to other groups. With muslim and black participants showing a higher proportion of religiousness. Though it still indicates a decline in organized religions that they'll certainly not like in the future. When pressed on their reasoning, if accepted to go through with it, many participants claimed that their upbringing have shaped their perception. Though an interesting tidbit is many didn't deny spiritualism, but were open to it if evidence were able to be brought to life.</p>
                <p>This has not been taken well by religious organizations and influencers. With many believing that modern culture and society is bringing about a 'perverse and radically misandrist' world. Claiming that the increasing prominence of LGBTQ+ representation within media is a big part in this 'atheist-sponsored ploy' to brainwash the youth into these movements. However, many people would rather enjoy life than be miserable at others happiness.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image7.jpg'})])
    }

    else if (rhet > 4 && religiousRhetoric > 3) { // BEWARE OF CATGIRLS (2024)
            e.pages.push(`<h2>Nyaaaa~ In Public / Internet Phenomenon Hits Reality For Republicans / 2024</h2>
                <p>"The catgirls are taking over America!" Or so conservative pundits and influencers are claiming is the case nationwide. Though there has been a viral trend in social media of catgirls appearing in public spaces doing silly activities. This has sparked an electric debate on social media on how this perception affects people's 'social cohesion' and what can be done about it, or at least that's what conservative news sites are attempting to make into a thing.</p>
                <p>Catgirls (in addition to catboys) is a subculture within internet spaces that has individuals potray themselves with cat-esque features such as a tail and ears among others. They will also speak on occasion with cat speak like "meow", though they also speak in a strange basic version of English alongside some emoticons.</p>
                <p>To put it bluntly, this is simply individuals being themselves and enjoying it which should not cause any problems. Or at least, that is the case in a large number of the world but conservatives are attempting to make this into a conversation on how the internet is impacting children in negative ways. With this being a major point as conservatives display. Claiming that if children and subjected to these "perverse" and "insidious" subcultures, they would go about making decisions that they might regret later in the future as an adult such as that of getting on puberty blockers and HRT.</p>
                <p>A proponent of these attacks is that of running mate J.D. Vance as he's trying to help Republicans get the White House after their loss in 2020. This not being his first forray into these types of attacks going after childless cat ladies, Haitian immigrants and trans women, but he's aiming his sights on this subculture.</p>
                <p>"Come on people. We got these catgirls and catboys demanding litterboxes in their schools to play into their delusions. It's an entire fantasy that the radical left are playing into, it's just really disappointing. When we win this election, however, we're going to save America and keep moral values alive. We're the party of sanity folks, lots of testosterone. We're not the weak soyboys like those in the Democrat party. We're the Chads, yeah, the Chads. Democrats are the chuds. We got this in the bag!"</p>
                <p>While this has made a lot of attention on the internet, those outside of these circles are of the opposite opinion. Believing people should be left alone and allowed to dress how they want, act how they want and be themselves. J.D. Vance for his part, has not retracted any of his statements.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image10.jpg'})])
    }

    else { // SUPPORT FOR LGBTQ RIGHTS RISES TO 80% (2024)
            e.pages.push(`<h2>Support For LGBTQ+ Rights Reaches 80% / New Polls Show / 2024</h2>
                <p>The support for LGBTQ+ rights seems to have reached its peak, with recent polls published showing the highest support for queer people since gay marriage was made law during the 2000s. This has been a moment in progress that numerous activists have happily lived to be able to see and what this means for the United States going forward.</p>
                <p>During the 90s there was a rise in Christian sentiment across the country, with the South being the main incubator for this line of thought. With numerous politicians making overtures to these groups, the rights of queer people were the direct line to attack. Using claims of the sanctity of keeping things as God created, the overarching influences of dangerous ideology attempting to shape the youth and plain old bigotry. While many measures across the country were passed to try and 'protect' children alongside censorship, these would with time be struck down and give gay people some semblance of community and acceptance in broader society. Even if it would take time.</p>
                <p>There would be a broad shift towards recognition of LGBTQ+ individuals in the late 90s, with books being one of the most easily digestible and popular ways people would get to sympathize and relate to the queer community. Though this wouldn't be without its hiccups as religious personalities, especially within evangelist circles, would 'declare war' against Hollywood and New York. There would be protests and attempted book bans by groups formed by these people, but the sheer spectacle of adults trying to restrict what children were able to access would lower the success they had initially during the 80s.</p>
                <p>As the world continues to progress, our understanding of ourselves and our planet continues to grow. With the concepts from ways ago clearly being outdated, there is an ideological move towards acceptance and understanding of everyone. Though the process is still ongoing, but things are looking hopeful.</p>
                <p>While the presidential election is ongoing, the culture war that Republicans are trying to make a prominent issue seems to not be budging. With many polls showing that these attacks are actually hurting their chances at the White House, but Republican operatives claim that these are just exaggerations not taking into account those that are afraid of 'being canceled'. Whatever is the case, its quite clear that LGBTQ+ rights are here to stay and grow.</p>`)
            //e.image = ""
            e.executable.push([1, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image9.jpg'})])
        }
    }

    else {
        e.pages.push(`did you know that catgirls are the cutest people ever?</br><img src='https://media.tenor.com/db0yF9G7qn4AAAAM/cat-dance.gif' width='135px'></br><3 catgirls :333333333 ><`)
        //e.image = ""
        e.executable.push([1, (() => {e.image = e.image = 'https://media.tenor.com/xfcvDzNksMkAAAAM/catgirl.gif'})])
    }

// GARY HART
// // SPECIAL CONDITIONS
// //

    if ((cand == 3 && winner == 153) && boldVision > 5 && akResult.result[0].candidate == 153) { // HOW ALASKA BECAME A DEMOCRATIC STRONGHOLD (2024)
        ctsAchievement("fish");
            e.pages.push(`<h2>Mary Peltola Ascends To Be Alaska's Next Senator / The Progression Of A Democratic Alaska / 2024</h2>
                <p>While many political analysts will look at this race as a shocking upset from Peltola, those on the ground were more than enthusiastic for her and the Democrats heading into 2024. The state has always had an independent streak, and thats been proven over the years as Democrat, Republican, and Independents have served in the Congress and governor's seat at least once. Though at the presidential level it has always been more towards the Republicans, but there was an increasing tilt towards the Democrats as each cycle went on.</p>
                <p>An early indicator would be Mark Begich's surprise victory against Ted Stevens in the 2008 Senate election. A race that was not observed as competitive would increasingly come to be so when Steven's scandals got him convicted, and would be the precursor for a sleeper victory that rose Begich's profile in the party. He continues to serve in the Senate especially after the contentious 2020 race that saw his victory by a margin of 0.5%.</p>
                <p>Even at the presidential level since Gary Hart's victory in the state in 1988 and subsequently 1992 showed their was indeed a path for Democrats to win the state, but it would certainly be a tall order after the presidency of his would be over. And it was Gore's inability to induce confidence to Americans and Alaskans that saw a narrow victory for the Republicans. In the 21st century however there has been a growing opinion on Democrats in the state with the 2012 being the more impressive performance for the party, with a more progressive candidate in Feingold winning the state narrowly and the White House.</p>
                <p>In 2024 the conditions were set for a Democratic landslide, but Alaska was peculiarly seen as being a narrow Republican state. Despite this polling showing that even if Democrats were winning Texas and Montana, Alaska was just out of reach Beto O'Rourke wasn't going to take no for an answer. Already rallying across the country, he decided to mimic the Nixon 50-state stategy and actually have it succeed. Many believed this would just fail, but as the polls closed and the results started to be dripped out. Beto would win resoundingly, and with Alaska to boot.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/fi.jpg'})])
    }

    else if ((cand == 3 && winner == 153) && boldVision > 2 && newWorldOrder > 3) { // GARY HART PARTNERS WITH SEGA (1993)
        ctsAchievement("sega democrat");
            e.pages.push(`<h2>Gotta Go Fast! / SEGA Announces Special Celebration For Sonic CD Release With President / 1993</h2>
                <p>SEGA's Sonic the Hedgehog franchise has captivated the minds of young children in the West, especially in the United States as millions of copies have been sold through retailers and bringing the SEGA Genesis to an equal and perhaps even better standing against Nintendo's SNES. Alongisde a cartoon series being in production and a movie being greenlit, its a great decade to be the blue blur.</p>
                <p>Though the release of the next Sonic title, Sonic CD, to promote the SEGA CD that will be sold alongside the game. The peripheral being an interesting attempt at graphics and storage from the original Genesis, even expanding into 32-bit graphics! This is being heavily looked at and the performance will be indicative of the next generation that consoles will go towards.</p>
                <p>One thing that SEGA however hinted at was a publicized early launch in New York City with the inspiration behind the Sonic character. Many speculation would be made, and some looked at the developers behind it to see who it could be. Though once that person stepped out to hold SEGA president's hands out in jubilation, it was the president himself Gary Hart! The cheers from the crowd was truly something, and the clear smiles from Hart and those on the state was certainly something. And the best part wouldn't end just yet.</p>
                <p>The SEGA president would give Hart the controller and would begin to play through Sonic CD. Hart not being entirely new to the medium of video games, he would seem particularly competent at playing through a couple of stages. Even those in SEGA were impressed. Once the show was over with, many people wondered if Hart himself was an avid gamer. To his credit, he would say "Sometimes my children go and turn on the television, and then go about and play Sonic. You know, sometimes they want to see me play. So I'm experienced in that field. And certainly not enough with the executive."</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/sega.jpg'})])
    }

    else if ((cand == 3 && winner == 153) && boldVision < 5 && trickleDown > 3) { // GARY HART UNVEILS AMBITIOUS INVESTMENT BILL (1995)
        ctsAchievement("technology");
            e.pages.push(`<h2>"An Investment Into The 21st Century" / What To Know Of The Extensive Investment Bill By Hart Administration / 1995</h2>
                <p>The Further Business and Public Investment in America Act has passed with a healthy majority. A piece of legislation that entails massive investments into the country's industrial capacity, infrastructure development, and capacities for investment for private enterprise to grow and prosper in the United States. Nearly to the tune of $80 billion, this is perhaps the most expansive projects bill that the Congress has passed since the New Deal. Something that even the most centrist of Democrats can't help but mention in passing.</p>
                <p>Gary Hart staked a lot of his political capital in getting this bill through relatively unscathed, and there would be concerns on that especially with the Republicans and the more liberal Democrats skeptical on if this truly was the best direction to take the country. Looking at the number of deregulations alongside a set of tax increases made both groups eager to try and gut the bill from its ambitious goal.</p>
                <p>Though that would be where Hart's vice president, Howard Metzenbaum, would truly shine in a position that for the most part is not that powerful. Holding meetings with the holdout Democrats to see if there can be a consensus and a gurantee at a vote and willing Republicans that are skeptical at the effectiveness of the bill alongside its big price tag. When Metzenbaum believed they had the votes, the bill would come to a vote, and the vote was rebuff of the Hart Administration.</p>
                <p>Now the legislation will be law and with it comes a number of closed tax loopholes, specific funding portioned towards districts and states, and another tax bracket being created to satisfy the tax demand this bill would come with. This has given Gary Hart hope that the outgoing administration's achievements will be enough to carry whoever his Democratic heir will be. Metzenbaum told Hart that he wouldn't run, due to his age, so that leaves the field wide open for any Democrat to continue Hart's legacy and even build upon it.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/tech.jpg'})])
    }

// // VICTORY
// //

    else if (winner == 153 && cand == 3) {

        if (boldVision < 4 && popu > 14) { // AUTO-WORKERS PROTEST GARY HART (1992)
            e.pages.push(`<h2>Michigan Auto-Workers Heckle Hart At Rally / NAFTA Be Pulled From Vote / 1992</h2>
                <p>As the president does the typical campaign stops and rallies around the country, it seems that he's been met with resistance from a typically favorable demographic. Indeed, at a rally in Michigan, Gary Hart and Governor James Blanchard for his re-election what was supposed to be applause from the crowd instead turned to heckles, boos and comments decrying the administration. While polls have shown Hart to be cruising to victory, this might be a sign of things not being so safe as once assumed.</p>
                <p>During the battle in the Senate to get the North American Free Trade Agreement through, the administration put a lot of capital into getting it through relatively clean of any stripping of its contents. While more protectionist-minded Democrats made their concerns known, fortunately Republicans were able to be convinced to go along with the bill and allow the passage of it. This makes a big step in furthering economic and cultural ties between the United States, Mexico and Canada with Hart quipping of this "just being the beginning."</p>
                <p>Though not without any opposition however. As the bill was only narrowly able to pass through the House and needed the reluctant support of a few keen Democrats to get it out of committee. This has triggered pandemonium across industrial centers as the claim of manufacturing, especially auto-manufacturing, essentially disappearing has got workers in a rage. With the passage of this deal, once Mexico and Canada's governments ratify it, auto-workers are protesting in what would be said to be an aggressive manner.</p>
                <p>Asian-Americans have beared the majority of the brunt against NAFTA. Detriot in particular being the epicenter for racism and attacks on Asian communities, though other cities are seeing upticks in hate crimes. Tensions are high between a lot of Americans and the president is appealing for calm. At a recent campaign stop in San Francisco the president made a plea for peace and understanding, taking a stand for the Asian community and signaling for politicians to work alongside the administration in fighting against these injustices.</p>
                <p>While many Democrats have gone along with this condemnation of attacks against the Asian community, Republicans are much more muted in their support. While those within the rank-and-file have gone ahead and support these condemnations, there is a wing of the party that is increasingly causing problems. The more religious, more 'American' side of the base are much more stubborn to lend any support, or even any words in support. This not without controversy as one of the prominent heads of this movement, Pat Robertson, claimed that there should not be an allegiance to a race but of the idea of America. This has been widely condemned by activists for its racist undertones, but Robertson claims that his words are being taken out of context.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image15.jpg'})])
        }

        else if (boldVision > 5 && redDawn > 1) { // GARY HART NEGOTIATES TRADE DEAL WITH CHINA (1994)
            e.pages.push(`<h2>US-China Further Ties / Hart Claims 'Free Trade Is The Future' / 1994</h2>
                <p>A major cornerstone in Hart's agenda has just been ratified by both parties, furthering economic ties with other nations and pursue investments into the tech sector. China, alongside the United States, have ratified the China American Free Trade Agreement which would open their markets and ensure that tools such as tariffs and subsidies are substantially reduced. At the ceremonial gathering with Jiang Zemin, both leaders eagerly shook hands and looked truly optmistic. This was not just a political necessity for ideological or economical reasons, but the start of what can be a better and interconnected world.</p>
                <p>This did not come without hardship however, at least in the United States, as gatherings and efforts to stall and eventually kill the bill were underway when the initiative was introduced in 1992. The House was the source of what would be Hart's problems and he alongside congressional leadership had to fight to the last politician to get it through relatively unscathed. That didn't mean the Senate was a cakewalk, as Republicans were salivating at playing the obstructionist game with new leadership at its head. Though thankfully through skillful maneuvering from Dole CAFTA passed through and soon the White House where Hart happily signed it, officially ratifying it.</p>
                <p>Transcript from the gathering:</p>
                <p>"This is a momentous occasion not only in American and Chinese history, but also world history. We've connected our economies together, tethered into a state of being that allows growth and success for all. This is a moment in humanity that says that the time of borders is soon to end upon us. No, no no, I'm just kidding everyone! Got a small chuckle from a couple of you, but nevertheless; we've passed a crucial impasse. This tells us that the economics of old. That of tariffs, special conditions and subsidies will soon be behind us. Instead, a global economy that unites us as people and benefits those from the Americas to Africa to Asia. I'm glad to be a part of this initiative, alongside the General Secretary and hope further talks with other nations can be looked into."</p>
                <p>The administration has confirmed of looking into further trade talks with neighboring countries in Asia particularly with Taiwan. Though with this being Hart's second term, it's hard to necessarily look into what the environment will be going into the 21st century. With the effects of CAFTA to be looked into going forward, this can be the test on whether further trade deals can evolve economies.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image13.jpg'})])
        }

        else if (boldVision > 3 && reaganAdmin > 5) { // US-JAPAN RELATIONS STRENGTHEN (2024)
            e.pages.push(`<h2>Japanese-US Relations / President Buttigieg Furthers Economic & Cultural Ties / 2024</h2>
                <p>Pete Buttigieg has come back to the United States after constructive dialogue with the Japanese government in regards to their relationship and what can be done to further ties between the nations. The president's strategy of building ties with Asian nations since he was elected into office has yet to see any substantive results from these efforts. Yet Buttigieg rebuts reasoning: "This is a strategy of trust and furthering our relationships with other nations. You look back at the policy of the pre-Depression United States, it was tariffs and protection. We're shedding that and instead tying ourselves to the global economy."</p>
                <p>This, however, isn't the first time a president has done something like this. In fact, many look to see this policy from Buttigieg as a continuation from the Gary Hart presidency.</p>
                <p>During Gary Hart's time in office from 1989 to 1997 there was a shift in strategy from what was the norm in American foreign policy. This was considered the Hart Doctrine that stated it was in the interests of the United States in connecting itself to the global economy and open relationships with other nations. The administration justified this shift as the 21st century is soon upon us and that the aged politics of isolation and protectionism will soon be a thing of the past and it would be in the best interests of the country to be ahead of the curve.</p>
                <p>This would result in a number of trips to nations around the globe. From the developing democracies in Europe to the emerging countries in Africa to the developing economies in Asia. One country, in particular, that the president would visit a lot during his presidency would be the nation of Japan. As Japan's economy was rising to rivaling the United States, instead of trying to enact punitive measures to punish success, Hart saw an opportunity to further relations instead.</p>
                <p>While economic relations were strengthened during Hart's tenure, there was also cultural relations that were made during his time in office. With a particular notable moment being that of SEGA's video game property Sonic the Hedgehog booming in popularity in the United States, later being attributed to Gary Hart due to his time in office and how it felt "cool". While there have been up and downs in relations since Hart's time in office, it's still going strong and Buttigieg aims to continue it.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image11.jpg'})])
        }

        else if (boldVision > 5 && reag > 4) { // RUST BELT BREATHED NEW LIFE (2014)
            e.pages.push(`<h2>A New Sector Developing / How The Rust Belt Is Being Revitalized / 2014</h2>
                <p>The president has been invited alongside Representative Gary Peters to a rally at the nearby nuclear plant for Peters' campaign for Senate, with the polling indicating it'll be a close race against Representative Dave Camp. President Obama receives applause from the crowd, a crowd made up of the working class and the youth just getting into politics, as he states that we must continue to invest into American energy, business and the people. Looking at it from a different lens the comeback from Michigan and in conjunction the rest of the 'Rust Belt', shows how the economy of these states are shifting.</p>
                <p>In 1990 the Hart Administration proposed an ambitious agenda. Dubbed the 'Heart of America' plan, it intended to bring industry back into these once industrious states such as West Virginia, Wisconsin and Ohio among other states. Through jobs training, expansive education and investing into the tech industry among other points, this plan would "bring America into the 21st century" as Hart happily proclaimed. It was a hard sell, especially with a split Congress but through shrewd maneuvering was able to get a good chunk of his plan through.</p>
                <p>The effects of the legislation wouldn't be felt immediately, but this would help tremendously during his reelection campaign as rural and industrial constituncies were appreciative of the administration's efforts and voted in their favor helping pad the Democrats' margins in the House. There would be further legislation from the administration that would focus on job retraining and investing into communities to help the people that have felt neglected. Though Republican administrations attempted to roll back some of the initiatives and programs Hart started, most of their efforts would be blocked for the best.</p>
                <p>What was once the 'Steel Belt' is now gradually shifting into a new hub of the economy. What many people are now calling it, the 'Tech Belt' is seeing advancements in regards to components and information for computers, robotics, networks and other parts of the technology sphere. The miracle story of Ohio especially is being propagated as a tale of revitalization. Governor Ted Strickland is being praised for his efforts, especially as he's been able to successfully get the legislature to pass ambitious increases to education spending, stating that "teaching the new generation of the workforce is critical with these new technologies." This is following in line with how similar states are reacting to this development.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image14.jpg'})])
        }

        else { // AL GORE IMITATES GARY HARTS PLAYBOOK (1996)
            e.pages.push(`<h2>Election 1996 / Al Gore's Campaign Calls Back To Hart / 1996</h2>
                <p>This campaign isn't looking too hot for the Vice President it seems, being in a severe deficit against his opponent and the odds seeming distant in the Democrats eyes of holding the executive office for another 4 years. Being selected in 1990 by Gary Hart to replace Howard Metzenbaum, who stated his age was his reasoning to respectfully bow out, which fit Gore during his tenure as a young Democrat. Though as Hart's term has gone on it seemed that Gore's outlook on politics would see an increasingly liberal bent, his stance on the environment becoming increasingly clear this campaign.</p>
                <p>Gore's opponent Dan Quayle is broadly seen as a unifying figure both in the Republican camp and the nation as a whole, with this presidential campaign aiming sights at the growing liberal state that the administration has built since Hart's inauguration. Quayle has made a core plank of his campaign addressing the apparent lack of action the Democrats are taking in regards to entertainment that's seen as suggestive or violent in childrens hands. The 'culture wars' as some are calling it, is increasingly being the point of contention for many voters and the Republican strategy seems to be wedging themselves within the 'mainstream' as they believe they are in.</p>
                <p>Al Gore originally was of the same cloth of southern Democrat when it came to national issues; moderate on the social issues and keen on fiscal responsibility. In fact, his reasoning for joining the administration when given the opportunity was to be a part of 'the new generation of Democrat' that has been a clear message by Hart and his associates. Promoting cooperation in trade with allies, investing into the tech industry and putting education at the forefront of the country. While Hart's presidency has seen wise praise, many pundits are skeptical if the Democratic agenda will go on for another four years, potentially eight.</p>
                <p>The 1996 presidential election is a clear line in the sand in which the electorate will decide what path they want the United States to progress to. An America of the future, or an America that is stuck in the past. That's at least the message that Gore's campaign is making, believing that people will vote in the incumbent administration due to citizens being well off due to the Hart agenda. The polls are looking contentious, but there seems to be some clear signal that the American people want to continue Democratic governance.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image16.jpg'})])
        }
    }

// // LOSS
// //

    else if (winner == 152 && cand == 3) {

        if (boldVision > 6 && reag > 6) { // DEMOCRATIC CANDIDATES FOR PRESIDENTIAL ELECTION (1992)
            e.pages.push(`<h2>Campaign '92 / Gary Hart Tops National Polls Against Opponents / 1992</h2>
                <p>It's the 1992 election circuit and all eyes are on the Democratic primary. Whoever is to emerge out of the process is highly likely to be the president and many Democratic insiders and grass roots are going to go all in on getting their candidate over the line. As President Robertson continues to see declining approval among the voters, it's quite clear as pundits have claimed, his campaign is dead on arrival. Though there is not a single event that indicates his mass disgust among Americans; a recession early into 1990, the riots in the aftermath of the decision on Rodney King's perpetrators, and a 'mad man' with his hand on the red button against the Soviet Union have massively went against him in his reelection effort.</p>
                <p>This has led to many Americans seeing the Democratic primary as the real political campaign as it'll indicate truly how much power certain factions hold within the party and what will be needed to get them to support the Democratic ticket come November. Democrats are already trying to dip their toes in the water, with some trying to make themselves the face of the party to fight against Robertson's agenda. The Congress has been patient zero of all this work and one that Americans are seemingly buying into.</p>
                <p>During the previous session, an attempt by congressional Republicans was made to get the Prayer Amendment through. While it was able to narrowly pass the House thanks to the votes of southern Democrats it would face much more pushback in the Senate. Not wanting to destroy the tradition the country has had between the barriers of church and state a filibuster would be made by the young upstart Senator from Minnesota, Paul Wellstone. He would go on to stand the floor for a grueling 12 hours, making an impassioned attack on the amendment if it were to be progressed to the state legislatures.</p>
                <p>This has made it evident that liberalism seems to be on the rise in the United States from the 16 years of conservative governance that consumed the nation, with Carter being the southern blip in between. As by the polls previous presidential candidate Gary Hart has topped the polls not only in recognition but also support. With distant support for candidates such as Lloyd Bentsen, Tom Harkin, William Blanchard and Dianne Feinstein among many others, it's quite clear this is Hart's race to lose. Though as we take a closer look state-to-state, we see more diversity with San Antonio Mayor Henry Cisneros narrowing Hart's margins in the West and Arkansas Governor Bill Clinton having a major presence in pockets of the South. We'll be looking very closely at New Hampshire, as that might make the candidate going forward.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image19.jpg'})])
        }

        else if (boldVision < 4 && rhet > 5) { // TIM WIRTH ANNOUNCES PRESIDENTIAL CAMPAIGN (1992)
            e.pages.push(`<h2>Democrats Are Looking For A Voice / Is Tim Wirth The Candidate For The Moment? / 1992</h2>
                <p>As the Robertson Administration continues to show its incompetence many Americans are desperately looking for the candidate to kick Robertson and Republicans out of office come this presidential race. Despite vocal concerns from rank-and-file members of the party, Robertson is expected to sail through the primaries with token opposition. While his administration has been less than ideal for Republicans, he's stacked his cabinet with established Republicans and those that aren't too radical for the party. A surprising change, but one that Republicans are more than happy to go along with.</p>
                <p>In light of this, Democrats faced with 3 losses each of rejecting factions within the party has left them searching for a new voice. The environment is one entirely deflated by the victories just within their reach being taken away at the last second, wondering if the Democratic brand is just too damaged to comeback to the presidential level. That would be, if there weren't a rising star within the party. True to this statement, a number of young Democrats have been making a name for themselves within the party and one of these people is that of Tim Wirth.</p>
                <p>After Hart left his Senate seat to pursue the Democratic nomination, Tim Wirth would wind up being elected in his stead albeit by a nailbiting margin. Despite the hiccup, Wirth was much the same like his predecessor albeit liberally-minded as he believed social causes were worth fighting for. He began to make a name for himself with his widescoped enviromental legislation that would disparage various practices that harmed the local ecosystems throughout the country, gaining acclaim from these types of organizations for his impact. Not to let down his credentials as a continuation of Hart, Wirth would be key to ensuing legislation in building industry into the burgeoning tech and technologies industry. Even winning praise from more Robertson-skeptical Republicans, he decided to make an announcement.</p>
                <p>Wirth would make his announcement for the Democratic nomination on December 1991, a bit later than other candidates such as Jerry Brown, Bill Clinton, James Blanchard and Tim Applegate. Despite his late entry, Wirth is already seeing support from more liberal elements within the party and even tepid support from the moderates. What is key in this nomination contest is who is best to speak for the country after 12 years of uninterupted conservative governance and how they'll define themselves on the campaign trail. For his efforts, Wirth has been playing the Hart playbook in giving a vague vision and hope for common ground. This has played well with polls and the Democratic electorate seems to largely agree. Though as November marches on, Wirth will need to be well-rested in the hot seat.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image18.jpg'})])
        }

        else if (boldVision < 5 && newWorldOrder > 3) { // GARY HART APPOINTED AS TRADE REPRESENTATIVE (2005)
            e.pages.push(`<h2>Welcome To The Administration, Hart! / President Kerry Nominates Gart Hart As Trade Representative / 2005</h2>
                <p>John Kerry is now assembling his cabinet for the foreseeable administration, winning in a decisive fashion against incumbent George W. Bush. While many of his choices for positions such as Defense, State, Health & Human Services and Attorney General were very expected among the Democratic base there was in fact one choice that has happily surprised many. Gary Hart being appointed as the United States' Trade Representative.</p>
                <p>When Gary Hart was unsuccessful in his efforts to get into the White House in '84 and '88, trying to go for a third time was immediately off of the cards. Believing his political momentum he was able to build up has quietly fizzled out. Leaving him in a position without a job, he thought that his agenda of bold investments into industry and technology wouldn't be best to end at defeat. So, he would subsequently work as a lobbyist in Washington promoting the technologies industry alongside furthering ties with nations in regards to trade.</p>
                <p>This would be his main pursuit going into the 21st century, perhaps even more so as the new democracies in Eastern Europe beginning to find their footing alongside the nations in Asia seeing more job opportunities. Hart would be impassioned in his advocation for globalizing the economy's of nations so that everyone benefits rather than one against another as has been the norm.</p>
                <p>With Kerry's choice of Hart for the position, this signals what the Kerry agenda will potentially look like, liberalism with aspects of investment and progress. Already, diplomats from China seem to be relieved by this shift in geopolitical aims and has confirmed of possibly working with the United States in this aspect. Though it hasn't all been relief, as Republicans are already signaling the messaging for candidates going forward. That is, to attack the Democrats as weakening the United States' influence abroad and surrendering it's autonomy for a globalized order that'll leave citizens at the mercy of these organizations. As the 2006 midterms come about, this'll perhaps signal if Kerry's agenda truly is what people want the country to go forward with.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image17.jpg'})])
        }

        else if (boldVision > 5 && reaganAdmin > 7) { // MICHAEL BLOOMBERG PROPOSES INVESTMENTS IN TECH SECTOR (2020)
            e.pages.push(`<h2>Democratic Primary Underway / Michael Bloomberg Announces Ambitious Platform / 2020</h2>
                <p>New Hampshire was a tight race between Bernie Sanders and Pete Buttigieg, with both candidates tying in amount of delegates and leaving South Carolina as the critical state that'll possibly determine the Democratic nominee. In light of the results, there's one candidate that is proceeding business as usual and it shouldn't be a surprise to anybody. It's the billionaire businessman and former New York City Mayor Michael Bloomberg.</p>
                <p>Mike Bloomberg has been spending big in this race, dwarfing in political spending compared to his oponents with similarly competing billionaire Tom Steyer spending big as well, though not as much as Bloomberg. The nearly $1 billion blitz is the most expensive race in Democratic primary history let alone a political race. This strategy of bombarding the public with his face certainly is a strange choice, especially as he's been lagging in the previous primaries. South Carolina will be the make or break for his campaign and he's dumping his warchest gambling on a big win to cruise through.</p>
                <p>The Bloomberg platform was a bit of a controversial opening as his campaign didn't even have a website until 3 weeks in, leading many claims of attempting to buy the nomination which he's profusely denied. Bloomberg's agenda which he dubs "Modernize America" aims to make massive investments into the nation's strategic sectors. Claiming that artificial intelligence and biotechnologies will be lucrative markets in the future, one in which he aims to make the United States the premiere nation in regards to these. Alongside these infrastructure investments he's also proposed market-based solutions to issues such as climate change, housing and welfare among others. Believing that through these initiatives it would lower the burden for taxpayers while ensuring public programs aren't gutted like Republicans propose.</p>
                <p>It's unclear to see how Bloomberg's campaign will go, especially with how distrustful he is to the wider Democratic base. A recent poll looking at how people view the Democratic candidates sees Bloomberg with 38% favorable, 50% unfavorable and 12% undecided. A very worrying sign for Bloomberg's campaign and one he would definitely need to work on if he were indeed to be the Democratic candidate.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image12.jpg'})])
        }

        else { // TECH-DEMOCRATS PROMOTE JARED POLIS (2024)
            e.pages.push(`<h2>The Colorado Way / Moderate Democrats Promote A Jared Polis Presidency / 2024</h2>
                <p>President Clinton is now finishing up her second term, with a mixed record that has left the public desiring something more from her administration. It's not a lack of policy, in fact, many are dubbing her administration perhaps the "most busy a President has had to face since Johnson's time in office". While many Americans see little solace in her administration's broader pushes domestically and abroad, many show more support for individual agenda items seperated from her. The "Public Expansion" for example, being one of note as it added into the ACA a Public Option, maneuvering for wider access among citizens polling at nearly 80% in support of it.</p>
                <p>This is truly the curse of presidential administration, trying to juggle inter-party struggles with public sentiment and an opposition party eager to get their fangs in for blood. The 2024 presidential election is now between the Ayn Rand enthusiast Paul Ryan, the senator from Wisconsin up against the governor of Colorado Jared Polis. The most pressing issues are seeming to be inflation, the budget deficit, transgender rights, healthcare and trade among many others. The polling as it stands seems to be a dead heat with the race seeming to be determined by the Sun Belt if analysts are looking at it right.</p>
                <p>Paul Ryan rose up in the ranks of the Republican party, climbing up in committees and assignments that gave him more than enough to strike at Democrats' hearts. His keen eye on the numbers, he would be the budget hawk that John Kasich could've dreamed in being. Gaining notoriety for his successful stripping of the Affordable Care Act's more "extreme money sink" provisions as he said at the time. Thus allowing him an opportunity in winning the Senate seat in 2014.</p>
                <p>Jared Polis is a bit of a unique candidate, a relic of politics of the 80s and 90s and one that Polis seems to wear proudly on his sleeve. "We just don't believe in America anymore, but I believe. And I will act. In the best interests of the country, to move it to the future!" at a recent rally. Though, if people knew their political history they would know this is hardly a surprise. Polis has not made his respect for Gary Hart, senator from the 80s and the shining member of the Atari Democrats. He's claimed that Hart's rhetoric and proposed agenda for the nation inspired him and when making the decision to run for the presidency, cited him as his major inspiration.</p>
                <p>There is a lot stacked up against Polis however. The renewal of the Trans-Pacific Partnership, the "culture wars", an economy still recovering from the pandemic and the Russian invasion of Ukraine still hot. Though Polis seems to look at all of it and state clearly that he'll "work to make a better America and a better world". While Ryan is trying to make his case for austerity, Polis has to contend with a base that seems hesitant to embrace his agenda. Though, if he were elected he would be the first LGBTQ+ president succeeding the first female president and first black president. Truly it seems that the United States is progressing, if challenging at times.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image20.jpg'})])
        }
    }

// BRUCE BABBITT
// // SPECIAL CONDITIONS
// //

    if ((cand == 2 && winner == 153) && ((aa[2].candidate == 155 && aa[2].popular_votes >= 2700000) || (aa[3].candidate == 155 && aa[3].popular_votes >= 2700000))) { // GREEN PARTY POLLS ABOVE DEMOCRATS (2024)
        ctsAchievement("germany");
            e.pages.push(`<h2>A Green Decade Is Ahead Of Us / What To Make Of Green Parties Success In The West / 2024</h2>
                <p>As the Green Party of the United States started up officially as a political party, beforehand being various organizations around the country, have ran in elections in an official capacity since the 1990s and especially in the dawn of the 21st century similar to Green Parties across Europe. Though they have always had a small impact in presidential and senate races, they have had a stable caucus in the House which has been where they have been most influential.</p>
                <p>While the Green Party were focused initially on climate policy, with being decently progressive on social issues and economics, there would be an approach in being more proactive in regards to foreign affairs, especially with some members wanting to take drastic measures to address the war in Ukraine started by Russia. This has led to a small schism in the party, with the largely ideological members wanting to keep the party to its leftist roots while moderate members want to form a sort of agreement on policy and a wider tent.</p>
                <p>As we look at the 2024 campaign there's a clear factor that is leading to the surprising rise of Jeff Merkley, the only Green senator, in the polls as of late. Merkley has been the candidate for the moderate Greens and he was able to sail through the primary, on account of having great credibility on the topic of climate action and efforts to expand green energy developments in the country.</p>
                <p>This has come to be one of the defining elections for the broader Green Movement as success in Germany and the United Kingdom alongside representation in Spain and the Netherlands. This can be the momentum that people need to understand the dangers of climate change, and the problems that continued use of fossil fuels, carbon emissions, and encroaching on ecosystems for profit. With a president in such a powerful position alongside the growing influence of Greens, there might be actual tangible policies that can be enacted.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/germa.jpg'})])
    }

    else if ((cand == 2 && winner == 153) && meansTesting > 4 && gaResult.result[0].candidate == 153) { // SAM NUNN VERSUS ARLEN SPECTER (2000)
        ctsAchievement("normal");
            e.pages.push(`<h2>The Election With No Stakes / Bill Clinton's Term Leaves A Lot To Be Desired / 2000</h2>
                <p>Citizens of the United States are in a state of euphoria at the end of Bill Clinton's presidency especially in the wake of the attempted impeachment. Though there are lots of achievments under the administration, some feel like there needs to be a change of pace. Some say that 8 years is enough for Democrats. Others say that Republicans do not have the credibility to be in office due to the excessive investigations.</p>
                <p>This has led to two different candidates appealing to two different electorates. Senator Arlen Specter from Pennsylvania is a man of difference the likes of Newt Gingrich, John Ashcroft, and George Allen. Wanting to work towards a consensus rather than bicker in a partisan manner. He would rather do it for himself. And Senator Sam Nunn from Georgia is truly a Democrat. Campaigning on moral issues and a strong defense. He is really determined to lift up people through Christianity.</p>
                <p>The race has been ongoing for a number of weeks now, and the stakes could not be any higher. The budget surplus and what to do with it, the military budget and how to best use it, education reform, and transparency are some of the issues of the campaign. Truly very contentious and something that gets people enthused and riled up, independent of one the other.</p>
                <p>There has been, however, a concerning amount of visits to therapists across the United States, with many getting mysterious commands from the truly mundane such as cleaning the house to the bizarre such as walking to a location for no apparent reason. Each candidate has stayed silent on this issue plaquing the United States, but hopefully this resides in due time.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/norm.jpg'})])
    }

    else if ((cand == 2 && winner == 153) && meansTesting > 4 && reaganAdmin > 5) { // BLUE DOGS RESURGES (2024)
        ctsAchievement("lots of dogs");
            e.pages.push(`<h2>The Dogs Are Coming Back / A Look Into The New Breed Of Democrats That'll Be In Government / 2024</h2>
                <p>The successes of Democrats in this presidential race cannot be understated. As they were reeling from the beating they took in 2020, which gave the Republicans their majority in the Senate there was a fear of the achievments done under Elizabeth Warren's presidency would be repealed or watered down. There certainly were attempts, especially in budget battles that shut down the government in 2022 but Democrats can count themselves lucky in the Republican's incompetence.</p>
                <p>With the Democrats winning back both chambers of Congress and the presidency, there is an aching for some real reform to be performed. Though Democrats will have to be watchful as their new caucus in the next Congress, while not being conservative, have a different approach to governance from the party leadership. These freshmen representatives and some senators are more pressed on tech investment, open trade with allies and nations, and using market incentives to reach climate targets agreed upon by global agreements.</p>
                <p>These Democrats have no agreed upon name, but many are making a callback to the "Atari Democrats" of the 80s and early 90s. Something in which certain members of this faction of the party are embracing. A platform based on investing into the future with new technologies, bringing industry back through new industries, and lifting the average citizen through embracing education as a core pillar of developing a strong country. While this type of approach fell to the wayside due to the extent of moderation being a tiring force in the Democratic party, it would especially decay in the Republican landslides of 2006 and the "death rattle" of 2010 that made Southern Democrats a small force that it once was.</p>
                <p>These Democrats, while united on underlying principles, are uniquely diverse in their political ideology. Business-minded liberals, Social Democrats, establishment liberals, moderate Democrats, and even socialists are coming together to push forward solutions to solve the long term problems the country is facing. The problem comes with the inherent ideology divide and how to proceed with such reforms to the system, but there can be an opportunity for substantial change.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/dogs.jpg'})])
    }

// // VICTORY
// //

    else if (winner == 153 && cand == 2) {

        if (meansTesting > 4 && popu > 9) { // BRUCE BABBITT FACES PRIMARY CHALLENGE (1992)
            e.pages.push(`<h2>President Faces Party Dissent / Liberal Democrats Support Harkin's Challenge / 1992</h2>
                <p>Looks like the President is in  a crisis of confidence. The Democratic base deflated from his governance thus far and are building up a movement to elect a liberal Democrat. The organization that has largely contributed to this effort, Citizens Advocating for a More Liberal America (CAMLA), argues that the majority of members in the Democratic caucus are liberal and ought to govern as one. The "Dump Babbitt" movement especially became more prominent after the unpopular Governmental Efficiency, Allocation and Reform Act of 1991 passed through Congress. Something that became contentious after the President courted the votes of Republican senators to vote in favor of it.</p>
                <p>When looking for the best candidate to support in the primary, CAMLA attempted to convince liberal heavyweights such as Mario Cuomo and Ted Kennedy and such. Though they would respectfully decline stating that "change'll come from the chambers rather than at the executive level". There was one person that would answer the call and it would be the Senator Tom Harkin from Iowa.</p>
                <p>When asked for his reasoning in attempting to challenge the incumbent president, the senator made a scathing attack against Babbitt. An attack that has electrified liberal Democrats, but seems to leave a sour taste in the tongue of high ranking Democrats. Believing the best course is to meet with the president and have a constructive dialogue that would get their voice heard while getting the agenda they want through. Many activists, particularly black activists, have sided with Harkin with even Jesse Jackson giving him his full-throated support claiming "a Democrat is not one who speaks in platitudes of a liberal nature, but act just as Franklin Roosevelt and Lyndon Johnson did to uplift our communities from poverty and discrimination."</p>
                <p>Bruce Babbitt to his credit has stayed quiet in regards to this challenge, instead trying to attempt a "Rose Garden" strategy by standing by his record and letting the Democratic electorate line up behind the President for another term. The campaign has also made use of the ensuing Republican primary with Pat Buchanan seeming to electrify audiences and terrify Democratic onlookers worried, with Babbitt's team using Buchanan as a campaign surrogate. Whether this move is sound is entirely speculatory, but Harkin is making him sweat and CAMLA are more than happy with that hoping it'll get the administration to move left going forward.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image15.jpg'})])
        }

        else if (meansTesting > 4 && newWorldOrder > 2) { // BRUCE BABBITT FINALIZES FREE TRADE BLOC (1996)
            e.pages.push(`<h2>GNC Was Just The Beginning / Babbitt Champions Expansion Of Free Trade In Americas / 1996</h2>
                <p>Major news has come out of the summit out of Buenos Aires, Argentina with leaders from the Americas for the passage from their legislatures in passing the Good Neighbor Economic Parternship with President Babbitt given an elevated role in the meeting, considering his influence in starting this new economic bloc. It was after the passage of NAFTA did Babbitt put in the gears to assemble a united economic zone in the Americas after successfully uniting the economies of Mexico, the United States and Canada. With economic unions in Europe and the Americas many are wondering if these types of partnerships will be the way of the future.</p>
                <p>So much, in fact, that the Japanese Prime Minister has announced an exploration of this concept in an attempt to solidify its influence in the region while also finding allies against what they see as an "encroachment" strategy from China. Though that's been pure speculation from his words, with most Western economists adding in the belief of a partnership from his recent speech albeit the government has not issued a denial.</p>
                <p>Babbitt's profile has rised significantly as a dealmaker and a person that can get things done. Combined with his efforts at reforming the social programs and tax system within restraints, many are seeing a clear and easy pathway for Al Gore to continue on from his achievements and continue an administration of government reform and strengthening safety nets. This has weirdly enough caused a schism within the Republican Party as leaders were willing to work with the administration in getting the partnership through the Congress, but the rank-and-file have grown frustrated at a party that is governing in their selfish interests than with consistent and strong conservative values.</p>
                <p>It's come to an ultimate showcase of this division with the Republican Convention in Houston, Texas in regards to the party platform for outsider and previously running an independent campaign in 1992 Ross Perot who in a show of influence, flatly rejected the platform and put in his own. While this gained widespread applause from the convention it's gotten him heat from the Republican powerbrokers, even looking into pushing a replacement candidate due to his pure chaos-causing. Ross Perot is running a decidedly protectionist campaign and says that he'll "tear that deal out of Argentina straight in half!" This has presented a campaign this election cycle as an interesting choice between expanding trade and protecting industry. The polls have indicated a close race particularly in the Midwest with Perot taking these centers of what were once industry with southern states seeing an interesting affection for the Vice President. It's unclear as of now, but Gore is promising key points in education, healthcare, infrastructure and campaign reform.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image13.jpg'})])
        }

        else if (meansTesting > 4 && trickleDown > 3) { // SOCIAL SECURITY REFORM LEADS NOWHERE (2006)
            e.pages.push(`<h2>Don't Touch Our Social Security / Republican's Attempts At Reform Crash & Burn / 2006</h2>
                <p>In a not so shocking development out of the Senate it seems the "partial privatization" plan proposed by President George W. Bush has been tabled by the Democratic Congress. When asked for comment the President could only simply say, "there's a lot of playing off one another and not enough opposition. I'll work on it with the Congress."</p>
                <p>Similar to the strategy of "Mediscare" the Democrats would play the President's remarks regarding the priority of his agenda with Social Security "at the very top of the list." Using this tactic for the general campaign, many Republicans would shed the national brand and potray themselves as mavericks. Though it seems that appeal to people's interest just isn't good enough to get them believing, with many incumbents in the House being beaten in the polls and Senate candidates needing to tip toe the line.</p>
                <p>It's a hard beating that Republicans are taking across the country and the economy is seeing some signs of stress. This is going to be a troubling time for whoever the Republican candidate will be once Bush's time in office is over. Already, candidates are staying mum and distancing their relationships with the President. In a bit of a silly moment the White House press would catch Bush shedding a tear causing it to be attributed as his reaction to his approvals plummeting. Whether that's the case or not is to be determined.</p>
                <p>A discussion panel in Colorado was with former president Bruce Babbitt, discussing his thoughts on the current conversation regarding Social Security reform. During his terms in office he casted himself as the "reform president" and to that end it's been largely agreed by economists and political scientists to have been the most ambitious reforms in office since the New Deal. Through the slogan of "responsible welfare, increased service" Babbitt would see critical support in a variety of programs and systems. Believing best to make them accessible while ensuring the government is not overspending. A shrewd man with the numbers, his presidency would eventually see a surplus by the end. He lamented on Bush's failure to get support from the Democrats, putting the onus on leadership for "not meeting the moment. Going for ideological dogma rather than meeting in the middle. Where are the Republicans from when I was in office?"</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image11.jpg'})])
        }

        else if (meansTesting > 3 && reag > 4) { // AMY KLOBUCHAR PROPOSES MASSIVE INVESTMENTS INTO SOCIAL SPENDING (2024)
            e.pages.push(`<h2>Lift The Tides Of All People / Amy Klobuchar Proposes Slew Of Investment Into America / 2024</h2>
                <p>Amy Klobuchar's term thus far has been met with praise from a large majority of Americans, yet why is her campaign for a second term showing worrying signs for victory? That's what we'll be looking at today to see what exactly is provoking this type of response from citizens and the pathway to victory for the Klobuchar campaign. The presidential election of 2020 was seen as a denouncement of "regressive politics", in which the purpose of government was to focus on restraining the costs and entry to programs and systems administered by the federal government.</p>
                <p>Marco Rubio's term was an attempt to "move the Republican party to a new generation" playing into his youth and relative obscurity as a politician in Washington. Pursuing a two-pronged approach of fiscal responsibility and pursuing federalism to services Rubio would enact an agenda of pure Republican policy. Through the previous gains made by the Republicans in the Congress, he had a considerable amount to work with and did so without the regard for congressional Democrats. One of the big achievements that Rubio would campaign on would be the repealment of the Affordable Care Act.</p>
                <p>The aftermath was devestating for congressional Republicans in the 2018 midterms as large swathes of the country rejected the Rubio agenda, putting into play the Democrats to play hardball against the administration. Legislation putting back funding into federal services and programs as well as expanding the eligibility for government aid. Though not all of them would get past the White House with the veto, they were able to scrounge up together some semblance of a welfare state. The campaign for Klobuchar making investment into society's welfare paying off big in the end.</p>
                <p>Though her coattails were thin considering past Republican victories, she and congressional Democrats worked around the clock to invest into welfare and social security of citizens. Perhaps the most surprising of the agenda was that of a "Green America", a very ambitious plank that would put considerable investment into green energy development in the United States. Despite the fears of union workers over this, through job-training programs and easier entrway into colleges partially tuition-free saw a rise in opinion on it. Though not too much, but enough to get it through the halls of Congress and onto her desk where she signed it with several environmental activists by her side.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image14.jpg'})])
        }

        else { // RICHARD CORDRAY FAVORED FOR REELECTION (2024)
            e.pages.push(`<h2>The Ohio Miracle / Richard Cordray Bounces Back In The Polls / 2024</h2>
                <p>Going into the 2024 presidential race and it seems that Democrats have a chance at getting into office with a real, tangible mandate. The Republican administrations since 2012 have governed with a belief in a mandate, only such because of the party's efforts in gerrymandering and portraying the Democrats as out of the mainstream. This has thus far worked out for the leadership but signs of trouble would be apparent during the midterms for Michelle Bachmann as the Democrats would win the House back and narrowly the Senate. Making breakthroughs in the South after what was thought to be out of reach for the party since the presidency of Bruce Babbitt.</p>
                <p>Jim Renacci's presidency has been mired in failures to make himself stand out as a candidate, largely following the Bachmann agenda which contrasts what was his previous ability to meet in the middle with Democrats to work out legislation. Being the attack dog certainly isn't his strong suit as many attribute the few wins in Bachmann's tenure to the Vice President as he attempted to work out agenda items with what would align most closely to her policy ideas. While he made it a point to distance himself from Bachmann's time in office during his 2020 campaign, he would just barely cross the finish line thanks to the breakdown in coalition support that favored him more.</p>
                <p>During the Democratic wave one of the major victories would be that of the Ohio governor's race in which Richard Cordray would overcome incumbent governor John Kasich and narrowly clinch the office, indicating a major Republican stronghold that has broken the electoral reliability that Republicans have held. Republicans holding the major offices of the state for nearly two decades led to a believe in being above the law as state Republicans would be suspected and indicted on numerous shady dealings with various utilities and businesses defrauding and utilizing state funding to put into these ventures. This would prove to be a tough hurdle for Kasich to push aside from his governance that, by all accounts, was seen as broadly supportive by Ohians.</p>
                <p>Cordray's ascension to the governor's office gave him a spotlight that gave many Democrats nationwide an inkling of his candidacy being one of potential. In 2020 he would decline citing the duty of governing the state his top concern, but after his easy reelection in 2022 he would sing a different tune for the 2024 race. Announcing his campaign in a revitalized Cleveland, he made an appeal to the governing he put into Ohio and how he'll implement it nationwide. Initially down in the polls Cordray has seen a bump due to the rising backlash against Renacci's austerity cuts due to the budget problems ongoing from Bachmann's administration. As the polls tighten we'll see if Renacci can carry on and mark a new path or if Cordray will win out in the end and pursue an agenda in investing back into the United States.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image16.jpg'})])
        }
    }

// // LOSS
// //

    else if (winner == 152 && cand == 2) {

        if (meansTesting > 1 && popu > 9) { // BRUCE BABBITT RETURNS FOR THIRD TERM (1990)
            e.pages.push(`<h2>Campaign '90 / Bruce Babbitt Runs For Non-Consecutive Third Term / 1990</h2>
                <p>The Arizona gubernatorial campaign is shaping up to be quite the spectacle, with Bruce Babbitt returning for a non-consecutive term and incumbent Evan Mecham barely surviving a primary effort from detested party members. This governor's race is surprisingly receiving a majority of this election's coverage mainly from the clear lines being drawn in the sand. Whether Arizonans want a governor with practical solutions that'll uplift average citizens or a governor given a mandate to govern as a bold conservative with the mettle to push through their agenda from a rustled state government. Through this lense, it's very apparent why so many people are interested in this race. Alongside the bonus of a former candidate for the presidency returning back to the political spotlight.</p>
                <p>Mecham is surprisingly jubilant following the Republican primary, particularly strange considering the effort other Arizona Republicans attempted to unseat the governor out of power. In fact this seems to have emboldened the governor as he has believed himself to be politically invincible after a previous recall effort by joint efforts from Democrats and Republicans ended up not getting the threshold of signatures. Though controversy has arisen from this as many officials both in the state and in the federal government have questioned the legitimacy of it. Pointing towards a suspicious moment before the deadline came up when nearly a thousand signatures came up missing.</p>
                <p>Babbitt has a certainly unique coalition aligned with him. The typical supporters of Democrats but also a mish-mash of Republicans sick and tired of Mecham's constant lack of respect and behavior. With names like John McCain and Fife Symington behind the former governor he's getting lots of support from various civil groups wanting to kick Mecham out of office. It's indeed an unholy coalition that Republicans are putting their chips in, especially considering that despite Babbitt's more fiscally moderate proposals they were fully within a context of protecting the safety nets that government has.</p>
                <p>As it stands the polls are showing a resounding defeat for Mecham with polls aggregated showing him not even cracking 40% compared to Babbitt's double-digit lead against the incumbent. What's really hurting Mecham's campaign is the propelled Libertarian candidate that, despite playing spoiler, is gaining the support of conservatives that can't stomach supporting a Democrat. Indeed while the Libertarians won't win office they have the capacity to temper the margins in the race in Babbitt's favor. Something Mecham has been trying to stop with arguments in the state government to get rid of the Libertarian off the ballot, largely being ignored by the Secretary of State. As it stands Mecham has a large deficit he'll need to combat and a significant example of the conservative rejection that is occurring nationwide.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image19.jpg'})])
        }

        else if (meansTesting < 4 && reag > 3) { // JAMES BLANCHARD APPEALS TO RECORD FOR CAMPAIGN (2006)
            e.pages.push(`<h2>The Boring Factor / Blanchard Appeals To Common Sense Governance / 1996</h2>
                <p>It's politics, dummy! Or at least that's what the President's main appeal seems to be, to himself and his advisors. James Blanchard's presidency can be summed up to one word, that being: silent. Yes, perhaps in a bold move that's perplexed the Washington press corps Blanchard has been using the executive office and the powers bestowed to him with frightening precision, and little fanfare.</p>
                <p>The recent Social Security Amendments for example were able to sail on through the chambers of Congress with relative ease, allowing the president to boast an increasing surplus that has been confirmed by the Treasury. Through increasing the retirement age to 70 paired with tuning the formula to make the program solvent and projected to last until at least 2033. Though not without controversy as he faced cutting critques from his party's left flank. Stating his administration has played into a political balancing act that is not needed, especially with control of both the House and Senate as of the midterm results.</p>
                <p>Blanchard's political style can be summarized as: let's bring you to the table, and see what we can work out. Facing resistance from the liberal wing he would discreetly talk with some of the wing's more vocal leaders, trying to work out some priority items that could be pushed through in the limited time they have in the current session. Though there were many disagreements, less in ideology and more in how to go about so, there would be a push from the White House on a much more "liberally" doctrinaire agenda. Being a much more "vocal" advocate for policy than previously, expecting the results of the legislation to speak for itself.</p>
                <p>As the 1996 presidential race begins in full force Blanchard has resisted in playing into the Republican's aims. That being painting the president as a left-wing radical looking to transition American government into something akin to the Soviet Union. Or, at the very least, that seems to be the pitch that Pat Buchanan is attempting to spin. His brigade of fervent social conservatives are making callbacks to that of previous president Pat Robertson. Though he would go down in a massive landslide, the party seems to have been taken hostage by a raging hard-right wing. Leadership attempting to quell the flames but unable to do so with much success as Buchanan has attacked both "insider elites" within the parties. It might be another landslide victory for Blanchard, but he'll need to earn that victory than letting the results speak for themselves.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image18.jpg'})])
        }

        else if (meansTesting > 4 && toughOnCrime > 2) { // JOE LIEBERMAN RISES AS TOP CONTENDER (2004)
            e.pages.push(`<h2>President Ashcroft At Record Lows / Joe Lieberman Rises As Man Of The Moment / 2004</h2>
                <p>In what can be described as only predictable, John Ashcroft is facing steep troubles for his second term. To understand how he's gotten himself into this situation we first have to understand the reason for his victory back in 2000. The incumbent Democrat, Bob Kerrey, was initially popular in his victory back in '96 but a slew of scandal and general administrative incompetence has led to his popularity going down in the gutter. Most of all, the participation in war crimes was what propelled Paul Wellstone's candidacy in 2000 deeming it necessary to counteract a president that is morally repulsive. Even worse when top Democrats were hesitant to even support him behind the scenes.</p>
                <p>Thus leading to Ashcroft's victory. An indictment on Kerrey's conduct as well as a social conservative messaging that Ashcroft gladly pushed whenever he could. It could be argued that the median American were ambivalent or even begrudging in their support, but it got him over the line narrowly and with a Republican Congress he would try and push his picture of the United States. One in which is Christian as a whole, and making sure morality was the ethos privacy and rights be damnded.</p>
                <p>Unfortunately for Ashcroft the honeymoon ended as soon as it could start, as many Americans seemed to dislike both candidates. Most of Ashcroft's presidency can be described as the standard Republican agenda with an attempt at "Christianizing" the nation, more often than not failing in that regard. Most of his efforts going towards more private, faith-based organizations and charities to be integrated into the United States' funds for programs at home and abroad. Leading to controversy over a few of these organizations taking the money and not using it for its designation.</p>
                <p>With this in mind, the Democratic field for the 2004 election seems to have many rising stars and established names. Returning candidate Paul Wellstone from Minnesota, Hillary Clinton from Arkansas, Jack Reed from Rhode Island, Antonio Villaraigosa from California, and Evan Bayh from Indiana. Though what many people are looking at is the candidacy of Joe Lieberman. His social stances lining up with the left-wing and his fiscal responsibility enough for the moderate-wing to support. Many seemingly see him as a unifying figure for the Democrats if they were to choose him as their candidate. The problem is that his polling numbers are looking not so good, especially with the competition he'll be facing. Things aren't looking definite at this moment, but it's speculated that the candidate that wins the primaries will be the next president and a slew of organizations and advocacy groups are eager to try and make their mark.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image17.jpg'})])
        }

        else if (meansTesting > 4 && reaganAdmin > 5) { // JOHN MCCAIN ALLUDES TO BRUCE BABBITT IN SOCIAL PROGRAM REFORM (2007)
            e.pages.push(`<h2>President McCain Pushes Ambitious Reforms / Democrats Vow Fierce Resistance In Congress / 2007</h2>
                <p>McCain's agenda seems to be at an impasse as of late as his proposed reforms to Social Security are meeting fierce backlash from the Democratic Congress and public at large. Its indeed been a tough time for the president and Republicans as of late, especially with a sour economy fanning the flames for a backlash that certainly won't be pretty. The administration have attempted to shore up support for the proposed bill, but events have had to be canceled due to the sheer unpopularity of the reforms.</p>
                <p>Going back since the inception of the Social Security program, it's been the target of conservatives due to its expansive burden on the federal government to largely poor results. It being the "third rail" of American politics in which many talk of solutions, but enacting them is a different story entirely. Past presidents have attempted to push through reform to Social Security such as Ronald Reagan and Pat Robertson, yet when those words left their mouths little if any progress would be made on that front.</p>
                <p>This now a project for McCain since his success in passing campaign finance reform, albeit much more bare from his original, and tax cuts he assumed that this would be on the docket for the administration. Posing this as the ability to make the program solvent for the forseeable future through an approach of partially privatizing it alongside lifting the income cap to receive more revenue. Indeed as soon as "privatization" left McCain's mouth would the proposal be dead on arrival. With Democratic leadership seeing an opportunity ahead of the presidential election they've decided to "declare war" on the administration's efforts to harm seniors and those that are disadvantaged.</p>
                <p>The PR war is certainly not favoring the administration as support for the proposed reforms are now in the double negatives, with McCain's approvals facing a similar decline. Now while previously many Americans simply tolerated the President due to his relatively well-rounded administration. Seemingly working around the clock and delivering results, but many Americans are now questioning how authentic this "Straight Talk" administration truly is being with the public. To McCain's efforts, he's been trying to win back popular support. Unfortunately it's not panning out too well as a recent rally in Indiana proved. There he brought up a, at this point forgotten, figure from the 80s. That being Bruce Babbitt during his campaign for the presidency and his "reform" agenda. Claiming that this is a bipartisan effort. To many Americans, this feels like a disingenuous attempt at pandering to bipartisanship where it clearly does not exist.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image12.jpg'})])
        }

        else { // THE DIRTY REFORM WORD (2024)
            e.pages.push(`<h2>Americans Weary Of Reform / How Candidates Have Floundered For Attempting Changes To Government / 2024</h2>
                <p>There are two words in the English language, and practically any language for that matter, that people are skeptical of. "I am here for 'government reform.'" Yes. Those two words and practically just one, reform. As candidates of the past have fell out of favor of the public once those words left their mouths. But to understand this phenomenon we have to look squarely at the events that led to this skepticism. And where else than the emblematic moment of the 90s in which the cornerstone of 'American Social Democracy' took fold.</p>
                <p>Robertson's term in office could only be described in vague general descriptions of terribleness. It truly was with the spike in crime, an economy not built to sustain the tax cuts that the Republicans pushed, and a general malaise in general. All of this, would be the perfect time for a leader to rise to the challenge and try to better the situation of all citizens. Instead it was essentially a declaration of war as Robertson went on a austerity spree. Using the power of 'executive authority' he would attempt to take control of various programs and institutions, though thankfully most were stopped before their full effects were reached.</p>
                <p>Unfortunately not everything could be remained intact and the welfare state was a key target of Robertson's and the Republicans. Using an attempt at bipartisanship they would push for means testing and 'workfare' for the nation's safety nets. While this on paper showed the government spending less, and in theory the people that most need it receive the help they need, it turned out to backfire spectacularly. Welfare recipients would point out the lack of social spending, especially in regards to their specific needs. Physically disabled people for example were unable to get an adequate commitment to their inability to traverse and the understaffed resources these programs and services were straining with. That when Robertson was kicked out of office in '92, there was a mass movement for a 'social democratic' approach to the United States.</p>
                <p>Fast forward to 2024 and this still rings true. Albeit much more muted due to the more than welcomed improvements and expansions to the social safety net. Though Republicans still haven't decided to give up on the losing issue. After all they are the 'party of fiscal responsibility' as they themselves claim. The party seems to not be doing greatly in the polls as the general sense is that the Republican Party does not 'care for the common man'. Citing their continued support for tax cuts for the rich and a commitment to repealing a number of these more than expansive social programs that Americans seem to be fine with. It's tough to say what the path is going forward for the party, as many just plain don't trust them on these matters and they don't want to hear 'reform' from any of their candidates.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image20.jpg'})])
        }
    }

// MICHAEL DUKAKIS
// // SPECIAL CONDITIONS
// //

    if ((cand == 1 && winner == 153) && consensusSolution < 4 && toughOnCrime == 5) { // SUPREME COURT RULES DEATH PENALTY UNCONSTITUTIONAL (2006)
        ctsAchievement("weekend passes");
            e.pages.push(`<h2>After Much Deliberation, History Is Made / Death Penalty Ruled Unconstitutional / 2006</h2>
                <p>In an unexpected decision by the Supreme Court, they would rule that the death penalty is unconstitutional in part due to its unethical and cruel and unusual status as a means of deterring crime. This has led to widescale condemnation from conservatives due to its "sinister decision to throw decades of precedent to appease to radical activists."</p>
                <p>This has been a longtime coming however, as many states except for the Rockies and the South have already done away with their death penalty facilities. This decision simply speedening the pace in which the remaining states are to do away with their facilities. This has however brought about the question on what to do with those in Death Row, with most of the criticisms for the ruling point to this as an obvious fact that the court dismissed.</p>
                <p>However many governors in states that got rid of the death penalty have already tried a number of programs and measures to deal with those that were given a death sentence. Such as refurbished facilities which has been the direction that many states especially California which has attempted to pursue to limited success. The problem being in the overcrowding of prisons in general sparking a discussion on proper prison and justice reform to lessen the amount of people in jail and prison and the rehabilitate those that committed minor offenses.</p>
                <p>The crime rate in the United States, and the world in general, has been on the decrease which has led to an approach in recent times towards being less harsh on certain crimes. Whatever the case is, this has been a big victory for criminal justice activists and they claim that there will be more action to make sure there is accountability and transperancy in regards to policing.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/weekend.jpg'})])
    }
    
    else if ((cand == 1 && winner == 153) && consensusSolution > 3 && trickleDown > 4) { // BILL WELD SELECTED BY GARY JOHNSON UNDER LIBERTARIANS (2016)
        ctsAchievement("massachusett liberal");
            e.pages.push(`<h2>Two Former Republicans, Led By New Mexico / The Libertarian Campaign That's Gaining Traction / 2016</h2>
                <p>As the candidacies for the 2016 presidential race seems to be set in place, with Democrats Bernie Sanders and Republicans Ted Cruz, many voters have voiced a sort of distaste for both candidates. Sanders for his democratic socialism and Cruz for his social conservatism, this leaves an opening for a "moderate" to attempt to win over these disaffected voters.</p>
                <p>Gary Johnson announced during the convention that he endorsed former Massachusetts governor Bill Weld as his running mate, and would eventually be nominated after 5 ballots at the Libertarian convention. This has interesting implications as this has been deemed the "first serious presidential campaign" of the Libertarian Party, something that Johnson and Weld are proud to work towards. With both running the campaign as if they were co-partners, and this has been attracting attention from outlets that would otherwise ignore third parties.</p>
                <p>When asked the reason for running for president in 2016, Johnson said that the partisan politics has to end and instead bring about representation and a consensus-driven presidency rather than an ideologue such as Sanders and Cruz. For Weld it was simply the offer Johnson gave of him of the two of them being "co-presidents", essentially doubling the amount of work that the executive can pursue.</p>
                <p>This has, obviously, led to accusations of playing spoiler against the Republicans. Something that Johnson and the party strenuously deny stating that if voters support them than they should attempt to win those voters over rather than bully smaller parties. Sanders for his part, has stated that more parties operating makes sure voters have a choice and representation. The polling so far has showed a narrow lead for Cruz with Sanders trailing him in the Rust Belt with the Sun Belt seen as decently in Cruz's direction. Though nothing is certain and the polls can tighten up some more in September.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/massachusett.jpg'})])
    }

    else if ((cand == 1 && winner == 153) && consensusSolution == 6) { // MICHAEL DUKAKIS SIGNS EXPANSIVE DISABILITY LEGISLATION (1994)
        ctsAchievement("horizons");
            e.pages.push(`<h2>Accessibility Breaks New Ground / Dukakis Signs Americans With Mental And Physical Disabilities Act / 1994</h2>
                <p>In a big boon for Democrats ahead of the midterm elections President Dukakis has proudly signed a wide reaching piece of legislation aiming at allowing easier access to buildings and recreational places alongside further covering healthcare for those with physical and mental disabilities. This being an expansion to the previous healthcare bill, the Better Health Accessibility and Coverage Act, during Dukakis' first term.</p>
                <p>Largely written by Senator Tom Harkin, this bill massively covers what has always been somewhat taboo in discourse regarding healthcare that being mental health. While depression has always existed in humanity, it was not properly tackled in a way that would be in the person's best interest. Though, especially in the advancements in understanding of emotional and mental functions made during the 1990s, there have been calls to not treat depression and other mental illnesses as a hinderance but rather as a lived experience that can be addressed so individuals are able to live as best of a productive life as they can.</p>
                <p>Mental disabilities have also been given extensive coverage in this bill, which was exempt from the original bill back in Dukakis' first term, but nonetheless still a victory for families, individuals, and those that help people with mental disabilities. This being something that has always been not discussed as much as the problems with smoking and alcohol, but recent developments have given recognition for those with impairments. This bill ensures that coverage in healthcare for autism, ADHD, bipolar disorder, etc. has given these normal people a lifeline to be productive people in their own right.</p>
                <p>This has been something that Democrats and Dukakis himself have constantly worked towards, with their work finally bearing fruit. However some politicians such as Ted Kennedy has claimed that "this is a stepping stone. A major stepping stone, but a good bill that will allow us to finally enact some form of universal healthcare sometime in the near distant 21st century." While these are certainly optimistic words, this bill is still a major reform that many Americans will come to appreciate.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/horizon.jpg'})])
    }

// // VICTORY
// //

    else if (winner == 153 && cand == 1) {

        if (consensusSolution < 4 && reaganAdmin > 5) { // MICHAEL DUKAKIS UNVEILS AMBITIOUS CRIME BILL (1989)
            e.pages.push(`<h2>Senate Democrats Push Ambitious Criminal Reform / Less Crackdown, More Accountability / 1990</h2>
                <p>It's been the few years of the Dukakis Administration and, while many citizens are not holding any breath for grand change, many have been happily surprised with his strategy of handling the economy. Through a measured approach of increasing taxes while cutting spending where absolutely necessary there seems to be, while decently sluggish after the dip in 1990, a noticeable uptick. Perhaps more controversially were the agenda items of what Republicans have plastered all over the screens recently as 'Furloughs, Looting, & Reincarceration' as politicos are now calling it.</p>
                <p>This being Dukakis' premiere legislation in "rehabilitating today's criminals to tomorrow's citizens" as the slogan the administration has been running with. The Criminal Restorative and Rehabilitation Act aims to make prison time for criminals more rehabilitative while also providing a pathway for some to integrate into society more easily. This has obviously been a wedge issue and one that Republicans are playing up to a noticeable "crowd" of supporters. They claim that rehabilitative justice simply gives these "thugs" an out to commit more crimes when out of prison, the moment in which a "ticking time bomb" is waiting once their sentence is complete. This has been scrutinized by various organizations as divisive and underscoring racist undertones, which the party obviously denies.</p>
                <p>Approval for the legislation is a bit all over the place. While rural regions of the country see massive resistance to the idea the cities are much more interested in seeing it be enacted. Of particular note are of independents which is dead even. This proving to be a truly polarizing issue rather than a deeply unpopular one, as Republicans would've wished.</p>
                <p>To Dukakis' credit he has claimed that this bill will address the problem of the "sort of industrial complex we got here in America" with the prison systems. Making a commitment to help the struggling communities across the country facing discrimination a pathway to new opportunities while also protecting the streets through a more community-based approach. The passage for this bill seems up in the air, but many Democrats especially one Joe Biden have been working to get the votes for its passage.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image15.jpg'})])
        }

        else if (consensusSolution > 2 && rhet > 5) { // LLOYD BENTSEN BOWS OUT OF DEMOCRATIC PRIMARY (1996)
            e.pages.push(`<h2>The Vice President Bows Out / The Field Is Wide Open For Democratic Hopefuls / 1996</h2>
                <p>The twilight months of the Dukakis Administration can be summed up as modest. The economy is up, crime is decreasing, people's situations seem to be improving. While there hasn't been much shaken up, there also hasn't been much to meet fierce resistance as the Republicans have tried to make happen. Dukakis has approvals in the mid 50s. Nothing too bad to scoff at, but could've certainly been worse. With this period of relative ease for the average citizen many are looking at who will continue Dukakis' legacy for the next term, maybe two.</p>
                <p>However with what is seen to be a particularly contentious election cycle, another shell has been shot out that'll make the political calculus much more different. Vice President Bentsen has announced earlier last year that he would not run for president in 1996. Claiming to want to retire from politics as a whole and spend time with his family. This has, however, opened up the prospects of many Democratic hopefuls now with an open field ahead of the presidential race.</p>
                <p>Bentsen was a core component to the Dukakis Administration acting as his 'liason' with the Senate, getting Democrats and Republicans together to come up with a consensus-driven mindset when it came to legislation. Though this resulted in ire from liberal Democrats claiming the administration are sidestepping their voices. Nonetheless this gave the Congress one of its more productive sessions in modern history, actually resulting in the favorability of the institution to actually rise!</p>
                <p>Dukakis might be a bit dismayed at this news but already the field is seeming to form. Tom Harkin, Barbara Boxer, Dick Gephardt, Larry Agran, and Pat Schroeder to name a few. A mixture of liberal Democrats and 'New Democrats' are cropping up attempting to make a name for themselves. Speculation on whether Al Gore would run was prominent last year, but he would defuse these rumors by claiming his work is best suited in the Senate. It's a bit unclear where the party wants to go, especially with Dukakis' technocratic approach to governance. Though many citizens seem to be accepting of his tenure as president, and the 1996 campaign will most definitely be where the direction the Democratic Party wants to go towards.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image13.jpg'})])
        }

        else if (consensusSolution < 3 && popu > 9) { // DICK GEPHARDT RUNS FOR PRESIDENT (2004)
            e.pages.push(`<h2>Gephardt Advocates For 'Responsible' Government / Return Back To 'Dukakis-Consensus' / 2004</h2>
                <p>Gephardt is getting a lot of praise from his fellow party members in the Democratic camp, notching up a litany of endorsements from House members and even some small scale Senators. This is really making the field for 2004 clear, Gephardt is the party's consensus choice heading into the 2004 presidential election to hopefully take out incumbent Carroll Campbell. He's been seeing a tightening in the polls which can only be good news for Dick and his campaign.</p>
                <p>President Campbell has had to contest with a divided Congress, leading to little of his agenda actually getting through. Even more so the watering down on some of his proposals such as the tax cuts introduced early into his term. Getting his first black eye from the Congress, he would need to walk back and observe the situation and plan out from there. What he's been largely using to his absolute authority is that of executive orders, utilizing the government with his say-so, and bluntly taking the approach of "the unitary executive theory" of governance.</p>
                <p>This has led to a nationwide conversation on the powers bestowed to the president and, more importantly, how much power should the chief executive have over the nation? The country indeed did democratically elect him in, but does he really have the authority to do these legally dubious avenues when the Congress won't budge? That's what Speaker Gephardt is making a prime case for his campaign and it seems to be a rather potent message. Sailing through the primaries relatively unscathed with a united party, the 2004 presidential race is terming up to be a real stick in the sand on the powers of government.</p>
                <p>Speaking more on Gephardt, he's been in Washington politics since the 80s and probably most known for his 1988 campaign that he couldn't build enough support for unfortunately. When looking at Gephardt's ascension in the House it's spectacular especially with the legislation he was able to get through until 1998. Being the Democratic House leader he helped shepherd through parts of Dukakis' agenda. Though there was a lot of disagreements within, going through the machinations and simply negotiating with Democratic leaders allowed for what is widely seen as a well-remembered president. Gephardt to his credit is using that record to his advantage, claiming that this era of "divisive politics" promoted by Republicans needs to come to a stop. And showcasing a "consensus-driven" administration which is getting Campbell shaking in his boots for sure.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image11.jpg'})])
        }

        else if (consensusSolution > 3 && reag > 4) { // PUBLIC OPTION PASSES (2009)
            e.pages.push(`<h2>Major Healthcare Reform Passes Senate / The 'Public Option' Will Soon Be Implemented / 2009</h2>
                <p>Millions of Americans are cheering in their homes, their place of work, everywhere as an ambitious healthcare reform has passed through the Congress. On a strict party-line vote, with only one dissenter on the Democrat's side, the Affordable Care and Resources Act will soon be signed into law by the president. This has been a tired battle by Democratic politicians and activists since post-World War 2. With most of these proposals being shot down before they could've gained serious momentum.</p>
                <p>That isn't to say that this was an easy journey for the Democrats. It was a particularly vicious media campaign they had to face from the conservative media machine alongside grumblings from the party's center flank. Many critiques of the bill were scrutinizing the idea of a nationalized healthcare system that would do away with existing healthcare that citizens already have. This was something that the Republicans were pinning on its demise, yet through continuous talks with these hold outs the bill would be adjusted. Though a lot of the contents of the bill was kept intact. The "easy part" was over, the "hard part" was getting it through the Congress.</p>
                <p>Republicans would naturally go for a filibuster and would go for as long as they could to not get the bill out to a vote. So now it was time for Democrats to work on the Senate math to get the 60 votes needed for cloture and vote on it. It was a precarious job, especially because of the conflicting interests of many in the chamber. Democrats had 58, Republicans 40, and 2 independents. They had to try and convince their moderate members, especially in the South, alongside one Republican that can hypothetically break the filibuster. Then, 39 hours since the beginning of the filibuster Republican Arlen Specter broke from the party and voted alongside the Democrats. This would result in the vote for the bill 52-47-1; a major victory for the left in the United States.</p>
                <p>And it was finally the signing ceremony with the President, Barack Obama, alongside longtime healthcare advocate Ted Kennedy and an assortment of activists that championed for healthcare reform. The light in their eyes was something to see. The hope for the United States to progress into a system that ensured a public system alongside private. That those in poverty wouldn't have to worry so dearly, that they can receive the care they deserve. The entire nation is happy, and there will be more work to be done.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image14.jpg'})])
        }

        else { // RICK PERRY CAMPAIGNS ON PHASING OUT MENTAL HEALTH DEPARTMENT (2016)
            e.pages.push(`<h2>Rick Perry Can't Remember A Thing / Presidential Candidate Forgets A Government Entity / 2016</h2>
                <p>The campaign for the 2012 presidential election is certainly a spectacle to behold. On one corner is the incumbent president, Democrat Hillary Clinton attempting to win a second term for her party. The other is the 3-term Texas governor Rick Perry as he's hoping to oust Clinton and return the White House back to Republican leadership after their loss in 2012.</p>
                <p>Hillary Clinton was initially the senator for New York during her victory in 2000, building up her presence around the nation and becoming a respected member of the Democratic Party as time progressed. So when 2012 came around and the Democrats were looking for a candidate that would revitalize the party after 12 years of Republican control of the executive branch, Clinton was one of the natural candidates that many Democrats coalesced around. Her term in office could be described as hectic as she has had to face terrorism and a Republican Party looking for no bipartisanship to the nation's problems. This has led to a considerable gap in popularity between the parties, with independents the key to winning the election.</p>
                <p>Rick Perry was the Lieutenant Governor of Texas during George W. Bush's time in office until he were suddenly appointed to be the Secretary of Education, leaving the governor's office and Perry assuming office since 2003. This tenure has seen a lot of conservative policy be enacted, with many onlookers seeing it as a "playground for the conservative think tanks." School choice with emphasis on school vouchers, welfare reform to put more accountability on recipients, right-to-work legislation, and expanding natural gas extraction among others. This has made him massively popular among conservatives in the party, alongside Perry's tendency to tap into the social conservative base every now and again.</p>
                <p>Though the election is not a foregone conclusion for both sides, nothing is more emblematic of the Perry campaign than a gaffe that happened earlier today. At a campaign rally in Tallahassee, Florida with the state being a key state for either candidate to win he began to promise a cut to government bloat. Exorcising the administration's massive budgets to the federal government and wants to take a "chainsaw" to the budget, pointing towards his time in office as low spending and growing business showing these types of governmental action isn't necessary. Though when speaking of what he'll abolish specifically he began with the Department of Education, then the Department of Energy, and stumbled trying to think of a third office.</p>
                <p>He eventually stumbled out "that Department of Psychiatry or whatever" which was actually the Department of Mental Health, which was actually established during Michael Dukakis' presidency in the 80s. This was a part of his two-pronged approach to better citizen's healthcare needs with his push for healthcare reform at the time. With a dual private-public system and a spotlight to the invisible problems facing people; mental health. This was a bold strategy but opposition would come from the Republicans citing unnecessary executive action, but public approval for this new department would steadily rise over the years. With spending to the government office growing as mental health concerns has only grown in prominence, Michael Dukakis is hailed as a true liberal caring for people rather than special interests.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image16.jpg'})])
        }
    }

// // LOSS
// //

    else if (winner == 152 && cand == 1) {

        if (consensusSolution > 3 && reaganAdmin > 5) { // PRIVATIZATION VIEWED UNFAVORABLY (2003)
            e.pages.push(`<h2>Public Admonishes Administrative Cuts / Backlash From Austerity Measures From Administration / 2003</h2>
                <p>There are constant protests on Capitol Hill this past session in Congress as the President and his party are baring the backlash to spending cuts aimed at social spending. To understand how we got here we first have to understand the strategy of privatization that the government has pursued since the 80s. Going back to Jimmy Carter and Ronald Reagan's deregulation efforts, these would prove to result in an "economic boom" that many citizens remember fondly and want to continue.</p>
                <p>This would realign the country's political standings as the liberalism of JFK and LBJ got a lot of backlash thanks to the political and social upheaval of the 60s. Instead it would introduce our "status quo" of neoliberalism, though there was a unique blip in between with the presidency of Pat Robertson. His time in office mixed social conservatism and Reaganesque conservatism with a Christian frame around it, creating a unique coalition that even today stumps most political scientists on how it got off the ground. Though his presidency proved to be lackluster in almost all regards except one easy avenue that all Republicans could agree to. That being spending cuts and abolishing swathes of the bureaucracy.</p>
                <p>A lot of the cuts Robertson's administration pushed were not through legislation, at least for the big portion of it, but through executive order that established a troubling sentiment among those in Capitol Hill and at home; the president had too much power. Various social programs aimed at helping disadvantaged people were restricted and the funding a lot less than what it was from his first year in office. Though there were other maneuvers such as establishing public-private partnerships with Christian organizations for a contigent of people's welfare. Though it has dissipated substantially since Robertson's single term in office, this has become a rallying cry for the Evangelicals to decry any administration's afterwards attempts at discontinuing these programs.</p>
                <p>George W. Bush is facing two roads that will make the road ahead tough for his prospects for a second term. He's promised during the 2000 campaign trail that "not a single cent is going to be cut from these private charities we provide them" alongside promoting this "compassionate conservatism" that led to his victory. The wars in Iran and Afghanistan were initially popular, but paired with the Bush Tax Cuts it has left a federal budget in a worrying sign for the future. Key bills from the Republicans passed through the committees yet the ability for them to reach his desk seems increasingly unlikely due to the filibuster that the Democrats are taking advantage of. Claiming that these bills would essentially keep the public at the whims of private corporations and hurt long term. It's seeming that citizens largely reject the administration's privatization efforts today and going forward.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image19.jpg'})])
        }

        else if (consensusSolution > 2 && popu > 9) { // JOHN KERRY RISES IN THE POLLS (2004)
            e.pages.push(`<h2>Decorated Senator Rises In The Polls / How Kerry's Campaign Is Gaining Momentum / 2004</h2>
                <p>President McCain's popularity has taken a massive dip after what was seen as a time for unity after 9/11, nearing the absolute edge of sub-20% approval among the public. Absolutely carried by fervent Republicans still believing in the "democratization" project in Iraq and Afghanistan. This has propelled a similar sentiment that many are drawing parallels to 1968 and indeed they wouldn't be wrong.</p>
                <p>McCain's ascension to the Oval Office was marked by a noticeable retreading into a resolute foreign policy, one in which would "less Bushism, and more Reaganism" as others have decided to quip about his first term. "The foreign policy of defending our interests, and only our interests, will not be kept. We must be the shining beacon of democracy saving those from authoritarian rule. I will follow a policy of a global fight against terrorism and destabilizing forces around the world." This, while good in the moment after 9/11 united the nation, would just as fastly dissipate due to the conflicts that would ensnare the United States and getting increasingly unpopular among median Americans.</p>
                <p>Thus resulting in a demand from the still recovering Democratic Party to coalesce around the peace movement to withdraw from Iraq. One of the wars more pointed critics being the governor from Vermont Howard Dean that was able to surprise Democratic insiders with a win in Iowa. His opponent in the race, the distinguished senator from Massachusetts John Kerry, was able to win big in New Hampshire and eventually coalesced enough support from other candidates dropping out and some endorsing him. While Dean would be saddened at not taking McCain down a peg, he was more than enthusiastic to rile up the Convention when it was time for their president candidate to address the party and nation.</p>
                <p>John Kerry initially saw low polling due to McCain's initial popularity, but during primary season we got to see decline in real time as more conservative Republicans challenged his authority and Democrats pointed at the various policy failures at the administration's guidance. This has allowed Kerry to run a remarkably swelling campaign as his lack of charisma is now not the main topic of focus. Or at the very least muted despite constant Republican attempts to make it the main point of contention. Though its nearing the first debate, and insiders within the McCain campaign have claimed that the debate will be the make or break for the president which they have consistently coached for. To hopefully switch up the dynamics.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image18.jpg'})])
        }

        else if (consensusSolution > 3 && toughOnCrime > 2) { // DEATH PENALTY BEING PHASED OUT (2018)
            e.pages.push(`<h2>Last States Forcefully Phased Out The Death Penalty / Focus On Rehabilitation Key Focus / 2018</h2>
                <p>As the states of Wyoming, Idaho, Oklahoma, Mississippi, Alabama, and North Dakota announce the shutdown of their death row and penalty facilities it rings out a struggle that activists across the country fought to reverse this cruel and unusual practice. Though there are constant protests that are alleged to take place in the various state capitals due to this slow approach policy that the O'Malley administration has pursued, following the guidance of previous administrations before him.</p>
                <p>To understand how we got here, we first have to go back to 1989 as Pat Robertson, Republican president, declared himself to "crack the skulls of these scum and thugs destroying the soul of the nation." This very statement, alongside policy goals afterwards, made clear that Robertson would have a zero tolerance policy towards criminals. And rather than rehabilitation through punishment would crime plateau and dip accordingly. Massive packages towards police departments for modernization and a policy of "militarization" made the departments to be feared. Except a clear problem would begin to ripple.</p>
                <p>You cannot stop crime through just throwing money at the authorities, tossing them more powers at their disposal and expect the problem to be solved in a couple of years. This had the unfortunate problem of heightening racial tensions between all Americans and especially so after the police officers responsible for the brutality against Rodney King sparked extraordinarily violent riots in L.A. and around the country. Resulting in the largest count of sentenced individuals to prisons and jails, and a particularly haphazard approach to dealing with the overcrowding of these facilities.</p>
                <p>It was clear that the status quo could not continue after Robertson's single term and it was clear there needed to be accountability and fairness in the system. Even Republicans had to figure out how to configure there originally tough-on crime as they were previously, but they needed to after Robertson's partisan and radical attempts at solving the crime issue. President O'Malley can now be congratulated as the last American president to oversee an execution during his presidency.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image17.jpg'})])
        }

        else if (consensusSolution > 1 && redDawn > 1) { // DEAN PHILLIPS ECHOES MICHAEL DUKAKIS CAMPAIGN (2024)
            e.pages.push(`<h2>An Insider Outsider / A Look Into The Dean Phillips Campaign / 2024</h2>
                <p>After a considerably contentious primary season for both parties they have coalesced around their candidates. That being Virginia governor Glenn Youngkin for the Republican Party and Minnesota representative Dean Phillips for the Democratic Party. Concerning Youngkin after intra-party dealings not privy to the public arch-conservative former governor of Indiana Mike Pence agreed to drop out. And with Phillips he would be able to coalesce different factions of the Democratic Party demanding a fresh face and renewal. Not that both candidates have been formalized, the race really begins.</p>
                <p>The administration of Scott Walker has infuriated both parties and their unique coalitions with the Evangelicals furious at his signing of the budget proposed by the Democratic House that included abortion coverage in part of its funding and labor unions with his attempt to force through a right-to-work-esque requirement via executive order. This leading to anger and deadlock for the remainder of Walker's short time in office, especially brutal considering the downballot is expected to not be kind to Republicans.</p>
                <p>Dean Phillips has been building up an image of an outsider. Ironic considering his time in the House of Representatives yet "an asset" according to the Democratic hopeful. Claiming that "it takes an insider that sees the machine working for yourself to get an understanding of how deep this is and see ways to shake the system up." This has been his campaign mantra for much of the primary and there seems to not be any thought of reversing this strategy.</p>
                <p>Yet in other cases Dean seems to play into a sort of technocratic persona that many look back and reference Dukakis' 1988 campaign. And Phillips would simply confirm that for you. As he pushes his agenda through the campaign trail a lot of observers are noticing a worrying pattern with Phillips to Dukakis. Going relatively easy on Pence for national unity and taking things safe in regards to the Walker presidency. This has led to Democrats persuading Phillips to take a more aggressive approach heading into October. And he and the Democrats hope this returns a good result for them come Election Day.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image12.jpg'})])
        }

        else { // THE PROBLEM WITH TECHNOCRATIC GOVERNANCE (2024)
            e.pages.push(`<h2>President Yang Dealt A Blow In Agenda / Americans Don't Want Technocrats? / 2024</h2>
                <p>Bad news comes out of Capitol Hill as Yang's signature "Next Generation" agenda which during his 2020 campaign detailed deep investments into a technologies economy. Embracing the current influx of what is "certain to be the economy of 2028 and 32 and 36 and onward" as he said. Claiming that AI is the next frontier that the United States would be foolish to not invest into.</p>
                <p>This has, unfortunately, been a staple of the Yang administration as his more that idealistic proposals during the campaign have been watered down or nonstarters entirely. Playing into a feeling of betrayal from Yang 2020 voters that might be hesitant to support him in his reelection bid. Despite that, there has been some progress going on such as increasing the usage of electric vehicles, investing into green energy and lowering the United States' carbon emissions, and trade deals with allies among other actions.</p>
                <p>This has put Yang and his style of governing in a standstill as intra-party conflict is reveberating due to Yang's more business-minded policies that he has pursued. During the 2020 campaign he made overtures to the progressive and moderate factions of the Democratic Party, using his vague platform to appeal to everyone. While this worked to elect him into office, he needed to show his supporters that he would follow through. They would be let down as the rhetoric seemed to continue to be vague with a more technocratic approach. This eagerly surprised moderate Democrats but betrayal from progressive Democrats.</p>
                <p>This has indicated an uneasy reality that seems to be realising in the 2024 election campaign. It seems a lot of Americans are fed up with this technocratic approach that the Democratic Party has pushed since Michael Dukakis' failed presidential bid in 1988. This has increased calls for President Yang to show his progressive bonafides that he used during his initial campaign. If Yang is to win reelection, he would need to keep his uneasy base including progressives and perhaps put his technocratic government style to the backseat for the time being.</p>`)
            //e.image = ""
            e.executable.push([2, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image20.jpg'})])
        }
    }

// PAT ROBERTSON
// // SPECIAL CONDITIONS
// //

    if (((aa[2].candidate == 154 && aa[2].popular_votes >= 1500000) || (aa[3].candidate == 154 && aa[3].popular_votes >= 1500000))) { // CHASE OLIVER COMPETITIVE IN SENATE RACE (2022)
        ctsAchievement("anti party");
            e.pages.push(`<h2>Georgia Might Just Define The Direction Of America / Libertarian Candidate Heads To Run-Off Against Democrat / 2022</h2>
                <p>The unthinkable just happened, that being a third party having an actual chance at getting representation in the Congress. Many parties throughout the past were given that honor, but post-World War 2 brought about a lessening influence of these alternatives to a big tent consensus among the Democrats and Republicans. With various parties like the American Independent Party and Reform Party failing to capture the moment, it's definitely a shock here in Georgia that this might become reality.</p>
                <p>During the first round there was Raphael Warnock, the Democratic candidate, Herschel Walker, the Republican candidate, and Chase Oliver, the Libertarian candidate. Initially the race was seen as competitive between Warnock and Walker, leaving Oliver as a "spoiler" which has plaqued many third party candidates since the modern understandings of campaigns. Though in previous elections Libertarians were able to notch some impressive victories such as in 2016 when, with Gary Johnson as the Libertarian candidate, was able to attain federal funding for the party in 2020 due to meeting the 5% threshold.</p>
                <p>This seemingly put Libertarians on the map as a "serious" political force, or at least in recent memory as a restructuring of the party took place to make it a far more professional organization. Attempting to soften its image and distancing from the "fringe" image that constantly loomed over the party with 2020 being a real attempt at showing the Libertarian's ability to organize and actually win elections to dispel the "spoiler" attacks.</p>
                <p>And as we look at Oliver's success in getting to the run-off, it's a far greater achievement in eclipsing an established party such as that of the Republicans. While the run-off election will take place in December the result for this is truly up in the air. Walker and other Georgia Republicans have denied any endorsement for Oliver's campaign and Oliver has returned the favor stating he's "not governed by party interests or special interests, but by people's interests." Whatever the case is, all eyes are on Georgia to see if there will be a surprise victory for Oliver.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/anti.jpg'})])
    }

    else if ((winner == 153) && reaganAdmin < 5 && quickstats[0] < 121) { // GEORGE BUSH MUSES OVER ON POTENTIAL CAMPAIGN (1992)
        ctsAchievement("wimp factor");
            e.pages.push(`<h2>Failure From The Christian Right, Back To Status Quo / Former Vice President Leaves Presidential Run Up In The Air / 1992</h2>
                <p>As the Democratic president continues on their presidency there leaves the question on who will take up the mantle after Robertson's failure. Indeed it seems there is no clear successor as Robertson's candidacy was a rebuke of the approach that Republicans attempted beforehand, which was conciliatory towards a consensus with Democrats. Robertson decried the degeneracy that the Democrats supported, the inflationary tendencies that gave way to stagflation of the 1970s, he represented as he claimed the "moral majority" of the nation.</p>
                <p>What makes this all the more weird is the lack of a real candidate that Republicans are looking towards. With leadership being suspiciously quiet with any notable figures. Dan Quayle has been the most widely speculated to be the candidate, and notably no groups seem to heavily protest such a candidacy. Though other picks such as Governor Pete Wilson, Senator Howard Baker, Representative Jack Kemp, and Senator Bob Dole. While the ring is wide open for these candidates, they'll need to make sure who is the base they'll most appeal to.</p>
                <p>Though perhaps the most interesting candidate that has been coy on running is the Former Vice President George H. W. Bush, who for his part has only briefly entertained the talks of a campaign as a comeback from his 1988 performance. Just barely short of the needed delegates, Robertson through fantastical maneuvering was able to just barely get the delegates needed to win the nomination. Bush has never left that memory of just barely out of reach, and it might be the spark that gets him to run again.</p>
                <p>Bush had the label of a "wimp" during his initial primary campaign, something that he desperately tried to combat throughout the primary. While he earned the respect and endorsement of many Republicans during it, it seemed the grassroots were very enthusiastic with Robertson which took the almost ensured victory of Republicans away from them. This campaign, if it were to be enacted, would be a departure of the previous George Bush. One that is very agressive and less conciliatory towards both allies and opponents, something that was just barely tapped during 1988. It's tough to see how this attempt at the office will turn out, but it's certain that George Bush won't take this lying down and is willing to get down on the dirt with his opponents.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/wimp.jpg'})])
    }

    else if (religiousRhetoric == 8 && newWorldOrder > 3) { // MICHAEL HUFFINGTON RUNS FOR PRESIDENT (2004)
        ctsAchievement("log cabin");
            e.pages.push(`<h2>A New Outlook In The Republican Party? / What To Make Of Huffington's Announcement / 2004</h2>
                <p>The crowd is unusually jubilant in Des Moines, Iowa for the surprise candidacy of a lifetime. Indeed it's shocking due to its very nature in Republican politics. The well known senator from California that has made a name for himself as an independent that is willing to work across the aisle its Michael Huffington. The cheers come from a distinctly less influential group in the Republican tent; that being the youth. While Republicans have always attempted to reach youth voters through outreach, they have always been the less favorite between the two parties. Something that Huffington hopes to at create dialogue during his campaign.</p>
                <p>Even more surprising is his campaign tours across Iowa as its been more or less deemed tough ground for Huffington to make a breakthrough in, considering the base aligns more with Mike Huckabee. Huffington states that "just leaving out sections of voters because of their views, it just doesn't sit right. I aim to represent all Americans, even those that are so squarely against me." While the other campaigns have kept their official mentions of Huffington relatively clean, those that are supportive say a different tune.</p>
                <p>Michael Huffington is the first open bisexual in the Senate, which has earned him a magnifying glass in his relationships, his work, and his status in the party. It hasn't helped that Republican leadership has always given him the side eye throughout, and it certainly isn't lost on the senator. This has given him the status as a sort of maverick in the party, even if his record in the Senate has decently aligned with his fiscal conservatism. Though he has been a consistent vote alongside Democrats on a few bills in regards to social legislation, which has always angered the leadership.</p>
                <p>This has given him a bit of unintended attention that he has always attempted to push to the side, stating that he would always focus on his constituents first rather than ideologues. This has given hope to more socially liberal Republicans that they do indeed have a voice in the party, even if its outweighed by the sheer presence of social conservatives. The Log Cabin Republicans has enthusiastically endorsed Huffington stating he would "represent a transformational step forward for LGBT people and the Republican Party in general" alongside the Human Rights Campaign group stating that "there must be a voice for LGBT people in both parties, and Huffington is a great leap forward." While the path to victory for Huffington is certainly tough, perhaps he can make history happen. One in which can help the United States move towards a more equal and progressive society.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/log.jpg'})])
    }

// // VICTORY
// //

    else if (winner == 152) {

        if (reag > 5 && trickleDown > 3) {  // JOE BIDEN INTRODUCES BUILD BACK BETTER AGENDA (1992)
            e.pages.push(`<h2>We Need A Modern Deal, Jack! / Joe Biden's Build Back Better Agenda / 1992</h2>
                <p>Robertson's presidency has not produced much to instill confidence within the Republican Party, with his approval solidly in the 30s and the conflicts he's engaged in with Democrats, foreign leaders, minorities, religious figures, and gay people has contrasted with the "Happy Warrior" campaign that Joe Biden has so far ran. The campaign could not be clearer with Robertson continuing to stoke the flames of tension between all kinds of groups and Joe Biden building a coalition of all sorts of supporters eager to kick Robertson and the Republicans out of office.</p>
                <p>When Robertson initially attempted to pursue his agenda he would throw away any consideration of working with the Republican caucus, believing that they would not have his best interests in mind and attempt to water down his plans. This would spark a feud between the presidency and the Republican leadership, something that would linger the question of a potential primary against the sitting president. Something that would repeat of the 1976 primary between Gerald Ford and Ronald Reagan, but can it actually succeed this time?</p>
                <p>Joe Biden on the other hand has been working on righting the campaign flubs that his initial campaign in 1988 experienced, while attempting to make it authentic and honest which has been a centerpiece of his entire campaign. While he has made a number of gaffes during the primary his approach landed well with Democrats and soon at the Convention he would be confirmed the Democratic candidate for the 1992 presidential race. Holding onto what he says is his "Scranton roots" his speech enstilled that we need to rebuild the decay of America. Not through screeds against the vulnerable and the desperate but through giving them the opportunities and safety nets to allow them to participate and contribute to society.</p>
                <p>Something that is especially revealing is his agenda he plans to enact in the White House which his campaign has dubbed 'Build Back Better'. A plan to rejuvenate America through investing in the future by way of massive infrastructure projects, investing into new technologies and sectors to be at the cutting edge, and amping up funding for research and development to make breakthroughs not only in medicine but also in utility. While this would normally have union workers skeptical, Biden has a certain aura around him to union workers that gets them to rally around him with one calling him 'Diamond Joe'. The 1992 race is seen as highly favorable to the Democrats, but campaigning some more wouldn't hurt.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image22.jpg'})])
        }

        else if (rhet > 4 && religiousRhetoric > 4) { // BOB CASEY ANNOUNCES PRESIDENTIAL CAMPAIGN (1996)
            e.pages.push(`<h2>Democrats Shaking Their Heads / Pennsylvania Governor Bob Casey Clinches Nomination / 1996</h2>
                <p>The stage is set for a truly interesting for the Democrats. In 1988 they attempted to take a different direction from what was the norm in Democratic politics before it. That of liberalism that was entrenched into the American psyche in Roosevelt's 4 terms of office, Kennedy's limited time in office, and especially during Johnson's term to cement that of proactive government intervention for the people's needs. Of course this would have its limits, especially in the wake of the "social backlash" that Americans felt in the great lengths Washington attempted in equality. Leading to the presidencies of Nixon, Carter, and Reagan that aimed at reigning in the excesses of a bloated government.</p>
                <p>The same goes for 1992 in that the Democrats truly tried to soul search for the right candidate this time due to Robertson's inherent weaknesses finally actually having to govern a nation of differing nationalities and religious beliefs. Some believed a liberal candidate would do just fine in the environment while more moderate members thought they should try again with a "candidate oriented to the nation rather than to ideologues." They would eventually settle for Atari Democrat Al Gore and would unfortunately run short against fresh-face governor of California Pete Wilson.</p>
                <p>Pete Wilson's presidency so far has been a mix of conservative priorities such as welfare reform, increasing spending for police departments, being tough on the Soviet Union, and transitioning the military for what is to be a new century of problems alongside building a consensus with Congress Democrats on healthcare, military budget cuts, and increasing pressure on the apartheid government of South Africe. While Wilson's approval among the general public has been steady, he has not gained the favor of Robertson and the evangelical base with his hesitancy to work on any legislation to limit abortions as being a critical point of disagreement among the Republicans.</p>
                <p>And on comes Bob Casey who just announced his presidential campaign early last week. Stating that the Republicans have betrayed the public's trust on all matters. From not properly addressing the root causes of crime, the lack of accessibility to healthcare for Americans, the failed policies of trickle-down economics, and surprisingly the life of the unborn. This has come as a big contention within the party as abortion has become an extremely tense topic to even navigate, with many politicians opting to attempt to ride the line on abortion access. Casey is perhaps the biggest exception in the Democratic race, despite it not being the full front of his campaign many journalists and newsrooms are indeed making him the "anti-abortion candidate." When asked about if his candidacy's central issue being abortion he would state that it's political opportunists attempting to make something out of nothing, and that his other policies would decrease the amount of abortions performed every year.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image30.jpg'})])
        }

        else if (popu > 9 && newWorldOrder > 3) { // GEORGE W BUSH FACES SCORN FROM EVANGELICALS (2004)
            e.pages.push(`<h2>Fish & People Can't Coexist / President Bush Apologizes For Recent Gaffe / 2007</h2>
                <p>Scandal is hitting the Bush Adminstration once again, with a core constituency that he depends on and campaigned very closely with are heating up the intensity for the Bush campaign. Especially with the presidential race that is happening right now, and the unpopularity of Bush continuing to increase as November gets close. If this is any sign for Republicans, they will need to recalibrate who their campaign is for and do so in a timely manner as Democrats have all to gain with simple inaction.</p>
                <p>The expansion of sanctuaries designated for wildlife and marine life that have been indicated to be endangered due to hunting, encroaching on their ecosystems, and changes to the climate that has left their homes difficult to adapt to. While Bush initially vetoed the Marine and Wildlife Preservation for the Future Act it would easily be overrided due to a surprising consensus in the Congress, dealing a blow to Bush's credibility especially with this bill passing largely as is. When asked by the Republicans that supported the veto override, they stated that it was the messages they received from their constituents that wanted the bill to pass. Ultimately it seems that environmentalists have won this battle, and has boosted their confidence on further legislation to further lessen American's carbon footprint.</p>
                <p>Bush attempting to save face agreed to hold an event at SeaWorld Orlando in front of the tank that shows off their orcas that they keep for their shows. During it, he would say that the administration would do as much as they legally can to support the bill but not before dropping a gaffe that has angered his evangelical base. "We've seen that drastic measures are being taken in place to ensure that equality for fish and... you know sealife. I'll tell you, we come in peace fish. I believe that people and fish can coexist." initally seen as innocuous by the press and observers, he has received backlash from evangelicals and animal rights activists.</p>
                <p>For evangelicals it was his attempt to say that fish and people can coexist seen as that fish are seen the same as man. While for animal rights activists giving his speech at a place that is known for the unethical treatment their orcas receive alongside the way they bring these creatures of the sea into their establishment. Bush would then go on to apologize to evangelicals for his gaffe stating "I made a poor choice of words you folks... know well. I recognize that we as people on this Earth have. Y-Y-You know what I'm talking about. We lived in this globe in connection with one another." He would, however, be silent in any remarks to animal rights activists for his choice of SeaWorld Orlando.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image28.jpg'})])
        }

        else if (popu > 4 && rhet > 7) { // JOHN KERRY APOLOGIZES FOR MILITARY CONDUCT (2006)
            e.pages.push(`<h2>Officers Discriminated By Their Orientation Given Recognition / President John Kerry Apologizes For Military's Conduct / 2006</h2>
                <p>As we celebrate the repeal of the Don't Ask, Don't Tell policy that was initiated under President Clinton's time in office, alongside the earth-shattering vote to legalize same-sex marriage, we must look towards the future under John Kerry's presidency. Especially with two more years before it'll be time for another election this time for his vice president, John Edwards, to potentially carry the mantle for liberalism. Though that's getting too far ahead.</p>
                <p>John Kerry's 2004 campaign against President Bush was an especially contentious race as polls showed it to be neither in the candidate's place. Meaning it would have to be about trying to juice the turnout from their supporters and hopefully clinch the race, but enough to not cause another 2000. Kerry, while being not the most enthusiastic for Democrats to rally around, was a solid liberal that many could support. Especially after he made a number of key policies the main point of his campaign such as bring back credibility around the world, a withdrawal from Iraq, repealing the Bush Tax Cuts, and, perhaps most shockingly, to codify gay rights.</p>
                <p>While this was criticized for being too progressive for the times, it worked out really well as understandings of queer people has significantly improved since the 1980s. With many families and people knowing at least one person around them being in the LGBTQ+ community, thus making any attacks on them land awfully to the wider public besides the most religious. Instead it left Bush and his campaign speechless as they attempted to use the gay marriage referendums that were pushed across states to act as a wedge, but instead had to answer for why they were playing such an anti-gay campaign.</p>
                <p>And now 2 years from that stands John Kerry addressing the nation live from the Oval Office. To make a dedicated speech in celebration for the nation's LGBTQ+ soldiers and federal employees and the progress that the country has made so soon. It's indeed an achievement and something that marks an acceptance for gay people not only in the United States but in the West as well as the United Kingdom, France, Germany, the Netherlands, Poland, Spain, Denmark, Sweden, and Finland also working to legalize gay marriage in their countries. This is a victory for the dignity of the LGBTQ+ community, and there is hope for more to come for a more just, accepting world.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image29.jpg'})])
        }

        else { // TOM STEYER PUSHES AMBITIOUS SOCIAL LEGISLATION (2022)
            e.pages.push(`<h2>Democrats Pledge America To Progress / President Steyer Holds Strong On Social Issues / 2022</h2>
                <p>The midterms are shaping up to be a shellacking for the Democrats under Steyer's leadership, a particularly divisive president due to his status as a billionaire during his run and eventual ascendancy to the White House. While Steyer has attempted to pass his agenda made up of pro-green investments and a gradual establishment of a carbon tax are looking to impact Democrats quite severely around the country, the Rust Belt states making up a large section of discontent from voters. While Steyer has kept healthy approval since taking the oath of office, the Democratic party itself does not reach the same amount of praise from people polled.</p>
                <p>During Tom Steyer's initial campaign for president he would be the candidate for climate change and tackling global warming through a nationwide carbon tax and investing into the growing solar panel, electric vehicle, and converting old America into a more "greener and connected communities." While this won praise from climate activists and Democrats all around during his 2020 campaign, as soon as he took office he would face the realization that the slogans and platitudes were over and it would now be time to act in America's interest.</p>
                <p>His agenda has been stalled by a combined caucus of Blue Dog Democrats and Republicans with the main complaints from the Democrats that opposed being the dramatic costs these bills propose alongside closures of manufacturing in the remaining areas that would hit these Democrats especially hard. Steyer's administration has seemingly worked hard to attempt to get these Democrats to support the bill, with some concessions for a few from what has been the talk in Capitol Hill. Even Republicans have been attempted to get their support, with most denying any discussions except for the more moderate members of the party. Indeed it seems that the two parties are facing steep opposition from their caucuses in regards to these climate bills, and all it would take is a couple of members each crossing the aisle to make this vote the most tense since the APHCA repeal vote that was rejected by one vote from a Republican.</p>
                <p>Looking at the big picture of Steyer has stood up for minorities during his presidency, passing the George Floyd Justice in Policing Act and further expanding protections and anti-discrimination efforts for members of the LGBTQ+ community. Making his presidency perhaps the single most queer-accepting administration since Biden's administration from 2008 to 2016. While this has emboldened social conservatives in the Republicans to attempt to use this as a sort of "wedge", recent polling has shown a near-70% acceptance of transgender Americans alongside a near-80% acceptance of gay marriage. And the president has aimed to provide further legislation to "right the wrongs" from the past actions of the United States, with many citizens looking to see how he will act going forward.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image23.jpg'})])
        }
    }

// // LOSS
// //

    else if (winner == 153) {

        if (popu > 9 && toughOnCrime > 1) { // RICK SANTORUM SWEATS POLLS AGAINST LINCOLN CHAFFEE (2016)
            e.pages.push(`<h2>The Incumbent Is In Trouble / Former Republican Beating Out Santorum In Polls / 2016</h2>
                <p>As the polls "tighten up" as many spectators assume will be happening it sends a dire message to the president. He is in danger; and it seems increasingly unlikely a second term is in play. That is the message Rick Santorum will have to give to the despondent base he cultivated in 2012 and have stayed loyal to him. Republican turned Democrat Lincoln Chaffee couldn't be more happy about the news. Departing from the party in 2008 and declared himself independent as he went on to be elected as the governor of Rhode Island in 2010.</p>
                <p>The message is clearly a rebuke from the orthodoxy that has seem to have taken over the Republican apparatus, some speculating that this indeed was the reason for Chaffee alongside other former Republicans to ditch the party in lieu of new prospects. So how did we get here? We first have to understand the increasingly pivotal candidacy of Pat Robertson in 1988 that set in place an ideological remaking of the party. Initially being in support of the standard issues that made Republicans so, they would start to gain influence in the party infrastructure. Becoming a necessary vessel in channeling the discontent and anger that conservative-minded people held.</p>
                <p>This has been dubbed the "Christianizing of the Republican Party" as candidacies starting to gain more traction in the primary process, leading to an outright ideoligical takeover of the party as the old guard that stood alongside Reagan retired. All of this accrued to the ascension of Rick Santorum into winning the Senate seat in Pennsylvania by a narrow margin. The campaign was seen as the dirtiest up to that point, with Santorum throwing around homophobic comments at his Democratic opponent Harris Wofford.</p>
                <p>Ironically enough losing that same seat the next cycle to Wofford he went into political hibernation aiming to build his relationships with the Republican base and the churches. Then in 2012 he announced his presidential campaign in a roaring crowd of largely white Evangelicals, which made it clear what made up a majority of his base. Despite Richardson's best efforts he couldn't recover the economy enough to satiate the public alongside a feeling of social unrest, mostly made up by a contigent of people fed up with the political system being largely attributed to Santorum's rise to the executive office. Making it all the more ironic that his presidency has been lack of substance except for his sporadic use of his pen to govern without the Congress. The polls show a near ten percent lead in Chaffee's favor.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image25.jpg'})])
        }

        else if (rhet > 5 && religiousRhetoric > 4) { // PAT ROBERTSON STARTS CHRISTIAN COALITION (1991)
            e.pages.push(`<h2>The Start Of More Christian Republicans? / Pat Robertson Plans To Support 'Moral' Candidates / 1995</h2>
                <p>It comes as no surprise to even the most forgetting Republican that the 1988 presidential race would not be the last appearance for Pat Robertson, but what many could not imagine so soon is an organization aimed at "supporting moral Republicans and keeping the majority of America within our judeo-Christian values." The Christian Majority as it has been established in light of fellow pastor Jerry Falwell's Moral Majority closing its doors due to lack of monetary support. It has not been confirmed if this is the successor organization to the closure, but this one is a different beast to what was previously and increasingly raises the question of Robertson's continued presence in Republican politics.</p>
                <p>Christian Majority has already had an effect on the electorate considering the, what was once unthinkable, primaries against longstanding and respected members of the Republican Party. Robertson, as the clear founder and organizer of the organization, has claimed that these are just coincidences but it seems to line up just too much for it to just be that. The outreach effort from them is seeming to be really effective at getting their people out and being vocal, presenting an interesting conundrum for Republicans and even Democrats in the heartland and Deep South.</p>
                <p>"It's a pain you know? You have these troublemakers coming in to these townhalls and listing off these rigid opinions that put you in the fringe. You know how difficult that is? To try and not get these people to go with your opponent while staying in the graces of the party? It's just a whole mess." as a Republican incumbent who asked to be kept private in fears of targeted harassment. Primary challenges have been the norm with the Christian Majority being front and center for these efforts arguing there needs to be "authentic conservatism" in the Republican party.</p>
                <p>It's unclear how Robertson's organization will go going forward, but he's made a lot of enemies inside Republican circles. When asked of these increasing provocations he claimed there was "an insidious force controlling both parties to continue an agenda keeping America compliant and further drift from Christian values that the nation was founded under." It seems there is an undercurrent thought bubbling in Robertson's mind on whats leading to this "moral decay" facing the nation, but it seems to be largely the thoughts of a sore loser that is trying to keep his relevance.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image24.jpg'})])
        }

        else if (popu > 9 && rhet > 4) { // PAT BUCHANAN MAKES CALLBACK TO PAT ROBERTSON (1996)
            e.pages.push(`<h2>Two Pats In A Pod / Pat Buchanan Makes Ode To Robertson's Campaign / 1996</h2>
                <p>Pat Buchanan is off to a fiery start as he starts his campaign for president in New Hampshire to a spectacular crowd. Holding signs that signify how consequential this campaign for Republicans will be. "GO PAT, GO!" "BUCHANAN FOR PRESIDENT" "BRING BACK VALUES!" and so on. It's completely emblematic of the type of crowd that Buchanan has fostered. A candidacy for the edges of the Republican base that have been often neglected and kept away due to their political toxicity, yet it seems like yesterday that these types were shunned.</p>
                <p>Pat Robertson in 1988 ran and did as "best" as could be reasoned for his type of politics. One that captures a Christian morality while protecting the nation from what is seen as an "invisible force" that is changing the nation. His platitudes othering facets of America while launching deregatory remarks to those he deems to be a part of a scheme to "de-Christianize" the nation. He spoke to a particular type of American. One that feels digruntled at the progress its making, both in society and economically.</p>
                <p>While Robertson has continued having a presence in the Republican party, his influence would start to seep into the lower level of the base. And his speeches hit the notes they were looking for. Buchanan seems to have struck a chord with these people, as his 1996 campaign seems to entail. Hitting at the rot of America's institutions and culture being imported by people of "unfit cultures" to the American project.</p>
                <p>Yet it seems Buchanan in tying himself to Robertson's campaign, there is an insidious parallel between them. In their interest in a Christian America that keeps traditional values intact while keeping its people pure from the malevolent globalist forces that want to control America and manage its decline. These are the values of Pat Robertson and Pat Buchanan. And the only hope is that Buchanan does not get far, as a rebuke to the extreme politics that these figures represent.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image27.jpg'})])
        }

        else if (reag > 4 && trickleDown > 3) { // RICK PERRYS CAMPAIGN IMPLODES (2012)
            e.pages.push(`<h2>Oops! / A Look Into Rick Perry's Disastrous Campaign / 2012</h2>
                <p>One word has come to define this intense political campaign for the White House. One in which has led the candidate leading in the polls for most of the early campaign season to come tumbling down. Whether it be his own hubris or a simple cascade event of numerous factors. This election cycle will be studied by political scientists to come on how to not run a presidential campaign.</p>
                <p>President Barack Obama has had a tough time getting most of his agenda through the Republican Congress, leaving him little choice but to work in a bipartisan manner and the odd executive order here and there. This was how it was supposed to be, at least to Republican strategists that saw an opportunity to carve out Obama and the Democratic party from power for seemingly generations. While they motivated their base to raise their torches against the first black president, there was a trouble that was becoming increasingly clear as the campaign progressed.</p>
                <p>That being there own bases limitations. The white Christian vote was seen as comfortably within the Republican camp and they would treat the "grievances" that the working class had against the president. The main problem being that their agenda was a continuation of the Reagan era in which these trickle-down proposals and standard conservative economics has been strained for all their worth. People don't want a return to a type of politics that did not properly address their concerns. And that exacerbated with their Republican nominee.</p>
                <p>Texas Governor Rick Perry was the darling of the conservative movement. "Tough, but fair" as many pundits and observers described him. Hard on the border, hard on crime, just about the stereotypical conservative you would've expected and the appeal to Evangelicals that cemented him as the candidate. He seemed like the best candidate to go up against Obama, but as he spoke his drawbacks became apparent. Having a loose mouth and speaking without thinking, he would get into numerous campaign gaffes that the campaign would have to clarify but the damage was clear. When one cannot name the Department of Energy, could they really be president? In Rick Perry's words: oops!</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image21.jpg'})])
        }

        else { // PAT ROBERTSONS PREDICTION TURNS OUT WRONG (2021)
            e.pages.push(`<h2>The Apocalypse Is Ahead Of Us / Robertson Proclaims End Times Due To COVID-19 Outbreak Fall Flat / 2021</h2>
                <p>The world continues to try and combat this pandemic with numerous health organizations and developments happening everyday, the vaccine is ready to be sent to governments to push vaccination campaigns to immunize the population. While it's not certain when the shutdowns instituted by countries will be lifted, with some still having mask mandates, there's hope for recovery after such a mass event. Though while many people are looking towards the future, some figures are admonishing the government for its overreach in the attempts to counter the outbreak. With one of these figures being former presidential candidate Pat Robertson.</p>
                <p>Pat Robertson after his electoral defeat in 1988 returned back to his domain of evangelising through the television screen, being rather effective at it and continuing to be the poster child for "televangelism" despite his on-and-off politically motivated events sprinkled throughout. Gaining controversy especially in modern times due to his extreme rhetoric towards LGBTQ+ couples after the Supreme Court ruled that gay marriage was legal across the United States. Stating in The 700 Club that "God will unleash a righteous fumigation against those that deflower themselves to the degenerates of Sodam and Gomorrah of Rome's past." leading to a bregrudging apology.</p>
                <p>While membership has naturally declined due to the advent of social media and the market for television evangelism declining since the 1980s, Robertson has made a space for himself in this digital age. Starting in 2009 in which Robertson and the CBN would begin to promote their work through the early social media feeds. Thus building up a "digivangelism" empire similar to what Robertson was able to do during his start in broadcasting. This would mark a noticeable shift in approaching topics with a "chaos and turmoil" to what he predicts would happen to the nation if the continued progress in social acceptance continued. The most of this being mostly seen during the COVID-19 Pandemic and the ensuing measures taken by various governments and organizations around the world.</p>
                <p>Robertson was perhaps the most extreme voice in skepticism towards organizations like the CDC, FEMA, and WHO that published proactive measures to stem the virality of the pandemic. Stating that "wholesale tyrannical overreach in where people go, forcing parents and people to take an, as of now, untested vaccine, and building death camps for those that don't accept." that would be posted and do big numbers. Social media companies would attempt to fact-check these obviously false claims, but conservatives would massively state censorship en masse due to their political views.</p>
                <p>The most ludicrous assertion he made during this lockdown would be the prediction that "the Seals have been broken by these cabal of sinister forces. Those that work for the anti-Christ and push our world towards the end times. One in which we must be ready for. To accept Him as our saviour so that we ascend while the defilers and non-believers perish in their hedonistic temptations." though not being his first time making ludicrous predictions that did not happen. Although after the lockdowns would be lifted after the outbreak proved to slow down and show signs of the vaccine being effective, Robertson would not budge in his words. Instead stating that God gave people natural immunity and that the outbreak was simply a maneuver to limit people's freedoms. People, however, do not take his words seriously as he continues to yell at the natural progression in rights that LGBTQ+ people will receive due to social liberalism.</p>`)
            //e.image = ""
            e.executable.push([3, (() => {e.image = e.image = 'https://file.garden/ZRcfmLUQNGkxIJds/image26.jpg'})])
        }
    }
  
    return construct(0);

}

dukakisQuestions = JSON.parse("[{\"model\": \"campaign_trail.question\", \"pk\": 900, \"fields\": {\"priority\": 1, \"description\": \"As your campaign has begun proper, many in the Democratic camp have been alleviated at your opponent Pat Robertson. Your campaign have shown you poll after poll with what seems to be assured victory even with both coventions having wrapped up.<br>As the governor that sold himself as a technocrat, everything seems aligned for a victory after Reagan's term for renewal. What will be your main pitch throughout the campaign?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 954, \"fields\": {\"priority\": 1, \"description\": \"Robertson is throwing anything that can stick against you. Partisan yet perking the independent observer's ears up.<br>Your connection to the ACLU, incompetence as governor, opposition to the flag burning amendment, attempting to legalize sodomy. This race is getting heated.<br>How would you like to address these attacks?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 914, \"fields\": {\"priority\": 1, \"description\": \"Due to the disproportionate victory many are certain is to happen, Robertson has done as much as he can to stem the bleeding. One avenue of this is through attacks and it's perked the ears of disinterested citizens. It's time to fight back.<br>How do you want to attack Pat Robertson?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 915, \"fields\": {\"priority\": 1, \"description\": \"Drifting from state to state and rally your supporters to get pumped for victory, it feels good doesn't it? The polls have consistently shown you in the lead and your confidence has only grown.<br>Despite that, it never hurts to expand further on some issues of note. What do you want to focus on?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 916, \"fields\": {\"priority\": 1, \"description\": \"The first debate is finally here and the stakes couldn't be higher. While many eagerly anticipated to see a discussion, many are just as excited to see how the televangelist will perform.<br>The moderator, Jim Lehrer, starts off the debate with a question for you. “Understanding your opposition to the death penalty, are there exceptions you would be willing to make regarding the decision?”\", \"likelihood\": 1.0}}]");

babbittQuestions = JSON.parse("[{\"model\": \"campaign_trail.question\", \"pk\": 901, \"fields\": {\"priority\": 1, \"description\": \"As your campaign has begun proper, many in the Democratic camp have been alleviated at your opponent Pat Robertson. Your campaign have shown you poll after poll with what seems to be assured victory even with both coventions having wrapped up.<br>As the governor that sold himself as a problem solver to the nation's toughest challenges, Reagan's term certainly created a lot of problems for Democrats to fix. What will be your main pitch throughout the campaign?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 917, \"fields\": {\"priority\": 1, \"description\": \"Robertson is throwing anything that can stick against you. Partisan yet perking the independent observer's ears up.<br>Your 'wonkishness', social liberalism, partisan fights as governor, a radical environmentalist. This race is getting heated.<br>How would you like to address these attacks?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 918, \"fields\": {\"priority\": 1, \"description\": \"Due to the disproportionate victory many are certain is to happen, Robertson has done as much as he can to stem the bleeding. One avenue of this is through attacks and it's perked the ears of disinterested citizens. It's time to fight back.<br>How do you want to attack Pat Robertson?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 919, \"fields\": {\"priority\": 1, \"description\": \"Drifting from state to state and rally your supporters to get pumped for victory, it feels good doesn't it? The polls have consistently shown you in the lead and your confidence has only grown.<br>Despite that, it never hurts to expand further on some issues of note. What do you want to focus on?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 920, \"fields\": {\"priority\": 1, \"description\": \"The first debate is finally here and the stakes couldn't be higher. While many eagerly anticipated to see a discussion, many are just as excited to see how the televangelist will perform.<br>The moderator, Jim Lehrer, starts off the debate with a question for you. “Will you or will you not cut Social Security benefits?”\", \"likelihood\": 1.0}}]");

hartQuestions = JSON.parse("[{\"model\": \"campaign_trail.question\", \"pk\": 902, \"fields\": {\"priority\": 1, \"description\": \"As your campaign has begun proper, many in the Democratic camp have been alleviated at your opponent Pat Robertson. Your campaign have shown you poll after poll with what seems to be assured victory even with both coventions having wrapped up.<br>As the senator that sold himself as a 'modern campaign' and investing into the future, maybe you can put the country towards the new vision you aspire to. What will be your main pitch throughout the campaign?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 921, \"fields\": {\"priority\": 1, \"description\": \"Robertson is throwing anything that can stick against you. Partisan yet perking the independent observer's ears up.<br>Your white lies, opposition to MX missiles, owe campaign debt from 1984, a lack of a platform. This race is getting heated.<br>How would you like to address these attacks?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 922, \"fields\": {\"priority\": 1, \"description\": \"Due to the disproportionate victory many are certain is to happen, Robertson has done as much as he can to stem the bleeding. One avenue of this is through attacks and it's perked the ears of disinterested citizens. It's time to fight back.<br>How do you want to attack Pat Robertson?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 923, \"fields\": {\"priority\": 1, \"description\": \"Drifting from state to state and rally your supporters to get pumped for victory, it feels good doesn't it? The polls have consistently shown you in the lead and your confidence has only grown.<br>Despite that, it never hurts to expand further on some issues of note. What do you want to focus on?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 924, \"fields\": {\"priority\": 1, \"description\": \"The first debate is finally here and the stakes couldn't be higher. While many eagerly anticipated to see a discussion, many are just as excited to see how the televangelist will perform.<br>The moderator, Jim Lehrer, starts off the debate with a question for you. “You've spoken a lot about bold plans and new visions for the future, would you care to expand on what it would entail?”\", \"likelihood\": 1.0}}]");

runningmateQuestions = JSON.parse("[{\"model\": \"campaign_trail.question\", \"pk\": 903, \"fields\": {\"priority\": 1, \"description\": \"While your nomination was met with tepid applause, when it came to your running mate that's where things got more heated. Many potential candidates outright refused, some simply didn't want to stain their reputation, or were unavaliable. When you finally selected your running mate, the convention had to go for a voice call for the first time in it's history.<br>While Steve Symms was able to get through relatively unopposed, many are still unsure of him. How would you like to introduce him?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 904, \"fields\": {\"priority\": 1, \"description\": \"While your nomination was met with tepid applause, when it came to your running mate that's where things got more heated. Many potential candidates outright refused, some simply didn't want to stain their reputation, or were unavaliable. When you finally selected your running mate, the convention had to go for a voice call for the first time in it's history.<br>Fortunately Dan Quayle was able to get through unopposed, yet many are still unsure of him. How would you like to introduce him?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 905, \"fields\": {\"priority\": 1, \"description\": \"While your nomination was met with tepid applause, when it came to your running mate that's where things got more heated. Many potential candidates outright refused, some simply didn't want to stain their reputation, or were unavaliable. When you finally selected your running mate, the convention had to go for a voice call for the first time in it's history.<br>While Jack Kemp was able to get through unopposed, some question your selection. How would you like to introduce him?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 906, \"fields\": {\"priority\": 1, \"description\": \"While your nomination was met with tepid applause, when it came to your running mate that's where things got more heated. Many potential candidates outright refused, some simply didn't want to stain their reputation, or were unavaliable. When you finally selected your running mate, the convention had to go for a voice call for the first time in it's history.<br>While Paul Laxalt was able to get through unopposed, some question your selection. How would you like to introduce him?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 907, \"fields\": {\"priority\": 1, \"description\": \"While your nomination was met with tepid applause, when it came to your running mate that's where things got more heated. Many potential candidates outright refused, some simply didn't want to stain their reputation, or were unavaliable. When you finally selected your running mate, the convention had to go for a voice call for the first time in it's history.<br>As the convention goes on, many are eagerly awaiting your running mate. Yet time passes on before Nuttle whispers to you.<br>“We've tried to get in contact with Governor Deukmejian. It's so for been unsuccessful. The operators told us he isn't accepting messages at this time. We aren't getting him Robertson. We need to get a replacement quick.”\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 925, \"fields\": {\"priority\": 1, \"description\": \"As you and Symms have gotten to know each other, campaigning has been much more easier. Though now that you think about it there's more that he could be of use for. You just need to think how to use him.<br>How would you like to utilize your running mate?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 926, \"fields\": {\"priority\": 1, \"description\": \"As you and Quayle have gotten to know each other, campaigning has been much more easier. Though now that you think about it there's more that he could be of use for. You just need to think how to use him.<br>How would you like to utilize your running mate?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 927, \"fields\": {\"priority\": 1, \"description\": \"As you and Kemp have gotten to know each other, campaigning has been much more easier. Though now that you think about it there's more that he could be of use for. You just need to think how to use him.<br>How would you like to utilize your running mate?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 928, \"fields\": {\"priority\": 1, \"description\": \"As you and Laxalt have gotten to know each other, campaigning has been much more easier. Though now that you think about it there's more that he could be of use for. You just need to think how to use him.<br>How would you like to utilize your running mate?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 929, \"fields\": {\"priority\": 1, \"description\": \"As you and Dornan have gotten to know each other, campaigning has been much more easier. Though now that you think about it there's more that he could be of use for. You just need to think how to use him.<br>How would you like to utilize your running mate?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 930, \"fields\": {\"priority\": 1, \"description\": \"While at a typical campaign rally, Marc Nuttle interupts one of your usual speeches and brings you to a more secluded spot. Telling you that your running mate has gotten into some hot water that the press are covering.<br>Symms' various votes in the Senate have been dug into and blasted, indicating how much of a strident conservative he his. The Democratic campaign have been making hay of it and you'll need to dispel it.<br>How will you address your running mate's problems?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 931, \"fields\": {\"priority\": 1, \"description\": \"While at a typical campaign rally, Marc Nuttle interupts one of your usual speeches and brings you to a more secluded spot. Telling you that your running mate has gotten into some hot water that the press are covering.<br>Quayle and his lack of experience has been blasted from the rooftops. Questioning how ready he would be if his finger were on the red button alongside his knack for making misstatements.<br>How will you address your running mate's problems?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 932, \"fields\": {\"priority\": 1, \"description\": \"While at a typical campaign rally, Marc Nuttle interupts one of your usual speeches and brings you to a more secluded spot. Telling you that your running mate has gotten into some hot water that the press are covering.<br>There have been, as of currently, unsubstantiated rumors that Kemp is a homosexual. While he has insistently denied the claims everytime they're brought up, perhaps you can do something to quell them.<br>How will you address your running mate's problems?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 933, \"fields\": {\"priority\": 1, \"description\": \"While at a typical campaign rally, Marc Nuttle interupts one of your usual speeches and brings you to a more secluded spot. Telling you that your running mate has gotten into some hot water that the press are covering.<br>Similar to you, Laxalt recently went to court against a newspaper for libel. Alleging his connection to a casino he was associated with skimming money from people. While the lawsuit was dropped, it's still persisting.<br>How will you address your running mate's problems?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 934, \"fields\": {\"priority\": 1, \"description\": \"While at a typical campaign rally, Marc Nuttle interupts one of your usual speeches and brings you to a more secluded spot. Telling you that your running mate has gotten into some hot water that the press are covering.<br>The press have uncovered the domestic abuse that occurs in the Dornan household, with Robert allegedly being violent with his wife Sallie. This has made your previous history get brought back up in the national conversation.<br>How will you address your running mate's problems?\", \"likelihood\": 1.0}}]");

moderaterepublicansQuestions = JSON.parse("[{\"model\": \"campaign_trail.question\", \"pk\": 940, \"fields\": {\"priority\": 1, \"description\": \"As October nearly comes to a close, Marc Nuttle rushes to you with urgent news.<br>“I got some great news Mr. Robertson. It seems that the president has finally gave in and is willing to support our campaign. This is big and we're going to need to take advantage of this while the water is hot.”<br>How would you like to utilize Ronald Reagan?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 941, \"fields\": {\"priority\": 1, \"description\": \"As October nearly comes to a close, Marc Nuttle rushes to you with urgent news.<br>“Mr. Robertson! You're not going to believe this. The Vice-President has seen our campaign as one with a chance to get in for a third term. He's said that he's available, this is the next best thing we can get to the president himself.”<br>How would you like to utilize George Bush?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 942, \"fields\": {\"priority\": 1, \"description\": \"As October nearly comes to a close, Marc Nuttle rushes to you with urgent news.<br>“Remember all those national Republicans that didn't want to be seen with you? Some are willing to step out of their space and willing to work with our campaign. Finally! It's not the big names, but we have to take what we can get.”<br>How would you like to utilize these Republicans?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 944, \"fields\": {\"priority\": 1, \"description\": \"As October nearly comes to a close, Marc Nuttle rushes to you with urgent news.<br>“Mr. Robertson. A few Republicans have formally endorsed our Democratic opponent. Now, while that's bad, they're more low profile. State legislators, state senators, local officials, maybe a handful from Congress. It'll still sting us though, they're already airing spots about this.”<br>What can we do?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 945, \"fields\": {\"priority\": 1, \"description\": \"As October nearly comes to a close, Marc Nuttle rushes to you with urgent news.<br>“Robertson. I've gotten word of a few Republicans endorsing our Democratic opponent. No, no. We're not talking small-scale. Think a handful from Congress, a couple of these moderate backbenchers, you've probably already seen Weicker's endorsement haven't you? Though, that was always out of the question wasn't it? Yeah, yeah, but they're airing spots.”<br>What can we do?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 946, \"fields\": {\"priority\": 1, \"description\": \"As October nearly comes to a close, Marc Nuttle rushes to you with urgent news.<br>“Robertson. I think you're going to want to calm down after I'm done with what I'm saying. John Heinz, David Durenberger, Jim Jeffords. They're endorsing our opponent. They've already aired out spots with these endorsements. Here, I'll show you it in a bit. We're underwater aren't we?”<br>What can we do?\", \"likelihood\": 1.0}}]");

octobersurpriseQuestions = JSON.parse("[{\"model\": \"campaign_trail.question\", \"pk\": 947, \"fields\": {\"priority\": 1, \"description\": \"The press, as skeezy and untrustworthy as they are, have seemingly gotten 'the scoop' that everyone's talking about. Fellow televangelists, Jim and Tammy Bakker have just been implicated in a coverup from Jim taking advantage of a secretary at his PTL ministry. This has also uncovered the more unscrupulous tactics they partook such as skimming money off the top.<br>In addition to giving the televangelism industry a bad name, you've previously worked with them and tabloids are already pointing towards you in all of this. Why didn't you know?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 948, \"fields\": {\"priority\": 1, \"description\": \"The press, as skeezy and untrustworthy as they are, have seemingly gotten 'the scoop' that everyone's talking about. A fellow televangelist and key campaign surrogate Jimmy Swaggart has just been exposed for meeting and partaking in with a prostitute. This affair has been sweet gold to tabloid rags and your close association to him is bringing up big questions.<br>Swaggart, for his part, has given a 'heartfelt' confession for his sin.\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 949, \"fields\": {\"priority\": 1, \"description\": \"As the polls show your opponent leagues above you, it fills you with an anger. Something that you've always kept inside. It's getting tiring isn't it? The false reporters, the sleazy papers, everyone's out to get you. You need to end these false claims against you from the liberal media. Show them your serious.<br>You accepted an appearance on Larry King Live, getting questions on the phone from curious people. Some are jokers and others are more sincere. It's all the same besides, they don't take you seriously. As the call ends before an ad break, you espouse out your true beliefs. Unaware to you, you're on a hot mic and the break hasn't necessarily started yet. Something that hundreds of thousands of people will hear.\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 951, \"fields\": {\"priority\": 1, \"description\": \"The entire campaign you've positioned yourself as the 'law and order' candidate and a message as inticing as that has certainly gotten heads your way. Your way of speaking about the slums of New York and how you're going to root out the welfare cheats and 'go hard on the thugs and looters destroying the inner city'.<br>To make things even better, your campaign has just thought up a brilliant way to show the difference between you and Dukakis on the crime issue: prison furloughs. Previously Al Gore brought it up during the primaries, but shoring it up couldn't hurt could it?<br>What do you think?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 952, \"fields\": {\"priority\": 1, \"description\": \"This campaign has been the most boring one in existence hasn't it? Babbitt is showing off his plans, his charts and graphs, he's like a professor speaking to people. It doesn't help that people are visibly tired during his speeches, but it seems this pointdexter is in trouble now.<br>Labor unions and liberals have been very upfront about their unease at Babbitt's candidacy, promoting welfare cuts would do that. Not just that, but his strike-breaking during his time as governor has not done him any favors. Perhaps something to talk about?<br>What do you think?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 953, \"fields\": {\"priority\": 1, \"description\": \"It just seems like Hart is untouchable. Every attack is seen as desperate pleas for support. Every time he smiles the people can't help but just fawn for this Kennedy-in-waiting. Yet, what has just been exposed to papers nationwide might be the biggest gift you could ask for.<br>The press, after much insistence from Hart himself, have taken photos of him alongside a lady on his lap near a yacht named Monkey Business. This is perhaps the biggest political scandal in recent memory and you'd be dumb to not take advantage.<br>What do you think?\", \"likelihood\": 1.0}}]");

campaignTrail_temp.questions_json = JSON.parse("[{\"model\": \"campaign_trail.question\", \"pk\": 698, \"fields\": {\"priority\": 1, \"description\": \"After New Hampshire and Iowa, George Bush seems to be on the backfoot and what was to be a coronation is a bid for survival. With Super Tuesday in the distance, this could be the moment your campaign goes into serious consideration.\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 699, \"fields\": {\"priority\": 2, \"description\": \"From a series of victories after March, the primary map is not looking too favorable for your odds. With the certainty of a Bush nomination up in the air, this is definitely your make or break moment. What's the plan going forward?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 711, \"fields\": {\"priority\": 3, \"description\": \"It seems to be anyones game right now and Bush and his apparatus are hinging on considerable performances in the late primaries to keep their man in his spot. Considering this, the attack ads and smears from all sides is dialed up to its extreme. He's getting desperate as it seems like you have a low chance at actually being the nominee.\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 700, \"fields\": {\"priority\": 3, \"description\": \"It's the faint beginnings of the Republican National Convention in Louisiana and it seems that it'll go to balloting for the first time since 1976. Tensions are high between the camps, but how the convention comes out is unclear. What will you do?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 756, \"fields\": {\"priority\": 3, \"description\": \"Things have been going so well for you as the balloting continues, but there's a problem emerging. The credentials for your delegates are coming into question. Some debating the authenticity for some of your delegates. Controversially, the committee dealing with the credentials are throwing out your supporters under the assumption that they're invalid.<br>Things are getting heated on the ground and your chance at the nomination are dwindling as delegates are shown the door. You need to think, fast.\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 703, \"fields\": {\"priority\": 4, \"description\": \"You've shocked Republicans and people throughout the country. You actually succeeded in being the nominee! The Robertson delegation is ecstatic, but everyone else is despondent. As speakers finish their speeches to applause, it's finally time for your moment to shine. This is your defining moment, what will be your message to the party?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 701, \"fields\": {\"priority\": 4, \"description\": \"RUNNING MATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 705, \"fields\": {\"priority\": 4, \"description\": \"Many polls this early have shown a deficit for your campaign by disproportionate levels. Even after the convention wrapped up and getting a bounce, it's still a dire situation that Republicans are in.<br>What will be your strategy to address the overall environment?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 713, \"fields\": {\"priority\": 4, \"description\": \"Your campaign is set to hire a number of figures that'll really even out the odds. It'll take time, however, so it's best to set foot around an area and make an impression. Where would you like to hold your first set of rallies?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 706, \"fields\": {\"priority\": 4, \"description\": \"DEMOCRATIC CANDIDATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 754, \"fields\": {\"priority\": 4, \"description\": \"Your campaign made for good fodder from the television networks and nosy journalists. Your service during Korea, inflammatory statements, bigoted comments and most importantly your child from wedlock. They are certainly salivating at continuing to poke at you and continue to disparage your campaign. How would you like to address these attacks?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 708, \"fields\": {\"priority\": 4, \"description\": \"With a people that feel as if they're prosperous, due to the fundamentals of the economy appearing to be steady and strong, it would've been a slam dunk for the incumbent Republican. Unfortunately, you have a lot of flaws.<br>How would you like to tackle the economy?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 704, \"fields\": {\"priority\": 4, \"description\": \"Through the Reagan Administration the federal deficit has ballooned to an incredible degree. Due to the massive expenditures into the defense budget and federal spending, many Americans are opining it as a major issue this campaign.<br>What is your plan to tackle the budget deficit?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 749, \"fields\": {\"priority\": 4, \"description\": \"An issue that has gotten out of control (at least in the public consciousness) is the decay of the inner cities. Crime is at all-time highs, drugs are rampant and corruption is far-reaching. Confidence is low and desperate for anyone to stop this crime-wave.<br>Republicans have the edge on the issue, but what will be your policies on crime prevention?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 707, \"fields\": {\"priority\": 4, \"description\": \"DEMOCRATIC CANDIDATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 743, \"fields\": {\"priority\": 4, \"description\": \"During your career in broadcasting and the initial primaries, your source of funding came from small donors. Those that loyally send a $100 check every month and well, here you are!<br>Despite that, you can't solely rely on the grass-roots and party donors aren't willing to support you.<br>How will you handle your campaign's finances going forward?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 742, \"fields\": {\"priority\": 4, \"description\": \"RUNNING MATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 745, \"fields\": {\"priority\": 4, \"description\": \"An issue a majority of Republicans are lockstep on is foreign policy. Holding the line for Reagan's increases in Defense and defending liberty in the backyard abroad. You're no different, perhaps a bit too much of a hawk for your own good.<br>How would you best describe your foreign affairs posture?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 753, \"fields\": {\"priority\": 4, \"description\": \"Another day, another rally to get the movement and energy of this race on your side. One thing that's certainly troubling to Republicans are the party's seats in the Senate and House in free-fall. This could be your moment to redeem yourself.<br>Where would you like to rally?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 712, \"fields\": {\"priority\": 4, \"description\": \"DEMOCRATIC CANDIDATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 709, \"fields\": {\"priority\": 5, \"description\": \"DEMOCRATIC CANDIDATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 751, \"fields\": {\"priority\": 5, \"description\": \"Remember that lawsuit you waged against Pete McCloskey during the onset of the primaries? He's willing to voice his time in the military to any talking head willing to listen and printers can't get enough of it. Despite the settlement you two agreed to, you've got to address these strong attacks on your character.<br>How are you going to address these exaggerations to your military service during the Korean War?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 747, \"fields\": {\"priority\": 5, \"description\": \"A core plank in your campaign has been your hardline stance on abortion. While this invigorates your base, this brings the scorn from practically everyone else. Fellow Republicans are nervous even standing next to you with the implications.<br>What will be your position on the hot button issue?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 702, \"fields\": {\"priority\": 5, \"description\": \"While your campaign has had hiccups with maintaining momentum, the consultants you hired for advertising is a different story entirely. Practically one of the few carrying your campaign from defeat, they're the crack team that you have to thank.<br>With a few spots set for your approval, which would you like to prioritize first?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 755, \"fields\": {\"priority\": -1, \"description\": \"RUNNING MATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 908, \"fields\": {\"priority\": -1, \"description\": \"The crux of your campaign has been saving the country from itself. You've waged war against what you claim is 'moral rot'. While your base is enthused at your strident messaging, the broader public are confused as to what this means.<br>Could you clarify what you meant by 'moral rot'?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 935, \"fields\": {\"priority\": -1, \"description\": \"Another day, another rally to get the movement and energy of this race on your side. It seems that some figures have reached out for once letting you know they're willing to campaign by your side.<br>With the debate coming up soon, now would be the good time to get some momentum.<br>Who would you like to rally with?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 909, \"fields\": {\"priority\": -1, \"description\": \"DEMOCRATIC CANDIDATE QUESTION\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 910, \"fields\": {\"priority\": -1, \"description\": \"It's the second debate and your calm demeanor during the first has shown an uptick in your favorability. Things might finally be going your way until the moderator, Bernard Shaw, starts off the debate with a question to you. All eyes are on you.<br>“If Lisa Robertson were raped and she were to seek abortive care, should she pursue this as an option?”\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 911, \"fields\": {\"priority\": -1, \"description\": \"After that, quite frankly disastrous, debate your campaign has tinkered with how to win back support from voters after the debacle. They believe they've found just that issue and it's one that has been the consensus of the 80s.<br>What will be your tax policy?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 913, \"fields\": {\"priority\": -1, \"description\": \"When there were fears of the Social Security fund becoming insolvent in the early 80s, legislation was written up that patched up some problems to keep it solvent. Retirement age increases and payroll taxes increases to keep the system intact.<br>It's still a concern for voters, so what will be your approach to Social Security?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 937, \"fields\": {\"priority\": -1, \"description\": \"One of your more explicit planks is support for a prayer amendment.<br>Allowing children, particularly Christians, to be able to organize prayers during school hours. This has been outlawed since the 60s by the Supreme Court, but pushback from people such as yourself has made this a prominent issue.<br>What will be your stance on such an amendment?\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 938, \"fields\": {\"priority\": -1, \"description\": \"OCTOBER SURPRISE\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 939, \"fields\": {\"priority\": -1, \"description\": \"MODERATE REPUBLICANS\", \"likelihood\": 1.0}}, {\"model\": \"campaign_trail.question\", \"pk\": 912, \"fields\": {\"priority\": -1, \"description\": \"This will be your final rally as soon after you and your campaign bunker down at the CBN headquarters in Virginia Beach.<br>While the polls have consitently shown your Democratic opponent as the winner, underdogs should never be underestimated.<br>Where would you like to rally to send off your campaign?\", \"likelihood\": 1.0}}]");

campaignTrail_temp.answers_json = JSON.parse("[{\"model\": \"campaign_trail.answer\", \"pk\": 4366, \"fields\": {\"question\": 698, \"description\": \"We creamed Bush in Iowa and we'll do so again in South Carolina. A victory there will give us the momentum going forward.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4367, \"fields\": {\"question\": 698, \"description\": \"I need to firmly establish myself as the conservative candidate. Bush is just a wimp with no skin in the game and a real no nonsense conservative will actually get things done that the Vice President and his handlers aren't willing to acknowledge.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4368, \"fields\": {\"question\": 698, \"description\": \"South Carolina is nearly guranteed, but we need to look further out from the woods. Everyone's doubting me, but they won't when we snatch all these states from ol' Bush.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4369, \"fields\": {\"question\": 698, \"description\": \"Now that we're going to get some real energy behind me, I need to show my serious side. All the smears from the tabloids and talking heads, taking my words out of context. People just got to know I'm reasonable, not some hothead with a Bible.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4370, \"fields\": {\"question\": 699, \"description\": \"Don't doubt what He has planned for us. With our investments into the infrastructure, we'll be competitive and that's what matters. The convention is the goal, trust the process.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4371, \"fields\": {\"question\": 699, \"description\": \"Now that I have victories under my belt, it's now time to take Bush down a peg. He's got a lot to answer for. Let the people see his treasonous colors. Just keep it separate from the president himself. Let's not get too carried away now.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4372, \"fields\": {\"question\": 699, \"description\": \"I keep on seeing these lousy reporters, they just can't stop doubting me. Give me a break! I just need to show my seriousness, I actually have plans and an agenda for America. They keep on deflecting, ruining my reputation. Revise the platform, put more focus on the numbers than the rhetoric. The base will understand.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4373, \"fields\": {\"question\": 700, \"description\": \"From what Nuttle has said, Bush and Dole are trying to get things forward but we all know it's going nowhere. Dole'll certainly not like those attacks on his record. They're forgetting the other candidates, but I can get them in my lane.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4374, \"fields\": {\"question\": 700, \"description\": \"We're going to not do a thing. I'll keep my options open as the balloting goes on. If Bush and Dole's guys want to know where I stand, they can come to me.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4375, \"fields\": {\"question\": 700, \"description\": \"This is the best case scenario, everything is going according to plan. Great, fantastic. Where are my true supporters? Everywhere. Now's the time to show how serious we are.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4379, \"fields\": {\"question\": 702, \"description\": \"People still misunderstand me, it's ludicrous. We need to showcase what I'm running for. The uplifting of the American family, promoting social cohesion and ultimately make sure America is the global standard. I'm not some radical like some have talked.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4380, \"fields\": {\"question\": 702, \"description\": \"The entire world order is on the brink. We're seeing how the Soviet Union operates, playing a game of chess while we're playing checkers. The liberators of democracy need our full support and America with all it's might will do so to protect the world.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4381, \"fields\": {\"question\": 702, \"description\": \"The economy has been in an upswing. We've seen the wages of the working man, businesses boom and build up communities. When you see the Democrats' tax plan, it's really crazy! Imagine less of your wage for the same labor? I can assure you, your taxes will be low.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5014, \"fields\": {\"question\": 702, \"description\": \"Republicans are still antsy about me, give me a break! I'm Reagan's successor and these 'conservatives' need to get in line. How about show off his accomplishments and how I'll be the one to continue it. Imagine if Democrats get in office? That's a choice we just can't make.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4382, \"fields\": {\"question\": 703, \"description\": \"I want to make a branch to my fellow members. We are all Republicans. We each believe in free enterprise, a strong military and a strong economy. Only Republicans have given us these things and I intend to follow in the president's direction.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4383, \"fields\": {\"question\": 703, \"description\": \"There's a problem in America. One that has bubbled to catastrophic levels. There's a rot in our institutions, our society, our people. It's an advocation for a swerve into the unknown. I implore, my fellow Americans, we will fight against this rot.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4384, \"fields\": {\"question\": 703, \"description\": \"I want to show people that this isn't my candidacy. I'm only thankful for the party to select me as their candidate for the race, but I'm running as an example. The values of America are a Christian document. I will start my speech with a prayer to celebrate this moment.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5001, \"fields\": {\"question\": 703, \"description\": \"This is a fight for the soul of America. We're seeing what Americans can do with freedom, pure and unadulterated. We want to see all Americans, to see uplifted and prosperous. Through smart conservative governance, we will continue the work that Ronald Reagan has done.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4385, \"fields\": {\"question\": 704, \"description\": \"We're going to, as a country, need to make tough decisions. When we operate the country like a credit card, you sooner or later don't have enough credit! Basic families have this figured out. I'm going to take a look at all these programs and expenses and I'll tell you right now. Government needs downsizing!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4386, \"fields\": {\"question\": 704, \"description\": \"You know the common sense way to get this whole budget talk dealt with? I'll give you two words. Budget amendment. The time for fiscal prudence needs to be addressed and only through making sure our budgets are like the family will we see it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4387, \"fields\": {\"question\": 704, \"description\": \"Look. It's a tough pill to swallow, but we need to make structural reforms to our system. We need an executive that puts their foot down and says enough is enough! The so called taboos of reform shouldn't be out of the question, they'll be necessary one way or another.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4388, \"fields\": {\"question\": 705, \"description\": \"This is nonsense. The people of this country put their trust in me and I don't aim to disappoint. Getting these people into the ranks is my priority, everything else is secondary. Soon, I envision a Republican party that voices the concerns of concerned families.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4389, \"fields\": {\"question\": 705, \"description\": \"The Republican apparatus doesn't have trust in me and dang it that's just so unfortunate. I need the party resources to truly take on these Democrats. Put out a line on leadership and tell them I'm willing to give them influence in my administration.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4390, \"fields\": {\"question\": 705, \"description\": \"What we need to make this race isn't about me and my opponent, but the values we hold. I'm the candidate for the majority. Low taxes, upright values and common sense. The Democrats, however, are the candidates of crime, immorality and high taxes. This isn't hard to understand.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5002, \"fields\": {\"question\": 705, \"description\": \"There's a clear problem, I'm still decently unknown to a decent amount of Americans. Yet when given more information, see my unfavorability go up. This is just a bunch of slander. Let's write up some material about my background. Once Americans know me, they'll see me positively.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4395, \"fields\": {\"question\": 708, \"description\": \"We're going to take the Reagan economy and run with it. That's what differentiates us from the Democrats, we get things done and prosper Americans. All Democrats know is a bunch of tax raising and fuzzy math, talk about crazy!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4396, \"fields\": {\"question\": 708, \"description\": \"What we need is to put the onus on those Democrats. Remember the Carter years? Yeah, that's what's going to happen once they're in office. Paint some imagery of rustic cities, abandoned mills, all that. Get these ads running boys.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5012, \"fields\": {\"question\": 708, \"description\": \"Enough is enough! It's getting tiring being portrayed as some sort of 'idiot with all this Jesus talk'. I'm going to show off the Robertson program and who's going to be laughing in the end? I'll tell you what. It won't be these talking heads that's for sure!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4402, \"fields\": {\"question\": 711, \"description\": \"The handlers are getting really desperate aren't they? Bringing up my relationship to my wife, that whole lawsuit, my own words. Let's show those two two can play at that game. Iran-Contra, the tax raises, surrendering to the Soviets. They stand for nothing, I'm the only real option.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4403, \"fields\": {\"question\": 711, \"description\": \"We can't forget it's about one thing and one thing only, winning. The road to just that is California. There's a reckoning against the establishment from all Americans and this is going to cement just that.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5000, \"fields\": {\"question\": 711, \"description\": \"The base is our hope, nothing else matters. Bush has already been shifting his rhetoric, but it isn't good enough for our people. Hold the line, keep going and continue our work on getting these people to entrench themselves. I have a feeling, just believe me.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4405, \"fields\": {\"question\": 713, \"description\": \"If we're going to really make a mark, we're going to show that my coalition isn't contained to a small group of the population. It encompasses the entire nation and we'll make this case in New York where all groups will hear my message. A couple of volunteers have a good song for the moment.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4406, \"fields\": {\"question\": 713, \"description\": \"Something that Nuttle notified me about are the cross tabs that are advantageous for our campaign. For every Republican that voted, those that recently joined made up a significant share of it. This is what we're going to be targeting and the industrious states are where they are.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5010, \"fields\": {\"question\": 713, \"description\": \"I need to assauge concerns from these Republicans. They think I'm bad for business, that I'm going to tank all of Reagan's accomplishments. This is a bunch of crazy talk. All the rallies and shaking hands can wait. I want meetings with leadership and they'll certainly come around.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5011, \"fields\": {\"question\": 713, \"description\": \"Excuse me? Who needs to set foot in a state, that's wasting resources and time. My experience in broadcasting tells me one thing, we need to set up tele-rallies! I can get my points with ease and spread my message more effectively. What do these Republicans know?\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4481, \"fields\": {\"question\": 743, \"description\": \"These people have put their trust in me believing that we, as a moral people, will build a more moral America. I will continue the course, see that we combine our donor list from The 700 Club and our campaign. I'm sure they're willing to dole out some more for the cause.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4482, \"fields\": {\"question\": 743, \"description\": \"I've seen the finances and what's there to worry about? We're above board and I certainly have more than enough to take a hit from my personal finances. Look, if we're going to get all worried how about this: $1,000. I can count on our people to keep this ship afloat.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4483, \"fields\": {\"question\": 743, \"description\": \"As much as my brigade of supporters have held the line, we need far more resources to properly compete with my opponent. Republicans voted for me and they need to get in line. They have concerns of the platform? Lets hear them out, but I'll hold reservations.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4489, \"fields\": {\"question\": 745, \"description\": \"We're in a war and I mean this sincerely. Nobody likes that word, but it's true. Western civilization is at stake from the bolshevik forces. We must defend liberty, we must defeat the red menace. Only through supporting allies in this spiritual fight, will we succeed. Amen.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4490, \"fields\": {\"question\": 745, \"description\": \"Everyone knows I'm going to be tough on these communists, but we need to clean up shop. All these bureaucrats in the State Department? Gotta go! They believe in outdated principles, it just doesn't make sense. Why does the executive got to work with officials from previous administrations?\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4491, \"fields\": {\"question\": 745, \"description\": \"When I was in the jungles of Nicaragua helping the freedom fighters that were fighting for their countries, the refugees that were displaced by those communist Sandinistas. It just makes me tear up thinking about it. As executive, I'll step my foot down and aid all causes in defense of democracy.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4495, \"fields\": {\"question\": 747, \"description\": \"This is a fight that's absolutely worth fighting for. The unborn, the blooming of life, the innocence that He gave to us. To kill them is cruel and we must ban this cruel practice. We cannot compromise, because the baby-killers certainly don't.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4496, \"fields\": {\"question\": 747, \"description\": \"My position is clear, but what my campaign's been telling me it's a losing issue. I can cut back on the abortion talk. Though if I'm going to leave out an issue I'm passionate about, I'll allude to it. The Supreme Court needs good scholarly judges that won't just interpret from thin air.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4497, \"fields\": {\"question\": 747, \"description\": \"When we're talking about these things, we're often talking about the act and not the cause. We're seeing a decay in the family unit. Instead of mom and dad you get a single mother collecting welfare checks and living in their subsidized home. It's cruel and we need to go at the source. If we promote policies that promote familial cohesion, abortion won't be an option.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4501, \"fields\": {\"question\": 749, \"description\": \"This whole crime epidemic is out of control, our streets are turning into concrete jungles! We're going to say enough is enough and amp up funding for all these states. Thugs want to loot and pillage? SWAT isn't going to ask questions I'll tell you that!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4502, \"fields\": {\"question\": 749, \"description\": \"I differ from my Republican colleagues. As I see this deeply unfortunate problem with a two-pronged approach. Increase funding for private institutions paired with police funding is common sense. Those on the ground know much more than an overreaching government.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4503, \"fields\": {\"question\": 749, \"description\": \"I'm the tough-on crime candidate, that much is simple to state. What we've got to do, however, is just tell the people what the Democrats support. They want revolving criminals, they want our youth shooting up on the streets, they even want us to pay for criminal's exits! Get these ads rolling people.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4506, \"fields\": {\"question\": 751, \"description\": \"That washed up congressman, he sure has a lot of nerve! Kick me while I'm down, but you won't like it when I get up. This is a personal matter, not involved with my campaign whatsoever. He's going to see me in court again and he'll be kicking up rocks when all is said and done.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4507, \"fields\": {\"question\": 751, \"description\": \"Why does McCloskey got to go ahead and ruin a good thing? He got good money from the settlement, money out of my pockets! He should be grateful. I'll address these spurious accusations of my service in Korea. One giant conference, as many journalists that can fit and give the real story.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5013, \"fields\": {\"question\": 751, \"description\": \"It's just so tiresome. I fought with valor and dignity during Korea. What McCloskey's saying, it's a disrespect of the veterans that fought for democratic Korea. Ignore him, but I'm thinking of some ad spots. Showing off my early days. Yes, that'll be good.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4511, \"fields\": {\"question\": 753, \"description\": \"The polls are just false, false with nothing of substance. You don't need the pointdexters telling you what to do, you do it yourself. I've seen the numbers in the South, my turf. We're not going to let it get into the hands of these false conservatives.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4512, \"fields\": {\"question\": 753, \"description\": \"I don't believe in polls, I believe in results. Those are going to show a majority that are being missed, the 'Silent Brigade' as the press say. Fertile ground needs to be cemented and the industrial states were most responsive to my message. We're paying them a visit.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4513, \"fields\": {\"question\": 753, \"description\": \"These polls can just be thrown out because it's all fuzzy math. Especially California, do you see the discrepancy between me and my opponent? It's nonsense, but we're going to prove them wrong. Let's get something hopeful, someone recommended me... New Traditionalists? Sounds fitting!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4514, \"fields\": {\"question\": 753, \"description\": \"I can't be everywhere all at once, I don't have the power that He does. I wish! Though we have an avenue that nobody's expecting, satellite TV! It'll cost a pretty penny, but once we got it all situated we can 'barnstorm' these states with ease. I'm such a genius.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4515, \"fields\": {\"question\": 754, \"description\": \"The best course of action is not giving them any oxygen. These downright evil people don't deserve the time of day. Get some security, list the names and make sure these people don't step foot near me.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4516, \"fields\": {\"question\": 754, \"description\": \"All these attacks, He is making me come out stronger. I must address the most egregious of these claims. My first child, who I love dearly, should not be talked about. Shame on the press and the Democrats, I demand they apologize. This is a private matter, not public.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4517, \"fields\": {\"question\": 754, \"description\": \"I want to make a public example of these disgusting lies. Get one of these rags, doesn't matter which one. We're taking them to court for libel and they'll certainly all come to regret disparaging my name.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4523, \"fields\": {\"question\": 756, \"description\": \"What they're doing is downright wicked. They want to steal this from me. They know I'm winning and they want to take it away from me. My manager's telling me that he's getting everything sorted. He better be, or I'm going to see my options after this convention.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 4524, \"fields\": {\"question\": 756, \"description\": \"This whole monkey business is getting too bad, I want it finished and finished quickly. Nuttle, you there? Challenge the committee on their bogus rules. Challenge these credentials disuputes. They want to bring me down? We're not going down without a fight, I assure them that.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5037, \"fields\": {\"question\": 900, \"description\": \"It's an honor to be the party's candidate for president. Under the current administration, it's perhaps the most criminal in the nation's history. Even more so than Nixon's. This underreaction from the president says a lot. It's time to turn a new leaf my friends.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5038, \"fields\": {\"question\": 900, \"description\": \"When Ronald Reagan told us it would be 'morning in America' when he was elected, that seems to be far from the case. The federal deficit has ballooned to an extreme degree and I'll tell you that cutting social programs isn't the solution. I'll navigate the course and do so swimmingly.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5039, \"fields\": {\"question\": 900, \"description\": \"So called 'Reaganomics' has been a disaster. If the S&L Crash didn't showcase this, then the Farm Crisis that has shut multiple family farms due to the government's inaction certainly shows this. Meanwhile due to the 'Massachusetts Miracle', we saw increases to the people's wellbeing.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5040, \"fields\": {\"question\": 900, \"description\": \"It's a shame to see how captured the Republicans seem to be with Pat Robertson's candidacy. Just like in 1964, Barry Goldwater stated that extremism isn't a vice. I fear Robertson will be the same. To the Republicans scared off, I lend my hand to you.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5003, \"fields\": {\"question\": 903, \"description\": \"As a nation in moral decline, we must have an example for everyone to follow. That's why I've selected the senator from Idaho because he's a fellow conservative like, like all of us. We're the party of conservative values and we're going to show that off on the campaign trail!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5080, \"fields\": {\"question\": 903, \"description\": \"Come on up Steve! Show everyone what you're all about. You're a no nonsense type of conservative ain't ya? We've got a lot in common and that's what makes this ticket strong. Our ideological commitment will show that conservatism is the label to wear. Show 'em your credentials why don't ya?\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5081, \"fields\": {\"question\": 903, \"description\": \"We're going to show these liberals what's what aren't we? They talk about how radical we are. Are we radical? Or are they simply talking crazy talk trying to brainwash people to their ideology? We both see liberals for what they are and we're going to take the fight right to 'em!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5004, \"fields\": {\"question\": 904, \"description\": \"Quayle seems like a swell guy and he's got quite the record as senator. His loyalty to the party is something that's commendable, one which I'm happy to showcase with him by my side. We're going to be continuing Reagan's term and we're going to do a swell job!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5082, \"fields\": {\"question\": 904, \"description\": \"When I was looking for a candidate to be by my side, I wanted to showcase what my vision for America is. Dan Quayle perfectly illustrates this clearly. Conservatism is what the youth are into and he's our conduit to the current culture.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5083, \"fields\": {\"question\": 904, \"description\": \"I mean look at the guy! Quayle has the looks of a president, you'd think I were the running mate. While I'm out stumping out in the states, Quayle's looking good for the television. If I had to make a prediction, he's our Jack Kennedy!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5005, \"fields\": {\"question\": 905, \"description\": \"Jack and I aren't so opposed ideologically despite what the talking heads and press would have you believe. Why don't you come on up here Jack? Show 'em you mean business! We're going to take the fight against the Democrats on ideas.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5084, \"fields\": {\"question\": 905, \"description\": \"When thinking of who I wanted, I wanted someone that's knowledgeable with the process and Kemp is just that man. I mean he got Reagan's tax cuts through and signed. If that doesn't show how good he is, then I don't know what would.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5085, \"fields\": {\"question\": 905, \"description\": \"I'll tell you right here, right now. Our administration will be the most proactive in history and Kemp is my card to show how serious I am. He's got the technical points down and we're going to work side by side to make real positive change for the nation.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5006, \"fields\": {\"question\": 906, \"description\": \"Laxalt and I share the same fear in the encroachment of communism. We're seeing the Soviets invade Afghanistan, devastating the resistant people of Eastern Europe, we're going to put our foot down. I have a message for the Soviet Union, we're not going to take it!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5086, \"fields\": {\"question\": 906, \"description\": \"Come up here Laxalt! Show 'em what your about, show 'em what your bringing to this campaign. You've got quite a record don't ya? We're going to show just how serious this administration is going to be. No one's going to be laughing when we're done!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5087, \"fields\": {\"question\": 906, \"description\": \"While Reagan's presidency is going to come to a close, that doesn't mean it's officially over. With Paul Laxalt by my side, we're going to show I mean business when I want to work with Republicans. Now that I think about it, some cabinet appointees would be nice to stay with me.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5007, \"fields\": {\"question\": 907, \"description\": \"This convention has been going on for too long. Just look for anyone, I don't care who. Find someone that ticks all the right boxes for me and we can get this over and done with.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5019, \"fields\": {\"question\": 908, \"description\": \"The rot is around us. Look at the streets, look at our industry, just look everywhere. Everything is falling apart. It's a disgrace and our justice system lets this continue. A revolving door for the thugs and cheats, we're going to clean up the streets.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5020, \"fields\": {\"question\": 908, \"description\": \"Whenever I talk about this, all these talking heads just take things out of context. It's ridiculous! It's about the soul of the nation, our judeo-Christian values are fading in favor of Scientism. His values which have built strong nations and people, this is matter of fact. That's what I mean.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5021, \"fields\": {\"question\": 908, \"description\": \"Everyone knows what I mean by that. When you put on the TV for your kids, you expect family friendly entertainment while you do your chores. Instead, they get exposed to these decadent lifestyles that brainwash them. It's all types of wrong and I'm not going to take it. Music, movies, television, everything needs to be toned down from the degeneracy they publish.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5022, \"fields\": {\"question\": 935, \"description\": \"Jerry Falwell - Falwell and I jive on a lot of things. It's only common sense that we get with each other and show the power of our movement.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5023, \"fields\": {\"question\": 935, \"description\": \"Evan Mecham - There's that Arizona governor that's getting on those Democrats gears. That's hilarious and what more than make these people rage some more with an appearance side by side with him.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5024, \"fields\": {\"question\": 935, \"description\": \"Ronald Reagan - We need one grand appearance from the Gipper himself. Everyone loves him, everyone supports him. Appearing alongside him will finally get the message across. Get some music ready for the occasion.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5025, \"fields\": {\"question\": 935, \"description\": \"Trent Lott - That Senate seat in Mississippi is looking awfully close isn't it? Why don't I go over there and show Lott some support. He's already been one of my few true supporters within the party. Ought to pay the favor.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5026, \"fields\": {\"question\": 911, \"description\": \"When it comes to taxes I'll make it clear where I put my line on the sand. I took that pledge and I'll stand by it. The reckless Democrats'll push tax increases and I'll say no and no matter how many times I'll reject it. Here are my words to them, no new taxes.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5027, \"fields\": {\"question\": 911, \"description\": \"What Republicans have been able to get done has been the success story of a lifetime. We took from the disaster Jimmy Carter caused and we've boomed the economy. Ronald Reagan is the template and I promise that taxes are going to get lower. Trickle-down economics works people!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5028, \"fields\": {\"question\": 911, \"description\": \"What my tax program is about? It's a continuation of the Reagan boom. What about those Democrats? They're all about raising the taxes for services that aren't even efficent! Look at the destitute cities and come back to me. Get some ad spots ready.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5029, \"fields\": {\"question\": 913, \"description\": \"Is it alright if I just don't say anything? I can see already the attacks from those Democrats will throw at me. It's all nonsense! Let's focus on more substantial topics such as reforming other social programs. It'll be much more tolerable than touching the fund.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5030, \"fields\": {\"question\": 913, \"description\": \"When speaking of Social Security, we need to think less of the consequences and more what can be done to help our people. We need pair a privatized form of the fund, so that those that choose to invest into the stock market they'll get their due payment without all the government interference. This is what I'll pursue as executive.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5151, \"fields\": {\"question\": 913, \"description\": \"The fund isn't the problem, it's the inherent imbalances that'll creat such a shortfall to the detriment to citizens. If we're going to be serious about tackling this, we need to uplift American families and get them to be economically productive. Then when they're of age, they won't be as dependent on the fund than beforehand.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5152, \"fields\": {\"question\": 937, \"description\": \"We got the government funding abortions, alternative lifestyles degrading social cohesion, public drug use on the streets. You'd think we were the slums of east Europe! A school prayer amendment is the least of our concerns and we're going to support morality.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5153, \"fields\": {\"question\": 937, \"description\": \"When you see these politicians talking about people being opposed to the amendment, you know they're lying. People understand that letting children practice their faith is harmless. Yet the court is going to tell us we can't do that? The hypocrisy, it's unbelievable.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5154, \"fields\": {\"question\": 937, \"description\": \"It's alright, a plurality support such an amendment. What we need to do is put the onus on the Democrats. Why are they trying to dictate our children's beliefs? This is the problem with public education, it instills Scientism rather than established facts.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5155, \"fields\": {\"question\": 910, \"description\": \"That's a disgusting question Mr. Shaw. Why are you and the rest of the deplorable press, constantly pressing me? I love my daughter, my wife, my family and the fact that you people have to make me make a decision on baby-murder is disturbing. Shame on you, that's all I have to say.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5156, \"fields\": {\"question\": 910, \"description\": \"It's a difficult question and one I hope none of us have to contend with. Rape is horrible and He will punish the defiler for disturbing God's sacred flower. That's the state of our country. We need a moral leader in the executive and I'm just that man. Thank you.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5157, \"fields\": {\"question\": 910, \"description\": \"These are tough questions, some of which we've had to answer for. Fortunately, I haven't but I would put it simply. Children are God's gift to the world and there is a certain type of evil to extinguish that gift. This has been my position and I would never deflect from it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5088, \"fields\": {\"question\": 901, \"description\": \"Our nation is in trouble, it's in trouble from it's expansive deficit. Today, as I speak, the deficit will get bigger. Isn't this a problem? Why aren't Republicans doing anything substantial about it? When I'm in office, I'll take the challenge and actually get America's budget back in order.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5089, \"fields\": {\"question\": 901, \"description\": \"We, as a country, have to take care of the destitute and downtrodden. The problem comes, however, when our social services are strained beyond their capacities. This is a real problem and I ensure to plug the holes through means-testing. So that those that need it, get it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5090, \"fields\": {\"question\": 901, \"description\": \"When we're thinking of our standing on the global stage, we're thinking of the interior rather than the outside. Let's take a look at it. Our industrial capacity is dwarfed compared to Europe, Japan, China. How's that so? The trickle-down theory has rotted and I will negotiate competitively at the table.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5091, \"fields\": {\"question\": 901, \"description\": \"There's so much to discuss it almost seems difficult to pick and choose. This campaign is a step towards the future, in which we put work into new ideas and see it take off. Let's show off the planks and show how we're going to get America moving again!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5041, \"fields\": {\"question\": 902, \"description\": \"As we look into the future, we must look at ourselves. The current government program, has proven to be very ineffective at tackling the issues core to the people. I say no to that and instead, want a new outlook. A bold vision for the future in which all Americans benefit and not just the top.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5042, \"fields\": {\"question\": 902, \"description\": \"Our children are the core to the future, but their education is massively lacking. When we see the public schools, they're in desperate need of investment. Through investing now into education, we will see bold innovations into the future.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5043, \"fields\": {\"question\": 902, \"description\": \"I want to see a world of peace, of love instead of bombs. We can get this done, we truly can, if we truly be bold and invest into new technologies and industry. The world market is competitive, our markets are lucrative and through table talks with allies and foes we can truly get things rolling.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5044, \"fields\": {\"question\": 902, \"description\": \"Everyone wants a bold and new leader. With respect to the president, the ideas of old are outdated. Of trickle-down, mass armament and exclusion. We need new, fresh ideas to help the people. Ladies and gentlemen, I'm the candidate of a new vision.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5045, \"fields\": {\"question\": 954, \"description\": \"A lot of this is a smokescreen. Behind the veneer is a man using his faith to mislead the people into hate. No moral man would say such things to another person of faith. Instead I'll open my arms for all Americans. I will work with others to form a consensus and therefore help all Americans.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5046, \"fields\": {\"question\": 954, \"description\": \"The dirt that Robertson's throwing is just plain tiring. I'm a socialist? I hate America? I tried to legalize sodomy in Massachusetts? This is just ridiculous. I condemn this level of mud slinging and implore Republicans to do so as well.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5047, \"fields\": {\"question\": 954, \"description\": \"What he's saying is so obviously ludicrous. If anyone takes him seriously, then I think they'd need to contemplate their process to come to that conclusion. I'll go on anyways. People don't want a dirty campaign, they want a president that'll bring them results.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5048, \"fields\": {\"question\": 917, \"description\": \"If you take a look at my record, in conservative Arizona no less, you'd see what I was able to get done. I got the legislature to pass my plans, which led to a budget that was responsible. If that doesn't showcase how I'll get things done, then I don't know what will.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5049, \"fields\": {\"question\": 917, \"description\": \"My whole life I've always stood up for the voices that couldn't speak up for themselves. I've worked to improve civil rights my whole career as an attorney and especially as governor. I intend to do so when president and raise everyone's boats. Is Robertson really against equality?\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5050, \"fields\": {\"question\": 917, \"description\": \"Let's take a look at my policy prescriptions. Means-testing social programs, putting education at the forefront, actually tackling the budget deficit. I can go on and on, yet Robertson has nothing of substance. This race is about ideas and it's clear he's failing in that regard.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5051, \"fields\": {\"question\": 921, \"description\": \"When you look at two visions for America you get two distinct outlooks. One puts us into the medieval age and the other the future. Which one seems appealing? I know we must move forward and a bold vision for America is what I'm proposing.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5052, \"fields\": {\"question\": 921, \"description\": \"It's almost ridiculous how fixated Robertson is with the past. I admit it, I had my name changed. Hart sounds more appealing than Hartpence doesn't it? We need our sights set on the future and these are only distractions from that bridge. You gotta have Hart folks!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5053, \"fields\": {\"question\": 921, \"description\": \"It's true that my campaign in 1984 has led me to have some debt still owed to the FEC. There's been a lot of talk about that, but I'll make it clear. My campaign is for the people and by the people. I've rejected PAC money then and I deny it again. I have people's support and that's all I need.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5054, \"fields\": {\"question\": 922, \"description\": \"I want to square keenly on Robertson's policy prescriptions. Just how achievable is all of what he spits out of his mouth. I'll tell you as a man that's been behind the scenes in Congress, nothing. It all won't happen and he's just preaching to the choir here.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5055, \"fields\": {\"question\": 922, \"description\": \"I want this to be a comparison of us as candidates. I'm boldly selling the future and what we can achieve if we invest today and Robertson wants nothing but what's been tried before. Where's the energy? We're America, we can get things done if we put our mind to it!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5056, \"fields\": {\"question\": 922, \"description\": \"We've kept our ad spots focused on me, but it's time we go into attack mode. He's got a lot of controversial statements he's made right? Just compile them all together and show just how unhinged he is as a candidate.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5057, \"fields\": {\"question\": 923, \"description\": \"I want to make a case for renewal. When we need help, we truly need help. It doesn't come when the system is burdened by too many cases. I call for a look into means-testing some of our social programs. So that the poor, instead of the rich and middle-class truly get those resources.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5058, \"fields\": {\"question\": 923, \"description\": \"There's a case I have to make. We need competent governance, one that the people can truly believe in. Integrity and honesty are what I'm running for. The White House needs a new man that's up to par with this generation. In touch with the concerns of the people.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5059, \"fields\": {\"question\": 923, \"description\": \"Our cities are facing problems, that is correct. What isn't happening are these broad exagerations that Robertson is spilling. He's calling cities warzones. Really? If we actually invest into these decaying communities, standards rise and are ready for the future.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5060, \"fields\": {\"question\": 923, \"description\": \"There's really no need to do so. I've said all I can say and the Democratic apparatus will do the work for me. I want to inspire people, to get people really invested into the future. A vision with no support isn't a vision at all.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5092, \"fields\": {\"question\": 919, \"description\": \"Remember when Social Security was projected to be insolvent relatively soon if action was not taken? Action still has not been taken and I'm going to do something about it. If we actually tax those with higher incomes rather than giving them exceptions, we can get things under control.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5093, \"fields\": {\"question\": 919, \"description\": \"Our social programs need a lot of fixing. Now, it isn't the services themselves that are the problem but instead how accessible they are. They truly need to be for the people that need it. All government programs need to go through full means-testing. We can't play favorites.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5094, \"fields\": {\"question\": 919, \"description\": \"Healthcare is an issue I'm really concerned about. If we really want to improve our living standards. We truly need a progressive tax system. Currently, it's archaic. If we actually get such taxes in place, such as a national sales tax, we would see more revenues that can actually go towards that.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5095, \"fields\": {\"question\": 919, \"description\": \"So often do we forget the environment as an isssue. We must make sure to preserve it not only for future generations, but for safety as well. If we're going to get serious about environmental protections, we need a serious leader that will say no to these industries that get lead in the water.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5061, \"fields\": {\"question\": 918, \"description\": \"It's obvious isn't it? Put a microscope under all of Robertson's rhetoric. Just what, oh what, is he planning when he talks about restoring order from these concrete jungles? Welfare queens? Just about every issue imaginable. It's about selling fear and we're going to be on top and dispel these lies.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5062, \"fields\": {\"question\": 918, \"description\": \"We need to put the focus on his truly draconian views on foreign policy. No doubt, must we have a strong military. Using it to combat the, new world order? The Soviets? This is all crazy! We need a sane leader that won't make any rash judgements.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5063, \"fields\": {\"question\": 918, \"description\": \"I want to make a compare and contrast of our character. While I was fighting for the civil rights of African Americans, Robertson has spoken at length his opposition to various measures to curb discrimination. It's pretty clear cut, Robertson pals around with deplorable figures.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5064, \"fields\": {\"question\": 914, \"description\": \"Robertson's values are the antithesis of what America was founded as a country. Our country has held the belief of seperation of church and state since its inception. Robertson wants to dismantle this very concept and it's a chance we can't take.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5065, \"fields\": {\"question\": 914, \"description\": \"He's just a continuation of the current administration. One that's had the most officials implicated in crimes, supporting death squads in Latin America, when we will say enough is enough? We need a president with integrity and I'll lead by example alright.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5066, \"fields\": {\"question\": 914, \"description\": \"Come on everybody! I know people are telling me to go for a more biting style, but we need to show America that hate has no place in America. When you compare our two personalities, well there's quite a disparity. Let's continue pushing on the issues, Robertson will tire himself out eventually.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5067, \"fields\": {\"question\": 915, \"description\": \"We need to restore trust after this whole Iran-Contra affair and one way we're going to do so is make sure our defense personel are upright and tight. Integrity is perhaps the greatest weapon a nation can have and is just as hard at keeping it intact.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5068, \"fields\": {\"question\": 915, \"description\": \"I want to discuss more about the 'Massachusetts Miracle' for a bit here. My state was ranked quite below on a few boards, but through shrewd governance we're seeing an economic boom irrelevant to Reagan's tenure. This is what I'll institute nationwide.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5069, \"fields\": {\"question\": 915, \"description\": \"I want to put more of a focus on crime, but more than that, the root causes. Now look, we need to address the systemic problems to the crime happening in America. You do that through community investment, firearm regulation, mental health services. That's how we stop tomorrows criminals.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5070, \"fields\": {\"question\": 915, \"description\": \"I would like to showcase my technocratic governance style to folks. Look, if I'm going win this election we're going to have to win over these tepid Republican voters. Robertson's practically the perfect candidate for this opportunity to work. Let's not waste it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5071, \"fields\": {\"question\": 916, \"description\": \"It's a tough question, but we need to understand that the death penalty is outdated. If we focused on rehabilitation and putting the proper investments in place, you'd see crime down. This isn't rocket science and if we treat it as Robertson believes you'd see more crime.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5072, \"fields\": {\"question\": 916, \"description\": \"I'm opposed to the death penalty, that isn't in doubt. What Massachusetts believes is best to conduct its policy in policing is just that and so is California, Alabama, Indiana, you get it. The states should be able to administrate themselves while following federal jurisdiction.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5073, \"fields\": {\"question\": 916, \"description\": \"As you well know that my position on the death penalty is one I staunchly hold. When we use the state to adminster death we start to get all sorts of implications that I don't think need to be touched. That's why I'm opposed to the death penalty and would look for other ways for rehabilitation.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5074, \"fields\": {\"question\": 920, \"description\": \"The fact of the matter is that we need fiscal discipline as a nation and a part of that would be addressing just how inefficient our government is. Our deficit isn't getting any smaller. That's why I'm the only candidate that has an actual plan to address these problems, it all starts with means-testing.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5075, \"fields\": {\"question\": 920, \"description\": \"I'll tell you right now that there won't be any cuts to the Social Security fund. What is, under my plan, would be making the those that earn more pay their fair share. That's what this is about, enforcing fairness in our tax system.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5076, \"fields\": {\"question\": 920, \"description\": \"Under my plan, we would be able to fund education, healthcare and our social programs without cutting a thing. A progressive tax system is a fair tax system. We're going to help those that truly need it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5077, \"fields\": {\"question\": 924, \"description\": \"We're talking about the future! We've got to have optimism on what can be done now, so that tomorrow is possible. Our current industries are lacking, but if invest into technologies we would be at the cutting edge. I know we can do that, if we can land on the moon we can do this.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5078, \"fields\": {\"question\": 924, \"description\": \"A new vision for this country starts with looking in ourselves. We've seen trick-down economics fail, industries withering away, a lack of faith in our country. I see that we get this behind us, pull up our sleeves and get the job done.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5079, \"fields\": {\"question\": 924, \"description\": \"I take a look at a fellow Democrat, John F. Kennedy and remember his words. We do things not because they are easy, but because they are hard. I truly believe our country's resolve can truly find solutions to our problems and I have the vision to get this through.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5096, \"fields\": {\"question\": 925, \"description\": \"Symms and I are like two peas in a pod and I love that fact a lot. I want Symms to act like my attack dog. I mean he's already made a couple of statements that made it to the press, what's a few more that would do any harm?\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5097, \"fields\": {\"question\": 925, \"description\": \"I've got to work on a few behind the scenes stuff, but he can act like my conduit around the country when I'm busy. He's got the right stuff to do this, so I don't think it would be harmful to take that chance.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5098, \"fields\": {\"question\": 925, \"description\": \"Symms you've got a gift. You're able to wind up these liberals and just get them to explode in anger, it's brilliant! While I'm speaking on the policy and numbers, you're riling up our base and getting those liberals angry.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5099, \"fields\": {\"question\": 926, \"description\": \"Quayle's my connection to the youth and we'd be dumb to not use that. Get out there and get these young people pumped to support the ticket and Republicans as a whole. It would be a better way to connect with them than just by me forcing to do so.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5100, \"fields\": {\"question\": 926, \"description\": \"I still have problems with the rest of the party don't I? We're into the campaign and they're holding their tongues in refusing to support me. Look, Quayle, you're perhaps the only person that can get them into the fold.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5101, \"fields\": {\"question\": 926, \"description\": \"What everyone's missing is the fact that Dan Quayle truly is a moral man. He's concerned about the wellbeing of the nuclear family and I think we should continue this rhetoric some more. Why don't you speak up on it?\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5102, \"fields\": {\"question\": 927, \"description\": \"Kemp knows a lot about economics doesn't he? I want him to go out and present our tax plan to the nation. He's got the authority to show we're serious and they'll take him more seriously than I over could be.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5103, \"fields\": {\"question\": 927, \"description\": \"The problem this campaign's facing is that the press and just about everyone else don't take me seriously. All my policy, my rallies, they're just mocking me. I want Kemp to be side by side with me. Give me some legitimacy with a figure such as himself.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5104, \"fields\": {\"question\": 927, \"description\": \"I know Jack's been having some hard feeling since he's been on the ticket, he wants influence. I understand these things and I'm willing to talk to him about it. He wants a sort of 'co-presidency'? We can certainly talk about it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5105, \"fields\": {\"question\": 928, \"description\": \"Listen, Paul can be the straight man to my fiery oratory. While I'm speaking to the people, he's showing off the graphs and numbers and all that pointdexter stuff. Sounds like a plan, doesn't it Laxalt?\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5106, \"fields\": {\"question\": 928, \"description\": \"I need the assurance of the party that they have my back. I've bend over backwards countless times to be in this position and I want Republicans to put their trust in me. Laxalt, go and do your magic.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5107, \"fields\": {\"question\": 928, \"description\": \"I want to make it crystal clear that this campaign is practically a third term for Ronald Reagan. I know how we can cement this very fact, Laxlat should get Reagan to formally endorse me. This would make a massive difference.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5108, \"fields\": {\"question\": 929, \"description\": \"While Dornan was a replacement candidate, I'm really liking his energy! He's really speaking to our people every time we're holding rallies, he's definitely got a talent for this. How about we spring him out and let him do his own thing? Divide and conquer.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5109, \"fields\": {\"question\": 929, \"description\": \"I doubted Dornan at first, could you blame me? I wanted Deukmejian initially, but boy have I been wrong. Dornan's a natural isn't he? He's got that fiery spirit that's desperately needed. I want him to just go all out on these Democrats. Hold nothing back against them!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5110, \"fields\": {\"question\": 929, \"description\": \"I can't stand the press, just cannot stand them at all. They keep on pressing me and it's just getting me more and more beat. Dornan loves to suck in all the attention? Take on the press and show them what your really about.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5111, \"fields\": {\"question\": 930, \"description\": \"I'll defend him and do so gladly. Why are the press zooming in on Symms' record? Shouldn't this be a good thing? People kept on discounting me because I don't have a record like these politicians, yet he's suddenly a problem for his votes. I fully discount these claims and have his back 1000%.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5112, \"fields\": {\"question\": 930, \"description\": \"The typical talking points from the insidious tabloids, they never get tired of covering me don't they? Symms is the quintessential Republican that stands up for the nation's health. These people have nothing of note to report and go to these points. Talk about reaching.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5113, \"fields\": {\"question\": 930, \"description\": \"I know Symms has got this. He's proven himself to be a more than capable speaker and I have no doubt in my mind that he can take on these reporters just fine. Go get 'em Steve, show them what you're made of!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5114, \"fields\": {\"question\": 931, \"description\": \"Already we can see just how insidious the lying press are. Trying to make stuff up from thin air about the apparent lack of qualifications that Quayle has. He's been in the Senate since the start of the decade and has shown his record to be strong. Just a bunch of lies.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5115, \"fields\": {\"question\": 931, \"description\": \"These talking heads really want to blow all this out of proportion don't they? Dan Quayle will be an upstanding Vice President and I'm glad to have him by my side. We'll pay these ludicrous exagerations no mind.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5116, \"fields\": {\"question\": 931, \"description\": \"Why's the lack of experience suddenly a drawback all of a sudden. I'm not in the Washington machine, but Quayle's got just as much experience as Jack Kennedy. All these attacks are just baseless, this is what we'll use whenever confronted about it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5117, \"fields\": {\"question\": 932, \"description\": \"I'm going to go ahead and step Kemp aside to address these claims. Is it true? Well I can't possibly know and only Kemp has the answer to that. He's denied it extrenously and I believe him. I'll make the rounds putting this ridiculous story to rest.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5118, \"fields\": {\"question\": 932, \"description\": \"This most definitely cannot be true, can it Jack? I mean we've met a few times before hand and you've never displayed the typical homo characterizations. This is all just tabloid gossip isn't it? Just keep on making the rounds whenever a reporter ambushes you about it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5119, \"fields\": {\"question\": 932, \"description\": \"Is this true? I want a one-on-one with Kemp himself to see for myself. I don't believe these accusations and believe he's saying the truth. Besides that, I want him to lessen in the appearances he makes so that all this blows over.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5120, \"fields\": {\"question\": 933, \"description\": \"Whatever Laxalt's private affairs occur are just that, private. The press, as always, sniffing and looking where they're not supposed to to get their 'next big story'. How shocking, ignore all these rags. I have my faith in Laxalt 100%.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5121, \"fields\": {\"question\": 933, \"description\": \"These types of lawsuits I've dealt with and I'll tell you one thing. They way these reporters cover this story is what I experienced. Boosting up illegitimate claims that do nothing more than muddy the waters. Laxalt was justified to seek that suit and we're keeping tabs so watch out.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5122, \"fields\": {\"question\": 933, \"description\": \"Listen Paul, this is nothing too bad. I've dealt with these animals before and they're all talk and no bite. They're expecting a bad response from you, so prep some points and don't go further.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5123, \"fields\": {\"question\": 934, \"description\": \"I find these claims to be quite the reach. I've talked with Dornan and have gotten to know him through the campaign. He's absolutely not the type of person that would be violent with their spouse. What these talking heads and tabloids are alleging is disgusting and should apologize immediately.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5124, \"fields\": {\"question\": 934, \"description\": \"Dornan has personally reached out to me and told me about their situation. While he did, in fact, did so. We are all not perfect. We make mistakes from time to time and I believe that Dornan has improved for the better.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5125, \"fields\": {\"question\": 934, \"description\": \"Listen Dornan, these claims are getting too bad. It's getting really bad for us. Just go ahead and kill this entire thing. Bring your wife with you to campaign stops, show 'em that all these claims are false. You're a family man and we're going to make America moral again!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5126, \"fields\": {\"question\": 940, \"description\": \"I knew the Gipper wouldn't let me down! I'm really, really thankful that he's willing to help me out. Would he be willing to campaign for us? I think he'd definitely be willing to do so, he's got that star-power that I don't.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5127, \"fields\": {\"question\": 940, \"description\": \"That's great news, I'm glad to see that Reagan truly knows that I'm an actual Republican despite all the fearmongering from fellow party members. I think we ought to use this opportunity to blast out the waves with Reagan's support. People'll certainly be drawed in.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5128, \"fields\": {\"question\": 940, \"description\": \"Thank you to the president for showing that I'm truly a Republican party man. It's a shame that so many fellow Republicans doubted my party credentials. I just want what's best for the country. I'd be more than delighted if he spoke in support of our movement, we've done more than enough for full acknowledgement.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5129, \"fields\": {\"question\": 941, \"description\": \"I knew Bush would've seen the light, he's truly a great guy. Let's hold our shoulders high and show how truly united our party is. We may have had our differences, but we're all Republicans at the end of the day. Let's go around rallying the base.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5130, \"fields\": {\"question\": 941, \"description\": \"When we look at how much we disagree with each other, it's truly not much. We're for a strong defense, a booming economy, all that sort of conservative policy. I'll let him do his magic, I'm certain he can reach out to these voters more suspicious of my campaign.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5131, \"fields\": {\"question\": 941, \"description\": \"We didn't get Reagan to fully support my campaign besides the usual rally around the candidate rhetoric. Bush, however, I'm at least thankful for his support. Who knows, I'm thinking a cabinet position would be nice for a man of his talents.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5132, \"fields\": {\"question\": 942, \"description\": \"Malcom Wallop - I've been seeing all these eyes on Wyoming. Why's that? I thought it would've been safely in our hands? What better to show these people that I'm a real team player than getting a brief campaign stop over there and support the incumbent Republican. Nobody's going to be doubting me after, surely.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5133, \"fields\": {\"question\": 942, \"description\": \"Pete Wilson - I love California so much, well more the better sides of the state away from 'those people'. I want to increase our name presence in the area. I'm telling you there's untapped potential that the pollsters are getting wrong.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5134, \"fields\": {\"question\": 942, \"description\": \"Newt Gingrich - I heard a lot of good things about Newt, we might've even talked to each other. Quite frankly, I can't remember all the people I've met in my long career in broadcasting. Anyways, I'm sure Gingrich can help refine some points, show I'm really serious about governing.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5135, \"fields\": {\"question\": 942, \"description\": \"John Danforth - I've heard lots of good things about Danforth. He's a Christian, he's a Republican and he's just an all around swell guy. Now that's a person I want to get close to. It also wouldn't hurt if he put a good word in for me with other Republicans. Hypothetically, of course.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5136, \"fields\": {\"question\": 944, \"description\": \"I thought these Republicans would've been aware of the Eleventh Commandment...\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5137, \"fields\": {\"question\": 945, \"description\": \"I thought these Republicans would've been aware of the Eleventh Commandment...\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5138, \"fields\": {\"question\": 946, \"description\": \"I thought these Republicans would've been aware of the Eleventh Commandment...\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5139, \"fields\": {\"question\": 947, \"description\": \"We're not perfect and I certainly know they think so as well. I know they'll come to see this as a signal from God.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5140, \"fields\": {\"question\": 948, \"description\": \"We're not perfect and I certainly know he thinks that as well. I know he'll come to see this as a signal from God.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5141, \"fields\": {\"question\": 949, \"description\": \"That guy, was a homo. Yeah, yeah, sure as your alive. He has that cadence, that pattern. Just like the rest of 'em. They're brainwashed, but you can't help them. They're going to meet their righteous fury.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5142, \"fields\": {\"question\": 951, \"description\": \"I say we say enough is enough. These thugs have destroyed our people, our communities. Like an urban jungle, they're merciless in seeking their greed. We're going to do something about it and the liberals ain't going to do anything about it.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5143, \"fields\": {\"question\": 951, \"description\": \"We're going to lock up these deviants. These anti-social folks. These just straight despicable people. We've seen what happens in Massachusetts when these criminals are given a pass. They rape, they pillage and they don't forgive. I say we give it right back to 'em and show no forgiveness to them!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5144, \"fields\": {\"question\": 951, \"description\": \"There is absolutely a stark difference between Dukakis and I. I'm talking in support of the rule of law, not the jungle, meanwhile Dukakis is out here giving furlough passes to rapists and murderers. Look at that Willie Horton, now I will say that's not an upstandng citizen. It's only right for people to be blasted with him.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5145, \"fields\": {\"question\": 952, \"description\": \"Babbitt's making lots of enemies and surely not enough friends. I mean, come on! Liberals are vocally criticizing his platform for what it contains. We'll just keep going and keep the course. He definitely doesn't have the skills to get these liberals on his side.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5146, \"fields\": {\"question\": 952, \"description\": \"Would you just look at that? The Democrats can't keep things together can they? You got the radicals insistently attacking him for his spending cuts. Now wouldn't you know? I'm also for cutting needless spending in the government. I'm glad we agree on one thing!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5147, \"fields\": {\"question\": 952, \"description\": \"You see what he's proposing, now I know we're speaking the same language somewhat but wouldn't it be great to sweep under the rug for his voters? I'm talking the hardhat men, the working class. I'm sure these people don't like what he's selling. I'm going to represent your interests.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5148, \"fields\": {\"question\": 953, \"description\": \"It seems that Hart got caught with his hand in the cookie jar hasn't he? This is absolutely a perfect example of how our current nation is panning out. Our basic moral values are thrown out of the window in favor for this hedonism. It's disgusting and Hart's the perfect reflection of our culture today.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5149, \"fields\": {\"question\": 953, \"description\": \"Hart just can't help himself can he? This is the perfect moment to play up my marriage with my dear wife. Unlike Hart, I've always stayed loyal to Dede and will do so till the end of time. Let's get her to accompany us on the campaign trail. Really hit this point home.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5150, \"fields\": {\"question\": 953, \"description\": \"Hart has broke his vows he made with his wife. Though That woman should have never have done this. We let feminism allow society to get to this point. We all know what happened to Sodam and Gomorrah.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5015, \"fields\": {\"question\": 912, \"description\": \"I've seen what can get done with nothing but your hands and determination. Everyday working for your family and building them a future, I can hear them. We're going to the places most forgotten by the bigwigs. The once great steel towns and steel cities like Michigan. Let's wear some hardhats!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5016, \"fields\": {\"question\": 912, \"description\": \"How about we end this where it's sunny? While California has a lot of problems, the weather is not one of them. Well, at least partially. If we can get those outside of the decadent cities out to vote for values, then it's a good job well done. Let's show off our campaign as the new wave!\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5017, \"fields\": {\"question\": 912, \"description\": \"Let's go to the heart of the movement. Where true American values were practiced and cherished and are still applied to this day. The Evangelical movement is strong especially in Texas. Dallas is nice and we'll get a proper welcome from our people.\"}}, {\"model\": \"campaign_trail.answer\", \"pk\": 5018, \"fields\": {\"question\": 912, \"description\": \"Who said anything about focusing on one specific state or region? We're going to get as many of our offices around the country to hold these tele-rallies. All broadcasting my message for everyone to hear. This is the real gift of satellite, being able to spread a message with ease.\"}}]");

campaignTrail_temp.states_json = JSON.parse("[{\"model\": \"campaign_trail.state\", \"pk\": 456, \"fields\": {\"name\": \"Alabama\", \"abbr\": \"AL\", \"electoral_votes\": 9, \"popular_votes\": 1378476, \"poll_closing_time\": 200, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 457, \"fields\": {\"name\": \"Alaska\", \"abbr\": \"AK\", \"electoral_votes\": 3, \"popular_votes\": 200116, \"poll_closing_time\": 320, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 458, \"fields\": {\"name\": \"Arizona\", \"abbr\": \"AZ\", \"electoral_votes\": 7, \"popular_votes\": 1171873, \"poll_closing_time\": 250, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 459, \"fields\": {\"name\": \"Arkansas\", \"abbr\": \"AR\", \"electoral_votes\": 6, \"popular_votes\": 827738, \"poll_closing_time\": 220, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 460, \"fields\": {\"name\": \"California\", \"abbr\": \"CA\", \"electoral_votes\": 47, \"popular_votes\": 9887064, \"poll_closing_time\": 300, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 461, \"fields\": {\"name\": \"Colorado\", \"abbr\": \"CO\", \"electoral_votes\": 8, \"popular_votes\": 1372394, \"poll_closing_time\": 180, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 462, \"fields\": {\"name\": \"Connecticut\", \"abbr\": \"CT\", \"electoral_votes\": 8, \"popular_votes\": 1443394, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 463, \"fields\": {\"name\": \"Delaware\", \"abbr\": \"DE\", \"electoral_votes\": 3, \"popular_votes\": 249891, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 464, \"fields\": {\"name\": \"Florida\", \"abbr\": \"FL\", \"electoral_votes\": 21, \"popular_votes\": 4302313, \"poll_closing_time\": 60, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 465, \"fields\": {\"name\": \"Georgia\", \"abbr\": \"GA\", \"electoral_votes\": 12, \"popular_votes\": 1809672, \"poll_closing_time\": 60, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 466, \"fields\": {\"name\": \"Hawaii\", \"abbr\": \"HI\", \"electoral_votes\": 4, \"popular_votes\": 354461, \"poll_closing_time\": 320, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 467, \"fields\": {\"name\": \"Idaho\", \"abbr\": \"ID\", \"electoral_votes\": 4, \"popular_votes\": 408968, \"poll_closing_time\": 280, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 468, \"fields\": {\"name\": \"Illinois\", \"abbr\": \"IL\", \"electoral_votes\": 24, \"popular_votes\": 4559120, \"poll_closing_time\": 220, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 469, \"fields\": {\"name\": \"Indiana\", \"abbr\": \"IN\", \"electoral_votes\": 12, \"popular_votes\": 2168621, \"poll_closing_time\": 0, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 470, \"fields\": {\"name\": \"Iowa\", \"abbr\": \"IA\", \"electoral_votes\": 8, \"popular_votes\": 1225614, \"poll_closing_time\": 280, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 471, \"fields\": {\"name\": \"Kansas\", \"abbr\": \"KS\", \"electoral_votes\": 7, \"popular_votes\": 993044, \"poll_closing_time\": 220, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 472, \"fields\": {\"name\": \"Kentucky\", \"abbr\": \"KY\", \"electoral_votes\": 9, \"popular_votes\": 1322517, \"poll_closing_time\": 0, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 473, \"fields\": {\"name\": \"Louisiana\", \"abbr\": \"LA\", \"electoral_votes\": 10, \"popular_votes\": 1628202, \"poll_closing_time\": 250, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 474, \"fields\": {\"name\": \"Maine\", \"abbr\": \"ME\", \"electoral_votes\": 4, \"popular_votes\": 555035, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 475, \"fields\": {\"name\": \"Maryland\", \"abbr\": \"MD\", \"electoral_votes\": 10, \"popular_votes\": 1714358, \"poll_closing_time\": 200, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 476, \"fields\": {\"name\": \"Massachusetts\", \"abbr\": \"MA\", \"electoral_votes\": 13, \"popular_votes\": 2632805, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 477, \"fields\": {\"name\": \"Michigan\", \"abbr\": \"MI\", \"electoral_votes\": 20, \"popular_votes\": 3669163, \"poll_closing_time\": 220, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 478, \"fields\": {\"name\": \"Minnesota\", \"abbr\": \"MN\", \"electoral_votes\": 10, \"popular_votes\": 2096790, \"poll_closing_time\": 180, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 479, \"fields\": {\"name\": \"Mississippi\", \"abbr\": \"MS\", \"electoral_votes\": 7, \"popular_votes\": 931527, \"poll_closing_time\": 200, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 480, \"fields\": {\"name\": \"Missouri\", \"abbr\": \"MO\", \"electoral_votes\": 11, \"popular_votes\": 2093228, \"poll_closing_time\": 220, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 481, \"fields\": {\"name\": \"Montana\", \"abbr\": \"MT\", \"electoral_votes\": 4, \"popular_votes\": 365674, \"poll_closing_time\": 280, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 482, \"fields\": {\"name\": \"Nebraska\", \"abbr\": \"NE\", \"electoral_votes\": 5, \"popular_votes\": 662372, \"poll_closing_time\": 180, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 483, \"fields\": {\"name\": \"Nevada\", \"abbr\": \"NV\", \"electoral_votes\": 4, \"popular_votes\": 350067, \"poll_closing_time\": 280, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 484, \"fields\": {\"name\": \"New Hampshire\", \"abbr\": \"NH\", \"electoral_votes\": 4, \"popular_votes\": 450525, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 485, \"fields\": {\"name\": \"New Jersey\", \"abbr\": \"NJ\", \"electoral_votes\": 16, \"popular_votes\": 3099553, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 486, \"fields\": {\"name\": \"New Mexico\", \"abbr\": \"NM\", \"electoral_votes\": 5, \"popular_votes\": 521287, \"poll_closing_time\": 180, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 487, \"fields\": {\"name\": \"New York\", \"abbr\": \"NY\", \"electoral_votes\": 36, \"popular_votes\": 6485683, \"poll_closing_time\": 250, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 488, \"fields\": {\"name\": \"North Carolina\", \"abbr\": \"NC\", \"electoral_votes\": 13, \"popular_votes\": 2134370, \"poll_closing_time\": 100, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 489, \"fields\": {\"name\": \"North Dakota\", \"abbr\": \"ND\", \"electoral_votes\": 3, \"popular_votes\": 297261, \"poll_closing_time\": 300, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 490, \"fields\": {\"name\": \"Ohio\", \"abbr\": \"OH\", \"electoral_votes\": 23, \"popular_votes\": 4393699, \"poll_closing_time\": 100, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 491, \"fields\": {\"name\": \"Oklahoma\", \"abbr\": \"OK\", \"electoral_votes\": 8, \"popular_votes\": 1171036, \"poll_closing_time\": 220, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 492, \"fields\": {\"name\": \"Oregon\", \"abbr\": \"OR\", \"electoral_votes\": 7, \"popular_votes\": 1201694, \"poll_closing_time\": 300, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 493, \"fields\": {\"name\": \"Pennsylvania\", \"abbr\": \"PA\", \"electoral_votes\": 25, \"popular_votes\": 4536251, \"poll_closing_time\": 200, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 494, \"fields\": {\"name\": \"Rhode Island\", \"abbr\": \"RI\", \"electoral_votes\": 4, \"popular_votes\": 404620, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 495, \"fields\": {\"name\": \"South Carolina\", \"abbr\": \"SC\", \"electoral_votes\": 8, \"popular_votes\": 986009, \"poll_closing_time\": 60, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 496, \"fields\": {\"name\": \"South Dakota\", \"abbr\": \"SD\", \"electoral_votes\": 3, \"popular_votes\": 312991, \"poll_closing_time\": 220, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 497, \"fields\": {\"name\": \"Tennessee\", \"abbr\": \"TN\", \"electoral_votes\": 11, \"popular_votes\": 1636250, \"poll_closing_time\": 200, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 498, \"fields\": {\"name\": \"Texas\", \"abbr\": \"TX\", \"electoral_votes\": 29, \"popular_votes\": 5427410, \"poll_closing_time\": 180, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 499, \"fields\": {\"name\": \"Utah\", \"abbr\": \"UT\", \"electoral_votes\": 5, \"popular_votes\": 647008, \"poll_closing_time\": 280, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 500, \"fields\": {\"name\": \"Vermont\", \"abbr\": \"VT\", \"electoral_votes\": 3, \"popular_votes\": 243333, \"poll_closing_time\": 60, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 501, \"fields\": {\"name\": \"Virginia\", \"abbr\": \"VA\", \"electoral_votes\": 12, \"popular_votes\": 2191609, \"poll_closing_time\": 60, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 502, \"fields\": {\"name\": \"Washington\", \"abbr\": \"WA\", \"electoral_votes\": 10, \"popular_votes\": 1865253, \"poll_closing_time\": 300, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 503, \"fields\": {\"name\": \"Washington DC\", \"abbr\": \"DC\", \"electoral_votes\": 3, \"popular_votes\": 192877, \"poll_closing_time\": 120, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 504, \"fields\": {\"name\": \"West Virginia\", \"abbr\": \"WV\", \"electoral_votes\": 6, \"popular_votes\": 653311, \"poll_closing_time\": 100, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 505, \"fields\": {\"name\": \"Wisconsin\", \"abbr\": \"WI\", \"electoral_votes\": 11, \"popular_votes\": 2191608, \"poll_closing_time\": 180, \"winner_take_all_flg\": 1, \"election\": 15}}, {\"model\": \"campaign_trail.state\", \"pk\": 506, \"fields\": {\"name\": \"Wyoming\", \"abbr\": \"WY\", \"electoral_votes\": 3, \"popular_votes\": 176551, \"poll_closing_time\": 250, \"winner_take_all_flg\": 1, \"election\": 15}}]");

campaignTrail_temp.issues_json = JSON.parse("[{\"model\": \"campaign_trail.issue\", \"pk\": 57, \"fields\": {\"name\": \"Reaganism\", \"description\": \"\", \"stance_1\": \"Reagan Acolyte\", \"stance_desc_1\": \"'\", \"stance_2\": \"Conservative Stalwart\", \"stance_desc_2\": \"'\", \"stance_3\": \"Conservative Stalwart\", \"stance_desc_3\": \"'\", \"stance_4\": \"On The Fence\", \"stance_desc_4\": \"'\", \"stance_5\": \"Ineffectual Admin\", \"stance_desc_5\": \"'\", \"stance_6\": \"Ineffectual Admin\", \"stance_desc_6\": \"'\", \"stance_7\": \"Voodoo President\", \"stance_desc_7\": \"'\", \"election\": 15}}, {\"model\": \"campaign_trail.issue\", \"pk\": 58, \"fields\": {\"name\": \"Economy\", \"description\": \"\", \"stance_1\": \"Reaganomic Stalwart\", \"stance_desc_1\": \"'\", \"stance_2\": \"Fiscal Conservative\", \"stance_desc_2\": \"'\", \"stance_3\": \"Fiscal Conservative\", \"stance_desc_3\": \"'\", \"stance_4\": \"Responsible Spending\", \"stance_desc_4\": \"'\", \"stance_5\": \"Fiscal Liberal\", \"stance_desc_5\": \"'\", \"stance_6\": \"Fiscal Liberal\", \"stance_desc_6\": \"'\", \"stance_7\": \"Deficit Spending\", \"stance_desc_7\": \"'\", \"election\": 15}}, {\"model\": \"campaign_trail.issue\", \"pk\": 59, \"fields\": {\"name\": \"Crime\", \"description\": \"\", \"stance_1\": \"Militarize\", \"stance_desc_1\": \"'\", \"stance_2\": \"Increase Funding\", \"stance_desc_2\": \"'\", \"stance_3\": \"Increase Funding\", \"stance_desc_3\": \"'\", \"stance_4\": \"Prioritize Funding\", \"stance_desc_4\": \"'\", \"stance_5\": \"Increase Services\", \"stance_desc_5\": \"'\", \"stance_6\": \"Increase Services\", \"stance_desc_6\": \"'\", \"stance_7\": \"Fair Sentences\", \"stance_desc_7\": \"'\", \"election\": 15}}, {\"model\": \"campaign_trail.issue\", \"pk\": 60, \"fields\": {\"name\": \"Social Issues\", \"description\": \"'\", \"stance_1\": \"Satanic Panic\", \"stance_desc_1\": \"'\", \"stance_2\": \"Add Labels\", \"stance_desc_2\": \"'\", \"stance_3\": \"Add Labels\", \"stance_desc_3\": \"'\", \"stance_4\": \"Indifferent\", \"stance_desc_4\": \"'\", \"stance_5\": \"Social Liberalism\", \"stance_desc_5\": \"'\", \"stance_6\": \"Social Liberalism\", \"stance_desc_6\": \"'\", \"stance_7\": \"Progressive\", \"stance_desc_7\": \"'\", \"election\": 15}}, {\"model\": \"campaign_trail.issue\", \"pk\": 61, \"fields\": {\"name\": \"Foreign Policy\", \"description\": \"'\", \"stance_1\": \"Freedom Fighters\", \"stance_desc_1\": \"'\", \"stance_2\": \"Freedom Fighters\", \"stance_desc_2\": \"'\", \"stance_3\": \"Soviet Hawk\", \"stance_desc_3\": \"'\", \"stance_4\": \"Increase Dialogue\", \"stance_desc_4\": \"'\", \"stance_5\": \"Deescalate Tensions\", \"stance_desc_5\": \"'\", \"stance_6\": \"Humanitarianism\", \"stance_desc_6\": \"'\", \"stance_7\": \"Humanitarianism\", \"stance_desc_7\": \"'\", \"election\": 15}}]");

campaignTrail_temp.state_issue_score_json = 
    JSON.parse("[{\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2243, \"fields\": {\"state\": 456, \"issue\": 57, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2294, \"fields\": {\"state\": 456, \"issue\": 58, \"state_issue_score\": -0.4, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2345, \"fields\": {\"state\": 456, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2396, \"fields\": {\"state\": 456, \"issue\": 60, \"state_issue_score\": -0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2447, \"fields\": {\"state\": 456, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2244, \"fields\": {\"state\": 457, \"issue\": 57, \"state_issue_score\": -0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2295, \"fields\": {\"state\": 457, \"issue\": 58, \"state_issue_score\": -0.7, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2346, \"fields\": {\"state\": 457, \"issue\": 59, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2397, \"fields\": {\"state\": 457, \"issue\": 60, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2448, \"fields\": {\"state\": 457, \"issue\": 61, \"state_issue_score\": -0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2245, \"fields\": {\"state\": 458, \"issue\": 57, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2296, \"fields\": {\"state\": 458, \"issue\": 58, \"state_issue_score\": -0.75, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2347, \"fields\": {\"state\": 458, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2398, \"fields\": {\"state\": 458, \"issue\": 60, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2449, \"fields\": {\"state\": 458, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2246, \"fields\": {\"state\": 459, \"issue\": 57, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2297, \"fields\": {\"state\": 459, \"issue\": 58, \"state_issue_score\": 0.0, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2348, \"fields\": {\"state\": 459, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2399, \"fields\": {\"state\": 459, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2450, \"fields\": {\"state\": 459, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2247, \"fields\": {\"state\": 460, \"issue\": 57, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2298, \"fields\": {\"state\": 460, \"issue\": 58, \"state_issue_score\": 0.0, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2349, \"fields\": {\"state\": 460, \"issue\": 59, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2400, \"fields\": {\"state\": 460, \"issue\": 60, \"state_issue_score\": 0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2451, \"fields\": {\"state\": 460, \"issue\": 61, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2248, \"fields\": {\"state\": 461, \"issue\": 57, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2299, \"fields\": {\"state\": 461, \"issue\": 58, \"state_issue_score\": -0.5, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2350, \"fields\": {\"state\": 461, \"issue\": 59, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2401, \"fields\": {\"state\": 461, \"issue\": 60, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2452, \"fields\": {\"state\": 461, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2249, \"fields\": {\"state\": 462, \"issue\": 57, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2300, \"fields\": {\"state\": 462, \"issue\": 58, \"state_issue_score\": 0.0, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2351, \"fields\": {\"state\": 462, \"issue\": 59, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2402, \"fields\": {\"state\": 462, \"issue\": 60, \"state_issue_score\": 0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2453, \"fields\": {\"state\": 462, \"issue\": 61, \"state_issue_score\": 0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2250, \"fields\": {\"state\": 463, \"issue\": 57, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2301, \"fields\": {\"state\": 463, \"issue\": 58, \"state_issue_score\": -0.2, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2352, \"fields\": {\"state\": 463, \"issue\": 59, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2403, \"fields\": {\"state\": 463, \"issue\": 60, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2454, \"fields\": {\"state\": 463, \"issue\": 61, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2251, \"fields\": {\"state\": 464, \"issue\": 57, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2302, \"fields\": {\"state\": 464, \"issue\": 58, \"state_issue_score\": -0.4, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2353, \"fields\": {\"state\": 464, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2404, \"fields\": {\"state\": 464, \"issue\": 60, \"state_issue_score\": -0.55, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2455, \"fields\": {\"state\": 464, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2252, \"fields\": {\"state\": 465, \"issue\": 57, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2303, \"fields\": {\"state\": 465, \"issue\": 58, \"state_issue_score\": -0.5, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2354, \"fields\": {\"state\": 465, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2405, \"fields\": {\"state\": 465, \"issue\": 60, \"state_issue_score\": -0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2456, \"fields\": {\"state\": 465, \"issue\": 61, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2253, \"fields\": {\"state\": 466, \"issue\": 57, \"state_issue_score\": 0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2304, \"fields\": {\"state\": 466, \"issue\": 58, \"state_issue_score\": 0.75, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2355, \"fields\": {\"state\": 466, \"issue\": 59, \"state_issue_score\": 0.45, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2406, \"fields\": {\"state\": 466, \"issue\": 60, \"state_issue_score\": 0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2457, \"fields\": {\"state\": 466, \"issue\": 61, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2254, \"fields\": {\"state\": 467, \"issue\": 57, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2305, \"fields\": {\"state\": 467, \"issue\": 58, \"state_issue_score\": 0.0, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2356, \"fields\": {\"state\": 467, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2407, \"fields\": {\"state\": 467, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2458, \"fields\": {\"state\": 467, \"issue\": 61, \"state_issue_score\": -0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2255, \"fields\": {\"state\": 468, \"issue\": 57, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2306, \"fields\": {\"state\": 468, \"issue\": 58, \"state_issue_score\": 0.2, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2357, \"fields\": {\"state\": 468, \"issue\": 59, \"state_issue_score\": 0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2408, \"fields\": {\"state\": 468, \"issue\": 60, \"state_issue_score\": 0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2459, \"fields\": {\"state\": 468, \"issue\": 61, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2256, \"fields\": {\"state\": 469, \"issue\": 57, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2307, \"fields\": {\"state\": 469, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2358, \"fields\": {\"state\": 469, \"issue\": 59, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2409, \"fields\": {\"state\": 469, \"issue\": 60, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2460, \"fields\": {\"state\": 469, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2257, \"fields\": {\"state\": 470, \"issue\": 57, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2308, \"fields\": {\"state\": 470, \"issue\": 58, \"state_issue_score\": 0.5, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2359, \"fields\": {\"state\": 470, \"issue\": 59, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2410, \"fields\": {\"state\": 470, \"issue\": 60, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2461, \"fields\": {\"state\": 470, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2258, \"fields\": {\"state\": 471, \"issue\": 57, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2309, \"fields\": {\"state\": 471, \"issue\": 58, \"state_issue_score\": -0.2, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2360, \"fields\": {\"state\": 471, \"issue\": 59, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2411, \"fields\": {\"state\": 471, \"issue\": 60, \"state_issue_score\": -0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2462, \"fields\": {\"state\": 471, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2259, \"fields\": {\"state\": 472, \"issue\": 57, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2310, \"fields\": {\"state\": 472, \"issue\": 58, \"state_issue_score\": 0.0, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2361, \"fields\": {\"state\": 472, \"issue\": 59, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2412, \"fields\": {\"state\": 472, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2463, \"fields\": {\"state\": 472, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2260, \"fields\": {\"state\": 473, \"issue\": 57, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2311, \"fields\": {\"state\": 473, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2362, \"fields\": {\"state\": 473, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2413, \"fields\": {\"state\": 473, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2464, \"fields\": {\"state\": 473, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2261, \"fields\": {\"state\": 474, \"issue\": 57, \"state_issue_score\": 0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2312, \"fields\": {\"state\": 474, \"issue\": 58, \"state_issue_score\": 0.4, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2363, \"fields\": {\"state\": 474, \"issue\": 59, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2414, \"fields\": {\"state\": 474, \"issue\": 60, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2465, \"fields\": {\"state\": 474, \"issue\": 61, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2262, \"fields\": {\"state\": 475, \"issue\": 57, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2313, \"fields\": {\"state\": 475, \"issue\": 58, \"state_issue_score\": 0.5, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2364, \"fields\": {\"state\": 475, \"issue\": 59, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2415, \"fields\": {\"state\": 475, \"issue\": 60, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2466, \"fields\": {\"state\": 475, \"issue\": 61, \"state_issue_score\": 0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2263, \"fields\": {\"state\": 476, \"issue\": 57, \"state_issue_score\": 0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2314, \"fields\": {\"state\": 476, \"issue\": 58, \"state_issue_score\": 0.75, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2365, \"fields\": {\"state\": 476, \"issue\": 59, \"state_issue_score\": 0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2416, \"fields\": {\"state\": 476, \"issue\": 60, \"state_issue_score\": 0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2467, \"fields\": {\"state\": 476, \"issue\": 61, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2264, \"fields\": {\"state\": 477, \"issue\": 57, \"state_issue_score\": 0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2315, \"fields\": {\"state\": 477, \"issue\": 58, \"state_issue_score\": 0.3, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2366, \"fields\": {\"state\": 477, \"issue\": 59, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2417, \"fields\": {\"state\": 477, \"issue\": 60, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2468, \"fields\": {\"state\": 477, \"issue\": 61, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2265, \"fields\": {\"state\": 478, \"issue\": 57, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2316, \"fields\": {\"state\": 478, \"issue\": 58, \"state_issue_score\": 0.4, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2367, \"fields\": {\"state\": 478, \"issue\": 59, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2418, \"fields\": {\"state\": 478, \"issue\": 60, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2469, \"fields\": {\"state\": 478, \"issue\": 61, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2266, \"fields\": {\"state\": 479, \"issue\": 57, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2317, \"fields\": {\"state\": 479, \"issue\": 58, \"state_issue_score\": -0.4, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2368, \"fields\": {\"state\": 479, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2419, \"fields\": {\"state\": 479, \"issue\": 60, \"state_issue_score\": -0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2470, \"fields\": {\"state\": 479, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2267, \"fields\": {\"state\": 480, \"issue\": 57, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2318, \"fields\": {\"state\": 480, \"issue\": 58, \"state_issue_score\": 0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2369, \"fields\": {\"state\": 480, \"issue\": 59, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2420, \"fields\": {\"state\": 480, \"issue\": 60, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2471, \"fields\": {\"state\": 480, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2268, \"fields\": {\"state\": 481, \"issue\": 57, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2319, \"fields\": {\"state\": 481, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2370, \"fields\": {\"state\": 481, \"issue\": 59, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2421, \"fields\": {\"state\": 481, \"issue\": 60, \"state_issue_score\": -0.55, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2472, \"fields\": {\"state\": 481, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2269, \"fields\": {\"state\": 482, \"issue\": 57, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2320, \"fields\": {\"state\": 482, \"issue\": 58, \"state_issue_score\": -0.2, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2371, \"fields\": {\"state\": 482, \"issue\": 59, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2422, \"fields\": {\"state\": 482, \"issue\": 60, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2473, \"fields\": {\"state\": 482, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2270, \"fields\": {\"state\": 483, \"issue\": 57, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2321, \"fields\": {\"state\": 483, \"issue\": 58, \"state_issue_score\": -0.3, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2372, \"fields\": {\"state\": 483, \"issue\": 59, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2423, \"fields\": {\"state\": 483, \"issue\": 60, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2474, \"fields\": {\"state\": 483, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2271, \"fields\": {\"state\": 484, \"issue\": 57, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2322, \"fields\": {\"state\": 484, \"issue\": 58, \"state_issue_score\": -0.75, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2373, \"fields\": {\"state\": 484, \"issue\": 59, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2424, \"fields\": {\"state\": 484, \"issue\": 60, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2475, \"fields\": {\"state\": 484, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2272, \"fields\": {\"state\": 485, \"issue\": 57, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2323, \"fields\": {\"state\": 485, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2374, \"fields\": {\"state\": 485, \"issue\": 59, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2425, \"fields\": {\"state\": 485, \"issue\": 60, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2476, \"fields\": {\"state\": 485, \"issue\": 61, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2273, \"fields\": {\"state\": 486, \"issue\": 57, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2324, \"fields\": {\"state\": 486, \"issue\": 58, \"state_issue_score\": 0.2, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2375, \"fields\": {\"state\": 486, \"issue\": 59, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2426, \"fields\": {\"state\": 486, \"issue\": 60, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2477, \"fields\": {\"state\": 486, \"issue\": 61, \"state_issue_score\": -0.45, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2274, \"fields\": {\"state\": 487, \"issue\": 57, \"state_issue_score\": 0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2325, \"fields\": {\"state\": 487, \"issue\": 58, \"state_issue_score\": 0.6, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2376, \"fields\": {\"state\": 487, \"issue\": 59, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2427, \"fields\": {\"state\": 487, \"issue\": 60, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2478, \"fields\": {\"state\": 487, \"issue\": 61, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2275, \"fields\": {\"state\": 488, \"issue\": 57, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2326, \"fields\": {\"state\": 488, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2377, \"fields\": {\"state\": 488, \"issue\": 59, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2428, \"fields\": {\"state\": 488, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2479, \"fields\": {\"state\": 488, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2276, \"fields\": {\"state\": 489, \"issue\": 57, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2327, \"fields\": {\"state\": 489, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2378, \"fields\": {\"state\": 489, \"issue\": 59, \"state_issue_score\": -0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2429, \"fields\": {\"state\": 489, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2480, \"fields\": {\"state\": 489, \"issue\": 61, \"state_issue_score\": -0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2277, \"fields\": {\"state\": 490, \"issue\": 57, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2328, \"fields\": {\"state\": 490, \"issue\": 58, \"state_issue_score\": 0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2379, \"fields\": {\"state\": 490, \"issue\": 59, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2430, \"fields\": {\"state\": 490, \"issue\": 60, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2481, \"fields\": {\"state\": 490, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2278, \"fields\": {\"state\": 491, \"issue\": 57, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2329, \"fields\": {\"state\": 491, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2380, \"fields\": {\"state\": 491, \"issue\": 59, \"state_issue_score\": -0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2431, \"fields\": {\"state\": 491, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2482, \"fields\": {\"state\": 491, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2279, \"fields\": {\"state\": 492, \"issue\": 57, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2330, \"fields\": {\"state\": 492, \"issue\": 58, \"state_issue_score\": 0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2381, \"fields\": {\"state\": 492, \"issue\": 59, \"state_issue_score\": 0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2432, \"fields\": {\"state\": 492, \"issue\": 60, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2483, \"fields\": {\"state\": 492, \"issue\": 61, \"state_issue_score\": 0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2280, \"fields\": {\"state\": 493, \"issue\": 57, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2331, \"fields\": {\"state\": 493, \"issue\": 58, \"state_issue_score\": 0.5, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2382, \"fields\": {\"state\": 493, \"issue\": 59, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2433, \"fields\": {\"state\": 493, \"issue\": 60, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2484, \"fields\": {\"state\": 493, \"issue\": 61, \"state_issue_score\": -0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2281, \"fields\": {\"state\": 494, \"issue\": 57, \"state_issue_score\": 0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2332, \"fields\": {\"state\": 494, \"issue\": 58, \"state_issue_score\": 0.75, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2383, \"fields\": {\"state\": 494, \"issue\": 59, \"state_issue_score\": 0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2434, \"fields\": {\"state\": 494, \"issue\": 60, \"state_issue_score\": 0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2485, \"fields\": {\"state\": 494, \"issue\": 61, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2282, \"fields\": {\"state\": 495, \"issue\": 57, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2333, \"fields\": {\"state\": 495, \"issue\": 58, \"state_issue_score\": -0.6, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2384, \"fields\": {\"state\": 495, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2435, \"fields\": {\"state\": 495, \"issue\": 60, \"state_issue_score\": -0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2486, \"fields\": {\"state\": 495, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2283, \"fields\": {\"state\": 496, \"issue\": 57, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2334, \"fields\": {\"state\": 496, \"issue\": 58, \"state_issue_score\": 0.0, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2385, \"fields\": {\"state\": 496, \"issue\": 59, \"state_issue_score\": -0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2436, \"fields\": {\"state\": 496, \"issue\": 60, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2487, \"fields\": {\"state\": 496, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2284, \"fields\": {\"state\": 497, \"issue\": 57, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2335, \"fields\": {\"state\": 497, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2386, \"fields\": {\"state\": 497, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2437, \"fields\": {\"state\": 497, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2488, \"fields\": {\"state\": 497, \"issue\": 61, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2285, \"fields\": {\"state\": 498, \"issue\": 57, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2336, \"fields\": {\"state\": 498, \"issue\": 58, \"state_issue_score\": -0.3, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2387, \"fields\": {\"state\": 498, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2438, \"fields\": {\"state\": 498, \"issue\": 60, \"state_issue_score\": -0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2489, \"fields\": {\"state\": 498, \"issue\": 61, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2286, \"fields\": {\"state\": 499, \"issue\": 57, \"state_issue_score\": -0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2337, \"fields\": {\"state\": 499, \"issue\": 58, \"state_issue_score\": -0.75, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2388, \"fields\": {\"state\": 499, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2439, \"fields\": {\"state\": 499, \"issue\": 60, \"state_issue_score\": -0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2490, \"fields\": {\"state\": 499, \"issue\": 61, \"state_issue_score\": -0.7, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2287, \"fields\": {\"state\": 500, \"issue\": 57, \"state_issue_score\": 0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2338, \"fields\": {\"state\": 500, \"issue\": 58, \"state_issue_score\": 0.5, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2389, \"fields\": {\"state\": 500, \"issue\": 59, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2440, \"fields\": {\"state\": 500, \"issue\": 60, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2491, \"fields\": {\"state\": 500, \"issue\": 61, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2288, \"fields\": {\"state\": 501, \"issue\": 57, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2339, \"fields\": {\"state\": 501, \"issue\": 58, \"state_issue_score\": -0.5, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2390, \"fields\": {\"state\": 501, \"issue\": 59, \"state_issue_score\": -0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2441, \"fields\": {\"state\": 501, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2492, \"fields\": {\"state\": 501, \"issue\": 61, \"state_issue_score\": -0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2289, \"fields\": {\"state\": 502, \"issue\": 57, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2340, \"fields\": {\"state\": 502, \"issue\": 58, \"state_issue_score\": 0.2, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2391, \"fields\": {\"state\": 502, \"issue\": 59, \"state_issue_score\": 0.3, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2442, \"fields\": {\"state\": 502, \"issue\": 60, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2493, \"fields\": {\"state\": 502, \"issue\": 61, \"state_issue_score\": 0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2290, \"fields\": {\"state\": 503, \"issue\": 57, \"state_issue_score\": 0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2341, \"fields\": {\"state\": 503, \"issue\": 58, \"state_issue_score\": 0.75, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2392, \"fields\": {\"state\": 503, \"issue\": 59, \"state_issue_score\": 0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2443, \"fields\": {\"state\": 503, \"issue\": 60, \"state_issue_score\": 0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2494, \"fields\": {\"state\": 503, \"issue\": 61, \"state_issue_score\": 0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2291, \"fields\": {\"state\": 504, \"issue\": 57, \"state_issue_score\": 0.6, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2342, \"fields\": {\"state\": 504, \"issue\": 58, \"state_issue_score\": 0.4, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2393, \"fields\": {\"state\": 504, \"issue\": 59, \"state_issue_score\": -0.4, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2444, \"fields\": {\"state\": 504, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2495, \"fields\": {\"state\": 504, \"issue\": 61, \"state_issue_score\": -0.2, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2292, \"fields\": {\"state\": 505, \"issue\": 57, \"state_issue_score\": 0.5, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2343, \"fields\": {\"state\": 505, \"issue\": 58, \"state_issue_score\": 0.4, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2394, \"fields\": {\"state\": 505, \"issue\": 59, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2445, \"fields\": {\"state\": 505, \"issue\": 60, \"state_issue_score\": 0.1, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2496, \"fields\": {\"state\": 505, \"issue\": 61, \"state_issue_score\": 0.0, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2293, \"fields\": {\"state\": 506, \"issue\": 57, \"state_issue_score\": -0.8, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2344, \"fields\": {\"state\": 506, \"issue\": 58, \"state_issue_score\": -0.1, \"weight\": 2.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2395, \"fields\": {\"state\": 506, \"issue\": 59, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2446, \"fields\": {\"state\": 506, \"issue\": 60, \"state_issue_score\": -0.75, \"weight\": 1.0}}, {\"model\": \"campaign_trail.state_issue_score\", \"pk\": 2497, \"fields\": {\"state\": 506, \"issue\": 61, \"state_issue_score\": -0.7, \"weight\": 1.0}}]");

campaignTrail_temp.candidate_issue_score_json = 
    JSON.parse("[{\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 629, \"fields\": {\"candidate\": 152, \"issue\": 57, \"issue_score\": -0.3}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 631, \"fields\": {\"candidate\": 152, \"issue\": 59, \"issue_score\": -0.5}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 633, \"fields\": {\"candidate\": 152, \"issue\": 61, \"issue_score\": -0.6}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 630, \"fields\": {\"candidate\": 152, \"issue\": 58, \"issue_score\": -0.5}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 632, \"fields\": {\"candidate\": 152, \"issue\": 60, \"issue_score\": -0.6}},{\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 642, \"fields\": {\"candidate\": 154, \"issue\": 60, \"issue_score\": -0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 643, \"fields\": {\"candidate\": 154, \"issue\": 61, \"issue_score\": -0.2}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 639, \"fields\": {\"candidate\": 154, \"issue\": 57, \"issue_score\": -0.5}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 640, \"fields\": {\"candidate\": 154, \"issue\": 58, \"issue_score\": -0.6}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 641, \"fields\": {\"candidate\": 154, \"issue\": 59, \"issue_score\": 0.0}},{\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 644, \"fields\": {\"candidate\": 155, \"issue\": 57, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 645, \"fields\": {\"candidate\": 155, \"issue\": 58, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 646, \"fields\": {\"candidate\": 155, \"issue\": 59, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 647, \"fields\": {\"candidate\": 155, \"issue\": 60, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 648, \"fields\": {\"candidate\": 155, \"issue\": 61, \"issue_score\": 0.4}},{\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 634, \"fields\": {\"candidate\": 153, \"issue\": 57, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 638, \"fields\": {\"candidate\": 153, \"issue\": 61, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 635, \"fields\": {\"candidate\": 153, \"issue\": 58, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 636, \"fields\": {\"candidate\": 153, \"issue\": 59, \"issue_score\": 0.4}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 637, \"fields\": {\"candidate\": 153, \"issue\": 60, \"issue_score\": 0.4}}]");

campaignTrail_temp.running_mate_issue_score_json = 
    JSON.parse("[{\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 649, \"fields\": {\"candidate\": 156, \"issue\": 57, \"issue_score\": -0.5}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 650, \"fields\": {\"candidate\": 156, \"issue\": 58, \"issue_score\": -0.5}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 651, \"fields\": {\"candidate\": 156, \"issue\": 59, \"issue_score\": -0.6}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 652, \"fields\": {\"candidate\": 156, \"issue\": 60, \"issue_score\": -0.6}}, {\"model\": \"campaign_trail.candidate_issue_score\", \"pk\": 653, \"fields\": {\"candidate\": 156, \"issue\": 61, \"issue_score\": -0.6}}]");

campaignTrail_temp.candidate_state_multiplier_json = 
    JSON.parse("[{\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1725, \"fields\": {\"candidate\": 152, \"state\": 456, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1726, \"fields\": {\"candidate\": 152, \"state\": 457, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1727, \"fields\": {\"candidate\": 152, \"state\": 458, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1728, \"fields\": {\"candidate\": 152, \"state\": 459, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1729, \"fields\": {\"candidate\": 152, \"state\": 460, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1730, \"fields\": {\"candidate\": 152, \"state\": 461, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1731, \"fields\": {\"candidate\": 152, \"state\": 462, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1732, \"fields\": {\"candidate\": 152, \"state\": 463, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1733, \"fields\": {\"candidate\": 152, \"state\": 464, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1734, \"fields\": {\"candidate\": 152, \"state\": 465, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1735, \"fields\": {\"candidate\": 152, \"state\": 466, \"state_multiplier\": 1.81}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1736, \"fields\": {\"candidate\": 152, \"state\": 467, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1737, \"fields\": {\"candidate\": 152, \"state\": 468, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1738, \"fields\": {\"candidate\": 152, \"state\": 469, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1739, \"fields\": {\"candidate\": 152, \"state\": 470, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1740, \"fields\": {\"candidate\": 152, \"state\": 471, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1741, \"fields\": {\"candidate\": 152, \"state\": 472, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1742, \"fields\": {\"candidate\": 152, \"state\": 473, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1743, \"fields\": {\"candidate\": 152, \"state\": 474, \"state_multiplier\": 1.2}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1744, \"fields\": {\"candidate\": 152, \"state\": 475, \"state_multiplier\": 1.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1745, \"fields\": {\"candidate\": 152, \"state\": 476, \"state_multiplier\": 2.15}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1746, \"fields\": {\"candidate\": 152, \"state\": 477, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1747, \"fields\": {\"candidate\": 152, \"state\": 478, \"state_multiplier\": 1.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1748, \"fields\": {\"candidate\": 152, \"state\": 479, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1749, \"fields\": {\"candidate\": 152, \"state\": 480, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1750, \"fields\": {\"candidate\": 152, \"state\": 481, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1751, \"fields\": {\"candidate\": 152, \"state\": 482, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1752, \"fields\": {\"candidate\": 152, \"state\": 483, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1753, \"fields\": {\"candidate\": 152, \"state\": 484, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1754, \"fields\": {\"candidate\": 152, \"state\": 485, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1755, \"fields\": {\"candidate\": 152, \"state\": 486, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1756, \"fields\": {\"candidate\": 152, \"state\": 487, \"state_multiplier\": 1.45}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1757, \"fields\": {\"candidate\": 152, \"state\": 488, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1758, \"fields\": {\"candidate\": 152, \"state\": 489, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1759, \"fields\": {\"candidate\": 152, \"state\": 490, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1760, \"fields\": {\"candidate\": 152, \"state\": 491, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1761, \"fields\": {\"candidate\": 152, \"state\": 492, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1762, \"fields\": {\"candidate\": 152, \"state\": 493, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1763, \"fields\": {\"candidate\": 152, \"state\": 494, \"state_multiplier\": 2.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1764, \"fields\": {\"candidate\": 152, \"state\": 495, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1765, \"fields\": {\"candidate\": 152, \"state\": 496, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1766, \"fields\": {\"candidate\": 152, \"state\": 497, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1767, \"fields\": {\"candidate\": 152, \"state\": 498, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1768, \"fields\": {\"candidate\": 152, \"state\": 499, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1769, \"fields\": {\"candidate\": 152, \"state\": 500, \"state_multiplier\": 1.4}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1770, \"fields\": {\"candidate\": 152, \"state\": 501, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1771, \"fields\": {\"candidate\": 152, \"state\": 502, \"state_multiplier\": 1.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1772, \"fields\": {\"candidate\": 152, \"state\": 503, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1773, \"fields\": {\"candidate\": 152, \"state\": 504, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1774, \"fields\": {\"candidate\": 152, \"state\": 505, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1775, \"fields\": {\"candidate\": 152, \"state\": 506, \"state_multiplier\": 1.0}},{\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1827, \"fields\": {\"candidate\": 154, \"state\": 456, \"state_multiplier\": 0.06}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1828, \"fields\": {\"candidate\": 154, \"state\": 457, \"state_multiplier\": 0.2}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1829, \"fields\": {\"candidate\": 154, \"state\": 458, \"state_multiplier\": 0.16}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1830, \"fields\": {\"candidate\": 154, \"state\": 459, \"state_multiplier\": 0.06}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1831, \"fields\": {\"candidate\": 154, \"state\": 460, \"state_multiplier\": 0.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1832, \"fields\": {\"candidate\": 154, \"state\": 461, \"state_multiplier\": 0.14}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1833, \"fields\": {\"candidate\": 154, \"state\": 462, \"state_multiplier\": 0.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1834, \"fields\": {\"candidate\": 154, \"state\": 463, \"state_multiplier\": 0.07}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1835, \"fields\": {\"candidate\": 154, \"state\": 464, \"state_multiplier\": 0.12}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1836, \"fields\": {\"candidate\": 154, \"state\": 465, \"state_multiplier\": 0.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1837, \"fields\": {\"candidate\": 154, \"state\": 466, \"state_multiplier\": 0.028}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1838, \"fields\": {\"candidate\": 154, \"state\": 467, \"state_multiplier\": 0.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1839, \"fields\": {\"candidate\": 154, \"state\": 468, \"state_multiplier\": 0.04}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1840, \"fields\": {\"candidate\": 154, \"state\": 469, \"state_multiplier\": 0.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1841, \"fields\": {\"candidate\": 154, \"state\": 470, \"state_multiplier\": 0.07}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1842, \"fields\": {\"candidate\": 154, \"state\": 471, \"state_multiplier\": 0.09}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1843, \"fields\": {\"candidate\": 154, \"state\": 472, \"state_multiplier\": 0.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1844, \"fields\": {\"candidate\": 154, \"state\": 473, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1845, \"fields\": {\"candidate\": 154, \"state\": 474, \"state_multiplier\": 0.07}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1846, \"fields\": {\"candidate\": 154, \"state\": 475, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1847, \"fields\": {\"candidate\": 154, \"state\": 476, \"state_multiplier\": 0.04}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1848, \"fields\": {\"candidate\": 154, \"state\": 477, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1849, \"fields\": {\"candidate\": 154, \"state\": 478, \"state_multiplier\": 0.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1850, \"fields\": {\"candidate\": 154, \"state\": 479, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1851, \"fields\": {\"candidate\": 154, \"state\": 480, \"state_multiplier\": 0.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1852, \"fields\": {\"candidate\": 154, \"state\": 481, \"state_multiplier\": 0.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1853, \"fields\": {\"candidate\": 154, \"state\": 482, \"state_multiplier\": 0.08}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1854, \"fields\": {\"candidate\": 154, \"state\": 483, \"state_multiplier\": 0.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1855, \"fields\": {\"candidate\": 154, \"state\": 484, \"state_multiplier\": 0.11}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1856, \"fields\": {\"candidate\": 154, \"state\": 485, \"state_multiplier\": 0.04}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1857, \"fields\": {\"candidate\": 154, \"state\": 486, \"state_multiplier\": 0.11}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1858, \"fields\": {\"candidate\": 154, \"state\": 487, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1859, \"fields\": {\"candidate\": 154, \"state\": 488, \"state_multiplier\": 0.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1860, \"fields\": {\"candidate\": 154, \"state\": 489, \"state_multiplier\": 0.09}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1861, \"fields\": {\"candidate\": 154, \"state\": 490, \"state_multiplier\": 0.04}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1862, \"fields\": {\"candidate\": 154, \"state\": 491, \"state_multiplier\": 0.08}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1863, \"fields\": {\"candidate\": 154, \"state\": 492, \"state_multiplier\": 0.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1864, \"fields\": {\"candidate\": 154, \"state\": 493, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1865, \"fields\": {\"candidate\": 154, \"state\": 494, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1866, \"fields\": {\"candidate\": 154, \"state\": 495, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1867, \"fields\": {\"candidate\": 154, \"state\": 496, \"state_multiplier\": 0.14}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1868, \"fields\": {\"candidate\": 154, \"state\": 497, \"state_multiplier\": 0.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1869, \"fields\": {\"candidate\": 154, \"state\": 498, \"state_multiplier\": 0.22}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1870, \"fields\": {\"candidate\": 154, \"state\": 499, \"state_multiplier\": 0.08}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1871, \"fields\": {\"candidate\": 154, \"state\": 500, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1872, \"fields\": {\"candidate\": 154, \"state\": 501, \"state_multiplier\": 0.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1873, \"fields\": {\"candidate\": 154, \"state\": 502, \"state_multiplier\": 0.13}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1874, \"fields\": {\"candidate\": 154, \"state\": 503, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1875, \"fields\": {\"candidate\": 154, \"state\": 504, \"state_multiplier\": 0.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1876, \"fields\": {\"candidate\": 154, \"state\": 505, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1877, \"fields\": {\"candidate\": 154, \"state\": 506, \"state_multiplier\": 0.11}},{\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1878, \"fields\": {\"candidate\": 155, \"state\": 456, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1879, \"fields\": {\"candidate\": 155, \"state\": 457, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1880, \"fields\": {\"candidate\": 155, \"state\": 458, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1881, \"fields\": {\"candidate\": 155, \"state\": 459, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1882, \"fields\": {\"candidate\": 155, \"state\": 460, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1883, \"fields\": {\"candidate\": 155, \"state\": 461, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1884, \"fields\": {\"candidate\": 155, \"state\": 462, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1885, \"fields\": {\"candidate\": 155, \"state\": 463, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1886, \"fields\": {\"candidate\": 155, \"state\": 464, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1887, \"fields\": {\"candidate\": 155, \"state\": 465, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1888, \"fields\": {\"candidate\": 155, \"state\": 466, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1889, \"fields\": {\"candidate\": 155, \"state\": 467, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1890, \"fields\": {\"candidate\": 155, \"state\": 468, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1891, \"fields\": {\"candidate\": 155, \"state\": 469, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1892, \"fields\": {\"candidate\": 155, \"state\": 470, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1893, \"fields\": {\"candidate\": 155, \"state\": 471, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1894, \"fields\": {\"candidate\": 155, \"state\": 472, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1895, \"fields\": {\"candidate\": 155, \"state\": 473, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1896, \"fields\": {\"candidate\": 155, \"state\": 474, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1897, \"fields\": {\"candidate\": 155, \"state\": 475, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1898, \"fields\": {\"candidate\": 155, \"state\": 476, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1899, \"fields\": {\"candidate\": 155, \"state\": 477, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1900, \"fields\": {\"candidate\": 155, \"state\": 478, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1901, \"fields\": {\"candidate\": 155, \"state\": 479, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1902, \"fields\": {\"candidate\": 155, \"state\": 480, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1903, \"fields\": {\"candidate\": 155, \"state\": 481, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1904, \"fields\": {\"candidate\": 155, \"state\": 482, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1905, \"fields\": {\"candidate\": 155, \"state\": 483, \"state_multiplier\": 0.06}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1906, \"fields\": {\"candidate\": 155, \"state\": 484, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1907, \"fields\": {\"candidate\": 155, \"state\": 485, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1908, \"fields\": {\"candidate\": 155, \"state\": 486, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1909, \"fields\": {\"candidate\": 155, \"state\": 487, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1910, \"fields\": {\"candidate\": 155, \"state\": 488, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1911, \"fields\": {\"candidate\": 155, \"state\": 489, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1912, \"fields\": {\"candidate\": 155, \"state\": 490, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1913, \"fields\": {\"candidate\": 155, \"state\": 491, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1914, \"fields\": {\"candidate\": 155, \"state\": 492, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1915, \"fields\": {\"candidate\": 155, \"state\": 493, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1916, \"fields\": {\"candidate\": 155, \"state\": 494, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1917, \"fields\": {\"candidate\": 155, \"state\": 495, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1918, \"fields\": {\"candidate\": 155, \"state\": 496, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1919, \"fields\": {\"candidate\": 155, \"state\": 497, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1920, \"fields\": {\"candidate\": 155, \"state\": 498, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1921, \"fields\": {\"candidate\": 155, \"state\": 499, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1922, \"fields\": {\"candidate\": 155, \"state\": 500, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1923, \"fields\": {\"candidate\": 155, \"state\": 501, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1924, \"fields\": {\"candidate\": 155, \"state\": 502, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1925, \"fields\": {\"candidate\": 155, \"state\": 503, \"state_multiplier\": 0.13}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1926, \"fields\": {\"candidate\": 155, \"state\": 504, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1927, \"fields\": {\"candidate\": 155, \"state\": 505, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1928, \"fields\": {\"candidate\": 155, \"state\": 506, \"state_multiplier\": 0.03}},{\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1776, \"fields\": {\"candidate\": 153, \"state\": 456, \"state_multiplier\": 1.45}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1777, \"fields\": {\"candidate\": 153, \"state\": 457, \"state_multiplier\": 1.3}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1778, \"fields\": {\"candidate\": 153, \"state\": 458, \"state_multiplier\": 1.9}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1779, \"fields\": {\"candidate\": 153, \"state\": 459, \"state_multiplier\": 1.4}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1780, \"fields\": {\"candidate\": 153, \"state\": 460, \"state_multiplier\": 1.2}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1781, \"fields\": {\"candidate\": 153, \"state\": 461, \"state_multiplier\": 1.7}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1782, \"fields\": {\"candidate\": 153, \"state\": 462, \"state_multiplier\": 1.12}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1783, \"fields\": {\"candidate\": 153, \"state\": 463, \"state_multiplier\": 1.3}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1784, \"fields\": {\"candidate\": 153, \"state\": 464, \"state_multiplier\": 1.65}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1785, \"fields\": {\"candidate\": 153, \"state\": 465, \"state_multiplier\": 1.7}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1786, \"fields\": {\"candidate\": 153, \"state\": 466, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1787, \"fields\": {\"candidate\": 153, \"state\": 467, \"state_multiplier\": 1.63}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1788, \"fields\": {\"candidate\": 153, \"state\": 468, \"state_multiplier\": 1.06}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1789, \"fields\": {\"candidate\": 153, \"state\": 469, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1790, \"fields\": {\"candidate\": 153, \"state\": 470, \"state_multiplier\": 1.35}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1791, \"fields\": {\"candidate\": 153, \"state\": 471, \"state_multiplier\": 1.44}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1792, \"fields\": {\"candidate\": 153, \"state\": 472, \"state_multiplier\": 1.28}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1793, \"fields\": {\"candidate\": 153, \"state\": 473, \"state_multiplier\": 1.4}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1794, \"fields\": {\"candidate\": 153, \"state\": 474, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1795, \"fields\": {\"candidate\": 153, \"state\": 475, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1796, \"fields\": {\"candidate\": 153, \"state\": 476, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1797, \"fields\": {\"candidate\": 153, \"state\": 477, \"state_multiplier\": 1.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1798, \"fields\": {\"candidate\": 153, \"state\": 478, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1799, \"fields\": {\"candidate\": 153, \"state\": 479, \"state_multiplier\": 1.5}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1800, \"fields\": {\"candidate\": 153, \"state\": 480, \"state_multiplier\": 1.15}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1801, \"fields\": {\"candidate\": 153, \"state\": 481, \"state_multiplier\": 1.45}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1802, \"fields\": {\"candidate\": 153, \"state\": 482, \"state_multiplier\": 1.35}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1803, \"fields\": {\"candidate\": 153, \"state\": 483, \"state_multiplier\": 1.4}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1804, \"fields\": {\"candidate\": 153, \"state\": 484, \"state_multiplier\": 1.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1805, \"fields\": {\"candidate\": 153, \"state\": 485, \"state_multiplier\": 1.28}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1806, \"fields\": {\"candidate\": 153, \"state\": 486, \"state_multiplier\": 1.08}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1807, \"fields\": {\"candidate\": 153, \"state\": 487, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1808, \"fields\": {\"candidate\": 153, \"state\": 488, \"state_multiplier\": 1.28}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1809, \"fields\": {\"candidate\": 153, \"state\": 489, \"state_multiplier\": 1.45}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1810, \"fields\": {\"candidate\": 153, \"state\": 490, \"state_multiplier\": 1.2}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1811, \"fields\": {\"candidate\": 153, \"state\": 491, \"state_multiplier\": 1.37}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1812, \"fields\": {\"candidate\": 153, \"state\": 492, \"state_multiplier\": 1.1}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1813, \"fields\": {\"candidate\": 153, \"state\": 493, \"state_multiplier\": 1.05}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1814, \"fields\": {\"candidate\": 153, \"state\": 494, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1815, \"fields\": {\"candidate\": 153, \"state\": 495, \"state_multiplier\": 1.75}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1816, \"fields\": {\"candidate\": 153, \"state\": 496, \"state_multiplier\": 1.4}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1817, \"fields\": {\"candidate\": 153, \"state\": 497, \"state_multiplier\": 1.45}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1818, \"fields\": {\"candidate\": 153, \"state\": 498, \"state_multiplier\": 1.7}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1819, \"fields\": {\"candidate\": 153, \"state\": 499, \"state_multiplier\": 2.5}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1820, \"fields\": {\"candidate\": 153, \"state\": 500, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1821, \"fields\": {\"candidate\": 153, \"state\": 501, \"state_multiplier\": 1.55}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1822, \"fields\": {\"candidate\": 153, \"state\": 502, \"state_multiplier\": 1.0}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1823, \"fields\": {\"candidate\": 153, \"state\": 503, \"state_multiplier\": 2.3}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1824, \"fields\": {\"candidate\": 153, \"state\": 504, \"state_multiplier\": 1.4}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1825, \"fields\": {\"candidate\": 153, \"state\": 505, \"state_multiplier\": 1.04}}, {\"model\": \"campaign_trail.candidate_state_multiplier\", \"pk\": 1826, \"fields\": {\"candidate\": 153, \"state\": 506, \"state_multiplier\": 1.6}}]");

// 5088

campaignTrail_temp.answer_score_global_json = JSON.parse("[{\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2213, \"fields\": {\"answer\": 4511, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2214, \"fields\": {\"answer\": 4511, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2215, \"fields\": {\"answer\": 4512, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2216, \"fields\": {\"answer\": 4512, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2217, \"fields\": {\"answer\": 4513, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2218, \"fields\": {\"answer\": 4513, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2219, \"fields\": {\"answer\": 4514, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2221, \"fields\": {\"answer\": 4514, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2222, \"fields\": {\"answer\": 5022, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2223, \"fields\": {\"answer\": 5022, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2224, \"fields\": {\"answer\": 5023, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2225, \"fields\": {\"answer\": 5023, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2226, \"fields\": {\"answer\": 5024, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2227, \"fields\": {\"answer\": 5024, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2228, \"fields\": {\"answer\": 5025, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2229, \"fields\": {\"answer\": 5025, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2232, \"fields\": {\"answer\": 5015, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2238, \"fields\": {\"answer\": 5015, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2239, \"fields\": {\"answer\": 5015, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.75}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2297, \"fields\": {\"answer\": 5015, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.3}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2298, \"fields\": {\"answer\": 5016, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2299, \"fields\": {\"answer\": 5016, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2300, \"fields\": {\"answer\": 5016, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.75}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2301, \"fields\": {\"answer\": 5016, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.3}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2302, \"fields\": {\"answer\": 5017, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2309, \"fields\": {\"answer\": 5017, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2310, \"fields\": {\"answer\": 5017, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.75}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2311, \"fields\": {\"answer\": 5017, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.3}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2313, \"fields\": {\"answer\": 5018, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2314, \"fields\": {\"answer\": 5018, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2315, \"fields\": {\"answer\": 5018, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.75}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2316, \"fields\": {\"answer\": 5018, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.3}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2319, \"fields\": {\"answer\": 4405, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2320, \"fields\": {\"answer\": 4405, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2321, \"fields\": {\"answer\": 4406, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2322, \"fields\": {\"answer\": 4406, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2323, \"fields\": {\"answer\": 5010, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2326, \"fields\": {\"answer\": 5010, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5010, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2327, \"fields\": {\"answer\": 5011, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.014}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2328, \"fields\": {\"answer\": 5011, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2329, \"fields\": {\"answer\": 4366, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2330, \"fields\": {\"answer\": 4367, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2331, \"fields\": {\"answer\": 4368, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2332, \"fields\": {\"answer\": 4369, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2333, \"fields\": {\"answer\": 4370, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2335, \"fields\": {\"answer\": 4371, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2352, \"fields\": {\"answer\": 4372, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2353, \"fields\": {\"answer\": 4402, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2354, \"fields\": {\"answer\": 4403, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2356, \"fields\": {\"answer\": 5000, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2357, \"fields\": {\"answer\": 4373, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2358, \"fields\": {\"answer\": 4374, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4375, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4523, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4524, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4382, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4382, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4382, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4383, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4383, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4383, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4384, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4384, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4384, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5001, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5001, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5001, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4388, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4389, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4389, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4390, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4390, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5002, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5002, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4515, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4515, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4516, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4516, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4516, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4517, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4517, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4517, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4395, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4395, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4395, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4396, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4396, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5012, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5012, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5012, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4385, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4385, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4386, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4386, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4387, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4387, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4501, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4501, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4501, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4502, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.013}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4502, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4503, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4503, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.016}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4481, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4482, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4483, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4483, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4483, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4489, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4489, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4490, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4490, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4491, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.022}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4491, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4506, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4507, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5013, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4495, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.013}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4495, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4495, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4495, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4496, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4496, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4496, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4496, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4497, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4497, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4497, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4497, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4379, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4379, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.07}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4380, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4380, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.07}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4381, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.013}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4381, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 4381, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.07}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5014, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5014, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.07}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5019, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5019, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5020, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5020, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5021, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5021, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5155, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.013}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5155, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5155, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5155, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5156, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.013}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5156, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5156, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5156, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5157, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.015}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5157, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5157, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5157, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5026, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.022}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5026, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5027, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5027, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5028, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5028, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5028, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5029, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5030, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5030, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5030, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": -0.09}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5151, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5151, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5152, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5153, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5154, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5154, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5003, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5080, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5081, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5081, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5004, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5082, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5083, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5005, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5005, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5084, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5085, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5006, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5086, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5087, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5007, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5096, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5097, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5098, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5098, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5099, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5100, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5101, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5102, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5103, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5104, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5105, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5106, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5107, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5108, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5109, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5109, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5110, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5111, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5111, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5112, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5113, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5114, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5115, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5116, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5117, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5118, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5119, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5120, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5121, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5122, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5123, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5124, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.017}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5125, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5037, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5037, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5038, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5038, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5039, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5039, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5040, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5040, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5045, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5045, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5045, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5046, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5046, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5047, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5047, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5064, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5064, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5065, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5065, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5066, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5066, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5067, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5067, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5068, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5069, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5069, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5070, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5070, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5070, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5071, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5071, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5072, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5072, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.013}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5073, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5073, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5088, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5088, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5089, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5089, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5089, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5090, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5090, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5090, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5091, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5091, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5091, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5048, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5048, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5048, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5049, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5049, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5049, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5050, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5050, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.011}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5050, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5061, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5061, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5061, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5062, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5062, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5063, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5063, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5063, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5092, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5092, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5092, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5093, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5093, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5093, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.09}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5094, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5094, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5094, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5095, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5095, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5095, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5074, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.012}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5074, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5074, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.25}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5075, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5075, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.015}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5075, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5076, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5076, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5076, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5041, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5041, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5041, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5042, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5042, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5042, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5043, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.009}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5043, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5043, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5044, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5044, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.007}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5044, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5051, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5051, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5052, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5052, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5053, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5053, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5053, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5054, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.006}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5054, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5055, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5055, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5056, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5056, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5057, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5057, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5057, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5058, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5058, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.008}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5059, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5059, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5059, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5060, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5077, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.003}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5077, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.015}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5078, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.002}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5078, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5078, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": -0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5079, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.004}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5079, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.015}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5126, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5127, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5128, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5129, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5130, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5131, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5132, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5133, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5134, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5135, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5136, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5136, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5137, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5137, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5138, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5138, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.1}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5139, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5139, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5140, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5140, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5141, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": -0.06}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5141, \"candidate\": 152, \"affected_candidate\": 154, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5142, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5142, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5142, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5143, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5143, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5143, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5144, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5144, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5144, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5145, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5145, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5145, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5146, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5146, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5146, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5147, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5147, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5147, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5148, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5148, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5148, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5149, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5149, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5149, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5150, \"candidate\": 152, \"affected_candidate\": 152, \"global_multiplier\": 0.005}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5150, \"candidate\": 152, \"affected_candidate\": 153, \"global_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_global\", \"pk\": 2363, \"fields\": {\"answer\": 5150, \"candidate\": 152, \"affected_candidate\": 155, \"global_multiplier\": 0.08}}]");

campaignTrail_temp.answer_score_issue_json = JSON.parse("[{\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1821, \"fields\": {\"answer\": 4367, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1822, \"fields\": {\"answer\": 4367, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1823, \"fields\": {\"answer\": 4367, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1824, \"fields\": {\"answer\": 4369, \"issue\": 58, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1825, \"fields\": {\"answer\": 4369, \"issue\": 61, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1826, \"fields\": {\"answer\": 4371, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1828, \"fields\": {\"answer\": 4372, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1829, \"fields\": {\"answer\": 4372, \"issue\": 59, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1830, \"fields\": {\"answer\": 4402, \"issue\": 58, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1831, \"fields\": {\"answer\": 4402, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1876, \"fields\": {\"answer\": 4402, \"issue\": 61, \"issue_score\": 0.0, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1877, \"fields\": {\"answer\": 4403, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1878, \"fields\": {\"answer\": 5000, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1884, \"fields\": {\"answer\": 4523, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1885, \"fields\": {\"answer\": 4524, \"issue\": 57, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1886, \"fields\": {\"answer\": 4524, \"issue\": 60, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1890, \"fields\": {\"answer\": 4382, \"issue\": 57, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1891, \"fields\": {\"answer\": 4382, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1894, \"fields\": {\"answer\": 4382, \"issue\": 61, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1895, \"fields\": {\"answer\": 4383, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1896, \"fields\": {\"answer\": 4384, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1897, \"fields\": {\"answer\": 4384, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1898, \"fields\": {\"answer\": 5001, \"issue\": 57, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1900, \"fields\": {\"answer\": 4388, \"issue\": 57, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4388, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4388, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4389, \"issue\": 57, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4389, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4389, \"issue\": 61, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4390, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4390, \"issue\": 59, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4390, \"issue\": 61, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5010, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4515, \"issue\": 60, \"issue_score\": 0.0, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4516, \"issue\": 60, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4517, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4517, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4395, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4395, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4396, \"issue\": 58, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5012, \"issue\": 58, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4385, \"issue\": 57, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4385, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4386, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4386, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4387, \"issue\": 58, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4501, \"issue\": 58, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4501, \"issue\": 59, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4502, \"issue\": 59, \"issue_score\": 0.0, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4503, \"issue\": 59, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4481, \"issue\": 60, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4482, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4483, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4483, \"issue\": 60, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4483, \"issue\": 61, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4489, \"issue\": 61, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4490, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4490, \"issue\": 61, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4491, \"issue\": 58, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4491, \"issue\": 61, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4506, \"issue\": 58, \"issue_score\": -0.1, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4506, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4507, \"issue\": 58, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4507, \"issue\": 60, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5013, \"issue\": 59, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4495, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4496, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4496, \"issue\": 60, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4497, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4497, \"issue\": 58, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4497, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4379, \"issue\": 59, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4379, \"issue\": 60, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4380, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4380, \"issue\": 59, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 4381, \"issue\": 58, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5014, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5014, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5014, \"issue\": 61, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5019, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5019, \"issue\": 59, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5019, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5020, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5021, \"issue\": 60, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5034, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5035, \"issue\": 59, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5035, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5036, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5026, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5026, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5027, \"issue\": 57, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5027, \"issue\": 58, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5028, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5028, \"issue\": 58, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5028, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5029, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5030, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5030, \"issue\": 58, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5151, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5151, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5151, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5152, \"issue\": 59, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5152, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5153, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5154, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5154, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5003, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5003, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5080, \"issue\": 59, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5080, \"issue\": 60, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5080, \"issue\": 61, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5081, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5096, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5097, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5097, \"issue\": 59, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5097, \"issue\": 61, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5098, \"issue\": 59, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5111, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5111, \"issue\": 58, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5111, \"issue\": 60, \"issue_score\": -0.7, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5112, \"issue\": 57, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5112, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5113, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5004, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5082, \"issue\": 60, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5083, \"issue\": 57, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5083, \"issue\": 60, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5099, \"issue\": 60, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5100, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5101, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5101, \"issue\": 60, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5114, \"issue\": 61, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5115, \"issue\": 61, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5116, \"issue\": 61, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5005, \"issue\": 58, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5005, \"issue\": 60, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5084, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5084, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5085, \"issue\": 57, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5102, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5103, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5103, \"issue\": 60, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5104, \"issue\": 57, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5117, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5118, \"issue\": 60, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5119, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5006, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5006, \"issue\": 61, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5086, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5086, \"issue\": 60, \"issue_score\": -0.3, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5086, \"issue\": 61, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5087, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5105, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5105, \"issue\": 60, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5106, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5107, \"issue\": 57, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5120, \"issue\": 60, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5121, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5122, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5007, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5108, \"issue\": 61, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5109, \"issue\": 59, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5109, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5110, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5123, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5124, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5125, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5126, \"issue\": 57, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5126, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5127, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5128, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5130, \"issue\": 58, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5130, \"issue\": 60, \"issue_score\": -0.2, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5130, \"issue\": 61, \"issue_score\": -0.4, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5131, \"issue\": 57, \"issue_score\": -0.6, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5136, \"issue\": 57, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5137, \"issue\": 57, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5138, \"issue\": 57, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5139, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5140, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5141, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 2.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5142, \"issue\": 59, \"issue_score\": -0.6, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5143, \"issue\": 59, \"issue_score\": -0.8, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5144, \"issue\": 57, \"issue_score\": -0.4, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5144, \"issue\": 59, \"issue_score\": -0.6, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5145, \"issue\": 57, \"issue_score\": -0.2, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5145, \"issue\": 58, \"issue_score\": 0.0, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5146, \"issue\": 58, \"issue_score\": -0.5, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5147, \"issue\": 58, \"issue_score\": 0.0, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5148, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5149, \"issue\": 60, \"issue_score\": -0.5, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5150, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5155, \"issue\": 60, \"issue_score\": -0.6, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5156, \"issue\": 59, \"issue_score\": -0.5, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5156, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 5.0}}, {\"model\": \"campaign_trail.answer_score_issue\", \"pk\": 1901, \"fields\": {\"answer\": 5157, \"issue\": 60, \"issue_score\": -0.8, \"issue_importance\": 5.0}}]");

campaignTrail_temp.answer_score_state_json = JSON.parse("[{\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15355, \"fields\": {\"answer\": 4366, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15356, \"fields\": {\"answer\": 4367, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15357, \"fields\": {\"answer\": 4367, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15358, \"fields\": {\"answer\": 4367, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15359, \"fields\": {\"answer\": 4367, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15360, \"fields\": {\"answer\": 4367, \"state\": 502, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15361, \"fields\": {\"answer\": 4368, \"state\": 472, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15362, \"fields\": {\"answer\": 4368, \"state\": 475, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15363, \"fields\": {\"answer\": 4368, \"state\": 476, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15364, \"fields\": {\"answer\": 4368, \"state\": 502, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15365, \"fields\": {\"answer\": 4369, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15366, \"fields\": {\"answer\": 4369, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15367, \"fields\": {\"answer\": 4369, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15368, \"fields\": {\"answer\": 4369, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15369, \"fields\": {\"answer\": 4369, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15370, \"fields\": {\"answer\": 4369, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15371, \"fields\": {\"answer\": 4370, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15372, \"fields\": {\"answer\": 4370, \"state\": 457, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15373, \"fields\": {\"answer\": 4370, \"state\": 478, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15374, \"fields\": {\"answer\": 4370, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15375, \"fields\": {\"answer\": 4370, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15376, \"fields\": {\"answer\": 4370, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15377, \"fields\": {\"answer\": 4371, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15378, \"fields\": {\"answer\": 4371, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15379, \"fields\": {\"answer\": 4371, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15380, \"fields\": {\"answer\": 4372, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15381, \"fields\": {\"answer\": 4372, \"state\": 500, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15382, \"fields\": {\"answer\": 4372, \"state\": 463, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15383, \"fields\": {\"answer\": 4372, \"state\": 478, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15384, \"fields\": {\"answer\": 4372, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15385, \"fields\": {\"answer\": 4372, \"state\": 492, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15386, \"fields\": {\"answer\": 4402, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15387, \"fields\": {\"answer\": 4402, \"state\": 466, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15388, \"fields\": {\"answer\": 4402, \"state\": 489, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15389, \"fields\": {\"answer\": 4402, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15390, \"fields\": {\"answer\": 4403, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15391, \"fields\": {\"answer\": 5000, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15392, \"fields\": {\"answer\": 5000, \"state\": 466, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15393, \"fields\": {\"answer\": 5000, \"state\": 502, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15394, \"fields\": {\"answer\": 4373, \"state\": 463, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15395, \"fields\": {\"answer\": 4373, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15396, \"fields\": {\"answer\": 4374, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15439, \"fields\": {\"answer\": 4374, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15440, \"fields\": {\"answer\": 4382, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15441, \"fields\": {\"answer\": 4383, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15442, \"fields\": {\"answer\": 4384, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15443, \"fields\": {\"answer\": 5001, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15444, \"fields\": {\"answer\": 5001, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15445, \"fields\": {\"answer\": 4405, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15446, \"fields\": {\"answer\": 4405, \"state\": 485, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15447, \"fields\": {\"answer\": 4405, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15448, \"fields\": {\"answer\": 4405, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15449, \"fields\": {\"answer\": 4406, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15450, \"fields\": {\"answer\": 4406, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15451, \"fields\": {\"answer\": 4406, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15452, \"fields\": {\"answer\": 4406, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15467, \"fields\": {\"answer\": 4406, \"state\": 505, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15468, \"fields\": {\"answer\": 4406, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15469, \"fields\": {\"answer\": 5011, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15470, \"fields\": {\"answer\": 4395, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15471, \"fields\": {\"answer\": 4395, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15472, \"fields\": {\"answer\": 4395, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15473, \"fields\": {\"answer\": 4395, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15474, \"fields\": {\"answer\": 4395, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15475, \"fields\": {\"answer\": 4395, \"state\": 489, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15476, \"fields\": {\"answer\": 4395, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15477, \"fields\": {\"answer\": 4395, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15478, \"fields\": {\"answer\": 4395, \"state\": 506, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15479, \"fields\": {\"answer\": 4396, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15480, \"fields\": {\"answer\": 4396, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15481, \"fields\": {\"answer\": 4396, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15482, \"fields\": {\"answer\": 4396, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15483, \"fields\": {\"answer\": 4385, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15484, \"fields\": {\"answer\": 4385, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15485, \"fields\": {\"answer\": 4385, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15486, \"fields\": {\"answer\": 4385, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15487, \"fields\": {\"answer\": 4385, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15488, \"fields\": {\"answer\": 4385, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15489, \"fields\": {\"answer\": 4385, \"state\": 489, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15490, \"fields\": {\"answer\": 4385, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15491, \"fields\": {\"answer\": 4385, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15492, \"fields\": {\"answer\": 4385, \"state\": 506, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15483, \"fields\": {\"answer\": 4387, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15484, \"fields\": {\"answer\": 4387, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15485, \"fields\": {\"answer\": 4387, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15486, \"fields\": {\"answer\": 4387, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15487, \"fields\": {\"answer\": 4387, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15488, \"fields\": {\"answer\": 4387, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15489, \"fields\": {\"answer\": 4387, \"state\": 489, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15490, \"fields\": {\"answer\": 4387, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15491, \"fields\": {\"answer\": 4387, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15492, \"fields\": {\"answer\": 4387, \"state\": 506, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15493, \"fields\": {\"answer\": 4481, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4482, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4483, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 499, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 506, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4489, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4490, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4490, \"state\": 475, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4490, \"state\": 463, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4490, \"state\": 503, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4491, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4491, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4491, \"state\": 484, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4511, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4511, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4511, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4511, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 472, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 468, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 469, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 505, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4512, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4513, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4513, \"state\": 502, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4513, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4513, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4513, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4514, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4506, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4507, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5013, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 474, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 485, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 463, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 4496, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5014, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5022, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5022, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5022, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5022, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5022, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5023, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5023, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5023, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5023, \"state\": 486, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5024, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5024, \"state\": 492, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5024, \"state\": 502, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5024, \"state\": 485, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5024, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5025, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5025, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5025, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5025, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5025, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5025, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 489, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 506, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5027, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5015, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5015, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5015, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5015, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5015, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5015, \"state\": 505, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5015, \"state\": 468, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5016, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5016, \"state\": 492, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5016, \"state\": 502, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5016, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5016, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5016, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5016, \"state\": 486, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5017, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5017, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5017, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5017, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5017, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5017, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5018, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5003, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5080, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5081, \"state\": 467, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5004, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5004, \"state\": 469, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5082, \"state\": 469, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5083, \"state\": 469, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5005, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5084, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5084, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5085, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5085, \"state\": 463, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5085, \"state\": 485, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5085, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5085, \"state\": 474, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5006, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5006, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5086, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5086, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5087, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5087, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5007, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5104, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5107, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.01}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5142, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5143, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 468, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5144, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5145, \"state\": 484, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5146, \"state\": 484, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 505, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 478, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 468, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5147, \"state\": 484, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5148, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5149, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 495, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.05}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 468, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 505, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 478, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 487, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5150, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5126, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5129, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5129, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5130, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5130, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5131, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5131, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5132, \"state\": 506, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5132, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5132, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5132, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5133, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5133, \"state\": 492, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5133, \"state\": 502, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5133, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5133, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5133, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5133, \"state\": 486, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5134, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5134, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5134, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5134, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5134, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5134, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5135, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5135, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5135, \"state\": 505, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5135, \"state\": 478, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5135, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5135, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 152, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5137, \"state\": 462, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5138, \"state\": 478, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5138, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5138, \"state\": 500, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 489, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 470, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 478, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5039, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5095, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5095, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5095, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5095, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 472, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5040, \"state\": 484, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5064, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5064, \"state\": 472, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5064, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5064, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5064, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5064, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5070, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5069, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5069, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5069, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5069, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5069, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5069, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5090, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5090, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5090, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5090, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5090, \"state\": 505, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5090, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 501, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 479, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 456, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 465, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5089, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 486, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 499, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.04}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 481, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 496, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 482, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 471, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5048, \"state\": 491, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5050, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 486, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 457, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5043, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": -0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5044, \"state\": 457, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5041, \"state\": 457, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5042, \"state\": 457, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.03}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5051, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5052, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5053, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5057, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5057, \"state\": 473, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5057, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5057, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5057, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5057, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 458, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 460, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 483, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 461, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 486, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 498, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 459, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 480, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 477, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 490, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 504, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 493, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 497, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 488, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}, {\"model\": \"campaign_trail.answer_score_state\", \"pk\": 15494, \"fields\": {\"answer\": 5077, \"state\": 464, \"candidate\": 152, \"affected_candidate\": 153, \"state_multiplier\": 0.02}}]");

campaignTrail_temp.answer_feedback_json = JSON.parse("[{\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1973, \"fields\": {\"answer\": 4366, \"candidate\": 152, \"answer_feedback\": \"We barely squeaked by in South Carolina, but I'm hearing we're coasting by on Super Tuesday states. Not a bad day isn't it?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1855, \"fields\": {\"answer\": 4367, \"candidate\": 152, \"answer_feedback\": \"I see what you're thinking, but the results from Super Tuesday were a bit lacking. Kemp and DuPont aren't doing us any favors. Let's consider turning down the temperature alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1856, \"fields\": {\"answer\": 4368, \"candidate\": 152, \"answer_feedback\": \"We're straining our capacity. Super Tuesday was an alright night, but the results were suboptimal based on expectations. No no I didn't mean li– forget I said anything.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1857, \"fields\": {\"answer\": 4369, \"candidate\": 152, \"answer_feedback\": \"I know you're getting tired of all the professionalism, but it's worth it alright? Talk figures, tangible concepts, the works. We'll peel those Reagan Democrats no doubt.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1858, \"fields\": {\"answer\": 4370, \"candidate\": 152, \"answer_feedback\": \"Of course, of course. We still need to show we're to be taken seriously, playing with our thumbs is not beating claims of vanity. No. No no no, that's not what I meant!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1859, \"fields\": {\"answer\": 4371, \"candidate\": 152, \"answer_feedback\": \"I get where you're coming from, but we need to be grounded. Bush's clinching Pennsylvania, Dole Minnesota. We're losing ground, perhaps it's up to the delegate math.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1860, \"fields\": {\"answer\": 4372, \"candidate\": 152, \"answer_feedback\": \"This is exactly what I'm suggesting! We're going to show off the program. The tax rates, the exact prescriptions to address crime. Perhaps put in something with the defict? I'll get it all situated, don't worry.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1861, \"fields\": {\"answer\": 4402, \"candidate\": 152, \"answer_feedback\": \"You're heated, I get it. All this mudslinging certainly can't be good going into the convention in Louisiana. I'll just... clear the record for the press.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1862, \"fields\": {\"answer\": 4403, \"candidate\": 152, \"answer_feedback\": \"I'm getting word from California that you snagged it. This is huge! Sure, the math doesn't show much of a change from before but it'll give us momentum.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1866, \"fields\": {\"answer\": 5000, \"candidate\": 152, \"answer_feedback\": \"The states went about how I thought they would've gone. Our momentum is a bit deflated though, Dole seems to be coming out the proportional victor from these contests.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1867, \"fields\": {\"answer\": 4373, \"candidate\": 152, \"answer_feedback\": \"Good news. The Kemp and DuPont leaders are hearing us out and won't budge until another ballot. Bad news. I'm hearing musings of a potential Howard Baker compromise candidacy.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1868, \"fields\": {\"answer\": 4374, \"candidate\": 152, \"answer_feedback\": \"Their leaders aren't approaching us. We're not losing support, yet not gaining ground otherwise.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1870, \"fields\": {\"answer\": 4375, \"candidate\": 152, \"answer_feedback\": \"Some Bush delegates have switched their support from the Vice President. We're at a striking distance, but I don't know if the math is there for us.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1871, \"fields\": {\"answer\": 4523, \"candidate\": 152, \"answer_feedback\": \"The committee relented, they'll even let in those that were shown the door. I had to promise them you'll concede on a few points of the platform. You don't like it, but it'll be the only way they accept you.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1872, \"fields\": {\"answer\": 4524, \"candidate\": 152, \"answer_feedback\": \"The committee, the whole convention frankly, just wants this to end. The balloting is tiring everyone out. I'll see if I can get some lukewarm Bush people to end this. They won't be happy, but it'll be one last ballot.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1873, \"fields\": {\"answer\": 4382, \"candidate\": 152, \"answer_feedback\": \"This'll certainly make skeptical Republicans perk up on our campaign. Though I suspect our supporters wanted something more fiery. Can't win everyone I suppose.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1874, \"fields\": {\"answer\": 4383, \"candidate\": 152, \"answer_feedback\": \"Our delegation loved it, clapping it up and hollering. Everyone else? Just plain confused. I think it's best if you were less in the abstract and more into specifics.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1879, \"fields\": {\"answer\": 4384, \"candidate\": 152, \"answer_feedback\": \"This is definitely the defining moment of the entire convention. Everyone was in awe at your oratory, I'm sure no one's going to be doubting you after that. Though, about the recent article...\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1880, \"fields\": {\"answer\": 5001, \"candidate\": 152, \"answer_feedback\": \"What a good turn. I think I saw some of Bush's guys hide a smirk. If we keep this up, the White House is an afterthought!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1886, \"fields\": {\"answer\": 4388, \"candidate\": 152, \"answer_feedback\": \"Exactly right. We need to broaden the party tent and you're just the candidate to do so.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1887, \"fields\": {\"answer\": 4389, \"candidate\": 152, \"answer_feedback\": \"I've hit a couple of snags, they're asking for a lot of concessions. Appointments, legislation, everything you've stated you won't budge on. I'll try and see if we can come to an understanding.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1889, \"fields\": {\"answer\": 4390, \"candidate\": 152, \"answer_feedback\": \"Astute observation. Although I'll caution going so biting this early into the campaign season. We need to build up your profile and these columns on the press aren't painting a fond picture.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1948, \"fields\": {\"answer\": 5002, \"candidate\": 152, \"answer_feedback\": \"I'll see about putting up our previous infomercials back up in key markets. Though I expect Democrats to just drag your name across the mud on the airwaves.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1949, \"fields\": {\"answer\": 4405, \"candidate\": 152, \"answer_feedback\": \"I'm sorry. I didn't clear everything beforehand, now we got a notice from New Order regarding using Blue Monday. I'll be more stringent on what our volunteers play next time. In better news, I've gotten hold of a couple of Bush's guys.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1950, \"fields\": {\"answer\": 4406, \"candidate\": 152, \"answer_feedback\": \"Makes sense. Although I caution on banking on one particular group. We're aiming for a national coalition aren't we? In other news, I've gotten hold of a couple of Bush's guys.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1951, \"fields\": {\"answer\": 5010, \"candidate\": 152, \"answer_feedback\": \"They're not returning my calls. In other news, I've gotten hold of a couple of Bush's guys.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1958, \"fields\": {\"answer\": 5011, \"candidate\": 152, \"answer_feedback\": \"I understand, it's what your best at. From what the numbers say, a good chunk of people tuned in. In other news, I've gotten hold of a couple of Bush's guys.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1959, \"fields\": {\"answer\": 4386, \"candidate\": 152, \"answer_feedback\": \"Great call there! You did, after all, sign that pledge so it only makes sense to emphasize it. Democrats will speak of it's constraints, but don't listen to them.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1960, \"fields\": {\"answer\": 4387, \"candidate\": 152, \"answer_feedback\": \"I appreciate your digging in the sand, but there are certain issues that are worth not dying on hills. This is one of them. I'll have to do damage control, clarify you don't mean Social Security.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1965, \"fields\": {\"answer\": 4501, \"candidate\": 152, \"answer_feedback\": \"This is certainly resonating answer for the public. Though, I'd caution on some of your phrases. 'Urban jungle' and 'loot and pillage' just bring about unnecessary connotations is all.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1966, \"fields\": {\"answer\": 4502, \"candidate\": 152, \"answer_feedback\": \"A bit of a conciliatory tone? I don't see why that's a major problem. Though the base might be a bit deflated however. They're certainly concerned about the crime rate.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1967, \"fields\": {\"answer\": 4503, \"candidate\": 152, \"answer_feedback\": \"We're seeing a lot of coverage about the 'Revolving Door' piece. It's certainly popular, definitely with suburban communities. Though networks are asking me to clarify if the visuals of certain inmates were intentionally darkened.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1968, \"fields\": {\"answer\": 4481, \"candidate\": 152, \"answer_feedback\": \"Easier said than done, but we've combined the lists. I'll see if we can get a few of these stragglers to pitch in. I'd imagine soothing tensions with the party would've been smarter long term however.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1974, \"fields\": {\"answer\": 4482, \"candidate\": 152, \"answer_feedback\": \"The sentiment is understandable, but there's contribution limits to this. I've seen an uptick from our donors for the max of $1,000. I know your repulsed by public financing, but... okay, nevermind.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1975, \"fields\": {\"answer\": 4483, \"candidate\": 152, \"answer_feedback\": \"I may have just made a breakthrough! A couple of heads from these organizations, they're willing to dole out some expenditures for the campaign. I got some headway with insiders as well! Though they're harder to budge, but they've picked up my calls at least.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1976, \"fields\": {\"answer\": 4489, \"candidate\": 152, \"answer_feedback\": \"This is rhetoric that'll get everyone moving! Great job. Just, next time when specified please don't mention South Africa. The press are up at my neck about this. Just... I don't know. I'll try my best bringing it to Eastern Europe or South America instead.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1977, \"fields\": {\"answer\": 4490, \"candidate\": 152, \"answer_feedback\": \"Listen, I believe having all these bureaucrats creates a lot of the inefficiency we're seeing in government. Don't you think this is just too explicit? Understood, those whiz kids won't know what hit them!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1982, \"fields\": {\"answer\": 4491, \"candidate\": 152, \"answer_feedback\": \"I had to clarify that you meant your humanitarian work in the region and not arming the Contras. Not good, not good.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1983, \"fields\": {\"answer\": 4511, \"candidate\": 152, \"answer_feedback\": \"All these tabloids are talking about how we're struggling to maintain Republican strongholds. I'm sorry, but we're fighting back aren't we? Lets keep this energy up!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1984, \"fields\": {\"answer\": 4512, \"candidate\": 152, \"answer_feedback\": \"Wearing these hardhats seem tacky don't they? I'm just not used to these crowds and attention is all. Though 'Silent Brigade' does have a ring to it doesn't it? At least that's one thing these reporters got right.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1985, \"fields\": {\"answer\": 4513, \"candidate\": 152, \"answer_feedback\": \"I swear we cleared everything. The volunteers were cleared beforehand and they're playing... DEVO? Jerkin' Back 'N' Forth, Out of Sync, Whip It, Gut Feeling? Kids these days...\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1986, \"fields\": {\"answer\": 4515, \"candidate\": 152, \"answer_feedback\": \"Exactly. Expect these reporters to continue airing out your dirty laundry regardless, but take the high road and talk the issues facing Americans. We got this.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1987, \"fields\": {\"answer\": 4516, \"candidate\": 152, \"answer_feedback\": \"I understand this is personal to you, but you need to let some things go. They'll see opportunity and strike at your lowest. Okay, got it. I won't mention it again.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1988, \"fields\": {\"answer\": 4517, \"candidate\": 152, \"answer_feedback\": \"We can't afford this in the midst of an electoral campaign. Just, settle down. Okay, okay. I'll get letters sent to tabloids.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1989, \"fields\": {\"answer\": 4396, \"candidate\": 152, \"answer_feedback\": \"Definitely going to play well with working class families. Just got to thank Carter don't we? Now, I want to talk to you about that rally we're planning.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 1998, \"fields\": {\"answer\": 4395, \"candidate\": 152, \"answer_feedback\": \"This is the right idea. Reagan's economy is our benefit and showing voters that'll certainly turn things around. We got the card up our sleeve.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 4397, \"fields\": {\"answer\": 5012, \"candidate\": 152, \"answer_feedback\": \"The conference was commendable. The aftermath, I'll have to work overtime to clarify what you mean. Next time, keep abstract concepts like the jubilee off the conversation.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2000, \"fields\": {\"answer\": 4385, \"candidate\": 152, \"answer_feedback\": \"Great analogy there, but... certain people aren't taking it too kindly. I think it's best if you speak in vague language next time. People want hope and you'll provide them that.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4514, \"candidate\": 152, \"answer_feedback\": \"Seeing your face on the big screen is definitely a unique experience. Everyone attending loves it and the reporters love this novel idea. We're getting attention and we're not even spending unnecessary dollars!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4506, \"candidate\": 152, \"answer_feedback\": \"This doesn't bode well for the campaign. While it's just a personal suit, the reporters and the like won't treat it as such. We'll be tied to it. Just... I'll try and deflect if addressed.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4507, \"candidate\": 152, \"answer_feedback\": \"Seems like the rumors and gossip of your military service has died down, was almost worried there. Though here's a tabloid that got an exclusive interview with McCloskey. S–sorry. Sorry, I won't show you anything like that again.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5013, \"candidate\": 152, \"answer_feedback\": \"These clips, from what I've seen, are playing well with a broad audience. Hopefully this helps take back any skepticism about your service. Anyways, I got us a meeting with some Korean diplomats. Please show respect, this is a good opportunity to burnish your credentials.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4495, \"candidate\": 152, \"answer_feedback\": \"This is something that our base is glad to see you continue to stand up for, but you need to tone down your rhetoric. Alright? We need to make inroads with independents and this'll make you seem more crackpot.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4496, \"candidate\": 152, \"answer_feedback\": \"This is an alright pivot, it'll certainly alleviate Republicans that your restraining yourself. Although our base will certainly be deflated by our lack of defense for our position.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4497, \"candidate\": 152, \"answer_feedback\": \"This is a good sympathetic response, we're going to definitely make inroads with people. Those Reagan Democrats can definitely be reached and continuing this approach can work wonders.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4379, \"candidate\": 152, \"answer_feedback\": \"Showcasing what you stand for is always a good thing and doing so this far out certainly isn't a negative. I've been seeing the reception and it seems opinions are shifting on you. Now instead of alienated, they're simply skeptical. Great!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4380, \"candidate\": 152, \"answer_feedback\": \"This is what you've been saying since the beginning and continuing to push this is what'll make you a serious candidate. Foreign policy is right in your wheelhouse and Republicans at large are certainly happy you're focusing on that.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 4381, \"candidate\": 152, \"answer_feedback\": \"From what polls have been saying, taxes are one of the top issues this campaign. It's only common sense to talk about it and how Republicans are the trusted party on this issue. We'll win this.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5014, \"candidate\": 152, \"answer_feedback\": \"Reagan's coattails isn't over and we're going to carry the torch once we're elected! These spots are seen much more positively than others from test audiences. We're accelerating for sure.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5019, \"candidate\": 152, \"answer_feedback\": \"This hits all the marks that our base likes and it plays well with a wide net of voters. Though, please clarify what you mean whenever you claim to clean the streets. I can't keep up with these reporters.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5020, \"candidate\": 152, \"answer_feedback\": \"This is good for the base, but it's too rhetorically risky with independents. The talking heads are replaying your various ill-advised comments during your broadcasts. We still got this.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5021, \"candidate\": 152, \"answer_feedback\": \"We're getting the support of various local parental advisory boards, we're doing the right thing aren't we? We're going to protect the kids from these satanic influences.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5022, \"candidate\": 152, \"answer_feedback\": \"Standing side by side with Falwell is really sending a message. You two are really speaking to the families and your oratory moves everyone. They're listening to the message and we're going to take the White House.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5023, \"candidate\": 152, \"answer_feedback\": \"This isn't looking good for optics. Mecham is not popular with the state Republicans and is already facing an effort to recall him. Tying yourself to him, not a good look. Though conservatives are happy to see us standing with another.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5024, \"candidate\": 152, \"answer_feedback\": \"The Chief of Staff told me to buzz off. Now we have Blondie playing to an audience that aren't going to get the man they wanted to see so eagerly. I swear we were going to get these volunteers properly vetted.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5025, \"candidate\": 152, \"answer_feedback\": \"The two of you go together like peanut butter and jelly. Standing up for morality, American values and what's right for the country. Prayer, taxes and defense. No, no no no. I didn't mean it like that. Okay, I apologize. I won't do that again.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5155, \"candidate\": 152, \"answer_feedback\": \"That's right, stand up to these duplicitous talking heads! Now, our people are not going to be swayed by this. Everyone else however... we're going to have to work overtime.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5156, \"candidate\": 152, \"answer_feedback\": \"Look, that was a perfectly acceptable answer. Actually, it was more than adequate and shows you won't buckle down to societal pressure. Our people are more than happy, but I'm going to have to tell you to tone the mentions of abortion a bit when campaigning. Alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5157, \"candidate\": 152, \"answer_feedback\": \"Straight to the point, no moralizing, acted with restraint. You did a good job. Unfortunately, these talking heads are talking about it incessantly. Why aren't they talking about your points about foreign policy? Taxes? Credibility? Push them on that!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5026, \"candidate\": 152, \"answer_feedback\": \"The reporters, the news anchors. They're talking about how unfeasible this is. What do they know? I see an uptick of our favorability after this. We got a chance. These talking heads don't know what they're talking about.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5027, \"candidate\": 152, \"answer_feedback\": \"Right. Holding onto Reagan's legacy is a winning issue, I see the opinion polls. All these Democrats seem to talk about Iran-Contra. He's innocent and everyone agrees. We're the majority aren't we? Yeah.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5028, \"candidate\": 152, \"answer_feedback\": \"The Democrats are all spend, spend, spend. Pay-as-you-go liberalism is showing its cracks. These spots are being received positively. Glad we put the Republican brand as the focus. No offense.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5029, \"candidate\": 152, \"answer_feedback\": \"This is perfectly acceptable. Some of the rank-and-file Republicans won't like that we're not going to do more on this, but we got to win over these uneasy voters. Nobody likes government waste, but Social Security is the third-rail.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5030, \"candidate\": 152, \"answer_feedback\": \"The party is certainly going to like you standing on party values, but we have a problem. The Democrats' are making hay with our blatant admission. Let's just hope that people respect honesty over politics.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5151, \"candidate\": 152, \"answer_feedback\": \"This is a good swerve into good territory. While Social Security is a poison pill for us, if we treat it as a problem of individual responsibility then we can be on even ground with the Democrats.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5152, \"candidate\": 152, \"answer_feedback\": \"This is hitting all the notes that we know full and well is going on in the government. You're telling it right and we're going to clean up the mess. Though... I don't think the white ethnics like your dig at them. Nothing we can't fix.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5153, \"candidate\": 152, \"answer_feedback\": \"The court's legitimacy is a point in our favor. We're talking the court that gave criminals rights and this full well and shows that it's compromised. You're talking sense.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5154, \"candidate\": 152, \"answer_feedback\": \"Attacking the government-funded institutions is always a good attack. We're talking about schools that treat evolution as established fact, nonsense. Let's push for private schools at the next rally alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5015, \"candidate\": 152, \"answer_feedback\": \"Thanks for passing me a hardhat!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5016, \"candidate\": 152, \"answer_feedback\": \"<i>We're the kids. We're the kids. We're the kids living in America.</i>\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5017, \"candidate\": 152, \"answer_feedback\": \"Dallas gave us a warm welcome.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5018, \"candidate\": 152, \"answer_feedback\": \"You're speaking to the core of America and we're going to prove these talking heads wrong.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5003, \"candidate\": 152, \"answer_feedback\": \"Symms is all fine and good, but don't you think we should at least give Bush's people something?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5080, \"candidate\": 152, \"answer_feedback\": \"Symms is all fine and good, but don't you think we should at least give Bush's people something?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5081, \"candidate\": 152, \"answer_feedback\": \"Symms is all fine and good, but don't you think we should at least give Bush's people something?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5004, \"candidate\": 152, \"answer_feedback\": \"He's definitely much more amiable to the Bush and Dole people and maybe Quayle'll even show conservatism as the young people's ideology.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5082, \"candidate\": 152, \"answer_feedback\": \"He's definitely much more amiable to the Bush and Dole people and maybe Quayle'll even show conservatism as the young people's ideology.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5083, \"candidate\": 152, \"answer_feedback\": \"He's definitely much more amiable to the Bush and Dole people and maybe Quayle'll even show conservatism as the young people's ideology.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5005, \"candidate\": 152, \"answer_feedback\": \"Kemp's a conservative, but enough of a party man to make them breathe a sigh of relief. Though he's expecting influence in the administration.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5084, \"candidate\": 152, \"answer_feedback\": \"Kemp's a conservative, but enough of a party man to make them breathe a sigh of relief. Though he's expecting influence in the administration.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5085, \"candidate\": 152, \"answer_feedback\": \"Kemp's a conservative, but enough of a party man to make them breathe a sigh of relief. Though he's expecting influence in the administration.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5006, \"candidate\": 152, \"answer_feedback\": \"Laxalt's definitely a branch to these higher-up Republicans and it seems the convention is cheering us on.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5086, \"candidate\": 152, \"answer_feedback\": \"Laxalt's definitely a branch to these higher-up Republicans and it seems the convention is cheering us on.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5087, \"candidate\": 152, \"answer_feedback\": \"Laxalt's definitely a branch to these higher-up Republicans and it seems the convention is cheering us on.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5007, \"candidate\": 152, \"answer_feedback\": \"I think I found the right man for you! I had to scour all over the place, it's not too often you have to beg people to join a ticket huh? Now, listen to this. He's a congressman out of Orange County. He's got fire in his eyes, he's a dead-to-rights conservative and he'll stick by you 100%. Now, let's get this whole convention over and done with.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5096, \"candidate\": 152, \"answer_feedback\": \"I've had to pull Symms back and rein him in on a few topics. He's getting a bit too carried away here. Can you step in?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5097, \"candidate\": 152, \"answer_feedback\": \"Symms is a natural with our base, but everyone else is turned off by him. He's just too bombastic. I'll give him some pointers next time.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5098, \"candidate\": 152, \"answer_feedback\": \"Can you please get Symms to turn down the temperature? I had to play damage control over his comments about Asian Americans. The talking heads love him for the wrong reasons.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5099, \"candidate\": 152, \"answer_feedback\": \"Quayle's picquing the interest of people, but for the wrong reasons. He's perfectly capable, but they're treating him like he's a child. These duplicitous people.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5100, \"candidate\": 152, \"answer_feedback\": \"The establishment won't talk to us, but Quayle's got some sway. I just got a meeting with some organization guys. Got to thank him for that.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5101, \"candidate\": 152, \"answer_feedback\": \"Quayle is really in his element right around here. Though I had to retract a comment about what he said about music and the pop genre. Can't win everything though right?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5102, \"candidate\": 152, \"answer_feedback\": \"He's definitely the right man we could've asked for in a campaign. Though our people are not interested. Whenever your speaking, they're captivated. With him, they aren't. Strange.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5103, \"candidate\": 152, \"answer_feedback\": \"While we're seeing some pushback on the false claims against you, it seems like they're moving onto Kemp instead. Asking him why he decided to join our campaign. I'll try and guide him on some responses.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5104, \"candidate\": 152, \"answer_feedback\": \"When I said we're willing to put it on the table, he noticeably perked up. I've been seeing a lot of energy from him lately. So, just how much control as we willing to lend him?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5105, \"candidate\": 152, \"answer_feedback\": \"Look. Laxalt is fine being the straight man, it adds an aura of competency that's been lacking. I feel this just isn't the way to go. What do I know?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5106, \"candidate\": 152, \"answer_feedback\": \"I don't really know what's going on with Laxalt. I think he's keeping up in the dark. Though I've been seeing an influx of attack ads against our opponent. Maybe he's getting, at least, something done.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5107, \"candidate\": 152, \"answer_feedback\": \"Laxalt told me to not inquire him further on this topic.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5108, \"candidate\": 152, \"answer_feedback\": \"Look, Dornan's all well and good but he seems to relish a bit too much in the campaign. He's even inviting the press to follow him wherever he goes. I'm going to try and reign him in a bit. You try to as well.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5109, \"candidate\": 152, \"answer_feedback\": \"I had to apologize for a recent comment that Dornan made to the press. He called them 'a bunch of homos'. Can you please tell him to cut it out and act at least a little dignified?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5110, \"candidate\": 152, \"answer_feedback\": \"It's all well and good, we're definitely getting less heat for you. However, it seems that Dornan is still hurting our campaign by being the firebrand he seems to be playing up as I know you like it, but we have a campaign to win.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5111, \"candidate\": 152, \"answer_feedback\": \"Standing by him and keeping it at that may be for the best. I'll coordinate with Symms and try to reign him in.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5112, \"candidate\": 152, \"answer_feedback\": \"You are exactly correct, but the talking heads certainly aren't going to stop reporting on it. Unfortunately, Symms is prime for political prodding.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5113, \"candidate\": 152, \"answer_feedback\": \"I had to damage control over Symms' recent comments. There's a time and a place to be an attack dog, but saying they're in a cabal is not doing us any favors.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5114, \"candidate\": 152, \"answer_feedback\": \"Quayle's relieved to see you sticking up for him, though that won't stop the talking heads I'm afraid. I'll try and coach him whenever confronted by these reporters.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5115, \"candidate\": 152, \"answer_feedback\": \"It's well and good to not give the press any further gossip, but they're still going to try and define Quayle's apparent , We're letting them define the narrative.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5116, \"candidate\": 152, \"answer_feedback\": \"It's a clear and distinct call back and people'll certainly like it. The press are making absurd rebuttals to this claim and the public aren't complaining about Quayle's youthfulness. Ain't I right?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5117, \"candidate\": 152, \"answer_feedback\": \"While these tabloids are going to keep on running Kemp's name in the mud, we're going to defend his character. I've seen him recently and he seems more willing to campaign.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5118, \"candidate\": 152, \"answer_feedback\": \"What did you say to Kemp? He's not indicated any inclination at leaving the campaign, but he seems more frustrated lately.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5119, \"candidate\": 152, \"answer_feedback\": \"I think we're going to have to address this eventually, or at the very least denounce these libelous attacks. Kemp seems more tired than usual.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5120, \"candidate\": 152, \"answer_feedback\": \"Laxalt's relieved to see you have his back and you two have definitely gone through the courts and can relate. Though we need to keep our guard with these reporters.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5121, \"candidate\": 152, \"answer_feedback\": \"Did you ininuate that you'll seek retributive lawsuits if these reporters continue? I think Laxalt and I will tell you to relax and settle down a little, alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5122, \"candidate\": 152, \"answer_feedback\": \"Laxalt seemed to have made his case to everyone at the announcement. I think it should make these claims die down, but I'm not sure if it'll go down in the public's view.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5123, \"candidate\": 152, \"answer_feedback\": \"Let's just pull back on Dornan's appearances this late into the campaign, alright? It'll save us time dealing with these smug reporters.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5124, \"candidate\": 152, \"answer_feedback\": \"Our people are going to believe your talk with Dornan. Everyone else? Well, they'll certainly believe whatever the press prints. Let's just limit him on the trail.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5125, \"candidate\": 152, \"answer_feedback\": \"I'll have to stop you right there. This spat with the press is not helping in your favorability and I think it's best if we just simply limit Dornan's campaign appearances. Need to play damage control.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5126, \"candidate\": 152, \"answer_feedback\": \"He's not going out too far, but California will definitely enjoy the appearance of our president. Can I be next to you though? Always wanted to see him in person.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5127, \"candidate\": 152, \"answer_feedback\": \"This recent spot with Reagan interspersed with Republican accomplishments is seeming to be thought of positively by the test screenings. It's going to play fantastic once it airs.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5128, \"candidate\": 152, \"answer_feedback\": \"He speaks for the majority of Americans and he's passing the torch right to us isn't he? We're the start of a new movement and Reagan and the party at large has recognized this. Finally.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5129, \"candidate\": 152, \"answer_feedback\": \"Something seems off about Bush. He's rubbing shoulders and really promoting unity, but he seems a bit miffed. His speeches seem to be about the party and not about you. He won't accept rallies next to you.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5130, \"candidate\": 152, \"answer_feedback\": \"He's really promoting the party, we'll appreciate it. Where is any mention of your candidacy though? It just seems like a test run for a campaign in 1992. Let's just hope we clinch this.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5131, \"candidate\": 152, \"answer_feedback\": \"I've tried getting to Bush's staff about getting him a position. They're not answering me. So what you're thinking? Defense? State? We still have some time to finalize the list.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5132, \"candidate\": 152, \"answer_feedback\": \"It seems like you were really in your element, nice cowboy hat there.. Wallop's been down in the polls, but this might get our people to shore him over the line. We can only hope.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5133, \"candidate\": 152, \"answer_feedback\": \"Wilson's been more than amicable. I can count from my hand how many high-profile Republicans associated with us, at least he's a part of that club.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5134, \"candidate\": 152, \"answer_feedback\": \"Gingirch is one of the few good Republicans. He stands for real conservative principles and that whole budget fiasco just shows it. He told me to give you this. It's a list of goals we can push through, I think it's admirable.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5135, \"candidate\": 152, \"answer_feedback\": \"He's a party man, but he's willing to play ball with us. Though he told me to rescind some of the more extreme positions in the platform. Why don't you listen to me? It'll be good for being viewed positively with the demographics we need to win.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5136, \"candidate\": 152, \"answer_feedback\": \"I'm going to have to do damage control. I'll just say that we're still polling well with certain demographics, deflect from there. Just... please don't lash out against the press.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5137, \"candidate\": 152, \"answer_feedback\": \"I'm going to have to do damage control. I'll just say that we're still polling well with certain demographics, deflect from there. Just... please don't lash out against the press.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5138, \"candidate\": 152, \"answer_feedback\": \"I'm going to have to do damage control. I'll just say that we're still polling well with certain demographics, deflect from there. Just... please don't lash out against the press.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5139, \"candidate\": 152, \"answer_feedback\": \"I know you cut close ties with them a while while back, but that won't stop these talking heads. I'll just deflect any questions if they're ever mentioned.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5140, \"candidate\": 152, \"answer_feedback\": \"He was a big supporter for your campaign and this isn't going to go well with our people. This is a good way to deal with the backlash, but we'll be distancing any relations with him fron now on.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5141, \"candidate\": 152, \"answer_feedback\": \"There's only so much deflection I can counter. Just admit you made a ill-considered remark and move on. These tabloids, reporters. They're not going to get enough of this.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5142, \"candidate\": 152, \"answer_feedback\": \"We've been hitting on the whole 'Dukakis weak on crime' message, but this is just the cherry on top. Can you believe it? How could Governor Dukakis let Willie Horton free?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5143, \"candidate\": 152, \"answer_feedback\": \"We've been hitting on the whole 'Dukakis weak on crime' message, but this is just the cherry on top. Can you believe it? How could Governor Dukakis let Willie Horton free?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5144, \"candidate\": 152, \"answer_feedback\": \"We've been hitting on the whole 'Dukakis weak on crime' message, but this is just the cherry on top. Can you believe it? How could Governor Dukakis let Willie Horton free?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5145, \"candidate\": 152, \"answer_feedback\": \"Babbitt is just a bore, isn't he? Who's possibly going to rally behind a man that kills you of boredom whenever he goes on tangents and unpopular positions to the base at that. It couldn't hurt to bring some of it to light.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5146, \"candidate\": 152, \"answer_feedback\": \"Babbitt is just a bore, isn't he? Who's possibly going to rally behind a man that kills you of boredom whenever he goes on tangents and unpopular positions to the base at that. It couldn't hurt to bring some of it to light.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5147, \"candidate\": 152, \"answer_feedback\": \"Babbitt is just a bore, isn't he? Who's possibly going to rally behind a man that kills you of boredom whenever he goes on tangents and unpopular positions to the base at that. It couldn't hurt to bring some of it to light.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5148, \"candidate\": 152, \"answer_feedback\": \"It's like being gifted a meal on a platter! Just why is Hart breaking his vows with his wife? How can we trust him in office? These are what we should be hitting and uh, maybe tone down your message alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5149, \"candidate\": 152, \"answer_feedback\": \"It's like being gifted a meal on a platter! Just why is Hart breaking his vows with his wife? How can we trust him in office? These are what we should be hitting and uh, maybe tone down your message alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5150, \"candidate\": 152, \"answer_feedback\": \"It's like being gifted a meal on a platter! Just why is Hart breaking his vows with his wife? How can we trust him in office? These are what we should be hitting and uh, maybe tone down your message alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5037, \"candidate\": 152, \"answer_feedback\": \"I don't know what he's saying. Ronald Reagan has been the most effective president. Who does he think he's fooling.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5038, \"candidate\": 152, \"answer_feedback\": \"This whole deficit debate is what Democrats are really focusing on, but we have a plan. These unnecessary programs and bureaucracies have got to go!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5039, \"candidate\": 152, \"answer_feedback\": \"This whole mircale talk that he's speaking of is a whole bunch of nothing. Do you know about the polluted Harbor? Hit on that!\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5040, \"candidate\": 152, \"answer_feedback\": \"What is he talking about? Comparing you to Goldwater? That should be a compliment... well if Goldwater were more friendly with us.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5045, \"candidate\": 152, \"answer_feedback\": \"He's trying to extend an olive branch to Republicans. We've got to focus on keeping the party with us. Just don't get as bombastic alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5046, \"candidate\": 152, \"answer_feedback\": \"Listen. I know this plays well with our base, but perhaps you can tone down these attacks in specific? He's got a whole lot of faults besides.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5047, \"candidate\": 152, \"answer_feedback\": \"He's not fighting back. I'd think he would put up more of a fight, but I guess I was wrong. Though, please keep these attacks to a minimum please?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5064, \"candidate\": 152, \"answer_feedback\": \"I think we need to rethink our strategy. This recent poll is showing independents are souring on our association with religion. Okay... nevermind, let's just work something out.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5065, \"candidate\": 152, \"answer_feedback\": \"I'll just make the case that our campaign is a new break from Reagan. Not implicitly mind you, but enough to get these uninformed voters to not be swayed by this nonsensical brainwashing.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5066, \"candidate\": 152, \"answer_feedback\": \"He's just ignoring our attacks on him. What is he doing? You'd think there would be at least some level of pushback. Let's keep this up.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5067, \"candidate\": 152, \"answer_feedback\": \"It's always Iran-Contra with these Democrats. Don't they understand? We're a clean slate, we're not associated with the current administration in any way. Pay no mind to it.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5068, \"candidate\": 152, \"answer_feedback\": \"I'm thinking of ways to pierce through this messaging. We'll keep up the standard conservative messaging, low taxes and deregulation, the works. This whole 'miracle' messaging, is a whole mirage we need to push.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5069, \"candidate\": 152, \"answer_feedback\": \"Just look at how he's promoting his policies. It's quite simple. We'll paint him as the weak candidate on crime. I know you want to go on the attack so desperately, but please hold back alright?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5070, \"candidate\": 152, \"answer_feedback\": \"There's a point of attack we can push here. Look at his stance, his cadence, he's stiff and emotionless. You're speaking to the unspoken, with real energy and vigor. Let's push this comparison, I think I'd work great.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5071, \"candidate\": 152, \"answer_feedback\": \"His position on the death penalty, it just doesn't play well with all of Americans. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5072, \"candidate\": 152, \"answer_feedback\": \"His position on the death penalty, it just doesn't play well with all of Americans. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5073, \"candidate\": 152, \"answer_feedback\": \"His position on the death penalty, it just doesn't play well with all of Americans. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5088, \"candidate\": 152, \"answer_feedback\": \"The deficit? We have a real plan to tackle this whole budget mess. It's the Democrats that are baselessly adding onto the federal budget. Hit 'em on that.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5089, \"candidate\": 152, \"answer_feedback\": \"I know you think this is a dumb idea, but I think we can make some headway. He's supporting what we're talking about. So... let's tone it down and give him the spotlight. Okay, I'll quiet down on suggestions.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5090, \"candidate\": 152, \"answer_feedback\": \"He's having to juggle the liberals and the unions. Talk about an eventual disaster! I've got those 'Made in America' brochures you were telling me about. You think this'll really have an impact?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5091, \"candidate\": 152, \"answer_feedback\": \"Look at this brochure I was able to get. You see it? It's so packed with numbers, details, percentages, just a whole lot of plans for the country. You've got to make this a battle of words rather than policy.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5048, \"candidate\": 152, \"answer_feedback\": \"He's trying to market himself as a consensus-builder, just a bunch of nonsense isn't it? We'll get the partisan attacks ready to air out, Republicans will stay in their lane. They have to.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5049, \"candidate\": 152, \"answer_feedback\": \"Is he suggesting you're a racist? This is beneath a political candidate. Don't make any rash statements, I'll work on getting legitimacy with the party to denounce these baseless attacks. It'll do you good.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5050, \"candidate\": 152, \"answer_feedback\": \"Continuing to throw out these policy specifics. Nobody has time for that, we'll need to get some quick statements out. For as much as he speaks policy, we'll gain more from rhetorical exploits. It's just simple.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5061, \"candidate\": 152, \"answer_feedback\": \"Trying to make a case for reasonable solutions, we're going to be seen as outliers. We've already got a broadly popular platform, the polls... everything shows it to be the case. Downplay all the social rhetoric and focus on the economic issues.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5062, \"candidate\": 152, \"answer_feedback\": \"I'm going to have to give you some pointers when it comes to these discussions. You're very educated, I'm very certain of that. Everyone else, not so much and these fiery attacks just seem like crazy ramblings. I'm sorry to say.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5063, \"candidate\": 152, \"answer_feedback\": \"I'm going to have to clear any rallies with people beforehand. We can't keep playing catch-up with the Democrats. We're in this to win and that means encompassing a broad, winning coalition of voters. Not just the base.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5092, \"candidate\": 152, \"answer_feedback\": \"Taxes are something we need to hit on him constantly on. Wallets equal votes and people definitely trust Republicans on the issue. We just need to get voters to trust you specifically.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5093, \"candidate\": 152, \"answer_feedback\": \"His constant advocacy for means-testing is an opportunity for us. If we downplay our platform and focus on the feelings of voters, we can reach demographics that Republicans have previously polled poorly against.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5094, \"candidate\": 152, \"answer_feedback\": \"He's talking about healthcare and taxes? This is almost too easy. We can play this against him, making him seem like the candidate for socialized medicine and high taxes. I'll prepare some points and please... stick to the message.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5095, \"candidate\": 152, \"answer_feedback\": \"I know environmental advocacy is something you support, but I think this is a smart way to attack him. These industrial workers, they'll definitely like this. Wait, you're not going with it. Okay, okay... I understand.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5074, \"candidate\": 152, \"answer_feedback\": \"Means-testing just isn't going to be viewed positively, no matter how you shift the rhetoric. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5075, \"candidate\": 152, \"answer_feedback\": \"Means-testing just isn't going to be viewed positively, no matter how you shift the rhetoric. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5076, \"candidate\": 152, \"answer_feedback\": \"Means-testing just isn't going to be viewed positively, no matter how you shift the rhetoric. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5041, \"candidate\": 152, \"answer_feedback\": \"He's just trying to position himself as a populist. Well, you got a lot of skill in being able to bring people to your side. So two can play at that game right? I'll see if we can up your campaign schedule.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5042, \"candidate\": 152, \"answer_feedback\": \"Education? This is right in with what we're talking about. Children need education, their own way. Why force them into the public system? We'll push him on that and promote school schoice. Yeah, we got this.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5043, \"candidate\": 152, \"answer_feedback\": \"What is he even saying? Whatever, it's just a bunch of weak dovish nonsense. This is right in your ballpark and hitting him hard on this is the move. We'll need all the opportunity we can get.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5044, \"candidate\": 152, \"answer_feedback\": \"He's just speaking in slogans, he's saying nothing. Unlike you, he's treating voters as idiots. We're going to make hay with this. He speaks platitudes rather than substance. Mondale was right, as unfortunate as it is to say.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5051, \"candidate\": 152, \"answer_feedback\": \"What the? He's treating our campaign like it comes from the stone age. This is undignified, just outright false. I'll try... look into tuning our message to be more palatable. He's just getting so much favor.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5052, \"candidate\": 152, \"answer_feedback\": \"He's... tacky slogans? Is he even treating this like a real campaign? Take a look at this Hart button.<br><i>THIS TIME, WITH HART</i><br><i>YOU GOTTA HAVE HART | HART '88</i>\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5053, \"candidate\": 152, \"answer_feedback\": \"We've got him on this, but looking at the polls and people aren't so moved by it? What does he have that no other Democrat has?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5054, \"candidate\": 152, \"answer_feedback\": \"He's saying we won't be effective in office? This is just demonstrably false. I'll go and clear up to anyone that mentions this. You're associations with politicians... yeah that should be good enough.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5055, \"candidate\": 152, \"answer_feedback\": \"We've got an ace up our sleeve and that's Ronald Reagan. Just so curious that Hart's trying to say we're stuck in the past, when this presidency has done good for Americans.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5056, \"candidate\": 152, \"answer_feedback\": \"All these reporters, they won't stop pressing me on these comments you've made. Let's just kill it. Just say you've made a fair share of inaccurate predictions. We're just going to forget it as best as we can okay?\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5057, \"candidate\": 152, \"answer_feedback\": \"We've been attacking him on this, how he won't properly go at the source of these deficits. Nobody's willing to listen to us, only what he has to say.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5058, \"candidate\": 152, \"answer_feedback\": \"He's trying to make this a case of youth? I know just how we'll counteract this. I got a special event you'll be attending. It's a sprint marathon, it'll help you trust me.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5059, \"candidate\": 152, \"answer_feedback\": \"Now we got all these groups telling us to apologize for your comments. I know it's tough for you, but some battles aren't worth fighting. Just do so and keep those words of yours less controversial.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5060, \"candidate\": 152, \"answer_feedback\": \"He's like some sort of bonafide movie star. He's out there shaking hands and looking good for the cameras. What's so good about him? He's got nothing, absolutely nothing.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5077, \"candidate\": 152, \"answer_feedback\": \"He may have rhetoric that gets people moving, but he was dull on policy which gave you the edge. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5078, \"candidate\": 152, \"answer_feedback\": \"He may have rhetoric that gets people moving, but he was dull on policy which gave you the edge. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}, {\"model\": \"campaign_trail.answer_feedback\", \"pk\": 2001, \"fields\": {\"answer\": 5079, \"candidate\": 152, \"answer_feedback\": \"He may have rhetoric that gets people moving, but he was dull on policy which gave you the edge. I'm glad we prepped you to restrain yourself, I've finally seen some good columns on you. Let's hope this keeps on going.\"}}]");

campaignTrail_temp.candidate_image_url = 'https://file.garden/ZRcfmLUQNGkxIJds/robertson.jpg';
campaignTrail_temp.running_mate_image_url = '';
campaignTrail_temp.candidate_last_name = 'Robertson';
campaignTrail_temp.running_mate_last_name = '&nbsp;';
campaignTrail_temp.running_mate_state_id = '501';
campaignTrail_temp.player_answers = [];
campaignTrail_temp.player_visits = [];
campaignTrail_temp.answer_feedback_flg = 1;
campaignTrail_temp.game_start_logging_id = '3662479';

const republicanVisual = document.createElement("style");
    republicanVisual.innerHTML = `
    #campaign_sign {
        background-color: #FFA6C6;
        border-color: #990038;
    }
    #campaign_sign p {
        color: #262626;
    }
    `;
document.head.appendChild(republicanVisual);

var changeGameDisp = (hide) => {
    disp = "";
    if (hide) {
    disp = "none";
    }
    Array.from(gameWindow.children).forEach(f=>{
        if(!f.classList.contains("game_header") && (f.id != "main_content_area" || !$("#campaign_sign")[0])) 
            f.style.display = disp
    });
};
  
e.vpSwitcher = () => {
    let potential_running_mate_pks = e.running_mate_json.filter(f=>f.fields.candidate == e.candidate_id).map(f=>f.fields.running_mate);
    let pot_run_mat = potential_running_mate_pks.map(f=>e.candidate_json.find(_f=>_f.pk===f));
    let running_mate_options = ``;
    pot_run_mat.forEach(f=> {
        running_mate_options += `<option value="${f.pk}">${f.fields.first_name} ${f.fields.last_name}</option>\n`
    });
    
    let vp_html = `
        <div id="running_mate_form">
            <form name="running mate">
                <p></p>
                <h3>Please select your running mate:</h3> 
                <select name="running_mate_id" id="running_mate_id">
                    ${running_mate_options}
                </select>
                <p></p>
            </form>
        </div>
        <div class="person_description_window" id="running_mate_description_window">
            <div class="person_image" id="running_mate_image"> <img src="${pot_run_mat[0].fields.image_url}" width="210" height="250"> </div>
            <div class="person_summary" id="running_mate_summary">
                <ul>
                    <li>Name: ${pot_run_mat[0].fields.first_name} ${pot_run_mat[0].fields.last_name}</li>
                    <li>Party: ${pot_run_mat[0].fields.party}</li>
                    <li>Home State: ${pot_run_mat[0].fields.state}</li>
                </ul>
                ${pot_run_mat[0].fields.description_as_running_mate}
            </div>
        </div>
        <p> <button class="person_button" id="running_mate_id_button">Continue</button> </p>
    `
    
    let vp_screen = document.createElement("div");
    vp_screen.classList.add("inner_window_w_desc");
    vp_screen.id = "inner_window_4";
    vp_screen.innerHTML = vp_html;
    
    changeGameDisp(true);
    
    gameWindow.appendChild(vp_screen);
    
    // now we make the stuff do stuff!
    
    $("#running_mate_id").change((_e)=>{
        _e.preventDefault()
    
        let value = Number($("#running_mate_id").val());
        let i = potential_running_mate_pks.findIndex(f=>f === value);
    
        let screen_html = `
            <div class="person_image" id="running_mate_image"> <img src="${pot_run_mat[i].fields.image_url}" width="210" height="250"> </div>
            <div class="person_summary" id="running_mate_summary">
                <ul>
                    <li>Name: ${pot_run_mat[i].fields.first_name} ${pot_run_mat[i].fields.last_name}</li>
                    <li>Party: ${pot_run_mat[i].fields.party}</li>
                    <li>Home State: ${pot_run_mat[i].fields.state}</li>
                </ul>
                ${pot_run_mat[i].fields.description_as_running_mate}
            </div>
        `
    
        $("#running_mate_description_window").html(screen_html);
    
    });
    // VP selected!
    
    $("#running_mate_id_button").click((_e)=>{
        _e.preventDefault();
    
        let value = Number($("#running_mate_id").val());
        let i = potential_running_mate_pks.findIndex(f=>f === value);
    
        e.running_mate_last_name = pot_run_mat[i].fields.last_name;
        e.running_mate_image_url = pot_run_mat[i].fields.image_url;
        e.selected_running_mate = pot_run_mat[i];
    
        if ($("#campaign_sign")[0]) {
            $("#campaign_sign").html(`<p>${e.candidate_last_name}</p><p>${e.running_mate_last_name}</p>`);
            $("#running_mate_pic").attr("src", e.running_mate_image_url)
        }

		if (campaignTrail_temp.running_mate_last_name === "Symms") {
            e.questions_json[6] = runningmateQuestions[0];
			console.log("running mate changed!");
		}
        if (campaignTrail_temp.running_mate_last_name === "Quayle") {
			e.questions_json[6] = runningmateQuestions[1];
			console.log("running mate changed!");
		}
		if (campaignTrail_temp.running_mate_last_name === "Kemp") {
			e.questions_json[6] = runningmateQuestions[2];
			console.log("running mate changed!");
		}
		if (campaignTrail_temp.running_mate_last_name === "Laxalt") {
			e.questions_json[6] = runningmateQuestions[3];
			console.log("running mate changed!");
		}
        if (campaignTrail_temp.running_mate_last_name === "Deukmejian") {
			e.questions_json[6] = runningmateQuestions[4];
			console.log("running mate changed!");
		}
    
        $("#inner_window_4").remove();
        changeGameDisp(false);
    })
}

// The county map feature from 2000TML
let CURRENT_YEAR = "1988";
let HISTORICAL_YEAR = "1984";

// precinct assets
const PMTILES_URLS = {
  "2008": "https://files.catbox.moe/p5rcjl.gz",
  "2012": "https://files.catbox.moe/it9ru8.gz",
  "2016": "https://files.catbox.moe/rdm8eg.gz",
  "2020": "https://files.catbox.moe/b59w5d.gz",
  "2024": "https://files.catbox.moe/hr6fc6.gz"
};

// congressional district assets
const CD_GEOJSON_BASE = "https://strawberrymaster.github.io/scripts/geojson";
const CD_VOTES_BASE = "https://strawberrymaster.github.io/scripts/cd_votes_data";

const STATE_PO_TO_FIPS = {
  "AL": "01", "AK": "02", "AZ": "04", "AR": "05", "CA": "06", "CO": "08", "CT": "09",
  "DE": "10", "DC": "11", "FL": "12", "GA": "13", "HI": "15", "ID": "16", "IL": "17",
  "IN": "18", "IA": "19", "KS": "20", "KY": "21", "LA": "22", "ME": "23", "MD": "24",
  "MA": "25", "MI": "26", "MN": "27", "MS": "28", "MO": "29", "MT": "30", "NE": "31",
  "NV": "32", "NH": "33", "NJ": "34", "NM": "35", "NY": "36", "NC": "37", "ND": "38",
  "OH": "39", "OK": "40", "OR": "41", "PA": "42", "RI": "44", "SC": "45", "SD": "46",
  "TN": "47", "TX": "48", "UT": "49", "VT": "50", "VA": "51", "WA": "53", "WV": "54",
  "WI": "55", "WY": "56"
};

const STATE_FIPS_TO_PO = {};
for (const po in STATE_PO_TO_FIPS) {
  STATE_FIPS_TO_PO[STATE_PO_TO_FIPS[po]] = po;
}

// deterministic PRNG (mulberry32)
function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// FNV-1a style string hash, used to derive a numeric seed from election identity
function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

// build a seeded random stream keyed on the election itself, so two different
// elections get different spatial patterns but the same one is always stable
function createElectionRng(electionId, year, candIds) {
  const key = `${electionId}|${year}|${[...candIds].sort().join(",")}`;
  return createRng(hashString(key));
}

// standard normal deviate (Box-Muller) from a supplied uniform generator
function randn(rand) {
  let u = 0, v = 0, s = 0;
  do {
    u = rand() * 2 - 1;
    v = rand() * 2 - 1;
    s = u * u + v * v;
  } while (s >= 1 || s === 0);
  return u * Math.sqrt(-2 * Math.log(s) / s);
}

// heavy tailed deviate
function randnHeavy(rand) {
  return randn(rand) / Math.sqrt(rand() * 0.18 + 0.82);
}

// clamp helper
function clampVal(x, lo, hi) {
  return x < lo ? lo : (x > hi ? hi : x);
}

// logit / inverse logit
function logit(p) {
  const q = clampVal(p, 1e-6, 1 - 1e-6);
  return Math.log(q / (1 - q));
}

function invLogit(x) {
  if (x > 0) {
    const e = Math.exp(-x);
    return 1 / (1 + e);
  }
  const e = Math.exp(x);
  return e / (1 + e);
}

// Census divisions
const CENSUS_DIVISIONS = {
  "New England": ["CT", "ME", "MA", "NH", "RI", "VT"],
  "Mid-Atlantic": ["NY", "NJ", "PA"],
  "East North Central": ["IN", "IL", "MI", "OH", "WI"],
  "West North Central": ["IA", "KS", "MN", "MO", "NE", "ND", "SD"],
  "South Atlantic": ["DE", "DC", "FL", "GA", "MD", "NC", "SC", "VA", "WV"],
  "East South Central": ["AL", "KY", "MS", "TN"],
  "West South Central": ["AR", "LA", "OK", "TX"],
  "Mountain": ["AZ", "CO", "ID", "MT", "NV", "NM", "UT", "WY"],
  "Pacific": ["AK", "CA", "HI", "OR", "WA"]
};

const STATE_PO_TO_DIVISION = {};
for (const div in CENSUS_DIVISIONS) {
  CENSUS_DIVISIONS[div].forEach(po => { STATE_PO_TO_DIVISION[po] = div; });
}

function getDivision(statePo) {
  return STATE_PO_TO_DIVISION[statePo] || "Other";
}

// build a county adjacency list keyed by FIPS with bounded nearest neighbor search
const _spatialAdjacencyCache = new Map();

function buildCountyAdjacency(geoFips, neighborData, centroidByFips, fipsList, k = 6) {
  const cacheKey = `${fipsList.length}_${k}_${fipsList[0] || ''}_${fipsList[fipsList.length - 1] || ''}`;
  if (_spatialAdjacencyCache.has(cacheKey)) {
    return _spatialAdjacencyCache.get(cacheKey);
  }

  const indexByFips = {};
  fipsList.forEach((f, i) => { indexByFips[f] = i; });

  const adjacency = fipsList.map(() => new Set());

  // topological (shared-border) neighbours
  fipsList.forEach((fips, i) => {
    const gi = indexByFips[fips];
    const neigh = neighborData[gi] || [];
    neigh.forEach(nIdx => {
      const nFips = geoFips[nIdx];
      if (nFips !== undefined && nFips !== fips && indexByFips[nFips] !== undefined) {
        adjacency[i].add(indexByFips[nFips]);
      }
    });
  });

  // kNN by centroid distance - guarantees connectivity and fills in the
  // near neighbours that topology misses (islands, split counties, bays)
  const withCentroids = [];
  fipsList.forEach((fips, i) => {
    const c = centroidByFips[fips];
    if (c) withCentroids.push({ i, c });
  });

  withCentroids.forEach(({ i, c }) => {
    const best = [];
    for (let idx = 0; idx < withCentroids.length; idx++) {
      const j = withCentroids[idx].i;
      if (i === j) continue;
      const cj = withCentroids[idx].c;
      const dx = c[0] - cj[0], dy = c[1] - cj[1];
      const d = dx * dx + dy * dy;
      if (best.length < k) {
        best.push([j, d]);
        best.sort((a, b) => a[1] - b[1]);
      } else if (d < best[k - 1][1]) {
        best[k - 1] = [j, d];
        best.sort((a, b) => a[1] - b[1]);
      }
    }
    for (let t = 0; t < best.length; t++) {
      adjacency[i].add(best[t][0]);
    }
  });

  // symmetrise: an edge is an edge in both directions
  for (let i = 0; i < adjacency.length; i++) {
    adjacency[i].forEach(j => adjacency[j].add(i));
  }

  // expose the graph keyed by FIPS with FIPS-valued neighbour lists
  const byFips = {};
  fipsList.forEach((fips, i) => {
    byFips[fips] = Array.from(adjacency[i]).map(j => fipsList[j]);
  });
  _spatialAdjacencyCache.set(cacheKey, byFips);
  return byFips;
}

// spatial diffusion
function diffuseNoise(values, adjacency, iterations = 3, alpha = 0.62) {
  let cur = values.slice();
  const next = new Array(cur.length);
  for (let it = 0; it < iterations; it++) {
    for (let i = 0; i < cur.length; i++) {
      const neigh = adjacency[i];
      if (!neigh || neigh.length === 0) { next[i] = cur[i]; continue; }
      let acc = 0;
      for (let t = 0; t < neigh.length; t++) acc += cur[neigh[t]];
      const mean = acc / neigh.length;
      next[i] = (1 - alpha) * cur[i] + alpha * mean;
    }
    for (let i = 0; i < cur.length; i++) cur[i] = next[i];
  }
  const mean = cur.reduce((a, b) => a + b, 0) / (cur.length || 1);
  return cur.map(v => v - mean);
}

// Moran eigenvector (leading spatial eigenvector)
function leadingSpatialEigenvector(adjacency, count) {
  if (count < 3) return new Array(count).fill(0);

  const W = [];
  for (let i = 0; i < count; i++) {
    const neigh = adjacency[i];
    const row = new Array(count).fill(0);
    if (neigh && neigh.length) {
      const share = 1 / neigh.length;
      for (let t = 0; t < neigh.length; t++) row[neigh[t]] += share;
    }
    W.push(row);
  }

  let v = new Array(count).fill(0);
  for (let i = 0; i < count; i++) {
    v[i] = Math.sin((i + 1) * 12.9898) * 43758.5453;
  }

  const y = new Array(count).fill(0);
  let lambda = 0;

  for (let iter = 0; iter < 220; iter++) {
    for (let i = 0; i < count; i++) {
      let acc = 0;
      const row = W[i];
      for (let j = 0; j < count; j++) acc += row[j] * v[j];
      y[i] = acc;
    }
    let mean = 0;
    for (let i = 0; i < count; i++) mean += y[i];
    mean /= count;
    for (let i = 0; i < count; i++) y[i] -= mean;

    let norm = 0;
    for (let i = 0; i < count; i++) norm += y[i] * y[i];
    norm = Math.sqrt(norm);
    if (norm < 1e-12) return new Array(count).fill(0);

    for (let i = 0; i < count; i++) v[i] = y[i] / norm;

    if (iter > 0 && Math.abs(norm - lambda) < 1e-10) break;
    lambda = norm;
  }

  const score = v.reduce((acc, val, i) => acc + val * (adjacency[i] ? adjacency[i].length : 0), 0);
  if (score < 0) v = v.map(x => -x);

  return v;
}

function standardise(arr) {
  const n = arr.length;
  if (!n) return [];
  let mean = 0;
  for (let i = 0; i < n; i++) mean += arr[i];
  mean /= n;
  let varsum = 0;
  for (let i = 0; i < n; i++) varsum += (arr[i] - mean) * (arr[i] - mean);
  const sd = Math.sqrt(varsum / n);
  if (sd < 1e-12) return new Array(n).fill(0);
  return arr.map(x => (x - mean) / sd);
}

if (typeof globalThis !== "undefined" && globalThis.__TCT_SWING_TEST__) {
  globalThis.TCT_ADJ = {
    createRng, hashString, createElectionRng, randn, randnHeavy,
    clampVal, logit, invLogit, getDivision, STATE_PO_TO_DIVISION,
    buildCountyAdjacency, diffuseNoise, leadingSpatialEigenvector, standardise
  };
}

function getPmTilesUrl(year) {
  return PMTILES_URLS[year] || "https://files.catbox.moe/p5rcjl.gz";
}

function getCdGeojsonUrl(vintage) {
  return `${CD_GEOJSON_BASE}/cd_${vintage}_albers.geojson`;
}

function getCdVotesUrl(year, vintage) {
  return `${CD_VOTES_BASE}/cd_votes_${year}_${vintage}.json`;
}

// helper to normalize and match CD codes (e.g., "IL-01" matches "IL-1" or "IL01")
function normalizeCdCode(cd) {
  if (!cd) return "";
  const str = String(cd).toUpperCase().trim().replace(/[-\s]/g, '');
  const m = str.match(/^([A-Z]{2})(AL|0*(\d+))$/);
  if (m) {
    const state = m[1];
    const num = m[2] === "AL" ? "AL" : String(parseInt(m[3], 10)).padStart(2, '0');
    return `${state}-${num}`;
  }
  return str;
}

function matchCdCodes(cd1, cd2) {
  if (!cd1 || !cd2) return false;
  return normalizeCdCode(cd1) === normalizeCdCode(cd2);
}

function getFeatureCdCode(f) {
  if (!f || !f.properties) return null;
  const p = f.properties;

  // check direct standard properties
  if (p.name && /^[A-Z]{2}-(AL|\d{1,2})$/i.test(p.name)) return normalizeCdCode(p.name);
  if (p.cd_code) return normalizeCdCode(p.cd_code);
  if (p.CD_CODE) return normalizeCdCode(p.CD_CODE);
  if (p.cd && /^[A-Z]{2}-(AL|\d{1,2})$/i.test(p.cd)) return normalizeCdCode(p.cd);

  const stateVal = p.state || p.STATE || p.state_po || p.STATE_PO;
  const cdVal = p.cd !== undefined ? p.cd : p.CD;
  if (stateVal && cdVal !== undefined) {
    const stPo = String(stateVal).toUpperCase();
    if (STATE_PO_TO_FIPS[stPo]) {
      const cdStr = String(cdVal).toUpperCase() === "AL" ? "AL" : String(parseInt(cdVal, 10)).padStart(2, '0');
      return `${stPo}-${cdStr}`;
    }
  }

  // parse and normalize from GEOID (e.g. "0101" or "01001" or "3622")
  if (p.GEOID) {
    const geoid = String(p.GEOID);
    if (geoid.length >= 4) {
      const stFips = geoid.slice(0, 2);
      const cdNum = geoid.slice(2);
      const stPo = STATE_FIPS_TO_PO[stFips];
      if (stPo) {
        const numVal = parseInt(cdNum, 10);
        const cdStr = (isNaN(numVal) || numVal === 0) ? "AL" : String(numVal).padStart(2, '0');
        return `${stPo}-${cdStr}`;
      }
    }
  }

  // parse and normalize from STATEFP + CD field combo
  if (p.STATEFP) {
    const stPo = STATE_FIPS_TO_PO[p.STATEFP];
    let cdNum = p.CDFP || p.CD || p.CD118FP || p.CD119FP || p.CD117FP || p.CD116FP || p.CD115FP;
    if (stPo && cdNum !== undefined) {
      const numVal = parseInt(cdNum, 10);
      const cdStr = (isNaN(numVal) || numVal === 0) ? "AL" : String(numVal).padStart(2, '0');
      return `${stPo}-${cdStr}`;
    }
  }

  return null;
}

// helper to approximate geographic center of unprojected geometries
function getGeographicCentroid(geometry) {
  let sumX = 0, sumY = 0, count = 0;
  function processRings(rings) {
    rings.forEach(ring => {
      ring.forEach(pt => {
        if (Array.isArray(pt) && isFinite(pt[0]) && isFinite(pt[1])) {
          sumX += pt[0];
          sumY += pt[1];
          count++;
        }
      });
    });
  }
  if (geometry.type === "Polygon") {
    processRings(geometry.coordinates);
  } else if (geometry.type === "MultiPolygon") {
    geometry.coordinates.forEach(poly => processRings(poly));
  }
  return count > 0 ? [sumX / count, sumY / count] : null;
}

// this is to project WGS84 geographic coordinates onto the flat MapLibre screen canvas
function projectGeoJsonToScreen(geojson) {
  const proj = d3.geoAlbersUsa().scale(1300).translate([487.5, 305]);

  function projectPt(pt) {
    if (!Array.isArray(pt) || pt.length < 2) return pt;
    const projected = proj(pt);
    if (projected && isFinite(projected[0]) && isFinite(projected[1])) {
      // flip the vertical y-axis to align D3's top-down space with MapLibre's bottom-up space
      return [projected[0] / 100, (610 - projected[1]) / 100];
    }
    return [0, 0];
  }

  function projectCoords(coords, depth) {
    if (depth === 0) {
      return projectPt(coords);
    }
    return coords.map(c => projectCoords(c, depth - 1));
  }

  geojson.features.forEach(f => {
    if (!f.geometry || !f.geometry.coordinates) return;
    const type = f.geometry.type;
    if (type === "Polygon") {
      f.geometry.coordinates = projectCoords(f.geometry.coordinates, 2);
    } else if (type === "MultiPolygon") {
      f.geometry.coordinates = projectCoords(f.geometry.coordinates, 3);
    }
  });
}

function normalizeGeoid(geoid) {
  let s = String(geoid || "").trim();
  if (s.length === 11 && /^\d+$/.test(s)) return "0" + s;
  if (s.length < 12 && /^\d+$/.test(s)) return s.padStart(12, "0");
  return s;
}

// approximate district weights from county shapes and district GeoJSON
function generateDistrictVotesTable(geojson, usCounties, fipsResults, proxyVotesTable, refGeojson, refVotesTable) {
  if (!geojson || !geojson.features) return {};

  // index for proxy votes
  const proxyLookup = new Map();
  if (proxyVotesTable) {
    const normalizeFips = f => String(f).replace(/\D/g, '').padStart(5, '0');
    const normalizeCd = cd => String(cd).toUpperCase().replace(/[-\s]/g, '');

    for (const k1 in proxyVotesTable) {
      const val = proxyVotesTable[k1];
      const isK1Fips = /^\d+$/.test(k1) || /^(US)?\d{4,5}$/i.test(k1);

      if (isK1Fips) {
        const fips = normalizeFips(k1);
        if (typeof val === 'object' && val !== null) {
          for (const cd in val) {
            proxyLookup.set(`${fips}_${normalizeCd(cd)}`, parseProxyVotes(val[cd]));
          }
        }
      } else {
        const cd = normalizeCd(k1);
        if (typeof val === 'object' && val !== null) {
          for (const fips in val) {
            proxyLookup.set(`${normalizeFips(fips)}_${cd}`, parseProxyVotes(val[fips]));
          }
        }
      }
    }
  }

  const table = {};

  // helper to calculate geometry 2D bounding boxes
  function getGeomBbox(geom) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    function processRings(rings) {
      rings.forEach(ring => {
        ring.forEach(pt => {
          if (Array.isArray(pt) && isFinite(pt[0]) && isFinite(pt[1])) {
            if (pt[0] < minX) minX = pt[0];
            if (pt[0] > maxX) maxX = pt[0];
            if (pt[1] < minY) minY = pt[1];
            if (pt[1] > maxY) maxY = pt[1];
          }
        });
      });
    }
    if (geom.type === "Polygon") {
      processRings(geom.coordinates);
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach(poly => processRings(poly));
    }
    return [minX, minY, maxX, maxY];
  }

  function inBbox(pt, bbox) {
    return pt[0] >= bbox[0] && pt[0] <= bbox[2] && pt[1] >= bbox[1] && pt[1] <= bbox[3];
  }

  function getPieceWeight(val) {
    if (typeof val === 'number') return isFinite(val) ? val : 0;
    if (val && typeof val === 'object') {
      const w = (Number(val.dem) || 0) + (Number(val.rep) || 0) + (Number(val.other) || 0);
      return isFinite(w) ? w : 0;
    }
    return 0;
  }

  // helper to parse proxy votes
  function parseProxyVotes(obj) {
    if (!obj) return null;
    if (Array.isArray(obj)) {
      const dem = Number(obj[0] || 0);
      const rep = Number(obj[1] || 0);
      const total = Number(obj[2] || 0);
      const other = Math.max(0, total - dem - rep);
      return { dem, rep, other };
    }
    if (typeof obj === 'object') {
      const dem = Number(obj.dem || obj.d || obj.votes_dem || obj.dem_votes || obj.votes_d || 0);
      const rep = Number(obj.rep || obj.r || obj.votes_rep || obj.rep_votes || obj.votes_r || 0);
      const other = Number(obj.other || obj.oth || obj.o || obj.votes_other || obj.other_votes || obj.votes_o || obj.votes_oth || 0);
      return { dem, rep, other };
    }
    return null;
  }

  // group CD features by State PO, normalize IDs, and precompute bounding boxes
  const cdsByState = {};
  geojson.features.forEach(f => {
    const cdCode = getFeatureCdCode(f);
    if (!cdCode) return;
    f.properties.cd_code = cdCode;

    if (f.geometry) {
      f.bbox = getGeomBbox(f.geometry);
    }

    const statePo = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2).toUpperCase();
    if (!cdsByState[statePo]) cdsByState[statePo] = [];
    cdsByState[statePo].push(f);
    table[cdCode] = {};
  });

  // pre-process reference district features
  const refCdsByState = {};
  const refCdLookup = {};
  let refIsGeographic = false;

  if (refGeojson && refGeojson.features) {
    refGeojson.features.forEach(f => {
      const cdCode = getFeatureCdCode(f);
      if (!cdCode) return;
      f.properties.cd_code = cdCode;
      refCdLookup[cdCode] = f;

      if (f.geometry) {
        f.bbox = getGeomBbox(f.geometry);
      }

      const statePo = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2).toUpperCase();
      if (!refCdsByState[statePo]) refCdsByState[statePo] = [];
      refCdsByState[statePo].push(f);
    });

    // detect reference coordinate system
    const refFirstGeom = refGeojson.features[0]?.geometry;
    let refFirstPt = null;
    if (refFirstGeom && refFirstGeom.coordinates) {
      if (refFirstGeom.type === "Polygon") refFirstPt = refFirstGeom.coordinates[0][0];
      else if (refFirstGeom.type === "MultiPolygon") refFirstPt = refFirstGeom.coordinates[0][0][0];
    }

    if (refFirstPt && Array.isArray(refFirstPt) && isFinite(refFirstPt[0]) && refFirstPt[0] < 0 && refFirstPt[0] >= -180) {
      refIsGeographic = true;
    }

    // compute reference CD centroids in their native coordinate system
    refGeojson.features.forEach(f => {
      if (!f.centroid && f.geometry) {
        try {
          f.centroid = getGeographicCentroid(f.geometry);
        } catch (err) {
          f.centroid = null;
        }
      }
    });
  }

  const albersProj = d3.geoAlbersUsa().scale(1300).translate([487.5, 305]);

  // parse reference votes table into a lookup: refCdCode → fips → {dem, rep, other}
  const refPartisanLookup = {};
  if (refVotesTable && typeof refVotesTable === 'object') {
    for (const k1 in refVotesTable) {
      const innerObj = refVotesTable[k1];
      if (!innerObj || typeof innerObj !== 'object') continue;

      const isK1Fips = /^\d+$/.test(k1) || /^(US)?\d{4,5}$/i.test(k1);

      if (isK1Fips) {
        const cleanFips = String(k1).replace(/\D/g, '').padStart(5, '0');
        for (const cdCode in innerObj) {
          const cleanCd = String(cdCode).toUpperCase().replace(/[-\s]/g, '');
          const pv = parseProxyVotes(innerObj[cdCode]);
          if (pv) {
            if (!refPartisanLookup[cleanCd]) refPartisanLookup[cleanCd] = {};
            refPartisanLookup[cleanCd][cleanFips] = pv;
          }
        }
      } else {
        const cleanCd = String(k1).toUpperCase().replace(/[-\s]/g, '');
        if (!refPartisanLookup[cleanCd]) refPartisanLookup[cleanCd] = {};
        for (const fips in innerObj) {
          const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
          const pv = parseProxyVotes(innerObj[fips]);
          if (pv) {
            refPartisanLookup[cleanCd][cleanFips] = pv;
          }
        }
      }
    }
  }

  const countyPartisanBaseline = {};
  for (const cleanCd in refPartisanLookup) {
    for (const fips in refPartisanLookup[cleanCd]) {
      const pv = refPartisanLookup[cleanCd][fips];
      if (!pv) continue;
      if (!countyPartisanBaseline[fips]) countyPartisanBaseline[fips] = { dem: 0, rep: 0, other: 0 };
      countyPartisanBaseline[fips].dem += pv.dem;
      countyPartisanBaseline[fips].rep += pv.rep;
      countyPartisanBaseline[fips].other += pv.other;
    }
  }

  function getCountyBaselineSplit(fips) {
    const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
    const agg = countyPartisanBaseline[cleanFips];
    if (!agg) return null;
    const total = agg.dem + agg.rep + agg.other;
    if (!(total > 0)) return null;
    return { dem: agg.dem / total, rep: agg.rep / total, other: agg.other / total };
  }

  const countiesByState = {};
  usCounties.forEach(c => {
    const fips = String(c.id || c.fips || "").padStart(5, '0');
    const res = fipsResults[fips];
    const statePo = res ? res.state_po : (STATE_FIPS_TO_PO[fips.slice(0, 2)] || "");
    if (!statePo) return;

    if (!countiesByState[statePo]) countiesByState[statePo] = [];
    countiesByState[statePo].push(c);
  });

  // helpers for spatial point-in-polygon
  function pointInPoly(pt, ring) {
    let x = pt[0], y = pt[1], inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      let xi = ring[i][0], yi = ring[i][1];
      let xj = ring[j][0], yj = ring[j][1];
      let intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointInGeom(pt, geom) {
    if (!geom || !geom.coordinates) return false;
    if (geom.type === "Polygon") {
      if (!pointInPoly(pt, geom.coordinates[0])) return false;
      for (let i = 1; i < geom.coordinates.length; i++) {
        if (pointInPoly(pt, geom.coordinates[i])) return false;
      }
      return true;
    } else if (geom.type === "MultiPolygon") {
      for (let k = 0; k < geom.coordinates.length; k++) {
        let poly = geom.coordinates[k];
        if (pointInPoly(pt, poly[0])) {
          let inHole = false;
          for (let i = 1; i < poly.length; i++) {
            if (pointInPoly(pt, poly[i])) { inHole = true; break; }
          }
          if (!inHole) return true;
        }
      }
      return false;
    }
    return false;
  }

  // dynamic coordinate system classification
  const firstGeom = geojson.features[0]?.geometry;
  let coordinateSystem = "unknown"; // "scaled-screen", "raw-screen", "geographic", "projected-meters"
  let firstPt = null;

  if (firstGeom && firstGeom.coordinates) {
    if (firstGeom.type === "Polygon") {
      firstPt = firstGeom.coordinates[0][0];
    } else if (firstGeom.type === "MultiPolygon") {
      firstPt = firstGeom.coordinates[0][0][0];
    }
  }

  if (firstPt && Array.isArray(firstPt) && isFinite(firstPt[0])) {
    const x = firstPt[0];
    const y = firstPt[1];
    if (x >= 0 && x <= 12 && y >= 0 && y <= 8) {
      coordinateSystem = "scaled-screen";
    } else if (x > 12 && x <= 1000 && y >= 0 && y <= 650) {
      coordinateSystem = "raw-screen";
    } else if (x < 0 && x >= -180 && y >= 0 && y <= 90) {
      coordinateSystem = "geographic";
    } else {
      coordinateSystem = "projected-meters";
    }
  }

  const proj = coordinateSystem === "geographic" ? d3.geoAlbersUsa().scale(1300).translate([487.5, 305]) : null;
  const pathGenerator = proj ? d3.geoPath(proj) : d3.geoPath();

  // intersect counties and CDs
  for (const statePo in cdsByState) {
    const stateCds = cdsByState[statePo];
    const stateCounties = countiesByState[statePo] || [];

    if (stateCds.length === 0 || stateCounties.length === 0) continue;

    // single CD state (e.g. At-Large)
    if (stateCds.length === 1) {
      const cdCode = stateCds[0].properties.cd_code;
      stateCounties.forEach(c => {
        const fips = String(c.id || c.fips || "").padStart(5, '0');
        table[cdCode][fips] = 1.0;
      });
      continue;
    }

    // calculate CD centroids in screen coordinates
    stateCds.forEach(f => {
      if (!f.centroid) {
        try {
          const cent = pathGenerator.centroid(f);
          if (cent && isFinite(cent[0]) && isFinite(cent[1])) {
            if (coordinateSystem === "scaled-screen") {
              // convert back to [0, 975] screen coordinate space
              f.centroid = [cent[0] * 100, 610 - (cent[1] * 100)];
            } else {
              f.centroid = cent;
            }
          }
        } catch (err) {
          f.centroid = null;
        }

        // if projection fails, estimate centroid manually
        if (!f.centroid && f.geometry) {
          try {
            const geoCent = getGeographicCentroid(f.geometry);
            if (geoCent) {
              if (coordinateSystem === "geographic" && proj) {
                const cent = proj(geoCent);
                f.centroid = (cent && isFinite(cent[0]) && isFinite(cent[1])) ? cent : null;
              } else if (coordinateSystem === "scaled-screen") {
                f.centroid = [geoCent[0] * 100, 610 - (geoCent[1] * 100)];
              } else {
                f.centroid = geoCent;
              }
            }
          } catch (err) {
            f.centroid = null;
          }
        }
      }
    });

    const sharedPathGenerator = d3.geoPath(); // path generator for bounds & centroids

    // multi-CD state matching
    stateCounties.forEach(c => {
      const fips = String(c.id || c.fips || "").padStart(5, '0');
      let cent = c.centroid;
      if (!cent && c.geometry) {
        try {
          const pathCent = sharedPathGenerator.centroid(c);
          if (isFinite(pathCent[0]) && isFinite(pathCent[1])) cent = pathCent;
        } catch (err) { }
      }
      if (!cent) return;

      let bbox;
      try {
        bbox = sharedPathGenerator.bounds(c);
      } catch (err) {
        bbox = [[cent[0] - 2, cent[1] - 2], [cent[0] + 2, cent[1] + 2]];
      }

      const candidateCds = [];
      {
        const cb = [bbox[0][0], bbox[0][1], bbox[1][0], bbox[1][1]];
        const cc = coordinateSystem === "scaled-screen"
          ? [bbox[0][0] / 100, (610 - bbox[1][1]) / 100, bbox[1][0] / 100, (610 - bbox[0][1]) / 100]
          : cb;
        for (let i = 0; i < stateCds.length; i++) {
          const cdFeat = stateCds[i];
          if (!cdFeat.bbox) continue;
          const b = cdFeat.bbox;
          if (b[0] <= cc[2] && b[2] >= cc[0] && b[1] <= cc[3] && b[3] >= cc[1]) {
            candidateCds.push(cdFeat);
          }
        }
      }

      const TINY_GRID = 7;
      const MID_GRID = 13;
      const BIG_GRID = 21;

      const cdHits = {};
      const refCdHits = {};
      let totalHits = 0;

      candidateCds.forEach(cdFeat => {
        const cb = cdFeat.bbox;
        const w = cb[2] - cb[0];
        const h = cb[3] - cb[1];
        const span = Math.max(w, h);

        let gridSize;
        if (span <= 8) gridSize = TINY_GRID;
        else if (span <= 30) gridSize = MID_GRID;
        else gridSize = BIG_GRID;

        let wx0 = cb[0], wy0 = cb[1], wx1 = cb[2], wy1 = cb[3];
        const cc = coordinateSystem === "scaled-screen"
          ? [bbox[0][0] / 100, (610 - bbox[1][1]) / 100, bbox[1][0] / 100, (610 - bbox[0][1]) / 100]
          : [bbox[0][0], bbox[0][1], bbox[1][0], bbox[1][1]];
        wx0 = Math.max(wx0, cc[0]); wy0 = Math.max(wy0, cc[1]);
        wx1 = Math.min(wx1, cc[2]); wy1 = Math.min(wy1, cc[3]);
        if (!(wx1 > wx0) || !(wy1 > wy0)) return;

        const stepX = (wx1 - wx0) / (gridSize - 1);
        const stepY = (wy1 - wy0) / (gridSize - 1);

        let hits = 0;
        for (let gx = 0; gx < gridSize; gx++) {
          for (let gy = 0; gy < gridSize; gy++) {
            const cdPt = [wx0 + gx * stepX, wy0 + gy * stepY];
            if (!inBbox(cdPt, cb)) continue;
            if (!pointInGeom(cdPt, cdFeat.geometry)) continue;

            const countyPt = coordinateSystem === "scaled-screen"
              ? [cdPt[0] * 100, 610 - (cdPt[1] * 100)]
              : (coordinateSystem === "geographic" && proj ? proj(cdPt) : cdPt);
            if (!countyPt || !isFinite(countyPt[0]) || !isFinite(countyPt[1])) continue;
            if (!pointInGeom(countyPt, c.geometry)) continue;

            const hitCdCode = cdFeat.properties.cd_code;
            hits++;

            if (Object.keys(refCdsByState).length > 0) {
              const refCds = refCdsByState[statePo] || [];
              let refTestPt = null;
              if (refIsGeographic) {
                if (coordinateSystem === "geographic" && proj) {
                  refTestPt = cdPt;
                } else {
                  refTestPt = albersProj.invert(countyPt);
                }
              } else {
                refTestPt = cdPt;
              }

              if (refTestPt && isFinite(refTestPt[0]) && isFinite(refTestPt[1])) {
                for (let i = 0; i < refCds.length; i++) {
                  const refFeat = refCds[i];
                  if (refFeat.bbox && !inBbox(refTestPt, refFeat.bbox)) continue;
                  if (pointInGeom(refTestPt, refFeat.geometry)) {
                    const key = hitCdCode + "||" + refFeat.properties.cd_code;
                    refCdHits[key] = (refCdHits[key] || 0) + 1;
                    break;
                  }
                }
              }
            }
          }
        }

        if (hits > 0) {
          const hitCdCode = cdFeat.properties.cd_code;
          cdHits[hitCdCode] = (cdHits[hitCdCode] || 0) + hits;
          totalHits += hits;
        }
      });

      if (totalHits > 0) {
        // convert flat hit counts to partisan splits using reference data
        const hasRefData = Object.keys(refPartisanLookup).length > 0 && Object.keys(refCdHits).length > 0;

        if (hasRefData) {
          for (const cdCode in cdHits) {
            const refMatches = {};
            for (const key in refCdHits) {
              const parts = key.split("||");
              if (parts[0] === cdCode) {
                refMatches[parts[1]] = refCdHits[key];
              }
            }

            // try to build a partisan split from the reference data
            let totalRefDem = 0, totalRefRep = 0, totalRefOth = 0;
            let totalRefWeight = 0;
            let hasAnyRefMatch = false;

            for (const refCdCode in refMatches) {
              const refWeight = refMatches[refCdCode];
              const cleanRefCd = String(refCdCode).toUpperCase().replace(/[-\s]/g, '');
              const refPartisan = refPartisanLookup[cleanRefCd] ? refPartisanLookup[cleanRefCd][fips] : null;

              if (refPartisan) {
                totalRefDem += refPartisan.dem * refWeight;
                totalRefRep += refPartisan.rep * refWeight;
                totalRefOth += refPartisan.other * refWeight;
                totalRefWeight += refWeight;
                hasAnyRefMatch = true;
              }
            }

            if (hasAnyRefMatch && totalRefWeight > 0) {
              // normalize the partisan split
              const spatialWeight = cdHits[cdCode] / totalHits;
              const totalRefVotes = totalRefDem + totalRefRep + totalRefOth;

              if (totalRefVotes > 0) {
                table[cdCode][fips] = {
                  dem: (totalRefDem / totalRefVotes) * spatialWeight,
                  rep: (totalRefRep / totalRefVotes) * spatialWeight,
                  other: (totalRefOth / totalRefVotes) * spatialWeight,
                  _xw: true
                };
              } else {
                table[cdCode][fips] = spatialWeight;
              }
            } else {
              // try direct CD code match fallback
              const cleanCdCode = String(cdCode).toUpperCase().replace(/[-\s]/g, '');
              const directRef = refPartisanLookup[cleanCdCode] ? refPartisanLookup[cleanCdCode][fips] : null;
              if (directRef) {
                const spatialWeight = cdHits[cdCode] / totalHits;
                const totalRef = directRef.dem + directRef.rep + directRef.other;
                if (totalRef > 0) {
                  table[cdCode][fips] = {
                    dem: (directRef.dem / totalRef) * spatialWeight,
                    rep: (directRef.rep / totalRef) * spatialWeight,
                    other: (directRef.other / totalRef) * spatialWeight,
                    _xw: true
                  };
                } else {
                  table[cdCode][fips] = spatialWeight;
                }
              } else {
                table[cdCode][fips] = cdHits[cdCode] / totalHits;
              }
            }
          }
        } else {
          for (const cdCode in cdHits) {
            table[cdCode][fips] = cdHits[cdCode] / totalHits;
          }
        }
      } else {
        // border-splitting fallback via inverse distance weighting (IDW)
        const cdDists = [];
        stateCds.forEach(cdFeat => {
          if (cdFeat.centroid) {
            const dx = cdFeat.centroid[0] - cent[0];
            const dy = cdFeat.centroid[1] - cent[1];
            const distSq = dx * dx + dy * dy;
            cdDists.push({ cdCode: cdFeat.properties.cd_code, dist: Math.sqrt(distSq) });
          }
        });

        cdDists.sort((a, b) => a.dist - b.dist);

        if (cdDists.length > 0) {
          const closest = cdDists[0];
          const second = cdDists[1];

          // if the second closest district is far away, the county is safely inside the closest district
          if (!second || (second.dist / Math.max(0.1, closest.dist)) > 2.5) {
            table[closest.cdCode][fips] = 1.0;
          } else if (second && !cdDists[2]) {
            const invClosest = 1 / (closest.dist * closest.dist || 0.01);
            const invSecond = 1 / (second.dist * second.dist || 0.01);
            const sumInv = invClosest + invSecond;

            table[closest.cdCode][fips] = invClosest / sumInv;
            table[second.cdCode][fips] = invSecond / sumInv;
          } else {
            // otherwise, the county is split/on the border, so smoothly distribute weights using IDW
            const topN = cdDists.slice(0, Math.min(4, cdDists.length));
            let sumInv = 0;
            const invDists = topN.map(d => {
              const inv = 1 / (d.dist || 0.01);
              sumInv += inv;
              return { cdCode: d.cdCode, inv };
            });
            invDists.forEach(({ cdCode, inv }) => {
              table[cdCode][fips] = inv / sumInv;
            });
          }
        }
      }
    });
  }

  // inject proxy split proportions if available
  if (proxyVotesTable || Object.keys(countyPartisanBaseline).length > 0) {
    for (const cdCode in table) {
      const fipsList = table[cdCode];
      for (const fips in fipsList) {
        const val = fipsList[fips];
        if (typeof val !== 'number' || !(val > 0)) continue;

        const split = getCountyBaselineSplit(fips);
        if (!split) continue;

        table[cdCode][fips] = {
          dem: split.dem * val,
          rep: split.rep * val,
          other: split.other * val,
          _xw: true
        };
      }
    }
  }

  // ensure geographically small or unmatched districts are not left empty
  for (const cdCode in table) {
    const assignedCounties = Object.keys(table[cdCode]);
    if (assignedCounties.length === 0) {
      const statePo = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2).toUpperCase();
      const stateCds = cdsByState[statePo] || [];
      const cdFeat = stateCds.find(f => f.properties.cd_code === cdCode);

      if (cdFeat && cdFeat.centroid) {
        const stateCounties = countiesByState[statePo] || [];
        let matchedCountyFips = null;

        // find which county actually contains the CD's centroid
        for (let i = 0; i < stateCounties.length; i++) {
          const c = stateCounties[i];
          if (c.geometry && pointInGeom(cdFeat.centroid, c.geometry)) {
            matchedCountyFips = String(c.id || c.fips || "").padStart(5, '0');
            break;
          }
        }

        // fallback check: centroid distance check
        if (!matchedCountyFips) {
          let minDistance = Infinity;
          stateCounties.forEach(c => {
            const fips = String(c.id || c.fips || "").padStart(5, '0');
            const cent = c.centroid;
            if (cent) {
              const dx = cdFeat.centroid[0] - cent[0];
              const dy = cdFeat.centroid[1] - cent[1];
              const distSq = dx * dx + dy * dy;
              if (distSq < minDistance) {
                minDistance = distSq;
                matchedCountyFips = fips;
              }
            }
          });
        }

        if (matchedCountyFips) {
          const split = getCountyBaselineSplit(matchedCountyFips);
          table[cdCode][matchedCountyFips] = split
            ? { dem: split.dem, rep: split.rep, other: split.other, _xw: true }
            : 1.0;
        }
      }
    }
  }

  // urban district rescue pass
  for (const statePo in cdsByState) {
    const stateCds = cdsByState[statePo];
    const stateCounties = countiesByState[statePo] || [];
    if (stateCds.length <= 2) continue;

    stateCounties.forEach(c => {
      const fips = String(c.id || c.fips || "").padStart(5, '0');
      if (!c.centroid) return;

      let claimingCds = 0;
      let totalWeight = 0;
      for (const cdCode in table) {
        if (table[cdCode][fips] !== undefined) {
          claimingCds++;
          totalWeight += (typeof table[cdCode][fips] === 'number' ? table[cdCode][fips] : 0);
        }
      }

      const countyBboxRaw = c.bbox || (() => {
        try { const b = d3.geoPath().bounds(c); return [b[0][0], b[0][1], b[1][0], b[1][1]]; } catch (e) { return null; }
      })();
      if (!countyBboxRaw) return;

      let countyBboxForOverlap;
      if (coordinateSystem === "geographic") {
        const corners = [
          albersProj.invert([countyBboxRaw[0], countyBboxRaw[1]]),
          albersProj.invert([countyBboxRaw[0], countyBboxRaw[3]]),
          albersProj.invert([countyBboxRaw[2], countyBboxRaw[1]]),
          albersProj.invert([countyBboxRaw[2], countyBboxRaw[3]])
        ].filter(p => p && isFinite(p[0]) && isFinite(p[1]));

        if (corners.length >= 2) {
          const xs = corners.map(p => p[0]);
          const ys = corners.map(p => p[1]);
          countyBboxForOverlap = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
        } else {
          countyBboxForOverlap = null;
        }
      } else if (coordinateSystem === "scaled-screen") {
        countyBboxForOverlap = [
          countyBboxRaw[0] / 100,
          (610 - countyBboxRaw[3]) / 100,
          countyBboxRaw[2] / 100,
          (610 - countyBboxRaw[1]) / 100
        ];
      } else {
        countyBboxForOverlap = countyBboxRaw;
      }
      if (!countyBboxForOverlap) return;

      let overlappingCds = 0;
      const overlapCds = [];
      for (let i = 0; i < stateCds.length; i++) {
        const cdFeat = stateCds[i];
        if (!cdFeat.bbox) continue;
        const cb = cdFeat.bbox;
        if (cb[0] <= countyBboxForOverlap[2] && cb[2] >= countyBboxForOverlap[0] &&
          cb[1] <= countyBboxForOverlap[3] && cb[3] >= countyBboxForOverlap[1]) {
          overlappingCds++;
          const xOverlap = Math.max(0, Math.min(cb[2], countyBboxForOverlap[2]) - Math.max(cb[0], countyBboxForOverlap[0]));
          const yOverlap = Math.max(0, Math.min(cb[3], countyBboxForOverlap[3]) - Math.max(cb[1], countyBboxForOverlap[1]));
          const area = xOverlap * yOverlap;
          overlapCds.push({ cdCode: cdFeat.properties.cd_code, area });
        }
      }

      if (overlappingCds >= 3 && claimingCds < overlappingCds) {
        const totalArea = overlapCds.reduce((s, d) => s + d.area, 0);
        if (totalArea > 0) {
          const hasProxyData = {};
          for (const cdCode in table) {
            if (table[cdCode][fips] !== undefined && typeof table[cdCode][fips] !== 'number') {
              hasProxyData[cdCode] = true;
            }
          }

          overlapCds.forEach(({ cdCode, area }) => {
            if (!hasProxyData[cdCode]) {
              const weight = area / totalArea;
              const existing = table[cdCode][fips];
              if (existing === undefined || typeof existing === 'number') {
                if (typeof existing === 'number' && existing > 0) {
                  table[cdCode][fips] = existing * 0.5 + weight * 0.5;
                } else {
                  table[cdCode][fips] = weight;
                }
              }
            }
          });

          let flatSum = 0;
          const flatEntries = {};
          for (const cdCode in table) {
            if (table[cdCode][fips] !== undefined && typeof table[cdCode][fips] === 'number' && !hasProxyData[cdCode]) {
              flatSum += table[cdCode][fips];
              flatEntries[cdCode] = table[cdCode][fips];
            }
          }
          if (flatSum > 0) {
            for (const cdCode in flatEntries) {
              table[cdCode][fips] = flatEntries[cdCode] / flatSum;
            }
          }
        }
      }
    });
  }

  const countyWeightTotals = {};
  for (const cdCode in table) {
    const fipsList = table[cdCode];
    for (const fips in fipsList) {
      const val = fipsList[fips];
      if (val === undefined || val === null) continue;
      const w = getPieceWeight(val);
      if (!(w > 0)) continue;
      countyWeightTotals[fips] = (countyWeightTotals[fips] || 0) + w;
    }
  }

  for (const cdCode in table) {
    const fipsList = table[cdCode];
    for (const fips in fipsList) {
      const val = fipsList[fips];
      if (val === undefined || val === null) continue;
      const total = countyWeightTotals[fips];
      if (!(total > 0) || Math.abs(total - 1) < 1e-9) continue;

      const w = getPieceWeight(val);
      if (!(w > 0)) {
        delete fipsList[fips];
        continue;
      }

      const scale = 1 / total;
      if (typeof val === 'number') {
        fipsList[fips] = val * scale;
      } else {
        fipsList[fips] = {
          dem: val.dem * scale,
          rep: val.rep * scale,
          other: val.other * scale,
          _xw: val._xw
        };
      }
    }
  }

  return table;
}

// computes district-level results with strict county-level partisan weight normalization
function computeCdMargins(table, fipsResults, demCandId, repCandId, tpCandidatesInGame) {
  const cdMargins = {};
  const cdTotals = {};
  const countyHistTotals = {}; // pre-pass aggregator for fallback county totals

  function parseVotes(obj) {
    if (!obj) return { d: 0, r: 0, o: 0 };

    if (Array.isArray(obj)) {
      const d = Number(obj[0] || 0);
      const r = Number(obj[1] || 0);
      const total = Number(obj[2] || 0);
      const o = Math.max(0, total - d - r);
      return { d, r, o };
    }

    if (typeof obj === 'object') {
      const d = Number(obj.dem || obj.d || obj.votes_dem || obj.dem_votes || obj.votes_d || 0);
      const r = Number(obj.rep || obj.r || obj.votes_rep || obj.rep_votes || obj.votes_r || 0);
      const o = Number(obj.other || obj.oth || obj.o || obj.votes_other || obj.other_votes || obj.votes_o || obj.votes_oth || 0);
      return { d, r, o };
    }

    return { d: 0, r: 0, o: 0 };
  }

  // sum up county-level totals from the loaded fallback table
  const keys = Object.keys(table || {});
  if (keys.length > 0) {
    const firstKey = keys[0];
    const firstVal = table[firstKey];

    if (Array.isArray(firstVal)) {
      for (const cdCode in table) {
        const arr = table[cdCode];
        if (Array.isArray(arr)) {
          arr.forEach(piece => {
            const fips = String(piece.fips || piece.f || "").replace(/\D/g, '').padStart(5, '0');
            const { d, r, o } = parseVotes(piece);
            if (!countyHistTotals[fips]) countyHistTotals[fips] = { dem: 0, rep: 0, other: 0 };
            countyHistTotals[fips].dem += d;
            countyHistTotals[fips].rep += r;
            countyHistTotals[fips].other += o;
          });
        }
      }
    } else if (typeof firstVal === 'object' && firstVal !== null) {
      const innerKeys = Object.keys(firstVal);
      if (innerKeys.length > 0) {
        const firstInnerKey = innerKeys[0];
        const isFirstKeyFips = /^(US)?\d{4,5}$/i.test(firstKey);
        const isInnerKeyFips = /^(US)?\d{4,5}$/i.test(firstInnerKey);

        if (isFirstKeyFips) {
          for (const fips in table) {
            const cdPieces = table[fips];
            const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
            for (const cdCode in cdPieces) {
              const { d, r, o } = parseVotes(cdPieces[cdCode]);
              if (!countyHistTotals[cleanFips]) countyHistTotals[cleanFips] = { dem: 0, rep: 0, other: 0 };
              countyHistTotals[cleanFips].dem += d;
              countyHistTotals[cleanFips].rep += r;
              countyHistTotals[cleanFips].other += o;
            }
          }
        } else if (isInnerKeyFips) {
          for (const cdCode in table) {
            const fipsList = table[cdCode];
            for (const fips in fipsList) {
              const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
              const { d, r, o } = parseVotes(fipsList[fips]);
              if (!countyHistTotals[cleanFips]) countyHistTotals[cleanFips] = { dem: 0, rep: 0, other: 0 };
              countyHistTotals[cleanFips].dem += d;
              countyHistTotals[cleanFips].rep += r;
              countyHistTotals[cleanFips].other += o;
            }
          }
        } else {
          for (const cdCode in table) {
            const val = table[cdCode];
            const { d, r, o } = parseVotes(val);

            const statePrefix = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2);

            let sumRD = 0, sumRR = 0, sumRO = 0, count = 0;
            for (const fips in fipsResults) {
              const res = fipsResults[fips];
              const isMatch = (res.state_po && res.state_po.toUpperCase() === statePrefix) || fips.startsWith(statePrefix);

              if (isMatch) {
                const rD = res.baseDem > 0 ? clampVal(res.curDem / res.baseDem, 0.1, 4.0) : 1;
                const rR = res.baseRep > 0 ? clampVal(res.curRep / res.baseRep, 0.1, 4.0) : 1;
                const rO = res.baseOth > 0 ? clampVal(res.curOth / res.baseOth, 0.1, 4.0) : 1;
                sumRD += rD; sumRR += rR; sumRO += rO;
                count++;
              }
            }
            const avgRD = count > 0 ? (sumRD / count) : 1;
            const avgRR = count > 0 ? (sumRR / count) : 1;
            const avgRO = count > 0 ? (sumRO / count) : 1;

            if (!cdTotals[cdCode]) {
              cdTotals[cdCode] = { dem: 0, rep: 0, other: 0, tp: {} };
            }
            cdTotals[cdCode].dem += d * avgRD;
            cdTotals[cdCode].rep += r * avgRR;
            cdTotals[cdCode].other += o * avgRO;

            if (tpCandidatesInGame && tpCandidatesInGame.length > 0) {
              tpCandidatesInGame.forEach(candId => {
                let sumShare = 0, fipsCount = 0;
                for (const fips in fipsResults) {
                  if (fips.startsWith(statePrefix)) {
                    const res = fipsResults[fips];
                    if (res.tpShares && res.tpShares[candId] !== undefined) {
                      sumShare += res.tpShares[candId];
                      fipsCount++;
                    }
                  }
                }
                const share = fipsCount > 0 ? (sumShare / fipsCount) : (1 / tpCandidatesInGame.length);
                cdTotals[cdCode].tp[candId] = (cdTotals[cdCode].tp[candId] || 0) + (o * avgRO * share);
              });
            }
          }
        }
      }
    }
  }

  // distribute votes using partisan piece weights
  function addPiece(cdCode, fips, pieceData) {
    if (!cdTotals[cdCode]) {
      cdTotals[cdCode] = { dem: 0, rep: 0, other: 0, tp: {} };
    }

    const cleanF = String(fips).replace(/\D/g, '').padStart(5, '0');
    const res = fipsResults[cleanF];
    if (!res) return;

    let pieceDem = 0;
    let pieceRep = 0;
    let pieceOth = 0;

    if (typeof pieceData === 'number') {
      const weight = pieceData;
      pieceDem = res.curDem * weight;
      pieceRep = res.curRep * weight;
      pieceOth = res.curOth * weight;
    } else if (pieceData && typeof pieceData === 'object' && pieceData._xw) {
      const spatialWeight = (pieceData.dem || 0) + (pieceData.rep || 0) + (pieceData.other || 0);
      const w = spatialWeight > 0 ? spatialWeight : 1.0;

      const demRef = Number(pieceData.dem) || 0;
      const repRef = Number(pieceData.rep) || 0;
      const demRatio = (demRef + repRef > 0) ? demRef / (demRef + repRef) : 0.5;

      const county2p = res.curDem + res.curRep;
      pieceDem = county2p * w * demRatio;
      pieceRep = county2p * w * (1 - demRatio);
      pieceOth = res.curOth * w;
    } else {
      const { d, r, o } = parseVotes(pieceData);
      const hist = countyHistTotals[cleanF];

      // convert to partisan segment weight shares relative to the fallback dataset
      const wD = (hist && hist.dem > 0) ? (d / hist.dem) : 0;
      const wR = (hist && hist.rep > 0) ? (r / hist.rep) : 0;
      const wO = (hist && hist.other > 0) ? (o / hist.other) : 0;

      // multiply active game county results by fallback partisan weight shares
      // falls back to raw ratio scaling if the decade segment total is 0
      pieceDem = (hist && hist.dem > 0) ? (res.curDem * wD) : (d * (res.baseDem > 0 ? res.curDem / res.baseDem : 1));
      pieceRep = (hist && hist.rep > 0) ? (res.curRep * wR) : (r * (res.baseRep > 0 ? res.curRep / res.baseRep : 1));
      pieceOth = (hist && hist.other > 0) ? (res.curOth * wO) : (o * (res.baseOth > 0 ? res.curOth / res.baseOth : 1));
    }

    cdTotals[cdCode].dem += pieceDem;
    cdTotals[cdCode].rep += pieceRep;
    cdTotals[cdCode].other += pieceOth;

    // distribute third party/other votes
    const tpShares = res.tpShares || {};
    if (tpCandidatesInGame && tpCandidatesInGame.length > 0) {
      tpCandidatesInGame.forEach(candId => {
        const share = (tpShares && tpShares[candId] !== undefined) ? tpShares[candId] : (1 / tpCandidatesInGame.length);
        cdTotals[cdCode].tp[candId] = (cdTotals[cdCode].tp[candId] || 0) + (pieceOth * share);
      });
    }
  }

  // run distribution loop
  if (keys.length > 0) {
    const firstKey = keys[0];
    const firstVal = table[firstKey];

    if (Array.isArray(firstVal)) {
      for (const cdCode in table) {
        const arr = table[cdCode];
        if (Array.isArray(arr)) {
          arr.forEach(piece => {
            const fips = String(piece.fips || piece.f || "").replace(/\D/g, '').padStart(5, '0');
            addPiece(cdCode, fips, piece);
          });
        }
      }
    } else if (typeof firstVal === 'object' && firstVal !== null) {
      const innerKeys = Object.keys(firstVal);
      if (innerKeys.length > 0) {
        const firstInnerKey = innerKeys[0];
        const isFirstKeyFips = /^(US)?\d{4,5}$/i.test(firstKey);
        const isInnerKeyFips = /^(US)?\d{4,5}$/i.test(firstInnerKey);

        if (isFirstKeyFips) {
          for (const fips in table) {
            const cdPieces = table[fips];
            for (const cdCode in cdPieces) {
              addPiece(cdCode, fips, cdPieces[cdCode]);
            }
          }
        } else if (isInnerKeyFips) {
          for (const cdCode in table) {
            const fipsList = table[cdCode];
            for (const fips in fipsList) {
              addPiece(cdCode, fips, fipsList[fips]);
            }
          }
        }
      }
    }
  }

  for (const cdCode in cdTotals) {
    const { dem, rep, other, tp } = cdTotals[cdCode];
    const total = dem + rep + other;
    const margin = total > 0 ? (dem - rep) / total : 0;
    cdMargins[cdCode] = { dem, rep, other, tp, margin };
  }

  return cdMargins;
}

function getCustomPreference(key, defaultVal) {
  try {
    const prefs = JSON.parse(localStorage.getItem('tml_custom_preferences')) || {};
    return prefs.hasOwnProperty(key) ? prefs[key] : defaultVal;
  } catch (e) {
    return defaultVal;
  }
}

// suspends map re-renders while painting states or adjusting sliders
let isUserInteracting = false;
window.addEventListener("pointerdown", (e) => {
  if (e.target && (e.target.tagName === "INPUT" || e.target.closest("#map_controls") || e.target.closest("#redraw_panel") || e.target.closest("#cd_vintage_selector") || e.target.closest("#more_modes_selector"))) {
    isUserInteracting = true;
  }
}, { capture: true });
window.addEventListener("pointerup", () => {
  if (isUserInteracting) {
    isUserInteracting = false;
    if (window._triggerPrecinctUpdate) window._triggerPrecinctUpdate();
  }
}, { capture: true });

// inject button into DOM
function injectCountyMapButton() {
  if (!document.getElementById("county_map_button")) {
    const btn = document.createElement("button");
    btn.className = "final_menu_button";
    btn.id = "county_map_button";
    btn.textContent = "County Map";
    btn.onclick = countyMapScreenHtml;

    const ref = document.getElementById("final_election_map_button");
    if (ref) ref.parentNode.insertBefore(btn, ref.nextSibling);
  }
}

// helper to detect if active page background is dark or light
function getAdaptiveTextColor() {
  try {
    // start checking at game_window or main_content_area before falling back to body
    let el = document.getElementById("game_window") ||
      document.getElementById("main_content_area") ||
      document.body;

    while (el && el !== document) {
      const bg = window.getComputedStyle(el).backgroundColor;
      if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
        const rgb = bg.match(/\d+/g);
        if (rgb && rgb.length >= 3) {
          const r = parseInt(rgb[0], 10);
          const g = parseInt(rgb[1], 10);
          const b = parseInt(rgb[2], 10);
          const a = rgb.length >= 4 ? parseFloat(rgb[3]) : 1;
          if (a > 0) {
            // W3C perceived brightness formula
            const brightness = (r * 299 + g * 587 + b * 114) / 1000;
            return brightness < 128 ? '#ffffff' : '#000000';
          }
        }
      }
      el = el.parentElement;
    }
  } catch (e) { }
  return '#000000';
}

function getAdaptiveControlBg() {
  return getAdaptiveTextColor() === '#ffffff' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
}

// shared HTML chunks
function getMapControlsHtml(historicalYear) {
  const histShort = historicalYear ? String(historicalYear).slice(-2) : '08';
  const textColor = getAdaptiveTextColor();
  const controlBg = getAdaptiveControlBg();

  return `
        <div id="map_controls" style="display: flex; justify-content: center; flex-wrap: wrap; gap: 15px; margin-bottom: 10px; font-family: Arial, sans-serif; font-size: 14px; background: ${controlBg}; padding: 10px; border-radius: 6px; color: ${textColor}; align-items: center;">
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="choropleth" checked> Margin</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="voteshare"> Vote Share</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="binary"> Solid Colors</label>
           <label style="cursor:pointer;" title="Bivariate palette based on total votes to highlight populous areas"><input type="radio" name="map_mode" value="density"> Margin + Density</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="proportional"> Proportional</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="flipped"> Flipped</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="shift"> Shift (from '${histShort})</label>

           <select id="more_modes_selector" style="font-size:13px; border:1px solid #ccc; border-radius:3px; padding:2px; font-family:sans-serif; cursor:pointer; color:#000; background:#fff;">
               <option value="" selected>More...</option>
               <option value="redraw" style="color: #d9534f; font-weight: bold;">Redraw the States</option>
           </select>

           <select id="cd_vintage_selector" style="display:none; font-size:12px; border:1px solid #ccc; border-radius:3px; padding:2px; margin-left:10px; font-family:sans-serif; color:#000; background:#fff;"></select>
        </div>
        <p id="county_map_status" style="margin-top: 0; text-align:center; color: ${textColor};"><i>Loading map data (this may take a moment)...</i></p>
    `;
}

function getMapInstructionsHtml(mode) {
  let baseZoomText = mode === 'seamless'
    ? "<i>Scroll to zoom, click and drag to pan. Scroll all the way out to return to State Map.</i>"
    : "<i>Scroll to zoom, click and drag to pan.</i>";

  const textColor = getAdaptiveTextColor();
  const highlightColor = textColor === '#ffffff' ? '#66b2ff' : '#0056b3';

  return `
        <div id="redraw_instructions" style="margin-top:5px; font-size:12px; text-align:center; display:none; font-weight:bold; color:${highlightColor};">
            Right-Click & Drag to paint. Click to paint county, Shift+Click for state. Drag map to pan.
        </div>
        <div id="normal_instructions" style="margin-top:5px; font-size:12px; text-align:center; color:${textColor};">
            ${baseZoomText}
        </div>
    `;
}

const REDRAW_PANEL_HTML = `
    <div id="redraw_panel" style="display:none; position:absolute; top:10px; right:10px; background:rgba(255,255,255,0.95); border:2px solid #333; border-radius:6px; width:280px; max-height:330px; flex-direction:column; box-shadow: 0 4px 8px rgba(0,0,0,0.4); z-index:10; font-family:sans-serif; text-align:left;">
        <div style="padding:10px; border-bottom:1px solid #ccc; background:#f8f9fa; border-radius:4px 4px 0 0;">
            <h4 style="margin:0 0 4px 0; color:#000; display:flex; justify-content:space-between;">
                <span>🖍️ Redraw the States</span>
                <span id="rs_ev_tracker" style="font-size:12px; font-weight:normal; color:#0056b3;">0 / 538 EV</span>
            </h4>
            <div style="display:flex; gap:5px; flex-wrap:wrap; font-size:11px; margin-top:6px;">
                <button id="rs_btn_new" style="flex:1; cursor:pointer;">+ New</button>
                <button id="rs_btn_existing" style="flex:1; cursor:pointer;" title="Load actual states">Load US</button>
                <button id="rs_btn_random" style="flex:1; cursor:pointer;" title="Generate random states">Randomize</button>
                <button id="rs_btn_clear" style="flex:1; cursor:pointer; color:red;">Clear</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:10px; margin-top:8px; color:#555;">
                <div style="display:flex; gap:6px;">
                    <label style="cursor:pointer;"><input type="checkbox" id="rs_toggle_labels" checked> labels</label>
                    <label style="cursor:pointer;"><input type="checkbox" id="rs_toggle_counties"> counties</label>
                </div>
                <select id="rs_sort_mode" style="font-size:10px; border:1px solid #ccc; border-radius:3px; padding:1px;">
                    <option value="id">sort: id</option>
                    <option value="name">sort: a-z</option>
                    <option value="ev">sort: ev</option>
                </select>
            </div>
        </div>
        <div id="redraw_list" style="flex:1; overflow-y:auto; padding:5px; background:#fff;"></div>
        <div id="rs_results_panel" style="border-top:1px solid #ccc; padding:6px 8px; background:#f8f9fa; font-size:11px; font-family:sans-serif; display:none;"></div>
    </div>
`;

// determine active and historical years dynamically from current campaign session data
function getActiveYears() {
  // fall back to the top-level configured values if game data is unavailable
  let current = CURRENT_YEAR || "2012";
  let historical = HISTORICAL_YEAR || "2008";
  try {
    const electionData = window.campaignTrail_temp || window.e;
    if (electionData && electionData.election) {
      const activeY = electionData.election.year || (electionData.election.fields && electionData.election.fields.year);
      if (activeY) {
        current = String(activeY);
        historical = String(parseInt(activeY, 10) - 4);
      }
    }
  } catch (e) { }

  // adjust historical shift year dynamically if shuffler list is loaded
  if (window.MW_SHUFFLER_DATA && window.MW_SHUFFLER_DATA.years) {
    const yList = window.MW_SHUFFLER_DATA.years;
    const curYInt = parseInt(current, 10);
    if (yList.includes(curYInt)) {
      const idx = yList.indexOf(curYInt);
      if (idx > 0) {
        historical = String(yList[idx - 1]);
      }
    }
  }
  return { current, historical };
}

function getOrdinalSuffix(i) {
  const j = i % 10, k = i % 100;
  if (j === 1 && k !== 11) return i + "st";
  if (j === 2 && k !== 12) return i + "nd";
  if (j === 3 && k !== 13) return i + "rd";
  return i + "th";
}

function getDecennialCycle(vintage) {
  const v = parseInt(vintage, 10);
  if (v >= 118) return 2020;
  if (v >= 113 && v <= 117) return 2010;
  if (v >= 108 && v <= 112) return 2000;
  if (v >= 103 && v <= 107) return 1990;
  return 0;
}

function populateCdVintageSelector(year) {
  const selector = document.getElementById("cd_vintage_selector");
  if (!selector) return;

  selector.innerHTML = "";
  const vintages = [];

  for (let c = 63; c <= 119; c++) {
    const y = 1786 + c * 2;
    vintages.push({
      value: String(c),
      label: `${getOrdinalSuffix(c)} Congress (${y})`
    });
  }

  vintages.push({ value: "2026", label: "2026 (current)" });

  vintages.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v.value;
    opt.textContent = v.label;
    selector.appendChild(opt);
  });

  const yr = parseInt(year, 10);

  if (yr >= 1912 && yr <= 2024) {
    const defaultCongress = Math.floor((yr - 1786) / 2);
    selector.value = String(defaultCongress);
  } else {
    selector.value = "2026";
  }
}

// inject into election map screen
function injectCountyMapInPlace(mode) {
  const mapContainer = document.getElementById("map_container");
  if (!mapContainer || document.getElementById("county_map_wrapper")) return;

  let toggleDiv, btnState, btnCounty;

  if (mode === 'together') {
    toggleDiv = document.createElement("div");
    toggleDiv.style.cssText = "display: flex; justify-content: center; gap: 10px; margin-bottom: 10px;";
    toggleDiv.innerHTML = `
            <button class="final_menu_button" id="btn_show_state_map" style="background:#ddd; color:#000;">State Map</button>
            <button class="final_menu_button" id="btn_show_county_map">County Map</button>
        `;
    mapContainer.parentNode.insertBefore(toggleDiv, mapContainer);
    btnState = toggleDiv.querySelector("#btn_show_state_map");
    btnCounty = toggleDiv.querySelector("#btn_show_county_map");
  }

  const originalChildren = Array.from(mapContainer.children);

  const countySvgContainer = document.createElement("div");
  countySvgContainer.id = "county_map_wrapper";
  countySvgContainer.style.display = "none";
  countySvgContainer.style.width = "100%";
  countySvgContainer.style.height = "100%";
  countySvgContainer.style.position = "relative";
  countySvgContainer.style.background = "#e2e6ea";
  countySvgContainer.style.overflow = "hidden";
  countySvgContainer.innerHTML = `
        <svg id="county_svg" viewBox="0 0 975 610" style="width: 100%; height: 100%; cursor: grab;"></svg>
        ${REDRAW_PANEL_HTML}
    `;
  mapContainer.appendChild(countySvgContainer);

  const controlsDiv = document.createElement("div");
  controlsDiv.id = "county_map_bottom_controls";
  controlsDiv.style.display = "none";
  controlsDiv.style.marginTop = "10px";

  // substitute historical year dynamically in the map mode label
  const { historical } = getActiveYears();
  controlsDiv.innerHTML = getMapControlsHtml(historical) + getMapInstructionsHtml(mode);

  // populate advanced dropdown items if precincts are active for the current year
  const selectorElement = controlsDiv.querySelector("#more_modes_selector");
  if (selectorElement) {

    const districtsOption = document.createElement("option");
    districtsOption.value = "districts";
    districtsOption.textContent = "Districts";
    districtsOption.style.color = "#17a2b8";
    districtsOption.style.fontWeight = "bold";
    selectorElement.appendChild(districtsOption);
  }

  const mapFooter = document.getElementById("map_footer");
  if (mapFooter) {
    mapFooter.parentNode.insertBefore(controlsDiv, mapFooter);
  } else {
    mapContainer.parentNode.insertBefore(controlsDiv, mapContainer.nextSibling);
  }

  let countyLoaded = false;

  window._switchToStateMap = function () {
    if (_precRafId) {
      cancelAnimationFrame(_precRafId);
      _precRafId = 0;
    }
    originalChildren.forEach(c => c.style.display = '');
    countySvgContainer.style.display = "none";
    controlsDiv.style.display = "none";
    const precMapDiv = document.getElementById("precinct_map_div");
    if (precMapDiv) precMapDiv.style.display = "none";
    if (mode === 'together') {
      btnState.style.background = "#ddd";
      btnState.style.color = "#000";
      btnCounty.style.background = "";
      btnCounty.style.color = "";
    }
  };

  window._switchToCountyMap = function (zoomX, zoomY) {
    originalChildren.forEach(c => c.style.display = 'none');
    countySvgContainer.style.display = "block";
    controlsDiv.style.display = "block";
    if (mode === 'together') {
      btnCounty.style.background = "#ddd";
      btnCounty.style.color = "#000";
      btnState.style.background = "";
      btnState.style.color = "";
    }

    const handleZoom = () => {
      if (mode === 'seamless' && zoomX !== undefined && zoomY !== undefined && window._d3zoom) {
        const k = 2.5;
        const tx = zoomX - zoomX * k;
        const ty = zoomY - zoomY * k;
        d3.select("#county_svg").transition().duration(350).call(
          window._d3zoom.transform,
          d3.zoomIdentity.translate(tx, ty).scale(k)
        );
      }
      if (_activeMlMap) {
        requestAnimationFrame(() => _activeMlMap && _activeMlMap.resize());
      }
    };

    if (!countyLoaded) {
      countyLoaded = true;
      loadAndDrawCountyMap(mode).then(handleZoom);
    } else {
      handleZoom();
    }
  };

  if (mode === 'together') {
    btnState.onclick = window._switchToStateMap;
    btnCounty.onclick = () => window._switchToCountyMap();
  } else if (mode === 'seamless') {
    if (!mapContainer.dataset.countyListenersAttached) {
      mapContainer.dataset.countyListenersAttached = "true";

      // desktop: mouse wheel zoom
      mapContainer.addEventListener("wheel", (e) => {
        if (countySvgContainer.style.display === "block") return;
        if (e.deltaY < 0) {
          e.preventDefault();
          const rect = mapContainer.getBoundingClientRect();
          const rx = ((e.clientX - rect.left) / rect.width) * 975;
          const ry = ((e.clientY - rect.top) / rect.height) * 610;
          window._switchToCountyMap(rx, ry);
        }
      }, { passive: false, capture: true });

      // mobile: pinch-to-zoom and double-tap
      let initialPinchDist = null;
      let lastTap = 0;

      mapContainer.addEventListener("touchstart", (e) => {
        if (countySvgContainer.style.display === "block") return;

        // double tap to zoom
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;
        if (tapLength < 300 && tapLength > 0 && e.touches.length === 1) {
          e.preventDefault();
          const rect = mapContainer.getBoundingClientRect();
          const rx = ((e.touches[0].clientX - rect.left) / rect.width) * 975;
          const ry = ((e.touches[0].clientY - rect.top) / rect.height) * 610;
          window._switchToCountyMap(rx, ry);
        }
        lastTap = currentTime;

        // pinch to zoom initialize
        if (e.touches.length === 2) {
          initialPinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      }, { passive: false });

      mapContainer.addEventListener("touchmove", (e) => {
        if (countySvgContainer.style.display === "block" || !initialPinchDist) return;
        if (e.touches.length === 2) {
          const currentDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );

          // if user spreads fingers by more than 30px, zoom in
          if (currentDist > initialPinchDist + 30) {
            e.preventDefault();
            initialPinchDist = null;
            const rect = mapContainer.getBoundingClientRect();
            const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
            const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
            const rx = ((centerX - rect.left) / rect.width) * 975;
            const ry = ((centerY - rect.top) / rect.height) * 610;
            window._switchToCountyMap(rx, ry);
          }
        }
      }, { passive: false });

      mapContainer.addEventListener("touchend", () => { initialPinchDist = null; });
    }
  }
}

// module-level caches
const _countyMapCache = { current: {}, historical: {}, us: null };
const _spatialGraphCache = { adjacencyByFips: null, eigenvectorsByState: {} };
const _districtCache = { year: null, votes: {}, geojson: {} };
const _simCache = { signature: null, data: null };
const _customStatesCache = { states: {}, countyToCustom: {}, counter: 1 };

let _activeMlMap = null;
let _activeMlMapReady = false;
let _precinctLayersAdded = false;
let _districtLayersAdded = false;
let _fipsMultipliers = {};
let _precRafId = 0;
let _precViewDirty = true;
let _precVisCache = null;
let _precColorCache = {};
let _cdCurrentVintage = null;
let _currentDistrictMargins = {};
let _lastCdFillExpr = null;
let _lastCdFillSig = null;

function destroyActiveMlMap() {
  if (_precRafId) {
    cancelAnimationFrame(_precRafId);
    _precRafId = 0;
  }
  if (_activeMlMap) {
    try {
      _activeMlMap.remove();
    } catch (e) {
      console.warn("Could not cleanly remove MapLibre instance:", e);
    }
    _activeMlMap = null;
    _activeMlMapReady = false;
    _precinctLayersAdded = false;
    _districtLayersAdded = false;
    _precColorCache = {};
    _precVisCache = null;
    _precViewDirty = true;
    _lastCdFillExpr = null;
    _lastCdFillSig = null;
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true" || (existing.readyState && existing.readyState === "complete")) {
        return resolve();
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", (err) => reject(err), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.dataset.loaded = "false";
    s.onload = () => { s.dataset.loaded = "true"; resolve(); };
    s.onerror = (err) => reject(err);
    document.head.appendChild(s);
  });
}

function ensureMapLibreScript() {
  if (window.maplibregl) return Promise.resolve();
  if (!document.getElementById("maplibre_css")) {
    const link = document.createElement("link");
    link.id = "maplibre_css";
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/maplibre-gl@4.1.3/dist/maplibre-gl.css";
    document.head.appendChild(link);
  }
  return loadScript("https://unpkg.com/maplibre-gl@4.1.3/dist/maplibre-gl.js");
}

function ensurePmTilesScript() {
  if (window.pmtiles) return Promise.resolve();
  return loadScript("https://unpkg.com/pmtiles@3.0.3/dist/pmtiles.js");
}

function invalidateDistrictCacheIfYearChanged() {
  if (_districtCache.year !== CURRENT_YEAR) {
    _districtCache.year = CURRENT_YEAR;
    _districtCache.votes = {};
    _districtCache.geojson = {};
    _fipsMultipliers = {};
    _currentDistrictMargins = {};
    _cdCurrentVintage = null;
    _lastCdFillExpr = null;
    _lastCdFillSig = null;
  }
}

async function ensureFipsMultipliers(baseCurrentMap, fipsResults, tpCandidatesInGame) {
  if (Object.keys(_fipsMultipliers).length > 0) return _fipsMultipliers;

  const loadedPmTilesYear = PMTILES_URLS[CURRENT_YEAR] ? CURRENT_YEAR : "2008";
  let pmTilesCountyMap = {};
  if (loadedPmTilesYear === CURRENT_YEAR) {
    pmTilesCountyMap = baseCurrentMap;
  } else if (_countyMapCache.current[loadedPmTilesYear]) {
    _countyMapCache.current[loadedPmTilesYear].forEach(c => pmTilesCountyMap[c.fips] = c);
  } else if (_countyMapCache.historical[loadedPmTilesYear]) {
    _countyMapCache.historical[loadedPmTilesYear].forEach(c => pmTilesCountyMap[c.fips] = c);
  } else {
    try {
      const pmRaw = await fetch(`https://raw.githubusercontent.com/StrawberryMaster/StrawberryMaster.github.io/refs/heads/master/scripts/county_results_${loadedPmTilesYear}.min.json`).then(r => r.json());
      pmRaw.forEach(c => pmTilesCountyMap[String(c.fips).padStart(5, '0')] = c);
      if (!_countyMapCache.current[loadedPmTilesYear]) {
        _countyMapCache.current[loadedPmTilesYear] = pmRaw;
      }
    } catch (e) {
      pmTilesCountyMap = baseCurrentMap;
    }
  }

  for (const fips in fipsResults) {
    const res = fipsResults[fips];
    const pmCounty = pmTilesCountyMap[fips] || res;
    const pmDem = pmCounty.votes_dem || res.baseDem || 1;
    const pmRep = pmCounty.votes_rep || res.baseRep || 1;
    const pmOth = pmCounty.votes_other || res.baseOth || 1;

    const st = res.state_po;
    const stBaseOth = (stateBase[st] && stateBase[st].all > 0) ? (stateBase[st].other / stateBase[st].all) : 0.02;
    let stTgtOth = 0;
    tpCandidatesInGame.forEach(cid => { stTgtOth += ((targetStatePct[st] || {})[cid] || 0); });
    const stateOthGrowth = stBaseOth > 0 ? (stTgtOth / stBaseOth) : 1.0;
    const maxMo = Math.max(3.0, stateOthGrowth * 2.5);

    const rawMO = pmOth > 0 ? (res.curOth / pmOth) : 1;
    _fipsMultipliers[fips] = {
      mD: pmDem > 0 ? clampVal(res.curDem / pmDem, 0.1, 4.0) : 1,
      mR: pmRep > 0 ? clampVal(res.curRep / pmRep, 0.1, 4.0) : 1,
      mO: clampVal(rawMO, 0.05, maxMo),
      tpShares: res.tpShares || {}
    };
  }
  return _fipsMultipliers;
}

// monkey-patch the core endgame screen functions
const screensToWrap = [
  "overallResultsHtml",
  "finalMapScreenHtml",
  "stateResultsHtml",
  "overallDetailsHtml",
  "furtherReadingHtml",
  "beginNewGameHtml"
];

screensToWrap.forEach(fnName => {
  if (typeof window[fnName] === "function" && !window[fnName].patchedForCountyMap) {
    const originalFn = window[fnName];
    window[fnName] = function (...args) {
      destroyActiveMlMap();
      if (fnName === "beginNewGameHtml") {
        _simCache.signature = null;
        _simCache.data = null;
      }
      originalFn.apply(this, args);

      const mode = getCustomPreference('countyZoom', 'separate');
      if (mode === 'separate') {
        setTimeout(injectCountyMapButton, 10);
      } else if (mode === 'together' || mode === 'seamless') {
        // only attach if we are exactly on the map screen
        if (fnName === 'finalMapScreenHtml') {
          setTimeout(() => injectCountyMapInPlace(mode), 10);
        }
      }
    };
    window[fnName].patchedForCountyMap = true;
  }
});

// setup separate screen mode
function countyMapScreenHtml() {
  destroyActiveMlMap();

  const gameHeader = document.querySelector(".game_header");
  const headerHtml = gameHeader ? gameHeader.outerHTML : `<div class="game_header">${window.corrr}</div>`;

  // substitute historical year dynamically in the map mode label
  const activeY = getActiveYears();
  const textColor = getAdaptiveTextColor();

  document.getElementById("game_window").innerHTML = `
		${gameHeader ? gameHeader.outerHTML : `<div class="game_header">${window.corrr}</div>`}
		<div id="main_content_area" style="padding-bottom: 20px; position:relative;">
			<h3 style="margin-bottom: 5px; color: ${textColor};">SIMULATED COUNTY RESULTS</h3>

			${getMapControlsHtml(activeY.historical)}

            <div id="county_map_container" style="position:relative; width:100%; height:350px; display:flex; justify-content:center; align-items:center; background:#e2e6ea; border:1px solid #ccc; overflow:hidden;">
               <svg id="county_svg" viewBox="0 0 975 610" style="width: 100%; height: 100%; cursor: grab;"></svg>
               ${REDRAW_PANEL_HTML}
            </div>

            ${getMapInstructionsHtml('separate')}
        </div>
        <button class="final_menu_button" id="overall_results_button">Final Election Results</button>
        <button class="final_menu_button" id="final_election_map_button">Election Map</button>
        <button class="final_menu_button" id="county_map_button" disabled>County Map</button>
        <button class="final_menu_button" id="state_results_button">Results by State</button>
        <button class="final_menu_button" id="overall_details_button">Overall Results Details</button>
		<button class="final_menu_button" id="recommended_reading_button">Further Reading</button>
        <button class="final_menu_button" id="play_again_button">Play Again!</button>
    `;

  const moreSelector = document.getElementById("more_modes_selector");
  if (moreSelector) {

    const ds = document.createElement("option");
    ds.value = "districts";
    ds.textContent = "Districts";
    ds.style.color = "#17a2b8";
    ds.style.fontWeight = "bold";
    moreSelector.appendChild(ds);
  }

  document.getElementById("overall_results_button").onclick = window.overallResultsHtml;
  document.getElementById("final_election_map_button").onclick = window.finalMapScreenHtml;
  document.getElementById("state_results_button").onclick = window.stateResultsHtml;
  document.getElementById("overall_details_button").onclick = window.overallDetailsHtml;
  document.getElementById("play_again_button").onclick = window.beginNewGameHtml;
  if (document.getElementById("recommended_reading_button") && window.furtherReadingHtml) {
    document.getElementById("recommended_reading_button").onclick = window.furtherReadingHtml;
  }

  loadAndDrawCountyMap('separate');
}

// the actual county map rendering function
async function loadAndDrawCountyMap(mode) {
  // restore native Blob constructor
  // seems funny, but is necessary to get it working on mods like OBN
  try {
    new window.Blob([]);
  } catch (e) {
    try {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
      window.Blob = iframe.contentWindow.Blob;
      document.body.removeChild(iframe);
    } catch (recoveryError) {
      console.error("Failed to recover native Blob constructor:", recoveryError);
    }
  }

  const activeYears = getActiveYears();
  CURRENT_YEAR = activeYears.current;
  HISTORICAL_YEAR = activeYears.historical;

  const loadedPmTilesYear = PMTILES_URLS[CURRENT_YEAR] ? CURRENT_YEAR : "2008";

  destroyActiveMlMap();

  invalidateDistrictCacheIfYearChanged();

  // load only core SVG scripts upfront
  const coreScripts = [];
  if (!window.d3) coreScripts.push(loadScript("https://cdn.jsdelivr.net/npm/d3@7"));
  if (!window.topojson) coreScripts.push(loadScript("https://cdn.jsdelivr.net/npm/topojson@3.0.2/dist/topojson.min.js"));

  if (coreScripts.length > 0) {
    try {
      await Promise.all(coreScripts);
    } catch (err) {
      console.error("Could not load core rendering libraries:", err);
    }
  }

  // non-blocking background prefetch for MapLibre so it's ready when user clicks Districts or Precincts
  ensureMapLibreScript().catch(() => { });

  if (!window.MW_SHUFFLER_DATA) {
    try {
      await loadScript("https://strawberrymaster.github.io/scripts/shuffler-data.js");
    } catch (err) {
      console.warn("Could not load shuffler data script:", err);
    }
  }
  if (!window.MW_COUNTIES_TOPO) {
    try {
      await loadScript("https://strawberrymaster.github.io/scripts/counties-albers-10m.js");
    } catch (err) {
      console.warn("Could not load counties topo script:", err);
    }
  }

  try {
    let countyResultsRaw, countyResultsHistoricalRaw, us;
    const electionData = window.campaignTrail_temp || window.e;

    // perform fetch and baseline adjustments only if cache is empty for the current years
    if (!_countyMapCache.current[CURRENT_YEAR] || !_countyMapCache.historical[HISTORICAL_YEAR] || !_countyMapCache.us) {
      let raw = [];
      let rawHistorical = [];
      let usData;

      // use the mapwise topojson if it was successfully loaded, otherwise fetch from npm
      if (window.MW_COUNTIES_TOPO) {
        usData = window.MW_COUNTIES_TOPO;
      } else {
        const usMapUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/counties-albers-10m.json";
        usData = await fetch(usMapUrl).then(r => r.json());
      }

      const useShuffler = window.MW_SHUFFLER_DATA &&
        window.MW_SHUFFLER_DATA.years &&
        window.MW_SHUFFLER_DATA.years.includes(parseInt(CURRENT_YEAR, 10));

      if (useShuffler) {
        // map shuffler fields to county results format
        window.MW_SHUFFLER_DATA.counties.forEach(c => {
          const fips = String(c.f).padStart(5, '0');
          const curRes = c.r[CURRENT_YEAR];
          if (curRes) {
            raw.push({
              fips: fips,
              county_name: c.n,
              state_po: c.s,
              year: CURRENT_YEAR,
              votes_dem: curRes[0] || 0,
              votes_rep: curRes[1] || 0,
              votes_other: curRes[2] || 0,
              votes_all: (curRes[0] || 0) + (curRes[1] || 0) + (curRes[2] || 0),
              tp: c.tp ? c.tp[CURRENT_YEAR] : null
            });
          }
          const histRes = c.r[HISTORICAL_YEAR];
          if (histRes) {
            rawHistorical.push({
              fips: fips,
              county_name: c.n,
              state_po: c.s,
              year: HISTORICAL_YEAR,
              votes_dem: histRes[0] || 0,
              votes_rep: histRes[1] || 0,
              votes_other: histRes[2] || 0,
              votes_all: (histRes[0] || 0) + (histRes[1] || 0) + (histRes[2] || 0)
            });
          }
        });
      } else {
        // fall back to raw github json files
        const countyDataUrl = `https://raw.githubusercontent.com/StrawberryMaster/StrawberryMaster.github.io/refs/heads/master/scripts/county_results_${CURRENT_YEAR}.min.json`;
        const countyDataHistoricalUrl = `https://raw.githubusercontent.com/StrawberryMaster/StrawberryMaster.github.io/refs/heads/master/scripts/county_results_${HISTORICAL_YEAR}.min.json`;

        [raw, rawHistorical] = await Promise.all([
          fetch(countyDataUrl).then(r => r.json()),
          fetch(countyDataHistoricalUrl).then(r => r.json()).catch(() => [])
        ]);
      }

      // pre-standardize and pad FIPS keys to five characters
      raw.forEach(c => c.fips = String(c.fips).padStart(5, '0'));
      rawHistorical.forEach(c => c.fips = String(c.fips).padStart(5, '0'));

      const akBoroughMap = {
        "02020": { name: "Anchorage", d: ["02010", "02011", "02012", "02014", "02015", "02016", "02017", "02018", "02019", "02021", "02022", "02023", "02024", "02025"] },
        "02170": { name: "Matanuska-Susitna", d: ["02026", "02027", "02028"] },
        "02090": { name: "Fairbanks North Star", d: ["02029", "02030", "02031", "02032", "02033"] },
        "02110": { name: "Juneau", d: ["02003", "02004"] },
        "02122": { name: "Kenai Peninsula", d: ["02007", "02008", "02009"] },
        "02150": { name: "Kodiak Island", d: ["02006"] },
        "02130": { name: "Ketchikan Gateway", d: ["02001"] },
        "02198": { name: "Prince of Wales-Hyder", d: ["02001"] },
        "02275": { name: "Wrangell", d: ["02001"] },
        "02220": { name: "Sitka", d: ["02002"] },
        "02195": { name: "Petersburg", d: ["02002"] },
        "02282": { name: "Yakutat", d: ["02005"] },
        "02100": { name: "Haines", d: ["02005"] },
        "02230": { name: "Skagway", d: ["02005"] },
        "02105": { name: "Hoonah-Angoon", d: ["02005"] },
        "02063": { name: "Chugach", d: ["02034"] },
        "02066": { name: "Copper River", d: ["02034"] },
        "02261": { name: "Valdez-Cordova", d: ["02034"] },
        "02068": { name: "Denali", d: ["02034"] },
        "02240": { name: "Southeast Fairbanks", d: ["02035"] },
        "02290": { name: "Yukon-Koyukuk", d: ["02036"] },
        "02188": { name: "Northwest Arctic", d: ["02037"] },
        "02185": { name: "North Slope", d: ["02037"] },
        "02180": { name: "Nome", d: ["02038"] },
        "02050": { name: "Bethel", d: ["02039"] },
        "02158": { name: "Kusilvak", d: ["02039"] },
        "02013": { name: "Aleutians East", d: ["02040"] },
        "02016": { name: "Aleutians West", d: ["02040"] },
        "02060": { name: "Bristol Bay", d: ["02040"] },
        "02070": { name: "Dillingham", d: ["02040"] },
        "02164": { name: "Lake and Peninsula", d: ["02040"] }
      };

      function applyConditionalFixes(dataset, year) {
        if (!dataset) return dataset;
        const yearNum = parseInt(year, 10);

        // Shannon County, SD --> Oglala Lakota
        if (yearNum < 2016) {
          dataset.forEach(c => {
            if (c.fips === "46113") {
              c.fips = "46102";
            }
          });
        }

        // synthesize modern Alaska boroughs
        // basically a rough guess to get them working in the map
        if (yearNum < 2020) {
          const akDistricts = {};
          dataset.forEach(c => {
            if (c.state_po === "AK" && String(c.year) === String(year)) {
              akDistricts[String(c.fips).padStart(5, '0')] = c;
            }
          });

          const newBoroughs = [];
          Object.keys(akBoroughMap).forEach(bFips => {
            const bInfo = akBoroughMap[bFips];
            let tDem = 0, tRep = 0, tOth = 0, tAll = 0;
            bInfo.d.forEach(distFips => {
              const dData = akDistricts[distFips];
              if (dData) {
                tDem += dData.votes_dem || 0;
                tRep += dData.votes_rep || 0;
                tOth += dData.votes_other || 0;
                tAll += dData.votes_all || 0;
              }
            });
            if (tAll > 0) {
              newBoroughs.push({
                fips: bFips, county_name: bInfo.name, state_po: "AK", year: String(year),
                votes_dem: tDem, votes_rep: tRep, votes_other: tOth, votes_all: tAll
              });
            }
          });

          // remove old legislative districts and merge the synthesized boroughs
          dataset = dataset.filter(c => !(c.state_po === "AK" && String(c.fips).startsWith("02") && c.county_name.includes("DISTRICT")));
          dataset.push(...newBoroughs);
        }

        return dataset;
      }

      raw = applyConditionalFixes(raw, CURRENT_YEAR);
      rawHistorical = applyConditionalFixes(rawHistorical, HISTORICAL_YEAR);

      // cache the final processed arrays directly
      _countyMapCache.current[CURRENT_YEAR] = raw;
      _countyMapCache.historical[HISTORICAL_YEAR] = rawHistorical;
      _countyMapCache.us = usData;
    }

    // assign raw references directly
    countyResultsRaw = _countyMapCache.current[CURRENT_YEAR];
    countyResultsHistoricalRaw = _countyMapCache.historical[HISTORICAL_YEAR];
    us = _countyMapCache.us;

    // pre-process historical dataset
    const baseHistoricalMap = {};
    for (let i = 0, len = countyResultsHistoricalRaw.length; i < len; i++) {
      const c = countyResultsHistoricalRaw[i];
      if (c.year === HISTORICAL_YEAR) {
        baseHistoricalMap[c.fips] = c;
      }
    }

    // pre-process current dataset
    const baseCurrentMap = {};
    const stateBase = {};
    let nationalTotalVotes = 0;

    for (let i = 0, len = countyResultsRaw.length; i < len; i++) {
      const c = countyResultsRaw[i];
      if (c.year === CURRENT_YEAR) {
        baseCurrentMap[c.fips] = c;
        const st = c.state_po;
        if (!stateBase[st]) stateBase[st] = { dem: 0, rep: 0, other: 0, all: 0 };
        stateBase[st].dem += (c.votes_dem || 0);
        stateBase[st].rep += (c.votes_rep || 0);
        stateBase[st].other += (c.votes_other || 0);
        stateBase[st].all += (c.votes_all || 0);
        nationalTotalVotes += (c.votes_all || 0);
      }
    }

    const candsInfo = PROPS.CANDIDATES;
    const activeCandidates = electionData.final_overall_results.map(r => r.candidate);
    const topCands = [...electionData.final_overall_results].sort((a, b) => b.popular_votes - a.popular_votes);
    if (topCands.length < 2) throw new Error("Could not find two main candidates.");

    let demCandId = topCands[0].candidate, repCandId = topCands[1].candidate;

    const cand0Data = electionData.candidate_json.find(c => c.pk === demCandId)?.fields || {};
    const cand1Data = electionData.candidate_json.find(c => c.pk === repCandId)?.fields || {};
    const party0 = (cand0Data.party || "").toLowerCase();
    const party1 = (cand1Data.party || "").toLowerCase();

    const is0Dem = party0.includes("democrat");
    const is1Dem = party1.includes("democrat");
    const is0Rep = party0.includes("republican");
    const is1Rep = party1.includes("republican");

    if ((is0Dem && is1Rep) || (is1Dem && is0Rep)) {
      if (is1Dem) {
        demCandId = topCands[1].candidate;
        repCandId = topCands[0].candidate;
      }
    } else {
      const stateNY = electionData.final_state_results.find(s => s.abbr === "NY");
      const stateTX = electionData.final_state_results.find(s => s.abbr === "TX");
      if (stateNY && stateTX && (stateTX.result.find(r => r.candidate === demCandId)?.percent || 0) > (stateNY.result.find(r => r.candidate === demCandId)?.percent || 0)) {
        repCandId = topCands[0].candidate; demCandId = topCands[1].candidate;
      }
    }

    const demName = candsInfo.get(String(demCandId))?.last_name || "Democrat";
    const repName = candsInfo.get(String(repCandId))?.last_name || "Republican";
    const demColor = candsInfo.get(String(demCandId))?.color_hex || "#0000ff";
    const repColor = candsInfo.get(String(repCandId))?.color_hex || "#ff0000";

    const stateSwings = {};
    electionData.final_state_results.forEach(f => {
      const base = stateBase[f.abbr];
      const swings = {};
      f.result.forEach(r => {
        let basePct = 0;
        if (base && base.all > 0) {
          if (r.candidate === demCandId) basePct = base.dem / base.all;
          else if (r.candidate === repCandId) basePct = base.rep / base.all;
          else basePct = (base.other / base.all) / Math.max(1, activeCandidates.length - 2);
        }
        swings[r.candidate] = (r.percent || 0) - basePct;
      });
      stateSwings[f.abbr] = swings;
    });

    const colorInterpolators = {};
    activeCandidates.forEach(candId => {
      colorInterpolators[candId] = d3.interpolateRgb("#ffffff", candsInfo.get(String(candId))?.color_hex || "#888888");
    });

    const usCounties = topojson.feature(us, us.objects.counties).features;
    const geomFips = us.objects.counties.geometries.map(g => String(g.id).padStart(5, '0'));
    const fipsToGeomIdx = {};
    geomFips.forEach((f, i) => fipsToGeomIdx[f] = i);
    const neighborData = topojson.neighbors(us.objects.counties.geometries);

    const path = d3.geoPath();
    let maxMarginVotes = 0;
    const densityScale = d3.scaleLog().domain([1000, 200000]).range([0, 1]).clamp(true);

    // caching pass
    const unnormalizedCounties = {};
    const simStateVotes = {};

    // target percentages straight from the game results
    const targetStatePct = {};
    electionData.final_state_results.forEach(f => {
      targetStatePct[f.abbr] = {};
      f.result.forEach(r => {
        targetStatePct[f.abbr][r.candidate] = r.percent || 0;
      });
    });

    // map third party candidates to game candidates using their names
    const tpCandidatesInGame = activeCandidates.filter(id => id !== demCandId && id !== repCandId);
    const tpMapping = {};
    if (window.MW_SHUFFLER_DATA) {
      const tpc = window.MW_SHUFFLER_DATA.tpCands ? window.MW_SHUFFLER_DATA.tpCands[CURRENT_YEAR] : null;
      if (tpc && Array.isArray(tpc)) {
        tpCandidatesInGame.forEach(candId => {
          const cInfo = candsInfo.get(String(candId)) || {};
          const lName = (cInfo.last_name || "").toLowerCase();
          const fName = (cInfo.first_name || "").toLowerCase();
          const party = (cInfo.party || "").toLowerCase();

          // find the closest string match inside the shuffler metadata names
          const idx = tpc.findIndex(name => {
            const n = name.toLowerCase();
            return n.includes(lName) || lName.includes(n) || n.includes(fName) || party.includes(n);
          });
          if (idx !== -1) {
            tpMapping[candId] = idx;
          }
        });
      }
    }

    // calculate raw swung baseline and accumulate simulated state totals
    const swingRand = createElectionRng(
      electionData.election_id || "unknown",
      CURRENT_YEAR,
      activeCandidates
    );

    const SPATIAL_EIGEN_WEIGHT = 0.030;
    const SPATIAL_NOISE_WEIGHT = 0.022;
    const TP_AFFINITY_SHARPNESS = 1.5;
    const ODDS_GAIN = 2.2;
    const TURNOUT_ELASTICITY = 0.08;

    const centroidByFips = {};
    usCounties.forEach(d => {
      d.fips = String(d.id).padStart(5, '0');
      const c = path.centroid(d);
      if (isFinite(c[0]) && isFinite(c[1])) centroidByFips[d.fips] = [c[0], c[1]];
    });

    const elId = electionData.election_id || (electionData.election && electionData.election.id) || "election";
    const simSig = `${elId}|${CURRENT_YEAR}|${HISTORICAL_YEAR}|${activeCandidates.join(',')}|${demCandId}:${repCandId}|` +
      (electionData.final_overall_results ? electionData.final_overall_results.map(r => `${r.candidate}:${r.popular_votes}`).join(',') : '');

    let fipsResults = {};
    const fipsMultipliers = _fipsMultipliers;

    if (_simCache.signature === simSig && _simCache.data) {
      const cached = _simCache.data;
      fipsResults = cached.fipsResults;
      maxMarginVotes = cached.maxMarginVotes;
      nationalTotalVotes = cached.nationalTotalVotes;
      usCounties.forEach(d => {
        const p = cached.projByFips[d.fips];
        if (p) {
          d.proj = p;
          d.centroid = cached.centroidsByFips[d.fips] || null;
          d.baseR = cached.baseRByFips[d.fips] || 0;
        }
      });
    } else {
      const modeledFips = [];
      usCounties.forEach(d => { if (baseCurrentMap[d.fips]) modeledFips.push(d.fips); });

      let countyAdjacency = _spatialGraphCache.adjacencyByFips;
      if (!countyAdjacency) {
        countyAdjacency = buildCountyAdjacency(geomFips, neighborData, centroidByFips, modeledFips, 6);
        _spatialGraphCache.adjacencyByFips = countyAdjacency;
      }

      // tier 1: national swing
      let natNum = 0, natDen = 0;
      Object.keys(stateBase).forEach(st => {
        const base = stateBase[st];
        if (!base || base.all <= 0) return;
        natNum += (((targetStatePct[st] || {})[demCandId] || 0) - base.dem / base.all) * base.all;
        natDen += base.all;
      });
      const nationalSwing = natDen > 0 ? natNum / natDen : 0;

      // tier 2: census division swing
      const divisionSwing = {};
      Object.keys(stateBase).forEach(st => {
        const div = getDivision(st);
        const base = stateBase[st];
        if (!divisionSwing[div]) divisionSwing[div] = { num: 0, den: 0 };
        if (!base || base.all <= 0) return;
        divisionSwing[div].num += (((targetStatePct[st] || {})[demCandId] || 0) - base.dem / base.all) * base.all;
        divisionSwing[div].den += base.all;
      });
      Object.keys(divisionSwing).forEach(div => {
        divisionSwing[div] = divisionSwing[div].den > 0 ? divisionSwing[div].num / divisionSwing[div].den : 0;
      });

      // tier 3 + 4: per state spatial structure
      const stateSwingTotal = {};
      const countySwingPlan = {};

      Object.keys(stateBase).forEach(st => {
        const base = stateBase[st];
        if (!base || base.all <= 0) return;

        const target = targetStatePct[st] || {};
        const stateSwing = (target[demCandId] || 0) - base.dem / base.all;
        stateSwingTotal[st] = stateSwing;

        const stFips = modeledFips.filter(f => baseCurrentMap[f].state_po === st);
        if (stFips.length === 0) return;

        const localPos = {};
        stFips.forEach((f, i) => { localPos[f] = i; });
        const localAdj = stFips.map(f =>
          (countyAdjacency[f] || [])
            .filter(n => localPos[n] !== undefined)
            .map(n => localPos[n])
        );

        let eigen = _spatialGraphCache.eigenvectorsByState[st];
        if (!eigen) {
          eigen = standardise(leadingSpatialEigenvector(localAdj, stFips.length));
          _spatialGraphCache.eigenvectorsByState[st] = eigen;
        }

        const noise = standardise(
          diffuseNoise(stFips.map(() => randnHeavy(swingRand)), localAdj, 3, 0.62)
        );

        const tpField = {};
        tpCandidatesInGame.forEach(cid => {
          tpField[cid] = standardise(
            diffuseNoise(stFips.map(() => randnHeavy(swingRand)), localAdj, 3, 0.62)
          );
        });

        const swingDir = stateSwing >= 0 ? 1 : -1;
        const waveScale = 0.45 + 0.55 * Math.min(1, Math.abs(stateSwing) / 0.10);
        const devCap = Math.min(0.06, Math.abs(stateSwing) * 0.5 + 0.008);

        stFips.forEach((fips, i) => {
          const c = baseCurrentMap[fips];
          const baseDem = c.votes_dem || 0;
          const baseRep = c.votes_rep || 0;
          const baseOth = c.votes_other || 0;
          const twoParty = baseDem + baseRep;
          const baseDem2p = twoParty > 0 ? baseDem / twoParty : 0.5;
          const baseAll = Math.max(1, c.votes_all || 1);

          const popFactor = 0.60 + 0.80 * Math.exp(-baseAll / 250000);
          const purityFactor = 1 - 0.45 * (Math.abs(baseDem2p - 0.5) * 2);

          let dev = waveScale * popFactor * purityFactor * (
            SPATIAL_EIGEN_WEIGHT * eigen[i] * swingDir +
            SPATIAL_NOISE_WEIGHT * noise[i]
          );
          dev = clampVal(dev, -devCap, devCap);

          let tpAff = null;
          if (tpCandidatesInGame.length > 0) {
            const w = tpCandidatesInGame.map(cid => {
              const candTgt = ((targetStatePct[st] || {})[cid]) || 0.001;
              let histWeight = candTgt;

              if (c.tp && tpMapping[cid] !== undefined && c.tp[tpMapping[cid]] !== undefined) {
                histWeight = Math.max(0.001, c.tp[tpMapping[cid]] / Math.max(1, c.votes_other || 1));
              }

              return histWeight * Math.exp(TP_AFFINITY_SHARPNESS * (tpField[cid] ? tpField[cid][i] : 0));
            });
            const wsum = w.reduce((a, b) => a + b, 0) || 1;
            tpAff = {};
            tpCandidatesInGame.forEach((cid, k) => { tpAff[cid] = w[k] / wsum; });
          }

          countySwingPlan[fips] = {
            st: st,
            baseDem: baseDem,
            baseRep: baseRep,
            baseOth: baseOth,
            baseAll: baseAll,
            baseDem2p: baseDem2p,
            baseOthShare: baseOth / baseAll,
            dev: dev,
            noise: noise[i],
            tpAff: tpAff
          };
        });
      });

      // apply the swing, county by county
      usCounties.forEach(d => {
        const c = baseCurrentMap[d.fips];
        if (!c) return;

        const plan = countySwingPlan[d.fips];
        const st = plan ? plan.st : c.state_po;
        const target = targetStatePct[st] || {};
        const stBase = stateBase[st] || { dem: 0, rep: 0, other: 0, all: 0 };

        const tgtDem = target[demCandId] || 0;
        const tgtRep = target[repCandId] || 0;

        if (!simStateVotes[st]) simStateVotes[st] = { total: 0 };

        let countyResults;
        let total;

        if (!plan) {
          total = Math.max(1, c.votes_all || 1);
          countyResults = activeCandidates.map(candId => {
            const baseVotes = candId === demCandId ? (c.votes_dem || 0)
              : candId === repCandId ? (c.votes_rep || 0)
                : (c.votes_other || 0) / Math.max(1, tpCandidatesInGame.length);
            return { id: candId, pct: baseVotes / total, votes: baseVotes, baseVotes: baseVotes };
          });
          const s = countyResults.reduce((a, x) => a + x.pct, 0) || 1;
          countyResults.forEach(x => { x.pct /= s; x.votes = x.pct * total; });
        } else {
          const baseTwoParty = stBase.dem + stBase.rep;
          const baseStateDem2p = baseTwoParty > 0 ? stBase.dem / baseTwoParty : 0.5;
          const tgtTwoParty = tgtDem + tgtRep;
          const tgtStateDem2p = tgtTwoParty > 0 ? tgtDem / tgtTwoParty : baseStateDem2p;
          const stateDelta2p = tgtStateDem2p - baseStateDem2p;

          const baseOdds = plan.baseDem2p / Math.max(1e-6, 1 - plan.baseDem2p);
          const countyShift = stateDelta2p + plan.dev;
          const newOdds = baseOdds * Math.exp(ODDS_GAIN * clampVal(countyShift, -1.2, 1.2));
          const dem2pNew = clampVal(newOdds / (1 + newOdds), 0.0005, 0.9995);

          let tgtTpShare = 0;
          tpCandidatesInGame.forEach(cid => {
            tgtTpShare += (target[cid] || 0);
          });

          let tpShare = 0;
          if (tpCandidatesInGame.length > 0 && tgtTpShare > 0) {
            const baseStateOthShare = stBase.all > 0 ? stBase.other / stBase.all : 0;
            const stateGrowth = baseStateOthShare > 0 ? (tgtTpShare / baseStateOthShare) : 1.0;

            const ratio = clampVal(stateGrowth, 0.1, Math.min(4.0, Math.max(2.0, stateGrowth * 1.5)));

            const countyBaseOth = plan.baseOthShare > 0 ? plan.baseOthShare : (baseStateOthShare || tgtTpShare);
            const rawTpShare = countyBaseOth * ratio * (1 + 0.25 * plan.noise);

            const maxAllowedTp = tgtTpShare > 0.25
              ? 0.90
              : Math.min(0.45, Math.max(tgtTpShare * 1.5, tgtTpShare * 2.2 + 0.02));
            tpShare = clampVal(rawTpShare, 0, maxAllowedTp);
          }

          const competitiveness = clampVal(Math.abs(stateDelta2p) / 0.08, 0, 1);
          const turnoutAdj = 1
            + TURNOUT_ELASTICITY * competitiveness * (0.5 + 0.5 * clampVal(Math.abs(plan.dev) / 0.03, 0, 1))
            + 0.02 * plan.noise;
          total = Math.max(1, Math.round(plan.baseAll * turnoutAdj));

          const dynamicMinTwoParty = Math.max(0.08, 1 - (tgtTpShare * 1.4));
          const twoPartyShare = Math.max(dynamicMinTwoParty, 1 - tpShare);

          countyResults = activeCandidates.map(candId => {
            if (candId === demCandId) {
              const pct = dem2pNew * twoPartyShare;
              return { id: candId, pct: pct, votes: pct * total, baseVotes: plan.baseDem };
            }
            if (candId === repCandId) {
              const pct = (1 - dem2pNew) * twoPartyShare;
              return { id: candId, pct: pct, votes: pct * total, baseVotes: plan.baseRep };
            }
            const share = (plan.tpAff && plan.tpAff[candId] !== undefined)
              ? plan.tpAff[candId]
              : (1 / Math.max(1, tpCandidatesInGame.length));
            const pct = tpShare * share;
            return { id: candId, pct: pct, votes: pct * total, baseVotes: plan.baseOth * share };
          });
        }

        unnormalizedCounties[d.fips] = { results: countyResults, total: total, state_po: st };

        simStateVotes[st].total += total;
        countyResults.forEach(cr => {
          simStateVotes[st][cr.id] = (simStateVotes[st][cr.id] || 0) + cr.votes;
        });
      });

      // statewide reconciliation
      const stateCountyLists = {};
      usCounties.forEach(d => {
        const unnorm = unnormalizedCounties[d.fips];
        if (!unnorm) return;
        const st = unnorm.state_po;
        if (!stateCountyLists[st]) stateCountyLists[st] = [];
        stateCountyLists[st].push(unnorm);
      });

      Object.keys(stateCountyLists).forEach(st => {
        const rows = stateCountyLists[st];
        const targetPcts = targetStatePct[st] || {};
        const grandTotal = rows.reduce((sum, r) => sum + r.total, 0);
        if (grandTotal <= 0) return;

        const candIds = [];
        rows.forEach(r => r.results.forEach(cr => { if (!candIds.includes(cr.id)) candIds.push(cr.id); }));
        const anyTarget = candIds.some(cid => (targetPcts[cid] || 0) > 0);
        if (!anyTarget) return;

        candIds.forEach(cid => {
          const want = (targetPcts[cid] || 0) * grandTotal;
          let have = 0;
          rows.forEach(r => r.results.forEach(cr => { if (cr.id === cid) have += cr.votes; }));

          if (want <= 0) {
            rows.forEach(r => r.results.forEach(cr => { if (cr.id === cid) cr.votes = 0; }));
            return;
          }

          if (have <= 0) {
            rows.forEach(r => {
              const rTot = r.results.reduce((a, cr) => a + cr.votes, 0);
              r.results.forEach(cr => { if (cr.id === cid) cr.votes = rTot * 0.01; });
            });
            have = rows.reduce((a, r) => a + r.results
              .filter(cr => cr.id === cid)
              .reduce((x, cr) => x + cr.votes, 0), 0);
            if (have <= 0) return;
          }

          const isThirdParty = tpCandidatesInGame.includes(cid);
          const factor = isThirdParty ? clampVal(want / have, 0.2, 2.5) : (want / have);

          const targetShare = targetPcts[cid] || 0;
          const maxCountyShare = targetShare > 0.25 ? 0.90 : Math.min(0.45, Math.max(targetShare * 2.2 + 0.02, 0.04));

          rows.forEach(r => {
            r.results.forEach(cr => {
              if (cr.id === cid) {
                cr.votes *= factor;
                if (isThirdParty && r.total > 0) {
                  cr.votes = Math.min(cr.votes, r.total * maxCountyShare);
                }
              }
            });
          });
        });
      });

      const projByFips = {};
      const centroidsByFips = {};
      const baseRByFips = {};

      usCounties.forEach(d => {
        const c = baseCurrentMap[d.fips];
        const unnorm = unnormalizedCounties[d.fips];
        if (!c || !unnorm) return;

        const normTotal = unnorm.results.reduce((sum, cr) => sum + cr.votes, 0);
        let finalResults;
        if (normTotal > 0) {
          finalResults = unnorm.results.map(cr => {
            const finalPct = cr.votes / normTotal;
            return {
              id: cr.id,
              pct: finalPct,
              votes: Math.round(finalPct * unnorm.total),
              baseVotes: cr.baseVotes
            };
          });
        } else {
          finalResults = unnorm.results.map(cr => ({ ...cr, votes: Math.round(cr.votes) }));
        }

        let irlWinner = finalResults.reduce((prev, current) => (prev.baseVotes > current.baseVotes) ? prev : current);
        finalResults.sort((a, b) => b.pct - a.pct);

        const winner = finalResults[0];
        const flipped = irlWinner.id !== winner.id;
        const marginPct = winner.pct - (finalResults.length > 1 ? finalResults[1].pct : 0);
        const marginVotesEst = winner.votes - (finalResults.length > 1 ? finalResults[1].votes : 0);

        if (marginVotesEst > maxMarginVotes) maxMarginVotes = marginVotesEst;

        const candColor = candsInfo.get(String(winner.id))?.color_hex || "#888";
        const dens = densityScale(unnorm.total);
        const colorWeight = 0.35 + 0.65 * Math.min(1, marginPct * 3.0);
        const maxDensityColor = d3.interpolateRgb("#555555", candColor)(colorWeight);
        const minDensityColor = d3.interpolateRgb("#ffffff", candColor)(colorWeight * 0.4);
        const densityColor = d3.interpolateRgb(minDensityColor, maxDensityColor)(dens);

        const cHistorical = baseHistoricalMap[d.fips];
        let shiftHtml = "";
        let colorShift = "#ccc";

        if (cHistorical && cHistorical.votes_all > 0) {
          let histDemPct = (cHistorical.votes_dem || 0) / cHistorical.votes_all;
          let histRepPct = (cHistorical.votes_rep || 0) / cHistorical.votes_all;
          let histMargin = histDemPct - histRepPct;

          let simDemPct = 0, simRepPct = 0;
          finalResults.forEach(r => {
            if (r.id === demCandId) simDemPct = r.pct;
            if (r.id === repCandId) simRepPct = r.pct;
          });
          let simMargin = simDemPct - simRepPct;

          let shift = simMargin - histMargin;
          let shiftIntensity = Math.min(Math.abs(shift) * 3, 1);

          if (shift > 0) {
            colorShift = d3.interpolateRgb("#ffffff", demColor)(shiftIntensity);
            shiftHtml = `<div style="color:#99ccff; font-size:12px; margin-top:2px;"><i>Shift: ${demName} +${(shift * 100).toFixed(1)}%</i></div>`;
          } else {
            colorShift = d3.interpolateRgb("#ffffff", repColor)(shiftIntensity);
            shiftHtml = `<div style="color:#ff9999; font-size:12px; margin-top:2px;"><i>Shift: ${repName} +${(Math.abs(shift) * 100).toFixed(1)}%</i></div>`;
          }
        } else {
          shiftHtml = `<div style="color:#aaa; font-size:12px; margin-top:2px;"><i>No ${HISTORICAL_YEAR} data available</i></div>`;
        }

        d.proj = {
          name: c.county_name, state: c.state_po, results: finalResults, totalVotes: unnorm.total, marginVotes: marginVotesEst,
          winnerId: winner.id,
          colorChoro: colorInterpolators[winner.id](Math.sqrt(marginPct)),
          colorShare: colorInterpolators[winner.id](winner.pct),
          colorBinary: candColor,
          colorDensity: densityColor,
          colorFlipped: flipped ? candColor : "#ececec",
          colorShift: colorShift,
          winText: `${candsInfo.get(String(winner.id))?.last_name} +${(marginPct * 100).toFixed(1)}% (${marginVotesEst.toLocaleString()} votes)`
        };

        d.proj.tooltipHtml = `<strong style="font-size:16px">${d.proj.name}, ${d.proj.state}</strong><br><div style="font-size:12px; color:#bbb; margin-top:-2px; margin-bottom:8px;">Total votes: ${unnorm.total.toLocaleString()}</div>` +
          finalResults.slice(0, 3).map(r =>
            `<div style="display:flex; align-items:center; margin-bottom: 4px;">
                            <span style="display:inline-block; width:12px; height:12px; background-color:${candsInfo.get(String(r.id))?.color_hex || '#888'}; margin-right:8px; border: 1px solid #aaa;"></span>
                            <span style="font-weight:bold;">${candsInfo.get(String(r.id))?.last_name}: ${(r.pct * 100).toFixed(1)}%</span>
                            <span style="color:#ccc; font-size:12px; margin-left:6px;">(${r.votes.toLocaleString()})</span>
                        </div>`).join('') +
          `<hr style="margin:6px 0; border:0; border-top:1px solid #777;"><div style="color:#ddd; font-size:13px; margin-top:4px;"><i>Margin: ${d.proj.winText}</i></div>` +
          (flipped ? `<div style="color:#ffb2b2; font-size:12px; margin-top:2px;"><i>Flipped from ${candsInfo.get(String(irlWinner.id))?.last_name}</i></div>` : `<div style="color:#b2ffb2; font-size:12px; margin-top:2px;"><i>Held by ${candsInfo.get(String(winner.id))?.last_name}</i></div>`) +
          shiftHtml;

        const cent = path.centroid(d);
        d.centroid = (isFinite(cent[0]) && isFinite(cent[1]) && (cent[0] !== 0 || cent[1] !== 0)) ? cent : null;

        const curDem = finalResults.find(r => r.id === demCandId)?.votes || 0;
        const curRep = finalResults.find(r => r.id === repCandId)?.votes || 0;
        const curOth = finalResults.filter(r => r.id !== demCandId && r.id !== repCandId).reduce((sum, r) => sum + r.votes, 0);

        const finalTPResults = finalResults.filter(r => r.id !== demCandId && r.id !== repCandId);
        const totalTPCountyVotes = finalTPResults.reduce((sum, r) => sum + r.votes, 0);
        const tpShares = {};
        if (totalTPCountyVotes > 0) {
          finalTPResults.forEach(r => {
            tpShares[r.id] = r.votes / totalTPCountyVotes;
          });
        } else if (tpCandidatesInGame.length > 0) {
          tpCandidatesInGame.forEach(candId => {
            tpShares[candId] = 1 / tpCandidatesInGame.length;
          });
        }

        fipsResults[d.fips] = {
          state_po: c.state_po,
          baseDem: c.votes_dem || 0,
          baseRep: c.votes_rep || 0,
          baseOth: c.votes_other || 0,
          curDem: curDem,
          curRep: curRep,
          curOth: curOth,
          tpShares: tpShares
        };

        projByFips[d.fips] = d.proj;
        centroidsByFips[d.fips] = d.centroid;
      });

      const radiusScaleInit = d3.scaleSqrt().domain([0, maxMarginVotes]).range([0, 35]);
      usCounties.forEach(d => {
        if (d.proj && d.centroid) {
          d.baseR = radiusScaleInit(d.proj.marginVotes);
          baseRByFips[d.fips] = d.baseR;
        }
      });

      _simCache.signature = simSig;
      _simCache.data = {
        fipsResults,
        maxMarginVotes,
        nationalTotalVotes,
        projByFips,
        centroidsByFips,
        baseRByFips
      };
    }
    const radiusScale = d3.scaleSqrt().domain([0, maxMarginVotes]).range([0, 35]);

    usCounties.forEach(d => { if (d.proj && d.centroid) d.baseR = radiusScale(d.proj.marginVotes); });

    // map setup
    const svg = d3.select("#county_svg");
    const g = svg.append("g").attr("id", "county_map_g");
    let currentZoomK = 1;
    let currentMode = "choropleth";

    svg.on("contextmenu", (e) => e.preventDefault());

    let tooltip = d3.select("#county_tooltip");
    if (tooltip.empty()) tooltip = d3.select("body").append("div").attr("id", "county_tooltip").attr("style", "position:absolute; background:rgba(0,0,0,0.9); color:#fff; padding:12px; border-radius:6px; pointer-events:none; display:none; font-size:14px; font-family:sans-serif; z-index:999999; white-space:nowrap; border:1px solid #666; box-shadow:0px 4px 8px rgba(0,0,0,0.5);");

    const highlightPath = g.append("path").attr("id", "county-highlight").attr("fill", "none").attr("stroke", "#000").attr("stroke-width", "1.5").attr("vector-effect", "non-scaling-stroke").style("pointer-events", "none").style("display", "none");

    // redraw the states special logic
    let customStates = _customStatesCache.states;
    let countyToCustom = _customStatesCache.countyToCustom;
    let activeRS = Object.keys(customStates)[0] || null;
    let rsCounter = _customStatesCache.counter || 1;
    let isPainting = false;
    let allocatedEVs = 0;
    let activePaintColor = "#aaa";
    let rsStateCentroids = {};

    function recalcRSStats() {
      Object.values(customStates).forEach(s => { s.tVotes = 0; s.cands = {}; s.ev = 0; });

      const stateCentroids = {};
      let totalPaintedVotes = 0;

      usCounties.forEach(c => {
        const sid = countyToCustom[c.fips];
        if (!sid) return;

        // tally votes if the custom state and project data are valid
        if (customStates[sid] && c.proj) {
          customStates[sid].tVotes += c.proj.totalVotes;
          c.proj.results.forEach(r => {
            customStates[sid].cands[r.id] = (customStates[sid].cands[r.id] || 0) + r.votes;
          });
        }

        // tally coordinate weights for dynamic label centroids
        if (c.centroid) {
          if (!stateCentroids[sid]) {
            stateCentroids[sid] = { x: 0, y: 0, w: 0 };
          }
          const w = c.proj ? c.proj.totalVotes : 1;
          stateCentroids[sid].x += c.centroid[0] * w;
          stateCentroids[sid].y += c.centroid[1] * w;
          stateCentroids[sid].w += w;
        }
      });

      rsStateCentroids = stateCentroids;

      Object.values(customStates).forEach(s => {
        totalPaintedVotes += s.tVotes;
        if (s.tVotes === 0) {
          s.color = "#888"; s.marginText = "Empty"; s.winName = ""; s.winnerId = null;
        } else {
          const arr = Object.keys(s.cands).map(id => ({ id, v: s.cands[id], pct: s.cands[id] / s.tVotes })).sort((a, b) => b.v - a.v);
          const margin = arr[0].pct - (arr[1] ? arr[1].pct : 0);
          s.color = colorInterpolators[arr[0].id](Math.min(margin * 1.5, 1));
          s.winName = candsInfo.get(String(arr[0].id))?.last_name || "Win";
          s.winnerId = arr[0].id;
          s.marginText = `+${(margin * 100).toFixed(1)}%`;
        }
      });

      // EV apportionment
      allocatedEVs = 0;
      let totalAllocated = 0;
      const stateRemainders = [];
      const realStateEVs = {};
      electionData.states_json.forEach(s => {
        realStateEVs["rs_" + s.fields.abbr] = s.fields.electoral_votes;
      });

      Object.values(customStates).forEach(s => {
        if (s.tVotes === 0) { s.ev = 0; return; }

        if (realStateEVs[s.id] !== undefined) {
          s.ev = realStateEVs[s.id];
          totalAllocated += s.ev;
        } else {
          const exactEV = (s.tVotes / nationalTotalVotes) * 538;
          s.ev = Math.floor(exactEV);
          totalAllocated += s.ev;
          stateRemainders.push({ id: s.id, remainder: exactEV - s.ev });
        }
      });

      stateRemainders.sort((a, b) => b.remainder - a.remainder);
      let targetTotalEVs = Math.min(538, Math.round((totalPaintedVotes / nationalTotalVotes) * 538));
      let remainingToDistribute = targetTotalEVs - totalAllocated;
      for (let i = 0; i < remainingToDistribute && i < stateRemainders.length; i++) {
        customStates[stateRemainders[i].id].ev += 1;
      }
      Object.values(customStates).forEach(s => { allocatedEVs += s.ev; });

      const evTracker = document.getElementById("rs_ev_tracker");
      if (evTracker) evTracker.innerText = `${allocatedEVs} / 538 EV`;

      // labels
      const labelData = Object.values(customStates).map(s => {
        const cen = stateCentroids[s.id];
        return { ...s, cx: cen ? cen.x / cen.w : null, cy: cen ? cen.y / cen.w : null };
      }).filter(s => s.cx !== null);

      const lblSel = customLabelsG.selectAll("g.rs-label").data(labelData, d => d.id);
      lblSel.exit().remove();
      const lblEnter = lblSel.enter().append("g").attr("class", "rs-label");
      lblEnter.append("text").attr("class", "rs-lbl-name").attr("text-anchor", "middle").attr("dy", "-0.2em")
        .style("font-family", "Arial, sans-serif").style("font-weight", "bold").style("fill", "#000")
        .style("paint-order", "stroke").style("stroke", "#fff").style("stroke-width", "3px").style("stroke-linejoin", "round");
      lblEnter.append("text").attr("class", "rs-lbl-ev").attr("text-anchor", "middle").attr("dy", "0.9em")
        .style("font-family", "Arial, sans-serif").style("fill", "#000")
        .style("paint-order", "stroke").style("stroke", "#fff").style("stroke-width", "2px").style("stroke-linejoin", "round");

      const lblMerged = lblSel.merge(lblEnter);
      lblMerged.attr("transform", d => `translate(${d.cx},${d.cy})`);
      lblMerged.select(".rs-lbl-name").text(d => d.name).style("font-size", `${Math.max(4, 11 / Math.sqrt(currentZoomK))}px`);
      lblMerged.select(".rs-lbl-ev").text(d => d.ev > 0 ? `${d.ev} EV` : "").style("font-size", `${Math.max(3, 9 / Math.sqrt(currentZoomK))}px`);

      updateRSResults();
    }

    function recalcRSBorders() {
      const mesh = topojson.mesh(us, us.objects.counties, (a, b) => {
        const cA = countyToCustom[String(a.id).padStart(5, '0')];
        const cB = countyToCustom[String(b.id).padStart(5, '0')];
        return cA !== cB;
      });
      d3.select("#custom-borders-path").datum(mesh).attr("d", path);
    }

    function recalcAllRS() {
      recalcRSStats();
      recalcRSBorders();
    }

    function renderRSPanel() {
      const list = document.getElementById("redraw_list");
      if (!list) return;

      const fragment = document.createDocumentFragment();
      const existing = new Map([...list.querySelectorAll("[data-rs-id]")].map(el => [el.dataset.rsId, el]));

      const sortMode = document.getElementById("rs_sort_mode")?.value || "id";
      let statesArr = Object.values(customStates);

      if (sortMode === "name") {
        statesArr.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortMode === "ev") {
        statesArr.sort((a, b) => b.ev - a.ev);
      } else {
        statesArr.sort((a, b) => (parseInt(a.id.replace('rs_', '')) || 0) - (parseInt(b.id.replace('rs_', '')) || 0));
      }

      statesArr.forEach(s => {
        let div = existing.get(s.id);
        if (!div) {
          div = document.createElement("div");
          div.dataset.rsId = s.id;
          div.style.cssText = `display:flex; align-items:center; padding:6px; margin-bottom:4px; border:1px solid #ddd; background:#fff; cursor:pointer; border-radius:4px; font-size:12px;`;
          div.innerHTML = `
						<div class="rs-color-dot" style="width:14px; height:14px; border-radius:50%; border:1px solid #777; margin-right:8px; flex-shrink:0;"></div>
						<div style="flex:1; min-width:0;">
							<input type="text" class="rs-name-input" style="width:90px; font-size:11px; border:1px solid #ccc; background:transparent; font-weight:bold;">
							<div class="rs-ev-label" style="font-size:10px; color:#555;"></div>
						</div>
						<button data-rs-del="${s.id}" style="border:none; background:transparent; color:red; cursor:pointer; font-weight:bold; padding:2px 6px;">×</button>`;

          div.querySelector(".rs-name-input").addEventListener("input", (e) => s.name = e.target.value);
          div.onclick = () => { activeRS = s.id; renderRSPanel(); };
        } else {
          existing.delete(s.id);
        }

        // update border color, background, and other styles
        div.style.borderColor = activeRS === s.id ? '#000' : '#ddd';
        div.style.background = activeRS === s.id ? '#eef5ff' : '#fff';
        div.querySelector(".rs-color-dot").style.background = s.color;
        div.querySelector(".rs-ev-label").textContent = `${s.ev} EV | ${s.winName} ${s.marginText}`;
        div.querySelector(".rs-name-input").value = s.name;

        fragment.appendChild(div);
      });

      existing.forEach(el => el.remove());
      list.appendChild(fragment);
    }

    function updateRSResults() {
      const panel = document.getElementById("rs_results_panel");
      if (!panel || Object.keys(customStates).length === 0) { if (panel) panel.style.display = "none"; return; }

      // tally EVs per candidate
      const evTotals = {};
      Object.values(customStates).forEach(s => {
        if (!s.winnerId || s.ev === 0) return;
        evTotals[s.winnerId] = (evTotals[s.winnerId] || 0) + s.ev;
      });

      const sorted = Object.entries(evTotals).sort((a, b) => b[1] - a[1]);
      const winner270 = sorted.find(([, ev]) => ev >= 270);

      let html = `<div style="font-weight:bold; margin-bottom:4px; color:#333;">Electoral Result</div>`;
      sorted.forEach(([candId, ev]) => {
        const info = candsInfo.get(String(candId));
        const isWinner = winner270 && winner270[0] === candId;
        html += `<div style="display:flex; align-items:center; margin-bottom:3px;">
					<span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${info?.color_hex || '#888'}; margin-right:6px; border:1px solid #777;"></span>
					<span style="flex:1; font-weight:${isWinner ? 'bold' : 'normal'};">${info?.last_name || candId}</span>
					<span style="font-weight:bold; color:${isWinner ? '#007700' : '#333'};">${ev} EV ${isWinner ? '✓ WINS' : ''}</span>
				</div>`;
      });

      const unallocated = 538 - Object.values(evTotals).reduce((a, b) => a + b, 0);
      if (unallocated > 0) html += `<div style="color:#999; margin-top:2px;">Unallocated: ${unallocated} EV</div>`;

      panel.innerHTML = html;
      panel.style.display = "block";
    }

    const deleteRS = (id) => {
      delete customStates[id];
      if (activeRS === id) activeRS = Object.keys(customStates)[0] || null;
      Object.keys(countyToCustom).forEach(fips => { if (countyToCustom[fips] === id) delete countyToCustom[fips]; });
      refreshMapFills();
      renderRSPanel();
    };

    const redrawList = document.getElementById("redraw_list");
    if (redrawList) {
      redrawList.addEventListener("click", e => {
        const delBtn = e.target.closest("[data-rs-del]");
        if (delBtn) {
          e.stopPropagation();
          deleteRS(delBtn.dataset.rsDel);
        }
      });
    }

    const btnNew = document.getElementById("rs_btn_new");
    if (btnNew) btnNew.onclick = () => { const id = "rs_" + rsCounter++; customStates[id] = { id, name: "State " + (rsCounter - 1), tVotes: 0, cands: {}, ev: 0, color: "transparent", marginText: "", winName: "" }; activeRS = id; renderRSPanel(); };

    const btnClear = document.getElementById("rs_btn_clear");
    if (btnClear) btnClear.onclick = () => { customStates = {}; countyToCustom = {}; _customStatesCache.states = {}; _customStatesCache.countyToCustom = {}; activeRS = null; refreshMapFills(); renderRSPanel(); };

    const btnExisting = document.getElementById("rs_btn_existing");
    if (btnExisting) btnExisting.onclick = () => {
      customStates = {}; countyToCustom = {};
      usCounties.forEach(c => {
        if (!c.proj) return;
        const sid = "rs_" + c.proj.state;
        if (!customStates[sid]) customStates[sid] = { id: sid, name: c.proj.state, tVotes: 0, cands: {}, ev: 0, color: "", marginText: "", winName: "" };
        countyToCustom[c.fips] = sid;
      });
      activeRS = Object.keys(customStates)[0]; recalcAllRS(); refreshMapFills(); renderRSPanel();
    };

    const btnRandom = document.getElementById("rs_btn_random");
    if (btnRandom) btnRandom.onclick = () => {
      customStates = {}; countyToCustom = {};

      const validCounties = usCounties.filter(c => c.proj);
      const fipsToIndex = {};
      validCounties.forEach((c, i) => fipsToIndex[c.fips] = i);

      const numStates = 50;
      // pick seed counties
      const shuffled = d3.shuffle([...validCounties]);
      const seeds = shuffled.slice(0, numStates);

      seeds.forEach((seed, i) => {
        const sid = "rs_rand_" + i;
        customStates[sid] = { id: sid, name: seed.proj.name, tVotes: 0, cands: {}, ev: 0, color: "", marginText: "", winName: "" };
        countyToCustom[seed.fips] = sid;
      });

      // grow outward from seeds until all counties assigned
      const assigned = new Set(seeds.map(s => s.fips));
      let frontier = [...seeds.map(s => s.fips)];

      while (frontier.length > 0) {
        const next = [];
        d3.shuffle(frontier).forEach(fips => {
          const geomIdx = fipsToGeomIdx[fips];
          if (geomIdx === undefined) return;
          (neighborData[geomIdx] || []).forEach(nIdx => {
            const nFips = geomFips[nIdx];
            if (!assigned.has(nFips) && fipsToIndex[nFips] !== undefined) {
              assigned.add(nFips);
              countyToCustom[nFips] = countyToCustom[fips];
              next.push(nFips);
            }
          });
        });
        frontier = next;
      }

      // assign any still-unassigned county to nearest seed by centroid
      validCounties.forEach(c => {
        if (assigned.has(c.fips) || !c.centroid) return;
        let bestId = null, bestD = Infinity;
        seeds.forEach(s => {
          if (!s.centroid) return;
          const dx = c.centroid[0] - s.centroid[0], dy = c.centroid[1] - s.centroid[1];
          const d = dx * dx + dy * dy;
          if (d < bestD) { bestD = d; bestId = countyToCustom[s.fips]; }
        });
        if (bestId) { countyToCustom[c.fips] = bestId; assigned.add(c.fips); }
      });

      activeRS = Object.keys(customStates)[0];
      recalcAllRS(); refreshMapFills(); renderRSPanel();
    };

    // attach newly added UI listeners
    const toggleLabels = document.getElementById("rs_toggle_labels");
    if (toggleLabels) toggleLabels.addEventListener("change", (e) => {
      customLabelsG.style("display", e.target.checked ? "block" : "none");
    });

    const toggleCounties = document.getElementById("rs_toggle_counties");
    if (toggleCounties) toggleCounties.addEventListener("change", () => {
      refreshMapFills();
    });

    const sortModeEl = document.getElementById("rs_sort_mode");
    if (sortModeEl) sortModeEl.addEventListener("change", () => {
      renderRSPanel();
    });

    function refreshMapFills() {
      const showCounties = document.getElementById("rs_toggle_counties") && document.getElementById("rs_toggle_counties").checked;

      const isRedraw = currentMode === "redraw";
      const isProportional = currentMode === "proportional";

      const projColorKeys = {
        density: "colorDensity",
        voteshare: "colorShare",
        flipped: "colorFlipped",
        shift: "colorShift",
        binary: "colorBinary",
        choropleth: "colorChoro"
      };

      const colorKey = projColorKeys[currentMode];

      // determine the fill callback
      let fillFn;
      if (isRedraw) {
        fillFn = d => {
          const sid = countyToCustom[d.fips];
          return (sid && customStates[sid]) ? customStates[sid].color : "#444";
        };
      } else if (isProportional) {
        fillFn = () => "#f4f6f8"; // clean background mapping
      } else {
        fillFn = d => d.proj ? (d.proj[colorKey] || "#ccc") : "#ccc";
      }

      // determine the stroke callback
      let strokeFn;
      if (isRedraw) {
        if (showCounties) {
          strokeFn = () => "rgba(0,0,0,0.15)"; // subtle county lines inside the state
        } else {
          strokeFn = d => {
            const sid = countyToCustom[d.fips];
            return (sid && customStates[sid]) ? customStates[sid].color : "#444";
          };
        }
      } else if (isProportional) {
        strokeFn = () => "none"; // hide county lines on proportional to un-clutter the bubbles
      } else {
        strokeFn = () => "rgba(255,255,255,0.2)";
      }

      // resolve stroke-width
      let strokeWidthVal;
      if (isRedraw) {
        strokeWidthVal = showCounties ? 0.2 : 0.5;
      } else if (isProportional) {
        strokeWidthVal = 0;
      } else {
        strokeWidthVal = 0.2;
      }

      // apply the configured render loops to the SVG selection
      countyPaths
        .attr("fill", fillFn)
        .attr("stroke", strokeFn)
        .attr("stroke-width", strokeWidthVal);

      // toggle custom boundaries overlay
      d3.select("#custom-borders-path")
        .style("display", isRedraw ? "block" : "none");
    }

    d3.select(window).on("mouseup.redraw", () => {
      if (isPainting) {
        isPainting = false;
        recalcRSStats();
        recalcRSBorders();
        refreshMapFills();
        renderRSPanel();
      }
    });

    // the county layer
    const countyPaths = g.append("g").attr("class", "counties-layer")
      .selectAll("path.county").data(usCounties).join("path")
      .attr("class", "county").attr("d", path)
      .attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 0.2)
      .on("mouseover", function (event, d) {
        if (!d.proj) return;
        highlightPath.attr("d", this.getAttribute("d")).style("display", "block").raise();

        if (isPainting && currentMode === "redraw" && activeRS) {
          countyToCustom[d.fips] = activeRS;
          this.setAttribute("fill", activePaintColor);
          if (document.getElementById("rs_toggle_counties") && !document.getElementById("rs_toggle_counties").checked) {
            this.setAttribute("stroke", activePaintColor);
          }
        }

        let customText = "";
        if (currentMode === "redraw" && countyToCustom[d.fips] && customStates[countyToCustom[d.fips]]) {
          const st = customStates[countyToCustom[d.fips]];
          customText = `<div style="color:#ffcc00; font-size:13px; margin-top:6px; border-top:1px solid #777; padding-top:4px;"><b>${st.name}</b> (${st.ev} EV)<br><b>Net:</b> ${st.winName} ${st.marginText}</div>`;
        }

        tooltip.style("display", "block").html(d.proj.tooltipHtml + customText);
      })
      .on("mousemove", (e) => tooltip.style("left", (e.pageX + 15) + "px").style("top", (e.pageY + 15) + "px"))
      .on("mouseout", function () { highlightPath.style("display", "none"); tooltip.style("display", "none"); })
      .on("mousedown", function (event, d) {
        if (currentMode !== "redraw" || !activeRS || !d.proj) return;

        if (event.button === 2) {
          activePaintColor = customStates[activeRS].color || "#aaa";
          isPainting = true;
          countyToCustom[d.fips] = activeRS;
          this.setAttribute("fill", activePaintColor);
          if (document.getElementById("rs_toggle_counties") && !document.getElementById("rs_toggle_counties").checked) {
            this.setAttribute("stroke", activePaintColor);
          }
        }
      })
      .on("click", function (event, d) {
        if (currentMode !== "redraw" || !activeRS || !d.proj || event.defaultPrevented) return;
        if (event.shiftKey) {
          const bs = d.proj.state;
          usCounties.forEach(c => { if (c.proj && c.proj.state === bs) countyToCustom[c.fips] = activeRS; });
        } else {
          countyToCustom[d.fips] = activeRS;
        }

        requestAnimationFrame(() => {
          recalcAllRS(); refreshMapFills(); renderRSPanel();
        });
      });

    // the circle layer
    const circles = g.append("g").attr("class", "circles-layer")
      .selectAll("circle.symbol").data(usCounties.filter(d => d.proj && d.centroid))
      .join("circle").attr("class", "symbol")
      .attr("transform", d => `translate(${d.centroid})`).attr("r", 0)
      .attr("fill", d => d.proj.colorBinary).attr("fill-opacity", 0.75).attr("stroke", "#fff")
      .attr("stroke-width", 0.5).attr("vector-effect", "non-scaling-stroke").style("pointer-events", "none");

    // the border layer
    const realStateBorders = g.append("g").attr("class", "state-borders-layer").append("path").datum(topojson.mesh(us, us.objects.states, (a, b) => a !== b)).attr("fill", "none").attr("stroke", "#333").attr("stroke-linejoin", "round").attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 0.8).attr("d", path).style("pointer-events", "none");
    const realNationBorders = g.append("g").attr("class", "nation-borders-layer").append("path").datum(topojson.mesh(us, us.objects.nation)).attr("fill", "none").attr("stroke", "#000").attr("stroke-linejoin", "round").attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 1.5).attr("d", path).style("pointer-events", "none");

    // the custom borders layer
    const customBordersPath = g.append("g").attr("class", "custom-borders-layer").append("path").attr("id", "custom-borders-path").attr("fill", "none").attr("stroke", "#000").attr("stroke-linejoin", "round").attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 1.2).style("pointer-events", "none").style("display", "none");
    const customLabelsG = g.append("g").attr("class", "custom-labels-layer").style("pointer-events", "none");

    // maplibre precinct & district map setup
    let precVisCache = null;
    let precViewDirty = true;
    let precColorCache = {};

    let _precColorExprCache = null;
    let _precColorExprKey = null;

    function getPrecinctGPUColorExpression() {
      const key = repColor + "|" + demColor;
      if (_precColorExprCache && _precColorExprKey === key) return _precColorExprCache;

      const toRgbStr = (hex, weight = 1) => {
        const c = d3.color(hex) || d3.color("#888888");
        if (weight !== 1) {
          const w = d3.interpolateRgb("#ffffff", c)(weight);
          const cw = d3.color(w);
          return `rgb(${cw.r}, ${cw.g}, ${cw.b})`;
        }
        return `rgb(${c.r}, ${c.g}, ${c.b})`;
      };

      const marginExpr = [
        "case",
        [">", ["coalesce", ["to-number", ["get", "votes_total"]], 0], 0],
        ["/",
          ["-", ["to-number", ["get", "votes_dem"]], ["to-number", ["get", "votes_rep"]]],
          ["to-number", ["get", "votes_total"]]
        ],
        0
      ];

      _precColorExprCache = [
        "interpolate", ["linear"], marginExpr,
        -0.60, toRgbStr(repColor, 1.0),
        -0.40, toRgbStr(repColor, 0.8),
        -0.20, toRgbStr(repColor, 0.6),
        -0.05, toRgbStr(repColor, 0.3),
        0.00, "#ffffff",
        0.05, toRgbStr(demColor, 0.3),
        0.20, toRgbStr(demColor, 0.6),
        0.40, toRgbStr(demColor, 0.8),
        0.60, toRgbStr(demColor, 1.0)
      ];
      _precColorExprKey = key;
      return _precColorExprCache;
    }

    const PRECINCT_SHUFFLED_FILL_EXPR = ["coalesce", ["feature-state", "color"], "#ffffff"];

    function byVotesDesc(a, b) { return b.votes - a.votes; }

    function throttlePrecinctUpdate() {
      if (currentMode !== "precinct") return;
      if (_precRafId) return;
      _precRafId = requestAnimationFrame(() => {
        _precRafId = 0;
        if (currentMode === "precinct") {
          updatePrecinctColors();
        }
      });
    }

    window._triggerPrecinctUpdate = () => {
      if (currentMode === "precinct") {
        precViewDirty = true;
        throttlePrecinctUpdate();
      }
    };

    async function ensureMapLibreReady() {
      if (_activeMlMap && _activeMlMapReady) return _activeMlMap;

      await ensureMapLibreScript();

      const container = document.getElementById("precinct_map_div");
      if (!container) return null;

      if (_activeMlMap) {
        destroyActiveMlMap();
      }

      return new Promise((resolve) => {
        _activeMlMap = new maplibregl.Map({
          container: "precinct_map_div",
          style: {
            version: 8,
            sources: {},
            layers: [
              {
                id: "bg",
                type: "background",
                paint: { "background-color": "#e2e6ea" }
              }
            ]
          },
          center: [4.875, 3.05],
          zoom: 1,
          maxZoom: 13,
          minZoom: 0,
          dragRotate: false,
          pitchWithRotate: false,
          renderWorldCopies: false,
          attributionControl: false,
          fadeDuration: 0,
          maxTileCacheSize: 512
        });

        _activeMlMap.on("load", () => {
          _activeMlMapReady = true;
          _activeMlMap.resize();
          const cont = _activeMlMap.getContainer();
          if (cont && cont.clientWidth > 0 && cont.clientHeight > 0) {
            try {
              _activeMlMap.fitBounds([[0, 0], [9.75, 6.1]], { padding: 0, animate: false });
            } catch (e) {
              console.warn("Could not fit bounds on load:", e);
            }
          } else {
            _activeMlMap.setCenter([4.875, 3.05]);
            _activeMlMap.setZoom(1);
          }
          resolve(_activeMlMap);
        });

        _activeMlMap.on("moveend", () => {
          if (currentMode === "precinct") {
            precViewDirty = true;
            if (!isUserInteracting) throttlePrecinctUpdate();
          }
        });

        _activeMlMap.on("idle", () => {
          if (currentMode === "precinct") {
            if (!isUserInteracting) throttlePrecinctUpdate();
          }
        });

        _activeMlMap.on("mousemove", (e) => {
          const ev = e.originalEvent;
          tooltip.style("left", (ev.pageX + 15) + "px").style("top", (ev.pageY + 15) + "px");
        });
      });
    }

    function setupPrecinctInteractions() {
      let hoveredBgId = null;
      _activeMlMap.on("mousemove", "precinct-fill", (e) => {
        if (currentMode !== "precinct") return;
        if (!e.features || e.features.length === 0) return;
        const feat = e.features[0];
        const geoid = String(feat.id || (feat.properties && feat.properties.GEOID) || "");
        if (!geoid) return;

        if (hoveredBgId && hoveredBgId !== geoid) {
          _activeMlMap.setFeatureState({ source: "blockgroups", sourceLayer: "blockgroups", id: hoveredBgId }, { hover: false });
        }
        hoveredBgId = geoid;
        _activeMlMap.setFeatureState({ source: "blockgroups", sourceLayer: "blockgroups", id: geoid }, { hover: true });

        _activeMlMap.getCanvas().style.cursor = "pointer";

        const countyFips = normalizeGeoid(geoid).slice(0, 5);
        const props = feat.properties || {};
        const baseTotal = Number(props.votes_total) || 0;
        const baseDem = Number(props.votes_dem) || 0;
        const baseRep = Number(props.votes_rep) || 0;
        const baseOth = Math.max(0, baseTotal - baseDem - baseRep);

        const countyInfo = baseCurrentMap[countyFips];
        const countyName = countyInfo ? countyInfo.county_name : (props.county || props.COUNTY || "unknown");
        const stateName = countyInfo ? countyInfo.state_po : (props.state || props.STATE || "");

        const mults = _fipsMultipliers[countyFips];
        const mD = mults ? mults.mD : 1;
        const mR = mults ? mults.mR : 1;
        const mO = mults ? mults.mO : 1;

        const dem = Math.round(baseDem * mD);
        const rep = Math.round(baseRep * mR);
        const rawOth = Math.round(baseOth * mO);

        const parentCounty = fipsResults[countyFips];
        const parentTotal = parentCounty ? (parentCounty.curDem + parentCounty.curRep + parentCounty.curOth) : 0;
        const countyOthRate = (parentCounty && parentTotal > 0) ? (parentCounty.curOth / parentTotal) : 0.03;

        const maxPrecinctRate = Math.min(0.92, Math.max(0.10, countyOthRate * 2.5 + 0.04));
        const oth = Math.min(rawOth, Math.round((dem + rep + rawOth) * maxPrecinctRate));
        const total = dem + rep + oth;

        const bgResults = [
          { id: demCandId, votes: dem, pct: total > 0 ? dem / total : 0 },
          { id: repCandId, votes: rep, pct: total > 0 ? rep / total : 0 }
        ];

        tpCandidatesInGame.forEach(candId => {
          const share = (mults && mults.tpShares && mults.tpShares[candId] !== undefined) ? mults.tpShares[candId] : (1 / Math.max(1, tpCandidatesInGame.length));
          const candVotes = Math.round(oth * share);
          bgResults.push({
            id: candId,
            votes: candVotes,
            pct: total > 0 ? candVotes / total : 0
          });
        });

        bgResults.sort((a, b) => b.votes - a.votes);

        const winner = bgResults[0];
        const second = bgResults.length > 1 ? bgResults[1] : { votes: 0, pct: 0 };
        const marginVal = winner.pct - second.pct;
        const side = (candsInfo.get(String(winner.id))?.last_name || "Winner");
        const pct = (marginVal * 100).toFixed(1);

        const candRowsHtml = bgResults.slice(0, 4).map(r => {
          const cInfo = candsInfo.get(String(r.id)) || {};
          const candName = (cInfo.last_name || r.id);
          const candColor = cInfo.color_hex || '#888';
          return `
                        <div style="display:flex; align-items:center; margin-bottom: 4px;">
                            <span style="display:inline-block; width:12px; height:12px; background-color:${candColor}; margin-right:8px; border: 1px solid #aaa;"></span>
                            <span style="font-weight:bold;">${candName}: ${(r.pct * 100).toFixed(1)}%</span>
                            <span style="color:#ccc; font-size:12px; margin-left:6px;">(${r.votes.toLocaleString()})</span>
                        </div>
                    `;
        }).join('');

        let customText = "";
        if (countyToCustom[countyFips] && customStates[countyToCustom[countyFips]]) {
          const st = customStates[countyToCustom[countyFips]];
          customText = `<div style="color:#ffcc00; font-size:13px; margin-top:6px; border-top:1px solid #777; padding-top:4px;"><b>${st.name}</b> (${st.ev} ev)<br><b>net:</b> ${st.winName} ${st.marginText}</div>`;
        }

        tooltip.style("display", "block").html(
          `<strong style="font-size:16px">Block group: ${geoid}</strong><br>` +
          `<div style="font-size:12px; color:#bbb; margin-top:-2px; margin-bottom:8px;">County: ${countyName}, State: ${stateName}</div>` +
          candRowsHtml +
          `<hr style="margin:6px 0; border:0; border-top:1px solid #777;"><div style="color:#ddd; font-size:13px; margin-top:4px;"><i>Margin: ${side} +${pct}%</i></div>` +
          customText
        );
      });

      _activeMlMap.on("mouseleave", "precinct-fill", () => {
        if (hoveredBgId && _activeMlMap) {
          _activeMlMap.setFeatureState({ source: "blockgroups", sourceLayer: "blockgroups", id: hoveredBgId }, { hover: false });
          hoveredBgId = null;
        }
        if (_activeMlMap) _activeMlMap.getCanvas().style.cursor = "";
        tooltip.style("display", "none");
      });
    }

    function setupDistrictInteractions() {
      _activeMlMap.on("mousemove", "cd-fill", (e) => {
        if (currentMode !== "districts") return;
        if (!e.features || e.features.length === 0) return;
        const feat = e.features[0];
        const cdCode = String(feat.properties.cd_code || feat.id || "");
        if (!cdCode) return;

        _activeMlMap.getCanvas().style.cursor = "pointer";

        const m = _currentDistrictMargins[cdCode];
        if (!m) return;

        const dem = Math.round(m.dem);
        const rep = Math.round(m.rep);
        const oth = Math.round(m.other);
        const total = dem + rep + oth;

        const districtResults = [
          { id: demCandId, votes: dem, pct: total > 0 ? dem / total : 0 },
          { id: repCandId, votes: rep, pct: total > 0 ? rep / total : 0 }
        ];

        if (tpCandidatesInGame && tpCandidatesInGame.length > 0) {
          tpCandidatesInGame.forEach(candId => {
            const candVotes = Math.round(m.tp ? (m.tp[candId] || 0) : 0);
            districtResults.push({
              id: candId,
              votes: candVotes,
              pct: total > 0 ? candVotes / total : 0
            });
          });
        }

        districtResults.sort((a, b) => b.votes - a.votes);

        const winner = districtResults[0];
        const second = districtResults.length > 1 ? districtResults[1] : { votes: 0, pct: 0 };
        const marginVal = winner.pct - second.pct;
        const sign = (candsInfo.get(String(winner.id))?.last_name || "Winner");
        const pctStr = (marginVal * 100).toFixed(1);

        const candRowsHtml = districtResults.slice(0, 4).map(r => {
          const cInfo = candsInfo.get(String(r.id)) || {};
          const candName = (cInfo.last_name || r.id);
          const candColor = cInfo.color_hex || '#888';
          return `
                        <div style="display:flex; align-items:center; margin-bottom: 4px;">
                            <span style="display:inline-block; width:12px; height:12px; background-color:${candColor}; margin-right:8px; border: 1px solid #aaa;"></span>
                            <span style="font-weight:bold;">${candName}: ${(r.pct * 100).toFixed(1)}%</span>
                            <span style="color:#ccc; font-size:12px; margin-left:6px;">(${r.votes.toLocaleString()})</span>
                        </div>
                    `;
        }).join('');

        let customText = "";
        const matchedFips = Object.keys(countyToCustom).find(fips => countyToCustom[fips] && fips.startsWith(cdCode.slice(0, 2)));
        if (matchedFips && customStates[countyToCustom[matchedFips]]) {
          const st = customStates[countyToCustom[matchedFips]];
          customText = `<div style="color:#ffcc00; font-size:13px; margin-top:6px; border-top:1px solid #777; padding-top:4px;"><b>${st.name}</b> (${st.ev} ev)<br><b>net:</b> ${st.winName} ${st.marginText}</div>`;
        }

        tooltip.style("display", "block").html(
          `<strong style="font-size:16px">District: ${cdCode}</strong><br>` +
          `<div style="font-size:12px; color:#bbb; margin-top:-2px; margin-bottom:8px;">Total votes: ${total.toLocaleString()}</div>` +
          candRowsHtml +
          `<hr style="margin:6px 0; border:0; border-top:1px solid #777;"><div style="color:#ddd; font-size:13px; margin-top:4px;"><i>Margin: ${sign} +${pctStr}%</i></div>` +
          customText
        );
      });

      _activeMlMap.on("mouseleave", "cd-fill", () => {
        if (_activeMlMap) _activeMlMap.getCanvas().style.cursor = "";
        tooltip.style("display", "none");
      });
    }

    async function ensurePrecinctLayers() {
      if (!_activeMlMap || !_activeMlMapReady) return;

      await ensurePmTilesScript();

      if (!window._pmtilesProtocolRegistered && window.pmtiles && window.maplibregl) {
        const protocol = new window.pmtiles.Protocol();
        window.maplibregl.addProtocol("pmtiles", protocol.tile);
        window._pmtilesProtocolRegistered = true;
      }

      await ensureFipsMultipliers(baseCurrentMap, fipsResults, tpCandidatesInGame);

      const tileUrl = `pmtiles://${getPmTilesUrl(CURRENT_YEAR)}`;

      if (!_activeMlMap.getSource("blockgroups")) {
        _activeMlMap.addSource("blockgroups", {
          type: "vector",
          url: tileUrl,
          promoteId: "GEOID",
          maxzoom: 11
        });
      }

      if (!_activeMlMap.getLayer("precinct-fill")) {
        _activeMlMap.addLayer({
          id: "precinct-fill",
          type: "fill",
          source: "blockgroups",
          "source-layer": "blockgroups",
          filter: [">", ["coalesce", ["to-number", ["get", "votes_total"]], 0], 0],
          paint: {
            "fill-color": getPrecinctGPUColorExpression(),
            "fill-opacity": 1
          }
        });
      } else {
        _activeMlMap.setLayoutProperty("precinct-fill", "visibility", "visible");
      }

      if (!_activeMlMap.getLayer("precinct-line")) {
        _activeMlMap.addLayer({
          id: "precinct-line",
          type: "line",
          source: "blockgroups",
          "source-layer": "blockgroups",
          filter: [">", ["coalesce", ["to-number", ["get", "votes_total"]], 0], 0],
          paint: {
            "line-color": "rgba(255,255,255,0.2)",
            "line-width": 0.15
          }
        });
      } else {
        _activeMlMap.setLayoutProperty("precinct-line", "visibility", "visible");
      }

      if (!_precinctLayersAdded) {
        setupPrecinctInteractions();
        _precinctLayersAdded = true;
      }
    }

    function updatePrecinctColors() {
      if (!_activeMlMap || !_activeMlMapReady || isUserInteracting || currentMode !== "precinct") return;

      const loadedPmTilesYear = PMTILES_URLS[CURRENT_YEAR] ? CURRENT_YEAR : "2008";
      let hasActiveShuffle = (loadedPmTilesYear !== CURRENT_YEAR) || (tpCandidatesInGame && tpCandidatesInGame.length > 0);
      if (!hasActiveShuffle) {
        for (let fips in _fipsMultipliers) {
          const mult = _fipsMultipliers[fips];
          if (Math.abs(mult.mD - 1) > 0.001 || Math.abs(mult.mR - 1) > 0.001 || Math.abs(mult.mO - 1) > 0.001) {
            hasActiveShuffle = true;
            break;
          }
        }
      }

      if (!hasActiveShuffle) {
        try {
          _activeMlMap.removeFeatureState({ source: "blockgroups", sourceLayer: "blockgroups" });
        } catch (e) { }
        _activeMlMap.setPaintProperty("precinct-fill", "fill-color", getPrecinctGPUColorExpression());
        precColorCache = {};
        return;
      }

      if (precViewDirty || !precVisCache) {
        let raw;
        try {
          raw = _activeMlMap.queryRenderedFeatures({ layers: ["precinct-fill"] });
        } catch (e) {
          return;
        }
        if (!raw || raw.length === 0) return;
        const seenB = new Set();
        const nextVis = [];
        for (let ri = 0; ri < raw.length; ri++) {
          const rf = raw[ri];
          const rg = normalizeGeoid(rf.id || (rf.properties && rf.properties.GEOID));
          if (!rg || seenB.has(rg)) continue;
          seenB.add(rg);
          const rp = rf.properties || {};
          nextVis.push({
            geoid: rg,
            cf: rg.slice(0, 5),
            vt: Number(rp.votes_total) || 0,
            vd: Number(rp.votes_dem) || 0,
            vr: Number(rp.votes_rep) || 0
          });
        }

        const pruned = {};
        for (let ci = 0; ci < nextVis.length; ci++) {
          const g = nextVis[ci].geoid;
          const prev = precColorCache[g];
          if (prev !== undefined) pruned[g] = prev;
        }
        precColorCache = pruned;

        precVisCache = nextVis;
        precViewDirty = false;
      }

      if (precVisCache.length === 0) return;

      _activeMlMap.setPaintProperty("precinct-fill", "fill-color", PRECINCT_SHUFFLED_FILL_EXPR);

      requestAnimationFrame(() => {
        if (currentMode !== "precinct") return;
        const len = precVisCache.length;
        const numTp = (tpCandidatesInGame && tpCandidatesInGame.length > 0) ? tpCandidatesInGame.length : 0;

        const scratch = numTp > 0 ? [{ id: demCandId, votes: 0 }, { id: repCandId, votes: 0 }] : null;
        if (numTp > 0) {
          for (let ti = 0; ti < numTp; ti++) scratch.push({ id: tpCandidatesInGame[ti], votes: 0 });
        }

        for (let fi = 0; fi < len; fi++) {
          const f = precVisCache[fi];
          const geoid = f.geoid;
          const countyFips = f.cf;

          const mults = _fipsMultipliers[countyFips];
          if (!mults) continue;

          const dem = Math.round(f.vd * mults.mD);
          const rep = Math.round(f.vr * mults.mR);
          const ots = Math.round(Math.max(0, f.vt - f.vd - f.vr) * mults.mO);
          const total = dem + rep + ots;

          let winnerId, maxVotes, secondVotes;

          if (numTp === 0) {
            if (dem >= rep) {
              winnerId = demCandId; maxVotes = dem; secondVotes = rep;
            } else {
              winnerId = repCandId; maxVotes = rep; secondVotes = dem;
            }
          } else {
            scratch[0].id = demCandId; scratch[0].votes = dem;
            scratch[1].id = repCandId; scratch[1].votes = rep;

            const tpShares = mults.tpShares;
            const defaultShare = 1 / numTp;
            for (let ti = 0; ti < numTp; ti++) {
              const candId = tpCandidatesInGame[ti];
              const share = (tpShares && tpShares[candId] !== undefined) ? tpShares[candId] : defaultShare;
              const row = scratch[2 + ti];
              row.id = candId;
              row.votes = Math.round(ots * share);
            }

            scratch.sort(byVotesDesc);

            winnerId = scratch[0].id;
            maxVotes = scratch[0].votes;
            secondVotes = scratch.length > 1 ? scratch[1].votes : 0;
          }

          // margin & color lookup
          const marginVal = total > 0 ? (maxVotes - secondVotes) / total : 0;
          const interpolator = colorInterpolators[winnerId];
          const color = interpolator ? interpolator(Math.sqrt(marginVal)) : "#888888";

          // only touch internals if the state changed
          const sig = winnerId + "_" + color;
          if (precColorCache[geoid] === sig) continue;
          precColorCache[geoid] = sig;

          _activeMlMap.setFeatureState(
            { source: "blockgroups", sourceLayer: "blockgroups", id: geoid },
            { color: color }
          );
        }
      });
    }

    // decade-level boundary-matched fallback helper
    function getFallbackVotesUrl(year, vintage) {
      const v = parseInt(vintage, 10);

      // modern decennial boundary mappings
      if (v >= 118) return getCdVotesUrl("2024", "119");
      if (v >= 113 && v <= 117) {
        const y = parseInt(year, 10);
        if (Math.abs(y - 2020) < Math.abs(y - 2016)) {
          return getCdVotesUrl("2020", "117");
        } else {
          return getCdVotesUrl("2016", "115");
        }
      }
      if (v >= 108 && v <= 112) return getCdVotesUrl("2008", "111");
      if (v >= 103 && v <= 107) return getCdVotesUrl("2008", "111");

      // for older/nonexistent historical cycles
      return "";
    }

    async function initDistrictLayer(vintage) {
      if (!_activeMlMap || !_activeMlMapReady) return;

      const v = vintage || document.getElementById("cd_vintage_selector")?.value || "2026";

      if (_cdCurrentVintage === v && _activeMlMap.getSource("districts-source")) {
        if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "visible");
        if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "visible");
        recolorDistricts(v, _districtCache.votes[v]);
        return;
      }

      invalidateDistrictCacheIfYearChanged();

      try {
        let geojson, votesTable = {};
        let exactVotesLoaded = false;

        const cachedTable = _districtCache.votes[v];
        const cachedGeo = _districtCache.geojson[v];
        if (cachedTable && cachedGeo) {
          geojson = cachedGeo;
          votesTable = cachedTable;
          exactVotesLoaded = true;
        }

        if (!exactVotesLoaded) try {
          const [geoRes, votesRes] = await Promise.all([
            fetch(getCdGeojsonUrl(v)),
            fetch(getCdVotesUrl(CURRENT_YEAR, v))
          ]);

          if (!geoRes.ok) throw new Error("GeoJSON 404");
          if (!votesRes.ok) throw new Error("Votes file 404");

          geojson = await geoRes.json();
          votesTable = await votesRes.json();
          exactVotesLoaded = true;
        } catch (firstErr) {
          // fetch boundary-matched decade fallback blueprint to retain non-homogeneous splits
          //console.warn(`Votes file 404 for ${CURRENT_YEAR} vintage ${v}. Retrying decade-level fallback...`);
          const fallbackUrl = getFallbackVotesUrl(CURRENT_YEAR, v);
          if (fallbackUrl) {
            try {
              const refMatch = fallbackUrl.match(/cd_votes_\d+_(\d+)\.json/);
              const refVintage = refMatch ? refMatch[1] : "0";

              // load the fallback directly if it is the EXACT same vintage
              // if they are different, we must run the dynamic generator instead
              if (String(v) === String(refVintage)) {
                [geojson, votesTable] = await Promise.all([
                  fetch(getCdGeojsonUrl(v)).then(r => r.json()),
                  fetch(fallbackUrl).then(r => {
                    if (!r.ok) throw new Error("Fallback votes file 404");
                    return r.json();
                  })
                ]);
                exactVotesLoaded = true;
                //console.log(`Loaded matching decennial fallback directly (no generator needed): ${fallbackUrl}`);
              }
            } catch (fallErr) {
              console.warn("Matching decennial fallback failed:", fallErr);
            }
          }

          if (!exactVotesLoaded) {
            // otherwise, load just the GeoJSON and run the generator with proxy
            try {
              geojson = await fetch(getCdGeojsonUrl(v)).then(r => r.json());
            } catch (geoErr) {
              console.error("Could not load GeoJSON for vintage:", v);
              return;
            }
          }
        }

        if (!geojson) return;

        // normalize and ensure cd_code is always populated on features
        geojson.features.forEach(f => {
          const cdCode = getFeatureCdCode(f);
          if (cdCode) {
            f.properties.cd_code = cdCode;
          }
        });

        // convert lat/long to screen space before calculating county weights
        const firstGeom = geojson.features[0]?.geometry;
        let isGeographic = false;
        let firstPt = null;
        if (firstGeom && firstGeom.coordinates) {
          if (firstGeom.type === "Polygon") firstPt = firstGeom.coordinates[0][0];
          else if (firstGeom.type === "MultiPolygon") firstPt = firstGeom.coordinates[0][0][0];
        }
        if (firstPt && Array.isArray(firstPt) && isFinite(firstPt[0]) && firstPt[0] < 0 && firstPt[0] >= -180) {
          isGeographic = true;
        }

        if (isGeographic) {
          projectGeoJsonToScreen(geojson);
        }

        _districtCache.geojson[v] = geojson;

        let finalVotesTable = votesTable;

        if (!exactVotesLoaded) {
          //console.log(`Generating dynamic spatial district weights from county shapes for ${CURRENT_YEAR} / vintage ${v}...`);

          const fallbackUrl = getFallbackVotesUrl(CURRENT_YEAR, v);
          let proxyTable = null;

          if (fallbackUrl) {
            try {
              proxyTable = await fetch(fallbackUrl).then(r => {
                if (!r.ok) throw new Error("Fallback votes file 404");
                return r.json();
              });
              //console.log(`Successfully loaded fallback blueprint from: ${fallbackUrl}`);
            } catch (fallbackErr) {
              console.warn("Could not load fallback blueprint:", fallbackErr);
            }
          }

          let refGeojsonData = null;
          if (proxyTable) {
            let refVintage = "111";
            const refMatch = fallbackUrl.match(/cd_votes_\d+_(\d+)\.json/);
            if (refMatch) refVintage = refMatch[1];

            try {
              if (_districtCache.geojson[refVintage]) {
                refGeojsonData = _districtCache.geojson[refVintage];
              } else {
                refGeojsonData = await fetch(getCdGeojsonUrl(refVintage)).then(r => r.json());
              }
            } catch (refGeoErr) {
              console.warn("Could not load reference GeoJSON for cross-walk:", refGeoErr);
            }
          }

          finalVotesTable = generateDistrictVotesTable(geojson, usCounties, fipsResults, proxyTable, refGeojsonData, proxyTable);
        }

        _districtCache.votes[v] = finalVotesTable;

        const src = _activeMlMap.getSource("districts-source");
        if (src) {
          src.setData(geojson);
        } else {
          _activeMlMap.addSource("districts-source", {
            type: "geojson",
            data: geojson,
            promoteId: "cd_code"
          });
        }

        if (!_activeMlMap.getLayer("cd-fill")) {
          const beforeId = _activeMlMap.getLayer("precinct-line") ? "precinct-line" : undefined;
          _activeMlMap.addLayer({
            id: "cd-fill",
            type: "fill",
            source: "districts-source",
            paint: {
              "fill-color": "#e5e5e8",
              "fill-opacity": 1
            }
          }, beforeId);
        } else {
          _activeMlMap.setLayoutProperty("cd-fill", "visibility", "visible");
        }

        if (!_activeMlMap.getLayer("cd-line")) {
          _activeMlMap.addLayer({
            id: "cd-line",
            type: "line",
            source: "districts-source",
            paint: {
              "line-color": "#ffffff",
              "line-width": 0.8
            }
          });
        } else {
          _activeMlMap.setLayoutProperty("cd-line", "visibility", "visible");
        }

        if (!_districtLayersAdded) {
          setupDistrictInteractions();
          _districtLayersAdded = true;
        }

        _cdCurrentVintage = v;
        invalidateDistrictFillMemo();
        recolorDistricts(v, finalVotesTable);

      } catch (err) {
        console.error("Error drawing districts:", err);
      }
    }

    function removeDistrictLayer() {
      if (!_activeMlMap) return;
      if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "none");
      if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "none");
    }

    function recolorDistricts(vintage, votesTable) {
      if (!_activeMlMap || !_activeMlMapReady || !_activeMlMap.getLayer("cd-fill")) return;

      const table = votesTable || {};
      const cdMargins = computeCdMargins(table, fipsResults, demCandId, repCandId, tpCandidatesInGame);
      _currentDistrictMargins = cdMargins;

      // if empty, set default color
      const keys = Object.keys(cdMargins);
      if (keys.length === 0) {
        _activeMlMap.setPaintProperty("cd-fill", "fill-color", "#e5e5e8");
        _lastCdFillExpr = "#e5e5e8";
        _lastCdFillSig = "__empty__";
        return;
      }

      const colorMatchExpression = ["match", ["get", "cd_code"]];
      const sigParts = [];

      for (const cdCode in cdMargins) {
        const m = cdMargins[cdCode];

        const candidateVotes = [
          { id: demCandId, votes: m.dem },
          { id: repCandId, votes: m.rep }
        ];
        if (m.tp) {
          for (const candId in m.tp) {
            candidateVotes.push({ id: candId, votes: m.tp[candId] });
          }
        }

        candidateVotes.sort(byVotesDesc);

        const winner = candidateVotes[0];
        const runnerUp = candidateVotes.length > 1 ? candidateVotes[1] : { votes: 0 };

        const totalVotes = m.dem + m.rep + (m.other || 0);
        const marginPct = totalVotes > 0 ? (winner.votes - runnerUp.votes) / totalVotes : 0;

        const interpolator = colorInterpolators[winner.id];
        const color = interpolator ? interpolator(Math.sqrt(marginPct)) : "#888888";
        colorMatchExpression.push(cdCode, color);
        sigParts.push(cdCode, color);
      }

      colorMatchExpression.push("#e5e5e8");

      const sig = sigParts.join("|");
      if (sig === _lastCdFillSig && _lastCdFillExpr) {
        return;
      }

      _activeMlMap.setPaintProperty("cd-fill", "fill-color", colorMatchExpression);
      _lastCdFillExpr = colorMatchExpression;
      _lastCdFillSig = sig;
    }

    function invalidateDistrictFillMemo() {
      _lastCdFillExpr = null;
      _lastCdFillSig = null;
    }

    function setMapMode(uiMode) {
      currentMode = uiMode;
      const isRedraw = uiMode === "redraw";
      const isProp = uiMode === "proportional";
      const isDistrict = uiMode === "districts";

      const redrawPanel = document.getElementById("redraw_panel");
      const normalInst = document.getElementById("normal_instructions");
      const redrawInst = document.getElementById("redraw_instructions");
      const cdSelector = document.getElementById("cd_vintage_selector");

      if (redrawPanel) redrawPanel.style.display = isRedraw ? "flex" : "none";
      if (redrawInst) redrawInst.style.display = isRedraw ? "block" : "none";
      if (normalInst) normalInst.style.display = isRedraw ? "none" : "block";
      if (cdSelector) cdSelector.style.display = isDistrict ? "inline-block" : "none";

      realStateBorders.style("display", (isRedraw || isDistrict) ? "none" : "block");

      if (isRedraw) {
        const labelsChecked = document.getElementById("rs_toggle_labels") ? document.getElementById("rs_toggle_labels").checked : true;
        customLabelsG.style("display", labelsChecked ? "block" : "none");
        if (Object.keys(customStates).length === 0 && document.getElementById("rs_btn_new")) document.getElementById("rs_btn_new").click();
        recalcAllRS(); renderRSPanel();
      } else {
        customLabelsG.style("display", "none");
      }

      const moreSelector = document.getElementById("more_modes_selector");
      if (moreSelector) {
        if (uiMode === "redraw") {
          moreSelector.style.color = "#d9534f";
          moreSelector.style.fontWeight = "bold";
        } else if (uiMode === "districts") {
          moreSelector.style.color = "#17a2b8";
          moreSelector.style.fontWeight = "bold";
        } else {
          moreSelector.style.color = "";
          moreSelector.style.fontWeight = "";
        }
      }

      refreshMapFills();

      if (isProp) { const sqrtK = Math.sqrt(currentZoomK); circles.transition().duration(400).attr("r", d => d.baseR / sqrtK); }
      else circles.transition().duration(400).attr("r", 0);

      // toggle maplibre precinct / district container
      const countySvg = document.getElementById("county_svg");
      let precinctMapDiv = document.getElementById("precinct_map_div");
      if (countySvg) {
        if (!precinctMapDiv) {
          precinctMapDiv = document.createElement("div");
          precinctMapDiv.id = "precinct_map_div";
          precinctMapDiv.style.cssText = "width: 100%; height: 100%; display: none; position: absolute; top: 0; left: 0;";
          countySvg.parentNode.insertBefore(precinctMapDiv, countySvg);
          countySvg.parentNode.style.position = "relative";
        }

        if (isDistrict) {
          countySvg.style.display = "none";
          precinctMapDiv.style.display = "block";

          requestAnimationFrame(async () => {
            await ensureMapLibreReady();
            if (_activeMlMap) {
              _activeMlMap.resize();
              if (isDistrict) {
                if (_activeMlMap.getLayer("precinct-fill")) _activeMlMap.setLayoutProperty("precinct-fill", "visibility", "none");
                if (_activeMlMap.getLayer("precinct-line")) _activeMlMap.setLayoutProperty("precinct-line", "visibility", "none");
                await initDistrictLayer();
              } else {
                if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "none");
                if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "none");
                await ensurePrecinctLayers();
                precViewDirty = true;
                throttlePrecinctUpdate();
              }
            }
          });
        } else {
          countySvg.style.display = "block";
          precinctMapDiv.style.display = "none";
          if (_activeMlMap) {
            if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "none");
            if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "none");
            if (_activeMlMap.getLayer("precinct-fill")) _activeMlMap.setLayoutProperty("precinct-fill", "visibility", "none");
            if (_activeMlMap.getLayer("precinct-line")) _activeMlMap.setLayoutProperty("precinct-line", "visibility", "none");
          }
        }
      }
    }

    const mapControls = document.getElementById("map_controls");
    if (mapControls) {
      const radios = mapControls.querySelectorAll("input[name='map_mode']");
      const moreSelector = document.getElementById("more_modes_selector");

      radios.forEach(r => {
        r.addEventListener("change", (e) => {
          if (e.target.checked) {
            if (moreSelector) moreSelector.value = "";
            setMapMode(e.target.value);
          }
        });
      });

      if (moreSelector) {
        moreSelector.addEventListener("change", (e) => {
          const val = e.target.value;
          if (val) {
            radios.forEach(r => r.checked = false);
            setMapMode(val);
          } else {
            const marginRadio = mapControls.querySelector("input[value='choropleth']");
            if (marginRadio) {
              marginRadio.checked = true;
              setMapMode("choropleth");
            }
          }
        });
      }
    }

    const vintageSelector = document.getElementById("cd_vintage_selector");
    if (vintageSelector) {
      vintageSelector.addEventListener("change", () => {
        if (currentMode === "districts") {
          initDistrictLayer(vintageSelector.value);
        }
      });
    }

    let lastZoomK = 1;
    let zoomTicking = false;

    const zoom = d3.zoom().scaleExtent([1, 10])
      .translateExtent([[0, 0], [975, 610]])
      .clickDistance(10)
      .filter(event => { if (currentMode === "redraw" && event.type === "mousedown") return event.button === 0; return !event.button; })
      .on("zoom", (event) => {
        if (currentMode === "districts") return;

        // if we zoom down enough and scroll out (mouse) or pinch in (touch), switch maps smoothly
        if (mode === 'seamless' && event.transform.k <= 1.05 && event.sourceEvent) {
          const isWheelOut = event.sourceEvent.type === 'wheel' && event.sourceEvent.deltaY > 0;
          const isPinchOut = event.sourceEvent.type === 'touchmove' && currentZoomK > event.transform.k;

          if (isWheelOut || isPinchOut) {
            if (window._switchToStateMap) {
              window._switchToStateMap();
              setTimeout(() => {
                d3.select("#county_svg").call(zoom.transform, d3.zoomIdentity);
              }, 0);
              return;
            }
          }
        }

        currentZoomK = event.transform.k;
        g.attr("transform", event.transform);

        if (!zoomTicking) {
          requestAnimationFrame(() => {
            if (currentMode === "proportional" && currentZoomK !== lastZoomK) {
              const sqrtK = Math.sqrt(currentZoomK);
              circles.attr("r", d => d.baseR / sqrtK);
            }
            if (currentMode === "redraw" && currentZoomK !== lastZoomK) {
              customLabelsG.selectAll(".rs-lbl-name").style("font-size", `${Math.max(4, 11 / Math.sqrt(currentZoomK))}px`);
              customLabelsG.selectAll(".rs-lbl-ev").style("font-size", `${Math.max(3, 9 / Math.sqrt(currentZoomK))}px`);
            }
            lastZoomK = currentZoomK;
            zoomTicking = false;
          });
          zoomTicking = true;
        }
      });

    window._d3zoom = zoom;
    svg.call(zoom);

    populateCdVintageSelector(CURRENT_YEAR);

    const statusLabel = document.getElementById("county_map_status");
    if (statusLabel) statusLabel.style.display = "none";
    setMapMode("choropleth");

  } catch (err) {
    console.error(err);
    const statusNode = document.getElementById("county_map_status");
    if (statusNode) statusNode.innerHTML = "<span style='color:red'>Error processing map data. Check console.</span>";
  }
}
