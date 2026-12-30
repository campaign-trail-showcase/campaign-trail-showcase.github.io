// coded by themccain
// written by generalrise

var SelfSabotage = 0;

e.cyoa = true;

function getQuestionNumberFromPk(pk) {
    return e_temp.questions_json.map(q=>q.pk).indexOf(pk)-1;
}

	function tunnel(new_q){
		return e.questions_json[e.questions_json.map(f=>f.pk).indexOf(new_q)];
	} 

cyoAdventure = function (a) {
    ans = e.player_answers[campaignTrail_temp.player_answers.length-1];
    e.noCounter += 1;

if (ans == 14557) {
e.questions_json[5] = tunnel(15124);
 SelfSabotage  += 1; // counts how many odd answers you pick
 }

if (ans == 14746) {
SelfSabotage  += 1; 
}


if (SelfSabotage == 2) {
e.questions_json[14] = tunnel(15243);
 }

if (ans == 15250) {
e.questions_json[15] = tunnel(15228);
e.questions_json[16] = tunnel(15233);
campaignTrail_temp.running_mate_last_name = 'Clinton';
campaignTrail_temp.running_mate_first_name = 'Bill';
campaignTrail_temp.running_mate_image_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Bill_Clinton.jpg/220px-Bill_Clinton.jpg';
 }

}
campaignTrail_temp.cyoa = true;

// pk -> index lookup for questions
let _questionIdxByPk = null;

function _rebuildQuestionIdxMap() {
  _questionIdxByPk = new Map();
  const arr = campaignTrail_temp.questions_json;
  for (let i = 0; i < arr.length; i++) {
    _questionIdxByPk.set(Number(arr[i].pk), i);
  }
}

// returns the true array index (>= 0) or -1 if not found
function getQuestionIndexFromPk(pk) {
  const n = Number(pk);
  if (!_questionIdxByPk) _rebuildQuestionIdxMap();

  let idx = _questionIdxByPk.get(n);
  // if map is stale, rebuild once
  if (idx == null || campaignTrail_temp.questions_json[idx]?.pk !== n) {
    _rebuildQuestionIdxMap();
    idx = _questionIdxByPk.get(n);
  }
  return idx ?? -1;
}

// index to assign into question_number before nextQuestion()
function getJumpIndexFromPk(pk) {
  const idx = getQuestionIndexFromPk(pk);
  return idx >= 0 ? idx - 1 : -1;
}

// for backwards compatibility
function getQuestionNumberFromPk(pk) {
  return getJumpIndexFromPk(pk);
}

function questionSwapper(pk1, pk2) {
    const questionData = campaignTrail_temp.questions_json;
    
    // find indices of the questions
    const index1 = getQuestionIndexFromPk(pk1);
    const index2 = getQuestionIndexFromPk(pk2);
    
    // validate both questions exist
    if (index1 === -1 || index2 === -1) {
        console.warn(`questionSwapper: Could not find question(s) with pk ${pk1} and/or ${pk2}`);
        return false;
    }
    
    // swap the entire question objects
    [questionData[index1], questionData[index2]] = [questionData[index2], questionData[index1]];
    
    // rebuild the index map since positions changed
    _rebuildQuestionIdxMap();
    
    return true;
}

function answerSwapper(pk1, pk2, takeEffects = true) {
    // hardcoded JSON data for answers
    const answerData = campaignTrail_temp.answers_json;

    // find the indices of the objects with the specified PKs
    const index1 = answerData.findIndex(item => item.pk === pk1);
    const index2 = answerData.findIndex(item => item.pk === pk2);

    // check if objects with those PKs exist
    if (index1 === -1 || index2 === -1) {
        return;
    }

    // swap the question values
    const tempQuestion = answerData[index1].fields.question;
    answerData[index1].fields.question = answerData[index2].fields.question;
    answerData[index2].fields.question = tempQuestion;

    // if takeEffects is true, answers swap effects also
    if (takeEffects) {
        const otherJsons = [
            campaignTrail_temp.answer_score_global_json,
            campaignTrail_temp.answer_score_issue_json,
            campaignTrail_temp.answer_score_state_json
        ];

        otherJsons.forEach(jsonData => {
            jsonData.forEach(item => {
                if (item.fields.answer === pk1) {
                    item.fields.answer = pk2;
                }
            });
        });
    }
}
cyoAdventure = function (a) {
    ans = campaignTrail_temp.player_answers[campaignTrail_temp.player_answers.length-1];
}

