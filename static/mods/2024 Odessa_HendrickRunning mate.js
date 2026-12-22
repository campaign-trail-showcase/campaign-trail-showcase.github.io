
// Generated mapping code
(function(e,t,n,r,i){function s(e,t,n,r){r=r instanceof Array?r:[];var i={};for(var s=0;s<r.length;s++){i[r[s]]=true}var o=function(e){this.element=e};o.prototype=n;e.fn[t]=function(){var n=arguments;var r=this;this.each(function(){var s=e(this);var u=s.data("plugin-"+t);if(!u){u=new o(s);s.data("plugin-"+t,u);if(u._init){u._init.apply(u,n)}}else if(typeof n[0]=="string"&&n[0].charAt(0)!="_"&&typeof u[n[0]]=="function"){var a=Array.prototype.slice.call(n,1);var f=u[n[0]].apply(u,a);if(n[0]in i){r=f}}});return r}}var o=370,u=215,a=10;var f={stateStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},stateHoverStyles:{fill:"#33c",stroke:"#000",scale:[1.1,1.1]},stateHoverAnimation:500,stateSpecificStyles:{},stateSpecificHoverStyles:{},click:null,mouseover:null,mouseout:null,clickState:{},mouseoverState:{},mouseoutState:{},showLabels:true,labelWidth:20,labelHeight:15,labelGap:6,labelRadius:3,labelBackingStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},labelBackingHoverStyles:{fill:"#33c",stroke:"#000"},stateSpecificLabelBackingStyles:{},stateSpecificLabelBackingHoverStyles:{},labelTextStyles:{fill:"#fff",stroke:"none","font-weight":300,"stroke-width":0,"font-size":"10px"},labelTextHoverStyles:{},stateSpecificLabelTextStyles:{},stateSpecificLabelTextHoverStyles:{}};var l={_init:function(t){this.options={};e.extend(this.options,f,t);var n=this.element.width();var i=this.element.height();var s=this.element.width()/o;var l=this.element.height()/u;this.scale=Math.min(s,l);this.labelAreaWidth=Math.ceil(a/this.scale);var c=o+Math.max(0,this.labelAreaWidth-a);this.paper=r(this.element.get(0),c,u);this.paper.setSize(n,i);this.paper.setViewBox(13, 0, 400, 382, true);this.stateHitAreas={};this.stateShapes={};this.topShape=null;this._initCreateStates();this.labelShapes={};this.labelTexts={};this.labelHitAreas={};if(this.options.showLabels){this._initCreateLabels()}},_initCreateStates:function(){var t=this.options.stateStyles;var n=this.paper;var r={D4:"M 97,23 L 107,20 L 122,20 L 135,28 L 160,55 L 185,82 L 207,102 L 191,111 L 187,114 L 195,143 L 202,165 L 154,179 L 147,154 L 154,151 L 147,125 L 165,119 L 154,82 L 144,85 L 141,77 L 111,86 L 97,23 Z M 91,112 L 105,108 L 109,119 L 94,123 Z", D2:"M 250,32 L 254,30 L 266,46 L 281,41 L 283,46 L 297,42 L 301,49 L 325,41 L 336,75 L 357,52 L 359,54 L 328,89 L 341,98 L 355,93 L 363,99 L 375,97 L 383,110 L 386,120 L 368,128 L 360,136 L 347,139 L 336,158 L 323,163 L 335,180 L 344,175 L 352,188 L 362,182 L 364,185 L 368,183 L 372,189 L 363,195 L 373,210 L 356,220 L 340,194 L 327,203 L 319,192 L 315,182 L 304,188 L 298,195 L 274,205 L 256,214 L 243,193 L 235,197 L 222,175 L 214,178 L 210,164 L 202,165 L 195,143 L 187,114 L 207,102 L 222,115 L 227,134 L 243,128 L 255,123 L 266,119 L 277,114 L 289,111 L 295,103 L 277,85 L 271,68 L 262,53 L 250,32 Z", D3:"M 134,157 L 147,154 L 154,179 L 202,165 L 210,164 L 214,178 L 222,175 L 235,197 L 209,204 L 171,216 L 183,234 L 160,241 L 147,248 L 138,233 L 124,237 L 120,224 L 131,220 L 128,210 L 118,213 L 111,186 L 139,178 L 134,157 Z", D5:"M 103,205 L 116,202 L 118,213 L 128,210 L 131,220 L 120,224 L 124,237 L 138,233 L 147,248 L 160,241 L 166,267 L 172,291 L 177,311 L 162,316 L 158,311 L 141,316 L 143,322 L 124,328 L 126,334 L 98,341 L 97,322 L 73,328 L 62,337 L 54,342 L 62,354 L 44,361 L 39,346 L 51,341 L 57,333 L 71,323 L 96,317 L 95,310 L 80,313 L 75,294 L 62,292 L 42,286 L 43,283 L 64,288 L 76,289 L 76,281 L 94,276 L 91,264 L 101,261 L 95,235 L 87,223 L 103,218 L 103,205 Z", D1:"M 171,216 L 209,204 L 235,197 L 243,193 L 256,214 L 274,205 L 298,195 L 304,188 L 307,199 L 315,204 L 301,215 L 288,225 L 276,236 L 263,245 L 245,259 L 228,274 L 217,282 L 222,294 L 235,291 L 240,308 L 247,306 L 253,341 L 221,349 L 215,321 L 210,322 L 205,301 L 194,304 L 185,333 L 179,347 L 176,346 L 182,329 L 190,305 L 177,311 L 172,291 L 166,267 L 160,241 L 183,234 L 171,216 Z"};var i={};for(var s in r){i={};if(this.options.stateSpecificStyles[s]){e.extend(i,t,this.options.stateSpecificStyles[s])}else{i=t}this.stateShapes[s]=n.path(r[s]).attr(i);this.topShape=this.stateShapes[s];this.stateHitAreas[s]=n.path(r[s]).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.stateHitAreas[s].node.dataState=s}this._onClickProxy=e.proxy(this,"_onClick");this._onMouseOverProxy=e.proxy(this,"_onMouseOver"),this._onMouseOutProxy=e.proxy(this,"_onMouseOut");for(var s in this.stateHitAreas){this.stateHitAreas[s].toFront();e(this.stateHitAreas[s].node).bind("mouseout",this._onMouseOutProxy);e(this.stateHitAreas[s].node).bind("click",this._onClickProxy);e(this.stateHitAreas[s].node).bind("mouseover",this._onMouseOverProxy)}},_initCreateLabels:function(){var t=this.paper;var n=[];var r=860;var i=220;var s=this.options.labelWidth;var o=this.options.labelHeight;var u=this.options.labelGap;var a=this.options.labelRadius;var f=s/this.scale;var l=o/this.scale;var c=(s+u)/this.scale;var h=(o+u)/this.scale*.5;var p=a/this.scale;var d=this.options.labelBackingStyles;var v=this.options.labelTextStyles;var m={};for(var g=0,y,b,w;g<n.length;++g){w=n[g];y=(g+1)%2*c+r;b=g*h+i;m={};if(this.options.stateSpecificLabelBackingStyles[w]){e.extend(m,d,this.options.stateSpecificLabelBackingStyles[w])}else{m=d}this.labelShapes[w]=t.rect(y,b,f,l,p).attr(m);m={};if(this.options.stateSpecificLabelTextStyles[w]){e.extend(m,v,this.options.stateSpecificLabelTextStyles[w])}else{e.extend(m,v)}if(m["font-size"]){m["font-size"]=parseInt(m["font-size"])/this.scale+"px"}this.labelTexts[w]=t.text(y+f/2,b+l/2,w).attr(m);this.labelHitAreas[w]=t.rect(y,b,f,l,p).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.labelHitAreas[w].node.dataState=w}for(var w in this.labelHitAreas){this.labelHitAreas[w].toFront();e(this.labelHitAreas[w].node).bind("mouseout",this._onMouseOutProxy);e(this.labelHitAreas[w].node).bind("click",this._onClickProxy);e(this.labelHitAreas[w].node).bind("mouseover",this._onMouseOverProxy)}},_getStateFromEvent:function(e){var t=e.target&&e.target.dataState||e.dataState;return this._getState(t)},_getState:function(e){var t=this.stateShapes[e];var n=this.stateHitAreas[e];var r=this.labelShapes[e];var i=this.labelTexts[e];var s=this.labelHitAreas[e];return{shape:t,hitArea:n,name:e,labelBacking:r,labelText:i,labelHitArea:s}},_onMouseOut:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseout",e,t)},_defaultMouseOutAction:function(t){var n={};if(this.options.stateSpecificStyles[t.name]){e.extend(n,this.options.stateStyles,this.options.stateSpecificStyles[t.name])}else{n=this.options.stateStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingStyles[t.name]){e.extend(n,this.options.labelBackingStyles,this.options.stateSpecificLabelBackingStyles[t.name])}else{n=this.options.labelBackingStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_onClick:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("click",e,t)},_onMouseOver:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseover",e,t)},_defaultMouseOverAction:function(t){this.bringShapeToFront(t.shape);this.paper.safari();var n={};if(this.options.stateSpecificHoverStyles[t.name]){e.extend(n,this.options.stateHoverStyles,this.options.stateSpecificHoverStyles[t.name])}else{n=this.options.stateHoverStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingHoverStyles[t.name]){e.extend(n,this.options.labelBackingHoverStyles,this.options.stateSpecificLabelBackingHoverStyles[t.name])}else{n=this.options.labelBackingHoverStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_triggerEvent:function(t,n,r){var i=r.name;var s=false;var o=e.Event("usmap"+t+i);o.originalEvent=n;if(this.options[t+"State"][i]){s=this.options[t+"State"][i](o,r)===false}if(o.isPropagationStopped()){this.element.trigger(o,[r]);s=s||o.isDefaultPrevented()}if(!o.isPropagationStopped()){var u=e.Event("usmap"+t);u.originalEvent=n;if(this.options[t]){s=this.options[t](u,r)===false||s}if(!u.isPropagationStopped()){this.element.trigger(u,[r]);s=s||u.isDefaultPrevented()}}if(!s){switch(t){case"mouseover":this._defaultMouseOverAction(r);break;case"mouseout":this._defaultMouseOutAction(r);break}}return!s},trigger:function(e,t,n){t=t.replace("usmap","");e=e.toUpperCase();var r=this._getState(e);this._triggerEvent(t,n,r)},bringShapeToFront:function(e){if(this.topShape){e.insertAfter(this.topShape)}this.topShape=e}};var c=[];s(e,"usmap",l,c)})(jQuery,document,window,Raphael)