campaignTrail_temp.questions_json = [
    {
        "model": "campaign_trail.question",
        "pk": 623,
        "fields": {
            "priority": 1,
            "description": "(December 2nd, 1812) Mr. Clinton, the election results are back. Congratulations, you are the 5th President of the United States. Your victory is a massive upset, and supporters of James Madison are shocked. How did you win? Well, you managed to pull off an upset in Pennsylvania and Maryland. What do you plan on saying after this event?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 624,
        "fields": {
            "priority": 1,
            "description": "(March 4th, 1813) It is noon, and you are standing in front of Chief Justice John Marshall. James Madison is standing behind you, and you are ready to take the oath.",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 625,
        "fields": {
            "priority": 1,
            "description": "(March 5th 1813) It has been just 24 hours since the exact moment your presidency began. What is your main objective?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 639,
        "fields": {
            "priority": 1,
            "description": "(April 6th, 1813) Mr. Clinton, it has been a month since you took office, and the US is still at war with Great Britain. Indecisive results came out of the Battle of Tipton's Island. What do you have to say? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 638,
        "fields": {
            "priority": 1,
            "description": "(April 10th 1813) After announcing that you will end the war with peace, you are disliked in the Midwest and the South. However, you are loved in the Northeast. But the question comes. When will you head over to Great Britain to negotiate a peace treaty? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 626,
        "fields": {
            "priority": 1,
            "description": "(April 23rd 1813) Your deal with Great Britain is spreading like wildfire. You are receiving threats from the Midwest and South, while being praised in the Northeast. Will you do anything to calm the storm?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 635,
        "fields": {
            "priority": 1,
            "description": "(July 16th, 1813) Indiana and Illinois have officially become the 19th and 20th states. Meanwhile, the Mississippi Territory has established borders for two future states: Alabama and Mississippi. Both states plan to seek admission to the Union in 1817, allowing them ample time to prepare for statehood. What shall you say? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 628,
        "fields": {
            "priority": 1,
            "description": "(August 1st 1813) President Clinton, as August 8th rolls around, it is imperative that you head to Great Britain to hammer out a peace deal, alongside Robert Jenkinson, the 2nd Earl of Liverpool. Have you anything to add?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 636,
        "fields": {
            "priority": 1,
            "description": "(August 8th, 1813) You have travelled across the great and vast sea to meet with Earl Jenkinson. You are accompanied by your ambassador, your Secretary of State, and surrounded by members of the British Parliament. All eyes fall upon you; what shall be your pitch for peace?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 634,
        "fields": {
            "priority": 1,
            "description": "(August 9th 1813) Mr. Clinton. SUCCESS! The United States and Great Britain have successfully reached a peace deal, and the War of 1812 is over! You are praised in New England and the Northeast. But you are despised in the South. The Midwest remains indifferent to the situation. So how are you going to react?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 632,
        "fields": {
            "priority": 1,
            "description": "(August 15th 1813) You have officially returned to the Capital City, Washington, DC. With the end of the war negotiated, you are met with numerous other crises to contend with. The economy is lagging, and your allies are cooling towards you. Is there anything you would like to do to rescue the economy?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 631,
        "fields": {
            "priority": 1,
            "description": "(August 16th, 1813) Tragedy struck today. Your wife Maria's stepfather and your stepfather-in-law, Samuel Osgood, passed away 4 days ago while you and your family were arriving home from Great Britain. Osgood served as the 4th United States Postmaster General under George Washington. There will be a funeral planned for the deceased; you are left with a hard choice. Will you attend the funeral or miss it to sign an urgent bill that will strengthen our economy after the treaty with Britain? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 633,
        "fields": {
            "priority": 1,
            "description": "(March 10th 1816) Fast foward three years later, your candidacy for re-election is in the books, as you are renominated without contest. On the Southern Republicans' side, things are getting complicated. However, one name has come above the rest. James Monroe. Monroe has grown displeased with you after your signing of the peace treaty with Great Britain. He plans on to attack you about it constantly. Will you attack him? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 629,
        "fields": {
            "priority": 1,
            "description": "(March 16th 1816) Mr. Clinton, you have chosen to replace your vice president with the former governor of Maryland, John Eager Howard. What will you say about this decision? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 630,
        "fields": {
            "priority": 1,
            "description": "(March 17th 1816) The Southern Democratic Republicans have nominated Former New York Governor Daniel D. Tompkins as Monroe's Running Mate. Will you attack him?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 644,
        "fields": {
            "priority": 1,
            "description": "The main election is in full swing now! Monroe is consistently attacking you for the peace deal you made with Great Britain back in August of 1813. What will you do to attack him back? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 649,
        "fields": {
            "priority": 1,
            "description": "There has been some talk of Missouri becoming a state, but under the parallel 36°30′ north line. Will you sign it into law in your second term? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 641,
        "fields": {
            "priority": 1,
            "description": "You are a Northern president with Federalist support—and the Federalists have increasingly become an anti-slavery organization. People wonder if you could give a stance on the grand slavery question.",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 645,
        "fields": {
            "priority": 1,
            "description": "How often do you want to talk about your background? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 648,
        "fields": {
            "priority": 1,
            "description": "Former President James Madison has officially endorsed James Monroe for President. However, you need to think of some endorsements. Who do you have in mind?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 646,
        "fields": {
            "priority": 1,
            "description": "With only a few states in the union that have a popular vote system, what states do you plan on visiting to boost voters. ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 643,
        "fields": {
            "priority": 1,
            "description": "One scandal that Monroe keeps on attacking you about is the duel you were in with a supporter of Aaron Burr in 1802. Southern Republicans call you an aggressive killer. What will you do to defend yourself? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 650,
        "fields": {
            "priority": 1,
            "description": "One politician who dislikes you is fellow Kentuckian, Speaker of the House Henry Clay. However, he writes you a letter and says there is one way to win his endorsement: your opinion on an Internal Improvements bill and whether you would sign it. What will you write?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 651,
        "fields": {
            "priority": 1,
            "description": "Europe and Indonesia have been going through food shortages and famines since earlier this year. This happened after Mount Tambora erupted in West Nusa Tenggara, Indonesia, in 1815. This was found to be a stratovolcano. The damage and destruction in parts of Europe and Indonesia have been catastrophic, most covered in ash. Will you send any aid to help during this hard time? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15625,
        "fields": {
            "description": "Currently, 9/20 states have their electors chosen by their state legislatures. One of them is Vermont, which your advisors think is winnable in this election. Will you make an attempt to win their legislature? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 14474,
        "fields": {
            "priority": 1,
            "description": "In April, you signed the Tariff of 1816, which has helped the economy even more than it already has. The South, however, is angry with the bill, and talk of states seceding is underway. What is your opinion on this? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 14476,
        "fields": {
            "priority": 1,
            "description": "Mr. Clinton. There is a new issue coming along with a new project called the Erie Canal. Northern Democratic Republicans strongly support the Canal to link Lake Erie with the Atlantic Coast. Do you have any consideration of taking part in this project if you are re-elected?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 14477,
        "fields": {
            "priority": 1,
            "description": "You open one of your many letters on you desk, this one coming from a concerned land speculator in the West, talking about the relationship between Native and Settler. Can you give a definitive take on such a policy?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 14475,
        "fields": {
            "priority": 1,
            "description": "In the final days of campaigning, is there anything that you want to add? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 14478,
        "fields": {
            "priority": 0,
            "description": "Are there any states you want to visit before Election Day? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15124,
        "fields": {
            "priority": 0,
            "description": "Mr. Clinton, you have broken your promise to make a peace deal with Great Britain. New England is pissed, while the South and Midwest applaud you. What made you change your mind?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15125,
        "fields": {
            "priority": 0,
            "description": "(December 26th 1813) Mr. Clinton, even though you broke your promise on ending the war with a peace deal, things have been looking promising thus far. With major victories such as the Battle of Lake Erie and the Battle of the Thames. How will you address the great news?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15126,
        "fields": {
            "priority": 0,
            "description": " (August 14th 1814) Mr. Clinton! Bloody wake up! The damn redcoats did it. The Executive Mansion is burning down! We need to move! ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15127,
        "fields": {
            "priority": 0,
            "description": "Mr. Clinton, we got everyone out. However, the redcoats got away! What shall we do? ",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15128,
        "fields": {
            "priority": 0,
            "description": "(December 1814) Mr. Clinton, we have just received news that the House and Senate are staying Northern Democratic Republican! And, the Battle in Ontario and Quebec has ended in a draw. Both sides are getting weaker. What shall you do?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15129,
        "fields": {
            "priority": 0,
            "description": "(November 1816) Well, as the election is days away, Great Britain has offered peace to both sides. They explained that their military is weak and tired and that yours are probably too. What shall you do?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15228,
        "fields": {
            "priority": 0,
            "description": "In an astounding choice, you have defied the convention and decided to nominate Bill Clinton as your running mate. Bill Clinton is currently -130 years old, How will you announce this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15233,
        "fields": {
            "priority": 0,
            "description": "Again, it can't be understated how much of a confusing choice it was to choose Bill Clinton as your running mate. The Federalist Party is furious. Stop the bleeding.",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15243,
        "fields": {
            "priority": 1,
            "description": "(March 16th 1816) Mr. Clinton, today, your Vice President, Jared Ingersoll, has been renominated as your Running Mate. How will you react?",
            "likelihood": 1
        }
    }
];

campaignTrail_temp.answers_json = [
    {
        "model": "campaign_trail.answer",
        "pk": 4154,
        "fields": {
            "question": 623,
            "description": "I am also shocked that I was elected. As your Commander in Chief, I promise to end the War of 1812 with a peace deal that will make our country the strongest it's been since Jefferson took the office. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14480,
        "fields": {
            "question": 624,
            "description": "\"I DeWitt Clinton do solemnly swear that I will support and defend the Constitution of the United States against all enemies, foreign and domestic; that I will bear true faith and allegiance to the same; that I take this obligation freely, without any mental reservation or purpose of evasion; and that I will well and faithfully discharge the duties of the office on which I am about to enter. So help me God.\""
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14499,
        "fields": {
            "question": 639,
            "description": "This has gone on long enough. We need to fulfill one of our campaign promises. Ending this war. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14526,
        "fields": {
            "question": 625,
            "description": "The war, of course. We need to try to settle for a peace deal. We can restore peace between us and powerhouse countries. If we can achieve peace, it will help both sides. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14527,
        "fields": {
            "question": 625,
            "description": "We need to unite the former Federalists with the Northern Democratic Republicans. If we fail, our hopes of uniting the nation will be a bust. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14555,
        "fields": {
            "question": 638,
            "description": "We have to do this immediately. The earliest we can do this is in August. Let's spread our word to Great Britain. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14557,
        "fields": {
            "question": 638,
            "description": "We will travel to Great Britain as soon as we can. The longer we wait, the more souls depart to the heavens. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14603,
        "fields": {
            "question": 626,
            "description": "Sure, we have some people who dislike me, but there are some people who support me too. However, rest assured, I am sure General Harrison and General Jackson are on my side with this decision. It is what is best. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14605,
        "fields": {
            "question": 626,
            "description": "Isn't this what Americans voted me for? I said during my campaign that I would propose a peace deal, and now the people are against me. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14638,
        "fields": {
            "question": 635,
            "description": "We are pleased to welcome Indiana and Illinois. We also look forward to Alabama and Mississippi achieving statehood. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14650,
        "fields": {
            "question": 628,
            "description": "Either way, I shall come back as a changed man. I pray for the best, and wish this great nation much luck in my absence. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14654,
        "fields": {
            "question": 634,
            "description": "This is wonderful news! I understand this sudden turn of events quite angers many in the South. Perhaps lowering tariffs could win their support?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14681,
        "fields": {
            "question": 634,
            "description": "This is wonderful news, and I hope to have everyone on board! We are most definitely unpopular in the South, but we shall try to win them back, and indeed they shall when they see our nation's prosperity."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14708,
        "fields": {
            "question": 623,
            "description": "This is great. However, we shall get right to work when March 4th hits. Our country is divided, and I must repair the broken pieces. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14709,
        "fields": {
            "question": 623,
            "description": "I shall give a speech in Boston, since I am very popular there. We need to raise tariffs, work on achieving a peace deal to set up with Great Britain, and finally, we cannot afford to make the same mistakes my predecessor made while working as your Commander in Chief. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14715,
        "fields": {
            "question": 625,
            "description": "Other than the war, we have to fix our economy. We still have not recovered since that dreadful Act Jefferson passed. What was it—the—um, oh, the Embargo Act of 1807. It has created disarray within the country, and it is up to us to fix his foolish blunder."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14718,
        "fields": {
            "question": 638,
            "description": "I am not making another remark about this. I already mentioned peace and that is my final answer. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14746,
        "fields": {
            "question": 632,
            "description": "Tariffs are necessary. However, I've been hearing some talk about the national bank—I just want to get this out already and say I oppose it, and it must be destroyed, lest it cause a major panic."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14747,
        "fields": {
            "question": 632,
            "description": "The solution, to me, is simple. We need to raise tariffs and fund internal improvement efforts while strengthening the national banking system. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14748,
        "fields": {
            "question": 632,
            "description": "Nothing suggests that tariffs help our economy. If anything, they limit our potential to trade with a newly peaceful Britain. We shall need to slash tariff rates across the board to strengthen our economy."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14825,
        "fields": {
            "question": 631,
            "description": "I care deeply about my family; not attending would be a horrible move on my part. We will also stay for the whole ceremony. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14831,
        "fields": {
            "question": 633,
            "description": "Monroe is nothing but a radical Southerner who loves Slavery and was Secretary of State under Madison. He is just as much of a failure as Madison. We will attack him relentlessly on that. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14850,
        "fields": {
            "question": 633,
            "description": "Oh, it's Monroe. Not much of a shocker to be honest. Under Monroe, the U.S will most likely go to war with Great Britain, which will cause a panic or depression. He will rely mostly on Southern Politics, creating a Civil War, and will lower Tariffs, keeping the U.S. economy unstable. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14867,
        "fields": {
            "question": 629,
            "description": "As much as it pains me to see Mr Ingersoll off the ticket, I have chosen Mr Howard so we can have a fresh new face on the ticket. He has represented the state of Maryland really well, and I am pleased to have the opportunity to have a friendship with him for the next four years."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14874,
        "fields": {
            "question": 630,
            "description": "What's the good in attacking him? We have to focus on Monroe, not Tompkins. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14875,
        "fields": {
            "question": 630,
            "description": "Yeah. We are both from New York. I was governor after Tompkins, and he made a mess in the Governor's Mansion. Let's not make the same mistake again. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14876,
        "fields": {
            "question": 630,
            "description": "We will mention him now and again when needed, but Monroe is the main threat. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14887,
        "fields": {
            "question": 644,
            "description": "And whose administration was it that got us into the war in the first place? Madison. And who was Secretary of State under Madison? Monroe. Monroe needs to stop being a hypocrite and find something else to attack me on. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14891,
        "fields": {
            "question": 644,
            "description": "How clever of Monroe to criticize me for the administration he was part of, which led to the war. I resolved an issue the administration he served under would have never resolved."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14894,
        "fields": {
            "question": 644,
            "description": "I find it funny; Monroe is complaining about me stopping a war when all he will do is cause another war. Monroe is the last person who should be attacking me on this issue "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14897,
        "fields": {
            "question": 649,
            "description": "Yeah. This will solve the issue of slavery in the North and South. We will sign it in my second term. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14898,
        "fields": {
            "question": 649,
            "description": "Maybe. This will solve the issue known as slavery. However, this may also divide the nation. We will wait and see what happens. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14899,
        "fields": {
            "question": 649,
            "description": "It is probably best to remain silent. I feel like we will offend a lot of people."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14900,
        "fields": {
            "question": 649,
            "description": "No. This law will just further divide the country. We want to try to reduce slavery, not increase it. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14910,
        "fields": {
            "question": 641,
            "description": " I am personally opposed to slavery and believe it to be morally bankrupt. Regardless of my personal feelings, however, the federal government has little authority to restrict slavery. I also scorn abolitionism, which seeks to inflame sectional tensions."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14912,
        "fields": {
            "question": 641,
            "description": "Slavery is a moral blot upon American character, and we must be cleansed of our original sin. While I am no abolitionist, I do support banning slavery in all territories, as well as opposing national expansion."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14924,
        "fields": {
            "question": 641,
            "description": " Slavery is a necessary tool to run the Southern economy, regardless of personal feelings. I have no intention of infringing upon it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14952,
        "fields": {
            "question": 641,
            "description": "We are going to offend people either way. So let's remain silent. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14955,
        "fields": {
            "question": 645,
            "description": "I am related to my late Uncle George. He helped New York during his time as Governor and did an amazing job as VP, even if it was under two failures. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14956,
        "fields": {
            "question": 645,
            "description": "I have done remarkable things for the citizens of New York. My record speaks for itself. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14957,
        "fields": {
            "question": 645,
            "description": "I am the incumbent president. Just look at the last four years. We have done remarkable things for our country and will continue to do so in my next 4 years.  "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14958,
        "fields": {
            "question": 645,
            "description": "My biography is unnecessary. Let's just continue the campaign. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14969,
        "fields": {
            "question": 648,
            "description": "Of course! How about John Adams? Maybe we can even get Thomas Jefferson. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 14974,
        "fields": {
            "question": 648,
            "description": "Of course! How about John Adams? "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15004,
        "fields": {
            "question": 648,
            "description": "Let's meet with Charles Cotesworth Pickney. He ran against both Jefferson and Madison; he is very much opposed to the Virginia Dynasty as I am. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15005,
        "fields": {
            "question": 648,
            "description": "We can try to meet with Rufus King. We are both New Yorkers and believe in the same issues. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15011,
        "fields": {
            "question": 646,
            "description": "Virginia. I know it might be unwinnable, especially with Monroe on the ballot, but maybe we can increase our popularity in the south. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15013,
        "fields": {
            "question": 646,
            "description": "We need to win Pennsylvania to win re-election. We need to visit there, to keep Monroe from winning it. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15016,
        "fields": {
            "question": 646,
            "description": "With our unpopularity in Ohio after the war, we need to boost our popularity there. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15017,
        "fields": {
            "question": 646,
            "description": "Maryland is another swing state that we need to possibly win. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15023,
        "fields": {
            "question": 643,
            "description": "Oh please! Monroe was about to duel with Alexander Hamilton back in 1797. No one talks about that. Again, Monroe needs to stop being a hypocrite. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15027,
        "fields": {
            "question": 643,
            "description": "It pains me to say, but the rumors are indeed true. I deeply regret engaging in the duel. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15030,
        "fields": {
            "question": 643,
            "description": "Deflect. Deflect. Deflect. This is a bloody lie falsely brought up in Monroe's campaign. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15033,
        "fields": {
            "question": 643,
            "description": "Let's stay silent on this issue. It will all disappear. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15036,
        "fields": {
            "question": 650,
            "description": "\"Dear Speaker of the House, Mr. Clay. Your letter has been received, and I APPROVE of the bill, and if it comes to my desk, I will sign it.\" "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15037,
        "fields": {
            "question": 650,
            "description": "\"Dear Speaker of the House, Mr. Clay. Your letter has been received, and I DISAPPROVE of the bill, and if it comes to my desk, I will veto it.\""
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15039,
        "fields": {
            "question": 650,
            "description": "\"Dear Speaker of the House, Mr. Clay. Your letter has been received, and I choose to remain silent. I feel like it is best to wait until my second term.\" "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15046,
        "fields": {
            "question": 651,
            "description": "Yes. If we were in their situation, we would want aid from other countries. This seems like the right thing to do. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15049,
        "fields": {
            "question": 651,
            "description": "I am sorry. But I cannot. We need to recover economically. However, I wish Europe and Indonesia the best. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15051,
        "fields": {
            "question": 651,
            "description": "As a man, it would be my humble duty. However, as a president in a thriving economy, my country comes first. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15055,
        "fields": {
            "question": 651,
            "description": "We will see. I need to see what the public thinks before I confirm anything. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15059,
        "fields": {
            "question": 14474,
            "description": "The bill has helped us economically. The South does need some support, but I feel like this is what was best for the country. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15071,
        "fields": {
            "question": 14474,
            "description": "I regret the signing of this bill and will work with Congress to brainstorm an idea to reduce tariffs. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15074,
        "fields": {
            "question": 14475,
            "description": "We will continue to rebuild the economy and maybe make an \"Era of Great Feelings.\""
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15075,
        "fields": {
            "question": 629,
            "description": "I have thought about it long and hard. I want a vice president who is young like me. We need another young leader on the ticket.  "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15077,
        "fields": {
            "question": 14474,
            "description": "While I believe the bill went too far, I think it was necessary to save our economy. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15081,
        "fields": {
            "question": 14475,
            "description": "We need to continue our efforts to limit Slavery on the new territories. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15082,
        "fields": {
            "question": 14475,
            "description": "We need to continue with our \"could be\" friendship with Great Britain and try not to get into another war. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15083,
        "fields": {
            "question": 14475,
            "description": "We need to continue our support for Tariffs and offer internal improvements. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15087,
        "fields": {
            "question": 14476,
            "description": "We will obviously support this kind of project. We can see New York City and the Great Lakes connected. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15089,
        "fields": {
            "question": 14476,
            "description": "I apologize. I see potential for this project. But we cannot afford the funds to run the project. Maybe in the future, when the economy becomes stronger. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15093,
        "fields": {
            "question": 14478,
            "description": "We came extremely close to securing victory in the state of Ohio four years ago. Let's try to see if we can flip it in our favor. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15094,
        "fields": {
            "question": 14478,
            "description": "People may think I am insane, but let us go to Virginia. We're unlikely to flip the state, but we can increase our popular vote by a few points. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15095,
        "fields": {
            "question": 14478,
            "description": "Pennsylvania is a huge swing state; we are destined to lose if we lose this valuable state. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15096,
        "fields": {
            "question": 14478,
            "description": "We shall visit Maryland and its 9 districts. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15101,
        "fields": {
            "question": 14477,
            "description": "The government shall care little about the welfare of American-Indian tribes, nor shall their security be a priority. Settlers can settle matters to how they see fit.'"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15104,
        "fields": {
            "question": 14477,
            "description": "Peaceful relations with the Indian is within our best interests as much as it is with theirs. We shall further this with careful dimpolacy and plannng with the Native."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15107,
        "fields": {
            "question": 14477,
            "description": "Westward expansion must be thorough and complete. Tribes must either accept the terms of assimilation or be forcibly relocated otherwise."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15110,
        "fields": {
            "question": 636,
            "description": "Sir Robert Jenkinson. I come here today to form a peace deal today. I am opposed to war, and it is what will drive both of our economies down. That is why I offer a peace offering with you, and the great people of Great Britain. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15111,
        "fields": {
            "question": 636,
            "description": "Sir Robert Jenkinson. I come here today to offer a ceasefire. The war was a mistake, and it shall never happen again. Don't do it for me. Do it for our great people of our countries. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15112,
        "fields": {
            "question": 636,
            "description": "Sir Robert Jenkinson. I come today to offer a temporary ceasefire. I call for the ceasefire to last 3 whole months. During that time, we will think about what to do to move forward with the conflict and hopefully become allies. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15113,
        "fields": {
            "question": 636,
            "description": "Sir Robert Jenkinson. I offer a peace deal and a ceasefire. Both of our soldiers are dying out there, and it is up to us not to make the number of deceased individuals rise. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15130,
        "fields": {
            "question": 15124,
            "description": "The tyrants of Great Britain have messed with our people for 40 years. We shall not let them continue their scheme. \n"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15132,
        "fields": {
            "question": 15124,
            "description": "If I were to continue with the peace deal, the Brits would most certainly promote their trickery. They shall not be trusted.\n"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15133,
        "fields": {
            "question": 15124,
            "description": "Simple. The United States is a free world where you make your own choices; a monarch will not choose how you live, eat, and sleep. And if we want to ensure that, we need to destroy the tyrants of Britain. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15134,
        "fields": {
            "question": 15124,
            "description": " If we continue with a peace deal, Great Britain would have the upper hand when taking Canada. They won’t tell you, they might even be teaming with the Spanish Monarchs. Tyrants shall not corner us. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15138,
        "fields": {
            "question": 15125,
            "description": "This is wonderful; however, we shall not lose our main focus on our main objective. Winning the war. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15139,
        "fields": {
            "question": 15125,
            "description": "We need to ensure our troops are ready for action whenever the next battle takes place. We do not want to fall after our successes. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15140,
        "fields": {
            "question": 15125,
            "description": "Let’s celebrate this achievement with our supporters!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15205,
        "fields": {
            "question": 15126,
            "description": "Ok, I am coming! Let’s hurry! "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15206,
        "fields": {
            "question": 15126,
            "description": "Wait! I need to grab the Portrait of George Washington and some documents! "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15207,
        "fields": {
            "question": 15126,
            "description": "Wait! We need to get the portraits of my predecessors and some important documents! "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15208,
        "fields": {
            "question": 15126,
            "description": "Wait! We need to get everyone out! Where is Mr. Ingersoll? He’s outside? That’s a relief! We need to rescue everyone!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15213,
        "fields": {
            "question": 15127,
            "description": "They think they can get away with this?! Gather a militia. We are killing that tyrannical bastard! King George III is dead. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15214,
        "fields": {
            "question": 15127,
            "description": "We need to be a step ahead of them. They could not have gotten far. Get troops to surround the D.C. Area, including Virginia and Maryland, to ensure they do not escape."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15215,
        "fields": {
            "question": 15127,
            "description": "This is an act of terrorism! We shall be on full alert. We need to sabotage their economy. Let’s send some spies to Great Britain and pray to God this plan works!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15216,
        "fields": {
            "question": 15127,
            "description": "Let's leave some troops to remain in D.C. just in case they come back for a second massacre. I will go back to New York and make my property the temporary Executive Mansion. While I do that, let’s send some troops to Quebec and Ontario. Maybe we can capture those cities and force Great Britain to surrender."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15221,
        "fields": {
            "question": 15128,
            "description": "End the War!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15222,
        "fields": {
            "question": 15128,
            "description": "Continue the war!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15223,
        "fields": {
            "question": 15129,
            "description": "I agree, let’s end the war for good!\n"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15224,
        "fields": {
            "question": 15129,
            "description": "Never! They burned our capital city!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15225,
        "fields": {
            "question": 15129,
            "description": "I agree, but we need some type of limit to add to the peace deal. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15230,
        "fields": {
            "question": 15228,
            "description": "It was my honor to work with Vice President Ingersoll for these past 3 years. That's why I'm announcing Bill Clinton, an embryo of great wisdom and experience, will be replacing him. I wish Ingersoll the best in retirement."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15234,
        "fields": {
            "question": 15233,
            "description": "These people can go to hell, for all I care. Bill Clinton is a great choice. Those who say otherwise are wrong."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15236,
        "fields": {
            "question": 15233,
            "description": "Clinton shall give a speech to the convention for why he is the best choice for my running mate."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15237,
        "fields": {
            "question": 15233,
            "description": "It was because I self-sabotaged, right? Perhaps I should restart, and try again..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15238,
        "fields": {
            "question": 15233,
            "description": "..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15244,
        "fields": {
            "question": 15243,
            "description": "Ingersoll has been a strong help for the last four years, and I am grateful to have him again for hopefully another 4 years. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15250,
        "fields": {
            "question": 15243,
            "description": "I have thought about it long and hard. I want a vice president who is young like me. We need young leaders. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15253,
        "fields": {
            "question": 633,
            "description": "Monroe is merely a puppet of Madison. Everyone knows that Madison's presidency was a failure; just imagine what Monroe's would be like?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15254,
        "fields": {
            "question": 633,
            "description": "I have respect for Monroe as a person. I will not attack him personally but will focus on his issues instead."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15275,
        "fields": {
            "question": 626,
            "description": "I know Americans are infuriated with my decision. But they also have to know that we are stuck in a situation with not many choices. This is the right decision, and I know Americans will learn to accept the outcome. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15278,
        "fields": {
            "question": 626,
            "description": "I campaigned as a peace candidate; I was elected as a peace President, and I shall remain a peace President. This is what is best for our country and her future. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15284,
        "fields": {
            "question": 639,
            "description": "Last November I campaigned on one major issue, that was ending this bloody war with Great Britain. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15285,
        "fields": {
            "question": 639,
            "description": "The United States is still young; we need to end this conflict with Great Britain and open trade routes immediately. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15426,
        "fields": {
            "question": 14476,
            "description": "I find myself unwilling to proffer any form of response concerning this topic. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15431,
        "fields": {
            "question": 650,
            "description": "\"Dear Speaker of the House, Mr. Clay. Your letter has been received, and I am supportive of the bill. The only problem is the state of the economy at the moment. Once the economy becomes stronger, we will get this bill signed.\""
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15579,
        "fields": {
            "question": 631,
            "description": "I care deeply about my family; not attending would be a horrible move on my part. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15582,
        "fields": {
            "question": 631,
            "description": "My deepest apologies, my dearest Maria, but the signing of this bill is necessary for the success of this country. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15598,
        "fields": {
            "question": 644,
            "description": "Monroe can attack me on my peace settlement with Great Britain. But that would also be attacking the fact that fewer Americans died as a result of this treaty than if we were still at war. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15626,
        "fields": {
            "question": 15625,
            "description": "Vermont possesses eight electoral votes. Yet, perchance, it's worth an attempt. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15627,
        "fields": {
            "question": 15625,
            "description": "Vermont possesses eight electoral votes. Yet, perchance, it's worth an attempt. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15632,
        "fields": {
            "question": 15625,
            "description": "Vermont possesses eight electoral votes. Therefore, we shall focus on states like Pennsylvania and Maryland. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15646,
        "fields": {
            "question": 629,
            "description": "With my selection of Mr Howard for Vice President, I will guarantee the Secretary of State spot to Mr Ingersoll for my next term. Mr Howard was a great governor of the state of Maryland, and I am thrilled to have him run by my side for this election."
        }
    }
];

campaignTrail_temp.states_json = [
    {
        "model": "campaign_trail.state",
        "pk": 384,
        "fields": {
            "name": "Connecticut",
            "abbr": "CT",
            "electoral_votes": 9,
            "popular_votes": 10,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 385,
        "fields": {
            "name": "Delaware",
            "abbr": "DE",
            "electoral_votes": 4,
            "popular_votes": 10,
            "poll_closing_time": 180,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 386,
        "fields": {
            "name": "Georgia",
            "abbr": "GA",
            "electoral_votes": 8,
            "popular_votes": 10,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 387,
        "fields": {
            "name": "Illinois",
            "abbr": "IL",
            "electoral_votes": 3,
            "popular_votes": 10,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 388,
        "fields": {
            "name": "Indiana",
            "abbr": "IN",
            "electoral_votes": 3,
            "popular_votes": 10,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 389,
        "fields": {
            "name": "Kentucky",
            "abbr": "KY",
            "electoral_votes": 0,
            "popular_votes": 10696,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 390,
        "fields": {
            "name": "Louisiana",
            "abbr": "LA",
            "electoral_votes": 3,
            "popular_votes": 10,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 392,
        "fields": {
            "name": "Maryland",
            "abbr": "MD",
            "electoral_votes": 0,
            "popular_votes": 37138,
            "poll_closing_time": 60,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 393,
        "fields": {
            "name": "Massachusetts",
            "abbr": "MA",
            "electoral_votes": 22,
            "popular_votes": 89367,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 397,
        "fields": {
            "name": "New Hampshire",
            "abbr": "NH",
            "electoral_votes": 8,
            "popular_votes": 33563,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 398,
        "fields": {
            "name": "New Jersey",
            "abbr": "NJ",
            "electoral_votes": 8,
            "popular_votes": 5495,
            "poll_closing_time": 60,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 399,
        "fields": {
            "name": "New York",
            "abbr": "NY",
            "electoral_votes": 29,
            "popular_votes": 10,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 400,
        "fields": {
            "name": "North Carolina",
            "abbr": "NC",
            "electoral_votes": 15,
            "popular_votes": 21574,
            "poll_closing_time": 60,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 401,
        "fields": {
            "name": "Ohio",
            "abbr": "OH",
            "electoral_votes": 8,
            "popular_votes": 13372,
            "poll_closing_time": 10,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 402,
        "fields": {
            "name": "Pennsylvania",
            "abbr": "PA",
            "electoral_votes": 25,
            "popular_votes": 86473,
            "poll_closing_time": 60,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 403,
        "fields": {
            "name": "Rhode Island",
            "abbr": "RI",
            "electoral_votes": 4,
            "popular_votes": 7293,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 404,
        "fields": {
            "name": "South Carolina",
            "abbr": "SC",
            "electoral_votes": 11,
            "popular_votes": 5,
            "poll_closing_time": 0,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 405,
        "fields": {
            "name": "Tennessee",
            "abbr": "TN",
            "electoral_votes": 8,
            "popular_votes": 10,
            "poll_closing_time": 90,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 406,
        "fields": {
            "name": "Vermont",
            "abbr": "VT",
            "electoral_votes": 8,
            "popular_votes": 10,
            "poll_closing_time": 180,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 407,
        "fields": {
            "name": "Virginia",
            "abbr": "VA",
            "electoral_votes": 25,
            "popular_votes": 24514,
            "poll_closing_time": 30,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15330,
        "fields": {
            "name": "Maryland 1st District",
            "abbr": "MD-1",
            "electoral_votes": 1,
            "popular_votes": 994,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15338,
        "fields": {
            "name": "Maryland 2nd District",
            "abbr": "MD-2",
            "electoral_votes": 1,
            "popular_votes": 2894,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15346,
        "fields": {
            "name": "Maryland 3rd District",
            "abbr": "MD-3",
            "electoral_votes": 2,
            "popular_votes": 12484,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15354,
        "fields": {
            "name": "Maryland 4th District",
            "abbr": "MD-4",
            "electoral_votes": 2,
            "popular_votes": 8439,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15362,
        "fields": {
            "name": "Maryland 5th District",
            "abbr": "MD-5",
            "electoral_votes": 1,
            "popular_votes": 1964,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15370,
        "fields": {
            "name": "Maryland 6th District",
            "abbr": "MD-6",
            "electoral_votes": 1,
            "popular_votes": 3248,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15378,
        "fields": {
            "name": "Maryland 7th District",
            "abbr": "MD-7",
            "electoral_votes": 1,
            "popular_votes": 2417,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15386,
        "fields": {
            "name": "Maryland 8th District",
            "abbr": "MD-8",
            "electoral_votes": 1,
            "popular_votes": 3135,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15394,
        "fields": {
            "name": "Maryland 9th District",
            "abbr": "MD-9",
            "electoral_votes": 1,
            "popular_votes": 2749,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15402,
        "fields": {
            "name": "Kentucky 1st District",
            "abbr": "KY-1",
            "electoral_votes": 4,
            "popular_votes": 2138,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15410,
        "fields": {
            "name": "Kentucky 2nd District",
            "abbr": "KY-2",
            "electoral_votes": 4,
            "popular_votes": 3823,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15418,
        "fields": {
            "name": "Kentucky 3rd District",
            "abbr": "KY-3",
            "electoral_votes": 4,
            "popular_votes": 4735,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        }
    }
];

campaignTrail_temp.issues_json = [
    {
        "model": "campaign_trail.issue",
        "pk": 47,
        "fields": {
            "name": "DeWitt Clinton",
            "description": 0,
            "stance_1": "A Peacemaker & Hero",
            "stance_desc_1": 0,
            "stance_2": "An Idealist & Visionary",
            "stance_desc_2": 0,
            "stance_3": "Good but Naive",
            "stance_desc_3": 0,
            "stance_4": "On The Fence",
            "stance_desc_4": 0,
            "stance_5": "Imperfect & Incompetent",
            "stance_desc_5": 0,
            "stance_6": "Imperfect & Incompetent",
            "stance_desc_6": 0,
            "stance_7": "A Loyalist & Traitor",
            "stance_desc_7": 0,
            "election": 13
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 48,
        "fields": {
            "name": "Slavery",
            "description": 0,
            "stance_1": "No Expansion",
            "stance_desc_1": 0,
            "stance_2": "Worried",
            "stance_desc_2": 0,
            "stance_3": "Concerned",
            "stance_desc_3": 0,
            "stance_4": "Don't Care",
            "stance_desc_4": 0,
            "stance_5": "Supports",
            "stance_desc_5": 0,
            "stance_6": "Expand",
            "stance_desc_6": 0,
            "stance_7": "Slavery Makes A Stronger Economy",
            "stance_desc_7": 0,
            "election": 13
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 49,
        "fields": {
            "name": "Tariffs",
            "description": 0,
            "stance_1": "Mercantilists",
            "stance_desc_1": 0,
            "stance_2": "Protectionist",
            "stance_desc_2": 0,
            "stance_3": "Leans Supportive",
            "stance_desc_3": 0,
            "stance_4": "Moderate",
            "stance_desc_4": 0,
            "stance_5": "Leans Opposed",
            "stance_desc_5": 0,
            "stance_6": "Opposed",
            "stance_desc_6": 0,
            "stance_7": "Illegal!",
            "stance_desc_7": 0,
            "election": 13
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 50,
        "fields": {
            "name": "Ideology ",
            "description": 0,
            "stance_1": "Democratic-Republican",
            "stance_desc_1": 0,
            "stance_2": "Opposes",
            "stance_desc_2": 0,
            "stance_3": "Opposes",
            "stance_desc_3": 0,
            "stance_4": "Moderate",
            "stance_desc_4": 0,
            "stance_5": "Supports",
            "stance_desc_5": 0,
            "stance_6": "Supports",
            "stance_desc_6": 0,
            "stance_7": "Federalist",
            "stance_desc_7": 0,
            "election": 13
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 51,
        "fields": {
            "name": "Peace Deal",
            "description": 0,
            "stance_1": "Necessary ",
            "stance_desc_1": 0,
            "stance_2": "Supportive",
            "stance_desc_2": 0,
            "stance_3": "Moderate",
            "stance_desc_3": 0,
            "stance_4": "Indifferent",
            "stance_desc_4": 0,
            "stance_5": "Somewhat Opposed",
            "stance_desc_5": 0,
            "stance_6": "Opposed",
            "stance_desc_6": 0,
            "stance_7": "War Hawks",
            "stance_desc_7": 0,
            "election": 13
        }
    }
];

campaignTrail_temp.state_issue_score_json = [
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1875,
        "fields": {
            "state": 384,
            "issue": 47,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1876,
        "fields": {
            "state": 385,
            "issue": 47,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1877,
        "fields": {
            "state": 386,
            "issue": 47,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1878,
        "fields": {
            "state": 387,
            "issue": 47,
            "state_issue_score": -0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1879,
        "fields": {
            "state": 388,
            "issue": 47,
            "state_issue_score": -0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1880,
        "fields": {
            "state": 389,
            "issue": 47,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1881,
        "fields": {
            "state": 390,
            "issue": 47,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1883,
        "fields": {
            "state": 392,
            "issue": 47,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1884,
        "fields": {
            "state": 393,
            "issue": 47,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1888,
        "fields": {
            "state": 397,
            "issue": 47,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1889,
        "fields": {
            "state": 398,
            "issue": 47,
            "state_issue_score": -0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1890,
        "fields": {
            "state": 399,
            "issue": 47,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1891,
        "fields": {
            "state": 400,
            "issue": 47,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1892,
        "fields": {
            "state": 401,
            "issue": 47,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1893,
        "fields": {
            "state": 402,
            "issue": 47,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1894,
        "fields": {
            "state": 403,
            "issue": 47,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1895,
        "fields": {
            "state": 404,
            "issue": 47,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1896,
        "fields": {
            "state": 405,
            "issue": 47,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1897,
        "fields": {
            "state": 406,
            "issue": 47,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1898,
        "fields": {
            "state": 407,
            "issue": 47,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1901,
        "fields": {
            "state": 384,
            "issue": 48,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1902,
        "fields": {
            "state": 385,
            "issue": 48,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1903,
        "fields": {
            "state": 386,
            "issue": 48,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1904,
        "fields": {
            "state": 387,
            "issue": 48,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1905,
        "fields": {
            "state": 388,
            "issue": 48,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1906,
        "fields": {
            "state": 389,
            "issue": 48,
            "state_issue_score": 0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1907,
        "fields": {
            "state": 390,
            "issue": 48,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1909,
        "fields": {
            "state": 392,
            "issue": 48,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1910,
        "fields": {
            "state": 393,
            "issue": 48,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1914,
        "fields": {
            "state": 397,
            "issue": 48,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1915,
        "fields": {
            "state": 398,
            "issue": 48,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1916,
        "fields": {
            "state": 399,
            "issue": 48,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1917,
        "fields": {
            "state": 400,
            "issue": 48,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1918,
        "fields": {
            "state": 401,
            "issue": 48,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1919,
        "fields": {
            "state": 402,
            "issue": 48,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1920,
        "fields": {
            "state": 403,
            "issue": 48,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1921,
        "fields": {
            "state": 404,
            "issue": 48,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1922,
        "fields": {
            "state": 405,
            "issue": 48,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1923,
        "fields": {
            "state": 406,
            "issue": 48,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1924,
        "fields": {
            "state": 407,
            "issue": 48,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1927,
        "fields": {
            "state": 384,
            "issue": 49,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1928,
        "fields": {
            "state": 385,
            "issue": 49,
            "state_issue_score": 0.5,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1929,
        "fields": {
            "state": 386,
            "issue": 49,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1930,
        "fields": {
            "state": 387,
            "issue": 49,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1931,
        "fields": {
            "state": 388,
            "issue": 49,
            "state_issue_score": 0.3,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1932,
        "fields": {
            "state": 389,
            "issue": 49,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1933,
        "fields": {
            "state": 390,
            "issue": 49,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1935,
        "fields": {
            "state": 392,
            "issue": 49,
            "state_issue_score": 0.5,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1936,
        "fields": {
            "state": 393,
            "issue": 49,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1940,
        "fields": {
            "state": 397,
            "issue": 49,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1941,
        "fields": {
            "state": 398,
            "issue": 49,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1942,
        "fields": {
            "state": 399,
            "issue": 49,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1943,
        "fields": {
            "state": 400,
            "issue": 49,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1944,
        "fields": {
            "state": 401,
            "issue": 49,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1945,
        "fields": {
            "state": 402,
            "issue": 49,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1946,
        "fields": {
            "state": 403,
            "issue": 49,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1947,
        "fields": {
            "state": 404,
            "issue": 49,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1948,
        "fields": {
            "state": 405,
            "issue": 49,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1949,
        "fields": {
            "state": 406,
            "issue": 49,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1950,
        "fields": {
            "state": 407,
            "issue": 49,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1953,
        "fields": {
            "state": 384,
            "issue": 50,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1954,
        "fields": {
            "state": 385,
            "issue": 50,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1955,
        "fields": {
            "state": 386,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1956,
        "fields": {
            "state": 387,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1957,
        "fields": {
            "state": 388,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1958,
        "fields": {
            "state": 389,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1959,
        "fields": {
            "state": 390,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1961,
        "fields": {
            "state": 392,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1962,
        "fields": {
            "state": 393,
            "issue": 50,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1966,
        "fields": {
            "state": 397,
            "issue": 50,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1967,
        "fields": {
            "state": 398,
            "issue": 50,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1968,
        "fields": {
            "state": 399,
            "issue": 50,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1969,
        "fields": {
            "state": 400,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1970,
        "fields": {
            "state": 401,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1971,
        "fields": {
            "state": 402,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1972,
        "fields": {
            "state": 403,
            "issue": 50,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1973,
        "fields": {
            "state": 404,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1974,
        "fields": {
            "state": 405,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1975,
        "fields": {
            "state": 406,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1976,
        "fields": {
            "state": 407,
            "issue": 50,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1979,
        "fields": {
            "state": 384,
            "issue": 51,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1980,
        "fields": {
            "state": 385,
            "issue": 51,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1981,
        "fields": {
            "state": 386,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1982,
        "fields": {
            "state": 387,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1983,
        "fields": {
            "state": 388,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1984,
        "fields": {
            "state": 389,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1985,
        "fields": {
            "state": 390,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1987,
        "fields": {
            "state": 392,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1988,
        "fields": {
            "state": 393,
            "issue": 51,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1992,
        "fields": {
            "state": 397,
            "issue": 51,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1993,
        "fields": {
            "state": 398,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1994,
        "fields": {
            "state": 399,
            "issue": 51,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1995,
        "fields": {
            "state": 400,
            "issue": 51,
            "state_issue_score": 0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1996,
        "fields": {
            "state": 401,
            "issue": 51,
            "state_issue_score": 0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1997,
        "fields": {
            "state": 402,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1998,
        "fields": {
            "state": 403,
            "issue": 51,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 1999,
        "fields": {
            "state": 404,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 2000,
        "fields": {
            "state": 405,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 2001,
        "fields": {
            "state": 406,
            "issue": 51,
            "state_issue_score": -1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 2002,
        "fields": {
            "state": 407,
            "issue": 51,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15333,
        "fields": {
            "state": 15330,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15334,
        "fields": {
            "state": 15330,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15335,
        "fields": {
            "state": 15330,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15336,
        "fields": {
            "state": 15330,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15337,
        "fields": {
            "state": 15330,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15341,
        "fields": {
            "state": 15338,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15342,
        "fields": {
            "state": 15338,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15343,
        "fields": {
            "state": 15338,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15344,
        "fields": {
            "state": 15338,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15345,
        "fields": {
            "state": 15338,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15349,
        "fields": {
            "state": 15346,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15350,
        "fields": {
            "state": 15346,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15351,
        "fields": {
            "state": 15346,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15352,
        "fields": {
            "state": 15346,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15353,
        "fields": {
            "state": 15346,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15357,
        "fields": {
            "state": 15354,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15358,
        "fields": {
            "state": 15354,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15359,
        "fields": {
            "state": 15354,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15360,
        "fields": {
            "state": 15354,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15361,
        "fields": {
            "state": 15354,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15365,
        "fields": {
            "state": 15362,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15366,
        "fields": {
            "state": 15362,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15367,
        "fields": {
            "state": 15362,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15368,
        "fields": {
            "state": 15362,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15369,
        "fields": {
            "state": 15362,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15373,
        "fields": {
            "state": 15370,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15374,
        "fields": {
            "state": 15370,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15375,
        "fields": {
            "state": 15370,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15376,
        "fields": {
            "state": 15370,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15377,
        "fields": {
            "state": 15370,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15381,
        "fields": {
            "state": 15378,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15382,
        "fields": {
            "state": 15378,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15383,
        "fields": {
            "state": 15378,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15384,
        "fields": {
            "state": 15378,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15385,
        "fields": {
            "state": 15378,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15389,
        "fields": {
            "state": 15386,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15390,
        "fields": {
            "state": 15386,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15391,
        "fields": {
            "state": 15386,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15392,
        "fields": {
            "state": 15386,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15393,
        "fields": {
            "state": 15386,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15397,
        "fields": {
            "state": 15394,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15398,
        "fields": {
            "state": 15394,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15399,
        "fields": {
            "state": 15394,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15400,
        "fields": {
            "state": 15394,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15401,
        "fields": {
            "state": 15394,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15405,
        "fields": {
            "state": 15402,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15406,
        "fields": {
            "state": 15402,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15407,
        "fields": {
            "state": 15402,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15408,
        "fields": {
            "state": 15402,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15409,
        "fields": {
            "state": 15402,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15413,
        "fields": {
            "state": 15410,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15414,
        "fields": {
            "state": 15410,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15415,
        "fields": {
            "state": 15410,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15416,
        "fields": {
            "state": 15410,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15417,
        "fields": {
            "state": 15410,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15421,
        "fields": {
            "state": 15418,
            "issue": 47,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15422,
        "fields": {
            "state": 15418,
            "issue": 48,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15423,
        "fields": {
            "state": 15418,
            "issue": 49,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15424,
        "fields": {
            "state": 15418,
            "issue": 50,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15425,
        "fields": {
            "state": 15418,
            "issue": 51,
            "state_issue_score": 0,
            "weight": 1.5
        }
    }
];

campaignTrail_temp.candidate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 524,
        "fields": {
            "candidate": 131,
            "issue": 47,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 525,
        "fields": {
            "candidate": 131,
            "issue": 48,
            "issue_score": -0.25
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 526,
        "fields": {
            "candidate": 131,
            "issue": 49,
            "issue_score": -0.3
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 527,
        "fields": {
            "candidate": 131,
            "issue": 50,
            "issue_score": -1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 528,
        "fields": {
            "candidate": 131,
            "issue": 51,
            "issue_score": -0.3
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 529,
        "fields": {
            "candidate": 132,
            "issue": 47,
            "issue_score": 0.2
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 530,
        "fields": {
            "candidate": 132,
            "issue": 48,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 531,
        "fields": {
            "candidate": 132,
            "issue": 49,
            "issue_score": 1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 532,
        "fields": {
            "candidate": 132,
            "issue": 50,
            "issue_score": -1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 533,
        "fields": {
            "candidate": 132,
            "issue": 51,
            "issue_score": 1
        }
    }
];

campaignTrail_temp.running_mate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 554,
        "fields": {
            "candidate": 137,
            "issue": 47,
            "issue_score": 0.2
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 555,
        "fields": {
            "candidate": 137,
            "issue": 48,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 556,
        "fields": {
            "candidate": 437,
            "issue": 49,
            "issue_score": -1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 557,
        "fields": {
            "candidate": 437,
            "issue": 50,
            "issue_score": 1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 558,
        "fields": {
            "candidate": 437,
            "issue": 51,
            "issue_score": -0.3
        }
    }
];

campaignTrail_temp.candidate_state_multiplier_json = [
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1431,
        "fields": {
            "candidate": 131,
            "state": 384,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1432,
        "fields": {
            "candidate": 131,
            "state": 385,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1433,
        "fields": {
            "candidate": 131,
            "state": 386,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1434,
        "fields": {
            "candidate": 131,
            "state": 387,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1435,
        "fields": {
            "candidate": 131,
            "state": 388,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1436,
        "fields": {
            "candidate": 131,
            "state": 389,
            "state_multiplier": 0.95
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1437,
        "fields": {
            "candidate": 131,
            "state": 390,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1439,
        "fields": {
            "candidate": 131,
            "state": 392,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1440,
        "fields": {
            "candidate": 131,
            "state": 393,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1444,
        "fields": {
            "candidate": 131,
            "state": 397,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1445,
        "fields": {
            "candidate": 131,
            "state": 398,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1446,
        "fields": {
            "candidate": 131,
            "state": 399,
            "state_multiplier": 22
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1447,
        "fields": {
            "candidate": 131,
            "state": 400,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1448,
        "fields": {
            "candidate": 131,
            "state": 401,
            "state_multiplier": 1.06
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1449,
        "fields": {
            "candidate": 131,
            "state": 402,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1450,
        "fields": {
            "candidate": 131,
            "state": 403,
            "state_multiplier": 4.76
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1451,
        "fields": {
            "candidate": 131,
            "state": 404,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1452,
        "fields": {
            "candidate": 131,
            "state": 405,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1453,
        "fields": {
            "candidate": 131,
            "state": 406,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1454,
        "fields": {
            "candidate": 131,
            "state": 407,
            "state_multiplier": 2.18
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1457,
        "fields": {
            "candidate": 132,
            "state": 384,
            "state_multiplier": 1.0391
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1458,
        "fields": {
            "candidate": 132,
            "state": 385,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1459,
        "fields": {
            "candidate": 132,
            "state": 386,
            "state_multiplier": 1.3218
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1460,
        "fields": {
            "candidate": 132,
            "state": 387,
            "state_multiplier": 1.0712
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1461,
        "fields": {
            "candidate": 132,
            "state": 388,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1462,
        "fields": {
            "candidate": 132,
            "state": 389,
            "state_multiplier": 1.2821
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1463,
        "fields": {
            "candidate": 132,
            "state": 390,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1465,
        "fields": {
            "candidate": 132,
            "state": 392,
            "state_multiplier": 2.0092
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1466,
        "fields": {
            "candidate": 132,
            "state": 393,
            "state_multiplier": -0.1554
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1470,
        "fields": {
            "candidate": 132,
            "state": 397,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1471,
        "fields": {
            "candidate": 132,
            "state": 398,
            "state_multiplier": 2.6922
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1472,
        "fields": {
            "candidate": 132,
            "state": 399,
            "state_multiplier": 1.0817
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1473,
        "fields": {
            "candidate": 132,
            "state": 400,
            "state_multiplier": 0.7174
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1474,
        "fields": {
            "candidate": 132,
            "state": 401,
            "state_multiplier": 1.8076
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1475,
        "fields": {
            "candidate": 132,
            "state": 402,
            "state_multiplier": 13.36
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1476,
        "fields": {
            "candidate": 132,
            "state": 403,
            "state_multiplier": -0.81
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1477,
        "fields": {
            "candidate": 132,
            "state": 404,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1478,
        "fields": {
            "candidate": 132,
            "state": 405,
            "state_multiplier": 1.279
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1479,
        "fields": {
            "candidate": 132,
            "state": 406,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 1480,
        "fields": {
            "candidate": 132,
            "state": 407,
            "state_multiplier": 1.3602
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15331,
        "fields": {
            "candidate": 131,
            "state": 15330,
            "state_multiplier": 0.52
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15332,
        "fields": {
            "candidate": 132,
            "state": 15330,
            "state_multiplier": 0.46
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15339,
        "fields": {
            "candidate": 131,
            "state": 15338,
            "state_multiplier": 0.14
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15340,
        "fields": {
            "candidate": 132,
            "state": 15338,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15347,
        "fields": {
            "candidate": 131,
            "state": 15346,
            "state_multiplier": 0.052
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15348,
        "fields": {
            "candidate": 132,
            "state": 15346,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15355,
        "fields": {
            "candidate": 131,
            "state": 15354,
            "state_multiplier": 0.13
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15356,
        "fields": {
            "candidate": 132,
            "state": 15354,
            "state_multiplier": 1.08
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15363,
        "fields": {
            "candidate": 131,
            "state": 15362,
            "state_multiplier": 0.12
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15364,
        "fields": {
            "candidate": 132,
            "state": 15362,
            "state_multiplier": 1.62
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15371,
        "fields": {
            "candidate": 131,
            "state": 15370,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15372,
        "fields": {
            "candidate": 132,
            "state": 15370,
            "state_multiplier": 0.93
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15379,
        "fields": {
            "candidate": 131,
            "state": 15378,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15380,
        "fields": {
            "candidate": 132,
            "state": 15378,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15387,
        "fields": {
            "candidate": 131,
            "state": 15386,
            "state_multiplier": 0.1267
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15388,
        "fields": {
            "candidate": 132,
            "state": 15386,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15395,
        "fields": {
            "candidate": 131,
            "state": 15394,
            "state_multiplier": 1.04
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15396,
        "fields": {
            "candidate": 132,
            "state": 15394,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15403,
        "fields": {
            "candidate": 131,
            "state": 15402,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15404,
        "fields": {
            "candidate": 132,
            "state": 15402,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15411,
        "fields": {
            "candidate": 131,
            "state": 15410,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15412,
        "fields": {
            "candidate": 132,
            "state": 15410,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15419,
        "fields": {
            "candidate": 131,
            "state": 15418,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15420,
        "fields": {
            "candidate": 132,
            "state": 15418,
            "state_multiplier": 1
        }
    }
];

campaignTrail_temp.answer_score_global_json = [
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14479,
        "fields": {
            "answer": 4154,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14484,
        "fields": {
            "answer": 14480,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14501,
        "fields": {
            "answer": 14499,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14529,
        "fields": {
            "answer": 14527,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.00725
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14530,
        "fields": {
            "answer": 14526,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14601,
        "fields": {
            "answer": 14557,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14602,
        "fields": {
            "answer": 14555,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14606,
        "fields": {
            "answer": 14603,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14608,
        "fields": {
            "answer": 14605,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14652,
        "fields": {
            "answer": 14650,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14677,
        "fields": {
            "answer": 14654,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.08
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14704,
        "fields": {
            "answer": 14681,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14710,
        "fields": {
            "answer": 14708,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14714,
        "fields": {
            "answer": 14709,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14717,
        "fields": {
            "answer": 14715,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.0085
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14719,
        "fields": {
            "answer": 14718,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14752,
        "fields": {
            "answer": 14746,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14775,
        "fields": {
            "answer": 14747,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.00635
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14798,
        "fields": {
            "answer": 14748,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14828,
        "fields": {
            "answer": 14825,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14833,
        "fields": {
            "answer": 14831,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14835,
        "fields": {
            "answer": 14831,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14852,
        "fields": {
            "answer": 14850,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14853,
        "fields": {
            "answer": 14850,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": 0.018
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14872,
        "fields": {
            "answer": 14867,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14879,
        "fields": {
            "answer": 14874,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14880,
        "fields": {
            "answer": 14874,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14882,
        "fields": {
            "answer": 14875,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14883,
        "fields": {
            "answer": 14875,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14885,
        "fields": {
            "answer": 14876,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14886,
        "fields": {
            "answer": 14876,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14889,
        "fields": {
            "answer": 14887,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14893,
        "fields": {
            "answer": 14891,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14896,
        "fields": {
            "answer": 14894,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14902,
        "fields": {
            "answer": 14897,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14904,
        "fields": {
            "answer": 14898,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14906,
        "fields": {
            "answer": 14899,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14908,
        "fields": {
            "answer": 14900,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14914,
        "fields": {
            "answer": 14910,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14915,
        "fields": {
            "answer": 14912,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14926,
        "fields": {
            "answer": 14924,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14954,
        "fields": {
            "answer": 14952,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 14976,
        "fields": {
            "answer": 14969,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15007,
        "fields": {
            "answer": 14974,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.0375
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15008,
        "fields": {
            "answer": 15004,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15010,
        "fields": {
            "answer": 15005,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15025,
        "fields": {
            "answer": 15023,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15026,
        "fields": {
            "answer": 15023,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15029,
        "fields": {
            "answer": 15027,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15032,
        "fields": {
            "answer": 15030,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15035,
        "fields": {
            "answer": 15033,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.08
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15042,
        "fields": {
            "answer": 15036,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15043,
        "fields": {
            "answer": 15037,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15045,
        "fields": {
            "answer": 15039,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15048,
        "fields": {
            "answer": 15046,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15053,
        "fields": {
            "answer": 15049,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15054,
        "fields": {
            "answer": 15051,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.0125
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15057,
        "fields": {
            "answer": 15055,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15061,
        "fields": {
            "answer": 15059,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15073,
        "fields": {
            "answer": 15071,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15079,
        "fields": {
            "answer": 15077,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15091,
        "fields": {
            "answer": 15087,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15092,
        "fields": {
            "answer": 15089,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15103,
        "fields": {
            "answer": 15101,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15106,
        "fields": {
            "answer": 15104,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15109,
        "fields": {
            "answer": 15107,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15202,
        "fields": {
            "answer": 15138,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15203,
        "fields": {
            "answer": 15139,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15204,
        "fields": {
            "answer": 15140,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15227,
        "fields": {
            "answer": 15224,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15232,
        "fields": {
            "answer": 15230,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.6
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15246,
        "fields": {
            "answer": 15244,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15252,
        "fields": {
            "answer": 14955,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15256,
        "fields": {
            "answer": 15253,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15257,
        "fields": {
            "answer": 15253,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15266,
        "fields": {
            "answer": 15254,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15267,
        "fields": {
            "answer": 15254,
            "candidate": 131,
            "affected_candidate": 132,
            "global_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15277,
        "fields": {
            "answer": 15275,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15280,
        "fields": {
            "answer": 15278,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.027
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15281,
        "fields": {
            "answer": 14956,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15282,
        "fields": {
            "answer": 14957,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.0055
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15283,
        "fields": {
            "answer": 14958,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.00125
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15288,
        "fields": {
            "answer": 15284,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15289,
        "fields": {
            "answer": 15285,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15428,
        "fields": {
            "answer": 15426,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15581,
        "fields": {
            "answer": 15579,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15584,
        "fields": {
            "answer": 15582,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15594,
        "fields": {
            "answer": 15096,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15595,
        "fields": {
            "answer": 15095,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15596,
        "fields": {
            "answer": 15094,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15597,
        "fields": {
            "answer": 15093,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15630,
        "fields": {
            "answer": 15626,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15633,
        "fields": {
            "answer": 15627,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15648,
        "fields": {
            "answer": 15646,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15670,
        "fields": {
            "answer": 15075,
            "candidate": 131,
            "affected_candidate": 131,
            "global_multiplier": -0.015
        }
    }
];

campaignTrail_temp.answer_score_issue_json = [];

campaignTrail_temp.answer_score_state_json = [
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14534,
        "fields": {
            "answer": 14499,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14536,
        "fields": {
            "answer": 14499,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14537,
        "fields": {
            "answer": 14499,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14538,
        "fields": {
            "answer": 14499,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14539,
        "fields": {
            "answer": 14499,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14540,
        "fields": {
            "answer": 14499,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14541,
        "fields": {
            "answer": 14499,
            "state": 387,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14542,
        "fields": {
            "answer": 14499,
            "state": 388,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14543,
        "fields": {
            "answer": 14499,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14544,
        "fields": {
            "answer": 14499,
            "state": 384,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14545,
        "fields": {
            "answer": 14499,
            "state": 385,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14548,
        "fields": {
            "answer": 14499,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14549,
        "fields": {
            "answer": 14499,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14550,
        "fields": {
            "answer": 14499,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14551,
        "fields": {
            "answer": 14499,
            "state": 399,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14552,
        "fields": {
            "answer": 14499,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14553,
        "fields": {
            "answer": 14499,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14554,
        "fields": {
            "answer": 14499,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14558,
        "fields": {
            "answer": 14555,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14559,
        "fields": {
            "answer": 14555,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14560,
        "fields": {
            "answer": 14555,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14561,
        "fields": {
            "answer": 14555,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14562,
        "fields": {
            "answer": 14555,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14563,
        "fields": {
            "answer": 14555,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14564,
        "fields": {
            "answer": 14555,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14565,
        "fields": {
            "answer": 14555,
            "state": 387,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14566,
        "fields": {
            "answer": 14555,
            "state": 388,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14567,
        "fields": {
            "answer": 14555,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14568,
        "fields": {
            "answer": 14555,
            "state": 384,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14569,
        "fields": {
            "answer": 14555,
            "state": 385,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14571,
        "fields": {
            "answer": 14555,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14572,
        "fields": {
            "answer": 14555,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14573,
        "fields": {
            "answer": 14555,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14574,
        "fields": {
            "answer": 14555,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14575,
        "fields": {
            "answer": 14555,
            "state": 399,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14576,
        "fields": {
            "answer": 14555,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14577,
        "fields": {
            "answer": 14555,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14578,
        "fields": {
            "answer": 14555,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14682,
        "fields": {
            "answer": 14681,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14683,
        "fields": {
            "answer": 14681,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14684,
        "fields": {
            "answer": 14681,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14685,
        "fields": {
            "answer": 14681,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14686,
        "fields": {
            "answer": 14681,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14687,
        "fields": {
            "answer": 14681,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14688,
        "fields": {
            "answer": 14681,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14690,
        "fields": {
            "answer": 14681,
            "state": 384,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14691,
        "fields": {
            "answer": 14681,
            "state": 385,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14693,
        "fields": {
            "answer": 14681,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14694,
        "fields": {
            "answer": 14681,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14695,
        "fields": {
            "answer": 14681,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14696,
        "fields": {
            "answer": 14681,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14697,
        "fields": {
            "answer": 14681,
            "state": 399,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14698,
        "fields": {
            "answer": 14681,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14699,
        "fields": {
            "answer": 14681,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14700,
        "fields": {
            "answer": 14681,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14701,
        "fields": {
            "answer": 14681,
            "state": 387,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14702,
        "fields": {
            "answer": 14681,
            "state": 388,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14703,
        "fields": {
            "answer": 14681,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14712,
        "fields": {
            "answer": 14709,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14721,
        "fields": {
            "answer": 14718,
            "state": 387,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14722,
        "fields": {
            "answer": 14718,
            "state": 388,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14723,
        "fields": {
            "answer": 14718,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14724,
        "fields": {
            "answer": 14718,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14725,
        "fields": {
            "answer": 14718,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14726,
        "fields": {
            "answer": 14718,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14727,
        "fields": {
            "answer": 14718,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14728,
        "fields": {
            "answer": 14718,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14729,
        "fields": {
            "answer": 14718,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14730,
        "fields": {
            "answer": 14718,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14731,
        "fields": {
            "answer": 14718,
            "state": 384,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14732,
        "fields": {
            "answer": 14718,
            "state": 385,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14734,
        "fields": {
            "answer": 14718,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14735,
        "fields": {
            "answer": 14718,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14736,
        "fields": {
            "answer": 14718,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14737,
        "fields": {
            "answer": 14718,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14738,
        "fields": {
            "answer": 14718,
            "state": 399,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14739,
        "fields": {
            "answer": 14718,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14740,
        "fields": {
            "answer": 14718,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14741,
        "fields": {
            "answer": 14718,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14756,
        "fields": {
            "answer": 14746,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14759,
        "fields": {
            "answer": 14746,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14762,
        "fields": {
            "answer": 14746,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14767,
        "fields": {
            "answer": 14746,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14768,
        "fields": {
            "answer": 14746,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14769,
        "fields": {
            "answer": 14746,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14771,
        "fields": {
            "answer": 14746,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14772,
        "fields": {
            "answer": 14746,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14778,
        "fields": {
            "answer": 14747,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14782,
        "fields": {
            "answer": 14747,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14783,
        "fields": {
            "answer": 14747,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14784,
        "fields": {
            "answer": 14747,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14785,
        "fields": {
            "answer": 14747,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14787,
        "fields": {
            "answer": 14747,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14788,
        "fields": {
            "answer": 14747,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14791,
        "fields": {
            "answer": 14747,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14793,
        "fields": {
            "answer": 14747,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14796,
        "fields": {
            "answer": 14747,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14800,
        "fields": {
            "answer": 14748,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14802,
        "fields": {
            "answer": 14748,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14805,
        "fields": {
            "answer": 14748,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14808,
        "fields": {
            "answer": 14748,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14812,
        "fields": {
            "answer": 14748,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14813,
        "fields": {
            "answer": 14748,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14814,
        "fields": {
            "answer": 14748,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14815,
        "fields": {
            "answer": 14748,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14817,
        "fields": {
            "answer": 14748,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14818,
        "fields": {
            "answer": 14748,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14843,
        "fields": {
            "answer": 14831,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14844,
        "fields": {
            "answer": 14831,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14845,
        "fields": {
            "answer": 14831,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14846,
        "fields": {
            "answer": 14831,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14847,
        "fields": {
            "answer": 14831,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14848,
        "fields": {
            "answer": 14831,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14849,
        "fields": {
            "answer": 14831,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14854,
        "fields": {
            "answer": 14850,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.065
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14855,
        "fields": {
            "answer": 14850,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.065
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14856,
        "fields": {
            "answer": 14850,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.065
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14857,
        "fields": {
            "answer": 14850,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.065
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14858,
        "fields": {
            "answer": 14850,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.065
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14859,
        "fields": {
            "answer": 14850,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.065
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14860,
        "fields": {
            "answer": 14850,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 132,
            "state_multiplier": 0.065
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14916,
        "fields": {
            "answer": 14912,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -10000
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14918,
        "fields": {
            "answer": 14912,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -10000
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14919,
        "fields": {
            "answer": 14912,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -10000
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14920,
        "fields": {
            "answer": 14912,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -10000
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14921,
        "fields": {
            "answer": 14912,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -10000
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14922,
        "fields": {
            "answer": 14912,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -10000
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14923,
        "fields": {
            "answer": 14912,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -10000
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14927,
        "fields": {
            "answer": 14924,
            "state": 387,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14928,
        "fields": {
            "answer": 14924,
            "state": 388,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14929,
        "fields": {
            "answer": 14924,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14930,
        "fields": {
            "answer": 14924,
            "state": 384,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14934,
        "fields": {
            "answer": 14924,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14935,
        "fields": {
            "answer": 14924,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14936,
        "fields": {
            "answer": 14924,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14937,
        "fields": {
            "answer": 14924,
            "state": 399,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14938,
        "fields": {
            "answer": 14924,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14939,
        "fields": {
            "answer": 14924,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14940,
        "fields": {
            "answer": 14924,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14941,
        "fields": {
            "answer": 14924,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14942,
        "fields": {
            "answer": 14924,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14943,
        "fields": {
            "answer": 14924,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14944,
        "fields": {
            "answer": 14924,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14945,
        "fields": {
            "answer": 14924,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14946,
        "fields": {
            "answer": 14924,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14947,
        "fields": {
            "answer": 14924,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14950,
        "fields": {
            "answer": 14924,
            "state": 385,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14951,
        "fields": {
            "answer": 14924,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14979,
        "fields": {
            "answer": 14969,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 14991,
        "fields": {
            "answer": 14969,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15002,
        "fields": {
            "answer": 14974,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15014,
        "fields": {
            "answer": 15011,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15015,
        "fields": {
            "answer": 15013,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15020,
        "fields": {
            "answer": 15016,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15021,
        "fields": {
            "answer": 15017,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15063,
        "fields": {
            "answer": 15059,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15064,
        "fields": {
            "answer": 15059,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15065,
        "fields": {
            "answer": 15059,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15066,
        "fields": {
            "answer": 15059,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15067,
        "fields": {
            "answer": 15059,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15068,
        "fields": {
            "answer": 15059,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15069,
        "fields": {
            "answer": 15059,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15097,
        "fields": {
            "answer": 15093,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15098,
        "fields": {
            "answer": 15094,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15099,
        "fields": {
            "answer": 15095,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15100,
        "fields": {
            "answer": 15096,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15164,
        "fields": {
            "answer": 15130,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15165,
        "fields": {
            "answer": 15130,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15166,
        "fields": {
            "answer": 15130,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15167,
        "fields": {
            "answer": 15130,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15169,
        "fields": {
            "answer": 15130,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15170,
        "fields": {
            "answer": 15130,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15174,
        "fields": {
            "answer": 15132,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15175,
        "fields": {
            "answer": 15132,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15176,
        "fields": {
            "answer": 15132,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15177,
        "fields": {
            "answer": 15132,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15179,
        "fields": {
            "answer": 15132,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15180,
        "fields": {
            "answer": 15132,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15184,
        "fields": {
            "answer": 15133,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15185,
        "fields": {
            "answer": 15133,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15186,
        "fields": {
            "answer": 15133,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15187,
        "fields": {
            "answer": 15133,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15189,
        "fields": {
            "answer": 15133,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15190,
        "fields": {
            "answer": 15133,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15194,
        "fields": {
            "answer": 15134,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15195,
        "fields": {
            "answer": 15134,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15196,
        "fields": {
            "answer": 15134,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15197,
        "fields": {
            "answer": 15134,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15199,
        "fields": {
            "answer": 15134,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15200,
        "fields": {
            "answer": 15134,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15247,
        "fields": {
            "answer": 15244,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15248,
        "fields": {
            "answer": 15244,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15249,
        "fields": {
            "answer": 15244,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15259,
        "fields": {
            "answer": 15253,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15260,
        "fields": {
            "answer": 15253,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15261,
        "fields": {
            "answer": 15253,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15262,
        "fields": {
            "answer": 15253,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15263,
        "fields": {
            "answer": 15253,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15264,
        "fields": {
            "answer": 15253,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15265,
        "fields": {
            "answer": 15253,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15268,
        "fields": {
            "answer": 15254,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15269,
        "fields": {
            "answer": 15254,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15270,
        "fields": {
            "answer": 15254,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15271,
        "fields": {
            "answer": 15254,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15272,
        "fields": {
            "answer": 15254,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15273,
        "fields": {
            "answer": 15254,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15274,
        "fields": {
            "answer": 15254,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15290,
        "fields": {
            "answer": 15284,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15291,
        "fields": {
            "answer": 15284,
            "state": 387,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15292,
        "fields": {
            "answer": 15284,
            "state": 388,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15294,
        "fields": {
            "answer": 15284,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15295,
        "fields": {
            "answer": 15284,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15296,
        "fields": {
            "answer": 15284,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15297,
        "fields": {
            "answer": 15284,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15298,
        "fields": {
            "answer": 15284,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15299,
        "fields": {
            "answer": 15284,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15300,
        "fields": {
            "answer": 15284,
            "state": 384,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15301,
        "fields": {
            "answer": 15284,
            "state": 385,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15303,
        "fields": {
            "answer": 15284,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15304,
        "fields": {
            "answer": 15284,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15305,
        "fields": {
            "answer": 15284,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15306,
        "fields": {
            "answer": 15284,
            "state": 399,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15307,
        "fields": {
            "answer": 15284,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15308,
        "fields": {
            "answer": 15284,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15309,
        "fields": {
            "answer": 15284,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15310,
        "fields": {
            "answer": 15285,
            "state": 386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15311,
        "fields": {
            "answer": 15285,
            "state": 387,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15312,
        "fields": {
            "answer": 15285,
            "state": 388,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15313,
        "fields": {
            "answer": 15285,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15314,
        "fields": {
            "answer": 15285,
            "state": 390,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15315,
        "fields": {
            "answer": 15285,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15316,
        "fields": {
            "answer": 15285,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15317,
        "fields": {
            "answer": 15285,
            "state": 404,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15318,
        "fields": {
            "answer": 15285,
            "state": 405,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15319,
        "fields": {
            "answer": 15285,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15320,
        "fields": {
            "answer": 15285,
            "state": 384,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15321,
        "fields": {
            "answer": 15285,
            "state": 385,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15322,
        "fields": {
            "answer": 15285,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15323,
        "fields": {
            "answer": 15285,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15324,
        "fields": {
            "answer": 15285,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15325,
        "fields": {
            "answer": 15285,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15326,
        "fields": {
            "answer": 15285,
            "state": 399,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15327,
        "fields": {
            "answer": 15285,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15328,
        "fields": {
            "answer": 15285,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15329,
        "fields": {
            "answer": 15285,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15429,
        "fields": {
            "answer": 15004,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15430,
        "fields": {
            "answer": 15005,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15436,
        "fields": {
            "answer": 15036,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15437,
        "fields": {
            "answer": 15036,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15438,
        "fields": {
            "answer": 15036,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15439,
        "fields": {
            "answer": 15036,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15441,
        "fields": {
            "answer": 15036,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15442,
        "fields": {
            "answer": 15036,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15443,
        "fields": {
            "answer": 15036,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15445,
        "fields": {
            "answer": 15036,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15446,
        "fields": {
            "answer": 15036,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15447,
        "fields": {
            "answer": 15036,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15448,
        "fields": {
            "answer": 15037,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15449,
        "fields": {
            "answer": 15037,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15450,
        "fields": {
            "answer": 15037,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15451,
        "fields": {
            "answer": 15037,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15452,
        "fields": {
            "answer": 15037,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15453,
        "fields": {
            "answer": 15037,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15454,
        "fields": {
            "answer": 15037,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15455,
        "fields": {
            "answer": 15037,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15456,
        "fields": {
            "answer": 15037,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15457,
        "fields": {
            "answer": 15037,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15459,
        "fields": {
            "answer": 14499,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15460,
        "fields": {
            "answer": 14499,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15461,
        "fields": {
            "answer": 14499,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15462,
        "fields": {
            "answer": 14499,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15463,
        "fields": {
            "answer": 14499,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15464,
        "fields": {
            "answer": 14499,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15465,
        "fields": {
            "answer": 14499,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15466,
        "fields": {
            "answer": 14499,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15467,
        "fields": {
            "answer": 14499,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15468,
        "fields": {
            "answer": 14499,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15469,
        "fields": {
            "answer": 14499,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15470,
        "fields": {
            "answer": 14499,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15471,
        "fields": {
            "answer": 15284,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15472,
        "fields": {
            "answer": 15284,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15473,
        "fields": {
            "answer": 15284,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15474,
        "fields": {
            "answer": 15284,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15475,
        "fields": {
            "answer": 15284,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15476,
        "fields": {
            "answer": 15284,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15477,
        "fields": {
            "answer": 15284,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15478,
        "fields": {
            "answer": 15284,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15479,
        "fields": {
            "answer": 15284,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15480,
        "fields": {
            "answer": 15284,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15481,
        "fields": {
            "answer": 15284,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15482,
        "fields": {
            "answer": 15284,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15483,
        "fields": {
            "answer": 15285,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15484,
        "fields": {
            "answer": 15285,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15485,
        "fields": {
            "answer": 15285,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15486,
        "fields": {
            "answer": 15285,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15487,
        "fields": {
            "answer": 15285,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15488,
        "fields": {
            "answer": 15285,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15489,
        "fields": {
            "answer": 15285,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15490,
        "fields": {
            "answer": 15285,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15491,
        "fields": {
            "answer": 15285,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15492,
        "fields": {
            "answer": 15285,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15493,
        "fields": {
            "answer": 15285,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15494,
        "fields": {
            "answer": 15285,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15495,
        "fields": {
            "answer": 14555,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15496,
        "fields": {
            "answer": 14555,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15497,
        "fields": {
            "answer": 14555,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15498,
        "fields": {
            "answer": 14555,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15499,
        "fields": {
            "answer": 14555,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15500,
        "fields": {
            "answer": 14555,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15501,
        "fields": {
            "answer": 14555,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15502,
        "fields": {
            "answer": 14555,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15503,
        "fields": {
            "answer": 14555,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15504,
        "fields": {
            "answer": 14555,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15505,
        "fields": {
            "answer": 14555,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15506,
        "fields": {
            "answer": 14555,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15507,
        "fields": {
            "answer": 14718,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15508,
        "fields": {
            "answer": 14718,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15509,
        "fields": {
            "answer": 14718,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15510,
        "fields": {
            "answer": 14718,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15511,
        "fields": {
            "answer": 14718,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15512,
        "fields": {
            "answer": 14718,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15513,
        "fields": {
            "answer": 14718,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15514,
        "fields": {
            "answer": 14718,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15515,
        "fields": {
            "answer": 14718,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15516,
        "fields": {
            "answer": 14718,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15517,
        "fields": {
            "answer": 14718,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15518,
        "fields": {
            "answer": 14718,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15519,
        "fields": {
            "answer": 14681,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15520,
        "fields": {
            "answer": 14681,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15521,
        "fields": {
            "answer": 14681,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15522,
        "fields": {
            "answer": 14681,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15523,
        "fields": {
            "answer": 14681,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15524,
        "fields": {
            "answer": 14681,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15525,
        "fields": {
            "answer": 14681,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15526,
        "fields": {
            "answer": 14681,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15527,
        "fields": {
            "answer": 14681,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15528,
        "fields": {
            "answer": 14681,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15529,
        "fields": {
            "answer": 14681,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15530,
        "fields": {
            "answer": 14681,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.07
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15543,
        "fields": {
            "answer": 14748,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15544,
        "fields": {
            "answer": 14748,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15545,
        "fields": {
            "answer": 14748,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15546,
        "fields": {
            "answer": 14748,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15547,
        "fields": {
            "answer": 14748,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15548,
        "fields": {
            "answer": 14748,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15549,
        "fields": {
            "answer": 14748,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15550,
        "fields": {
            "answer": 14748,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15551,
        "fields": {
            "answer": 14748,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15552,
        "fields": {
            "answer": 14748,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15553,
        "fields": {
            "answer": 14748,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15554,
        "fields": {
            "answer": 14748,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15555,
        "fields": {
            "answer": 14747,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15556,
        "fields": {
            "answer": 14747,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15557,
        "fields": {
            "answer": 14747,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15558,
        "fields": {
            "answer": 14747,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15559,
        "fields": {
            "answer": 14747,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15560,
        "fields": {
            "answer": 14747,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15561,
        "fields": {
            "answer": 14747,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15562,
        "fields": {
            "answer": 14747,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15563,
        "fields": {
            "answer": 14747,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15564,
        "fields": {
            "answer": 14747,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15565,
        "fields": {
            "answer": 14747,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15566,
        "fields": {
            "answer": 14747,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15567,
        "fields": {
            "answer": 14746,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15568,
        "fields": {
            "answer": 14746,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15569,
        "fields": {
            "answer": 14746,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15570,
        "fields": {
            "answer": 14746,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15571,
        "fields": {
            "answer": 14746,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15572,
        "fields": {
            "answer": 14746,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15573,
        "fields": {
            "answer": 14746,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15574,
        "fields": {
            "answer": 14746,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15575,
        "fields": {
            "answer": 14746,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15576,
        "fields": {
            "answer": 14746,
            "state": 15402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15577,
        "fields": {
            "answer": 14746,
            "state": 15410,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15578,
        "fields": {
            "answer": 14746,
            "state": 15418,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15585,
        "fields": {
            "answer": 15096,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15586,
        "fields": {
            "answer": 15096,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15587,
        "fields": {
            "answer": 15096,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15588,
        "fields": {
            "answer": 15096,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15589,
        "fields": {
            "answer": 15096,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15590,
        "fields": {
            "answer": 15096,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15591,
        "fields": {
            "answer": 15096,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15592,
        "fields": {
            "answer": 15096,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15593,
        "fields": {
            "answer": 15096,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15631,
        "fields": {
            "answer": 15626,
            "state": 406,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 18.16
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15635,
        "fields": {
            "answer": 15632,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15636,
        "fields": {
            "answer": 15632,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15637,
        "fields": {
            "answer": 15632,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15638,
        "fields": {
            "answer": 15632,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15639,
        "fields": {
            "answer": 15632,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15640,
        "fields": {
            "answer": 15632,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15641,
        "fields": {
            "answer": 15632,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15642,
        "fields": {
            "answer": 15632,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15643,
        "fields": {
            "answer": 15632,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15644,
        "fields": {
            "answer": 15632,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15645,
        "fields": {
            "answer": 15632,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15671,
        "fields": {
            "answer": 14654,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15672,
        "fields": {
            "answer": 14654,
            "state": 393,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15673,
        "fields": {
            "answer": 14654,
            "state": 397,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15674,
        "fields": {
            "answer": 14654,
            "state": 398,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15675,
        "fields": {
            "answer": 14654,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15676,
        "fields": {
            "answer": 14654,
            "state": 403,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15677,
        "fields": {
            "answer": 14654,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15678,
        "fields": {
            "answer": 14654,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15679,
        "fields": {
            "answer": 14654,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15680,
        "fields": {
            "answer": 14654,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15681,
        "fields": {
            "answer": 14654,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15682,
        "fields": {
            "answer": 14654,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15683,
        "fields": {
            "answer": 14654,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15684,
        "fields": {
            "answer": 14654,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15685,
        "fields": {
            "answer": 14654,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15686,
        "fields": {
            "answer": 14654,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15690,
        "fields": {
            "answer": 14654,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15691,
        "fields": {
            "answer": 14654,
            "state": 400,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15692,
        "fields": {
            "answer": 14654,
            "state": 407,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15693,
        "fields": {
            "answer": 14746,
            "state": 389,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15694,
        "fields": {
            "answer": 14746,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15696,
        "fields": {
            "answer": 14867,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15697,
        "fields": {
            "answer": 14867,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15698,
        "fields": {
            "answer": 14867,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15699,
        "fields": {
            "answer": 14867,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15700,
        "fields": {
            "answer": 14867,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15701,
        "fields": {
            "answer": 14867,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15702,
        "fields": {
            "answer": 14867,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15703,
        "fields": {
            "answer": 14867,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15704,
        "fields": {
            "answer": 14867,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15705,
        "fields": {
            "answer": 14867,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15706,
        "fields": {
            "answer": 14867,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15707,
        "fields": {
            "answer": 14867,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15708,
        "fields": {
            "answer": 15646,
            "state": 392,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15709,
        "fields": {
            "answer": 15646,
            "state": 15330,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15710,
        "fields": {
            "answer": 15646,
            "state": 15338,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15711,
        "fields": {
            "answer": 15646,
            "state": 15346,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15712,
        "fields": {
            "answer": 15646,
            "state": 15354,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15713,
        "fields": {
            "answer": 15646,
            "state": 15362,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15714,
        "fields": {
            "answer": 15646,
            "state": 15370,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15715,
        "fields": {
            "answer": 15646,
            "state": 15378,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15716,
        "fields": {
            "answer": 15646,
            "state": 15386,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15717,
        "fields": {
            "answer": 15646,
            "state": 15394,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15718,
        "fields": {
            "answer": 15646,
            "state": 402,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 15719,
        "fields": {
            "answer": 15646,
            "state": 401,
            "candidate": 131,
            "affected_candidate": 131,
            "state_multiplier": 0.015
        }
    }
];

campaignTrail_temp.answer_feedback_json = [
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 1672,
        "fields": {
            "answer": 4154,
            "candidate": 131,
            "answer_feedback": "Your speech is well-received in the newspaper. And Madison is quick to write you a letter accepting the results and congratulating you on winning, and hopes for the best to come. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14483,
        "fields": {
            "answer": 14480,
            "candidate": 131,
            "answer_feedback": "\"Congratulations, Mr. President.\""
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14500,
        "fields": {
            "answer": 14499,
            "candidate": 131,
            "answer_feedback": "This is popular in New England and New York, but everywhere else? Not so much. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14528,
        "fields": {
            "answer": 14526,
            "candidate": 131,
            "answer_feedback": "This position is anathema in the Hawkish South, unpopular in the Hawkish Midwest, and music to people's ears in the Dovish Northeast. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14533,
        "fields": {
            "answer": 14527,
            "candidate": 131,
            "answer_feedback": "While the party is in decline, it is always beneficial to unite the voters. The Federalists did help you last year after all!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14556,
        "fields": {
            "answer": 14555,
            "candidate": 131,
            "answer_feedback": "Great Britain receives your word. August 8th will be the day, you hope for the best. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14600,
        "fields": {
            "answer": 14557,
            "candidate": 131,
            "answer_feedback": "A little aggressive are we? But maybe that is what is needed? It hasn't failed yet. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14604,
        "fields": {
            "answer": 14603,
            "candidate": 131,
            "answer_feedback": "After hearing this, William Henry Harrison wants to run against you, and Jackson wants to challenge you to a duel. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14607,
        "fields": {
            "answer": 14605,
            "candidate": 131,
            "answer_feedback": "DeWitt, you knew this was to happen. There is nothing to be done right now but to wait. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14655,
        "fields": {
            "answer": 14654,
            "candidate": 131,
            "answer_feedback": "Regardless of what you do, Southern support will be greatly damaged. This does temper some Southerners, but with this compromise, the enthusiasm in the North is dampened. \n"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14689,
        "fields": {
            "answer": 14681,
            "candidate": 131,
            "answer_feedback": "You will still lose the South from this. But this does calm some Southerners down. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14711,
        "fields": {
            "answer": 14709,
            "candidate": 131,
            "answer_feedback": "The speech is a success. Your message is well-received, and Madison is quick to write you a letter accepting the results. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14713,
        "fields": {
            "answer": 14708,
            "candidate": 131,
            "answer_feedback": "Your speech was well-received. Madison is quick to write you a letter accepting the results and congratulating you. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14716,
        "fields": {
            "answer": 14715,
            "candidate": 131,
            "answer_feedback": "Jefferson's Embargo Act of 1807 was, without a doubt, severely unpopular. So mentioning is a good way to denounce the Southern Republicans. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14720,
        "fields": {
            "answer": 14718,
            "candidate": 131,
            "answer_feedback": "Some noticed your aggressiveness. Keep in mind, Southern Republicans will use that against you. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14751,
        "fields": {
            "answer": 14746,
            "candidate": 131,
            "answer_feedback": "This is quite a strange pivot. Most Americans have a fairly positive or neutral view of the national bank. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14774,
        "fields": {
            "answer": 14747,
            "candidate": 131,
            "answer_feedback": "This is a favorite line of yours—and your supporters' also. This is also, incidentally, anathema to your enemies. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14797,
        "fields": {
            "answer": 14748,
            "candidate": 131,
            "answer_feedback": "This response is lauded by Southern Republicans and is scorned by your Federalist supporters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14827,
        "fields": {
            "answer": 14825,
            "candidate": 131,
            "answer_feedback": "Your choice deeply appreciates your wife, Maria. However, the bill has unfortunately been delayed for several weeks. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14832,
        "fields": {
            "answer": 14831,
            "candidate": 131,
            "answer_feedback": "Harsh words, Dewitt. However, this could work in your favor. But keep in mind, with his candidacy, he will dominate in the South. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14851,
        "fields": {
            "answer": 14850,
            "candidate": 131,
            "answer_feedback": "The use of slippery slope works in this situation and will most certainly hurt Monroe. But the South doesn't mind. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14868,
        "fields": {
            "answer": 14867,
            "candidate": 131,
            "answer_feedback": "Selecting Howard will prove beneficial in winning Maryland. But your numbers plummet in Pennsylvania."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14878,
        "fields": {
            "answer": 14874,
            "candidate": 131,
            "answer_feedback": "Smart Move. It is rarely ever a good thing to attack the opposing party's running mate. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14881,
        "fields": {
            "answer": 14875,
            "candidate": 131,
            "answer_feedback": "While this is likely true, it's not wise to attack a running mate. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14884,
        "fields": {
            "answer": 14876,
            "candidate": 131,
            "answer_feedback": "No harm, no foul. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14888,
        "fields": {
            "answer": 14887,
            "candidate": 131,
            "answer_feedback": "Hit him where it hurts! This instantly shuts up Monroe. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14892,
        "fields": {
            "answer": 14891,
            "candidate": 131,
            "answer_feedback": "Great defense! "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14895,
        "fields": {
            "answer": 14894,
            "candidate": 131,
            "answer_feedback": "This pisses Monroe off, but he cannot say a word. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14901,
        "fields": {
            "answer": 14897,
            "candidate": 131,
            "answer_feedback": "You and Monroe have taken the same position. But perhaps it is the popular choice?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14903,
        "fields": {
            "answer": 14898,
            "candidate": 131,
            "answer_feedback": "No harm, no foul. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14905,
        "fields": {
            "answer": 14899,
            "candidate": 131,
            "answer_feedback": "This is not an issue you want to remain silent on. We need answers, Dewitt. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14907,
        "fields": {
            "answer": 14900,
            "candidate": 131,
            "answer_feedback": "You have taken the unpopular position. This will not help you at all. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14911,
        "fields": {
            "answer": 14910,
            "candidate": 131,
            "answer_feedback": "This is a mainstream stance for a Northern politician in the year 1816."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14913,
        "fields": {
            "answer": 14912,
            "candidate": 131,
            "answer_feedback": "Your heart is in the right place, but this response is wildly out of tune with most of the nation. The South and border states are also totally alienated. On the bright side, you've fallen on the right side of history. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14925,
        "fields": {
            "answer": 14924,
            "candidate": 131,
            "answer_feedback": "The South is pleasantly surprised by your tack - and your Federalist backers are just as alienated."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14953,
        "fields": {
            "answer": 14952,
            "candidate": 131,
            "answer_feedback": "No harm, no foul. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14959,
        "fields": {
            "answer": 14955,
            "candidate": 131,
            "answer_feedback": "This response is talking more about your Uncle, but maybe it can work in your favor?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14963,
        "fields": {
            "answer": 14956,
            "candidate": 131,
            "answer_feedback": "Your time in New York had very few failures, so this is good to remind voters of just that. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14964,
        "fields": {
            "answer": 14957,
            "candidate": 131,
            "answer_feedback": "You are, for the most part, popular within the country, so this response will help with voters. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14967,
        "fields": {
            "answer": 14958,
            "candidate": 131,
            "answer_feedback": "Fair enough, but your advisors are disappointed. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14973,
        "fields": {
            "answer": 14969,
            "candidate": 131,
            "answer_feedback": "Neither John Adams nor Thomas Jefferson is involved in politics right now. Adams isn't a fan of your presidency, but decides to endorse you only because you selected Adams's son, John Quincy Adams, to become the 7th United States Minister to Great Britain. Jefferson, however, refuses to endorse you."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 14975,
        "fields": {
            "answer": 14974,
            "candidate": 131,
            "answer_feedback": "John Adams isn't involved in politics right now. He isn't a fan of your presidency, but decides to endorse you only because you selected Adams's son, John Quincy Adams, to become the 7th United States Minister to Great Britain."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15006,
        "fields": {
            "answer": 15004,
            "candidate": 131,
            "answer_feedback": "Because of your peace deal with Great Britain, Pickney is more than happy to endorse you. He remains a decently popular character in the Carolinas. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15009,
        "fields": {
            "answer": 15005,
            "candidate": 131,
            "answer_feedback": "While he opposed your campaign in 1812, he switched over to your side after your peace deal with Britain. The meeting goes well, and King announces he endorses you for re-election. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15012,
        "fields": {
            "answer": 15011,
            "candidate": 131,
            "answer_feedback": "You are correct, Virginia is unwinnable, but this can help your popularity in the South. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15018,
        "fields": {
            "answer": 15013,
            "candidate": 131,
            "answer_feedback": "Pennsylvania is a must need to win state. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15019,
        "fields": {
            "answer": 15016,
            "candidate": 131,
            "answer_feedback": "Ohio is projected to go for Monroe. Maybe you can change that?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15022,
        "fields": {
            "answer": 15017,
            "candidate": 131,
            "answer_feedback": "You remain popular in Maryland, but your popularity has been boosted there. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15024,
        "fields": {
            "answer": 15023,
            "candidate": 131,
            "answer_feedback": "That is true. But it doesn't help you either. You both go down in the polls. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15028,
        "fields": {
            "answer": 15027,
            "candidate": 131,
            "answer_feedback": "Voters appreciate your honesty, but this answer is digging your own grave. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15031,
        "fields": {
            "answer": 15030,
            "candidate": 131,
            "answer_feedback": "Everyone knows this is, in fact, true. So lying also brings your popularity way down. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15034,
        "fields": {
            "answer": 15033,
            "candidate": 131,
            "answer_feedback": "Silence makes the situation worse. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15040,
        "fields": {
            "answer": 15036,
            "candidate": 131,
            "answer_feedback": "Henry Clay is pleased with your letter and persuades the House to pass the bill. You also earn his endorsement. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15041,
        "fields": {
            "answer": 15037,
            "candidate": 131,
            "answer_feedback": "Henry Clay is upset. He endorses Monroe for President. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15044,
        "fields": {
            "answer": 15039,
            "candidate": 131,
            "answer_feedback": "Henry Clay is frustrated. But he understands and will write back to you if you win re-election."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15047,
        "fields": {
            "answer": 15046,
            "candidate": 131,
            "answer_feedback": "Some voters are angry, but doing this proves you are a respectable man and popular in Europe."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15050,
        "fields": {
            "answer": 15049,
            "candidate": 131,
            "answer_feedback": "Some voters are happy. However, Europe feels betrayed. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15052,
        "fields": {
            "answer": 15051,
            "candidate": 131,
            "answer_feedback": "You are the most hated man in Europe right now. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15056,
        "fields": {
            "answer": 15055,
            "candidate": 131,
            "answer_feedback": "Europe is upset, but they are patient as much as they can be. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15060,
        "fields": {
            "answer": 15059,
            "candidate": 131,
            "answer_feedback": "Northern Cheers, Southern Jeers."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15072,
        "fields": {
            "answer": 15071,
            "candidate": 131,
            "answer_feedback": "\"President DeWitt Clinton Has Been Diagnosed With Insanity at the Age of 47!\" "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15076,
        "fields": {
            "answer": 15075,
            "candidate": 131,
            "answer_feedback": "John E. Howard is three years younger than Vice President Ingersoll."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15078,
        "fields": {
            "answer": 15077,
            "candidate": 131,
            "answer_feedback": "Honesty is a great way to get voters to trust you, but this is something that could have been kept to yourself. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15080,
        "fields": {
            "answer": 15074,
            "candidate": 131,
            "answer_feedback": "Voters want you to rebuild the economy. So promising, this will help you with voters. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15084,
        "fields": {
            "answer": 15081,
            "candidate": 131,
            "answer_feedback": "This is popular among Northerners. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15085,
        "fields": {
            "answer": 15082,
            "candidate": 131,
            "answer_feedback": "This will help, mostly in New England. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15086,
        "fields": {
            "answer": 15083,
            "candidate": 131,
            "answer_feedback": "This gets Northern Democratic-Republicans excited. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15088,
        "fields": {
            "answer": 15087,
            "candidate": 131,
            "answer_feedback": "Your supporters are thrilled you are supportive of the canal. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15090,
        "fields": {
            "answer": 15089,
            "candidate": 131,
            "answer_feedback": "Voters are upset about your position. But maybe it is for the best considering the economy. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15102,
        "fields": {
            "answer": 15101,
            "candidate": 131,
            "answer_feedback": "Some view this response as unethical, but it matters not; national expansion is very popular."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15105,
        "fields": {
            "answer": 15104,
            "candidate": 131,
            "answer_feedback": "Not many in the West are bothered with the plight of the American Indian."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15108,
        "fields": {
            "answer": 15107,
            "candidate": 131,
            "answer_feedback": " Some view this response as unethical, but it matters not; national expansion is very popular."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15114,
        "fields": {
            "answer": 15110,
            "candidate": 131,
            "answer_feedback": "Jenkinson gathers his parliament to think. They will spend all night thinking of an answer, and they will let you know tomorrow at dawn. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15115,
        "fields": {
            "answer": 15111,
            "candidate": 131,
            "answer_feedback": "Jenkinson gathers his parliament to think. They will spend all night thinking of an answer, and they will let you know tomorrow at dawn. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15116,
        "fields": {
            "answer": 15112,
            "candidate": 131,
            "answer_feedback": "Jenkinson gathers his parliament to think. They will spend all night thinking of an answer, and they will let you know tomorrow at dawn. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15117,
        "fields": {
            "answer": 15113,
            "candidate": 131,
            "answer_feedback": "Jenkinson gathers his parliament to think. They will spend all night thinking of an answer, and they will let you know tomorrow at dawn. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15131,
        "fields": {
            "answer": 15130,
            "candidate": 131,
            "answer_feedback": "Great Britain is angry, and they tell you to watch out if you want to live. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15135,
        "fields": {
            "answer": 15132,
            "candidate": 131,
            "answer_feedback": "James Madison sends you a letter wondering if you and him swapped bodies. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15136,
        "fields": {
            "answer": 15133,
            "candidate": 131,
            "answer_feedback": "While this is true, Great Britain is still infuriated with you and is pushing the war further than ever. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15137,
        "fields": {
            "answer": 15134,
            "candidate": 131,
            "answer_feedback": "Way to hit two powerful birds with one pebble, DeWitt. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15209,
        "fields": {
            "answer": 15207,
            "candidate": 131,
            "answer_feedback": "Here lies President DeWitt Clinton, who sacrificed his life to save a painting. \nMarch 2nd, 1769 - August 14th 1814"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15210,
        "fields": {
            "answer": 15205,
            "candidate": 131,
            "answer_feedback": "You escape the mansion with little to no injuries. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15211,
        "fields": {
            "answer": 15206,
            "candidate": 131,
            "answer_feedback": "You barely escape, and you are met with a full crowd of people applauding you for your bravery, while your staff thinks of you as a fool. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15212,
        "fields": {
            "answer": 15208,
            "candidate": 131,
            "answer_feedback": "Everyone is able to make it out of the mansion alive! "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15217,
        "fields": {
            "answer": 15213,
            "candidate": 131,
            "answer_feedback": "Mr. President, King George has been poisoned. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15218,
        "fields": {
            "answer": 15214,
            "candidate": 131,
            "answer_feedback": "Mr. President, we got them. We will be planning their execution. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15219,
        "fields": {
            "answer": 15215,
            "candidate": 131,
            "answer_feedback": "Mr. President, they caught us! Send backup!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15220,
        "fields": {
            "answer": 15216,
            "candidate": 131,
            "answer_feedback": "Roger that, Mr. President. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15226,
        "fields": {
            "answer": 15224,
            "candidate": 131,
            "answer_feedback": "Congress is tired of war. So they secretly announce peace. Now opponents call you Dehawk Clinton. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15231,
        "fields": {
            "answer": 15230,
            "candidate": 131,
            "answer_feedback": "The convention is shocked."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15239,
        "fields": {
            "answer": 15236,
            "candidate": 131,
            "answer_feedback": "'...'<br><br>What an incredible speech!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15240,
        "fields": {
            "answer": 15234,
            "candidate": 131,
            "answer_feedback": "bruh"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15241,
        "fields": {
            "answer": 15237,
            "candidate": 131,
            "answer_feedback": "Wise decision. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15242,
        "fields": {
            "answer": 15238,
            "candidate": 131,
            "answer_feedback": "DeWitt... are you alright?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15245,
        "fields": {
            "answer": 15244,
            "candidate": 131,
            "answer_feedback": "Ingersoll helped you win Pennsylvania back in 1812; you could win it again with him. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15251,
        "fields": {
            "answer": 15250,
            "candidate": 131,
            "answer_feedback": "Well, I have this one guy in mind. Though he may NOT help. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15255,
        "fields": {
            "answer": 15253,
            "candidate": 131,
            "answer_feedback": "Everyone is still frightened about Madison's presidency, so comparing Monroe to Madison is a good line of attack."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15258,
        "fields": {
            "answer": 15254,
            "candidate": 131,
            "answer_feedback": "This proves to voters that you are a respectable man. However, your advisors think you left an opportunity on the table. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15276,
        "fields": {
            "answer": 15275,
            "candidate": 131,
            "answer_feedback": "Voters admire your bravery, and you most certainly helped lower the damaging effects. However, most Americans are still angry with Britain and want the United States to look like it's not being bullied by Britain for years to come. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15279,
        "fields": {
            "answer": 15278,
            "candidate": 131,
            "answer_feedback": "While this is true, Americans really did not want to end the war this early. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15286,
        "fields": {
            "answer": 15284,
            "candidate": 131,
            "answer_feedback": "This is popular in New England and New York, but everywhere else? Not so much. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15287,
        "fields": {
            "answer": 15285,
            "candidate": 131,
            "answer_feedback": "This is popular in New England and New York, but everywhere else? Not so much. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15427,
        "fields": {
            "answer": 15426,
            "candidate": 131,
            "answer_feedback": "While your supporters are disappointed, this answer is probably best regarding the situation. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15458,
        "fields": {
            "answer": 15431,
            "candidate": 131,
            "answer_feedback": "Henry Clay is upset; however, he listens. He writes back to you saying he will endorse nobody and wishes you the best of luck, "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15580,
        "fields": {
            "answer": 15579,
            "candidate": 131,
            "answer_feedback": "Your choice deeply appreciates your wife, Maria. Furthermore, you arrive back at the Executive Mansion in time to sign the bill, preventing a delay. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15583,
        "fields": {
            "answer": 15582,
            "candidate": 131,
            "answer_feedback": "The good news is the bill is signed in time; the bad news is that your family is disgusted with your decision. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15599,
        "fields": {
            "answer": 15598,
            "candidate": 131,
            "answer_feedback": "You have a fair point. Monroe decides it's best not to attack you on that issue. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15628,
        "fields": {
            "answer": 15626,
            "candidate": 131,
            "answer_feedback": "To nobody's surprise, you managed to secure Vermont's eight electoral votes. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15629,
        "fields": {
            "answer": 15627,
            "candidate": 131,
            "answer_feedback": "Shockingly, Vermont falls on deaf ears. They will award their eight electoral votes to the Monroe Campaign. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15634,
        "fields": {
            "answer": 15632,
            "candidate": 131,
            "answer_feedback": "Your advisors are disappointed with your decision, but ultimately, you could win the election without Vermont. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15647,
        "fields": {
            "answer": 15646,
            "candidate": 131,
            "answer_feedback": "Renominating Ingersoll will help you keep former Federalists attached to your campaign. He also helped you win Pennsylvania back in 1812; you could even win it again with him. "
        }
    }
]

campaignTrail_temp.candidate_image_url = "https://i.imgur.com/qPeWWbY.png";
campaignTrail_temp.running_mate_image_url = "https://file.garden/aXK3gLDTlFOQKNZm/howard?v=1798148173303";
campaignTrail_temp.candidate_last_name = "Clinton";
campaignTrail_temp.running_mate_last_name = "Howard";



campaignTrail_temp.jet_data = [{
    "nicknames": {
        "131": "Clinton",
        "132": "Monroe"
    },
    "mapping_enabled": false,
    "mapping_data": {},
    "cyoa_enabled": true,
    "cyoa_data": {},
    "cyoa_variables": {},
    "cyoa_variable_effects": {},
    "cyoa_answer_swaps": {
        "1761784422024": {
            "id": 1761784422024,
            "triggers": [],
            "conditions": [],
            "conditionOperator": "AND",
            "swaps": [
                {
                    "pk1": null,
                    "pk2": null,
                    "takeEffects": true
                }
            ]
        }
    },
    "banner_data": {
        "canName": "Clinton",
        "canImage": "https://i.imgur.com/qPeWWbY.png",
        "runName": "Howard",
        "runImage": "https://file.garden/aXK3gLDTlFOQKNZm/howard?v=1798148173303"
    },
    "banner_enabled": true
}
]

const style_overwrite = document.createElement("style");
style_overwrite.innerHTML = 
`#campaign_sign {
  background-color: #816242;
  border-color: #967d62;
}`
;
document.head.appendChild(style_overwrite);

(function(e,t,n,r,i){function s(e,t,n,r){r=r instanceof Array?r:[];var i={};for(var s=0;s<r.length;s++){i[r[s]]=true}var o=function(e){this.element=e};o.prototype=n;e.fn[t]=function(){var n=arguments;var r=this;this.each(function(){var s=e(this);var u=s.data("plugin-"+t);if(!u){u=new o(s);s.data("plugin-"+t,u);if(u._init){u._init.apply(u,n)}}else if(typeof n[0]=="string"&&n[0].charAt(0)!="_"&&typeof u[n[0]]=="function"){var a=Array.prototype.slice.call(n,1);var f=u[n[0]].apply(u,a);if(n[0]in i){r=f}}});return r}}var o=500,u=500,a=10;var f={stateStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},stateHoverStyles:{fill:"#33c",stroke:"#000",scale:[1.1,1.1]},stateHoverAnimation:500,stateSpecificStyles:{},stateSpecificHoverStyles:{},click:null,mouseover:null,mouseout:null,clickState:{},mouseoverState:{},mouseoutState:{},showLabels:true,labelWidth:20,labelHeight:15,labelGap:6,labelRadius:3,labelBackingStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},labelBackingHoverStyles:{fill:"#33c",stroke:"#000"},stateSpecificLabelBackingStyles:{},stateSpecificLabelBackingHoverStyles:{},labelTextStyles:{fill:"#fff",stroke:"none","font-weight":300,"stroke-width":0,"font-size":"10px"},labelTextHoverStyles:{},stateSpecificLabelTextStyles:{},stateSpecificLabelTextHoverStyles:{}};var l={_init:function(t){this.options={};e.extend(this.options,f,t);var n=this.element.width();var i=this.element.height();var s=this.element.width()/o;var l=this.element.height()/u;this.scale=Math.min(s,l);this.labelAreaWidth=Math.ceil(a/this.scale);var c=o+Math.max(0,this.labelAreaWidth-a);this.paper=r(this.element.get(0),c,u);this.paper.setSize(n,i);this.paper.setViewBox(250,15,c,u,false);this.stateHitAreas={};this.stateShapes={};this.topShape=null;this._initCreateStates();this.labelShapes={};this.labelTexts={};this.labelHitAreas={};if(this.options.showLabels){this._initCreateLabels()}},_initCreateStates:function(){var t=this.options.stateStyles;var n=this.paper;var r={ 
                    	CT: "M 874.068 178.863 L 870.391 163.984 L 865.672 164.904 L 844.443 169.647 L 845.443 172.873 L 846.898 180.148 L 847.075 189.115 L 845.855 191.29 L 847.776 193.222 L 852.048 189.316 L 855.604 186.083 L 857.544 183.982 L 858.352 184.628 L 861.1 183.173 L 866.274 182.042 L 874.068 178.863 Z",
                    	DE: "M 825.626 228.279 L 825.994 226.132 L 826.369 224.441 L 824.746 224.839 L 823.131 225.306 L 820.925 227.071 L 822.645 232.114 L 824.908 237.772 L 827.01 247.471 L 828.626 253.776 L 833.638 253.615 L 839.78 252.434 L 837.516 245.048 L 836.546 245.533 L 832.989 243.108 L 831.211 238.42 L 829.271 234.863 L 826.124 231.993 L 825.26 229.895 L 825.626 228.279 Z",
                    	GA: "M672.29229,355.5518L672.29229,357.73422L672.45395,359.83582L673.10059,363.23069L676.49547,371.15206L678.92038,381.01337L680.37532,387.15648L681.99193,392.00629L683.44688,398.9577L685.54847,405.26247L688.13504,408.65735L688.62002,412.05222L690.55995,412.86052L690.72161,414.96212L688.94334,419.81193L688.45836,423.04515L688.2967,424.98508L689.91331,429.34992L690.23663,434.68472L689.42832,437.10963L690.07497,437.91794L691.52992,438.72624L691.73462,441.94433L693.96763,445.29386L696.21807,447.45591L704.13945,447.61757L714.9592,446.97093L736.47159,445.67765L741.91731,445.00328L746.49456,445.03101L746.65622,447.9409L749.24279,448.7492L749.56611,444.38436L747.9495,439.85786L749.08113,438.24126L754.90091,439.04956L759.87832,439.36734L759.1029,433.06855L761.36614,423.0456L762.82109,418.84242L762.3361,416.25586L765.67051,410.01156L765.16021,408.65988L763.2468,409.36446L760.66024,408.07116L760.01359,405.96957L758.72031,402.41304L756.45705,400.31145L753.87049,399.66481L752.25388,394.81499L749.32887,388.47999L745.1257,386.54006L743.0241,384.60013L741.73081,382.01356L739.62923,380.07363L737.36598,378.78034L735.10273,375.87045L732.03118,373.60721L727.50467,371.82893L727.01969,370.37399L724.59478,367.4641L724.1098,366.00915L720.71492,361.03867L717.19505,361.13784L713.44014,358.7817L712.02186,357.48842L711.69854,355.71015L712.56934,353.77023L714.79598,352.66009L714.16204,350.56287L672.29229,355.5518Z",
                    	IL: "M619.54145,300.34244L619.5727,297.11273L620.14009,292.46677L622.47262,289.55091L624.33927,285.47515L626.57229,281.47982L626.20079,276.22742L624.19558,272.68485L624.0992,269.33817L624.79403,264.06866L623.96862,256.89029L622.90228,241.11284L621.609,226.0955L620.68672,214.4563L620.41421,213.53491L619.60591,210.94834L618.31263,207.23015L616.69602,205.45188L615.24108,202.86532L615.00751,197.37636L569.21108,199.97461L569.4397,202.34656L571.72593,203.03243L572.64041,204.17554L573.09766,206.00452L576.98424,209.43386L577.67012,211.72009L576.98424,215.14943L575.15526,218.80739L574.4694,221.32223L572.18317,223.15122L570.35419,223.83709L565.09587,225.20882L564.41,227.0378L563.72413,229.09541L564.41,230.46715L566.23898,232.06751L566.01036,236.18271L564.18137,237.78307L563.49551,239.38343L563.49551,242.1269L561.66653,242.58414L560.06617,243.72726L559.83755,245.099L560.06617,247.1566L558.3515,248.47117L557.3227,251.27181L557.77994,254.92976L560.06617,262.24569L567.3821,269.79024L572.86903,273.4482L572.64041,277.79203L573.55491,279.16377L579.95634,279.62101L582.69981,280.99275L582.01395,284.65071L579.72772,290.5949L579.04185,293.79562L581.32807,297.6822L587.72951,302.94052L592.30197,303.62639L594.35956,308.65609L596.41717,311.8568L595.50268,314.82889L597.10304,318.9441L598.93202,321.00171L600.34605,320.12102L601.25371,318.04623L603.46679,316.29903L605.59826,315.68463L608.20079,316.86443L611.82778,318.24013L613.01673,317.9419L613.2166,315.68345L611.9293,313.27166L612.23352,310.89494L614.07192,309.54749L617.09446,308.7372L618.35536,308.27868L617.74275,306.8918L616.95138,304.53743L618.38398,303.55647L619.54145,300.34244Z",
                    	IN: "M619.56954,299.97132L619.63482,297.11274L620.11981,292.58623L622.38305,289.67635L624.16133,285.79648L626.74789,281.59331L626.26291,275.77352L624.48465,273.02529L624.16133,269.79208L624.96963,264.29561L624.48465,257.3442L623.19135,241.33979L621.89807,225.98203L620.9276,214.26201L623.99866,215.15152L625.45361,216.12148L626.58523,215.79816L628.68682,213.85824L631.51639,212.24125L636.60919,212.07921L658.59506,209.81595L664.17079,209.28279L665.67393,225.239L669.92528,262.08055L670.52374,267.85215L670.15224,270.1154L671.38022,271.91077L671.47661,273.28332L668.95532,274.88283L665.41589,276.43414L662.21376,276.98442L661.6153,281.85135L657.04061,285.16382L654.24419,289.17426L654.56751,291.55099L653.98617,293.08519L650.6597,293.08519L649.07417,291.46859L646.58086,292.73079L643.8979,294.23393L644.05957,297.28838L642.86578,297.54641L642.3979,296.52827L640.23102,295.02513L636.9807,296.36661L635.42939,299.37286L633.99155,298.56456L632.5366,296.96505L628.07226,297.45004L622.47943,298.42L619.56954,299.97132Z",
                    	KY: "M725.9944,295.2707L723.70108,297.67238L720.12289,301.66642L715.19834,307.13109L713.98257,308.84686L713.92007,310.94844L709.54021,313.11253L703.88209,316.50741L696.65022,318.30626L644.78233,323.20512L629.02277,324.98338L624.40157,325.49609L620.53322,325.46837L620.30627,329.68865L612.12686,329.83321L605.17545,330.47985L597.18797,330.41963L598.39575,329.09955L600.89529,327.5587L601.12392,324.35797L602.03841,322.52899L600.43159,319.99009L601.23342,318.08328L603.49668,316.30502L605.59826,315.65837L608.34649,316.95166L611.90303,318.24494L613.03466,317.92162L613.19632,315.65837L611.90303,313.23346L612.22635,310.97021L614.16628,309.51527L616.75286,308.86862L618.36946,308.22198L617.56116,306.44371L616.91452,304.50378L618.42114,303.50798C618.42442,303.47086,619.6751,299.98569,619.65943,299.85017L622.71265,298.37149L628.03244,297.40153L632.52648,296.91655L633.91892,298.54398L635.44719,299.41478L637.03796,296.30657L640.22504,295.02395L642.43013,296.50798L642.84069,297.50702L644.01421,297.24301L643.85254,294.29008L646.98341,292.54089L649.1315,291.46741L650.66086,293.12822L653.97901,293.08402L654.56634,291.51277L654.19883,289.24953L656.79936,285.25103L661.57591,281.81313L662.28186,276.97727L665.20688,276.52136L668.99834,274.87568L671.44166,273.16744L671.24333,271.60251L670.10088,270.14757L670.6667,267.15266L674.85155,267.03516L677.15146,266.28936L680.49885,267.71846L682.55296,272.0833L687.68525,272.09412L689.73626,274.30231L691.35171,274.15461L693.9534,272.87644L699.19046,273.44981L701.76538,273.66732L703.45296,271.61108L706.07091,270.1852L707.95269,269.4781L708.59933,272.31473L710.64276,273.37307L713.28552,275.45556L713.40299,281.1288L714.21129,282.70121L716.80101,284.25749L717.57265,286.552L721.73254,289.98894L723.53785,293.61218L725.9944,295.2707Z",
                    	LA: "M607.96706,459.16125L604.68245,455.99511L605.69236,450.49488L605.03101,449.6018L595.76934,450.60836L570.74102,451.06728L570.05683,448.6726L570.96964,440.2169L574.28552,434.27105L579.31688,425.58003L578.74281,423.18201L579.9994,422.50116L580.45833,420.54867L578.17209,418.49274L578.0603,416.55029L576.22964,412.20478L576.08259,405.86618L520.6088,406.79015L520.63737,416.36372L521.32324,425.73725L522.00911,429.62383L524.52396,433.73904L525.43845,438.76875L529.78228,444.25568L530.0109,447.4564L530.69677,448.14227L530.0109,456.60131L527.03881,461.631L528.63917,463.68861L527.95329,466.20345L527.26743,473.51938L525.89569,476.72009L526.01815,480.33654L530.70463,478.81639L542.81798,479.0234L553.16425,482.57993L559.63067,483.71156L563.34886,482.25661L566.58207,483.38824L569.81528,484.3582L570.62358,482.25661L567.39037,481.12499L564.8038,481.60997L562.05557,479.99337C562.05557,479.99337,562.21724,478.70008,562.86388,478.53842C563.51052,478.37676,565.93543,477.56846,565.93543,477.56846L567.71369,479.0234L569.49196,478.05344L572.72517,478.70008L574.18011,481.12499L574.50343,483.38824L579.02992,483.71156L580.80819,485.48982L579.99989,487.10643L578.7066,487.91473L580.32321,489.53133L588.72955,493.08786L592.28608,491.79458L593.25605,489.36967L595.84261,488.72303L597.62088,487.26809L598.91416,488.23805L599.72246,491.14794L597.45922,491.95624L598.10586,492.60288L601.50073,491.3096L603.76398,487.91473L604.57228,487.42975L602.47069,487.10643L603.27899,485.48982L603.11733,484.03488L605.21892,483.5499L606.35054,482.25661L606.99718,483.06491C606.99718,483.06491,606.83552,486.13646,607.64383,486.13646C608.45213,486.13646,611.847,486.78311,611.847,486.78311L615.88851,488.72303L616.85847,490.17798L619.76836,490.17798L620.89999,491.14794L623.16323,488.07639L623.16323,486.62144L621.86995,486.62144L618.47508,483.87322L612.6553,483.06491L609.42209,480.80167L610.55372,478.05344L612.81696,478.37676L612.97862,477.73012L611.20036,476.76016L611.20036,476.27517L614.43357,476.27517L616.21183,473.20363L614.91855,471.2637L614.59523,468.51547L613.14028,468.67713L611.20036,470.77872L610.55372,473.36529L607.48217,472.71864L606.5122,470.94038L608.29047,469.00045L610.1938,465.55485L609.1327,463.14258L607.96706,459.16125Z",                
                    	MD: "M 839.792 252.415 L 833.783 253.619 L 828.64 253.736 L 826.797 246.814 L 824.872 237.644 L 822.299 231.456 L 821.011 227.058 L 813.505 228.68 L 798.629 231.503 L 761.177 239.054 L 762.309 244.066 L 763.279 249.724 L 763.602 249.401 L 765.703 246.976 L 767.967 244.358 L 770.392 243.743 L 771.847 242.288 L 773.625 239.701 L 774.918 240.348 L 777.828 240.024 L 780.415 237.923 L 782.421 236.469 L 784.267 235.985 L 785.911 237.114 L 788.821 238.569 L 790.761 240.348 L 791.973 241.883 L 796.096 243.581 L 796.096 246.491 L 801.592 247.784 L 802.737 248.326 L 804.148 246.298 L 807.03 248.268 L 805.752 250.75 L 804.987 254.735 L 803.209 257.322 L 803.209 259.424 L 803.855 261.202 L 808.919 262.558 L 813.23 262.496 L 816.302 263.466 L 818.404 263.789 L 819.374 261.688 L 817.919 259.586 L 817.919 257.808 L 815.494 255.706 L 813.392 250.21 L 814.685 244.875 L 814.524 242.773 L 813.23 241.48 C 813.23 241.48 814.685 239.863 814.685 239.217 C 814.685 238.57 815.17 237.115 815.17 237.115 L 817.11 235.822 L 819.05 234.205 L 819.535 235.175 L 818.08 236.792 L 816.787 240.51 L 817.11 241.642 L 818.889 241.965 L 819.374 247.461 L 817.272 248.431 L 817.595 251.988 L 818.08 251.826 L 819.212 249.886 L 820.828 251.665 L 819.212 252.958 L 818.889 256.353 L 821.475 259.748 L 825.355 260.233 L 826.972 259.424 L 830.208 263.607 L 831.566 264.144 L 838.22 261.347 L 840.228 257.323 L 839.792 252.415 Z M 823.822 261.443 L 824.954 263.949 L 825.115 265.728 L 826.247 267.587 C 826.247 267.587 827.136 266.697 827.136 266.374 C 827.136 266.051 826.409 263.303 826.409 263.303 L 825.681 260.958 L 823.822 261.443 Z",
                    	MA: "M 899.623 173.254 L 901.795 172.568 L 902.253 170.853 L 903.281 170.968 L 904.31 173.254 L 903.053 173.711 L 899.166 173.826 L 899.623 173.254 Z M 890.25 174.054 L 892.536 171.425 L 894.137 171.425 L 895.966 172.911 L 893.565 173.94 L 891.393 174.969 L 890.25 174.054 Z M 855.451 152.066 L 873.098 147.425 L 875.361 146.779 L 877.275 143.983 L 881.012 142.32 L 883.901 146.732 L 881.476 151.906 L 881.153 153.361 L 883.093 155.947 L 884.224 155.139 L 886.003 155.139 L 888.266 157.725 L 892.146 163.707 L 895.702 164.192 L 897.966 163.222 L 899.744 161.444 L 898.935 158.695 L 896.834 157.079 L 895.379 157.887 L 894.409 156.594 L 894.894 156.109 L 896.996 155.947 L 898.774 156.755 L 900.714 159.18 L 901.684 162.09 L 902.007 164.515 L 897.804 165.97 L 893.924 167.91 L 890.044 172.436 L 888.104 173.891 L 888.104 172.921 L 890.529 171.466 L 891.014 169.688 L 890.206 166.617 L 887.296 168.072 L 886.488 169.527 L 886.973 171.79 L 884.906 172.79 L 882.159 168.263 L 878.764 163.898 L 876.694 162.086 L 870.16 163.962 L 865.068 165.013 L 844.393 169.605 L 843.725 164.837 L 844.372 154.248 L 848.661 153.359 L 855.451 152.066 Z M922.83976,78.830719L924.77969,80.932305L927.04294,84.650496L927.04294,86.590422L924.94135,91.278575L923.00142,91.925217L919.60655,94.996766L914.75674,100.49322C914.75674,100.49322,914.1101,100.49322,913.46346,100.49322C912.81682,100.49322,912.49349,98.391636,912.49349,98.391636L910.71523,98.553296L909.74527,100.00824L907.32036,101.46319L906.3504,102.91813L907.967,104.37307L907.48202,105.01972L906.99704,107.76794L905.05711,107.60628L905.05711,105.98968L904.73379,104.69639L903.27885,105.01972L901.50058,101.78651L899.399,103.07979L900.69228,104.53473L901.0156,105.66636L900.2073,106.95964L900.53062,110.03119L900.69228,111.64779L899.07568,114.23436L896.16579,114.71934L895.84247,117.62923L890.50767,120.70078L889.21439,121.18576L887.59778,119.73082L884.52623,123.28735L885.4962,126.52056L884.04125,127.81384L883.87959,132.17867L882.75631,138.43803L880.29406,137.28208L879.80907,134.21052L875.92922,133.07889L875.6059,130.33065L868.33115,106.88983L863.63257,92.250088L865.05311,92.131923L866.5669,92.541822L866.5669,89.955254L867.8752,85.458798L870.46177,80.770645L871.91672,76.729133L869.97679,74.304226L869.97679,68.322789L870.78509,67.352826L871.5934,64.604598L871.43174,63.149654L871.27007,58.29984L873.04834,53.450026L875.95823,44.5587L878.05981,40.355528L879.3531,40.355528L880.64638,40.517188L880.64638,41.648811L881.93967,43.912058L884.68789,44.5587L885.4962,43.750397L885.4962,42.780435L889.53771,39.870546L891.31597,38.092281L892.77092,38.253942L898.75235,40.678849L900.69228,41.648811L909.74527,71.555998L915.7267,71.555998L916.53501,73.495924L916.69667,78.345738L919.60655,80.608984L920.41486,80.608984L920.57652,80.124003L920.09154,78.99238L922.83976,78.830719ZM901.90801,108.97825L903.44379,107.44247L904.81791,108.49327L905.38372,110.91819L903.68628,111.80732L901.90801,108.97825ZM908.61694,103.07763L910.39521,104.93673C910.39521,104.93673,911.6885,105.01755,911.6885,104.69423C911.6885,104.37091,911.93099,102.67347,911.93099,102.67347L912.82013,101.86517L912.01182,100.08689L909.99106,100.81437L908.61694,103.07763Z",
                    	NH: "M 880.799 142.425 L 881.668 141.348 L 882.758 138.057 L 880.215 137.144 L 879.73 134.072 L 875.85 132.941 L 875.527 130.192 L 868.252 106.752 L 863.651 92.209 L 862.754 92.203 L 862.107 93.82 L 861.46 93.335 L 860.491 92.365 L 859.036 94.305 L 858.987 99.337 L 859.299 105.004 L 861.239 107.753 L 861.239 111.794 L 857.52 116.857 L 854.934 117.989 L 854.934 119.12 L 856.066 120.898 L 856.066 129.466 L 855.257 138.681 L 855.096 143.531 L 856.066 144.824 L 855.904 149.351 L 855.419 151.129 L 856.388 151.838 L 873.175 147.414 L 875.35 146.811 L 877.194 144.038 L 880.799 142.425 Z",
                    	NJ: "M 829.679 188.46 L 827.357 191.194 L 827.357 194.266 L 825.417 197.338 L 825.255 198.954 L 826.549 200.247 L 826.387 202.672 L 824.124 203.804 L 824.932 206.552 L 825.094 207.684 L 827.842 208.007 L 828.812 210.594 L 832.368 213.019 L 834.793 214.635 L 834.793 215.444 L 831.81 218.14 L 830.193 220.403 L 828.738 223.152 L 826.475 224.445 L 826.013 226.047 L 825.77 227.26 L 825.161 229.867 L 826.253 232.111 L 829.487 235.021 L 834.336 237.284 L 838.378 237.931 L 838.54 239.385 L 837.731 240.355 L 838.055 243.104 L 838.863 243.104 L 840.964 240.679 L 841.773 235.829 L 844.521 231.787 L 847.593 225.321 L 848.724 219.825 L 848.077 218.693 L 847.916 209.317 L 846.299 205.922 L 845.168 206.73 L 842.419 207.053 L 841.934 206.568 L 843.066 205.598 L 845.168 203.659 L 845.231 202.565 L 844.846 199.131 L 845.42 196.383 L 845.302 194.414 L 842.495 192.663 L 837.402 191.487 L 833.265 190.106 L 829.679 188.46 Z",
                    	NY: "M830.37944,188.7456L829.24781,187.77564L826.66123,187.61398L824.39799,185.67406L822.76738,179.54493L819.30892,179.63547L816.86521,176.92727L797.47989,181.30921L754.47811,190.0389L746.94846,191.26689L746.2103,184.79855L747.6384,183.67317L748.93168,182.54155L749.90165,180.92494L751.67991,179.79332L753.61984,178.01505L754.10482,176.39845L756.2064,173.65022L757.33803,172.68026L757.17637,171.71029L755.88308,168.63875L754.10482,168.47709L752.16489,162.33399L755.07478,160.55572L759.43961,159.10078L763.48113,157.80749L766.71434,157.32251L773.01909,157.16085L774.95902,158.45414L776.57562,158.6158L778.67721,157.32251L781.26378,156.19089L786.43691,155.70591L788.5385,153.92764L790.31676,150.69443L791.93337,148.75451L794.03495,148.75451L795.97488,147.62288L796.13654,145.35964L794.6816,143.25805L794.35828,141.80311L795.4899,139.70152L795.4899,138.24658L793.71163,138.24658L791.93337,137.43828L791.12507,136.30665L790.96341,133.72008L796.78318,128.22363L797.42982,127.41533L798.88477,124.50544L801.79466,119.97894L804.54289,116.26075L806.64447,113.83585L809.05957,112.01024L812.14093,110.7643L817.63738,109.47101L820.87059,109.63267L825.39709,108.17773L832.96228,106.10656L833.48207,111.08623L835.90699,117.55267L836.71529,122.72582L835.74533,126.60568L838.3319,131.13218L839.1402,133.23377L838.3319,136.14367L841.2418,137.43695L841.88844,137.76027L844.96,148.75321L844.42371,153.81288L843.93873,164.64415L844.74703,170.14062L845.55533,173.69716L847.01028,180.9719L847.01028,189.05494L845.87865,191.31819L847.71798,193.31098L848.51453,194.9894L846.57461,196.76767L846.89793,198.06095L848.19121,197.73763L849.64616,196.44435L851.9094,193.85778L853.04103,193.21114L854.65763,193.85778L856.92088,194.01944L864.84224,190.13959L867.75213,187.39136L869.04541,185.93642L873.24858,187.55302L869.85371,191.10955L865.97386,194.01944L858.8608,199.35423L856.27424,200.3242L850.45446,202.26412L846.41295,203.39575L845.23821,202.86282L844.99419,199.17429L845.47917,196.42605L845.31751,194.32447L842.504,192.62547L837.9775,191.6555L834.09764,190.52388L830.37944,188.7456Z",
                    	NC: "M834.98153,294.31554L837.06653,299.23289L840.62306,305.69931L843.04796,308.12422L843.6946,310.38747L841.2697,310.54913L842.078,311.19577L841.75468,315.39894L839.16811,316.69222L838.52147,318.79381L837.22819,321.7037L833.50999,323.3203L831.08509,322.99698L829.63014,322.83532L828.01354,321.54204L828.33686,322.83532L828.33686,323.80529L830.27679,323.80529L831.08509,325.09857L829.14516,331.40333L833.34833,331.40333L833.99498,333.01993L836.25822,330.75669L837.55151,330.2717L835.61158,333.82823L832.54003,338.67805L831.24675,338.67805L830.11512,338.19307L827.3669,338.83971L822.19376,341.26462L815.72734,346.59941L812.33247,351.28756L810.39255,357.75398L809.90757,360.17889L805.21941,360.66387L799.76628,362.00053L789.81987,353.798L777.21033,346.19995L774.30044,345.39164L761.69091,346.84659L757.41445,347.59674L755.79785,344.36352L752.82749,342.24682L736.3381,342.7318L729.06336,343.5401L720.01037,348.06661L713.86726,350.65317L692.68971,353.23975L693.1898,349.18542L694.96807,347.73048L697.71631,347.08383L698.36295,343.36563L702.56613,340.61741L706.44598,339.16245L710.64917,335.60592L715.014,333.50433L715.66064,330.43277L719.5405,326.55292L720.18714,326.39126C720.18714,326.39126,720.18714,327.52289,720.99545,327.52289C721.80375,327.52289,722.93538,327.84621,722.93538,327.84621L725.19863,324.28967L727.30022,323.64302L729.56346,323.96635L731.18008,320.40982L734.08997,317.82324L734.57495,315.72165L734.76245,312.07346L739.03895,312.05094L746.23754,311.19515L761.99477,308.94272L777.13081,306.85615L798.77129,302.1368L818.75461,297.87823L829.93155,295.47242L834.98153,294.31554ZM839.25199,327.52211L841.83857,325.01636L844.99095,322.42978L846.52673,321.78314L846.68839,319.76238L846.04175,313.61926L844.5868,311.27518L843.94015,309.41608L844.66763,309.17358L847.41587,314.67006L847.82002,319.11573L847.65836,322.51062L844.26348,324.04639L841.43441,326.47131L840.30279,327.68377L839.25199,327.52211Z",
                    	OH: "M735.32497,193.32832L729.23143,197.38167L725.35158,199.64492L721.95671,203.36311L717.9152,207.24296L714.68199,208.05126L711.7721,208.53624L706.27564,211.12281L704.17406,211.28447L700.77919,208.21292L695.60605,208.85957L693.01949,207.40462L690.63842,206.05379L685.74585,206.7572L675.56123,208.37381L664.35436,210.55854L665.64765,225.18882L667.42592,238.92999L670.01248,262.37079L670.5783,267.20196L674.70065,267.07294L677.12556,266.26463L680.48936,267.76777L682.55985,272.1326L687.69879,272.1155L689.59053,274.2342L691.3517,274.1689L693.89009,272.82744L696.39426,273.19894L701.81554,273.68162L703.54251,271.54894L705.88816,270.25566L707.95865,269.57481L708.60529,272.32305L710.38357,273.29301L713.85926,275.63708L716.04168,275.55626L717.3748,275.06378L717.55951,272.30225L719.14487,270.84729L719.24403,266.05457C719.24403,266.05457,720.26799,261.94551,720.26799,261.94551L721.56726,261.34423L722.88861,262.49197L723.42676,264.18899L725.14589,263.15157L725.58487,261.69082L724.46818,259.78776L724.53447,257.47333L725.28347,256.40102L727.43623,253.09454L728.48645,251.5512L730.58804,252.03618L732.85129,250.41957L735.92284,247.0247L738.69433,242.94597L739.01466,237.89046L739.49964,232.87897L739.32286,227.57209L738.36802,224.67731L738.71926,223.48753L740.52365,221.73742L738.23486,212.69009L735.32497,193.32832Z",
                    	PA: "M825.1237,224.69205L826.43212,224.42105L828.76165,223.1678L829.97353,220.68473L831.59014,218.42148L834.82335,215.34992L834.82335,214.54162L832.39844,212.92502L828.8419,210.5001L827.87194,207.91353L825.1237,207.59021L824.96204,206.45858L824.15374,203.71035L826.417,202.57873L826.57866,200.15381L825.28536,198.86052L825.44702,197.24391L827.38696,194.17236L827.38696,191.1008L830.08459,188.45492L829.16431,187.77994L826.64023,187.58703L824.34574,185.64711L822.79582,179.53105L819.29124,179.63157L816.83601,176.92824L798.74502,181.12601L755.74324,189.8557L746.85189,191.31064L746.23122,184.78925L740.86869,189.8569L739.5754,190.34188L735.37311,193.35077L738.28387,212.48822L740.76553,222.21758L744.33733,241.47907L747.60664,240.84139L759.55022,239.33892L797.47685,231.67372L812.35306,228.8504L820.65341,227.22804L820.92052,226.98951L823.02212,225.37289L825.1237,224.69205Z",
                    	RI: "M 874.07 178.895 L 870.374 163.939 L 876.644 162.094 L 878.835 164.021 L 882.141 168.342 L 884.829 172.744 L 881.83 174.369 L 880.536 174.207 L 879.405 175.985 L 876.98 177.925 L 874.07 178.895 Z",
                    	SC: "M764.94328,408.16488L763.16622,409.13438L760.57965,407.84109L759.93301,405.7395L758.63973,402.18297L756.37647,400.08137L753.7899,399.43473L752.1733,394.58492L749.42506,388.60347L745.22189,386.66353L743.12029,384.72361L741.82701,382.13704L739.72542,380.1971L737.46217,378.90382L735.19892,375.99393L732.12737,373.73069L727.60086,371.95241L727.11588,370.49747L724.69098,367.58758L724.20599,366.13262L720.81111,360.95949L717.41624,361.12115L713.37472,358.69623L712.08144,357.40295L711.75812,355.62468L712.56642,353.68476L714.82967,352.71478L714.31885,350.4257L720.08695,348.08913L729.20245,343.50013L736.97718,342.69182L753.09158,342.26934L755.72983,344.14677L757.40893,347.50499L761.71128,346.89501L774.32081,345.44005L777.2307,346.24836L789.84024,353.84642L799.94832,361.9681L794.52715,367.42644L791.94058,373.56954L791.4556,379.8743L789.839,380.6826L788.70737,383.43083L786.28247,384.07747L784.18088,387.634L781.43265,390.38223L779.16941,393.7771L777.5528,394.5854L773.99627,397.98027L771.08638,398.14193L772.05635,401.37514L767.04487,406.8716L764.94328,408.16488Z",
                    	TN: "M 696.678 318.254 L 644.785 323.266 L 629.025 325.044 L 624.404 325.557 L 620.536 325.529 L 620.315 329.63 L 612.129 329.894 L 605.178 330.54 L 597.087 330.416 L 595.673 337.489 L 593.903 342.976 L 592.823 346.226 L 591.731 349.717 L 590.978 352.356 L 587.423 355.484 L 589.934 358.299 L 590.911 360.483 L 590.619 362.987 L 692.645 353.255 L 693.049 349.3 L 694.859 347.809 L 697.694 347.06 L 698.366 343.343 L 702.464 340.638 L 706.511 339.144 L 710.595 335.573 L 715.031 333.548 L 715.552 330.481 L 719.617 326.496 L 720.167 326.382 C 720.167 326.382 720.199 327.513 721.007 327.513 C 721.815 327.513 722.947 327.868 722.947 327.868 L 725.21 324.28 L 727.28 323.633 L 729.556 323.928 L 731.154 320.396 L 734.109 317.752 L 734.531 315.813 L 734.84 312.101 L 732.693 311.902 L 730.092 313.93 L 723.098 313.959 L 704.739 316.346 L 696.678 318.254 Z",
                    	VT: "M 844.484 154.058 L 844.801 148.712 L 841.91 137.928 L 841.264 137.605 L 838.354 136.312 L 839.162 133.402 L 838.354 131.3 L 835.654 126.66 L 836.624 122.78 L 835.815 117.607 L 833.39 111.141 L 832.585 106.218 L 859.004 99.486 L 859.313 105.008 L 861.229 107.751 L 861.229 111.792 L 857.522 116.85 L 854.935 117.993 L 854.924 119.113 L 856.234 120.633 L 855.923 128.731 L 855.314 137.989 L 855.086 143.546 L 856.056 144.84 L 855.894 149.41 L 855.409 151.1 L 856.423 151.827 L 848.986 153.334 L 844.484 154.058 Z",
                    	VA: "M 703.869 316.459 L 713.918 310.992 L 713.945 308.878 L 715.625 306.512 L 725.984 295.357 L 725.696 294.851 L 723.531 293.631 L 721.854 290.048 L 717.593 286.507 L 716.91 284.275 L 714.345 282.812 L 713.475 281.169 L 713.26 276.301 L 713.183 275.904 L 715.265 275.915 L 717.31 275.001 L 717.512 272.346 L 719.133 270.863 L 719.313 265.737 L 720.277 262.007 L 721.55 261.329 L 722.86 262.401 L 723.42 264.265 L 725.098 263.208 L 725.62 261.572 L 724.491 259.902 L 724.534 257.431 L 727.732 252.701 L 728.989 251.36 L 731.044 251.75 L 733.464 250.074 L 736.498 246.842 L 738.702 242.871 L 739.221 235.289 L 739.486 231.925 L 739.556 227.582 L 738.443 224.521 L 739.122 223.171 L 740.621 221.753 L 741.542 226.466 L 744.189 241.556 L 761.115 238.946 L 761.272 239.291 L 763.282 249.141 L 763.345 249.914 L 767.432 244.814 L 767.918 244.211 L 770.348 243.672 L 771.835 242.153 L 773.548 239.648 L 775.082 240.251 L 777.916 239.897 L 782.471 236.313 L 784.398 235.89 L 785.576 236.866 L 789.224 238.755 L 792.664 241.845 L 792.947 242.376 L 796.067 243.531 L 796.213 246.65 L 801.829 247.824 L 803.936 248.946 L 805.624 251.068 L 805.058 254.641 L 803.093 257.292 L 803.183 259.28 L 803.857 261.242 L 808.63 262.413 L 813.218 262.562 L 816.349 263.503 L 818.281 263.793 L 819.073 266.975 L 822.147 267.293 L 822.991 268.504 L 822.639 273.064 L 824.019 274.287 L 823.491 276.221 L 824.706 276.942 L 824.451 278.425 L 821.724 278.305 L 821.835 279.874 L 824.118 281.435 L 824.151 282.862 L 826.056 284.643 L 826.528 287.13 L 824.044 288.495 L 825.747 290.131 L 831.228 288.302 L 835 294.363 L 776.974 307.029 L 744.227 311.455 L 739.55 312.199 L 732.669 311.861 L 730.086 313.786 L 722.893 313.994 L 703.869 316.459 Z M 831.639 266.069 L 831.495 264.122 L 837.948 261.572 L 837.178 264.79 L 834.258 268.569 L 833.84 273.155 L 834.302 276.545 L 832.474 281.523 L 830.309 283.44 L 828.839 278.799 L 829.285 273.35 L 830.872 269.167 L 831.639 266.069 Z",
};var i={};for(var s in r){i={};if(this.options.stateSpecificStyles[s]){e.extend(i,t,this.options.stateSpecificStyles[s])}else{i=t}this.stateShapes[s]=n.path(r[s]).attr(i);this.topShape=this.stateShapes[s];this.stateHitAreas[s]=n.path(r[s]).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.stateHitAreas[s].node.dataState=s}this._onClickProxy=e.proxy(this,"_onClick");this._onMouseOverProxy=e.proxy(this,"_onMouseOver"),this._onMouseOutProxy=e.proxy(this,"_onMouseOut");for(var s in this.stateHitAreas){this.stateHitAreas[s].toFront();e(this.stateHitAreas[s].node).bind("mouseout",this._onMouseOutProxy);e(this.stateHitAreas[s].node).bind("click",this._onClickProxy);e(this.stateHitAreas[s].node).bind("mouseover",this._onMouseOverProxy)}},_initCreateLabels:function(){var t=this.paper;var n=["VT","NH","MA","RI","CT","NJ","DE","MD"];var r=860;var i=220;var s=this.options.labelWidth;var o=this.options.labelHeight;var u=this.options.labelGap;var a=this.options.labelRadius;var f=s/this.scale;var l=o/this.scale;var c=(s+u)/this.scale;var h=(o+u)/this.scale*.5;var p=a/this.scale;var d=this.options.labelBackingStyles;var v=this.options.labelTextStyles;var m={};for(var g=0,y,b,w;g<n.length;++g){w=n[g];y=(g+1)%2*c+r;b=g*h+i;m={};if(this.options.stateSpecificLabelBackingStyles[w]){e.extend(m,d,this.options.stateSpecificLabelBackingStyles[w])}else{m=d}this.labelShapes[w]=t.rect(y,b,f,l,p).attr(m);m={};if(this.options.stateSpecificLabelTextStyles[w]){e.extend(m,v,this.options.stateSpecificLabelTextStyles[w])}else{e.extend(m,v)}if(m["font-size"]){m["font-size"]=parseInt(m["font-size"])/this.scale+"px"}this.labelTexts[w]=t.text(y+f/2,b+l/2,w).attr(m);this.labelHitAreas[w]=t.rect(y,b,f,l,p).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.labelHitAreas[w].node.dataState=w}for(var w in this.labelHitAreas){this.labelHitAreas[w].toFront();e(this.labelHitAreas[w].node).bind("mouseout",this._onMouseOutProxy);e(this.labelHitAreas[w].node).bind("click",this._onClickProxy);e(this.labelHitAreas[w].node).bind("mouseover",this._onMouseOverProxy)}},_getStateFromEvent:function(e){var t=e.target&&e.target.dataState||e.dataState;return this._getState(t)},_getState:function(e){var t=this.stateShapes[e];var n=this.stateHitAreas[e];var r=this.labelShapes[e];var i=this.labelTexts[e];var s=this.labelHitAreas[e];return{shape:t,hitArea:n,name:e,labelBacking:r,labelText:i,labelHitArea:s}},_onMouseOut:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseout",e,t)},_defaultMouseOutAction:function(t){var n={};if(this.options.stateSpecificStyles[t.name]){e.extend(n,this.options.stateStyles,this.options.stateSpecificStyles[t.name])}else{n=this.options.stateStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingStyles[t.name]){e.extend(n,this.options.labelBackingStyles,this.options.stateSpecificLabelBackingStyles[t.name])}else{n=this.options.labelBackingStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_onClick:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("click",e,t)},_onMouseOver:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseover",e,t)},_defaultMouseOverAction:function(t){this.bringShapeToFront(t.shape);this.paper.safari();var n={};if(this.options.stateSpecificHoverStyles[t.name]){e.extend(n,this.options.stateHoverStyles,this.options.stateSpecificHoverStyles[t.name])}else{n=this.options.stateHoverStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingHoverStyles[t.name]){e.extend(n,this.options.labelBackingHoverStyles,this.options.stateSpecificLabelBackingHoverStyles[t.name])}else{n=this.options.labelBackingHoverStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_triggerEvent:function(t,n,r){var i=r.name;var s=false;var o=e.Event("usmap"+t+i);o.originalEvent=n;if(this.options[t+"State"][i]){s=this.options[t+"State"][i](o,r)===false}if(o.isPropagationStopped()){this.element.trigger(o,[r]);s=s||o.isDefaultPrevented()}if(!o.isPropagationStopped()){var u=e.Event("usmap"+t);u.originalEvent=n;if(this.options[t]){s=this.options[t](u,r)===false||s}if(!u.isPropagationStopped()){this.element.trigger(u,[r]);s=s||u.isDefaultPrevented()}}if(!s){switch(t){case"mouseover":this._defaultMouseOverAction(r);break;case"mouseout":this._defaultMouseOutAction(r);break}}return!s},trigger:function(e,t,n){t=t.replace("usmap","");e=e.toUpperCase();var r=this._getState(e);this._triggerEvent(t,n,r)},bringShapeToFront:function(e){if(this.topShape){e.insertAfter(this.topShape)}this.topShape=e}};var c=[];s(e,"usmap",l,c)})(jQuery,document,window,Raphael)