campaignTrail_temp.questions_json = [
    {
        "model": "campaign_trail.question",
        "pk": 1218,
        "fields": {
            "priority": 8,
            "description": "You are beginning your campaign against Mayor Javier Joven. What are your plans if you get into office?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1219,
        "fields": {
            "priority": 11,
            "description": "Odessans are still furious over the massive 48-hour outage that left 165,000 without water. How do you plan to address this issue?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1221,
        "fields": {
            "priority": 9,
            "description": "People who work in finances in Odessa, Texas have been concerned over the fact Odessa failed to report on mandatory annual audits. How do you plan to address this issue as mayor of Odessa?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1220,
        "fields": {
            "priority": 10,
            "description": "Following the firing of several longtime city officials and the severance payouts that came with them, Mayor Javier Joven and his council majority hired former Republican Party executive John Beckmeyer as City Manager despite his lack of municipal management experience. How will you address this turnover at City Hall?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1213,
        "fields": {
            "priority": 8,
            "description": "Mayor Joven and his council allies, named the Squad, have passed laws such as the anti-abortion law, calling it a \"sanctuary for the unborn,\" and a trans bathroom law which would allow private citizens to sue if they find a trans person using a bathroom that's not their assigned gender. How do you plan to tackle these issues?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1217,
        "fields": {
            "priority": 7,
            "description": "Mayor Joven has gone and accused you of running on a \"progressive platform\" that threatens Odessa’s conservative values, with his allies even attacking the local church your family attends. How will you respond to this event?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1215,
        "fields": {
            "priority": 6,
            "description": "Across Odessa, Texas, locals are angry with the water problems plaguing this city and the nationwide news coverage for things such as the trans law and the abortion law. How do you plan to address this as mayor?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1212,
        "fields": {
            "priority": 10,
            "description": "Clips from your hour-long Basin PBS and CBS7 mayoral debate are being shown around Odessa after Mayor Joven pressed you over skipping the Texas Pastoral Alliance survey, blamed your \"establishment friends\" for city problems, and, in response to the trash issue, stated that GPS-tracked trash trucks prove garbage is getting picked up.",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1211,
        "fields": {
            "priority": 10,
            "description": "Local Odessans who are against Javier Joven have accused Mayor Joven’s council majority of violating the Texas Open Meetings Act by making key decisions behind closed doors and abruptly adding major items to council agendas. How will you respond to this issue?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1214,
        "fields": {
            "priority": 10,
            "description": "Odessa’s business community wants someone new after Javier Joven's term as mayor to replace him. How will you do this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1222,
        "fields": {
            "priority": 6,
            "description": "As early voting gets underway, reporters and local voters are still bringing up the Texas Attorney General’s ruling that revealed Mayor Joven secretly texted Odessa Police Chief Mike Gerke to report a political critic’s pickup truck—and then had City Hall try to shield his name as a \"confidential informant.\" What is your reaction to this incident?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1223,
        "fields": {
            "priority": 5,
            "description": "Election Day in Odessa is near, and how do you feel about your odds of winning this election?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 41457,
        "fields": {
            "priority": 8,
            "description": "You are running for reelection as Mayor of Odessa after four years of missed audits and social issues. How do you plan to start your campaign?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 41640,
        "fields": {
            "priority": 11,
            "description": "Voters across Odessa are still angry over the 48-hour citywide water outage, and your opposition, Cal Hendrick, is blaming your administration for the incident. How do you plan to respond to this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 41822,
        "fields": {
            "priority": 10,
            "description": "People are attacking your council majority for firing veteran city administrators, paying out major severance packages, and hiring former Texas GOP executive director John Beckmeyer as City Manager. How do you plan to counter this accusation?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 42015,
        "fields": {
            "priority": 9,
            "description": "Cal Hendrick is attacking City Hall over overdue annual financial audits and Odessa’s recent reducing of the bond rating. How will you respond to this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 42194,
        "fields": {
            "priority": 8,
            "description": "Cal Hendrick and local critics are attacking your council majority for passing Odessa's Sanctuary City for the Unborn ordinance and transgender restroom ban because it focused on smaller things than the bigger things. How do you plan to respond to this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 42311,
        "fields": {
            "priority": 7,
            "description": "You and your allies have been telling conservative voters across Odessa that Cal Hendrick is running on a progressive platform, just acting like a conservative to gain votes. How will you respond to this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 42495,
        "fields": {
            "priority": 6,
            "description": "People across Odessa are angry with the crumbling residential streets, missed alley trash pickups, and broken-down sanitation trucks caused by your city council. How do you plan to address these issues?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 42678,
        "fields": {
            "priority": 10,
            "description": "Clips from your hour-long Permian Basin mayoral debate are being shown across Odessa as Cal criticized you and your city council on the missed audits and you refusing to implement parts of the 2019 master plan law. How do you plan to respond to this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 42913,
        "fields": {
            "priority": 10,
            "description": "People are accusing you and your council majority of violating the Texas Open Meetings Act by making decisions behind closed doors and adding major items to council agendas without public knowledge. How will you address this claim?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 43094,
        "fields": {
            "priority": 10,
            "description": "Even though the election is almost here, people are still focused on the oil and gas business and how both candidates will treat it. How will you address this?",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 43377,
        "fields": {
            "priority": 6,
            "description": "As the election gets closer and closer, people are still bringing up the Ken Paxton Texas Attorney General ruling releasing text messages about a political critic's truck that you sent to the police chief.",
            "likelihood": 1
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 43557,
        "fields": {
            "priority": 5,
            "description": "Election Day in Odessa is near, and how do you feel about your odds of winning this election?",
            "likelihood": 1
        }
    }
]

campaignTrail_temp.answers_json = [
    {
        "model": "campaign_trail.answer",
        "pk": 6042,
        "fields": {
            "question": 1211,
            "description": "When I am mayor, we will post all council agendas and supporting documents well in advance to comply with the Texas Open Meetings Act."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6043,
        "fields": {
            "question": 1211,
            "description": "Public affairs that will affect Odessans when I become mayor will become public knowledge, and we will comply with the Texas Open Meetings Act. But private intelligence will remain with the city council."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6044,
        "fields": {
            "question": 1211,
            "description": "Executive sessions are legal under Texas law to protect the city during contract talks and personnel matters, so I will not change anything about how the city does things."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6046,
        "fields": {
            "question": 1212,
            "description": "I will keep running clips of Joven claiming Odessa’s trash is getting picked up while dumpsters overfilled and Mr. Javier declined to implement parts of the 2019 Odessa master plan bill."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6047,
        "fields": {
            "question": 1212,
            "description": "I will state that Joven spent the entire debate being unable to answer and dodging my responses to his answers, and still has not addressed the fact he declined to implement parts of the 2019 Odessa master plan bill."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6048,
        "fields": {
            "question": 1212,
            "description": "I will release an online explanation of why I declined the Texas Pastoral Alliance questionnaire to answer Javier's question as to why I didn't fill out the form."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6050,
        "fields": {
            "question": 1213,
            "description": "I am a lifelong West Texas conservative, and these ordinances distract from real big issues, which led to our city falling behind on annual audits and suspended our bond rating."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6054,
        "fields": {
            "question": 1214,
            "description": "I will streamline city permitting and inspections so Odessa small businesses and energy companies can continue to power this economy."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6055,
        "fields": {
            "question": 1214,
            "description": "As a longtime Odessa attorney, I know what it takes to meet a payroll and balance a budget, and I assure you I will get every financial problem sorted out legally under the city council."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6056,
        "fields": {
            "question": 1214,
            "description": "I will not push out major changes quickly; instead, I will cooperate with out-of-state corporations to slowly put those changes into law here in Odessa."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6057,
        "fields": {
            "question": 1215,
            "description": "I will launch a street-paving schedule and replace broken-down sanitation trucks with allocated money from the city council."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6058,
        "fields": {
            "question": 1215,
            "description": "I will create a public online tracker so Odessa residents can report potholes or missed dumpsters so they can be fixed."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6059,
        "fields": {
            "question": 1215,
            "description": "Heavy Permian Basin oilfield truck traffic is a bigger problem than neighborhood roads, so I will commit to traffic across the city and then neighborhood roads."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6064,
        "fields": {
            "question": 1217,
            "description": "I am a lifelong West Texas conservative, oil-and-gas attorney, and cattle rancher, and the races in this city are nonpartisan."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6066,
        "fields": {
            "question": 1217,
            "description": "Under Mayor Joven, city spending jumped 20 percent while property taxes and utility fees went up, and he failed to report mandatory audits."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6067,
        "fields": {
            "question": 1217,
            "description": "I will spend the rest of my campaign defending my church’s theology, explaining why I am not a progressive, and countering his claims about my character."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6068,
        "fields": {
            "question": 1218,
            "description": "My plan is to fix the aging, rusting water pipes, pick up the trash that is lying on the ground, and restore our financial rating."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6069,
        "fields": {
            "question": 1218,
            "description": "Javier Joven's time as Odessa mayor has been a total and utter failure, with audits and culture-war baiting taking place over real problems."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6070,
        "fields": {
            "question": 1218,
            "description": "As a longtime Odessa attorney and rancher, I will instate financial budgeting so general Odessans will know how to spend and save their money."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6071,
        "fields": {
            "question": 1219,
            "description": "My plan to address this issue is to launch a plan to fix the failing and replace the old Odessa transmission lines with new ones to prevent something as disastrous as that from ever happening again."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6072,
        "fields": {
            "question": 1219,
            "description": "Eh, water breaks are common in Odessa, and we just had one 2 years ago, so it isn't something to be all that worried about."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6073,
        "fields": {
            "question": 1219,
            "description": "Javier Joven willingly mistreated our city by failing financial audit checks and enacting laws that do not benefit the local community in Odessa."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6075,
        "fields": {
            "question": 1220,
            "description": "I will address this at City Hall by creating a merit-based system where you only get hired based off of how qualified you are in the field."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6076,
        "fields": {
            "question": 1220,
            "description": "I will stop the costly severance buyouts entirely and hire a financial agency to monitor missed audits and financial overspending."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6077,
        "fields": {
            "question": 1220,
            "description": "John Beckmeyer has good credentials, with him being the executive of the Republican Party of Texas, and he already got hired, so I think it is best that we just move on and focus on other issues."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6079,
        "fields": {
            "question": 1221,
            "description": "To address the issue immediately as I become mayor, I will clear up the missing audits and hire a financial committee to monitor every annual audit to comply with Texas law."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6080,
        "fields": {
            "question": 1221,
            "description": "These financial problems started with Joven’s incompetent council. Firstly, I will bring back people who are skilled in finances to monitor when we are supposed to do the mandatory audits so Odessa doesn't fall behind on audits again."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6081,
        "fields": {
            "question": 1221,
            "description": "Odessa has a truckload of money coming in because of the oil and gas industry, so the financial audits are not anything big enough to make a fuss about."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6082,
        "fields": {
            "question": 1222,
            "description": "I will mention it one time as an example of City Hall using taxpayer money to fight issues that do not affect day-to-day Odessans and go back to campaigning on my major issues."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6083,
        "fields": {
            "question": 1222,
            "description": "When I am mayor, City Hall will follow the Texas Public Information Act from day one and close up the loopholes which allowed Javier Joven and his city council to do this."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6084,
        "fields": {
            "question": 1222,
            "description": "I will announce as soon as I become mayor that we are opening investigations into Javier Joven because of this scandal and make it the main thing in the first few days of my mayorship."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6086,
        "fields": {
            "question": 1223,
            "description": "I feel confident that we will pull through and win the 2024 Odessa, Texas mayoral election."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 6087,
        "fields": {
            "question": 1223,
            "description": "Although the election is near, I will not lift my foot off the gas pedal, and I will continue to spread the word of Javier's shortcomings as mayor of this city."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41433,
        "fields": {
            "question": 1213,
            "description": "Texas state law already covers these issues, so I, as mayor, will strictly focus on the aging water pipes and issues that affect Odessa citizens."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41435,
        "fields": {
            "question": 1213,
            "description": "I will make repealing Odessa’s local sanctuary city and restroom ordinances my very first action during my first few days as mayor."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41458,
        "fields": {
            "question": 41457,
            "description": "I will continue off of my first term and push for conservative values, abortion control, and women's safety regardless of what the establishment says about me."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41518,
        "fields": {
            "question": 41457,
            "description": "I will remind Odessa voters that our economy is booming and that we were able to install conservative values across Odessa and strengthen our oil and gas communities that build our city."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41579,
        "fields": {
            "question": 41457,
            "description": "I will focus my campaign on the city council firings and explaining why they were the right choice, and attack Cal on his own record."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41641,
        "fields": {
            "question": 41640,
            "description": "Odessa’s water lines were neglected by the people who are currently helping Cal's campaign, so him blaming me for the problems that are happening is mistaken."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41702,
        "fields": {
            "question": 41640,
            "description": "Cal's statement is a blatant lie, and we acted as fast as was possible to bring in emergency crews and restore water pressure, which restored water access to all of the city."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41762,
        "fields": {
            "question": 41640,
            "description": "Aging pipes in extreme West Texas heat are an unavoidable reality for this city, and voters should not blame the current council for mechanical failures."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41823,
        "fields": {
            "question": 41822,
            "description": "I still stand by picking John Beckmeyer because he was executive director of the Texas GOP, which gives him Republican experience."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41887,
        "fields": {
            "question": 41822,
            "description": "The firing of the old city council was very needed to continue serving Odessans, and we were not stopped by the transition of the council."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 41951,
        "fields": {
            "question": 41822,
            "description": "Those severance payouts were required under Texas law by old contracts written before I took office, so the opposition's anger towards me is mistaken. They should be blaming the previous councils instead of me."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42016,
        "fields": {
            "question": 42015,
            "description": "We brought in outside auditors to fix the audit problems that were happening under the previous council, and I have to ask Cal: why are you ignoring this fact?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42076,
        "fields": {
            "question": 42015,
            "description": "Odessa’s oil and gas industry is remaining strong, and we do not need to do any more work towards the economy since we still have money to allocate and use."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42135,
        "fields": {
            "question": 42015,
            "description": "S&P’s rating suspension is only a slight delay that I have sorted out with them to get fixed."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42195,
        "fields": {
            "question": 42194,
            "description": "I still stand by my previous stances on abortion, trans people, and conservative values."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42306,
        "fields": {
            "question": 42194,
            "description": "What I actually did was focus on the smaller issues that harm our everyday Odessans and focus on bigger issues like our roads and water."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42308,
        "fields": {
            "question": 42194,
            "description": "Those ordinances were passed 2 years ago; I will focus on the current issues that affect our city today for my campaign."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42312,
        "fields": {
            "question": 42311,
            "description": "The people who are supporting Cal Hendrick's campaign are the same people who were against my council and were against the ordinances I put in place."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42373,
        "fields": {
            "question": 42311,
            "description": "Cal Hendrick refused to take the Texas Pastoral Alliance quiz, which I feel like we need to know where he really stands on the political scale."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42434,
        "fields": {
            "question": 42311,
            "description": "I will, as a part of my campaign, continue to attack Cal Hendrick's non-participation in the Texas Alliance quiz to find out where he politically stands."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42496,
        "fields": {
            "question": 42495,
            "description": "I will, in response to these issues, create a public street-paving schedule and replace broken-down sanitation trucks."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42557,
        "fields": {
            "question": 42495,
            "description": "Our city council was able to fix these issues as soon as they came up, and after the 48-hour water outage, we fixed the problem so it could never happen again."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42618,
        "fields": {
            "question": 42495,
            "description": "The road system in Odessa, Texas needs more focus than the water and trash since oil tankers power our economy, so I will not comment on this."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42679,
        "fields": {
            "question": 42678,
            "description": "When that debate happened, I was able to defend the ordinances passed during my tenure as mayor and explain my conservative values and why I refused to implement parts of the 2019 master plan."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42793,
        "fields": {
            "question": 42678,
            "description": "The 2019 master plan was not implemented because it didn't have a clear financial plan or explain how the city council would enforce it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42853,
        "fields": {
            "question": 42678,
            "description": "During the debate, I did excellently, and I defended myself and my city council."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42914,
        "fields": {
            "question": 42913,
            "description": "During my time as mayor, every decision was made in the public eye, and only private matters were kept inside the council."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 42974,
        "fields": {
            "question": 42913,
            "description": "The complaints about how I did business are from the same people funding Cal's campaign, so I do not see it as an issue that should be discussed in this election."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43034,
        "fields": {
            "question": 42913,
            "description": "These private sessions are allowed under Texas law and are standard practice here in Odessa, so I will not change how the city conducts its meetings."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43095,
        "fields": {
            "question": 43094,
            "description": "We were able to keep Odessa's oil and gas business strong with us rebounding from the pandemic, so the oil and gas business is completely fine and in our hands."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43206,
        "fields": {
            "question": 43094,
            "description": "We have been able to simplify the oil and gas business for everyone in this great city of Odessa."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43266,
        "fields": {
            "question": 43094,
            "description": "We have been able to maintain our oil and gas economy in Odessa, and anyone who doesn't like it can leave this city."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43378,
        "fields": {
            "question": 43377,
            "description": "I also reported the text messages to law enforcement for investigation, and we got other things to do as a part of our campaign than worry about text messages."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43439,
        "fields": {
            "question": 43377,
            "description": "The city council a hundred percent followed Texas law, so this will not be addressed further in my campaign."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43498,
        "fields": {
            "question": 43377,
            "description": "The text messages are lies; nothing was proven about it in a courtroom or by law."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43558,
        "fields": {
            "question": 43557,
            "description": "I feel confident that we will pull through and win the 2024 Odessa, Texas mayoral election."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 43617,
        "fields": {
            "question": 43557,
            "description": "Although the election is close, I will not stop here. I will continue to campaign on oil and gas to pull through in this election."
        }
    }
]

campaignTrail_temp.states_json = [
    {
        "model": "campaign_trail.state",
        "pk": 43686,
        "fields": {
            "name": "District 4 - North/Northwest",
            "abbr": "D4",
            "electoral_votes": 0,
            "popular_votes": 6500,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 21
        },
        "d": "M 97,23 L 107,20 L 122,20 L 135,28 L 160,55 L 185,82 L 207,102 L 191,111 L 187,114 L 195,143 L 202,165 L 154,179 L 147,154 L 154,151 L 147,125 L 165,119 L 154,82 L 144,85 L 141,77 L 111,86 L 97,23 Z M 91,112 L 105,108 L 109,119 L 94,123 Z"
    },
    {
        "model": "campaign_trail.state",
        "pk": 43696,
        "fields": {
            "name": "District 2 - Northeast/Parks Bell",
            "abbr": "D2",
            "electoral_votes": 0,
            "popular_votes": 8177,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 21
        },
        "d": "M 250,32 L 254,30 L 266,46 L 281,41 L 283,46 L 297,42 L 301,49 L 325,41 L 336,75 L 357,52 L 359,54 L 328,89 L 341,98 L 355,93 L 363,99 L 375,97 L 383,110 L 386,120 L 368,128 L 360,136 L 347,139 L 336,158 L 323,163 L 335,180 L 344,175 L 352,188 L 362,182 L 364,185 L 368,183 L 372,189 L 363,195 L 373,210 L 356,220 L 340,194 L 327,203 L 319,192 L 315,182 L 304,188 L 298,195 L 274,205 L 256,214 L 243,193 L 235,197 L 222,175 L 214,178 L 210,164 L 202,165 L 195,143 L 187,114 L 207,102 L 222,115 L 227,134 L 243,128 L 255,123 L 266,119 L 277,114 L 289,111 L 295,103 L 277,85 L 271,68 L 262,53 L 250,32 Z"
    },
    {
        "model": "campaign_trail.state",
        "pk": 43706,
        "fields": {
            "name": "District 3 - Central/Central-West",
            "abbr": "D3",
            "electoral_votes": 0,
            "popular_votes": 5850,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 21
        },
        "d": "M 134,157 L 147,154 L 154,179 L 202,165 L 210,164 L 214,178 L 222,175 L 235,197 L 209,204 L 171,216 L 183,234 L 160,241 L 147,248 L 138,233 L 124,237 L 120,224 L 131,220 L 128,210 L 118,213 L 111,186 L 139,178 L 134,157 Z"
    },
    {
        "model": "campaign_trail.state",
        "pk": 43716,
        "fields": {
            "name": "District 5 - West/Southwest",
            "abbr": "D5",
            "electoral_votes": 0,
            "popular_votes": 5400,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 21
        },
        "d": "M 103,205 L 116,202 L 118,213 L 128,210 L 131,220 L 120,224 L 124,237 L 138,233 L 147,248 L 160,241 L 166,267 L 172,291 L 177,311 L 162,316 L 158,311 L 141,316 L 143,322 L 124,328 L 126,334 L 98,341 L 97,322 L 73,328 L 62,337 L 54,342 L 62,354 L 44,361 L 39,346 L 51,341 L 57,333 L 71,323 L 96,317 L 95,310 L 80,313 L 75,294 L 62,292 L 42,286 L 43,283 L 64,288 L 76,289 L 76,281 L 94,276 L 91,264 L 101,261 L 95,235 L 87,223 L 103,218 L 103,205 Z"
    },
    {
        "model": "campaign_trail.state",
        "pk": 43726,
        "fields": {
            "name": "District 1 - Southside/Downtown",
            "abbr": "D1",
            "electoral_votes": 0,
            "popular_votes": 4725,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 21
        },
        "d": "M 171,216 L 209,204 L 235,197 L 243,193 L 256,214 L 274,205 L 298,195 L 304,188 L 307,199 L 315,204 L 301,215 L 288,225 L 276,236 L 263,245 L 245,259 L 228,274 L 217,282 L 222,294 L 235,291 L 240,308 L 247,306 L 253,341 L 221,349 L 215,321 L 210,322 L 205,301 L 194,304 L 185,333 L 179,347 L 176,346 L 182,329 L 190,305 L 177,311 L 172,291 L 166,267 L 160,241 L 183,234 L 171,216 Z"
    }
]

campaignTrail_temp.issues_json = [
    {
        "model": "campaign_trail.issue",
        "pk": 110,
        "fields": {
            "name": "Infrastructure",
            "description": 0,
            "stance_1": "Greatly Limit",
            "stance_desc_1": 0,
            "stance_2": "Limit",
            "stance_desc_2": 0,
            "stance_3": "Slightly Limit",
            "stance_desc_3": 0,
            "stance_4": "Neutral",
            "stance_desc_4": 0,
            "stance_5": "Slightly Expand",
            "stance_desc_5": 0,
            "stance_6": "Expand",
            "stance_desc_6": 0,
            "stance_7": "Greatly Expand",
            "stance_desc_7": 0,
            "election": 21
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 111,
        "fields": {
            "name": "Economy",
            "description": 0,
            "stance_1": "Very Hands-Off",
            "stance_desc_1": 0,
            "stance_2": "Hands-Off",
            "stance_desc_2": 0,
            "stance_3": "Leans Hands-Off",
            "stance_desc_3": 0,
            "stance_4": "Neutral",
            "stance_desc_4": 0,
            "stance_5": "Leans Active",
            "stance_desc_5": 0,
            "stance_6": "Active",
            "stance_desc_6": 0,
            "stance_7": "Very Active",
            "stance_desc_7": 0,
            "election": 21
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 112,
        "fields": {
            "name": "Finances",
            "description": 0,
            "stance_1": "Greatly Loosen",
            "stance_desc_1": 0,
            "stance_2": "Loosen",
            "stance_desc_2": 0,
            "stance_3": "Slightly Loosen",
            "stance_desc_3": 0,
            "stance_4": "Neutral",
            "stance_desc_4": 0,
            "stance_5": "Slightly Tighten",
            "stance_desc_5": 0,
            "stance_6": "Tighten",
            "stance_desc_6": 0,
            "stance_7": "Greatly Tighten",
            "stance_desc_7": 0,
            "election": 21
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 113,
        "fields": {
            "name": "Transparency",
            "description": 0,
            "stance_1": "Very Limited",
            "stance_desc_1": 0,
            "stance_2": "Limited",
            "stance_desc_2": 0,
            "stance_3": "Leans Limited",
            "stance_desc_3": 0,
            "stance_4": "Moderate",
            "stance_desc_4": 0,
            "stance_5": "Leans Open",
            "stance_desc_5": 0,
            "stance_6": "Open",
            "stance_desc_6": 0,
            "stance_7": "Very Open",
            "stance_desc_7": 0,
            "election": 21
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 114,
        "fields": {
            "name": "Social Ordinances",
            "description": 0,
            "stance_1": "Strongly Support",
            "stance_desc_1": 0,
            "stance_2": "Support",
            "stance_desc_2": 0,
            "stance_3": "Leans Support",
            "stance_desc_3": 0,
            "stance_4": "Neutral",
            "stance_desc_4": 0,
            "stance_5": "Leans Oppose",
            "stance_desc_5": 0,
            "stance_6": "Oppose",
            "stance_desc_6": 0,
            "stance_7": "Strongly Oppose",
            "stance_desc_7": 0,
            "election": 21
        }
    }
]

campaignTrail_temp.state_issue_score_json = [
    { "model": "campaign_trail.state_issue_score", "pk": 43691, "fields": { "state": 43686, "issue": 110, "state_issue_score": 0.15, "weight": 1.6 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43692, "fields": { "state": 43686, "issue": 111, "state_issue_score": 0.10, "weight": 1.4 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43693, "fields": { "state": 43686, "issue": 112, "state_issue_score": 0.20, "weight": 1.5 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43694, "fields": { "state": 43686, "issue": 113, "state_issue_score": 0.10, "weight": 1.3 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43695, "fields": { "state": 43686, "issue": 114, "state_issue_score": -0.20, "weight": 1.2 } },

    { "model": "campaign_trail.state_issue_score", "pk": 43701, "fields": { "state": 43696, "issue": 110, "state_issue_score": 0.30, "weight": 1.5 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43702, "fields": { "state": 43696, "issue": 111, "state_issue_score": 0.35, "weight": 1.8 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43703, "fields": { "state": 43696, "issue": 112, "state_issue_score": 0.45, "weight": 1.9 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43704, "fields": { "state": 43696, "issue": 113, "state_issue_score": 0.25, "weight": 1.5 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43705, "fields": { "state": 43696, "issue": 114, "state_issue_score": 0.15, "weight": 1.2 } },

    { "model": "campaign_trail.state_issue_score", "pk": 43711, "fields": { "state": 43706, "issue": 110, "state_issue_score": 0.25, "weight": 1.9 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43712, "fields": { "state": 43706, "issue": 111, "state_issue_score": 0.00, "weight": 1.1 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43713, "fields": { "state": 43706, "issue": 112, "state_issue_score": 0.10, "weight": 1.4 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43714, "fields": { "state": 43706, "issue": 113, "state_issue_score": 0.10, "weight": 1.4 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43715, "fields": { "state": 43706, "issue": 114, "state_issue_score": -0.30, "weight": 1.4 } },

    { "model": "campaign_trail.state_issue_score", "pk": 43721, "fields": { "state": 43716, "issue": 110, "state_issue_score": -0.05, "weight": 1.5 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43722, "fields": { "state": 43716, "issue": 111, "state_issue_score": -0.25, "weight": 1.7 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43723, "fields": { "state": 43716, "issue": 112, "state_issue_score": -0.10, "weight": 1.2 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43724, "fields": { "state": 43716, "issue": 113, "state_issue_score": -0.15, "weight": 1.3 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43725, "fields": { "state": 43716, "issue": 114, "state_issue_score": -0.50, "weight": 1.8 } },

    { "model": "campaign_trail.state_issue_score", "pk": 43731, "fields": { "state": 43726, "issue": 110, "state_issue_score": 0.35, "weight": 2.0 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43732, "fields": { "state": 43726, "issue": 111, "state_issue_score": 0.05, "weight": 1.2 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43733, "fields": { "state": 43726, "issue": 112, "state_issue_score": 0.10, "weight": 1.2 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43734, "fields": { "state": 43726, "issue": 113, "state_issue_score": 0.15, "weight": 1.4 } },
    { "model": "campaign_trail.state_issue_score", "pk": 43735, "fields": { "state": 43726, "issue": 114, "state_issue_score": -0.25, "weight": 1.3 } }
]

campaignTrail_temp.candidate_issue_score_json = [
    { "model": "campaign_trail.candidate_issue_score", "pk": 1100, "fields": { "candidate": 300, "issue": 110, "issue_score": 0.55 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1101, "fields": { "candidate": 300, "issue": 111, "issue_score": 0.45 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1102, "fields": { "candidate": 300, "issue": 112, "issue_score": 0.50 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1103, "fields": { "candidate": 300, "issue": 113, "issue_score": 0.40 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1104, "fields": { "candidate": 300, "issue": 114, "issue_score": 0.55 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1105, "fields": { "candidate": 301, "issue": 110, "issue_score": -0.45 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1106, "fields": { "candidate": 301, "issue": 111, "issue_score": -0.25 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1107, "fields": { "candidate": 301, "issue": 112, "issue_score": -0.40 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1108, "fields": { "candidate": 301, "issue": 113, "issue_score": -0.35 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1109, "fields": { "candidate": 301, "issue": 114, "issue_score": -0.70 } }
]

campaignTrail_temp.running_mate_issue_score_json = [
    { "model": "campaign_trail.candidate_issue_score", "pk": 1120, "fields": { "candidate": 50002, "issue": 110, "issue_score": 0.55 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1121, "fields": { "candidate": 50002, "issue": 111, "issue_score": 0.45 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1122, "fields": { "candidate": 50002, "issue": 112, "issue_score": 0.50 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1123, "fields": { "candidate": 50002, "issue": 113, "issue_score": 0.40 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1124, "fields": { "candidate": 50002, "issue": 114, "issue_score": 0.55 } },

    { "model": "campaign_trail.candidate_issue_score", "pk": 1125, "fields": { "candidate": 50003, "issue": 110, "issue_score": -0.45 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1126, "fields": { "candidate": 50003, "issue": 111, "issue_score": -0.25 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1127, "fields": { "candidate": 50003, "issue": 112, "issue_score": -0.40 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1128, "fields": { "candidate": 50003, "issue": 113, "issue_score": -0.35 } },
    { "model": "campaign_trail.candidate_issue_score", "pk": 1129, "fields": { "candidate": 50003, "issue": 114, "issue_score": -0.70 } }
];

campaignTrail_temp.candidate_state_multiplier_json = [
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43687,
        "fields": {
            "candidate": 300,
            "state": 43686,
            "state_multiplier": 1.06
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43688,
        "fields": {
            "candidate": 301,
            "state": 43686,
            "state_multiplier": 0.94
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43689,
        "fields": {
            "candidate": 302,
            "state": 43686,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43690,
        "fields": {
            "candidate": 303,
            "state": 43686,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43697,
        "fields": {
            "candidate": 300,
            "state": 43696,
            "state_multiplier": 1.08
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43698,
        "fields": {
            "candidate": 301,
            "state": 43696,
            "state_multiplier": 0.92
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43699,
        "fields": {
            "candidate": 302,
            "state": 43696,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43700,
        "fields": {
            "candidate": 303,
            "state": 43696,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43707,
        "fields": {
            "candidate": 300,
            "state": 43706,
            "state_multiplier": 1.05
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43708,
        "fields": {
            "candidate": 301,
            "state": 43706,
            "state_multiplier": 0.95
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43709,
        "fields": {
            "candidate": 302,
            "state": 43706,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43710,
        "fields": {
            "candidate": 303,
            "state": 43706,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43717,
        "fields": {
            "candidate": 300,
            "state": 43716,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43718,
        "fields": {
            "candidate": 301,
            "state": 43716,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43719,
        "fields": {
            "candidate": 302,
            "state": 43716,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43720,
        "fields": {
            "candidate": 303,
            "state": 43716,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43727,
        "fields": {
            "candidate": 300,
            "state": 43726,
            "state_multiplier": 0.98
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43728,
        "fields": {
            "candidate": 301,
            "state": 43726,
            "state_multiplier": 1.02
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43729,
        "fields": {
            "candidate": 302,
            "state": 43726,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 43730,
        "fields": {
            "candidate": 303,
            "state": 43726,
            "state_multiplier": 0
        }
    }
]

campaignTrail_temp.answer_score_global_json = [
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4024,
        "fields": {
            "answer": 6042,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.026
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4026,
        "fields": {
            "answer": 6046,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4027,
        "fields": {
            "answer": 6047,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4028,
        "fields": {
            "answer": 6048,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4030,
        "fields": {
            "answer": 6050,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.016
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4033,
        "fields": {
            "answer": 6054,
            "candidate": 300,
            "affected_candidate": 301,
            "global_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4034,
        "fields": {
            "answer": 6056,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4035,
        "fields": {
            "answer": 6057,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.016
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4036,
        "fields": {
            "answer": 6059,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4039,
        "fields": {
            "answer": 6064,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.018
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4040,
        "fields": {
            "answer": 6066,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4041,
        "fields": {
            "answer": 6067,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4042,
        "fields": {
            "answer": 6068,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4043,
        "fields": {
            "answer": 6070,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4045,
        "fields": {
            "answer": 6075,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4046,
        "fields": {
            "answer": 6077,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4048,
        "fields": {
            "answer": 6079,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.018
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4049,
        "fields": {
            "answer": 6082,
            "candidate": 300,
            "affected_candidate": 301,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4050,
        "fields": {
            "answer": 6083,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41421,
        "fields": {
            "answer": 6069,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41424,
        "fields": {
            "answer": 6071,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41429,
        "fields": {
            "answer": 6076,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41432,
        "fields": {
            "answer": 6081,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41437,
        "fields": {
            "answer": 41435,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.014
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41442,
        "fields": {
            "answer": 6058,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41447,
        "fields": {
            "answer": 6043,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41449,
        "fields": {
            "answer": 6044,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41451,
        "fields": {
            "answer": 6055,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41454,
        "fields": {
            "answer": 6084,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41455,
        "fields": {
            "answer": 6086,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41456,
        "fields": {
            "answer": 6087,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.009
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41460,
        "fields": {
            "answer": 41458,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41520,
        "fields": {
            "answer": 41518,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41581,
        "fields": {
            "answer": 41579,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41643,
        "fields": {
            "answer": 41641,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41825,
        "fields": {
            "answer": 41823,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41889,
        "fields": {
            "answer": 41887,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 41953,
        "fields": {
            "answer": 41951,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42018,
        "fields": {
            "answer": 42016,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42137,
        "fields": {
            "answer": 42135,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42197,
        "fields": {
            "answer": 42195,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42310,
        "fields": {
            "answer": 42308,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42314,
        "fields": {
            "answer": 42312,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42375,
        "fields": {
            "answer": 42373,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42436,
        "fields": {
            "answer": 42434,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42498,
        "fields": {
            "answer": 42496,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42559,
        "fields": {
            "answer": 42557,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42620,
        "fields": {
            "answer": 42618,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42682,
        "fields": {
            "answer": 42679,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42795,
        "fields": {
            "answer": 42793,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42855,
        "fields": {
            "answer": 42853,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42916,
        "fields": {
            "answer": 42914,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 42976,
        "fields": {
            "answer": 42974,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43036,
        "fields": {
            "answer": 43034,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43097,
        "fields": {
            "answer": 43095,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43208,
        "fields": {
            "answer": 43206,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43268,
        "fields": {
            "answer": 43266,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43380,
        "fields": {
            "answer": 43378,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43441,
        "fields": {
            "answer": 43439,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43500,
        "fields": {
            "answer": 43498,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43560,
        "fields": {
            "answer": 43558,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43619,
        "fields": {
            "answer": 43617,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43677,
        "fields": {
            "answer": 41702,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43678,
        "fields": {
            "answer": 41762,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43679,
        "fields": {
            "answer": 42076,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43680,
        "fields": {
            "answer": 42306,
            "candidate": 301,
            "affected_candidate": 301,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43682,
        "fields": {
            "answer": 6072,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43683,
        "fields": {
            "answer": 6073,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43684,
        "fields": {
            "answer": 6080,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.009
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 43685,
        "fields": {
            "answer": 41433,
            "candidate": 300,
            "affected_candidate": 300,
            "global_multiplier": 0.01
        }
    }
]

campaignTrail_temp.answer_score_issue_json = [
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3061,
        "fields": {
            "answer": 6042,
            "issue": 113,
            "issue_score": 0.3971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3062,
        "fields": {
            "answer": 6043,
            "issue": 113,
            "issue_score": 0.2971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3063,
        "fields": {
            "answer": 6044,
            "issue": 113,
            "issue_score": 0.2471,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3065,
        "fields": {
            "answer": 6046,
            "issue": 111,
            "issue_score": 0.3894,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3066,
        "fields": {
            "answer": 6046,
            "issue": 113,
            "issue_score": 0.4971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3067,
        "fields": {
            "answer": 6046,
            "issue": 114,
            "issue_score": 0.6356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3068,
        "fields": {
            "answer": 6047,
            "issue": 113,
            "issue_score": 0.2971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3069,
        "fields": {
            "answer": 6048,
            "issue": 113,
            "issue_score": 0.2971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3071,
        "fields": {
            "answer": 6050,
            "issue": 114,
            "issue_score": 0.7856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3075,
        "fields": {
            "answer": 6054,
            "issue": 114,
            "issue_score": 0.6856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3076,
        "fields": {
            "answer": 6055,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3077,
        "fields": {
            "answer": 6056,
            "issue": 114,
            "issue_score": 0.3356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3078,
        "fields": {
            "answer": 6057,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3079,
        "fields": {
            "answer": 6057,
            "issue": 114,
            "issue_score": 0.6856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3080,
        "fields": {
            "answer": 6058,
            "issue": 110,
            "issue_score": 0.4356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3081,
        "fields": {
            "answer": 6058,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3082,
        "fields": {
            "answer": 6059,
            "issue": 114,
            "issue_score": 0.3856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3087,
        "fields": {
            "answer": 6064,
            "issue": 113,
            "issue_score": 0.3971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3088,
        "fields": {
            "answer": 6064,
            "issue": 114,
            "issue_score": 0.6356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3090,
        "fields": {
            "answer": 6066,
            "issue": 113,
            "issue_score": 0.2471,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3091,
        "fields": {
            "answer": 6066,
            "issue": 114,
            "issue_score": 0.3856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3092,
        "fields": {
            "answer": 6067,
            "issue": 113,
            "issue_score": 0.1471,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3093,
        "fields": {
            "answer": 6067,
            "issue": 114,
            "issue_score": 0.3356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3094,
        "fields": {
            "answer": 6068,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3095,
        "fields": {
            "answer": 6069,
            "issue": 110,
            "issue_score": 0.4356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3096,
        "fields": {
            "answer": 6069,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3097,
        "fields": {
            "answer": 6070,
            "issue": 110,
            "issue_score": 0.3356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3098,
        "fields": {
            "answer": 6070,
            "issue": 114,
            "issue_score": 0.3856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3099,
        "fields": {
            "answer": 6071,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3100,
        "fields": {
            "answer": 6071,
            "issue": 114,
            "issue_score": 0.6856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3101,
        "fields": {
            "answer": 6072,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3102,
        "fields": {
            "answer": 6072,
            "issue": 114,
            "issue_score": 0.6356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3103,
        "fields": {
            "answer": 6073,
            "issue": 110,
            "issue_score": 0.4356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3104,
        "fields": {
            "answer": 6073,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3107,
        "fields": {
            "answer": 6075,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3108,
        "fields": {
            "answer": 6075,
            "issue": 111,
            "issue_score": 0.5894,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3109,
        "fields": {
            "answer": 6075,
            "issue": 112,
            "issue_score": 0.4087,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3110,
        "fields": {
            "answer": 6075,
            "issue": 113,
            "issue_score": 0.3971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3111,
        "fields": {
            "answer": 6075,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3112,
        "fields": {
            "answer": 6076,
            "issue": 110,
            "issue_score": 0.4,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3113,
        "fields": {
            "answer": 6076,
            "issue": 111,
            "issue_score": 0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3114,
        "fields": {
            "answer": 6076,
            "issue": 112,
            "issue_score": 0.3,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3115,
        "fields": {
            "answer": 6076,
            "issue": 113,
            "issue_score": 0.3,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3116,
        "fields": {
            "answer": 6076,
            "issue": 114,
            "issue_score": 0.48,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3117,
        "fields": {
            "answer": 6077,
            "issue": 110,
            "issue_score": 0.45,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3118,
        "fields": {
            "answer": 6077,
            "issue": 111,
            "issue_score": 0.45,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3119,
        "fields": {
            "answer": 6077,
            "issue": 112,
            "issue_score": 0.32,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3120,
        "fields": {
            "answer": 6077,
            "issue": 113,
            "issue_score": 0.31,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3121,
        "fields": {
            "answer": 6077,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3127,
        "fields": {
            "answer": 6079,
            "issue": 112,
            "issue_score": 0.4087,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3128,
        "fields": {
            "answer": 6080,
            "issue": 112,
            "issue_score": 0.3587,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3129,
        "fields": {
            "answer": 6082,
            "issue": 110,
            "issue_score": 0.4856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 3130,
        "fields": {
            "answer": 6082,
            "issue": 114,
            "issue_score": 0.4856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41461,
        "fields": {
            "answer": 41458,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41521,
        "fields": {
            "answer": 41518,
            "issue": 110,
            "issue_score": 0.4356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41522,
        "fields": {
            "answer": 41518,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41582,
        "fields": {
            "answer": 41579,
            "issue": 110,
            "issue_score": 0.3356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41583,
        "fields": {
            "answer": 41579,
            "issue": 114,
            "issue_score": 0.3856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41644,
        "fields": {
            "answer": 41641,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41645,
        "fields": {
            "answer": 41641,
            "issue": 114,
            "issue_score": 0.6856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41704,
        "fields": {
            "answer": 41702,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41705,
        "fields": {
            "answer": 41702,
            "issue": 114,
            "issue_score": 0.6356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41764,
        "fields": {
            "answer": 41762,
            "issue": 110,
            "issue_score": 0.4356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41765,
        "fields": {
            "answer": 41762,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41826,
        "fields": {
            "answer": 41823,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41827,
        "fields": {
            "answer": 41823,
            "issue": 111,
            "issue_score": 0.5894,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41828,
        "fields": {
            "answer": 41823,
            "issue": 112,
            "issue_score": 0.4087,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41829,
        "fields": {
            "answer": 41823,
            "issue": 113,
            "issue_score": 0.3971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41830,
        "fields": {
            "answer": 41823,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41890,
        "fields": {
            "answer": 41887,
            "issue": 110,
            "issue_score": 0.4,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41891,
        "fields": {
            "answer": 41887,
            "issue": 111,
            "issue_score": 0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41892,
        "fields": {
            "answer": 41887,
            "issue": 112,
            "issue_score": 0.3,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41893,
        "fields": {
            "answer": 41887,
            "issue": 113,
            "issue_score": 0.3,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41894,
        "fields": {
            "answer": 41887,
            "issue": 114,
            "issue_score": 0.48,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41954,
        "fields": {
            "answer": 41951,
            "issue": 110,
            "issue_score": 0.45,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41955,
        "fields": {
            "answer": 41951,
            "issue": 111,
            "issue_score": 0.45,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41956,
        "fields": {
            "answer": 41951,
            "issue": 112,
            "issue_score": 0.32,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41957,
        "fields": {
            "answer": 41951,
            "issue": 113,
            "issue_score": 0.31,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 41958,
        "fields": {
            "answer": 41951,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42019,
        "fields": {
            "answer": 42016,
            "issue": 112,
            "issue_score": 0.4087,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42078,
        "fields": {
            "answer": 42076,
            "issue": 112,
            "issue_score": 0.3587,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42198,
        "fields": {
            "answer": 42195,
            "issue": 114,
            "issue_score": 0.7856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42315,
        "fields": {
            "answer": 42312,
            "issue": 113,
            "issue_score": 0.3971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42316,
        "fields": {
            "answer": 42312,
            "issue": 114,
            "issue_score": 0.6356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42376,
        "fields": {
            "answer": 42373,
            "issue": 113,
            "issue_score": 0.2471,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42377,
        "fields": {
            "answer": 42373,
            "issue": 114,
            "issue_score": 0.3856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42437,
        "fields": {
            "answer": 42434,
            "issue": 113,
            "issue_score": 0.1471,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42438,
        "fields": {
            "answer": 42434,
            "issue": 114,
            "issue_score": 0.3356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42499,
        "fields": {
            "answer": 42496,
            "issue": 110,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42500,
        "fields": {
            "answer": 42496,
            "issue": 114,
            "issue_score": 0.6856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42560,
        "fields": {
            "answer": 42557,
            "issue": 110,
            "issue_score": 0.4356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42561,
        "fields": {
            "answer": 42557,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42621,
        "fields": {
            "answer": 42618,
            "issue": 114,
            "issue_score": 0.3856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42683,
        "fields": {
            "answer": 42679,
            "issue": 111,
            "issue_score": 0.3894,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42684,
        "fields": {
            "answer": 42679,
            "issue": 113,
            "issue_score": 0.4971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42685,
        "fields": {
            "answer": 42679,
            "issue": 114,
            "issue_score": 0.6356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42796,
        "fields": {
            "answer": 42793,
            "issue": 113,
            "issue_score": 0.2971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42856,
        "fields": {
            "answer": 42853,
            "issue": 113,
            "issue_score": 0.2971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42917,
        "fields": {
            "answer": 42914,
            "issue": 113,
            "issue_score": 0.3971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 42977,
        "fields": {
            "answer": 42974,
            "issue": 113,
            "issue_score": 0.2971,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 43037,
        "fields": {
            "answer": 43034,
            "issue": 113,
            "issue_score": 0.2471,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 43098,
        "fields": {
            "answer": 43095,
            "issue": 114,
            "issue_score": 0.6856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 43209,
        "fields": {
            "answer": 43206,
            "issue": 114,
            "issue_score": 0.5356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 43269,
        "fields": {
            "answer": 43266,
            "issue": 114,
            "issue_score": 0.3356,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 43381,
        "fields": {
            "answer": 43378,
            "issue": 110,
            "issue_score": 0.4856,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 43382,
        "fields": {
            "answer": 43378,
            "issue": 114,
            "issue_score": 0.4856,
            "issue_importance": 1
        }
    }
]

campaignTrail_temp.answer_score_state_json = []

campaignTrail_temp.answer_feedback_json = [
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3035,
        "fields": {
            "answer": 6042,
            "candidate": 300,
            "answer_feedback": "Pretty traditional response to an issue like this."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3037,
        "fields": {
            "answer": 6046,
            "candidate": 300,
            "answer_feedback": "This is a solid response that directly calls out Javier and actually addresses what the problem is."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3038,
        "fields": {
            "answer": 6048,
            "candidate": 300,
            "answer_feedback": "People are shocked and wondering why you didn't address Joven's claims right here and instead opted for writing it all out."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3040,
        "fields": {
            "answer": 6050,
            "candidate": 300,
            "answer_feedback": "People love that you are directly calling out the failures of Joven, but some wonder why you didn't explain how those issues will be fixed under you."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3042,
        "fields": {
            "answer": 6054,
            "candidate": 300,
            "answer_feedback": "People mostly respond positively to this."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3044,
        "fields": {
            "answer": 6058,
            "candidate": 300,
            "answer_feedback": "It is good that you at least have a plan for what to do, but people are asking what if the online system breaks or has an outage?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3045,
        "fields": {
            "answer": 6070,
            "candidate": 300,
            "answer_feedback": "This is a good, inspiring statement—not anything too out of the ordinary for Odessa, Texas politicians."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3048,
        "fields": {
            "answer": 6075,
            "candidate": 300,
            "answer_feedback": "This isn't a wild statement to make, but some voters are still wondering how you will restore professional order to Odessa, Texas."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3050,
        "fields": {
            "answer": 6077,
            "candidate": 300,
            "answer_feedback": "To many people, this statement seems confusing and out of line with your previous statements."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3052,
        "fields": {
            "answer": 6079,
            "candidate": 300,
            "answer_feedback": "This is also a good response, with a trend of having plans of what you will do."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3053,
        "fields": {
            "answer": 6082,
            "candidate": 300,
            "answer_feedback": "Many of your core supporters are encouraging of your statement, but wanted you to focus a bit more on the text message incident."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3054,
        "fields": {
            "answer": 6084,
            "candidate": 300,
            "answer_feedback": "People are wondering why you didn't specify what would happen specifically in Odessa."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3056,
        "fields": {
            "answer": 6086,
            "candidate": 300,
            "answer_feedback": "Pretty inoffensive statement, but a few people are asking why you didn't do a little more campaigning for the final days."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3057,
        "fields": {
            "answer": 6087,
            "candidate": 300,
            "answer_feedback": "Pretty solid statement; nothing wrong with it."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41422,
        "fields": {
            "answer": 6069,
            "candidate": 300,
            "answer_feedback": "Coming out swinging on Joven's overdue audits and culture-war distractions fires up your core supporters, though a few undecided voters in Odessa wonder if you're more focused on mudslinging than outlining how you'll actually fix the water pipes."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41423,
        "fields": {
            "answer": 6071,
            "candidate": 300,
            "answer_feedback": "This is a pretty well-structured answer that actually addresses how you plan to fix the water problems."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41425,
        "fields": {
            "answer": 6072,
            "candidate": 300,
            "answer_feedback": "What??? The pipe problems are a very important part of Odessan life, and you are trivializing the issue."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41426,
        "fields": {
            "answer": 6073,
            "candidate": 300,
            "answer_feedback": "This is a good message, but some undecided voters question how you are going to do this."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41427,
        "fields": {
            "answer": 6068,
            "candidate": 300,
            "answer_feedback": "This is a good message to fire up your base, but focus more on the specifics for next time."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41428,
        "fields": {
            "answer": 6076,
            "candidate": 300,
            "answer_feedback": "This is a well-put-together statement that actually has a cohesive plan on how you plan to do things when you get elected."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41430,
        "fields": {
            "answer": 6080,
            "candidate": 300,
            "answer_feedback": "You have a good idea for how to fix it, but what exact steps will you take to fix it?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41431,
        "fields": {
            "answer": 6081,
            "candidate": 300,
            "answer_feedback": "Treating one of the biggest failures of Joven's city council like it's nothing is not the best thing to do, Cal."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41434,
        "fields": {
            "answer": 41433,
            "candidate": 300,
            "answer_feedback": "This is what you have been saying before."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41436,
        "fields": {
            "answer": 41435,
            "candidate": 300,
            "answer_feedback": "You do know that Texas law already outlaws abortion statewide?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41438,
        "fields": {
            "answer": 6064,
            "candidate": 300,
            "answer_feedback": "This is a well-structured, cohesive response that directly attacks Javier's claim while responding and highlighting his other failures."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41439,
        "fields": {
            "answer": 6066,
            "candidate": 300,
            "answer_feedback": "This is also what you have been saying."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41440,
        "fields": {
            "answer": 6067,
            "candidate": 300,
            "answer_feedback": "People are shocked and confused by the massive shift in campaign tone, and some are even voting for Javier."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41441,
        "fields": {
            "answer": 6057,
            "candidate": 300,
            "answer_feedback": "People react mostly positively to your response, praising that it had a plan for what you were going to do."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41443,
        "fields": {
            "answer": 6059,
            "candidate": 300,
            "answer_feedback": "Although this has a step 1 and 2, some Odessans feel like this is dismissing their complaints for a second thing to do."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41445,
        "fields": {
            "answer": 6047,
            "candidate": 300,
            "answer_feedback": "This is a decent response, but locals are wondering why you didn't push harder on Javier's record or go into specifics."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41446,
        "fields": {
            "answer": 6043,
            "candidate": 300,
            "answer_feedback": "People like the concept of what you are saying, but are worrying about how it will be enforced."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41448,
        "fields": {
            "answer": 6044,
            "candidate": 300,
            "answer_feedback": "This isn't necessarily a bad response, but people are hoping you would push harder on this topic."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41450,
        "fields": {
            "answer": 6055,
            "candidate": 300,
            "answer_feedback": "Cal, we know this; the locals want to know how you plan to do this specifically."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41452,
        "fields": {
            "answer": 6056,
            "candidate": 300,
            "answer_feedback": "Local Odessans are confused by the sudden flip-flop on your position on this issue."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41453,
        "fields": {
            "answer": 6083,
            "candidate": 300,
            "answer_feedback": "Nothing outwardly bad about this statement."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41459,
        "fields": {
            "answer": 41458,
            "candidate": 301,
            "answer_feedback": "This message does great at firing your far-right base up."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41519,
        "fields": {
            "answer": 41518,
            "candidate": 301,
            "answer_feedback": "This does spark some excitement in your voters, but saying this considering Odessa has been behind in audits is questionable."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41580,
        "fields": {
            "answer": 41579,
            "candidate": 301,
            "answer_feedback": "People are confused at why you are focusing on the firings, which were a big part of the complaints towards the council, instead of the other bigger issues."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41642,
        "fields": {
            "answer": 41641,
            "candidate": 301,
            "answer_feedback": "This does spark some hope for you, but some are asking why you didn't answer the question in a more direct way."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41703,
        "fields": {
            "answer": 41702,
            "candidate": 301,
            "answer_feedback": "Mr. Javier Joven, this contradicts official records from the city."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41763,
        "fields": {
            "answer": 41762,
            "candidate": 301,
            "answer_feedback": "This answer heavily divides your voter base, and some are even shifting to voting for Cal."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41824,
        "fields": {
            "answer": 41823,
            "candidate": 301,
            "answer_feedback": "This is an inoffensive statement, but some people are wondering why you didn't push harder against Cal Hendrick's arguments."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41888,
        "fields": {
            "answer": 41887,
            "candidate": 301,
            "answer_feedback": "This statement's looked at somewhat positively, but some are wondering why you aren't specifying how your leadership team is doing these things."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 41952,
        "fields": {
            "answer": 41951,
            "candidate": 301,
            "answer_feedback": "Mr. Javier, please specify what you mean by this statement."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42017,
        "fields": {
            "answer": 42016,
            "candidate": 301,
            "answer_feedback": "This is a mostly fine statement; not really that many problems with it."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42077,
        "fields": {
            "answer": 42076,
            "candidate": 301,
            "answer_feedback": "What a wonderful dodge of the question, Javier. How do you plan to fix the failed audits specifically?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42136,
        "fields": {
            "answer": 42135,
            "candidate": 301,
            "answer_feedback": "Javier, explain in depth how the S&P suspension is a \"paperwork delay.\""
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42196,
        "fields": {
            "answer": 42195,
            "candidate": 301,
            "answer_feedback": "This response is able to fire up the evangelicals in Odessa, Texas, but still, will this be able to flip the election to your side?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42307,
        "fields": {
            "answer": 42306,
            "candidate": 301,
            "answer_feedback": "Mr. Javier, it is well documented that you neglected the roads and failed to do financial audits, and the pipes during your term as mayor had well-documented problems."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42309,
        "fields": {
            "answer": 42308,
            "candidate": 301,
            "answer_feedback": "This may benefit your campaign later on, but right now it's not clear if it will."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42313,
        "fields": {
            "answer": 42312,
            "candidate": 301,
            "answer_feedback": "This is overall a fine response, but some are wondering why you didn't elaborate a bit more on this statement."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42374,
        "fields": {
            "answer": 42373,
            "candidate": 301,
            "answer_feedback": "People overall are mixed on this statement, with some agreeing with it and some questioning the lack of proof that was provided for the claim."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42497,
        "fields": {
            "answer": 42496,
            "candidate": 301,
            "answer_feedback": "People react mostly positively to your response, praising that it had a plan for what you were going to do."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42558,
        "fields": {
            "answer": 42557,
            "candidate": 301,
            "answer_feedback": "It is good that you at least are offering a counterargument, but some are saying why didn't you elaborate a bit more."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42619,
        "fields": {
            "answer": 42618,
            "candidate": 301,
            "answer_feedback": "Although this is true, some Odessans say that you could have done a bit more on this statement, some even calling it a \"gaffe.\""
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42680,
        "fields": {
            "answer": 42679,
            "candidate": 301,
            "answer_feedback": "This is a solid response that directly calls out Javier and actually addresses what the problem is."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42794,
        "fields": {
            "answer": 42793,
            "candidate": 301,
            "answer_feedback": "This is widely looked at by Odessans as a fine statement, but some wonder why you did not address the rest of Cal's statements."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42854,
        "fields": {
            "answer": 42853,
            "candidate": 301,
            "answer_feedback": "People are shocked on why you didn't go more in depth or address any of Cal's claims and just declared victory."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42915,
        "fields": {
            "answer": 42914,
            "candidate": 301,
            "answer_feedback": "Pretty traditional response to an issue like this."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 42975,
        "fields": {
            "answer": 42974,
            "candidate": 301,
            "answer_feedback": "People like how you call out Cal, but some are wondering how this statement will benefit you later on in the mayoral race."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43035,
        "fields": {
            "answer": 43034,
            "candidate": 301,
            "answer_feedback": "People are shocked that you doubled down on this, and some are even voting for Cal."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43096,
        "fields": {
            "answer": 43095,
            "candidate": 301,
            "answer_feedback": "People mostly respond positively to this."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43207,
        "fields": {
            "answer": 43206,
            "candidate": 301,
            "answer_feedback": "OK."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43267,
        "fields": {
            "answer": 43266,
            "candidate": 301,
            "answer_feedback": "Local Odessans are confused by the sudden flip-flop on your position on this issue."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43379,
        "fields": {
            "answer": 43378,
            "candidate": 301,
            "answer_feedback": "Many of your core supporters are encouraging of your statement, but wanted you to focus a bit more on the text message incident."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43440,
        "fields": {
            "answer": 43439,
            "candidate": 301,
            "answer_feedback": "Nothing outwardly bad about this statement."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43499,
        "fields": {
            "answer": 43498,
            "candidate": 301,
            "answer_feedback": "Some people are confused on why you didn't go more directly on the statement and instead called it a \"lie.\""
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43559,
        "fields": {
            "answer": 43558,
            "candidate": 301,
            "answer_feedback": "Pretty inoffensive statement, but a few people are asking why you didn't do a little more campaigning for the final days."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43618,
        "fields": {
            "answer": 43617,
            "candidate": 301,
            "answer_feedback": "Pretty solid statement; nothing wrong with it."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 43681,
        "fields": {
            "answer": 42434,
            "candidate": 301,
            "answer_feedback": "People are overall bewildered and confused on why you personally attacked Cal instead of focusing on other issues."
        }
    }
]


campaignTrail_temp.jet_data = [{
    "mapping_enabled": true,
    "mapping_data": {
        "mapSvg": "",
        "x": 925,
        "y": 925,
        "dx": 0,
        "dy": 0
    }
}
]

// identify the selected candidate (300 = Hendrick, 301 = Joven)
const selectedCandidateId = Number(campaignTrail_temp.candidate_id) === 301 ? 301 : 300;
const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const candidateSetup = {
    300: {
        firstName: "Cal",
        lastName: "Hendrick",
        imageUrl: "https://i.imgur.com/FycacYb.jpeg",
        questionPks: [1218, 1219, 1221, 1220, 1213, 1217, 1215, 1212, 1211, 1214, 1222, 1223],
        signBgColor: "#ffea00",
        signBorderColor: "#5c4f1d",
        signTextColor: "#1b1912"
    },
    301: {
        firstName: "Javier",
        lastName: "Joven",
        imageUrl: "https://i.imgur.com/19BHdvx.jpeg",
        questionPks: [41457, 41640, 41822, 42015, 42194, 42311, 42495, 42678, 42913, 43094, 43377, 43557],
        signBgColor: "#bb00ff",
        signBorderColor: "#f6e39b",
        signTextColor: "#ffffff"
    }
};

const active = candidateSetup[selectedCandidateId];

// set banner/sign names and portraits
campaignTrail_temp.candidate_first_name = active.firstName;
campaignTrail_temp.candidate_last_name = active.lastName;
campaignTrail_temp.candidate_image_url = active.imageUrl;

campaignTrail_temp.running_mate_first_name = "";
campaignTrail_temp.running_mate_last_name = "";
campaignTrail_temp.running_mate_image_url = transparentPixel;

// change stuff
const existingStyle = document.getElementById("modStyles");
if (existingStyle) existingStyle.remove();

const style = document.createElement("style");
style.id = "modStyles";
style.textContent = `
    #running_mate_pic,
    img#running_mate_pic {
        display: none !important;
    }

    #candidate_pic {
        width: 13em;
        object-fit: cover;
        object-position: center -15px;
    }
	
	#progress_bar { margin: 0; }

    /* lock buttons to bottom */
    .inner_window_question {
        position: relative !important;
        padding-bottom: 62px !important;
        box-sizing: border-box !important;
    }

    .inner_window_question p:has(#answer_select_button),
    .inner_window_question p:has(#view_electoral_map),
    .inner_window_question div:has(> #answer_select_button),
    .inner_window_question div:has(> #view_electoral_map) {
        position: absolute !important;
        bottom: 14px !important;
        left: 0 !important;
        right: 0 !important;
        margin: 0 !important;
        text-align: center !important;
    }

    #answer_select_button,
    #view_electoral_map {
        padding: 4px 12px;
        margin: 0 4px;
        cursor: pointer;
    }

    #answer_select_button {
        background-color: #9c4a1a;
        color: #ffffff;
        border: 1px solid #5c4f1d;
    }

    #answer_select_button:hover {
        background-color: #7d3b14;
    }

    /* match boxes to candidates */
    .inner_window_sign_display {
        background-color: #fbf9f2 !important;
        border: 2px solid #c9a227 !important;
        justify-content: space-evenly !important;
        padding: 12px !important;
        box-sizing: border-box !important;
    }

    #campaign_sign {
        background-color: ${active.signBgColor} !important;
        border: 4px solid ${active.signBorderColor} !important;
        color: ${active.signTextColor} !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: center !important;
        align-items: center !important;
        padding: 6px 16px !important;
        box-sizing: border-box !important;
    }

    #campaign_sign p {
        color: ${active.signTextColor} !important;
        margin: 0 !important;
    }

    #campaign_sign p:nth-of-type(2) {
        display: none !important;
    }
`;
document.head.appendChild(style);

// filter questions, answers, and feedback to only the chosen candidate
campaignTrail_temp.questions_json = active.questionPks
    .map(pk => campaignTrail_temp.questions_json.find(q => q.pk === pk))
    .filter(Boolean);

campaignTrail_temp.answers_json = campaignTrail_temp.answers_json.filter(a =>
    active.questionPks.includes(a.fields.question)
);

campaignTrail_temp.answer_feedback_json = campaignTrail_temp.answer_feedback_json.filter(f =>
    Number(f.fields.candidate) === selectedCandidateId
);