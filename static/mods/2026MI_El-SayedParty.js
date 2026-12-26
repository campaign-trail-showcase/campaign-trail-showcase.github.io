
// Generated mapping code
(function(e,t,n,r,i){function s(e,t,n,r){r=r instanceof Array?r:[];var i={};for(var s=0;s<r.length;s++){i[r[s]]=true}var o=function(e){this.element=e};o.prototype=n;e.fn[t]=function(){var n=arguments;var r=this;this.each(function(){var s=e(this);var u=s.data("plugin-"+t);if(!u){u=new o(s);s.data("plugin-"+t,u);if(u._init){u._init.apply(u,n)}}else if(typeof n[0]=="string"&&n[0].charAt(0)!="_"&&typeof u[n[0]]=="function"){var a=Array.prototype.slice.call(n,1);var f=u[n[0]].apply(u,a);if(n[0]in i){r=f}}});return r}}var o=370,u=215,a=10;var f={stateStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},stateHoverStyles:{fill:"#33c",stroke:"#000",scale:[1.1,1.1]},stateSpecificStyles:{},stateSpecificHoverStyles:{},click:null,mouseover:null,mouseout:null,clickState:{},mouseoverState:{},mouseoutState:{},showLabels:true,labelWidth:20,labelHeight:15,labelGap:6,labelRadius:3,labelBackingStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},labelBackingHoverStyles:{fill:"#33c",stroke:"#000"},stateSpecificLabelBackingStyles:{},stateSpecificLabelBackingHoverStyles:{},labelTextStyles:{fill:"#fff",stroke:"none","font-weight":300,"stroke-width":0,"font-size":"10px"},labelTextHoverStyles:{},stateSpecificLabelTextStyles:{},stateSpecificLabelTextHoverStyles:{}};var l={_init:function(t){this.options={};e.extend(this.options,f,t);var n=this.element.width();var i=this.element.height();var s=this.element.width()/o;var l=this.element.height()/u;this.scale=Math.min(s,l);this.labelAreaWidth=Math.ceil(a/this.scale);var c=o+Math.max(0,this.labelAreaWidth-a);this.paper=r(this.element.get(0),c,u);this.paper.setSize(n,i);this.paper.setViewBox(-232, -38.46, 563.86, 632.41, false);this.stateHitAreas={};this.stateShapes={};this.topShape=null;this._initCreateStates();this.labelShapes={};this.labelTexts={};this.labelHitAreas={};if(this.options.showLabels){this._initCreateLabels()}},_initCreateStates:function(){var t=this.options.stateStyles;var n=this.paper;var r={"Alcona":"M457.719,296.113c4.125,10.495,0.55,22.4,0,30.526   c-11.872,0-23.744,0-35.615,0c0-10.176,0-20.351,0-30.526C433.975,296.113,445.847,296.113,457.719,296.113z", "Alger":"M294.909,133.304c-1.692,3.819-1.293,9.731-1.272,15.264   c-10.599,0-21.199,0-31.798,0c0,5.088,0,10.175,0,15.264c-5.512,0-11.023,0-16.536,0c0,5.088,0,10.175,0,15.264   c-10.174,0-20.351,0-30.526,0c0-9.752,0-19.504,0-29.255c2.75-1.066,4.338-3.292,8.903-2.543c-0.468,7.746,4.341,3.611,7.632,8.903   c1.861-1.106,4.03-1.904,3.816-5.087c3.993-0.602,3.36,3.424,6.359,3.815c3.005-2.984-0.207-6.249,0-10.175   c7.066,0.354-0.221,7.608,6.36,8.904c1.507-4.004,7.419-3.603,7.631-8.904c6.569,1.187,14.421-6.563,20.351-10.175   C281.661,137.225,287.778,133.153,294.909,133.304z", "Allegan":"M273.286,483.092c13.991,0,27.983,0,41.975,0   c0,9.751,0,19.5,0,29.253c-15.264,0-30.527,0-45.79,0C271.62,503.47,272.787,493.616,273.286,483.092z", "Alpena":"M453.901,265.586c2.687,3.675,3.99,8.729,6.362,12.72   c-2.479,4.039-6-5.414-8.905-1.272c-4.873,4.829-1.05,15.271,6.36,17.809c-11.872,0-23.744,0-35.615,0   c-0.802-10.979,2.206-18.146,1.271-29.256C433.551,265.586,443.728,265.586,453.901,265.586z", "Antrim":"M326.708,265.586c2.968,0,5.937,0,8.903,0   c-0.167,3.136-0.194,6.129,1.273,7.632c7.207,0,14.413,0,21.62,0c-0.773,8.407,2.225,13.039,1.271,21.624   c-8.903,0-17.806,0-26.708,0c-4.743-1.352-2.015,4.769-6.36,3.814c-0.451-1.671-2.24-2-2.544-3.814   C326.385,285.423,328.702,275.891,326.708,265.586z", "Arenac":"M441.183,358.438c2.204,9.521-8.736,9.412-7.632,13.992   c-4.752,0.113-3.625,1.426-7.632,0c-3.39,1.273-4.192,5.134-6.357,7.632c-2.545,0-5.09,0-7.635,0c0-2.542,0-5.087,0-7.632   c-2.542,0-5.088,0-7.629,0c0-4.663,0-9.326,0-13.992C416.592,358.438,428.888,358.438,441.183,358.438z", "Baraga":"M153.724,112.953c0,3.816,0,7.631,0,11.447   c0.513,2.455,5.824,0.111,3.814,5.088c1.206,4.597-5.008,1.774-7.63,2.544c0,8.056,0,16.111,0,24.167c-11.873,0-23.744,0-35.615,0   c0-12.719,0-25.438,0-38.158c2.12,0,4.241,0,6.36,0c3.254-0.986,0.282-8.198,5.088-7.631c0.847,0,1.696,0,2.543,0   c-2.763,3.034-3.354,9.646-1.272,13.991c2.977,0.793,3.546-2.358,5.088-3.815c2.518-2.379,4.824-4.787,6.36-6.36   c2.67-2.736,5.141-4.442,8.903-5.088c-0.304,1.816-2.095,2.146-2.544,3.816C146.949,115.2,149.082,111.823,153.724,112.953z", "Barry":"M316.532,512.345c0-9.753,0-19.502,0-29.253   c9.327,0,18.657,0,27.983,0c0.711,9.037-1.509,21.011,1.271,27.981C338.566,514.027,325.872,511.507,316.532,512.345z", "Bay":"M419.562,381.333c0.522,5.615-0.349,9.831-2.545,12.721   c0.593,4.493,3.213,6.964,5.087,10.174c6.452,1.425,7.428,1.305,11.447,3.818c0,0.422,0,0.847,0,1.271c0,2.968,0,5.937,0,8.903   c-3.361-0.032-7.97,1.187-6.358-3.816c-4.839-1.521-16.351,3.631-15.266-3.815c-2.542,0-5.088,0-7.629,0   c0.839-11.876-1.688-27.126,1.271-36.887c0.849,0,1.694,0,2.545,0c4.595-1.204,1.771,5.011,2.542,7.632   C413.625,381.333,416.592,381.333,419.562,381.333z", "Benzie":"M282.189,303.744c5.088,0,10.176,0,15.264,0   c0,7.208,0,14.416,0,21.624c-8.479,0-16.959,0-25.438,0c0.998-6.51-1.785-9.239-1.273-15.265   C275.016,308.439,280.443,307.936,282.189,303.744z", "Berrien":"M264.383,530.152c2.119,0,4.239,0,6.359,0   c0,13.566,0,27.132,0,40.702c-11.448,0-22.895,0-34.342,0c14.372-8.101,15.581-29.361,26.71-40.702   C263.534,530.152,263.959,530.152,264.383,530.152z", "Branch":"M331.795,545.415c9.752,0,19.503,0,29.255,0   c0,8.479,0,16.959,0,25.439c-9.752,0-19.503,0-29.255,0C331.795,562.374,331.795,553.895,331.795,545.415z", "Calhoun":"M368.682,544.144c-12.297,0-24.59,0-36.887,0   c0-10.176,0-20.352,0-30.525c11.872,0,23.744,0,35.615,0C366.441,525.186,369.397,532.829,368.682,544.144z", "Cass":"M272.016,570.854c0-8.48,0-16.96,0-25.439   c9.751,0,19.501,0,29.254,0c0,8.056,0,16.111,0,24.166C293.889,572.378,281.468,570.13,272.016,570.854z", "Charlevoix":"M345.786,251.594c1.145,2.25,3.071,3.714,3.816,6.361   c5.937,0,11.872,0,17.808,0c0,4.664,0,9.327,0,13.99c-10.177,0-20.353,0-30.525,0c0-2.543,0-5.087,0-7.63   c-3.394,0-6.784,0-10.177,0c-0.663-9.992,9.521-9.136,13.989-13.992C342.917,250.228,344.655,250.606,345.786,251.594z M315.261,217.253c4.088,2.441,1.43,5.958,2.542,12.718   c-3.063-0.52-2.763,2.324-6.358,1.272C310.527,226.494,312.166,222.423,315.261,217.253z", "Cheboygan":"M368.682,215.98c1.239,0.097,1.561,0.904,2.544,1.272   c3.383,1.265,8.11,3.479,10.174,5.087c3.158,2.458,1.634,4.573,5.09,2.543c2.302-1.354,7.806-0.128,11.447,1.272   c0,12.719,0,25.438,0,38.159c-9.751,0-19.503,0-29.255,0C368.682,248.203,368.682,232.091,368.682,215.98z", "Chippewa":"M408.114,195.63c-0.549-2.845-6.27-0.517-8.906-1.272   c1.188-6.276-1.355-8.82-7.632-7.632c0-2.543,0-5.087,0-7.631c-16.112,0-32.222,0-48.335,0c0-2.544,0-5.089,0-7.633   c-2.544,0-5.086,0-7.63,0c0-14.838,0-29.678,0-44.518c5.451-1.096,10.122,0.788,16.535-1.271   c-6.958,4.232-2.445,17.059-6.36,21.624c2.791,7.579,10.997,1.845,15.264,7.631c4.675-0.413,7.038-3.137,11.447-3.815   c4.478,0.484,3.971,5.666,6.36,6.359c2.056,0.598,2.955-4.524,5.087-1.272c2.59-4.345,5.377-7.3,11.447-5.087   c2.633,5.425,2.935,13.179,5.088,19.079c0.614,4.007-3.903,2.88-2.543,7.632c3.049,4.899,3.751-0.581,8.902,0   c-0.382,3.351,1.761,4.174,5.088,3.816c-0.304,1.814-2.094,2.145-2.542,3.815c1.823,4.71,5.614,5.044,8.903,6.36   c1.059,0.423,2.766,4.866,5.087,2.544c0.138-0.136-0.098-2.546,0-2.544c2.006,0.042,0.995,3.298,3.817,2.544   c1.274,0.004,1.513-1.031,2.543-1.272c1.757-5.149-2.764-4.022-2.543-7.632c3.446,3.074,7.062-1.396,12.719,0   c3.115,2.23,3.396,6.97,5.087,8.904c0.745,0.851,3.63-0.161,2.545,2.544c-1.787,0.331-1.45,2.79-2.545,3.816   C429.399,198.229,422.672,195.987,408.114,195.63z M404.298,146.023c-0.438,2.954-0.825,5.96-5.09,5.088   C398.621,147.129,400.313,145.434,404.298,146.023z M406.839,166.375c0,2.544,0,5.087,0,7.631   c-3.333-1.752-5.506-4.668-5.086-10.175C404.281,163.847,403.369,167.301,406.839,166.375z", "Clare":"M345.786,388.967c0-10.177,0-20.352,0-30.529   c9.753,0,19.504,0,29.256,0c0,9.755,0,19.504,0,29.256C364.895,387.723,356.837,389.841,345.786,388.967z", "Clinton":"M361.05,451.291c9.752,0,19.504,0,29.255,0   c0,10.176,0,20.353,0,30.527c-9.751,0-19.503,0-29.255,0C361.05,471.644,361.05,461.467,361.05,451.291z", "Crawford":"M361.05,296.113c9.752,0,19.504,0,29.255,0   c0,10.176,0,20.351,0,30.526c-9.751,0-19.503,0-29.255,0C361.05,316.464,361.05,306.289,361.05,296.113z", "Delta":"M255.479,214.708c-4.925-1.11-2.078,5.554-7.631,3.815   c-0.608,4.056-1.574,7.754-5.088,8.904c1.278-2.096-2.576-3.383-2.544-3.816c0.149-1.932,3.078-1.254,3.816-2.544   c1.622-2.829,2.23-4.985,3.816-6.359c3.103-2.69,7.036-7.638,3.815-12.72c-6.869-1.78-4.2,5.977-8.904,6.36   c-1.244-1.723-4.287-1.647-5.087-3.815c-3.406,3.377-3.904,9.664-6.359,13.991c-3.158-0.19-5.278,0.657-6.36,2.544   c-3.05-2.884,0.574-12.446-3.816-13.992c-4.274,0.814-4.075,6.1-3.815,11.448c-5.91,3.417-10.059,8.597-12.72,15.264   c-0.847,0-1.695,0-2.543,0c0-9.751,0-19.503,0-29.254c-0.729-3.511-4.014-4.465-3.816-8.903c2.968,0,5.937,0,8.903,0   c0-5.088,0-10.176,0-15.264c15.688,0,31.375,0,47.062,0C253.382,193.062,255.316,203,255.479,214.708z", "Dickinson":"M176.618,218.524c-11.283,0.961-13.04-10.984-24.166-6.359   c-2.76-2.646,0.155-4.111,1.272-6.36c-4.642-7.23-1.756-21.988-2.544-33.07c10.175,0,20.351,0,30.527,0c0,9.751,0,19.503,0,29.254   c-1.697,0-3.392,0-5.089,0C176.618,207.501,176.618,213.012,176.618,218.524z", "Eaton":"M345.786,483.092c9.753,0,19.504,0,29.256,0   c0,9.751,0,19.5,0,29.253c-8.918-0.835-21.185,1.68-27.984-1.271C344.278,504.103,346.498,492.129,345.786,483.092z", "Emmet":"M367.41,213.437c0,14.415,0,28.83,0,43.246   c-8.002-0.478-19.312,2.353-20.353-5.088c3.998-0.667,7.097-2.23,10.176-3.815c-0.399-4.688-7.185-2.991-10.176-5.088   c-2.393-3.634-3.94-6.103-3.816-8.904c0.342-7.491,13.517-9.896,10.177-16.535c1.229-3.148,4.885,1.752,8.902,0   C365.667,217.629,363.324,212.317,367.41,213.437z", "Genesee":"M434.824,472.914c-2.08-0.57-2.08,6.932,0,6.36   c-2.178,2.909-9.712,0.466-13.991,1.271c-2.449-10.694-0.798-25.492-1.271-38.158c9.751,0,19.5,0,29.255,0   c0,9.753,0,19.501,0,29.256C443.567,471.484,440.85,473.854,434.824,472.914z", "Gladwin":"M376.312,387.693c0-9.752,0-19.501,0-29.256   c8.905,0,17.809,0,26.712,0c0,9.755,0,19.504,0,29.256c-3.452-0.788-10.095,1.617-11.448-1.271   C389.067,391.598,381.432,387.537,376.312,387.693z", "Gogebic":"M36.705,125.672c0,4.664,0,9.328,0,13.991   c0.547,2.844,6.269,0.516,8.903,1.272c0,2.969,0,5.935,0,8.903c8.057,0,16.112,0,24.167,0c0,5.087,0,10.176,0,15.263   c7.631,0,15.264,0,22.895,0c0,5.936,0,11.872,0,17.808c-10.324-5.586-22.285-6.973-34.342-10.176   c-10.989-2.919-22.588-7.495-34.342-8.903c-4.505-5.252-4.397-11.62-8.904-15.264c-3.012-2.435-7.167-2.252-11.448-3.816   c-0.273-0.099,0.209-2.27,0-2.544c8.395-4.576,26.764-4.958,31.798-16.535C35.857,125.672,36.28,125.672,36.705,125.672z", "Grand Traverse":"M322.892,296.113c8.688,2.761,3.846,19.05,5.088,29.255   c-9.752,0-19.503,0-29.255,0c0-7.208,0-14.416,0-21.624c3.393,0,6.784,0,10.177,0c1.091,0.467,6.021,2.317,7.631,2.545   c4.497-2.024-0.295-5.961,5.089-7.633c0-0.849,0-1.694,0-2.543C322.043,296.113,322.467,296.113,322.892,296.113z M317.803,285.937c2.287-2.637-0.253,9.192-1.271,11.448   C314.52,293.802,316.503,290.878,317.803,285.937z", "Gratiot":"M361.05,420.765c9.752,0,19.504,0,29.255,0   c0,9.752,0,19.504,0,29.255c-9.751,0-19.503,0-29.255,0C361.05,440.269,361.05,430.517,361.05,420.765z", "Hillsdale":"M362.32,545.415c9.328,0,18.658,0,27.984,0   c0,10.176,0,20.353,0,30.526c-9.965-0.638-17.977,0.68-26.71,1.271C361.704,568.078,362.427,556.334,362.32,545.415z", "Houghton":"M124.469,79.882c4.24,0,8.479,0,12.72,0c0,2.544,0,5.088,0,7.632   c1.272,0,2.543,0,3.815,0c0.911,4.031-1.375,3.428-2.543,5.087c-1.206,1.711-0.387,5.176-3.816,3.816   c0.127,3.943-1.556,6.076-2.544,8.903c-1.187,1.358-4.693,0.396-3.816,3.815c-1.696,0-3.392,0-5.087,0   c-2.107,1.286-1.382,5.402-2.544,7.632c-2.544,0-5.088,0-7.632,0c0,13.144,0,26.287,0,39.43c-6.359,0-12.719,0-19.079,0   c0-7.631,0-15.263,0-22.895c2.969,0,5.936,0,8.904,0c0-2.543,0-5.087,0-7.631c-0.395-1.726-3.185-1.055-5.088-1.272   c0-7.208,0-14.415,0-21.622c1.766-1.39,1.7-5.362,2.544-6.36c0.861-1.018,2.732-0.417,3.815-1.272c0.413-0.325-0.316-2.096,0-2.543   c0.008-0.012,2.508-1.243,2.544-1.272c1.099-0.871,2.834-0.41,3.815-1.271c0.426-0.374-0.336-2.069,0-2.544   c-0.086,0.121,2.686-1.368,2.544-1.272C116.988,83.555,121.903,83.616,124.469,79.882z", "Huron":"M503.508,399.141c-16.914,1.739-36.326,0.985-53.42,2.545   c0-1.695,0-3.394,0-5.087c0.27-3.228,1.685-4.821,2.542-6.361c0.923-1.66,0.663-3.149,3.815-3.815   c-0.666-3.938,2.998-2.823,2.545-5.089c-0.046-0.235-2.053-0.056-1.271-1.271c0.762-1.189,5.289-0.913,5.088-5.087   c8.988,0.084,13.304-4.502,19.078-7.631C497.822,369.246,502.228,386.459,503.508,399.141z", "Ingham":"M405.569,512.345c-9.753,0-19.504,0-29.257,0   c0-9.753,0-19.502,0-29.253c10.727,0.972,17.533-1.973,27.985-1.273C403.356,493.357,405.76,501.556,405.569,512.345z", "Ionia":"M330.524,451.291c9.751,0,19.503,0,29.252,0   c0,10.176,0,20.353,0,30.527c-9.749,0-19.501,0-29.252,0C330.524,471.644,330.524,461.467,330.524,451.291z", "Iosco":"M457.719,327.912c0.625,5.712-0.646,9.53-1.273,13.991   c-3.891,5.858-15.52,3.982-13.992,15.263c-6.357,0-12.718,0-19.078,0c-0.009-10.164,0.469-20.819-1.271-29.254   C433.975,327.912,445.847,327.912,457.719,327.912z", "Iron":"M93.942,157.471c18.655,0,37.311,0,55.966,0   c0,13.991,0,27.983,0,41.975c-2.072-1.764-2.754-1.802-5.088-2.544c-1.858-0.591-4.92,0.045-5.087,0   c-3.826-1.026-6.014-5.367-10.176-2.544c-1.245-1.723-4.287-1.648-5.088-3.816c-3.25,0.566-5.847,1.784-7.631,3.816   c-1.287-4.225-6.8-4.224-12.72-3.816c-2.289-3.222-6.242-4.78-10.175-6.359C93.942,175.279,93.942,166.375,93.942,157.471z", "Isabella":"M375.042,388.967c0,10.174,0,20.35,0,30.526   c-9.752,0-19.503,0-29.256,0c0-9.754,0-19.503,0-29.256C356.837,391.111,364.895,388.993,375.042,388.967z", "Jackson":"M368.682,513.618c12.297,0,24.59,0,36.888,0   c0,10.174,0,20.35,0,30.525c-11.872,0-23.745,0-35.617,0C370.67,532.829,367.715,525.186,368.682,513.618z", "Kalamazoo":"M302.542,513.618c9.327,0,18.654,0,27.982,0   c0,10.174,0,20.35,0,30.525c-9.328,0-18.655,0-27.982,0C301.819,534.54,299.894,522.766,302.542,513.618z", "Kalkaska":"M359.776,296.113c0,10.176,0,20.351,0,30.526   c-9.749,0-19.501,0-29.252,0c-2.253-7.633-1.842-22.823,0-30.526C340.275,296.113,350.027,296.113,359.776,296.113z", "Kent":"M299.997,436.027c9.753,0,19.502,0,29.254,0   c0,15.264,0,30.526,0,45.791c-9.329,0-18.655,0-27.981,0C301.333,466.065,299.094,452.618,299.997,436.027z", "Keweenaw":"M142.276,86.242c-1.271,0-2.543,0-3.815,0   c0-2.543,0-5.087,0-7.631c-4.241,0-8.48,0-12.72,0c1.95-5.998,6.194-6.572,10.175-8.903c10.575-6.194,25.368-10.073,39.43-5.088   c-2.125,6.063-6.101,3.904-12.72,3.816c-3.294,1.636-3.997,2.63-2.544,6.36c-6.194,1.437-9.499,5.764-12.718,10.176   C145.149,84.875,143.408,85.254,142.276,86.242z M149.908,2.294c2.453,1.316-3.336,5.044-5.088,6.36   c-0.834,3.406-3.644,4.836-5.087,7.632c-5.851,1.356-9.764,4.652-16.535,5.087c0.216,3.609-4.302,2.482-2.544,7.631   c-4.675,0.414-7.039,3.139-11.448,3.816c-0.712-1.831-1.985-3.104-3.815-3.816c2.658-5.43,8.546-9.077,13.991-11.447   c1.804-0.785,4.656-0.404,6.36-1.271c1.139-0.582,1.366-1.812,2.543-2.544c1.331-0.827,2.619-0.483,3.816-1.272   c0.95-0.625,0.546-2.031,1.271-2.543c1.311-0.927,4.154-1.041,6.36-2.544c2.451-1.671,3.991-3.779,6.36-5.088   C147.118,3.176,149.576,4.272,149.908,2.294z", "Lake":"M284.733,387.693c-0.28-9.894,0.886-21.234-1.271-29.256   c10.174,0,20.35,0,30.526,0c0,9.755,0,19.504,0,29.256C302.459,387.654,295.358,389.646,284.733,387.693z", "Lapeer":"M479.343,470.37c-8.881,1.295-18.821,1.532-29.255,1.273   c0-10.177,0-20.353,0-30.529c6.408,1.746,7.214-2.112,6.357-7.632c4.538,1.402,15.321-3.448,13.992,3.816c2.545,0,5.087,0,7.632,0   C477.809,449.007,480.297,457.965,479.343,470.37z", "Leelanau":"M282.189,269.402c1.273,0,2.544,0,3.816,0   c3.247,1.619-1.181,6.23,1.271,6.359C285.346,278.83,281.75,272.909,282.189,269.402z M282.189,302.474c0-3.817,0-7.632,0-11.448   c7.539,5.62,4.569-4.176,10.176-3.816c2.006,0.115,0.996,3.245,3.816,2.544c3.995-1.942,5.67-6.202,6.36-11.448   c6.707,0.349,3.927-8.792,8.902-10.176c1.882-0.662,3.206-1.882,5.088-2.544c-1.003,2.812-4.449,3.183-6.36,5.088   c4.59,7.388-1.171,10.005,1.272,16.536c-3.444,3.726-4.521,9.319-2.543,15.264C299.997,302.474,291.095,302.474,282.189,302.474z", "Lenawee":"M429.735,572.125c-0.228,4.623-6.646,2.453-8.902,2.545   c-8.95,0.361-19.896,1.291-29.257,1.271c0-10.174,0-20.351,0-30.526c13.667,0.944,23.949-1.489,36.888-1.271   C428.965,553.391,427.25,564.857,429.735,572.125z", "Livingston":"M436.096,512.345c-9.753,0-19.504,0-29.257,0   c0.194-10.789-2.211-18.987-1.27-30.526c9.751,0,19.503,0,29.255,0C435.14,492.101,433.883,503.956,436.096,512.345z", "Luce":"M334.34,126.944c0,14.84,0,29.68,0,44.518   c-13.144,0-26.287,0-39.431,0c0.645-12.499-1.414-27.701,1.272-38.158C310.342,135.086,323.985,134.347,334.34,126.944z", "Mackinac":"M294.909,195.63c0-7.632,0-15.264,0-22.896   c15.687,0,31.374,0,47.062,0c0,2.544,0,5.088,0,7.632c16.112,0,32.223,0,48.334,0c-1.453,6.541,1.092,9.084,7.632,7.632   c-0.168,3.136-0.192,6.128,1.271,7.632c-0.729,3.085-8.229-0.598-7.632,3.815c-3.269-0.145-2.851-2.717-3.816-3.815   c-0.553-0.633-3.117,0.508-3.815,0c-4.182-3.056-4.444-5.123-8.902-6.361c-1.812-0.503-2.147-1.519-3.816,0   c-1.951,2.714-1.453,7.873-5.087,8.904c1.159,2.814,2.825,8.47,1.271,10.176c-3.863-1.575-5.661-4.644-8.905-7.631   c-2.771-2.554-5.999-7.128-8.902-8.904c-2.538-1.552-4.037-0.569-6.361-1.272c-0.474-0.144-1.866-2.37-2.544-2.543   c-0.776-0.2-2.903,1.16-2.542,1.271c-1.679-0.519-2.516-1.932-3.815-2.543c-1.043-0.49-2.775,0.493-3.815,0   c-0.486-0.229-0.634-2.367-1.273-2.543c-1.176-0.327-1.593,1.271-2.543,1.271c-3.04,0-5.958-1.353-8.905-1.271   c-4.467,3.165-7.997,7.264-10.173,12.719C302.934,196.042,298.654,194.01,294.909,195.63z M380.129,210.893c4.168,0.072,4.863,3.617,10.176,2.544   c0.162,2.281-1.556,2.682-1.273,5.087C384.853,217.192,380.35,216.184,380.129,210.893z", "Macomb":"M485.701,509.803c-3.816,0-7.632,0-11.447,0   c0.878-14.021-2.15-24.141-1.271-38.159c7.207,0,14.415,0,21.621,0c2.506,3.43,0.757,11.112,1.273,16.535c0,0.846,0,1.695,0,2.545   c-2.363,1.025-5.141,1.641-6.36,3.812c-1.573,4.117,4.114,0.974,2.545,5.09C487.208,500.284,485.575,504.162,485.701,509.803z", "Manistee":"M272.016,326.64c8.479,0,16.958,0,25.438,0   c0,10.176,0,20.352,0,30.526c-12.8,0.929-22.32-1.423-34.343-1.271C266.131,346.194,271.568,338.912,272.016,326.64z", "Marquette":"M154.996,112.953c8.157-1.797,9.207,3.512,16.535,2.543   c0.594,4.919,5.784,5.241,10.176,6.359c3.341,8.107,5.914,16.982,15.263,19.08c-1.638,3,0.167,2.366-1.272,6.36   c3.79,3.912,11.453,4.603,17.807,2.543c0,9.751,0,19.503,0,29.255c-2.543,0-5.087,0-7.631,0c0,5.088,0,10.174,0,15.263   c-7.632,0-15.263,0-22.895,0c0-7.208,0-14.416,0-21.623c-8.068-2.956-21.614-0.434-31.799-1.272c0-12.719,0-25.438,0-38.158   c2.544,0,5.088,0,7.631,0c0.657-5.319,0.115-9.442-3.815-10.176C154.996,119.737,154.996,116.344,154.996,112.953z", "Mason":"M261.839,357.166c7.975-0.768,13.453,0.96,20.351,1.271   c2.158,8.021,0.993,19.362,1.273,29.256c-8.057,0-16.112,0-24.168,0c-0.924-6.708-1.843-13.42-5.088-17.808   C254.008,362.903,260.89,363.002,261.839,357.166z", "Mecosta":"M344.516,390.237c0,9.753,0,19.502,0,29.256   c-9.751,0-19.502,0-29.255,0c0-10.177,0-20.353,0-30.526C326.424,387.979,333.745,390.831,344.516,390.237z", "Menominee":"M181.707,271.945c-4.774,0.958-2.773-4.857-6.36-5.087   c2.098-5.11,3.578-10.837,6.36-15.264c-1.354-1.517-2.521-4.839-3.816-5.087c-0.69-0.132-6.549,5.342-10.176,5.087   c-3.01-4.578,4.006-8.972,5.088-15.264c0.709-4.119-1.522-8.55-1.272-12.719c0.025-0.409,2.49-2.457,0-2.544   c0.327-2.641,5.589-0.348,6.36-2.544c0-5.087,0-10.175,0-15.263c6.14,1.9,5.309-3.171,5.088-7.631c4.664,0,9.328,0,13.991,0   c1.185,1.672-0.107,3.787,1.271,6.359c0.659,1.229,2.211,0.992,2.544,2.544c1.739,8.118-1.138,20.309,0,27.982   c0.303,2.049,0.4,2.488,2.544,2.543c-1.927,4.242-3.332,10.511-5.088,12.72c-0.187,0.234-2.57,1.321-2.544,1.271   c-1.297,2.435-0.931,6.473-2.543,8.904c-2.5,3.77-7.357,6.511-10.175,10.175C182.153,269.205,183.054,271.442,181.707,271.945z", "Midland":"M403.024,388.967c0,9.752,0,19.501,0,29.253   c-10.12-0.795-16.444,2.212-26.712,1.273c0-10.177,0-20.353,0-30.526C385.397,391.605,392.792,388.572,403.024,388.967z", "Missaukee":"M359.776,327.912c-2.694,9.657,0.939,17.838,0,29.254   c-10.174,0-20.35,0-30.525,0c0-10.175,0-20.351,0-30.526C337.043,329.448,349.912,327.18,359.776,327.912z", "Monroe":"M450.088,573.398c-7.63-0.846-12.416,1.154-19.079,1.271   c-1.822-8.782-1.214-19.988-1.273-30.526c11.258,0.658,20.473-0.726,30.528-1.271c1.632,2.178,2.629,5.001,6.358,5.087   c-2.391,1.745-2.351,4.865-3.815,6.361c-1.841,1.876-4.734,1.856-6.361,3.812c-0.63,0.761,0.524,2.968,0,3.816   c-0.4,0.653-3.239,0.484-3.815,1.273c-1.247,1.713-1.961,4.638-2.542,6.358C449.701,570.725,450.396,572.229,450.088,573.398z", "Montcalm":"M315.261,420.765c14.84,0,29.677,0,44.516,0   c0,9.752,0,19.504,0,29.255c-9.749,0-19.501,0-29.252,0c0-4.664,0-9.326,0-13.992c-2.594-2.917-10.562-0.459-15.264-1.273   C315.261,430.092,315.261,425.428,315.261,420.765z", "Montmorency":"M420.833,294.842c-9.753,0-19.505,0-29.257,0   c0-9.752,0-19.504,0-29.256c10.177,0,20.351,0,30.527,0C423.039,276.696,420.028,283.863,420.833,294.842z", "Muskegon":"M258.023,420.765c8.479,0,16.958,0,25.44,0   c0,4.663,0,9.327,0,13.989c2.193,3.744,13.067-1.196,15.262,2.545c1.899,6.142-3.171,5.31-7.63,5.089c0,2.543,0,5.087,0,7.632   c-7.208,0-14.416,0-21.624,0C265.066,440.856,259.315,433.039,258.023,420.765z", "Newaygo":"M313.989,388.967c0,15.261,0,30.526,0,45.787   c-9.753,0-19.504,0-29.256,0c0-15.261,0-30.526,0-45.787C295.358,390.918,302.459,388.925,313.989,388.967z", "Oakland":"M471.709,472.914c-0.751,13.894,2.228,24.059,1.273,38.159   c-11.033,0.839-25.43-1.687-34.342,1.271c-5.545-8.448-0.395-27.592-3.816-38.159C446.471,473.114,458.604,472.528,471.709,472.914   z", "Oceana":"M259.294,388.967c8.056,0,16.112,0,24.168,0   c0,10.174,0,20.35,0,30.526c-8.904,0-17.808,0-26.712,0c-0.316-6.044-3.897-8.822-5.088-13.992   C252.732,398.512,258.227,395.955,259.294,388.967z", "Ogemaw":"M422.104,357.166c-10.177,0-20.351,0-30.527,0   c0-9.75,0-19.502,0-29.254c9.752,0,19.504,0,29.257,0C422.57,336.347,422.095,347.002,422.104,357.166z", "Ontonagon":"M96.486,104.049c0,6.783,0,13.567,0,20.351   c0.515,2.877,7.455-0.671,5.087,5.088c1.037,5.277-7.841,0.638-8.904,3.816c0,10.176,0,20.352,0,30.527c-7.206,0-14.415,0-21.623,0   c0-4.664,0-9.328,0-13.992c-5.532-2.947-16.52-0.439-24.167-1.272c0-2.968,0-5.935,0-8.904c-2.968,0-5.936,0-8.903,0   c0-5.087,0-10.176,0-15.264c2.249-3.364,10.729-5.501,15.263-2.544c12.756-3.354,26.41-5.812,31.799-16.535   c2.501,2.35,7.865,0.392,10.175-1.272C95.639,104.049,96.062,104.049,96.486,104.049z", "Osceola":"M315.261,387.693c0-9.752,0-19.501,0-29.256   c9.753,0,19.504,0,29.255,0c0,10.178,0,20.353,0,30.529C333.745,389.56,326.424,386.705,315.261,387.693z", "Oscoda":"M391.576,296.113c9.752,0,19.504,0,29.257,0   c0,10.176,0,20.351,0,30.526c-9.753,0-19.505,0-29.257,0C391.576,316.464,391.576,306.289,391.576,296.113z", "Otsego":"M359.776,273.218c6.609,1.097,10.888-0.136,8.905-7.632   c7.21,0,14.414,0,21.623,0c0,9.751,0,19.504,0,29.256c-9.751,0-19.503,0-29.255,0C362.003,286.257,359.005,281.625,359.776,273.218   z", "Ottawa":"M269.471,451.291c7.208,0,14.416,0,21.624,0   c3.541-0.7-1.788-10.266,5.087-7.632c4.527-0.121,2.415,5.464,2.543,7.632c0.536,8.976,1.233,20.523,1.272,30.527   c-8.902,0-17.808,0-26.711,0C273.974,469.685,271.888,460.322,269.471,451.291z", "Presque Isle":"M400.479,227.428c4.418,1.519,5.368,6.503,6.359,11.447   c4.909,1.615,5.88-0.211,11.449,1.272c4.216,0.446,5.517,3.81,7.631,6.36c7.942-1.159,10.578,2.991,13.992,6.359   c3.993-0.872,5.195,0.147,6.36-1.272c3.502,2.688,5.182,6.396,6.358,7.632c1.84,1.929-2.599,1.026,0,5.088   c-17.806,0-35.613,0-53.422,0C400.05,252.436,397.522,237.188,400.479,227.428z", "Roscommon":"M361.05,327.912c9.752,0,19.504,0,29.255,0   c0,9.752,0,19.504,0,29.254c-9.751,0-19.503,0-29.255,0C361.987,345.75,358.354,337.569,361.05,327.912z", "Saginaw":"M391.576,450.02c0-10.177,0-20.353,0-30.526   c3.815,0,7.632,0,11.448,0c3.601,0.208-1.057-7.841,2.545-7.634c3.323-0.354,6.362-0.429,5.087,3.818   c4.838,1.52,16.35-3.63,15.263,3.815c2.545,0,5.09,0,7.632,0c0,7.208,0,14.414,0,21.621c-4.663,0-9.327,0-13.989,0   c-2.812,0.16-0.541,5.396-1.273,7.634C409.551,449.337,401.543,450.657,391.576,450.02z", "Saint Joseph":"M302.542,545.415c9.327,0,18.654,0,27.982,0   c0,8.479,0,16.959,0,25.439c-9.752,0-19.504,0-29.255,0C304.016,564.698,301.854,553.634,302.542,545.415z", "Sanilac":"M509.868,446.204c-11.54-0.94-19.737,1.462-30.525,1.271   c0.341-6.702,1.521-14.242-7.634-11.447c2.876-9.872,0.732-24.016,0-34.342c11.626,0.601,21.439-0.608,31.799-1.271   c-0.986,10.77,4.311,17.545,5.087,25.438C509.241,432.41,507.877,442.196,509.868,446.204z", "Schoolcraft":"M293.637,195.63c-1.831,0.711-3.103,1.984-3.814,3.815   c-9.634-6.479-28.901-3.572-26.712,12.719c-4.352-2.076-3.822,0.151-6.359,2.544c0.151-12.021-2.201-21.542-1.272-34.342   c-0.547-2.844-6.268-0.516-8.903-1.271c0-4.664,0-9.329,0-13.992c5.087,0,10.175,0,15.263,0c2.92-2.593,0.461-10.562,1.271-15.263   c10.176,0,20.353,0,30.526,0C293.637,165.103,293.637,180.366,293.637,195.63z", "Shiawassee":"M418.288,450.02c0.314,10.283-0.941,22.138,1.273,30.526   c-9.328,0-18.658,0-27.985,0c0-9.752,0-19.504,0-29.255C401.543,451.928,409.551,450.61,418.288,450.02z", "Saint Clair":"M497.148,488.179c-0.147-6.215,0.684-13.408-1.271-17.809   c-5.087,0-10.176,0-15.263,0c-0.827-6.381,1.666-16.082-1.271-20.351c8.439-2.583,19.362-2.683,30.525-2.545   c2.724,4.061,2.798,10.77,6.358,13.992c-7.609,10.62-0.115,36.345-13.989,40.704c-2.402-0.143-0.885-4.208-3.815-3.818   c0.832-5.403,3.642-0.933,5.086-5.087C503.689,489.266,500.245,488.896,497.148,488.179z", "Tuscola":"M448.816,399.141c0,0.425,0,0.85,0,1.273   c0.574,4.455,6.784,2.655,10.174,2.542c3.724-0.122,8.177-2.508,11.447-1.271c0.964,9.636,1.717,19.481,1.271,30.526   c-5.087,0-10.174,0-15.264,0c-2.811,0.159-0.539,5.396-1.271,7.631c-6.899,0.312-12.377,2.039-20.351,1.271   c0-10.598,0-21.199,0-31.798C442.143,408.617,441.743,396.175,448.816,399.141z", "Van Buren":"M269.471,513.618c10.599,0,21.199,0,31.799,0   c-2.648,9.147-0.723,20.922,0,30.525c-9.753,0-19.503,0-29.254,0c0-4.664,0-9.326,0-13.991c-0.159-2.811-5.397-0.541-7.633-1.271   C264.998,522.71,268.438,519.368,269.471,513.618z", "Washtenaw":"M442.453,512.345c1.822,8.781,1.214,19.986,1.274,30.527   c-12.684,0.037-25.951-0.514-36.889,1.271c0-10.176,0-20.352,0-30.525C418.703,513.184,432.542,514.729,442.453,512.345z", "Wayne":"M466.622,546.686c-4.466,0.227-4.186-4.296-7.632-5.087   c-6.071-0.981-8.186,1.99-13.992,1.273c-0.059-10.541,0.548-21.746-1.271-30.527c15.115,0.698,28.016-0.816,41.974-1.271   c0.425,0,0.849,0,1.271,0c-1.344,7.134-6.546,10.41-13.989,11.447c-2.753,6.789-3.624,12.399-2.545,20.352   C467.663,542.641,466.389,543.911,466.622,546.686z", "Wexford":"M298.725,326.64c9.752,0,19.503,0,29.255,0   c0,10.176,0,20.352,0,30.526c-9.752,0-19.503,0-29.255,0C298.725,346.991,298.725,336.815,298.725,326.64z"};var tr={};var i={};for(var s in r){i={};if(this.options.stateSpecificStyles[s]){e.extend(i,t,this.options.stateSpecificStyles[s])}else{i=t}this.stateShapes[s]=n.path(r[s]).attr(i);if(tr[s]){if(this.stateShapes[s].node&&this.stateShapes[s].node.setAttribute){this.stateShapes[s].node.setAttribute("transform",tr[s])}else{this.stateShapes[s].transform(tr[s])}}this.topShape=this.stateShapes[s];this.stateHitAreas[s]=n.path(r[s]).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});if(tr[s]){if(this.stateHitAreas[s].node&&this.stateHitAreas[s].node.setAttribute){this.stateHitAreas[s].node.setAttribute("transform",tr[s])}else{this.stateHitAreas[s].transform(tr[s])}}this.stateHitAreas[s].node.dataState=s}this._onClickProxy=e.proxy(this,"_onClick");this._onMouseOverProxy=e.proxy(this,"_onMouseOver"),this._onMouseOutProxy=e.proxy(this,"_onMouseOut");for(var s in this.stateHitAreas){this.stateHitAreas[s].toFront();e(this.stateHitAreas[s].node).bind("mouseout",this._onMouseOutProxy);e(this.stateHitAreas[s].node).bind("click",this._onClickProxy);e(this.stateHitAreas[s].node).bind("mouseover",this._onMouseOverProxy)}},_initCreateLabels:function(){var t=this.paper;var n=[];var r=860;var i=220;var s=this.options.labelWidth;var o=this.options.labelHeight;var u=this.options.labelGap;var a=this.options.labelRadius;var f=s/this.scale;var l=o/this.scale;var c=(s+u)/this.scale;var h=(o+u)/this.scale*.5;var p=a/this.scale;var d=this.options.labelBackingStyles;var v=this.options.labelTextStyles;var m={};for(var g=0,y,b,w;g<n.length;++g){w=n[g];y=(g+1)%2*c+r;b=g*h+i,m={};if(this.options.stateSpecificLabelBackingStyles[w]){e.extend(m,d,this.options.stateSpecificLabelBackingStyles[w])}else{m=d}this.labelShapes[w]=t.rect(y,b,f,l,p).attr(m);m={};if(this.options.stateSpecificLabelTextStyles[w]){e.extend(m,v,this.options.stateSpecificLabelTextStyles[w])}else{e.extend(m,v)}if(m["font-size"]){m["font-size"]=parseInt(m["font-size"])/this.scale+"px"}this.labelTexts[w]=t.text(y+f/2,b+l/2,w).attr(m);this.labelHitAreas[w]=t.rect(y,b,f,l,p).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.labelHitAreas[w].node.dataState=w}for(var w in this.labelHitAreas){this.labelHitAreas[w].toFront();e(this.labelHitAreas[w].node).bind("mouseout",this._onMouseOutProxy);e(this.labelHitAreas[w].node).bind("click",this._onClickProxy);e(this.labelHitAreas[w].node).bind("mouseover",this._onMouseOverProxy)}},_getStateFromEvent:function(e){var t=e.target&&e.target.dataState||e.dataState;return this._getState(t)},_getState:function(e){var t=this.stateShapes[e];var n=this.stateHitAreas[e];var r=this.labelShapes[e];var i=this.labelTexts[e];var s=this.labelHitAreas[e];return{shape:t,hitArea:n,name:e,labelBacking:r,labelText:i,labelHitArea:s}},_onMouseOut:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseout",e,t)},_defaultMouseOutAction:function(t){var n={};if(this.options.stateSpecificStyles[t.name]){e.extend(n,this.options.stateStyles,this.options.stateSpecificStyles[t.name])}else{n=this.options.stateStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingStyles[t.name]){e.extend(n,this.options.labelBackingStyles,this.options.stateSpecificLabelBackingStyles[t.name])}else{n=this.options.labelBackingStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_onClick:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("click",e,t)},_onMouseOver:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseover",e,t)},_defaultMouseOverAction:function(t){this.bringShapeToFront(t.shape);this.paper.safari();var n={};if(this.options.stateSpecificHoverStyles[t.name]){e.extend(n,this.options.stateHoverStyles,this.options.stateSpecificHoverStyles[t.name])}else{n=this.options.stateHoverStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingHoverStyles[t.name]){e.extend(n,this.options.labelBackingHoverStyles,this.options.stateSpecificLabelBackingHoverStyles[t.name])}else{n=this.options.labelBackingHoverStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_triggerEvent:function(t,n,r){var i=r.name;var s=false;var o=e.Event("usmap"+t+i);o.originalEvent=n;if(this.options[t+"State"][i]){s=this.options[t+"State"][i](o,r)===false}if(o.isPropagationStopped()){this.element.trigger(o,[r]);s=s||o.isDefaultPrevented()}if(!o.isPropagationStopped()){var u=e.Event("usmap"+t);u.originalEvent=n;if(this.options[t]){s=this.options[t](u,r)===false||s}if(!u.isPropagationStopped()){this.element.trigger(u,[r]);s=s||u.isDefaultPrevented()}}if(!s){switch(t){case"mouseover":this._defaultMouseOverAction(r);break;case"mouseout":this._defaultMouseOutAction(r);break}}return!s},trigger:function(e,t,n){t=t.replace("usmap","");e=e.toUpperCase();var r=this._getState(e);this._triggerEvent(t,n,r)},bringShapeToFront:function(e){if(this.topShape){e.insertAfter(this.topShape)}this.topShape=e}};var c=[];s(e,"usmap",l,c)})(jQuery,document,window,Raphael)

campaignTrail_temp.questions_json = [
    {
        "model": "campaign_trail.question",
        "pk": 15978,
        "fields": {
            "description": "We land! It's the last week before the August 4 Democratic primary. Mallory McMorrow has suspended her campaign, though her name will still be on the ballot, and the race between you and U.S. Rep. Haley Stevens is tight. Stevens has much of the party leadership behind her, while your campaign has drawn some rather impressive crowds of its own. Her allies insist you're too far left to beat Rogers in November, and your strategists are split on how to spend these last few days. How do you play the final week?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 15992,
        "fields": {
            "description": "With the Democratic primary behind you, you step out in Detroit to launch the general election against former U.S. Rep. Mike Rogers! National reporters are blunt: you've never actually held elected office, you're a progressive nominee in a toss-up state, and Republicans are already calling you too extreme. Why you, and why now?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16005,
        "fields": {
            "description": "A week after the primary, many Stevens and McMorrow supporters are still sore. Black leaders in Detroit and Jewish residents in the Oakland County suburbs are openly asking whether you will earn their votes, and Republican strategists are hoping the rift holds. You have a few days to decide how to start healing the coalition."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16015,
        "fields": {
            "description": "Former President Barack Obama and former Vice President Kamala Harris have offered to campaign for you in Detroit! Some of your old criticisms of Obama have found their way into Republican ads, and there are people in your own campaign who'd rather you kept your distance from the national party. Then again, it's Obama and Kamala in Detroit...that's pretty tempting. What do you wanna do?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16022,
        "fields": {
            "description": "At a kitchen-table forum in Warren, a mother holds up her grocery receipt & electric bill, asking what you'll actually do about the cost of living. A reporter adds that rivals say you have slogans, not a plan. What's your comeback?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16031,
        "fields": {
            "description": "Michigan drivers pay some of the highest auto insurance rates in the country... and a voter at a Flint diner says her premium rivals her car payment. Insurers and consumer advocates are pointing fingers at each other, and reporters want to know if a Senate candidate can do anything about it..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16040,
        "fields": {
            "description": "Tariffs on Canadian goods are rattling Michigan's auto supply chain, where parts cross the border several times before a car leaves the factory. Suppliers say costs are climbing, and a September poll found most Michigan voters oppose tariffs on Canada... whaddya think?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16049,
        "fields": {
            "description": "A Macomb County parts supplier announces layoffs of several hundred workers and blames tariffs and uncertainty over the EV transition. Union leaders show up at the gate and ask whether you will stand with them. Republicans say the layoffs prove your climate agenda hurts workers... what's your comeback, akhi?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16058,
        "fields": {
            "description": "The UAW and suppliers are anxious about the EV transition, Chinese competition and whether new plants will be union. A reporter asks if you will back an aggressive EV push or slow it down to protect combustion-engine jobs... whaddya say? Environment or economy?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16067,
        "fields": {
            "description": "At a union hall in Lansing, a nurse says her patients skip medicine to pay rent, and a retired teacher worries Medicare for All would raise her taxes! Mr. Rogers has pitched expanding the TrumpRx program to lower drug costs, and an August poll found 62% of Michigan voters support Medicare for All. How will you convince them it's the right idea?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16076,
        "fields": {
            "description": "In a small northern Michigan town, the only hospital within an hour announces it may close its maternity ward. Residents of both parties pack the gym to ask what you will do, and local Republican officials are watching to see whether you take the problem seriously or just score points..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16157,
        "fields": {
            "description": "Mike Rogers has declined to attend the first debate at FOX 2, leaving you on the schedule alone! You've been prepping for a debate with the guy, and now you're gonna have to figure out what to do with the time. Your team is divided about whether to show up and make the case or skip it too. The station says the audience will be large. You could do something juicy here..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16085,
        "fields": {
            "description": "Outside groups are outspending your campaign on TV across Michigan, and the ads are beginning to take their toll. Your \"money out of politics\" pitch is your signature, but your consultants are wondering how much longer you can afford to let Rogers have the airwaves to himself. You're starting to hear the juicy wealthy donors whispering in your ear..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16094,
        "fields": {
            "description": "Republican allies and outside groups keep attacking your Muslim faith and background. Staff say the attacks are hurting you with older voters, while your base wants you to fight back. How do you handle it?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16103,
        "fields": {
            "description": "In Dearborn, Arab American community leaders say they are torn between your candidacy and anger over U.S. policy toward Gaza. At the same time, Jewish leaders in Oakland County press you on your stance on U.S. aid to Israel. The age-old question... Answer wisely."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 108000,
        "fields": {
            "description": "You're out in Saline, where folks are still fighting over that big data center going up in the township. Rogers is calling for a one-year moratorium on new ones, and a woman asks if her electric bill is gonna go up because of all this AI stuff... whaddya tell her?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16112,
        "fields": {
            "description": "First debate, Grand Rapids! Rogers... actually shows up. After weeks of hearing the guy in his TV ads, here he is a few feet away from you. Gas prices are climbing toward five dollars as the war with Iran drags on, and diesel costs are lifting grocery prices. Big Rogers says Iran must be stopped and warns that a nuclear Iran would send prices even higher! A moderator asks you to explain how you would bring prices down..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16121,
        "fields": {
            "description": "The same moderator asks whether you'd support a temporary suspension of Michigan's gas tax, an idea Rogers has also floated. With prices where they are, there's considerable appetite for the idea, though critics warn it would drain money from road repair. And Lord knows we've got enough potholes in Michigan as it is. Where do you stand?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16130,
        "fields": {
            "description": "Michigan voters enshrined abortion rights in 2022, with Proposal 3 winning about 57% of the vote! At a Lansing town hall, a young woman asks whether you would protect that freedom in Washington, and a reporter follows up on where you stand on a federal limit. Whaddya say?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16139,
        "fields": {
            "description": "A federal immigration raid hits a neighborhood in Southwest Detroit early in the morning, and neighbors say parents were detained in front of their kids! A poll shows Michiganders are pretty split on how ICE is operating. Whaddya think?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16148,
        "fields": {
            "description": "Congress is debating the SAVE Act, which would require proof of citizenship to register. Mike Rogers supports photo ID for voting, and voting-rights groups warn the bill could keep eligible voters from registering. A reporter asks whether you would vote for it."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16189,
        "fields": {
            "description": "Rural and northern counties voted heavily for Donald Trump in 2024, but many residents there say they feel left behind by high prices and clinic closures. Your schedule has one free week, and advisors disagree about whether a northern swing is worth the time..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16164,
        "fields": {
            "description": "The final debate! Mike Rogers questions whether you could even obtain a Senate security clearance and brings up the Muslim Brotherhood... yikes! There's some murmuring in the audience as the moderator gives you the floor. The moment races across social media, and your staff wants a clear response before the next news cycle..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16173,
        "fields": {
            "description": "During the debate, Mike Rogers directly appeals to people who voted for Haley Stevens in the primary, saying they do not belong in a party that has moved left. Feels a little like it's August all over again, huh? Your internal polling shows a small but meaningful group of Stevens voters leaning his way! You have just a few minutes to take 'em back..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16180,
        "fields": {
            "description": "The debate is closing up, and you get 60 seconds for a closing statement. No more back and forth with Rogers, just you looking into the camera for a minute. It could be the most-watched minute of the campaign. Speak wisely, my boy..."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 170020,
        "fields": {
            "description": "Flashback: a couple of days after the primary, Haley Stevens did actually promptly endorse you. But the ice is cracking... she demands you denounce an ad that criticizes U.S. aid to Israel for high grocery prices, and ALSO an apology for rhetoric she deems offensive. Ya 'ilahi... How do you approach this?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16198,
        "fields": {
            "description": "Two days before Election Day, Haley Stevens turns up at a church in Detroit alongside Mike Rogers and announces that she's endorsing him! What the?! The two of you were supposed to appear together this Sunday, and now she's on television explaining why she's voting Republican. Democrats are scrambling to respond, and you've barely got 48 hours until the election. How do you even approach this?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16205,
        "fields": {
            "description": "Election Day is almost here, and the polls show a toss-up. Your finance team still has several million dollars to work with, and you've got time for one last swing through Michigan. Strategists are split... Detroit turnout, the Macomb and Oakland suburbs, West Michigan, or rural and northern Michigan. It's your choice, man."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 16210,
        "fields": {
            "description": "It is the night before Election Day. You are about to speak to a packed room as millions watch. The polls are a toss-up, and your closing message could decide who turns out. How do you end your campaign?"
        }
    }
];

campaignTrail_temp.answers_json = [
    {
        "model": "campaign_trail.answer",
        "pk": 15980,
        "fields": {
            "question": 15978,
            "description": "I am going to spend this week listening in Detroit, Flint, Grand Rapids and the suburbs, in union halls, parks and community centers. This party is stronger when we respect each other. I am asking everyone, including even Mallory's supporters, to join this campaign. There's room for every one of us in this fight."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15983,
        "fields": {
            "question": 15978,
            "description": "Let's start with the question that matters: who will actually beat Mike Rogers in November? I've spent my career challenging the status quo and standing up for people who've been ignored by the political establishment. We can build something that reaches beyond the political standard. 'Cuz this election can't just be about winning an argument within our own party. It's about making sure Michigan has a voice in the Senate that fights for ordinary people..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15985,
        "fields": {
            "question": 15978,
            "description": "Let's be honest about my opponent's record and who is paying for her campaign. Michiganders deserve a nominee who answers to them, not to AIPAC and some other super PAC. If the other side wants a distraction, I will make sure every voter knows what is at stake."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15989,
        "fields": {
            "question": 15978,
            "description": "C'mon, dawg, I'm not going to spend the last week on a primary. The real fight is in the fall, so I am putting my time and money into general-election voters. Primary voters know me, and I trust them to see the bigger picture."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15993,
        "fields": {
            "question": 15992,
            "description": "I ran Detroit's health department, where we tested kids for lead and got glasses to children whose families couldn't afford 'em. I saw up close what happens when people can't afford care or a safe home, and I know how to make government work for them. I'm running so every Michigan family gets the care they need and deserve."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15996,
        "fields": {
            "question": 15992,
            "description": "Let me be honest with you. Groceries, gas, insurance, and rent all cost more, and Washington is not listening. I'm running on one promise: to fight for affordability for every Michigander who feels squeezed, no matter who they voted for last time."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 15998,
        "fields": {
            "question": 15992,
            "description": "This election is a choice about whether anyone in Washington will stand up to Donald Trump's agenda. I'm running to be a check on it and to fight for working families. If you want a senator who won't just follow orders, I need your help."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16002,
        "fields": {
            "question": 15992,
            "description": "I'm not some career politician, and I don't owe Washington any favors. I've worked in public service and in the community, and I'll answer to Michiganders, not donors. Send me there as an outsider who works for only you."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16006,
        "fields": {
            "question": 16005,
            "description": "This week, I'll sit down with Black pastors and neighborhood leaders in Detroit and with Jewish neighbors in Oakland County. I won't ask for your vote before I've listened to what you need. If I earn your trust, I'll ask you to help lead this campaign."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16008,
        "fields": {
            "question": 16005,
            "description": "Detroit is the heart of this party, so I'm spending my first weeks there. I'll be in parks, barbershops, and union halls, everywhere! We win this by turning out the people who are already with us."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16010,
        "fields": {
            "question": 16005,
            "description": "The primary is over, and I'm not going to relitigate it. I'm going to spend my time with independents and people who voted for Donald Trump back in 2024, because that's who decides this election. I'm confident our party will probably come along."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16012,
        "fields": {
            "question": 16005,
            "description": "Democrats know what's at stake in this race, and they'll show up. I know they will. I don't think I need to chase anyone back to the party. The people who care about health care and costs are already with us."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16016,
        "fields": {
            "question": 16015,
            "description": "I'm honored they want to help, and I'll definitely welcome them to Detroit. We're going to pack a hall, register voters, and make sure everyone knows their early-voting opportunities. Every vote in this city counts."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16018,
        "fields": {
            "question": 16015,
            "description": "I appreciate the offer... but this campaign belongs to the people of Michigan. I'll make my case directly to voters, door by door, and I'll do it my way. Our strength comes from the folks who built this campaign."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16020,
        "fields": {
            "question": 16015,
            "description": "I'd be grateful to have them, and I'd ask them to visit Grand Rapids, Lansing, and Detroit. Every part of Michigan deserves to hear from leaders who care about working families. Let's use their star power to reach new voters."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16023,
        "fields": {
            "question": 16022,
            "description": "People are working harder than ever, and somehow they're still paying more for groceries, insurance, and the basic necessities of life. That's not acceptable. I'm going to take on corporate price-gouging, hidden fees, and the special interests that have too much control over our government. Because when corporations can buy influence in Washington, working families are the ones who pay the price. Read my lips. Money out of politics, money to the people."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16025,
        "fields": {
            "question": 16022,
            "description": "I'll cut taxes for working families so people keep more of what they earn. We can pay for it by making the biggest corporations pay their fair share. Families shouldn't have to choose between groceries and the electric bill, c'mon now."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16027,
        "fields": {
            "question": 16022,
            "description": "The biggest bill most families face is health care, so my plan starts there. I'll fight for lower drug prices and Medicare for All as the long-term goal. We can't talk about affordability without talking about medical debt, m'kay?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16029,
        "fields": {
            "question": 16022,
            "description": "I'll have a full plan soon, and I'll work with anyone who wants to lower costs. Right now, I'm listening to families like yours and gathering notes. Give me a little time, and you'll see the details, okay?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16032,
        "fields": {
            "question": 16031,
            "description": "Come on, folks. You shouldn't have to pay an arm and a leg just to insure a used car. Insurance companies shouldn't get to charge drivers more based on factors that have absolutely nothing to do with how safely they drive. I'll fight for stronger federal oversight, greater transparency, and a system that puts drivers ahead of corporate profits. Michigan families deserve a fair deal!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16034,
        "fields": {
            "question": 16031,
            "description": "Here's the thing: families deserve choices. When a handful of companies dominate a market, ordinary people are the ones who get squeezed. I'll work to encourage competition, reduce unnecessary barriers, and make insurance pricing more transparent. You shouldn't need a law degree just to figure out whether you're getting a fair price. Common sense."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16036,
        "fields": {
            "question": 16031,
            "description": "Look... I want to be straight with people. This is primarily a state-level issue, and I'm running to represent Michigan in the United States Senate. I'm not going to stand here and pretend I can fix everything with the stroke of a pen. But I can work with state leaders, push for federal support where it's appropriate, and make sure Michigan families aren't being ignored. People deserve honesty, not empty promises."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16038,
        "fields": {
            "question": 16031,
            "description": "I'll bring drivers, insurers, and consumer groups to one table and write a bipartisan plan with them. Rates won't fall unless everyone has a seat. I'll push for it in Washington with Republicans and Democrats alike."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16041,
        "fields": {
            "question": 16040,
            "description": "At this point, we need to end this trade war with Canada. Michigan's economy doesn't exist in a vacuum. Our factories, our suppliers, and our workers depend on a relationship that crosses that border every single day. And when politicians turn trade into a political game, it's working families who end up paying more. I'll fight for a trade policy that protects Michigan jobs, strengthens our manufacturing industry, and brings costs down."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16043,
        "fields": {
            "question": 16040,
            "description": "I'm against tariffs on Canada, but... I'm willing to be tough on China! We can protect our industry from unfair competition without wrecking relationships with our closest partner. That's how you defend both jobs and prices."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16045,
        "fields": {
            "question": 16040,
            "description": "Y'know, tariffs can actually work if they bring factories home and benefit workers. I'd want to see the results before I pass judgment. I'll keep an open mind and watch what happens to prices."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16047,
        "fields": {
            "question": 16040,
            "description": "Mike Rogers is backed by Donald Trump, and Michigan families are paying for those tariffs at the checkout line. I'll make sure every voter knows who is responsible for higher prices. We can do better than this, c'mon."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16050,
        "fields": {
            "question": 16049,
            "description": "Let me make something clear. I'm here to stand with these workers, not lecture them about their future. These are people who've spent their lives building Michigan's economy, and they deserve more than a pat on the back and a pink slip. I'll fight to keep good-paying jobs here, protect workers' pensions, and invest in training for the opportunities ahead. No worker left behind!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16052,
        "fields": {
            "question": 16049,
            "description": "Michigan workers should not have to live in fear that their livelihoods will disappear because executives in a boardroom decide they can make a few extra dollars somewhere else. I'll call on this company to honor its commitments to Michigan, and I'll push Washington to end the tariff uncertainty that's putting these jobs at risk. And if these corporations refuse to listen to the people who built their success, I'll hold them accountable. Working families deserve better!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16054,
        "fields": {
            "question": 16049,
            "description": "Layoffs are heartbreaking, I understand... but we can't hold back change. I'll push for retraining and clean-energy jobs, so workers have a path to something better. We have to look at the long term..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16055,
        "fields": {
            "question": 16049,
            "description": "I want to see the facts before I say anything. I'll meet with the union and the company and decide on next steps. I don't want to make promises I can't keep."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16059,
        "fields": {
            "question": 16058,
            "description": "Look, the future of the auto industry is being decided right now, and Michigan ought to be leading that future. We should be building electric vehicles, manufacturing batteries, and creating good-paying union jobs right here at home. But this transition has to work for workers, too. You don't get to talk about the future while leaving the people who built our past behind!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16061,
        "fields": {
            "question": 16058,
            "description": "I'd slow down any rigid mandate until our supply chains and charging networks are ready to go. Workers shouldn't pay the price for a deadline set in Washington. We can get there, but we have to bring workers along..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16063,
        "fields": {
            "question": 16058,
            "description": "C'mon... we're in a climate emergency, and we have to move fast on EVs. I'll fight for big investments and support for workers who are displaced, but we can't slow down. The future needs to be electric."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16065,
        "fields": {
            "question": 16058,
            "description": "I'd put tariffs on Chinese EVs and invest heavily in battery plants here at home. That protects jobs, keeps the supply chain in Michigan, and shows we won't cave to unfair competition. This is how we win."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16068,
        "fields": {
            "question": 16067,
            "description": "I want to lower what people pay right now, erase medical debt, and make sure no one goes bankrupt because they got sick. Medicare for All is where I want us to end up, and I'll show every family what they would save. We can meet people where they are and still fight for the big idea."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16070,
        "fields": {
            "question": 16067,
            "description": "Health care is a right, period. I'll fight for Medicare for All, and I won't water it down. Half-measures haven't worked for anyone, and I'm not going to pretend they will."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16072,
        "fields": {
            "question": 16067,
            "description": "Erm... a public option is a practical way to bring costs down and give people choices. I'd start there and see how far we can go. We have to build trust one step at a time, people."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16074,
        "fields": {
            "question": 16067,
            "description": "TrumpRx is a small step that won't fix a system that charges too much. I'll fight for real price controls on drugs and for coverage that doesn't depend on your job. Families deserve more than a coupon."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16077,
        "fields": {
            "question": 16076,
            "description": "No mother should have to drive an hour to deliver her baby. I'll fight for federal support for rural hospitals, more telehealth and training for doctors and nurses who want to practice here."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16079,
        "fields": {
            "question": 16076,
            "description": "Hospitals are closing because too many leaders have cut health care dollars. I'll fight to protect Medicaid and bring federal funding back to keep these doors open. We can't let rural Michigan be left behind."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16081,
        "fields": {
            "question": 16076,
            "description": "People in rural Michigan deserve healthcare just as much as people in Detroit or Grand Rapids. The politicians responsible for cuts that put these hospitals at risk need to answer for their decisions. Healthcare is a right, not a privilege!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16083,
        "fields": {
            "question": 16076,
            "description": "A hospital closing isn't a red or blue problem. I'll call the Republican mayors and county leaders in this region and ask what they need. If their ideas are good, I'll carry them to Washington, no matter whose they are."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16086,
        "fields": {
            "question": 16085,
            "description": "We have the people, and they have the money. I'll ask every Michigander who believes in this fight to chip in what they can, and I'll ask volunteers to knock doors in every county. Small donors are the reason this campaign is still standing."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16088,
        "fields": {
            "question": 16085,
            "description": "Erm... I'll take the call, and I'll be straight with you. I'd accept their help as long as I'm not beholden to it. We have to be able to compete. I'll keep fighting for reform once I'm in the Senate anyway."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16090,
        "fields": {
            "question": 16085,
            "description": "We're going to run a campaign that puts people ahead of expensive consultants and television advertisements. We'll invest in local organizing, digital outreach, and actually talking to voters where they are. Maybe that's a TikTok, maybe that's a Minecraft video, maybe it's knocking on someone's door. Whatever works! You don't need a billionaire's bank account to have a powerful message."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16092,
        "fields": {
            "question": 16085,
            "description": "I'm putting some of my own money in and asking friends to do the same. It's a one-time push, and it won't change who I answer to. We have to make sure our message gets out..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16095,
        "fields": {
            "question": 16094,
            "description": "Wow. I'm proud of who I am, I'm proud of my faith, and I'm proud of the family that raised me. But let me ask you something: are we really going to spend this campaign arguing about someone's religion instead of talking about the problems facing Michigan families? People are struggling with healthcare costs, housing, and putting food on the table. That's what deserves our attention. Michiganders deserve a campaign about their lives, not attacks on their identity."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16097,
        "fields": {
            "question": 16094,
            "description": "I'm not going to hide who I am or what I believe. My faith is an important part of my life, and it informs the way I think about justice, responsibility, and serving others. There's a principle that has always stayed with me: speak the truth, even when it's against yourself. That's the kind of accountability I believe public service requires. I'm going to be honest with the people of Michigan, and they can judge me by my actions and my record."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16099,
        "fields": {
            "question": 16094,
            "description": "Ugh... I won't dignify it with a response. Michiganders are more worried about prices and health care, and that's what I'll talk about. Let them say what they want. It won't affect me."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16101,
        "fields": {
            "question": 16094,
            "description": "Let's be honest about what's happening here. These attacks are an attempt to divide Michiganders instead of having an honest conversation about the issues that matter. Mike Rogers and his allies should have to answer for their own records, their own policies, and their own decisions. I'm not going to let manufactured divisions distract us from the real challenges facing working families. Michigan deserves better than this politics of division."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16104,
        "fields": {
            "question": 16103,
            "description": "I believe U.S. military aid shouldn't go to governments that violate human rights — common sense, yeah? And I've said we should end military aid to Israel. Though... I also want Jewish and Arab Michiganders to know I'll protect them from hate. I won't hide my views, but I'll always listen."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16106,
        "fields": {
            "question": 16103,
            "description": "I want a ceasefire, aid tied to human rights, and a path to peace that keeps everyone safe. I'm going to keep working to hold both communities' trust. We can be a voice for peace without dividing Michigan."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16108,
        "fields": {
            "question": 16103,
            "description": "C'mon... people ask me about prices and health care more than anything else. I'll keep my focus on issues that actually affect Michigan families. Foreign policy matters... but it's not why most folks are in this room."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16110,
        "fields": {
            "question": 16103,
            "description": "I'm going to hold two listening sessions, one in Dearborn and one in Oakland County, and I'll hear from everyone before I say more. These communities are both part of Michigan. I want everyone at the table."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16113,
        "fields": {
            "question": 16112,
            "description": "This war is driving up what you pay at the pump and at the grocery store, and Congress should demand a vote on it. Like, honestly, my opponent has been backstopping it. Think: are you winning? Are we winning? Is anyone winning from this war? That's the kind of policy you're gonna get from a guy who wants to be a sockpuppet for the Trump administration..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16114,
        "fields": {
            "question": 16112,
            "description": "While families are struggling to afford a tank of gas, oil companies are making enormous profits. And now, working people are being asked to bear the costs of another international conflict. That's unacceptable. I'll push for investigations into potential price-gouging, demand accountability from energy corporations, and make sure Washington understands that ordinary Americans shouldn't be paying the price for decisions they had no part in making."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16117,
        "fields": {
            "question": 16112,
            "description": "The war is hard... but c'mon, guys... we have to confront Iran. Prices will come down once the threat is gone, and we should be patient. I'm not going to promise a quick fix now..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16119,
        "fields": {
            "question": 16112,
            "description": "Let's talk about health care instead. That's what people tell me about everywhere I go, and it's the bill that hurts most. I'd rather talk about solutions to affordability than score points on foreign policy."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16122,
        "fields": {
            "question": 16121,
            "description": "I'd support a pause, and I'd work to get Michigan the money it needs for road repairs by making big corporations pay their fair share. Drivers need relief now, and potholes shouldn't be the price of it. To be honest, I'll work with anyone who wants to lower what people pay."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16124,
        "fields": {
            "question": 16121,
            "description": "Come on. A gas-tax holiday is a political gimmick, and Michiganders deserve more than gimmicks. It doesn't address the underlying problem, and it risks taking money away from the roads and infrastructure our communities depend on."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16126,
        "fields": {
            "question": 16121,
            "description": "If families are feeling the squeeze right now, then relief needs to reach families directly. A targeted rebate can put money into people's pockets much faster and more effectively than a temporary tax scheme. No more useless political announcements. They need help paying their bills now."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16128,
        "fields": {
            "question": 16121,
            "description": "Erm... I'm looking at all the options and listening to experts. I'll stand with whatever lowers prices the most. I don't want to promise something without knowing the details now."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16131,
        "fields": {
            "question": 16130,
            "description": "Wellll, it's clear Michigan voters made their position clear, and I'll defend that freedom against any national ban. No politician should stand between a woman and her doctor, really."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16133,
        "fields": {
            "question": 16130,
            "description": "I support Michigan's constitutional amendment, and I'll vote to protect it. Though I do respect that people see this differently, and I want to bring everyone into the conversation. This is deeply personal for many families..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16135,
        "fields": {
            "question": 16130,
            "description": "My focus is on the cost of living right now. People tell me they're worried about prices and jobs, and I'll talk about what I can do for them. Michigan voters already settled the question of abortion back in 2022. Other issues will have their time, I promise..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16137,
        "fields": {
            "question": 16130,
            "description": "Y'know, I'd like Mike Rogers to tell voters directly whether he'd support a national abortion limit. Michiganders deserve to know before they vote. I'll keep asking until he answers. Let's go, dude."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16140,
        "fields": {
            "question": 16139,
            "description": "Nobody should be taken from their kids without due process. I'll push for oversight so ICE follows the law, and for an immigration system that is fair and humane. We can have border security and still treat people with basic dignity, c'mon!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16142,
        "fields": {
            "question": 16139,
            "description": "I'd abolish ICE as it operates today and start over. This isn't about safety; it's about fear, and families shouldn't have to live like this... Michigan deserves a better system."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16144,
        "fields": {
            "question": 16139,
            "description": "We need secure borders, but we should go after criminals first. Families who've lived here for years, raised their kids, and paid taxes shouldn't be torn apart. We can be tough and fair at the same time."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16146,
        "fields": {
            "question": 16139,
            "description": "People are worried about prices and health care, and that's what I'll talk about. I don't want to get dragged into every headline. Let the courts and Congress do their jobs with this."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16149,
        "fields": {
            "question": 16148,
            "description": "I'm opposed. It would make it harder for eligible Americans to register and vote, and it solves a problem that barely exists!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16151,
        "fields": {
            "question": 16148,
            "description": "Okay, I'm open to voter ID as long as the IDs are free and there's a way to fix mistakes on the spot. We can protect elections and access at the same time. Common sense should guide us here."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16153,
        "fields": {
            "question": 16148,
            "description": "Honestly, I'd support the SAVE Act. We need to make sure our elections are secure and trusted. Everyone should be able to see that the system works. Democracy needs things like this to protect it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16155,
        "fields": {
            "question": 16148,
            "description": "I'm focused on jobs and costs, not process fights. I'll let the experts weigh in. Please, people, don't tell me this is what keeps them up at night."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16158,
        "fields": {
            "question": 16157,
            "description": "You know I'm showing up! Michiganders deserve to hear from candidates who actually wanna answer some questions, and I'll use the time to talk about costs and health care. If my opponent doesn't want to be there, that's his choice."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16160,
        "fields": {
            "question": 16157,
            "description": "If he's not going, I'm not going either. I'd rather spend my night with voters instead. I won't waste my time going to a debate with an empty podium."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16161,
        "fields": {
            "question": 16157,
            "description": "I'll show up. I'll be there, and I'll even leave an empty chair on that stage. Because the voters deserve to hear where we stand, what we believe, and what we're actually going to do for them. I'll make my case either way, but the people of Michigan deserve that conversation."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16165,
        "fields": {
            "question": 16164,
            "description": "Really?? That's a deeply shameful accusation, and I think the people of Michigan deserve better than that kind of politics. I'm proud of my record of public service, and I'm proud of the principles that guide me. You can question my policies, challenge my decisions, and disagree with my positions. That's democracy. But don't confuse a legitimate political disagreement with an attack on someone's identity. I'll keep answering to the people of Michigan, and I'll keep doing the work."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16167,
        "fields": {
            "question": 16164,
            "description": "You really wanna know? Fine. Here's my record: years in public service, working with Republicans and Democrats, and a record of putting Michiganders first. I'll make it all public so everyone can see. I have nothing to hide, bro."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16169,
        "fields": {
            "question": 16164,
            "description": "Okayyy... I've heard worse... and I'll take it. Let's get back to gas prices and health care, because those are the things that matter to families. Not some lousy insults..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16171,
        "fields": {
            "question": 16164,
            "description": "I won't dignify that with a response. I'll let Michiganders decide who's telling the truth. We don't need to stay on this any longer. Let's continue."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16174,
        "fields": {
            "question": 16173,
            "description": "To everyone who voted for Haley Stevens: c'mon, we want the same things: lower costs and a check on Donald Trump. I'll fight for you, and I'm asking for your vote. Let's work together to build a Michigan that works for everyone."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16176,
        "fields": {
            "question": 16173,
            "description": "Look, Haley Stevens has a record, and that record deserves scrutiny just like mine does. Michiganders shouldn't have to guess where we stand or what we intend to fight for. I'm going to be clear about where we disagree, what I believe needs to change, and why I think working families deserve a stronger voice in Washington. Definitely not someone who has taken over $30 million from AIPAC..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16178,
        "fields": {
            "question": 16173,
            "description": "Yeah... I'm not going to respond to his appeal. I'll keep talking about costs and health care, and I'll trust voters to decide. I feel that's the best way to earn their trust and win crossover voters from the other side."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16181,
        "fields": {
            "question": 16180,
            "description": "Money out of politics, money in your pocket. I'll take on corporations, end the war that's raising your prices, and make sure health care is a right. I'm asking for your help. Let's make a change."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16183,
        "fields": {
            "question": 16180,
            "description": "I'm fighting for Medicare for All and an end to medical debt. Health care shouldn't depend on your zip code or your job. Let's make it a right, together."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16185,
        "fields": {
            "question": 16180,
            "description": "Michigan has a chance to be a check on this administration. Vote for a Senate that works for you, not for power. Your vote is your voice."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16187,
        "fields": {
            "question": 16180,
            "description": "My opponent has stood with this administration on tariffs and war. Michiganders can do better. I'm asking you to choose a different path."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16190,
        "fields": {
            "question": 16189,
            "description": "I'll head north to listen about prices, clinics, and doctors. I'll sit in diners, visit small businesses, and ask what we can do to help. You deserve to be heard, mah country brothers."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16192,
        "fields": {
            "question": 16189,
            "description": "I'll spend my time getting out the vote in our strongholds and finishing the job there. We win by turning out the people who are with us. I'll come north... when I can."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16194,
        "fields": {
            "question": 16189,
            "description": "I'll talk about culture-war issues to connect with rural voters and show I'm not who they've been told I am. I think I have more in common with them than they think! I'm going to meet them where they are."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16196,
        "fields": {
            "question": 16189,
            "description": "I'm meeting small-business owners, hunters, and anglers in small towns. No cameras, no script, just conversation. I want people to see that I'm one of them."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16199,
        "fields": {
            "question": 16198,
            "description": "Listen... I'm grateful for Representative Stevens' service, and I'll keep talking about the issues that matter to families. The people of Michigan are who I answer to. I'm going to keep fighting for them, only them."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16201,
        "fields": {
            "question": 16198,
            "description": "Wow. This is a betrayal of the Democrats who trusted her! When voters put their trust in a party, they expect their representatives to take that responsibility seriously. I'm disappointed, and I think the people who supported her deserve an explanation..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16203,
        "fields": {
            "question": 16198,
            "description": "I've asked Governor Whitmer and Senator Peters to rally Democrats this weekend. We're going to turn this into a turnout moment. We'll show Michigan that our party is united. Let's go!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16206,
        "fields": {
            "question": 16205,
            "description": "Team, put every spare dollar into turnout in Detroit and Wayne County: door knockers, text banks, rides to the polls. A voter we mobilize counts just as much as a voter we persuade. Let's make sure no one stays home."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16207,
        "fields": {
            "question": 16205,
            "description": "This race will be won in the suburbs. Put the money into TV and mail aimed at independents and Republicans in Macomb and Oakland who are unsure about my opponent. Persuade them and give them permission to cross over."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16208,
        "fields": {
            "question": 16205,
            "description": "Let's go to Grand Rapids and spend some time in the rest of West Michigan. There are plenty of places out there where our party could stand to do a little more campaigning. If we can lose by less there, it changes the whole map. Show people we're listening to them."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16209,
        "fields": {
            "question": 16205,
            "description": "Everyone's fighting over the cities, but nobody's talking to small-town Michigan. I want radio, local papers and a bus tour through the counties that haven't seen a Democrat in years. We won't win them all, but if we lose by 20 instead of 40, that changes the whole game..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16211,
        "fields": {
            "question": 16210,
            "description": "Michigan is a state of mechanics, nurses and builders. Tomorrow, you have the power to decide what kind of future we build: good jobs, affordable care and a politics that works for you. Your vote is your voice. It's your power. Use it tomorrow."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16213,
        "fields": {
            "question": 16210,
            "description": "Tomorrow is a referendum on who shows up for you. Go vote, bring a friend and don't let anyone tell you your vote doesn't matter. This is our moment. Ride to the polls."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16215,
        "fields": {
            "question": 16210,
            "description": "I'm so proud of this campaign. I'll be home with my family tomorrow, and I'll trust the voters. Whatever happens, I'm grateful to every Michigander who believed in this."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 16217,
        "fields": {
            "question": 16210,
            "description": "I'm not asking you to vote for a party. I'm asking you to vote for the Michigan you want to leave your kids. Bring one neighbor, one friend, one relative with you, even if you disagree with them. That's how we win this."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 108001,
        "fields": {
            "question": 108000,
            "description": "Look, if you're gonna build a data center here, it needs to be built with union labor, it shouldn't touch our water, and it sure as hell shouldn't raise our electric bills. The company needs to sign an agreement with the community and face penalties if it breaks that agreement. I'll fight to put those requirements into federal law."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 108002,
        "fields": {
            "question": 108000,
            "description": "I'd support a moratorium on new data centers in Michigan until we have some real protections in place. A year sounds nice, but what happens if we get to the end of that year and still don't have any rules?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 108003,
        "fields": {
            "question": 108000,
            "description": "I'd let the towns decide whether they want 'em. In Washington, I'll work to make sure the companies pay for any new power infrastructure they need. I don't think the federal government ought to be telling Saline what it can and can't build."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 170021,
        "fields": {
            "question": 170020,
            "description": "Wow... I should've known this was coming. I suppose she has the right to raise her concerns. I'll distance myself from the ad, and if my rhetoric has caused genuine offense, I owe the people an apology. The last thing we need is a public dispute right before the election."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 170022,
        "fields": {
            "question": 170020,
            "description": "Wow. With all due respect, Congresswoman Stevens, you endorsed my campaign because you believed in giving Michigan voters a choice. I appreciate the support, but I'm not going to rewrite my platform just to keep an endorsement. I stand by what I said."
        }
    }
];

campaignTrail_temp.states_json = [
    {
        "model": "campaign_trail.state",
        "pk": 15258,
        "fields": {
            "name": "Alcona",
            "abbr": "Alcona",
            "electoral_votes": 1,
            "popular_votes": 6269,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15266,
        "fields": {
            "name": "Alger",
            "abbr": "Alger",
            "electoral_votes": 1,
            "popular_votes": 4419,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15274,
        "fields": {
            "name": "Allegan",
            "abbr": "Allegan",
            "electoral_votes": 1,
            "popular_votes": 60982,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15282,
        "fields": {
            "name": "Alpena",
            "abbr": "Alpena",
            "electoral_votes": 1,
            "popular_votes": 13863,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15290,
        "fields": {
            "name": "Antrim",
            "abbr": "Antrim",
            "electoral_votes": 1,
            "popular_votes": 14372,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15298,
        "fields": {
            "name": "Arenac",
            "abbr": "Arenac",
            "electoral_votes": 1,
            "popular_votes": 7378,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15306,
        "fields": {
            "name": "Baraga",
            "abbr": "Baraga",
            "electoral_votes": 1,
            "popular_votes": 3508,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15314,
        "fields": {
            "name": "Barry",
            "abbr": "Barry",
            "electoral_votes": 1,
            "popular_votes": 31507,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15322,
        "fields": {
            "name": "Bay",
            "abbr": "Bay",
            "electoral_votes": 1,
            "popular_votes": 49782,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15330,
        "fields": {
            "name": "Benzie",
            "abbr": "Benzie",
            "electoral_votes": 1,
            "popular_votes": 11090,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15338,
        "fields": {
            "name": "Berrien",
            "abbr": "Berrien",
            "electoral_votes": 1,
            "popular_votes": 68695,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15346,
        "fields": {
            "name": "Branch",
            "abbr": "Branch",
            "electoral_votes": 1,
            "popular_votes": 16836,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15354,
        "fields": {
            "name": "Calhoun",
            "abbr": "Calhoun",
            "electoral_votes": 1,
            "popular_votes": 54534,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15362,
        "fields": {
            "name": "Cass",
            "abbr": "Cass",
            "electoral_votes": 1,
            "popular_votes": 21842,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15370,
        "fields": {
            "name": "Charlevoix",
            "abbr": "Charlevoix",
            "electoral_votes": 1,
            "popular_votes": 14967,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15386,
        "fields": {
            "name": "Cheboygan",
            "abbr": "Cheboygan",
            "electoral_votes": 1,
            "popular_votes": 13579,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15394,
        "fields": {
            "name": "Chippewa",
            "abbr": "Chippewa",
            "electoral_votes": 1,
            "popular_votes": 15090,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15418,
        "fields": {
            "name": "Clare",
            "abbr": "Clare",
            "electoral_votes": 1,
            "popular_votes": 14236,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15426,
        "fields": {
            "name": "Clinton",
            "abbr": "Clinton",
            "electoral_votes": 1,
            "popular_votes": 43458,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15434,
        "fields": {
            "name": "Crawford",
            "abbr": "Crawford",
            "electoral_votes": 1,
            "popular_votes": 6945,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15442,
        "fields": {
            "name": "Delta",
            "abbr": "Delta",
            "electoral_votes": 1,
            "popular_votes": 17922,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15450,
        "fields": {
            "name": "Dickinson",
            "abbr": "Dickinson",
            "electoral_votes": 1,
            "popular_votes": 11843,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15458,
        "fields": {
            "name": "Eaton",
            "abbr": "Eaton",
            "electoral_votes": 1,
            "popular_votes": 55336,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15466,
        "fields": {
            "name": "Emmet",
            "abbr": "Emmet",
            "electoral_votes": 1,
            "popular_votes": 19600,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15474,
        "fields": {
            "name": "Genesee",
            "abbr": "Genesee",
            "electoral_votes": 1,
            "popular_votes": 181527,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15482,
        "fields": {
            "name": "Gladwin",
            "abbr": "Gladwin",
            "electoral_votes": 1,
            "popular_votes": 12575,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15490,
        "fields": {
            "name": "Gogebic",
            "abbr": "Gogebic",
            "electoral_votes": 1,
            "popular_votes": 6565,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15498,
        "fields": {
            "name": "Grand Traverse",
            "abbr": "Grand Traverse",
            "electoral_votes": 1,
            "popular_votes": 54236,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15514,
        "fields": {
            "name": "Gratiot",
            "abbr": "Gratiot",
            "electoral_votes": 1,
            "popular_votes": 15792,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15522,
        "fields": {
            "name": "Hillsdale",
            "abbr": "Hillsdale",
            "electoral_votes": 1,
            "popular_votes": 19254,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15530,
        "fields": {
            "name": "Houghton",
            "abbr": "Houghton",
            "electoral_votes": 1,
            "popular_votes": 16449,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15538,
        "fields": {
            "name": "Huron",
            "abbr": "Huron",
            "electoral_votes": 1,
            "popular_votes": 15638,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15546,
        "fields": {
            "name": "Ingham",
            "abbr": "Ingham",
            "electoral_votes": 1,
            "popular_votes": 131682,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15554,
        "fields": {
            "name": "Ionia",
            "abbr": "Ionia",
            "electoral_votes": 1,
            "popular_votes": 27574,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15562,
        "fields": {
            "name": "Iosco",
            "abbr": "Iosco",
            "electoral_votes": 1,
            "popular_votes": 12753,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15570,
        "fields": {
            "name": "Iron",
            "abbr": "Iron",
            "electoral_votes": 1,
            "popular_votes": 5677,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15578,
        "fields": {
            "name": "Isabella",
            "abbr": "Isabella",
            "electoral_votes": 1,
            "popular_votes": 26060,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15586,
        "fields": {
            "name": "Jackson",
            "abbr": "Jackson",
            "electoral_votes": 1,
            "popular_votes": 68182,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15594,
        "fields": {
            "name": "Kalamazoo",
            "abbr": "Kalamazoo",
            "electoral_votes": 1,
            "popular_votes": 125913,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15602,
        "fields": {
            "name": "Kalkaska",
            "abbr": "Kalkaska",
            "electoral_votes": 1,
            "popular_votes": 9242,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15610,
        "fields": {
            "name": "Kent",
            "abbr": "Kent",
            "electoral_votes": 1,
            "popular_votes": 325219,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15618,
        "fields": {
            "name": "Keweenaw",
            "abbr": "Keweenaw",
            "electoral_votes": 1,
            "popular_votes": 1388,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15634,
        "fields": {
            "name": "Lake",
            "abbr": "Lake",
            "electoral_votes": 1,
            "popular_votes": 5595,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15642,
        "fields": {
            "name": "Lapeer",
            "abbr": "Lapeer",
            "electoral_votes": 1,
            "popular_votes": 44985,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15650,
        "fields": {
            "name": "Leelanau",
            "abbr": "Leelanau",
            "electoral_votes": 1,
            "popular_votes": 15934,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15666,
        "fields": {
            "name": "Lenawee",
            "abbr": "Lenawee",
            "electoral_votes": 1,
            "popular_votes": 44328,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15674,
        "fields": {
            "name": "Livingston",
            "abbr": "Livingston",
            "electoral_votes": 1,
            "popular_votes": 113602,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15682,
        "fields": {
            "name": "Luce",
            "abbr": "Luce",
            "electoral_votes": 1,
            "popular_votes": 2366,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15690,
        "fields": {
            "name": "Mackinac",
            "abbr": "Mackinac",
            "electoral_votes": 1,
            "popular_votes": 6040,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15706,
        "fields": {
            "name": "Macomb",
            "abbr": "Macomb",
            "electoral_votes": 1,
            "popular_votes": 418575,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15714,
        "fields": {
            "name": "Manistee",
            "abbr": "Manistee",
            "electoral_votes": 1,
            "popular_votes": 12932,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15722,
        "fields": {
            "name": "Marquette",
            "abbr": "Marquette",
            "electoral_votes": 1,
            "popular_votes": 33611,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15730,
        "fields": {
            "name": "Mason",
            "abbr": "Mason",
            "electoral_votes": 1,
            "popular_votes": 15415,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15738,
        "fields": {
            "name": "Mecosta",
            "abbr": "Mecosta",
            "electoral_votes": 1,
            "popular_votes": 18446,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15746,
        "fields": {
            "name": "Menominee",
            "abbr": "Menominee",
            "electoral_votes": 1,
            "popular_votes": 10260,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15754,
        "fields": {
            "name": "Midland",
            "abbr": "Midland",
            "electoral_votes": 1,
            "popular_votes": 42230,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15762,
        "fields": {
            "name": "Missaukee",
            "abbr": "Missaukee",
            "electoral_votes": 1,
            "popular_votes": 7397,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15770,
        "fields": {
            "name": "Monroe",
            "abbr": "Monroe",
            "electoral_votes": 1,
            "popular_votes": 74033,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15778,
        "fields": {
            "name": "Montcalm",
            "abbr": "Montcalm",
            "electoral_votes": 1,
            "popular_votes": 27688,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15786,
        "fields": {
            "name": "Montmorency",
            "abbr": "Montmorency",
            "electoral_votes": 1,
            "popular_votes": 5322,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15794,
        "fields": {
            "name": "Muskegon",
            "abbr": "Muskegon",
            "electoral_votes": 1,
            "popular_votes": 79273,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15802,
        "fields": {
            "name": "Newaygo",
            "abbr": "Newaygo",
            "electoral_votes": 1,
            "popular_votes": 23613,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15810,
        "fields": {
            "name": "Oakland",
            "abbr": "Oakland",
            "electoral_votes": 1,
            "popular_votes": 672261,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15818,
        "fields": {
            "name": "Oceana",
            "abbr": "Oceana",
            "electoral_votes": 1,
            "popular_votes": 12629,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15826,
        "fields": {
            "name": "Ogemaw",
            "abbr": "Ogemaw",
            "electoral_votes": 1,
            "popular_votes": 10317,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15834,
        "fields": {
            "name": "Ontonagon",
            "abbr": "Ontonagon",
            "electoral_votes": 1,
            "popular_votes": 3163,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15842,
        "fields": {
            "name": "Osceola",
            "abbr": "Osceola",
            "electoral_votes": 1,
            "popular_votes": 10681,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15850,
        "fields": {
            "name": "Oscoda",
            "abbr": "Oscoda",
            "electoral_votes": 1,
            "popular_votes": 4337,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15858,
        "fields": {
            "name": "Otsego",
            "abbr": "Otsego",
            "electoral_votes": 1,
            "popular_votes": 12952,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15866,
        "fields": {
            "name": "Ottawa",
            "abbr": "Ottawa",
            "electoral_votes": 1,
            "popular_votes": 156719,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15874,
        "fields": {
            "name": "Presque Isle",
            "abbr": "Presque Isle",
            "electoral_votes": 1,
            "popular_votes": 7276,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15882,
        "fields": {
            "name": "Roscommon",
            "abbr": "Roscommon",
            "electoral_votes": 1,
            "popular_votes": 13287,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15890,
        "fields": {
            "name": "Saginaw",
            "abbr": "Saginaw",
            "electoral_votes": 1,
            "popular_votes": 85944,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15898,
        "fields": {
            "name": "Saint Joseph",
            "abbr": "Saint Joseph",
            "electoral_votes": 1,
            "popular_votes": 23527,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15906,
        "fields": {
            "name": "Sanilac",
            "abbr": "Sanilac",
            "electoral_votes": 1,
            "popular_votes": 18492,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15914,
        "fields": {
            "name": "Schoolcraft",
            "abbr": "Schoolcraft",
            "electoral_votes": 1,
            "popular_votes": 4010,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15922,
        "fields": {
            "name": "Shiawassee",
            "abbr": "Shiawassee",
            "electoral_votes": 1,
            "popular_votes": 33014,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15930,
        "fields": {
            "name": "Saint Clair",
            "abbr": "Saint Clair",
            "electoral_votes": 1,
            "popular_votes": 79597,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15938,
        "fields": {
            "name": "Tuscola",
            "abbr": "Tuscola",
            "electoral_votes": 1,
            "popular_votes": 24416,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15946,
        "fields": {
            "name": "Van Buren",
            "abbr": "Van Buren",
            "electoral_votes": 1,
            "popular_votes": 33651,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15954,
        "fields": {
            "name": "Washtenaw",
            "abbr": "Washtenaw",
            "electoral_votes": 1,
            "popular_votes": 200955,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15962,
        "fields": {
            "name": "Wayne",
            "abbr": "Wayne",
            "electoral_votes": 1,
            "popular_votes": 740086,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 15970,
        "fields": {
            "name": "Wexford",
            "abbr": "Wexford",
            "electoral_votes": 1,
            "popular_votes": 15665,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 47
        }
    }
];

campaignTrail_temp.issues_json = [
    {
        "model": "campaign_trail.issue",
        "pk": 47,
        "fields": {
            "name": "Affordability",
            "description": "",
            "stance_1": "Set The Prices!",
            "stance_desc_1": "",
            "stance_2": "Wealth Tax!",
            "stance_desc_2": "",
            "stance_3": "Wealth Tax!",
            "stance_desc_3": "",
            "stance_4": "Just Make It Cheap...",
            "stance_desc_4": "",
            "stance_5": "Deregulate!",
            "stance_desc_5": "",
            "stance_6": "Deregulate!",
            "stance_desc_6": "",
            "stance_7": "Bring The Tax Cuts!",
            "stance_desc_7": "",
            "election": 47
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 48,
        "fields": {
            "name": "Healthcare",
            "description": "",
            "stance_1": "Medicare For All!!!",
            "stance_desc_1": "",
            "stance_2": "Universal Healthcare!",
            "stance_desc_2": "",
            "stance_3": "Universal Healthcare!",
            "stance_desc_3": "",
            "stance_4": "Just Cure Me...",
            "stance_desc_4": "",
            "stance_5": "Leave It Alone!",
            "stance_desc_5": "",
            "stance_6": "Leave It Alone!",
            "stance_desc_6": "",
            "stance_7": "Competition!",
            "stance_desc_7": "",
            "election": 47
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 49,
        "fields": {
            "name": "Immigration",
            "description": "",
            "stance_1": "Bring 'Em In!",
            "stance_desc_1": "",
            "stance_2": "Welcome!",
            "stance_desc_2": "",
            "stance_3": "Welcome!",
            "stance_desc_3": "",
            "stance_4": "Whatever...",
            "stance_desc_4": "",
            "stance_5": "Stay Out!",
            "stance_desc_5": "",
            "stance_6": "Stay Out!",
            "stance_desc_6": "",
            "stance_7": "Get Out!",
            "stance_desc_7": "",
            "election": 47
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 50,
        "fields": {
            "name": "Abortion",
            "description": "",
            "stance_1": "Abort!",
            "stance_desc_1": "",
            "stance_2": "Choice!",
            "stance_desc_2": "",
            "stance_3": "Choice!",
            "stance_desc_3": "",
            "stance_4": "Don't Care...",
            "stance_desc_4": "",
            "stance_5": "Life!",
            "stance_desc_5": "",
            "stance_6": "Life!",
            "stance_desc_6": "",
            "stance_7": "Protect!!",
            "stance_desc_7": "",
            "election": 47
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 51,
        "fields": {
            "name": "Industry",
            "description": "",
            "stance_1": "Let's Go Trade!",
            "stance_desc_1": "",
            "stance_2": "No Tariffs!",
            "stance_desc_2": "",
            "stance_3": "No Tariffs!",
            "stance_desc_3": "",
            "stance_4": "Just Get Money...",
            "stance_desc_4": "",
            "stance_5": "Go Tariffs!",
            "stance_desc_5": "",
            "stance_6": "Go Tariffs!",
            "stance_desc_6": "",
            "stance_7": "America-First!!!",
            "stance_desc_7": "",
            "election": 47
        }
    }
];

campaignTrail_temp.state_issue_score_json = [
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15261,
        "fields": {
            "state": 15258,
            "issue": 47,
            "state_issue_score": 0.05407,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15262,
        "fields": {
            "state": 15258,
            "issue": 48,
            "state_issue_score": -0.10763,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15263,
        "fields": {
            "state": 15258,
            "issue": 49,
            "state_issue_score": 0.56496,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15264,
        "fields": {
            "state": 15258,
            "issue": 50,
            "state_issue_score": 0.2,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15265,
        "fields": {
            "state": 15258,
            "issue": 51,
            "state_issue_score": 0.01747,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15269,
        "fields": {
            "state": 15266,
            "issue": 47,
            "state_issue_score": -0.05388,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15270,
        "fields": {
            "state": 15266,
            "issue": 48,
            "state_issue_score": -0.23132,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15271,
        "fields": {
            "state": 15266,
            "issue": 49,
            "state_issue_score": 0.30633,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15272,
        "fields": {
            "state": 15266,
            "issue": 50,
            "state_issue_score": -0.03,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15273,
        "fields": {
            "state": 15266,
            "issue": 51,
            "state_issue_score": -0.059,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15277,
        "fields": {
            "state": 15274,
            "issue": 47,
            "state_issue_score": -0.01623,
            "weight": 0.52
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15278,
        "fields": {
            "state": 15274,
            "issue": 48,
            "state_issue_score": -0.11818,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15279,
        "fields": {
            "state": 15274,
            "issue": 49,
            "state_issue_score": 0.39652,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15280,
        "fields": {
            "state": 15274,
            "issue": 50,
            "state_issue_score": 0.1875,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15281,
        "fields": {
            "state": 15274,
            "issue": 51,
            "state_issue_score": -0.03233,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15285,
        "fields": {
            "state": 15282,
            "issue": 47,
            "state_issue_score": -0.01127,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15286,
        "fields": {
            "state": 15282,
            "issue": 48,
            "state_issue_score": -0.18249,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15287,
        "fields": {
            "state": 15282,
            "issue": 49,
            "state_issue_score": 0.40842,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15288,
        "fields": {
            "state": 15282,
            "issue": 50,
            "state_issue_score": 0.1475,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15289,
        "fields": {
            "state": 15282,
            "issue": 51,
            "state_issue_score": -0.02881,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15293,
        "fields": {
            "state": 15290,
            "issue": 47,
            "state_issue_score": -0.03026,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15294,
        "fields": {
            "state": 15290,
            "issue": 48,
            "state_issue_score": -0.20426,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15295,
        "fields": {
            "state": 15290,
            "issue": 49,
            "state_issue_score": 0.36292,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15296,
        "fields": {
            "state": 15290,
            "issue": 50,
            "state_issue_score": 0.0775,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15297,
        "fields": {
            "state": 15290,
            "issue": 51,
            "state_issue_score": -0.04227,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15301,
        "fields": {
            "state": 15298,
            "issue": 47,
            "state_issue_score": 0.03973,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15302,
        "fields": {
            "state": 15298,
            "issue": 48,
            "state_issue_score": -0.12406,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15303,
        "fields": {
            "state": 15298,
            "issue": 49,
            "state_issue_score": 0.5306,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15304,
        "fields": {
            "state": 15298,
            "issue": 50,
            "state_issue_score": 0.1525,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15305,
        "fields": {
            "state": 15298,
            "issue": 51,
            "state_issue_score": 0.00731,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15309,
        "fields": {
            "state": 15306,
            "issue": 47,
            "state_issue_score": -0.00557,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15310,
        "fields": {
            "state": 15306,
            "issue": 48,
            "state_issue_score": -0.17596,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15311,
        "fields": {
            "state": 15306,
            "issue": 49,
            "state_issue_score": 0.42208,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15312,
        "fields": {
            "state": 15306,
            "issue": 50,
            "state_issue_score": 0.165,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15313,
        "fields": {
            "state": 15306,
            "issue": 51,
            "state_issue_score": -0.02478,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15317,
        "fields": {
            "state": 15314,
            "issue": 47,
            "state_issue_score": 0.01495,
            "weight": 0.52
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15318,
        "fields": {
            "state": 15314,
            "issue": 48,
            "state_issue_score": -0.08245,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15319,
        "fields": {
            "state": 15314,
            "issue": 49,
            "state_issue_score": 0.47124,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15320,
        "fields": {
            "state": 15314,
            "issue": 50,
            "state_issue_score": 0.1825,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15321,
        "fields": {
            "state": 15314,
            "issue": 51,
            "state_issue_score": -0.01024,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15325,
        "fields": {
            "state": 15322,
            "issue": 47,
            "state_issue_score": -0.13051,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15326,
        "fields": {
            "state": 15322,
            "issue": 48,
            "state_issue_score": -0.19757,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15327,
        "fields": {
            "state": 15322,
            "issue": 49,
            "state_issue_score": 0.23054,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15328,
        "fields": {
            "state": 15322,
            "issue": 50,
            "state_issue_score": -0.08,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15329,
        "fields": {
            "state": 15322,
            "issue": 51,
            "state_issue_score": -0.20141,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15333,
        "fields": {
            "state": 15330,
            "issue": 47,
            "state_issue_score": -0.10564,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15334,
        "fields": {
            "state": 15330,
            "issue": 48,
            "state_issue_score": -0.29063,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15335,
        "fields": {
            "state": 15330,
            "issue": 49,
            "state_issue_score": 0.18233,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15336,
        "fields": {
            "state": 15330,
            "issue": 50,
            "state_issue_score": -0.1575,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15337,
        "fields": {
            "state": 15330,
            "issue": 51,
            "state_issue_score": -0.09566,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15341,
        "fields": {
            "state": 15338,
            "issue": 47,
            "state_issue_score": -0.14857,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15342,
        "fields": {
            "state": 15338,
            "issue": 48,
            "state_issue_score": -0.21825,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15343,
        "fields": {
            "state": 15338,
            "issue": 49,
            "state_issue_score": 0.18729,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15344,
        "fields": {
            "state": 15338,
            "issue": 50,
            "state_issue_score": 0.0025,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15345,
        "fields": {
            "state": 15338,
            "issue": 51,
            "state_issue_score": -0.21419,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15349,
        "fields": {
            "state": 15346,
            "issue": 47,
            "state_issue_score": 0.04948,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15350,
        "fields": {
            "state": 15346,
            "issue": 48,
            "state_issue_score": -0.11289,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15351,
        "fields": {
            "state": 15346,
            "issue": 49,
            "state_issue_score": 0.55395,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15352,
        "fields": {
            "state": 15346,
            "issue": 50,
            "state_issue_score": 0.22,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15353,
        "fields": {
            "state": 15346,
            "issue": 51,
            "state_issue_score": 0.01421,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15357,
        "fields": {
            "state": 15354,
            "issue": 47,
            "state_issue_score": -0.12816,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15358,
        "fields": {
            "state": 15354,
            "issue": 48,
            "state_issue_score": -0.19487,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15359,
        "fields": {
            "state": 15354,
            "issue": 49,
            "state_issue_score": 0.23619,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15360,
        "fields": {
            "state": 15354,
            "issue": 50,
            "state_issue_score": -0.05,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15361,
        "fields": {
            "state": 15354,
            "issue": 51,
            "state_issue_score": -0.19974,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15365,
        "fields": {
            "state": 15362,
            "issue": 47,
            "state_issue_score": 0.01714,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15366,
        "fields": {
            "state": 15362,
            "issue": 48,
            "state_issue_score": -0.14995,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15367,
        "fields": {
            "state": 15362,
            "issue": 49,
            "state_issue_score": 0.47647,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15368,
        "fields": {
            "state": 15362,
            "issue": 50,
            "state_issue_score": 0.1975,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15369,
        "fields": {
            "state": 15362,
            "issue": 51,
            "state_issue_score": -0.0087,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15373,
        "fields": {
            "state": 15370,
            "issue": 47,
            "state_issue_score": -0.06347,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15374,
        "fields": {
            "state": 15370,
            "issue": 48,
            "state_issue_score": -0.24231,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15375,
        "fields": {
            "state": 15370,
            "issue": 49,
            "state_issue_score": 0.28336,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15376,
        "fields": {
            "state": 15370,
            "issue": 50,
            "state_issue_score": 0.0125,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15377,
        "fields": {
            "state": 15370,
            "issue": 51,
            "state_issue_score": -0.06579,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15389,
        "fields": {
            "state": 15386,
            "issue": 47,
            "state_issue_score": 0.0045,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15390,
        "fields": {
            "state": 15386,
            "issue": 48,
            "state_issue_score": -0.16443,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15391,
        "fields": {
            "state": 15386,
            "issue": 49,
            "state_issue_score": 0.4462,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15392,
        "fields": {
            "state": 15386,
            "issue": 50,
            "state_issue_score": 0.1575,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15393,
        "fields": {
            "state": 15386,
            "issue": 51,
            "state_issue_score": -0.01765,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15397,
        "fields": {
            "state": 15394,
            "issue": 47,
            "state_issue_score": -0.03302,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15398,
        "fields": {
            "state": 15394,
            "issue": 48,
            "state_issue_score": -0.20741,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15399,
        "fields": {
            "state": 15394,
            "issue": 49,
            "state_issue_score": 0.35632,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15400,
        "fields": {
            "state": 15394,
            "issue": 50,
            "state_issue_score": 0.03,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15401,
        "fields": {
            "state": 15394,
            "issue": 51,
            "state_issue_score": -0.04422,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15421,
        "fields": {
            "state": 15418,
            "issue": 47,
            "state_issue_score": 0.03071,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15422,
        "fields": {
            "state": 15418,
            "issue": 48,
            "state_issue_score": -0.1344,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15423,
        "fields": {
            "state": 15418,
            "issue": 49,
            "state_issue_score": 0.50899,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15424,
        "fields": {
            "state": 15418,
            "issue": 50,
            "state_issue_score": 0.13,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15425,
        "fields": {
            "state": 15418,
            "issue": 51,
            "state_issue_score": 0.00092,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15429,
        "fields": {
            "state": 15426,
            "issue": 47,
            "state_issue_score": -0.10722,
            "weight": 0.52
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15430,
        "fields": {
            "state": 15426,
            "issue": 48,
            "state_issue_score": -0.22244,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15431,
        "fields": {
            "state": 15426,
            "issue": 49,
            "state_issue_score": 0.17854,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15432,
        "fields": {
            "state": 15426,
            "issue": 50,
            "state_issue_score": -0.05,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15433,
        "fields": {
            "state": 15426,
            "issue": 51,
            "state_issue_score": -0.09678,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15437,
        "fields": {
            "state": 15434,
            "issue": 47,
            "state_issue_score": 0.01105,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15438,
        "fields": {
            "state": 15434,
            "issue": 48,
            "state_issue_score": -0.15692,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15439,
        "fields": {
            "state": 15434,
            "issue": 49,
            "state_issue_score": 0.4619,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15440,
        "fields": {
            "state": 15434,
            "issue": 50,
            "state_issue_score": 0.025,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15441,
        "fields": {
            "state": 15434,
            "issue": 51,
            "state_issue_score": -0.013,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15445,
        "fields": {
            "state": 15442,
            "issue": 47,
            "state_issue_score": -0.00383,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15446,
        "fields": {
            "state": 15442,
            "issue": 48,
            "state_issue_score": -0.17397,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15447,
        "fields": {
            "state": 15442,
            "issue": 49,
            "state_issue_score": 0.42625,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15448,
        "fields": {
            "state": 15442,
            "issue": 50,
            "state_issue_score": 0.1925,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15449,
        "fields": {
            "state": 15442,
            "issue": 51,
            "state_issue_score": -0.02354,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15453,
        "fields": {
            "state": 15450,
            "issue": 47,
            "state_issue_score": 0.02344,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15454,
        "fields": {
            "state": 15450,
            "issue": 48,
            "state_issue_score": -0.14273,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15455,
        "fields": {
            "state": 15450,
            "issue": 49,
            "state_issue_score": 0.49157,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15456,
        "fields": {
            "state": 15450,
            "issue": 50,
            "state_issue_score": 0.235,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15457,
        "fields": {
            "state": 15450,
            "issue": 51,
            "state_issue_score": -0.00423,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15461,
        "fields": {
            "state": 15458,
            "issue": 47,
            "state_issue_score": -0.18118,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15462,
        "fields": {
            "state": 15458,
            "issue": 48,
            "state_issue_score": -0.25563,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15463,
        "fields": {
            "state": 15458,
            "issue": 49,
            "state_issue_score": 0.10914,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15464,
        "fields": {
            "state": 15458,
            "issue": 50,
            "state_issue_score": -0.1475,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15465,
        "fields": {
            "state": 15458,
            "issue": 51,
            "state_issue_score": -0.2373,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15469,
        "fields": {
            "state": 15466,
            "issue": 47,
            "state_issue_score": -0.092,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15470,
        "fields": {
            "state": 15466,
            "issue": 48,
            "state_issue_score": -0.275,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15471,
        "fields": {
            "state": 15466,
            "issue": 49,
            "state_issue_score": 0.215,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15472,
        "fields": {
            "state": 15466,
            "issue": 50,
            "state_issue_score": -0.0775,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15473,
        "fields": {
            "state": 15466,
            "issue": 51,
            "state_issue_score": -0.086,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15477,
        "fields": {
            "state": 15474,
            "issue": 47,
            "state_issue_score": -0.21938,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15478,
        "fields": {
            "state": 15474,
            "issue": 48,
            "state_issue_score": -0.29939,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15479,
        "fields": {
            "state": 15474,
            "issue": 49,
            "state_issue_score": 0.01763,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15480,
        "fields": {
            "state": 15474,
            "issue": 50,
            "state_issue_score": -0.23,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15481,
        "fields": {
            "state": 15474,
            "issue": 51,
            "state_issue_score": -0.26435,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15485,
        "fields": {
            "state": 15482,
            "issue": 47,
            "state_issue_score": 0.04669,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15486,
        "fields": {
            "state": 15482,
            "issue": 48,
            "state_issue_score": -0.11609,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15487,
        "fields": {
            "state": 15482,
            "issue": 49,
            "state_issue_score": 0.54727,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15488,
        "fields": {
            "state": 15482,
            "issue": 50,
            "state_issue_score": 0.2,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15489,
        "fields": {
            "state": 15482,
            "issue": 51,
            "state_issue_score": 0.01224,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15493,
        "fields": {
            "state": 15490,
            "issue": 47,
            "state_issue_score": -0.06826,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15494,
        "fields": {
            "state": 15490,
            "issue": 48,
            "state_issue_score": -0.2478,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15495,
        "fields": {
            "state": 15490,
            "issue": 49,
            "state_issue_score": 0.27188,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15496,
        "fields": {
            "state": 15490,
            "issue": 50,
            "state_issue_score": -0.0925,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15497,
        "fields": {
            "state": 15490,
            "issue": 51,
            "state_issue_score": -0.06918,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15501,
        "fields": {
            "state": 15498,
            "issue": 47,
            "state_issue_score": -0.13902,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15502,
        "fields": {
            "state": 15498,
            "issue": 48,
            "state_issue_score": -0.32887,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15503,
        "fields": {
            "state": 15498,
            "issue": 49,
            "state_issue_score": 0.10236,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15504,
        "fields": {
            "state": 15498,
            "issue": 50,
            "state_issue_score": -0.18,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15505,
        "fields": {
            "state": 15498,
            "issue": 51,
            "state_issue_score": -0.1193,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15517,
        "fields": {
            "state": 15514,
            "issue": 47,
            "state_issue_score": -0.0007,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15518,
        "fields": {
            "state": 15514,
            "issue": 48,
            "state_issue_score": -0.17038,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15519,
        "fields": {
            "state": 15514,
            "issue": 49,
            "state_issue_score": 0.43375,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15520,
        "fields": {
            "state": 15514,
            "issue": 50,
            "state_issue_score": 0.0725,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15521,
        "fields": {
            "state": 15514,
            "issue": 51,
            "state_issue_score": -0.02133,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15525,
        "fields": {
            "state": 15522,
            "issue": 47,
            "state_issue_score": 0.09637,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15526,
        "fields": {
            "state": 15522,
            "issue": 48,
            "state_issue_score": -0.05916,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15527,
        "fields": {
            "state": 15522,
            "issue": 49,
            "state_issue_score": 0.6663,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15528,
        "fields": {
            "state": 15522,
            "issue": 50,
            "state_issue_score": 0.33,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15529,
        "fields": {
            "state": 15522,
            "issue": 51,
            "state_issue_score": 0.04743,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15533,
        "fields": {
            "state": 15530,
            "issue": 47,
            "state_issue_score": -0.06621,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15534,
        "fields": {
            "state": 15530,
            "issue": 48,
            "state_issue_score": -0.24544,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15535,
        "fields": {
            "state": 15530,
            "issue": 49,
            "state_issue_score": 0.2768,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15536,
        "fields": {
            "state": 15530,
            "issue": 50,
            "state_issue_score": 0.03,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15537,
        "fields": {
            "state": 15530,
            "issue": 51,
            "state_issue_score": -0.06773,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15541,
        "fields": {
            "state": 15538,
            "issue": 47,
            "state_issue_score": 0.04541,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15542,
        "fields": {
            "state": 15538,
            "issue": 48,
            "state_issue_score": -0.11755,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15543,
        "fields": {
            "state": 15538,
            "issue": 49,
            "state_issue_score": 0.54421,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15544,
        "fields": {
            "state": 15538,
            "issue": 50,
            "state_issue_score": 0.32,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15545,
        "fields": {
            "state": 15538,
            "issue": 51,
            "state_issue_score": 0.01133,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15549,
        "fields": {
            "state": 15546,
            "issue": 47,
            "state_issue_score": -0.33966,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15550,
        "fields": {
            "state": 15546,
            "issue": 48,
            "state_issue_score": -0.43721,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15551,
        "fields": {
            "state": 15546,
            "issue": 49,
            "state_issue_score": -0.27053,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15552,
        "fields": {
            "state": 15546,
            "issue": 50,
            "state_issue_score": -0.4925,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15553,
        "fields": {
            "state": 15546,
            "issue": 51,
            "state_issue_score": -0.34955,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15557,
        "fields": {
            "state": 15554,
            "issue": 47,
            "state_issue_score": 0.0028,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15558,
        "fields": {
            "state": 15554,
            "issue": 48,
            "state_issue_score": -0.16638,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15559,
        "fields": {
            "state": 15554,
            "issue": 49,
            "state_issue_score": 0.44212,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15560,
        "fields": {
            "state": 15554,
            "issue": 50,
            "state_issue_score": 0.1625,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15561,
        "fields": {
            "state": 15554,
            "issue": 51,
            "state_issue_score": -0.01885,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15565,
        "fields": {
            "state": 15562,
            "issue": 47,
            "state_issue_score": -0.00545,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15566,
        "fields": {
            "state": 15562,
            "issue": 48,
            "state_issue_score": -0.17583,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15567,
        "fields": {
            "state": 15562,
            "issue": 49,
            "state_issue_score": 0.42236,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15568,
        "fields": {
            "state": 15562,
            "issue": 50,
            "state_issue_score": 0.0575,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15569,
        "fields": {
            "state": 15562,
            "issue": 51,
            "state_issue_score": -0.02469,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15573,
        "fields": {
            "state": 15570,
            "issue": 47,
            "state_issue_score": -0.00972,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15574,
        "fields": {
            "state": 15570,
            "issue": 48,
            "state_issue_score": -0.18072,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15575,
        "fields": {
            "state": 15570,
            "issue": 49,
            "state_issue_score": 0.41214,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15576,
        "fields": {
            "state": 15570,
            "issue": 50,
            "state_issue_score": 0.1175,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15577,
        "fields": {
            "state": 15570,
            "issue": 51,
            "state_issue_score": -0.02772,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15581,
        "fields": {
            "state": 15578,
            "issue": 47,
            "state_issue_score": -0.11654,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15582,
        "fields": {
            "state": 15578,
            "issue": 48,
            "state_issue_score": -0.30312,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15583,
        "fields": {
            "state": 15578,
            "issue": 49,
            "state_issue_score": 0.15621,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15584,
        "fields": {
            "state": 15578,
            "issue": 50,
            "state_issue_score": -0.1725,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15585,
        "fields": {
            "state": 15578,
            "issue": 51,
            "state_issue_score": -0.10338,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15589,
        "fields": {
            "state": 15586,
            "issue": 47,
            "state_issue_score": -0.09404,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15590,
        "fields": {
            "state": 15586,
            "issue": 48,
            "state_issue_score": -0.15577,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15591,
        "fields": {
            "state": 15586,
            "issue": 49,
            "state_issue_score": 0.31794,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15592,
        "fields": {
            "state": 15586,
            "issue": 50,
            "state_issue_score": 0.0325,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15593,
        "fields": {
            "state": 15586,
            "issue": 51,
            "state_issue_score": -0.17557,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15597,
        "fields": {
            "state": 15594,
            "issue": 47,
            "state_issue_score": -0.27564,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15598,
        "fields": {
            "state": 15594,
            "issue": 48,
            "state_issue_score": -0.36385,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15599,
        "fields": {
            "state": 15594,
            "issue": 49,
            "state_issue_score": -0.11715,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15600,
        "fields": {
            "state": 15594,
            "issue": 50,
            "state_issue_score": -0.365,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15601,
        "fields": {
            "state": 15594,
            "issue": 51,
            "state_issue_score": -0.3042,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15605,
        "fields": {
            "state": 15602,
            "issue": 47,
            "state_issue_score": 0.0536,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15606,
        "fields": {
            "state": 15602,
            "issue": 48,
            "state_issue_score": -0.10816,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15607,
        "fields": {
            "state": 15602,
            "issue": 49,
            "state_issue_score": 0.56384,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15608,
        "fields": {
            "state": 15602,
            "issue": 50,
            "state_issue_score": 0.23,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15609,
        "fields": {
            "state": 15602,
            "issue": 51,
            "state_issue_score": 0.01714,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15613,
        "fields": {
            "state": 15610,
            "issue": 47,
            "state_issue_score": -0.21779,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15614,
        "fields": {
            "state": 15610,
            "issue": 48,
            "state_issue_score": -0.29758,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15615,
        "fields": {
            "state": 15610,
            "issue": 49,
            "state_issue_score": 0.02143,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15616,
        "fields": {
            "state": 15610,
            "issue": 50,
            "state_issue_score": -0.1175,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15617,
        "fields": {
            "state": 15610,
            "issue": 51,
            "state_issue_score": -0.26323,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15621,
        "fields": {
            "state": 15618,
            "issue": 47,
            "state_issue_score": -0.08214,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15622,
        "fields": {
            "state": 15618,
            "issue": 48,
            "state_issue_score": -0.26371,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15623,
        "fields": {
            "state": 15618,
            "issue": 49,
            "state_issue_score": 0.23862,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15624,
        "fields": {
            "state": 15618,
            "issue": 50,
            "state_issue_score": -0.1275,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15625,
        "fields": {
            "state": 15618,
            "issue": 51,
            "state_issue_score": -0.07902,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15637,
        "fields": {
            "state": 15634,
            "issue": 47,
            "state_issue_score": 0.00692,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15638,
        "fields": {
            "state": 15634,
            "issue": 48,
            "state_issue_score": -0.16166,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15639,
        "fields": {
            "state": 15634,
            "issue": 49,
            "state_issue_score": 0.45199,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15640,
        "fields": {
            "state": 15634,
            "issue": 50,
            "state_issue_score": 0.1375,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15641,
        "fields": {
            "state": 15634,
            "issue": 51,
            "state_issue_score": -0.01593,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15645,
        "fields": {
            "state": 15642,
            "issue": 47,
            "state_issue_score": 0.04009,
            "weight": 0.52
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15646,
        "fields": {
            "state": 15642,
            "issue": 48,
            "state_issue_score": -0.05365,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15647,
        "fields": {
            "state": 15642,
            "issue": 49,
            "state_issue_score": 0.53147,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15648,
        "fields": {
            "state": 15642,
            "issue": 50,
            "state_issue_score": 0.2,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15649,
        "fields": {
            "state": 15642,
            "issue": 51,
            "state_issue_score": 0.00756,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15653,
        "fields": {
            "state": 15650,
            "issue": 47,
            "state_issue_score": -0.17709,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15654,
        "fields": {
            "state": 15650,
            "issue": 48,
            "state_issue_score": -0.3725,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15655,
        "fields": {
            "state": 15650,
            "issue": 49,
            "state_issue_score": 0.01113,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15656,
        "fields": {
            "state": 15650,
            "issue": 50,
            "state_issue_score": -0.195,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15657,
        "fields": {
            "state": 15650,
            "issue": 51,
            "state_issue_score": -0.14627,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15669,
        "fields": {
            "state": 15666,
            "issue": 47,
            "state_issue_score": -0.08145,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15670,
        "fields": {
            "state": 15666,
            "issue": 48,
            "state_issue_score": -0.14135,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15671,
        "fields": {
            "state": 15666,
            "issue": 49,
            "state_issue_score": 0.34808,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15672,
        "fields": {
            "state": 15666,
            "issue": 50,
            "state_issue_score": 0.0525,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15673,
        "fields": {
            "state": 15666,
            "issue": 51,
            "state_issue_score": -0.16665,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15677,
        "fields": {
            "state": 15674,
            "issue": 47,
            "state_issue_score": -0.03335,
            "weight": 0.52
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15678,
        "fields": {
            "state": 15674,
            "issue": 48,
            "state_issue_score": -0.1378,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15679,
        "fields": {
            "state": 15674,
            "issue": 49,
            "state_issue_score": 0.35551,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15680,
        "fields": {
            "state": 15674,
            "issue": 50,
            "state_issue_score": 0.015,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15681,
        "fields": {
            "state": 15674,
            "issue": 51,
            "state_issue_score": -0.04446,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15685,
        "fields": {
            "state": 15682,
            "issue": 47,
            "state_issue_score": 0.07675,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15686,
        "fields": {
            "state": 15682,
            "issue": 48,
            "state_issue_score": -0.08164,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15687,
        "fields": {
            "state": 15682,
            "issue": 49,
            "state_issue_score": 0.61929,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15688,
        "fields": {
            "state": 15682,
            "issue": 50,
            "state_issue_score": 0.215,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15689,
        "fields": {
            "state": 15682,
            "issue": 51,
            "state_issue_score": 0.03353,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15693,
        "fields": {
            "state": 15690,
            "issue": 47,
            "state_issue_score": -0.02545,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15694,
        "fields": {
            "state": 15690,
            "issue": 48,
            "state_issue_score": -0.19874,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15695,
        "fields": {
            "state": 15690,
            "issue": 49,
            "state_issue_score": 0.37445,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15696,
        "fields": {
            "state": 15690,
            "issue": 50,
            "state_issue_score": 0.04,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15697,
        "fields": {
            "state": 15690,
            "issue": 51,
            "state_issue_score": -0.03886,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15709,
        "fields": {
            "state": 15706,
            "issue": 47,
            "state_issue_score": -0.1374,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15710,
        "fields": {
            "state": 15706,
            "issue": 48,
            "state_issue_score": -0.20546,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15711,
        "fields": {
            "state": 15706,
            "issue": 49,
            "state_issue_score": 0.21403,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15712,
        "fields": {
            "state": 15706,
            "issue": 50,
            "state_issue_score": -0.1275,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15713,
        "fields": {
            "state": 15706,
            "issue": 51,
            "state_issue_score": -0.20629,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15717,
        "fields": {
            "state": 15714,
            "issue": 47,
            "state_issue_score": -0.06974,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15718,
        "fields": {
            "state": 15714,
            "issue": 48,
            "state_issue_score": -0.2495,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15719,
        "fields": {
            "state": 15714,
            "issue": 49,
            "state_issue_score": 0.26832,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15720,
        "fields": {
            "state": 15714,
            "issue": 50,
            "state_issue_score": -0.0175,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15721,
        "fields": {
            "state": 15714,
            "issue": 51,
            "state_issue_score": -0.07024,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15725,
        "fields": {
            "state": 15722,
            "issue": 47,
            "state_issue_score": -0.19296,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15726,
        "fields": {
            "state": 15722,
            "issue": 48,
            "state_issue_score": -0.39068,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15727,
        "fields": {
            "state": 15722,
            "issue": 49,
            "state_issue_score": -0.02688,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15728,
        "fields": {
            "state": 15722,
            "issue": 50,
            "state_issue_score": -0.3425,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15729,
        "fields": {
            "state": 15722,
            "issue": 51,
            "state_issue_score": -0.15751,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15733,
        "fields": {
            "state": 15730,
            "issue": 47,
            "state_issue_score": -0.04298,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15734,
        "fields": {
            "state": 15730,
            "issue": 48,
            "state_issue_score": -0.21883,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15735,
        "fields": {
            "state": 15730,
            "issue": 49,
            "state_issue_score": 0.33245,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15736,
        "fields": {
            "state": 15730,
            "issue": 50,
            "state_issue_score": 0.0875,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15737,
        "fields": {
            "state": 15730,
            "issue": 51,
            "state_issue_score": -0.05128,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15741,
        "fields": {
            "state": 15738,
            "issue": 47,
            "state_issue_score": -0.00232,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15742,
        "fields": {
            "state": 15738,
            "issue": 48,
            "state_issue_score": -0.17224,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15743,
        "fields": {
            "state": 15738,
            "issue": 49,
            "state_issue_score": 0.42987,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15744,
        "fields": {
            "state": 15738,
            "issue": 50,
            "state_issue_score": 0.12,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15745,
        "fields": {
            "state": 15738,
            "issue": 51,
            "state_issue_score": -0.02247,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15749,
        "fields": {
            "state": 15746,
            "issue": 47,
            "state_issue_score": 0.01666,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15750,
        "fields": {
            "state": 15746,
            "issue": 48,
            "state_issue_score": -0.15049,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15751,
        "fields": {
            "state": 15746,
            "issue": 49,
            "state_issue_score": 0.47534,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15752,
        "fields": {
            "state": 15746,
            "issue": 50,
            "state_issue_score": 0.16,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15753,
        "fields": {
            "state": 15746,
            "issue": 51,
            "state_issue_score": -0.00903,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15757,
        "fields": {
            "state": 15754,
            "issue": 47,
            "state_issue_score": -0.11981,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15758,
        "fields": {
            "state": 15754,
            "issue": 48,
            "state_issue_score": -0.18531,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15759,
        "fields": {
            "state": 15754,
            "issue": 49,
            "state_issue_score": 0.25617,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15760,
        "fields": {
            "state": 15754,
            "issue": 50,
            "state_issue_score": -0.0475,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15761,
        "fields": {
            "state": 15754,
            "issue": 51,
            "state_issue_score": -0.19383,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15765,
        "fields": {
            "state": 15762,
            "issue": 47,
            "state_issue_score": 0.12173,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15766,
        "fields": {
            "state": 15762,
            "issue": 48,
            "state_issue_score": -0.0301,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15767,
        "fields": {
            "state": 15762,
            "issue": 49,
            "state_issue_score": 0.72707,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15768,
        "fields": {
            "state": 15762,
            "issue": 50,
            "state_issue_score": 0.475,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15769,
        "fields": {
            "state": 15762,
            "issue": 51,
            "state_issue_score": 0.0654,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15773,
        "fields": {
            "state": 15770,
            "issue": 47,
            "state_issue_score": -0.06573,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15774,
        "fields": {
            "state": 15770,
            "issue": 48,
            "state_issue_score": -0.12334,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15775,
        "fields": {
            "state": 15770,
            "issue": 49,
            "state_issue_score": 0.38575,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15776,
        "fields": {
            "state": 15770,
            "issue": 50,
            "state_issue_score": 0.09,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15777,
        "fields": {
            "state": 15770,
            "issue": 51,
            "state_issue_score": -0.15552,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15781,
        "fields": {
            "state": 15778,
            "issue": 47,
            "state_issue_score": 0.03671,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15782,
        "fields": {
            "state": 15778,
            "issue": 48,
            "state_issue_score": -0.12753,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15783,
        "fields": {
            "state": 15778,
            "issue": 49,
            "state_issue_score": 0.52336,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15784,
        "fields": {
            "state": 15778,
            "issue": 50,
            "state_issue_score": 0.1975,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15785,
        "fields": {
            "state": 15778,
            "issue": 51,
            "state_issue_score": 0.00517,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15789,
        "fields": {
            "state": 15786,
            "issue": 47,
            "state_issue_score": 0.07459,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15790,
        "fields": {
            "state": 15786,
            "issue": 48,
            "state_issue_score": -0.08411,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15791,
        "fields": {
            "state": 15786,
            "issue": 49,
            "state_issue_score": 0.61413,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15792,
        "fields": {
            "state": 15786,
            "issue": 50,
            "state_issue_score": 0.2575,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15793,
        "fields": {
            "state": 15786,
            "issue": 51,
            "state_issue_score": 0.032,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15797,
        "fields": {
            "state": 15794,
            "issue": 47,
            "state_issue_score": -0.18608,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15798,
        "fields": {
            "state": 15794,
            "issue": 48,
            "state_issue_score": -0.26124,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15799,
        "fields": {
            "state": 15794,
            "issue": 49,
            "state_issue_score": 0.09741,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15800,
        "fields": {
            "state": 15794,
            "issue": 50,
            "state_issue_score": -0.1375,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15801,
        "fields": {
            "state": 15794,
            "issue": 51,
            "state_issue_score": -0.24077,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15805,
        "fields": {
            "state": 15802,
            "issue": 47,
            "state_issue_score": 0.05713,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15806,
        "fields": {
            "state": 15802,
            "issue": 48,
            "state_issue_score": -0.10412,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15807,
        "fields": {
            "state": 15802,
            "issue": 49,
            "state_issue_score": 0.5723,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15808,
        "fields": {
            "state": 15802,
            "issue": 50,
            "state_issue_score": 0.3425,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15809,
        "fields": {
            "state": 15802,
            "issue": 51,
            "state_issue_score": 0.01964,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15813,
        "fields": {
            "state": 15810,
            "issue": 47,
            "state_issue_score": -0.24217,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15814,
        "fields": {
            "state": 15810,
            "issue": 48,
            "state_issue_score": -0.3255,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15815,
        "fields": {
            "state": 15810,
            "issue": 49,
            "state_issue_score": -0.03696,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15816,
        "fields": {
            "state": 15810,
            "issue": 50,
            "state_issue_score": -0.3475,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15817,
        "fields": {
            "state": 15810,
            "issue": 51,
            "state_issue_score": -0.28049,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15821,
        "fields": {
            "state": 15818,
            "issue": 47,
            "state_issue_score": -0.00563,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15822,
        "fields": {
            "state": 15818,
            "issue": 48,
            "state_issue_score": -0.17603,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15823,
        "fields": {
            "state": 15818,
            "issue": 49,
            "state_issue_score": 0.42193,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15824,
        "fields": {
            "state": 15818,
            "issue": 50,
            "state_issue_score": 0.2325,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15825,
        "fields": {
            "state": 15818,
            "issue": 51,
            "state_issue_score": -0.02482,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15829,
        "fields": {
            "state": 15826,
            "issue": 47,
            "state_issue_score": 0.04936,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15830,
        "fields": {
            "state": 15826,
            "issue": 48,
            "state_issue_score": -0.11303,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15831,
        "fields": {
            "state": 15826,
            "issue": 49,
            "state_issue_score": 0.55367,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15832,
        "fields": {
            "state": 15826,
            "issue": 50,
            "state_issue_score": 0.2075,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15833,
        "fields": {
            "state": 15826,
            "issue": 51,
            "state_issue_score": 0.01413,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15837,
        "fields": {
            "state": 15834,
            "issue": 47,
            "state_issue_score": -0.00288,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15838,
        "fields": {
            "state": 15834,
            "issue": 48,
            "state_issue_score": -0.17288,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15839,
        "fields": {
            "state": 15834,
            "issue": 49,
            "state_issue_score": 0.42852,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15840,
        "fields": {
            "state": 15834,
            "issue": 50,
            "state_issue_score": 0.0225,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15841,
        "fields": {
            "state": 15834,
            "issue": 51,
            "state_issue_score": -0.02287,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15845,
        "fields": {
            "state": 15842,
            "issue": 47,
            "state_issue_score": 0.08159,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15846,
        "fields": {
            "state": 15842,
            "issue": 48,
            "state_issue_score": -0.0761,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15847,
        "fields": {
            "state": 15842,
            "issue": 49,
            "state_issue_score": 0.63089,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15848,
        "fields": {
            "state": 15842,
            "issue": 50,
            "state_issue_score": 0.3075,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15849,
        "fields": {
            "state": 15842,
            "issue": 51,
            "state_issue_score": 0.03696,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15853,
        "fields": {
            "state": 15850,
            "issue": 47,
            "state_issue_score": 0.06456,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15854,
        "fields": {
            "state": 15850,
            "issue": 48,
            "state_issue_score": -0.09561,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15855,
        "fields": {
            "state": 15850,
            "issue": 49,
            "state_issue_score": 0.59008,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15856,
        "fields": {
            "state": 15850,
            "issue": 50,
            "state_issue_score": 0.255,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15857,
        "fields": {
            "state": 15850,
            "issue": 51,
            "state_issue_score": 0.02489,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15861,
        "fields": {
            "state": 15858,
            "issue": 47,
            "state_issue_score": 0.02144,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15862,
        "fields": {
            "state": 15858,
            "issue": 48,
            "state_issue_score": -0.14502,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15863,
        "fields": {
            "state": 15858,
            "issue": 49,
            "state_issue_score": 0.48678,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15864,
        "fields": {
            "state": 15858,
            "issue": 50,
            "state_issue_score": 0.1875,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15865,
        "fields": {
            "state": 15858,
            "issue": 51,
            "state_issue_score": -0.00565,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15869,
        "fields": {
            "state": 15866,
            "issue": 47,
            "state_issue_score": -0.08914,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15870,
        "fields": {
            "state": 15866,
            "issue": 48,
            "state_issue_score": -0.15016,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15871,
        "fields": {
            "state": 15866,
            "issue": 49,
            "state_issue_score": 0.32967,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15872,
        "fields": {
            "state": 15866,
            "issue": 50,
            "state_issue_score": 0.22,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15873,
        "fields": {
            "state": 15866,
            "issue": 51,
            "state_issue_score": -0.1721,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15877,
        "fields": {
            "state": 15874,
            "issue": 47,
            "state_issue_score": -0.00698,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15878,
        "fields": {
            "state": 15874,
            "issue": 48,
            "state_issue_score": -0.17758,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15879,
        "fields": {
            "state": 15874,
            "issue": 49,
            "state_issue_score": 0.4187,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15880,
        "fields": {
            "state": 15874,
            "issue": 50,
            "state_issue_score": 0.215,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15881,
        "fields": {
            "state": 15874,
            "issue": 51,
            "state_issue_score": -0.02577,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15885,
        "fields": {
            "state": 15882,
            "issue": 47,
            "state_issue_score": 0.0109,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15886,
        "fields": {
            "state": 15882,
            "issue": 48,
            "state_issue_score": -0.15709,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15887,
        "fields": {
            "state": 15882,
            "issue": 49,
            "state_issue_score": 0.46154,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15888,
        "fields": {
            "state": 15882,
            "issue": 50,
            "state_issue_score": 0.0675,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15889,
        "fields": {
            "state": 15882,
            "issue": 51,
            "state_issue_score": -0.01311,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15893,
        "fields": {
            "state": 15890,
            "issue": 47,
            "state_issue_score": -0.17978,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15894,
        "fields": {
            "state": 15890,
            "issue": 48,
            "state_issue_score": -0.25401,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15895,
        "fields": {
            "state": 15890,
            "issue": 49,
            "state_issue_score": 0.11252,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15896,
        "fields": {
            "state": 15890,
            "issue": 50,
            "state_issue_score": -0.0825,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15897,
        "fields": {
            "state": 15890,
            "issue": 51,
            "state_issue_score": -0.2363,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15901,
        "fields": {
            "state": 15898,
            "issue": 47,
            "state_issue_score": 0.01136,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15902,
        "fields": {
            "state": 15898,
            "issue": 48,
            "state_issue_score": -0.15656,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15903,
        "fields": {
            "state": 15898,
            "issue": 49,
            "state_issue_score": 0.46264,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15904,
        "fields": {
            "state": 15898,
            "issue": 50,
            "state_issue_score": 0.1725,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15905,
        "fields": {
            "state": 15898,
            "issue": 51,
            "state_issue_score": -0.01278,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15909,
        "fields": {
            "state": 15906,
            "issue": 47,
            "state_issue_score": 0.07955,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15910,
        "fields": {
            "state": 15906,
            "issue": 48,
            "state_issue_score": -0.07843,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15911,
        "fields": {
            "state": 15906,
            "issue": 49,
            "state_issue_score": 0.626,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15912,
        "fields": {
            "state": 15906,
            "issue": 50,
            "state_issue_score": 0.335,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15913,
        "fields": {
            "state": 15906,
            "issue": 51,
            "state_issue_score": 0.03551,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15917,
        "fields": {
            "state": 15914,
            "issue": 47,
            "state_issue_score": 0.00149,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15918,
        "fields": {
            "state": 15914,
            "issue": 48,
            "state_issue_score": -0.16787,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15919,
        "fields": {
            "state": 15914,
            "issue": 49,
            "state_issue_score": 0.439,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15920,
        "fields": {
            "state": 15914,
            "issue": 50,
            "state_issue_score": 0.115,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15921,
        "fields": {
            "state": 15914,
            "issue": 51,
            "state_issue_score": -0.01977,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15925,
        "fields": {
            "state": 15922,
            "issue": 47,
            "state_issue_score": -0.08575,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15926,
        "fields": {
            "state": 15922,
            "issue": 48,
            "state_issue_score": -0.14627,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15927,
        "fields": {
            "state": 15922,
            "issue": 49,
            "state_issue_score": 0.3378,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15928,
        "fields": {
            "state": 15922,
            "issue": 50,
            "state_issue_score": 0.02,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15929,
        "fields": {
            "state": 15922,
            "issue": 51,
            "state_issue_score": -0.1697,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15933,
        "fields": {
            "state": 15930,
            "issue": 47,
            "state_issue_score": -0.03189,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15934,
        "fields": {
            "state": 15930,
            "issue": 48,
            "state_issue_score": -0.08456,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15935,
        "fields": {
            "state": 15930,
            "issue": 49,
            "state_issue_score": 0.46682,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15936,
        "fields": {
            "state": 15930,
            "issue": 50,
            "state_issue_score": 0.0975,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15937,
        "fields": {
            "state": 15930,
            "issue": 51,
            "state_issue_score": -0.13155,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15941,
        "fields": {
            "state": 15938,
            "issue": 47,
            "state_issue_score": 0.05365,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15942,
        "fields": {
            "state": 15938,
            "issue": 48,
            "state_issue_score": -0.10812,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15943,
        "fields": {
            "state": 15938,
            "issue": 49,
            "state_issue_score": 0.56394,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15944,
        "fields": {
            "state": 15938,
            "issue": 50,
            "state_issue_score": 0.29,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15945,
        "fields": {
            "state": 15938,
            "issue": 51,
            "state_issue_score": 0.01717,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15949,
        "fields": {
            "state": 15946,
            "issue": 47,
            "state_issue_score": -0.07634,
            "weight": 0.52
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15950,
        "fields": {
            "state": 15946,
            "issue": 48,
            "state_issue_score": -0.18706,
            "weight": 0.43
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15951,
        "fields": {
            "state": 15946,
            "issue": 49,
            "state_issue_score": 0.25251,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15952,
        "fields": {
            "state": 15946,
            "issue": 50,
            "state_issue_score": -0.0775,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15953,
        "fields": {
            "state": 15946,
            "issue": 51,
            "state_issue_score": -0.07491,
            "weight": 0.41
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15957,
        "fields": {
            "state": 15954,
            "issue": 47,
            "state_issue_score": -0.35725,
            "weight": 0.52
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15958,
        "fields": {
            "state": 15954,
            "issue": 48,
            "state_issue_score": -0.50893,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15959,
        "fields": {
            "state": 15954,
            "issue": 49,
            "state_issue_score": -0.42049,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15960,
        "fields": {
            "state": 15954,
            "issue": 50,
            "state_issue_score": -0.6525,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15961,
        "fields": {
            "state": 15954,
            "issue": 51,
            "state_issue_score": -0.27388,
            "weight": 0.36
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15965,
        "fields": {
            "state": 15962,
            "issue": 47,
            "state_issue_score": -0.34177,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15966,
        "fields": {
            "state": 15962,
            "issue": 48,
            "state_issue_score": -0.43964,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15967,
        "fields": {
            "state": 15962,
            "issue": 49,
            "state_issue_score": -0.2756,
            "weight": 0.4
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15968,
        "fields": {
            "state": 15962,
            "issue": 50,
            "state_issue_score": -0.4575,
            "weight": 0.54
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15969,
        "fields": {
            "state": 15962,
            "issue": 51,
            "state_issue_score": -0.35105,
            "weight": 0.58
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15973,
        "fields": {
            "state": 15970,
            "issue": 47,
            "state_issue_score": 0.01627,
            "weight": 0.6
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15974,
        "fields": {
            "state": 15970,
            "issue": 48,
            "state_issue_score": -0.15095,
            "weight": 0.56
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15975,
        "fields": {
            "state": 15970,
            "issue": 49,
            "state_issue_score": 0.47439,
            "weight": 0.48
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15976,
        "fields": {
            "state": 15970,
            "issue": 50,
            "state_issue_score": 0.205,
            "weight": 0.47
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 15977,
        "fields": {
            "state": 15970,
            "issue": 51,
            "state_issue_score": -0.00931,
            "weight": 0.36
        }
    }
];

campaignTrail_temp.candidate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14501,
        "fields": {
            "candidate": 8000,
            "issue": 47,
            "issue_score": -0.55
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14502,
        "fields": {
            "candidate": 8000,
            "issue": 48,
            "issue_score": -0.9
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14503,
        "fields": {
            "candidate": 8000,
            "issue": 49,
            "issue_score": -0.45
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14504,
        "fields": {
            "candidate": 8000,
            "issue": 50,
            "issue_score": -0.74
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14505,
        "fields": {
            "candidate": 8000,
            "issue": 51,
            "issue_score": -0.22
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14533,
        "fields": {
            "candidate": 8001,
            "issue": 47,
            "issue_score": 0.45
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14534,
        "fields": {
            "candidate": 8001,
            "issue": 48,
            "issue_score": 0.48
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14535,
        "fields": {
            "candidate": 8001,
            "issue": 49,
            "issue_score": 0.64
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14536,
        "fields": {
            "candidate": 8001,
            "issue": 50,
            "issue_score": 0.47
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14537,
        "fields": {
            "candidate": 8001,
            "issue": 51,
            "issue_score": 0.55
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14538,
        "fields": {
            "candidate": 8002,
            "issue": 47,
            "issue_score": -0.4
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14539,
        "fields": {
            "candidate": 8002,
            "issue": 48,
            "issue_score": -0.63
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14540,
        "fields": {
            "candidate": 8002,
            "issue": 49,
            "issue_score": -0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14541,
        "fields": {
            "candidate": 8002,
            "issue": 50,
            "issue_score": 0
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14542,
        "fields": {
            "candidate": 8002,
            "issue": 51,
            "issue_score": -0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14543,
        "fields": {
            "candidate": 8003,
            "issue": 47,
            "issue_score": 0.1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14544,
        "fields": {
            "candidate": 8003,
            "issue": 48,
            "issue_score": 0.05
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14545,
        "fields": {
            "candidate": 8003,
            "issue": 49,
            "issue_score": 0.15
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14546,
        "fields": {
            "candidate": 8003,
            "issue": 50,
            "issue_score": 0.1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 14547,
        "fields": {
            "candidate": 8003,
            "issue": 51,
            "issue_score": 0.1
        }
    }
];

campaignTrail_temp.running_mate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170000,
        "fields": {
            "candidate": 27283,
            "issue": 47,
            "issue_score": -0.55
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170001,
        "fields": {
            "candidate": 27283,
            "issue": 48,
            "issue_score": -0.9
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170002,
        "fields": {
            "candidate": 27283,
            "issue": 49,
            "issue_score": -0.45
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170003,
        "fields": {
            "candidate": 27283,
            "issue": 50,
            "issue_score": -0.74
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170004,
        "fields": {
            "candidate": 27283,
            "issue": 51,
            "issue_score": -0.22
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170005,
        "fields": {
            "candidate": 50001,
            "issue": 47,
            "issue_score": 0.45
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170006,
        "fields": {
            "candidate": 50001,
            "issue": 48,
            "issue_score": 0.48
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170007,
        "fields": {
            "candidate": 50001,
            "issue": 49,
            "issue_score": 0.64
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170008,
        "fields": {
            "candidate": 50001,
            "issue": 50,
            "issue_score": 0.47
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170009,
        "fields": {
            "candidate": 50001,
            "issue": 51,
            "issue_score": 0.55
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170010,
        "fields": {
            "candidate": 27284,
            "issue": 47,
            "issue_score": -0.4
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170011,
        "fields": {
            "candidate": 27284,
            "issue": 48,
            "issue_score": -0.63
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170012,
        "fields": {
            "candidate": 27284,
            "issue": 49,
            "issue_score": -0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170013,
        "fields": {
            "candidate": 27284,
            "issue": 50,
            "issue_score": 0
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170014,
        "fields": {
            "candidate": 27284,
            "issue": 51,
            "issue_score": -0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170015,
        "fields": {
            "candidate": 27285,
            "issue": 47,
            "issue_score": 0.1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170016,
        "fields": {
            "candidate": 27285,
            "issue": 48,
            "issue_score": 0.05
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170017,
        "fields": {
            "candidate": 27285,
            "issue": 49,
            "issue_score": 0.15
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170018,
        "fields": {
            "candidate": 27285,
            "issue": 50,
            "issue_score": 0.1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 170019,
        "fields": {
            "candidate": 27285,
            "issue": 51,
            "issue_score": 0.1
        }
    }
];

campaignTrail_temp.candidate_state_multiplier_json = [
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15259,
        "fields": {
            "candidate": 8000,
            "state": 15258,
            "state_multiplier": 0.616293729
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15260,
        "fields": {
            "candidate": 8001,
            "state": 15258,
            "state_multiplier": 1.551087334
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15267,
        "fields": {
            "candidate": 8000,
            "state": 15266,
            "state_multiplier": 0.865501702
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15268,
        "fields": {
            "candidate": 8001,
            "state": 15266,
            "state_multiplier": 1.288912094
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15275,
        "fields": {
            "candidate": 8000,
            "state": 15274,
            "state_multiplier": 0.780794008
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15276,
        "fields": {
            "candidate": 8001,
            "state": 15274,
            "state_multiplier": 1.356346312
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15283,
        "fields": {
            "candidate": 8000,
            "state": 15282,
            "state_multiplier": 0.791058992
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15284,
        "fields": {
            "candidate": 8001,
            "state": 15282,
            "state_multiplier": 1.361772155
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15291,
        "fields": {
            "candidate": 8000,
            "state": 15290,
            "state_multiplier": 0.802801877
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15292,
        "fields": {
            "candidate": 8001,
            "state": 15290,
            "state_multiplier": 1.357670614
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15299,
        "fields": {
            "candidate": 8000,
            "state": 15298,
            "state_multiplier": 0.658073249
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15300,
        "fields": {
            "candidate": 8001,
            "state": 15298,
            "state_multiplier": 1.508312775
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15307,
        "fields": {
            "candidate": 8000,
            "state": 15306,
            "state_multiplier": 0.777679893
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15308,
        "fields": {
            "candidate": 8001,
            "state": 15306,
            "state_multiplier": 1.379789964
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15315,
        "fields": {
            "candidate": 8000,
            "state": 15314,
            "state_multiplier": 0.720563354
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15316,
        "fields": {
            "candidate": 8001,
            "state": 15314,
            "state_multiplier": 1.423516702
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15323,
        "fields": {
            "candidate": 8000,
            "state": 15322,
            "state_multiplier": 0.895702309
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15324,
        "fields": {
            "candidate": 8001,
            "state": 15322,
            "state_multiplier": 1.229511134
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15331,
        "fields": {
            "candidate": 8000,
            "state": 15330,
            "state_multiplier": 0.969529131
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15332,
        "fields": {
            "candidate": 8001,
            "state": 15330,
            "state_multiplier": 1.169505407
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15339,
        "fields": {
            "candidate": 8000,
            "state": 15338,
            "state_multiplier": 0.949845493
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15340,
        "fields": {
            "candidate": 8001,
            "state": 15338,
            "state_multiplier": 1.179993729
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15347,
        "fields": {
            "candidate": 8000,
            "state": 15346,
            "state_multiplier": 0.689396069
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15348,
        "fields": {
            "candidate": 8001,
            "state": 15346,
            "state_multiplier": 1.472179228
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15355,
        "fields": {
            "candidate": 8000,
            "state": 15354,
            "state_multiplier": 0.903250014
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15356,
        "fields": {
            "candidate": 8001,
            "state": 15354,
            "state_multiplier": 1.224225561
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15363,
        "fields": {
            "candidate": 8000,
            "state": 15362,
            "state_multiplier": 0.749863121
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15364,
        "fields": {
            "candidate": 8001,
            "state": 15362,
            "state_multiplier": 1.423090252
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15371,
        "fields": {
            "candidate": 8000,
            "state": 15370,
            "state_multiplier": 0.869099767
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15372,
        "fields": {
            "candidate": 8001,
            "state": 15370,
            "state_multiplier": 1.2785382
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15387,
        "fields": {
            "candidate": 8000,
            "state": 15386,
            "state_multiplier": 0.716273522
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15388,
        "fields": {
            "candidate": 8001,
            "state": 15386,
            "state_multiplier": 1.45013657
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15395,
        "fields": {
            "candidate": 8000,
            "state": 15394,
            "state_multiplier": 0.818171855
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15396,
        "fields": {
            "candidate": 8001,
            "state": 15394,
            "state_multiplier": 1.333603545
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15419,
        "fields": {
            "candidate": 8000,
            "state": 15418,
            "state_multiplier": 0.669216568
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15420,
        "fields": {
            "candidate": 8001,
            "state": 15418,
            "state_multiplier": 1.486978945
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15427,
        "fields": {
            "candidate": 8000,
            "state": 15426,
            "state_multiplier": 0.9495884
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15428,
        "fields": {
            "candidate": 8001,
            "state": 15426,
            "state_multiplier": 1.175507021
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15435,
        "fields": {
            "candidate": 8000,
            "state": 15434,
            "state_multiplier": 0.74337335
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15436,
        "fields": {
            "candidate": 8001,
            "state": 15434,
            "state_multiplier": 1.409894112
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15443,
        "fields": {
            "candidate": 8000,
            "state": 15442,
            "state_multiplier": 0.783949869
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15444,
        "fields": {
            "candidate": 8001,
            "state": 15442,
            "state_multiplier": 1.382164735
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15451,
        "fields": {
            "candidate": 8000,
            "state": 15450,
            "state_multiplier": 0.755095105
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15452,
        "fields": {
            "candidate": 8001,
            "state": 15450,
            "state_multiplier": 1.416785335
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15459,
        "fields": {
            "candidate": 8000,
            "state": 15458,
            "state_multiplier": 0.994301696
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15460,
        "fields": {
            "candidate": 8001,
            "state": 15458,
            "state_multiplier": 1.129591431
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15467,
        "fields": {
            "candidate": 8000,
            "state": 15466,
            "state_multiplier": 0.926243224
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15468,
        "fields": {
            "candidate": 8001,
            "state": 15466,
            "state_multiplier": 1.22532213
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15475,
        "fields": {
            "candidate": 8000,
            "state": 15474,
            "state_multiplier": 1.075166837
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15476,
        "fields": {
            "candidate": 8001,
            "state": 15474,
            "state_multiplier": 1.026915134
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15483,
        "fields": {
            "candidate": 8000,
            "state": 15482,
            "state_multiplier": 0.630886893
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15484,
        "fields": {
            "candidate": 8001,
            "state": 15482,
            "state_multiplier": 1.531392115
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15491,
        "fields": {
            "candidate": 8000,
            "state": 15490,
            "state_multiplier": 0.903697755
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15492,
        "fields": {
            "candidate": 8001,
            "state": 15490,
            "state_multiplier": 1.234911571
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15499,
        "fields": {
            "candidate": 8000,
            "state": 15498,
            "state_multiplier": 1.04514346
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15500,
        "fields": {
            "candidate": 8001,
            "state": 15498,
            "state_multiplier": 1.084566959
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15515,
        "fields": {
            "candidate": 8000,
            "state": 15514,
            "state_multiplier": 0.763816101
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15516,
        "fields": {
            "candidate": 8001,
            "state": 15514,
            "state_multiplier": 1.400806192
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15523,
        "fields": {
            "candidate": 8000,
            "state": 15522,
            "state_multiplier": 0.572266107
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15524,
        "fields": {
            "candidate": 8001,
            "state": 15522,
            "state_multiplier": 1.603012074
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15531,
        "fields": {
            "candidate": 8000,
            "state": 15530,
            "state_multiplier": 0.913254635
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15532,
        "fields": {
            "candidate": 8001,
            "state": 15530,
            "state_multiplier": 1.236691354
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15539,
        "fields": {
            "candidate": 8000,
            "state": 15538,
            "state_multiplier": 0.664054402
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15540,
        "fields": {
            "candidate": 8001,
            "state": 15538,
            "state_multiplier": 1.510805468
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15547,
        "fields": {
            "candidate": 8000,
            "state": 15546,
            "state_multiplier": 1.300832227
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15548,
        "fields": {
            "candidate": 8001,
            "state": 15546,
            "state_multiplier": 0.764355559
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15555,
        "fields": {
            "candidate": 8000,
            "state": 15554,
            "state_multiplier": 0.75909311
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15556,
        "fields": {
            "candidate": 8001,
            "state": 15554,
            "state_multiplier": 1.40929636
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15563,
        "fields": {
            "candidate": 8000,
            "state": 15562,
            "state_multiplier": 0.752941735
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15564,
        "fields": {
            "candidate": 8001,
            "state": 15562,
            "state_multiplier": 1.404644221
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15571,
        "fields": {
            "candidate": 8000,
            "state": 15570,
            "state_multiplier": 0.781541666
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15572,
        "fields": {
            "candidate": 8001,
            "state": 15570,
            "state_multiplier": 1.360199504
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15579,
        "fields": {
            "candidate": 8000,
            "state": 15578,
            "state_multiplier": 1.0206166
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15580,
        "fields": {
            "candidate": 8001,
            "state": 15578,
            "state_multiplier": 1.119156061
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15587,
        "fields": {
            "candidate": 8000,
            "state": 15586,
            "state_multiplier": 0.830546656
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15588,
        "fields": {
            "candidate": 8001,
            "state": 15586,
            "state_multiplier": 1.312940786
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15595,
        "fields": {
            "candidate": 8000,
            "state": 15594,
            "state_multiplier": 1.196878076
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15596,
        "fields": {
            "candidate": 8001,
            "state": 15594,
            "state_multiplier": 0.909627
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15603,
        "fields": {
            "candidate": 8000,
            "state": 15602,
            "state_multiplier": 0.667064483
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15604,
        "fields": {
            "candidate": 8001,
            "state": 15602,
            "state_multiplier": 1.486608618
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15611,
        "fields": {
            "candidate": 8000,
            "state": 15610,
            "state_multiplier": 1.09230375
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15612,
        "fields": {
            "candidate": 8001,
            "state": 15610,
            "state_multiplier": 1.017632011
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15619,
        "fields": {
            "candidate": 8000,
            "state": 15618,
            "state_multiplier": 0.905414189
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15620,
        "fields": {
            "candidate": 8001,
            "state": 15618,
            "state_multiplier": 1.226874445
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15635,
        "fields": {
            "candidate": 8000,
            "state": 15634,
            "state_multiplier": 0.709396204
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15636,
        "fields": {
            "candidate": 8001,
            "state": 15634,
            "state_multiplier": 1.447491964
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15643,
        "fields": {
            "candidate": 8000,
            "state": 15642,
            "state_multiplier": 0.655333227
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15644,
        "fields": {
            "candidate": 8001,
            "state": 15642,
            "state_multiplier": 1.488797867
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15651,
        "fields": {
            "candidate": 8000,
            "state": 15650,
            "state_multiplier": 1.081172415
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15652,
        "fields": {
            "candidate": 8001,
            "state": 15650,
            "state_multiplier": 1.049878447
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15667,
        "fields": {
            "candidate": 8000,
            "state": 15666,
            "state_multiplier": 0.824544369
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15668,
        "fields": {
            "candidate": 8001,
            "state": 15666,
            "state_multiplier": 1.31608832
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15675,
        "fields": {
            "candidate": 8000,
            "state": 15674,
            "state_multiplier": 0.78243808
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15676,
        "fields": {
            "candidate": 8001,
            "state": 15674,
            "state_multiplier": 1.360967545
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15683,
        "fields": {
            "candidate": 8000,
            "state": 15682,
            "state_multiplier": 0.594408094
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15684,
        "fields": {
            "candidate": 8001,
            "state": 15682,
            "state_multiplier": 1.565727917
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15691,
        "fields": {
            "candidate": 8000,
            "state": 15690,
            "state_multiplier": 0.783260735
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15692,
        "fields": {
            "candidate": 8001,
            "state": 15690,
            "state_multiplier": 1.376067175
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15707,
        "fields": {
            "candidate": 8000,
            "state": 15706,
            "state_multiplier": 0.936125298
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15708,
        "fields": {
            "candidate": 8001,
            "state": 15706,
            "state_multiplier": 1.186596649
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15715,
        "fields": {
            "candidate": 8000,
            "state": 15714,
            "state_multiplier": 0.87930083
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15716,
        "fields": {
            "candidate": 8001,
            "state": 15714,
            "state_multiplier": 1.262415584
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15723,
        "fields": {
            "candidate": 8000,
            "state": 15722,
            "state_multiplier": 1.154817307
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15724,
        "fields": {
            "candidate": 8001,
            "state": 15722,
            "state_multiplier": 0.956657428
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15731,
        "fields": {
            "candidate": 8000,
            "state": 15730,
            "state_multiplier": 0.842101321
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15732,
        "fields": {
            "candidate": 8001,
            "state": 15730,
            "state_multiplier": 1.310040867
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15739,
        "fields": {
            "candidate": 8000,
            "state": 15738,
            "state_multiplier": 0.750833743
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15740,
        "fields": {
            "candidate": 8001,
            "state": 15738,
            "state_multiplier": 1.4077415
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15747,
        "fields": {
            "candidate": 8000,
            "state": 15746,
            "state_multiplier": 0.722198259
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15748,
        "fields": {
            "candidate": 8001,
            "state": 15746,
            "state_multiplier": 1.449341831
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15755,
        "fields": {
            "candidate": 8000,
            "state": 15754,
            "state_multiplier": 0.878310409
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15756,
        "fields": {
            "candidate": 8001,
            "state": 15754,
            "state_multiplier": 1.262172018
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15763,
        "fields": {
            "candidate": 8000,
            "state": 15762,
            "state_multiplier": 0.513277004
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15764,
        "fields": {
            "candidate": 8001,
            "state": 15762,
            "state_multiplier": 1.66837557
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15771,
        "fields": {
            "candidate": 8000,
            "state": 15770,
            "state_multiplier": 0.76472027
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15772,
        "fields": {
            "candidate": 8001,
            "state": 15770,
            "state_multiplier": 1.378565438
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15779,
        "fields": {
            "candidate": 8000,
            "state": 15778,
            "state_multiplier": 0.691592182
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15780,
        "fields": {
            "candidate": 8001,
            "state": 15778,
            "state_multiplier": 1.471616594
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15787,
        "fields": {
            "candidate": 8000,
            "state": 15786,
            "state_multiplier": 0.572441897
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15788,
        "fields": {
            "candidate": 8001,
            "state": 15786,
            "state_multiplier": 1.58340913
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15795,
        "fields": {
            "candidate": 8000,
            "state": 15794,
            "state_multiplier": 1.014024572
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15796,
        "fields": {
            "candidate": 8001,
            "state": 15794,
            "state_multiplier": 1.105807621
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15803,
        "fields": {
            "candidate": 8000,
            "state": 15802,
            "state_multiplier": 0.65376564
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15804,
        "fields": {
            "candidate": 8001,
            "state": 15802,
            "state_multiplier": 1.518415976
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15811,
        "fields": {
            "candidate": 8000,
            "state": 15810,
            "state_multiplier": 1.074482448
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15812,
        "fields": {
            "candidate": 8001,
            "state": 15810,
            "state_multiplier": 1.033996826
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15819,
        "fields": {
            "candidate": 8000,
            "state": 15818,
            "state_multiplier": 0.772809985
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15820,
        "fields": {
            "candidate": 8001,
            "state": 15818,
            "state_multiplier": 1.392275508
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15827,
        "fields": {
            "candidate": 8000,
            "state": 15826,
            "state_multiplier": 0.6337976
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15828,
        "fields": {
            "candidate": 8001,
            "state": 15826,
            "state_multiplier": 1.524897618
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15835,
        "fields": {
            "candidate": 8000,
            "state": 15834,
            "state_multiplier": 0.769104862
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15836,
        "fields": {
            "candidate": 8001,
            "state": 15834,
            "state_multiplier": 1.391939544
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15843,
        "fields": {
            "candidate": 8000,
            "state": 15842,
            "state_multiplier": 0.597410641
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15844,
        "fields": {
            "candidate": 8001,
            "state": 15842,
            "state_multiplier": 1.567826463
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15851,
        "fields": {
            "candidate": 8000,
            "state": 15850,
            "state_multiplier": 0.588404789
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15852,
        "fields": {
            "candidate": 8001,
            "state": 15850,
            "state_multiplier": 1.544752038
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15859,
        "fields": {
            "candidate": 8000,
            "state": 15858,
            "state_multiplier": 0.712474545
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15860,
        "fields": {
            "candidate": 8001,
            "state": 15858,
            "state_multiplier": 1.45304992
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15867,
        "fields": {
            "candidate": 8000,
            "state": 15866,
            "state_multiplier": 0.822242076
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15868,
        "fields": {
            "candidate": 8001,
            "state": 15866,
            "state_multiplier": 1.33444607
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15875,
        "fields": {
            "candidate": 8000,
            "state": 15874,
            "state_multiplier": 0.75310107
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15876,
        "fields": {
            "candidate": 8001,
            "state": 15874,
            "state_multiplier": 1.402615204
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15883,
        "fields": {
            "candidate": 8000,
            "state": 15882,
            "state_multiplier": 0.701019412
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15884,
        "fields": {
            "candidate": 8001,
            "state": 15882,
            "state_multiplier": 1.45813162
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15891,
        "fields": {
            "candidate": 8000,
            "state": 15890,
            "state_multiplier": 0.983826223
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15892,
        "fields": {
            "candidate": 8001,
            "state": 15890,
            "state_multiplier": 1.145242198
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15899,
        "fields": {
            "candidate": 8000,
            "state": 15898,
            "state_multiplier": 0.77031011
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15900,
        "fields": {
            "candidate": 8001,
            "state": 15898,
            "state_multiplier": 1.399992985
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15907,
        "fields": {
            "candidate": 8000,
            "state": 15906,
            "state_multiplier": 0.594218173
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15908,
        "fields": {
            "candidate": 8001,
            "state": 15906,
            "state_multiplier": 1.57788675
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15915,
        "fields": {
            "candidate": 8000,
            "state": 15914,
            "state_multiplier": 0.762711261
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15916,
        "fields": {
            "candidate": 8001,
            "state": 15914,
            "state_multiplier": 1.405737835
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15923,
        "fields": {
            "candidate": 8000,
            "state": 15922,
            "state_multiplier": 0.808503444
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15924,
        "fields": {
            "candidate": 8001,
            "state": 15922,
            "state_multiplier": 1.333573334
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15931,
        "fields": {
            "candidate": 8000,
            "state": 15930,
            "state_multiplier": 0.695398817
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15932,
        "fields": {
            "candidate": 8001,
            "state": 15930,
            "state_multiplier": 1.467926177
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15939,
        "fields": {
            "candidate": 8000,
            "state": 15938,
            "state_multiplier": 0.650316621
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15940,
        "fields": {
            "candidate": 8001,
            "state": 15938,
            "state_multiplier": 1.516042641
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15947,
        "fields": {
            "candidate": 8000,
            "state": 15946,
            "state_multiplier": 0.903403503
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15948,
        "fields": {
            "candidate": 8001,
            "state": 15946,
            "state_multiplier": 1.217371569
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15955,
        "fields": {
            "candidate": 8000,
            "state": 15954,
            "state_multiplier": 1.363678764
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15956,
        "fields": {
            "candidate": 8001,
            "state": 15954,
            "state_multiplier": 0.633659937
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15963,
        "fields": {
            "candidate": 8000,
            "state": 15962,
            "state_multiplier": 1.325975997
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15964,
        "fields": {
            "candidate": 8001,
            "state": 15962,
            "state_multiplier": 0.704673032
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15971,
        "fields": {
            "candidate": 8000,
            "state": 15970,
            "state_multiplier": 0.736332398
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15972,
        "fields": {
            "candidate": 8001,
            "state": 15970,
            "state_multiplier": 1.42129501
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15973,
        "fields": {
            "candidate": 8002,
            "state": 15258,
            "state_multiplier": 0.028468249
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15974,
        "fields": {
            "candidate": 8002,
            "state": 15266,
            "state_multiplier": 0.025306729
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15975,
        "fields": {
            "candidate": 8002,
            "state": 15274,
            "state_multiplier": 0.027814809
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15976,
        "fields": {
            "candidate": 8002,
            "state": 15282,
            "state_multiplier": 0.025295221
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15977,
        "fields": {
            "candidate": 8002,
            "state": 15290,
            "state_multiplier": 0.027457924
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15978,
        "fields": {
            "candidate": 8002,
            "state": 15298,
            "state_multiplier": 0.028209078
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15979,
        "fields": {
            "candidate": 8002,
            "state": 15306,
            "state_multiplier": 0.033305829
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15980,
        "fields": {
            "candidate": 8002,
            "state": 15314,
            "state_multiplier": 0.031883075
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15981,
        "fields": {
            "candidate": 8002,
            "state": 15322,
            "state_multiplier": 0.029582134
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15982,
        "fields": {
            "candidate": 8002,
            "state": 15330,
            "state_multiplier": 0.02634786
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15983,
        "fields": {
            "candidate": 8002,
            "state": 15338,
            "state_multiplier": 0.024809037
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15984,
        "fields": {
            "candidate": 8002,
            "state": 15346,
            "state_multiplier": 0.035312554
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15985,
        "fields": {
            "candidate": 8002,
            "state": 15354,
            "state_multiplier": 0.030077632
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15986,
        "fields": {
            "candidate": 8002,
            "state": 15362,
            "state_multiplier": 0.026074901
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15987,
        "fields": {
            "candidate": 8002,
            "state": 15370,
            "state_multiplier": 0.03272029
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15988,
        "fields": {
            "candidate": 8002,
            "state": 15386,
            "state_multiplier": 0.030702826
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15989,
        "fields": {
            "candidate": 8002,
            "state": 15394,
            "state_multiplier": 0.026883203
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15990,
        "fields": {
            "candidate": 8002,
            "state": 15418,
            "state_multiplier": 0.035104649
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15991,
        "fields": {
            "candidate": 8002,
            "state": 15426,
            "state_multiplier": 0.019974931
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15992,
        "fields": {
            "candidate": 8002,
            "state": 15434,
            "state_multiplier": 0.037411099
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15993,
        "fields": {
            "candidate": 8002,
            "state": 15442,
            "state_multiplier": 0.029116331
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15994,
        "fields": {
            "candidate": 8002,
            "state": 15450,
            "state_multiplier": 0.025920125
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15995,
        "fields": {
            "candidate": 8002,
            "state": 15458,
            "state_multiplier": 0.023276518
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15996,
        "fields": {
            "candidate": 8002,
            "state": 15466,
            "state_multiplier": 0.024748904
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15997,
        "fields": {
            "candidate": 8002,
            "state": 15474,
            "state_multiplier": 0.027054113
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15998,
        "fields": {
            "candidate": 8002,
            "state": 15482,
            "state_multiplier": 0.030206464
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 15999,
        "fields": {
            "candidate": 8002,
            "state": 15490,
            "state_multiplier": 0.029487662
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16000,
        "fields": {
            "candidate": 8002,
            "state": 15498,
            "state_multiplier": 0.024182186
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16001,
        "fields": {
            "candidate": 8002,
            "state": 15514,
            "state_multiplier": 0.037106678
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16002,
        "fields": {
            "candidate": 8002,
            "state": 15522,
            "state_multiplier": 0.033143841
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16003,
        "fields": {
            "candidate": 8002,
            "state": 15530,
            "state_multiplier": 0.02657508
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16004,
        "fields": {
            "candidate": 8002,
            "state": 15538,
            "state_multiplier": 0.031962281
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16005,
        "fields": {
            "candidate": 8002,
            "state": 15546,
            "state_multiplier": 0.019147167
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16006,
        "fields": {
            "candidate": 8002,
            "state": 15554,
            "state_multiplier": 0.037470157
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16007,
        "fields": {
            "candidate": 8002,
            "state": 15562,
            "state_multiplier": 0.03418526
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16008,
        "fields": {
            "candidate": 8002,
            "state": 15570,
            "state_multiplier": 0.036558428
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16009,
        "fields": {
            "candidate": 8002,
            "state": 15578,
            "state_multiplier": 0.025776579
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16010,
        "fields": {
            "candidate": 8002,
            "state": 15586,
            "state_multiplier": 0.027743712
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16011,
        "fields": {
            "candidate": 8002,
            "state": 15594,
            "state_multiplier": 0.023569232
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16012,
        "fields": {
            "candidate": 8002,
            "state": 15602,
            "state_multiplier": 0.033509472
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16013,
        "fields": {
            "candidate": 8002,
            "state": 15610,
            "state_multiplier": 0.022737176
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16014,
        "fields": {
            "candidate": 8002,
            "state": 15618,
            "state_multiplier": 0.049130686
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16015,
        "fields": {
            "candidate": 8002,
            "state": 15634,
            "state_multiplier": 0.030142734
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16016,
        "fields": {
            "candidate": 8002,
            "state": 15642,
            "state_multiplier": 0.025395866
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16017,
        "fields": {
            "candidate": 8002,
            "state": 15650,
            "state_multiplier": 0.020812805
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16018,
        "fields": {
            "candidate": 8002,
            "state": 15666,
            "state_multiplier": 0.025760152
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16019,
        "fields": {
            "candidate": 8002,
            "state": 15674,
            "state_multiplier": 0.020395162
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16020,
        "fields": {
            "candidate": 8002,
            "state": 15682,
            "state_multiplier": 0.028392591
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16021,
        "fields": {
            "candidate": 8002,
            "state": 15690,
            "state_multiplier": 0.027365493
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16022,
        "fields": {
            "candidate": 8002,
            "state": 15706,
            "state_multiplier": 0.022898661
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16023,
        "fields": {
            "candidate": 8002,
            "state": 15714,
            "state_multiplier": 0.029203383
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16024,
        "fields": {
            "candidate": 8002,
            "state": 15722,
            "state_multiplier": 0.026841236
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16025,
        "fields": {
            "candidate": 8002,
            "state": 15730,
            "state_multiplier": 0.029544302
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16026,
        "fields": {
            "candidate": 8002,
            "state": 15738,
            "state_multiplier": 0.033555794
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16027,
        "fields": {
            "candidate": 8002,
            "state": 15746,
            "state_multiplier": 0.026340375
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16028,
        "fields": {
            "candidate": 8002,
            "state": 15754,
            "state_multiplier": 0.028185155
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16029,
        "fields": {
            "candidate": 8002,
            "state": 15762,
            "state_multiplier": 0.026980236
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16030,
        "fields": {
            "candidate": 8002,
            "state": 15770,
            "state_multiplier": 0.025441887
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16031,
        "fields": {
            "candidate": 8002,
            "state": 15778,
            "state_multiplier": 0.041841754
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16032,
        "fields": {
            "candidate": 8002,
            "state": 15786,
            "state_multiplier": 0.034755728
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16033,
        "fields": {
            "candidate": 8002,
            "state": 15794,
            "state_multiplier": 0.028971198
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16034,
        "fields": {
            "candidate": 8002,
            "state": 15802,
            "state_multiplier": 0.033474935
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16035,
        "fields": {
            "candidate": 8002,
            "state": 15810,
            "state_multiplier": 0.020301107
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16036,
        "fields": {
            "candidate": 8002,
            "state": 15818,
            "state_multiplier": 0.029135177
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16037,
        "fields": {
            "candidate": 8002,
            "state": 15826,
            "state_multiplier": 0.032712703
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16038,
        "fields": {
            "candidate": 8002,
            "state": 15834,
            "state_multiplier": 0.030968743
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16039,
        "fields": {
            "candidate": 8002,
            "state": 15842,
            "state_multiplier": 0.029435038
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16040,
        "fields": {
            "candidate": 8002,
            "state": 15850,
            "state_multiplier": 0.045257882
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16041,
        "fields": {
            "candidate": 8002,
            "state": 15858,
            "state_multiplier": 0.032187662
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16042,
        "fields": {
            "candidate": 8002,
            "state": 15866,
            "state_multiplier": 0.023564805
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16043,
        "fields": {
            "candidate": 8002,
            "state": 15874,
            "state_multiplier": 0.029902976
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16044,
        "fields": {
            "candidate": 8002,
            "state": 15882,
            "state_multiplier": 0.037536347
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16045,
        "fields": {
            "candidate": 8002,
            "state": 15890,
            "state_multiplier": 0.025103654
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16046,
        "fields": {
            "candidate": 8002,
            "state": 15898,
            "state_multiplier": 0.029336313
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16047,
        "fields": {
            "candidate": 8002,
            "state": 15906,
            "state_multiplier": 0.03156031
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16048,
        "fields": {
            "candidate": 8002,
            "state": 15914,
            "state_multiplier": 0.032646781
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16049,
        "fields": {
            "candidate": 8002,
            "state": 15922,
            "state_multiplier": 0.032236081
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16050,
        "fields": {
            "candidate": 8002,
            "state": 15930,
            "state_multiplier": 0.026100765
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16051,
        "fields": {
            "candidate": 8002,
            "state": 15938,
            "state_multiplier": 0.028971023
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16052,
        "fields": {
            "candidate": 8002,
            "state": 15946,
            "state_multiplier": 0.025445728
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16053,
        "fields": {
            "candidate": 8002,
            "state": 15954,
            "state_multiplier": 0.01583661
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16054,
        "fields": {
            "candidate": 8002,
            "state": 15962,
            "state_multiplier": 0.019709709
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16055,
        "fields": {
            "candidate": 8002,
            "state": 15970,
            "state_multiplier": 0.033053495
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16056,
        "fields": {
            "candidate": 8003,
            "state": 15258,
            "state_multiplier": 0.024682567
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16057,
        "fields": {
            "candidate": 8003,
            "state": 15266,
            "state_multiplier": 0.020651566
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16058,
        "fields": {
            "candidate": 8003,
            "state": 15274,
            "state_multiplier": 0.020637137
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16059,
        "fields": {
            "candidate": 8003,
            "state": 15282,
            "state_multiplier": 0.02655297
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16060,
        "fields": {
            "candidate": 8003,
            "state": 15290,
            "state_multiplier": 0.018355437
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16061,
        "fields": {
            "candidate": 8003,
            "state": 15298,
            "state_multiplier": 0.026732474
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16062,
        "fields": {
            "candidate": 8003,
            "state": 15306,
            "state_multiplier": 0.026755587
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16063,
        "fields": {
            "candidate": 8003,
            "state": 15314,
            "state_multiplier": 0.024128416
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16064,
        "fields": {
            "candidate": 8003,
            "state": 15322,
            "state_multiplier": 0.028382607
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16065,
        "fields": {
            "candidate": 8003,
            "state": 15330,
            "state_multiplier": 0.019789943
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16066,
        "fields": {
            "candidate": 8003,
            "state": 15338,
            "state_multiplier": 0.020212132
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16067,
        "fields": {
            "candidate": 8003,
            "state": 15346,
            "state_multiplier": 0.028792354
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16068,
        "fields": {
            "candidate": 8003,
            "state": 15354,
            "state_multiplier": 0.024746511
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16069,
        "fields": {
            "candidate": 8003,
            "state": 15362,
            "state_multiplier": 0.027020899
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16070,
        "fields": {
            "candidate": 8003,
            "state": 15370,
            "state_multiplier": 0.018962679
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16071,
        "fields": {
            "candidate": 8003,
            "state": 15386,
            "state_multiplier": 0.024822805
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16072,
        "fields": {
            "candidate": 8003,
            "state": 15394,
            "state_multiplier": 0.025960663
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16073,
        "fields": {
            "candidate": 8003,
            "state": 15418,
            "state_multiplier": 0.03081709
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16074,
        "fields": {
            "candidate": 8003,
            "state": 15426,
            "state_multiplier": 0.016066596
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16075,
        "fields": {
            "candidate": 8003,
            "state": 15434,
            "state_multiplier": 0.028546783
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16076,
        "fields": {
            "candidate": 8003,
            "state": 15442,
            "state_multiplier": 0.021768469
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16077,
        "fields": {
            "candidate": 8003,
            "state": 15450,
            "state_multiplier": 0.018559819
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16078,
        "fields": {
            "candidate": 8003,
            "state": 15458,
            "state_multiplier": 0.018956519
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16079,
        "fields": {
            "candidate": 8003,
            "state": 15466,
            "state_multiplier": 0.016142508
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16080,
        "fields": {
            "candidate": 8003,
            "state": 15474,
            "state_multiplier": 0.022628407
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16081,
        "fields": {
            "candidate": 8003,
            "state": 15482,
            "state_multiplier": 0.028342498
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16082,
        "fields": {
            "candidate": 8003,
            "state": 15490,
            "state_multiplier": 0.026573673
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16083,
        "fields": {
            "candidate": 8003,
            "state": 15498,
            "state_multiplier": 0.018025737
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16084,
        "fields": {
            "candidate": 8003,
            "state": 15514,
            "state_multiplier": 0.026605455
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16085,
        "fields": {
            "candidate": 8003,
            "state": 15522,
            "state_multiplier": 0.026802897
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16086,
        "fields": {
            "candidate": 8003,
            "state": 15530,
            "state_multiplier": 0.017991537
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16087,
        "fields": {
            "candidate": 8003,
            "state": 15538,
            "state_multiplier": 0.027841176
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16088,
        "fields": {
            "candidate": 8003,
            "state": 15546,
            "state_multiplier": 0.016444896
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16089,
        "fields": {
            "candidate": 8003,
            "state": 15554,
            "state_multiplier": 0.026670471
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16090,
        "fields": {
            "candidate": 8003,
            "state": 15562,
            "state_multiplier": 0.028134135
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16091,
        "fields": {
            "candidate": 8003,
            "state": 15570,
            "state_multiplier": 0.028285964
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16092,
        "fields": {
            "candidate": 8003,
            "state": 15578,
            "state_multiplier": 0.021229277
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16093,
        "fields": {
            "candidate": 8003,
            "state": 15586,
            "state_multiplier": 0.022534299
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16094,
        "fields": {
            "candidate": 8003,
            "state": 15594,
            "state_multiplier": 0.017578076
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16095,
        "fields": {
            "candidate": 8003,
            "state": 15602,
            "state_multiplier": 0.029273543
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16096,
        "fields": {
            "candidate": 8003,
            "state": 15610,
            "state_multiplier": 0.016592811
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16097,
        "fields": {
            "candidate": 8003,
            "state": 15618,
            "state_multiplier": 0.014623324
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16098,
        "fields": {
            "candidate": 8003,
            "state": 15634,
            "state_multiplier": 0.03431609
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16099,
        "fields": {
            "candidate": 8003,
            "state": 15642,
            "state_multiplier": 0.022469704
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16100,
        "fields": {
            "candidate": 8003,
            "state": 15650,
            "state_multiplier": 0.012759117
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16101,
        "fields": {
            "candidate": 8003,
            "state": 15666,
            "state_multiplier": 0.026933744
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16102,
        "fields": {
            "candidate": 8003,
            "state": 15674,
            "state_multiplier": 0.014267954
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16103,
        "fields": {
            "candidate": 8003,
            "state": 15682,
            "state_multiplier": 0.028052837
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16104,
        "fields": {
            "candidate": 8003,
            "state": 15690,
            "state_multiplier": 0.022189951
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16105,
        "fields": {
            "candidate": 8003,
            "state": 15706,
            "state_multiplier": 0.018338637
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16106,
        "fields": {
            "candidate": 8003,
            "state": 15714,
            "state_multiplier": 0.026177351
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16107,
        "fields": {
            "candidate": 8003,
            "state": 15722,
            "state_multiplier": 0.020690884
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16108,
        "fields": {
            "candidate": 8003,
            "state": 15730,
            "state_multiplier": 0.024203367
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16109,
        "fields": {
            "candidate": 8003,
            "state": 15738,
            "state_multiplier": 0.027303968
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16110,
        "fields": {
            "candidate": 8003,
            "state": 15746,
            "state_multiplier": 0.022941369
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16111,
        "fields": {
            "candidate": 8003,
            "state": 15754,
            "state_multiplier": 0.018836427
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16112,
        "fields": {
            "candidate": 8003,
            "state": 15762,
            "state_multiplier": 0.025161278
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16113,
        "fields": {
            "candidate": 8003,
            "state": 15770,
            "state_multiplier": 0.026453713
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16114,
        "fields": {
            "candidate": 8003,
            "state": 15778,
            "state_multiplier": 0.028370383
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16115,
        "fields": {
            "candidate": 8003,
            "state": 15786,
            "state_multiplier": 0.02575485
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16116,
        "fields": {
            "candidate": 8003,
            "state": 15794,
            "state_multiplier": 0.024150516
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16117,
        "fields": {
            "candidate": 8003,
            "state": 15802,
            "state_multiplier": 0.031026536
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16118,
        "fields": {
            "candidate": 8003,
            "state": 15810,
            "state_multiplier": 0.014512136
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16119,
        "fields": {
            "candidate": 8003,
            "state": 15818,
            "state_multiplier": 0.02569188
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16120,
        "fields": {
            "candidate": 8003,
            "state": 15826,
            "state_multiplier": 0.028577292
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16121,
        "fields": {
            "candidate": 8003,
            "state": 15834,
            "state_multiplier": 0.027085459
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16122,
        "fields": {
            "candidate": 8003,
            "state": 15842,
            "state_multiplier": 0.025797618
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16123,
        "fields": {
            "candidate": 8003,
            "state": 15850,
            "state_multiplier": 0.039176384
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16124,
        "fields": {
            "candidate": 8003,
            "state": 15858,
            "state_multiplier": 0.022159061
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16125,
        "fields": {
            "candidate": 8003,
            "state": 15866,
            "state_multiplier": 0.014556985
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16126,
        "fields": {
            "candidate": 8003,
            "state": 15874,
            "state_multiplier": 0.022416831
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16127,
        "fields": {
            "candidate": 8003,
            "state": 15882,
            "state_multiplier": 0.026756188
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16128,
        "fields": {
            "candidate": 8003,
            "state": 15890,
            "state_multiplier": 0.024673713
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16129,
        "fields": {
            "candidate": 8003,
            "state": 15898,
            "state_multiplier": 0.025825764
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16130,
        "fields": {
            "candidate": 8003,
            "state": 15906,
            "state_multiplier": 0.025319109
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16131,
        "fields": {
            "candidate": 8003,
            "state": 15914,
            "state_multiplier": 0.018822424
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16132,
        "fields": {
            "candidate": 8003,
            "state": 15922,
            "state_multiplier": 0.022448439
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16133,
        "fields": {
            "candidate": 8003,
            "state": 15930,
            "state_multiplier": 0.022673
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16134,
        "fields": {
            "candidate": 8003,
            "state": 15938,
            "state_multiplier": 0.029515424
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16135,
        "fields": {
            "candidate": 8003,
            "state": 15946,
            "state_multiplier": 0.024967527
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16136,
        "fields": {
            "candidate": 8003,
            "state": 15954,
            "state_multiplier": 0.013548802
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16137,
        "fields": {
            "candidate": 8003,
            "state": 15962,
            "state_multiplier": 0.023297099
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 16138,
        "fields": {
            "candidate": 8003,
            "state": 15970,
            "state_multiplier": 0.026951857
        }
    }
];

campaignTrail_temp.answer_score_global_json = [
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15982,
        "fields": {
            "answer": 15980,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008821
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15987,
        "fields": {
            "answer": 15983,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.004693
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15995,
        "fields": {
            "answer": 15993,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008361
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 15999,
        "fields": {
            "answer": 15996,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.004761
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16001,
        "fields": {
            "answer": 15998,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.004233
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16003,
        "fields": {
            "answer": 16002,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.003225
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16219,
        "fields": {
            "answer": 16006,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008229
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16220,
        "fields": {
            "answer": 16008,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005637
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16221,
        "fields": {
            "answer": 16012,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.000453
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16222,
        "fields": {
            "answer": 16016,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008565
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16223,
        "fields": {
            "answer": 16018,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.000261
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16224,
        "fields": {
            "answer": 16020,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005229
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16226,
        "fields": {
            "answer": 16023,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.010109
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16228,
        "fields": {
            "answer": 16025,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006845
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16229,
        "fields": {
            "answer": 16027,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005261
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16230,
        "fields": {
            "answer": 16029,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.001939
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16231,
        "fields": {
            "answer": 16032,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006401
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16238,
        "fields": {
            "answer": 16034,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005393
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16240,
        "fields": {
            "answer": 16036,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.000799
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16242,
        "fields": {
            "answer": 16038,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007745
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16243,
        "fields": {
            "answer": 16041,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008485
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16247,
        "fields": {
            "answer": 16043,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007093
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16248,
        "fields": {
            "answer": 16045,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.002507
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16250,
        "fields": {
            "answer": 16047,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008773
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16253,
        "fields": {
            "answer": 16050,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009313
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16256,
        "fields": {
            "answer": 16052,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006721
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16260,
        "fields": {
            "answer": 16055,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.000491
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16261,
        "fields": {
            "answer": 16059,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009169
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16263,
        "fields": {
            "answer": 16061,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005041
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16265,
        "fields": {
            "answer": 16063,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.000815
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16267,
        "fields": {
            "answer": 16065,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007105
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16269,
        "fields": {
            "answer": 16068,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008341
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16273,
        "fields": {
            "answer": 16070,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005269
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16274,
        "fields": {
            "answer": 16072,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.003445
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16276,
        "fields": {
            "answer": 16074,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005941
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16279,
        "fields": {
            "answer": 16077,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009145
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16281,
        "fields": {
            "answer": 16079,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.000119
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16285,
        "fields": {
            "answer": 16083,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008437
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16287,
        "fields": {
            "answer": 16158,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009877
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16288,
        "fields": {
            "answer": 16160,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.001403
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16289,
        "fields": {
            "answer": 16161,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007477
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16292,
        "fields": {
            "answer": 16086,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.010273
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16293,
        "fields": {
            "answer": 16088,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.003119
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16295,
        "fields": {
            "answer": 16090,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008785
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16296,
        "fields": {
            "answer": 16092,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.001873
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16297,
        "fields": {
            "answer": 16095,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009229
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16300,
        "fields": {
            "answer": 16097,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007693
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16301,
        "fields": {
            "answer": 16099,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.000947
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16302,
        "fields": {
            "answer": 16101,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16306,
        "fields": {
            "answer": 16104,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005761
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16307,
        "fields": {
            "answer": 16106,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006625
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16311,
        "fields": {
            "answer": 16110,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006625
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16312,
        "fields": {
            "answer": 16113,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.013681
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16313,
        "fields": {
            "answer": 16114,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.007692
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16316,
        "fields": {
            "answer": 16117,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.002927
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16318,
        "fields": {
            "answer": 16119,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.002593
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16320,
        "fields": {
            "answer": 16122,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009757
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16322,
        "fields": {
            "answer": 16124,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.000419
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16324,
        "fields": {
            "answer": 16126,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007645
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16328,
        "fields": {
            "answer": 16131,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007357
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16330,
        "fields": {
            "answer": 16133,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007549
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16333,
        "fields": {
            "answer": 16137,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005245
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16335,
        "fields": {
            "answer": 16140,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.010453
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16337,
        "fields": {
            "answer": 16142,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.001163
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16339,
        "fields": {
            "answer": 16144,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008725
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16341,
        "fields": {
            "answer": 16146,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.001669
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16344,
        "fields": {
            "answer": 16149,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008869
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16346,
        "fields": {
            "answer": 16151,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.010597
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16347,
        "fields": {
            "answer": 16153,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.002411
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16348,
        "fields": {
            "answer": 16155,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.002245
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16349,
        "fields": {
            "answer": 16190,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005809
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16350,
        "fields": {
            "answer": 16192,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006385
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16351,
        "fields": {
            "answer": 16194,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.000673
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16352,
        "fields": {
            "answer": 16196,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006097
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16353,
        "fields": {
            "answer": 16167,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007777
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16354,
        "fields": {
            "answer": 16165,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008497
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16355,
        "fields": {
            "answer": 16169,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.002664
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16358,
        "fields": {
            "answer": 16171,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.000385
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16359,
        "fields": {
            "answer": 16174,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.008905
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16360,
        "fields": {
            "answer": 16176,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.002041
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16362,
        "fields": {
            "answer": 16181,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009565
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16363,
        "fields": {
            "answer": 16183,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007213
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16367,
        "fields": {
            "answer": 16185,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007933
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16368,
        "fields": {
            "answer": 16187,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.002531
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16369,
        "fields": {
            "answer": 16199,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.007897
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16371,
        "fields": {
            "answer": 16201,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": -0.001079
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16372,
        "fields": {
            "answer": 16203,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.009481
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16374,
        "fields": {
            "answer": 16206,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.003745
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16375,
        "fields": {
            "answer": 16207,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005225
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16376,
        "fields": {
            "answer": 16208,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005225
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16377,
        "fields": {
            "answer": 16209,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.005225
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16381,
        "fields": {
            "answer": 16211,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.047549
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16384,
        "fields": {
            "answer": 16213,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.045293
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16385,
        "fields": {
            "answer": 16215,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.036749
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 16386,
        "fields": {
            "answer": 16217,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.047021
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106017,
        "fields": {
            "answer": 15980,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.002928
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106018,
        "fields": {
            "answer": 15996,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.000804
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106019,
        "fields": {
            "answer": 15998,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001188
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106020,
        "fields": {
            "answer": 16002,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.00006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106021,
        "fields": {
            "answer": 16010,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.003564
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106022,
        "fields": {
            "answer": 16012,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001176
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106023,
        "fields": {
            "answer": 16029,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001572
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106024,
        "fields": {
            "answer": 16025,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.005172
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106025,
        "fields": {
            "answer": 16036,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.01224
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106026,
        "fields": {
            "answer": 16038,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.012268
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106027,
        "fields": {
            "answer": 16034,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106028,
        "fields": {
            "answer": 16043,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001068
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106029,
        "fields": {
            "answer": 16045,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.003744
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106030,
        "fields": {
            "answer": 16047,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001908
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106031,
        "fields": {
            "answer": 16054,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.0009
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106032,
        "fields": {
            "answer": 16050,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00186
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106033,
        "fields": {
            "answer": 16065,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.000456
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106034,
        "fields": {
            "answer": 16063,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000024
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106035,
        "fields": {
            "answer": 16061,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.00012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106036,
        "fields": {
            "answer": 16059,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001368
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106037,
        "fields": {
            "answer": 16072,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.002532
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106038,
        "fields": {
            "answer": 16079,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00048
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106039,
        "fields": {
            "answer": 16083,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001872
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106040,
        "fields": {
            "answer": 16081,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000576
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106041,
        "fields": {
            "answer": 16158,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001884
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106042,
        "fields": {
            "answer": 16161,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.000756
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106043,
        "fields": {
            "answer": 16160,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001596
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106044,
        "fields": {
            "answer": 16092,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.003432
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106045,
        "fields": {
            "answer": 16095,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000348
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106046,
        "fields": {
            "answer": 16097,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000348
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106047,
        "fields": {
            "answer": 16099,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.003108
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106048,
        "fields": {
            "answer": 16101,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000348
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106049,
        "fields": {
            "answer": 16108,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00144
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106050,
        "fields": {
            "answer": 16113,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.012579
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106051,
        "fields": {
            "answer": 16117,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.012015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106052,
        "fields": {
            "answer": 16119,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00552
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106053,
        "fields": {
            "answer": 16114,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006961
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106054,
        "fields": {
            "answer": 16122,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00144
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106055,
        "fields": {
            "answer": 16124,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106056,
        "fields": {
            "answer": 16128,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00048
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106057,
        "fields": {
            "answer": 16135,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001536
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106058,
        "fields": {
            "answer": 16137,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000912
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106059,
        "fields": {
            "answer": 16142,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001464
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106060,
        "fields": {
            "answer": 16146,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.002472
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106061,
        "fields": {
            "answer": 16151,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001392
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106062,
        "fields": {
            "answer": 16153,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00648
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106063,
        "fields": {
            "answer": 16155,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.000864
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106064,
        "fields": {
            "answer": 16190,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.0006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106083,
        "fields": {
            "answer": 16192,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.002904
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106084,
        "fields": {
            "answer": 16194,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.00228
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106104,
        "fields": {
            "answer": 16171,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.002196
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106105,
        "fields": {
            "answer": 16176,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.0012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106106,
        "fields": {
            "answer": 16178,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.002928
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106107,
        "fields": {
            "answer": 16187,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001212
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106108,
        "fields": {
            "answer": 16201,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.0036
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106137,
        "fields": {
            "answer": 16211,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001668
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106138,
        "fields": {
            "answer": 16213,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001092
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106139,
        "fields": {
            "answer": 16215,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000588
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106140,
        "fields": {
            "answer": 16217,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.001236
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106141,
        "fields": {
            "answer": 15985,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.068325
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106142,
        "fields": {
            "answer": 15989,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.125623
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106143,
        "fields": {
            "answer": 16010,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.003045
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106144,
        "fields": {
            "answer": 16054,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.004129
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106145,
        "fields": {
            "answer": 16081,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.003301
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106146,
        "fields": {
            "answer": 16108,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.002641
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106147,
        "fields": {
            "answer": 16128,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.004189
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106148,
        "fields": {
            "answer": 16135,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.002845
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106149,
        "fields": {
            "answer": 16169,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.003649
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106150,
        "fields": {
            "answer": 16178,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.003961
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106151,
        "fields": {
            "answer": 15983,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000672
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106152,
        "fields": {
            "answer": 15985,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000672
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106153,
        "fields": {
            "answer": 15989,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000672
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106154,
        "fields": {
            "answer": 15993,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000828
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106155,
        "fields": {
            "answer": 16006,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001416
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106156,
        "fields": {
            "answer": 16008,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001416
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106157,
        "fields": {
            "answer": 16023,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.002028
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106158,
        "fields": {
            "answer": 16027,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.002028
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106159,
        "fields": {
            "answer": 16032,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.01236
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106160,
        "fields": {
            "answer": 16041,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001236
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106161,
        "fields": {
            "answer": 16052,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000828
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106162,
        "fields": {
            "answer": 16055,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000828
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106163,
        "fields": {
            "answer": 16068,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000588
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106164,
        "fields": {
            "answer": 16070,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000588
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106165,
        "fields": {
            "answer": 16074,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000588
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106166,
        "fields": {
            "answer": 16077,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000768
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106167,
        "fields": {
            "answer": 16086,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000792
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106168,
        "fields": {
            "answer": 16088,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000792
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106169,
        "fields": {
            "answer": 16090,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000792
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106170,
        "fields": {
            "answer": 16104,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000336
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106171,
        "fields": {
            "answer": 16106,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000336
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106172,
        "fields": {
            "answer": 16110,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000336
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106173,
        "fields": {
            "answer": 16126,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001248
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106174,
        "fields": {
            "answer": 16131,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000192
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106175,
        "fields": {
            "answer": 16133,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000192
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106176,
        "fields": {
            "answer": 16140,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001176
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106177,
        "fields": {
            "answer": 16144,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001176
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106178,
        "fields": {
            "answer": 16149,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.002544
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106179,
        "fields": {
            "answer": 16165,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001452
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106180,
        "fields": {
            "answer": 16167,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.001452
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106181,
        "fields": {
            "answer": 16174,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.002064
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106182,
        "fields": {
            "answer": 16181,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000276
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106183,
        "fields": {
            "answer": 16183,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000276
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106184,
        "fields": {
            "answer": 16185,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.000276
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106185,
        "fields": {
            "answer": 16196,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.002472
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106186,
        "fields": {
            "answer": 16199,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.0012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 106187,
        "fields": {
            "answer": 16203,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.0012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 108020,
        "fields": {
            "answer": 108001,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006417
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 108021,
        "fields": {
            "answer": 108001,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.0008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 108022,
        "fields": {
            "answer": 108002,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.004417
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 108023,
        "fields": {
            "answer": 108002,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.0002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 108024,
        "fields": {
            "answer": 108003,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.001417
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 108025,
        "fields": {
            "answer": 108003,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.0006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 170025,
        "fields": {
            "answer": 170021,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006461
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 170026,
        "fields": {
            "answer": 170022,
            "candidate": 8000,
            "affected_candidate": 8000,
            "global_multiplier": 0.006105
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 170027,
        "fields": {
            "answer": 170021,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": -0.00124
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 170028,
        "fields": {
            "answer": 170022,
            "candidate": 8000,
            "affected_candidate": 8001,
            "global_multiplier": 0.0036
        }
    }
];

campaignTrail_temp.answer_score_issue_json = [
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16232,
        "fields": {
            "answer": 16023,
            "issue": 47,
            "issue_score": -0.78,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16233,
        "fields": {
            "answer": 16025,
            "issue": 47,
            "issue_score": -0.35,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16234,
        "fields": {
            "answer": 16027,
            "issue": 47,
            "issue_score": -0.52,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16235,
        "fields": {
            "answer": 16027,
            "issue": 48,
            "issue_score": -0.94,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16236,
        "fields": {
            "answer": 16029,
            "issue": 47,
            "issue_score": -0.18,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16237,
        "fields": {
            "answer": 16032,
            "issue": 47,
            "issue_score": -0.68,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16239,
        "fields": {
            "answer": 16034,
            "issue": 47,
            "issue_score": 0.1,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16241,
        "fields": {
            "answer": 16038,
            "issue": 47,
            "issue_score": -0.24,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16244,
        "fields": {
            "answer": 16041,
            "issue": 47,
            "issue_score": -0.55,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16245,
        "fields": {
            "answer": 16041,
            "issue": 51,
            "issue_score": -0.72,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16246,
        "fields": {
            "answer": 16043,
            "issue": 51,
            "issue_score": -0.2,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16249,
        "fields": {
            "answer": 16045,
            "issue": 47,
            "issue_score": 0.18,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16251,
        "fields": {
            "answer": 16047,
            "issue": 47,
            "issue_score": -0.53,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16252,
        "fields": {
            "answer": 16047,
            "issue": 51,
            "issue_score": -0.58,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16254,
        "fields": {
            "answer": 16050,
            "issue": 47,
            "issue_score": -0.6,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16255,
        "fields": {
            "answer": 16050,
            "issue": 51,
            "issue_score": -0.15,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16257,
        "fields": {
            "answer": 16052,
            "issue": 51,
            "issue_score": -0.65,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16259,
        "fields": {
            "answer": 16054,
            "issue": 51,
            "issue_score": -0.38,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16262,
        "fields": {
            "answer": 16059,
            "issue": 51,
            "issue_score": -0.25,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16264,
        "fields": {
            "answer": 16061,
            "issue": 47,
            "issue_score": -0.3,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16266,
        "fields": {
            "answer": 16063,
            "issue": 51,
            "issue_score": -0.42,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16268,
        "fields": {
            "answer": 16065,
            "issue": 51,
            "issue_score": 0.38,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16270,
        "fields": {
            "answer": 16068,
            "issue": 47,
            "issue_score": -0.58,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16271,
        "fields": {
            "answer": 16068,
            "issue": 48,
            "issue_score": -0.85,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16272,
        "fields": {
            "answer": 16070,
            "issue": 48,
            "issue_score": -1,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16275,
        "fields": {
            "answer": 16072,
            "issue": 48,
            "issue_score": -0.35,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16277,
        "fields": {
            "answer": 16074,
            "issue": 47,
            "issue_score": -0.53,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16278,
        "fields": {
            "answer": 16074,
            "issue": 48,
            "issue_score": -0.93,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16280,
        "fields": {
            "answer": 16077,
            "issue": 48,
            "issue_score": -0.52,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16282,
        "fields": {
            "answer": 16079,
            "issue": 48,
            "issue_score": -0.72,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16286,
        "fields": {
            "answer": 16083,
            "issue": 48,
            "issue_score": -0.36,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16290,
        "fields": {
            "answer": 16158,
            "issue": 47,
            "issue_score": -0.52,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16291,
        "fields": {
            "answer": 16158,
            "issue": 48,
            "issue_score": -0.76,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16294,
        "fields": {
            "answer": 16088,
            "issue": 47,
            "issue_score": -0.32,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16298,
        "fields": {
            "answer": 16095,
            "issue": 47,
            "issue_score": -0.52,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16299,
        "fields": {
            "answer": 16095,
            "issue": 48,
            "issue_score": -0.75,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16309,
        "fields": {
            "answer": 16108,
            "issue": 48,
            "issue_score": -0.72,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16314,
        "fields": {
            "answer": 16113,
            "issue": 47,
            "issue_score": -0.6,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16315,
        "fields": {
            "answer": 16114,
            "issue": 47,
            "issue_score": -0.76,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16317,
        "fields": {
            "answer": 16117,
            "issue": 47,
            "issue_score": 0.12,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16319,
        "fields": {
            "answer": 16119,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16321,
        "fields": {
            "answer": 16122,
            "issue": 47,
            "issue_score": -0.36,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16323,
        "fields": {
            "answer": 16124,
            "issue": 47,
            "issue_score": -0.42,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16325,
        "fields": {
            "answer": 16126,
            "issue": 47,
            "issue_score": -0.72,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16329,
        "fields": {
            "answer": 16131,
            "issue": 50,
            "issue_score": -0.85,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16331,
        "fields": {
            "answer": 16133,
            "issue": 50,
            "issue_score": -0.61,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16334,
        "fields": {
            "answer": 16137,
            "issue": 50,
            "issue_score": -0.67,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16336,
        "fields": {
            "answer": 16140,
            "issue": 49,
            "issue_score": -0.34,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16338,
        "fields": {
            "answer": 16142,
            "issue": 49,
            "issue_score": -0.95,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16340,
        "fields": {
            "answer": 16144,
            "issue": 49,
            "issue_score": -0.12,
            "issue_importance": 1.35,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16342,
        "fields": {
            "answer": 16146,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16343,
        "fields": {
            "answer": 16146,
            "issue": 48,
            "issue_score": -0.7,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16356,
        "fields": {
            "answer": 16169,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16357,
        "fields": {
            "answer": 16169,
            "issue": 48,
            "issue_score": -0.75,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16361,
        "fields": {
            "answer": 16174,
            "issue": 47,
            "issue_score": -0.4,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16364,
        "fields": {
            "answer": 16181,
            "issue": 47,
            "issue_score": -0.75,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16365,
        "fields": {
            "answer": 16181,
            "issue": 48,
            "issue_score": -0.87,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16366,
        "fields": {
            "answer": 16183,
            "issue": 48,
            "issue_score": -1,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16370,
        "fields": {
            "answer": 16199,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16378,
        "fields": {
            "answer": 16207,
            "issue": 47,
            "issue_score": -0.3,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16380,
        "fields": {
            "answer": 16209,
            "issue": 51,
            "issue_score": -0.05,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16382,
        "fields": {
            "answer": 16211,
            "issue": 47,
            "issue_score": -0.55,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16383,
        "fields": {
            "answer": 16211,
            "issue": 48,
            "issue_score": -0.75,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16384,
        "fields": {
            "answer": 16045,
            "issue": 51,
            "issue_score": 0.38,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16385,
        "fields": {
            "answer": 16061,
            "issue": 51,
            "issue_score": 0.1,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16386,
        "fields": {
            "answer": 16119,
            "issue": 48,
            "issue_score": -0.75,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16387,
        "fields": {
            "answer": 15993,
            "issue": 48,
            "issue_score": -0.73,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16388,
        "fields": {
            "answer": 15996,
            "issue": 47,
            "issue_score": -0.68,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16389,
        "fields": {
            "answer": 15998,
            "issue": 47,
            "issue_score": -0.5,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16390,
        "fields": {
            "answer": 16036,
            "issue": 47,
            "issue_score": -0.12,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16391,
        "fields": {
            "answer": 16081,
            "issue": 48,
            "issue_score": -0.9,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16392,
        "fields": {
            "answer": 16099,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16393,
        "fields": {
            "answer": 16099,
            "issue": 48,
            "issue_score": -0.72,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16394,
        "fields": {
            "answer": 16135,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16395,
        "fields": {
            "answer": 16135,
            "issue": 51,
            "issue_score": -0.1,
            "issue_importance": 0.95,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16396,
        "fields": {
            "answer": 16190,
            "issue": 47,
            "issue_score": -0.36,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16397,
        "fields": {
            "answer": 16190,
            "issue": 48,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16398,
        "fields": {
            "answer": 16178,
            "issue": 47,
            "issue_score": -0.42,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16399,
        "fields": {
            "answer": 16178,
            "issue": 48,
            "issue_score": -0.72,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16400,
        "fields": {
            "answer": 16187,
            "issue": 51,
            "issue_score": -0.65,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16401,
        "fields": {
            "answer": 16217,
            "issue": 47,
            "issue_score": -0.36,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16402,
        "fields": {
            "answer": 16092,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16403,
        "fields": {
            "answer": 16043,
            "issue": 47,
            "issue_score": -0.43,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16404,
        "fields": {
            "answer": 16052,
            "issue": 47,
            "issue_score": -0.7,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16405,
        "fields": {
            "answer": 16072,
            "issue": 47,
            "issue_score": -0.35,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16406,
        "fields": {
            "answer": 16108,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16407,
        "fields": {
            "answer": 16128,
            "issue": 47,
            "issue_score": -0.18,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16408,
        "fields": {
            "answer": 16155,
            "issue": 47,
            "issue_score": -0.42,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16409,
        "fields": {
            "answer": 16183,
            "issue": 47,
            "issue_score": -0.55,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16410,
        "fields": {
            "answer": 16002,
            "issue": 47,
            "issue_score": -0.42,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16411,
        "fields": {
            "answer": 16012,
            "issue": 47,
            "issue_score": -0.43,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16412,
        "fields": {
            "answer": 16012,
            "issue": 48,
            "issue_score": -0.7,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16413,
        "fields": {
            "answer": 16059,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16414,
        "fields": {
            "answer": 16086,
            "issue": 47,
            "issue_score": -0.5,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16415,
        "fields": {
            "answer": 16090,
            "issue": 47,
            "issue_score": -0.46,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16416,
        "fields": {
            "answer": 16101,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16417,
        "fields": {
            "answer": 16176,
            "issue": 47,
            "issue_score": -0.48,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 16418,
        "fields": {
            "answer": 16187,
            "issue": 47,
            "issue_score": -0.52,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 108030,
        "fields": {
            "answer": 108001,
            "issue": 47,
            "issue_score": -0.56,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 108031,
        "fields": {
            "answer": 108002,
            "issue": 47,
            "issue_score": -0.67,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 108032,
        "fields": {
            "answer": 108003,
            "issue": 47,
            "issue_score": -0.24,
            "issue_importance": 0.65,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    }
];

campaignTrail_temp.answer_score_state_json = [
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106065,
        "fields": {
            "answer": 16190,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106066,
        "fields": {
            "answer": 16190,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106067,
        "fields": {
            "answer": 16190,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106068,
        "fields": {
            "answer": 16190,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106069,
        "fields": {
            "answer": 16190,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106070,
        "fields": {
            "answer": 16190,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106071,
        "fields": {
            "answer": 16190,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106072,
        "fields": {
            "answer": 16190,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106073,
        "fields": {
            "answer": 16190,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106074,
        "fields": {
            "answer": 16190,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106075,
        "fields": {
            "answer": 16190,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106076,
        "fields": {
            "answer": 16190,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106077,
        "fields": {
            "answer": 16190,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106078,
        "fields": {
            "answer": 16190,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106079,
        "fields": {
            "answer": 16190,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106080,
        "fields": {
            "answer": 16190,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106081,
        "fields": {
            "answer": 16190,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106082,
        "fields": {
            "answer": 16190,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106085,
        "fields": {
            "answer": 16196,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106086,
        "fields": {
            "answer": 16196,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106087,
        "fields": {
            "answer": 16196,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106088,
        "fields": {
            "answer": 16196,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106089,
        "fields": {
            "answer": 16196,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106090,
        "fields": {
            "answer": 16196,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106091,
        "fields": {
            "answer": 16196,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106092,
        "fields": {
            "answer": 16196,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106093,
        "fields": {
            "answer": 16196,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106094,
        "fields": {
            "answer": 16196,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106095,
        "fields": {
            "answer": 16196,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106096,
        "fields": {
            "answer": 16196,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106097,
        "fields": {
            "answer": 16196,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106098,
        "fields": {
            "answer": 16196,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106099,
        "fields": {
            "answer": 16196,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106100,
        "fields": {
            "answer": 16196,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106101,
        "fields": {
            "answer": 16196,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106102,
        "fields": {
            "answer": 16196,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106103,
        "fields": {
            "answer": 16196,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106109,
        "fields": {
            "answer": 16206,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106110,
        "fields": {
            "answer": 16206,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106111,
        "fields": {
            "answer": 16206,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106112,
        "fields": {
            "answer": 16206,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.026
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106114,
        "fields": {
            "answer": 16207,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106115,
        "fields": {
            "answer": 16207,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.021
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106116,
        "fields": {
            "answer": 16207,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.017
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106117,
        "fields": {
            "answer": 16207,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106118,
        "fields": {
            "answer": 16208,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106119,
        "fields": {
            "answer": 16208,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106120,
        "fields": {
            "answer": 16208,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106121,
        "fields": {
            "answer": 16208,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.018
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106122,
        "fields": {
            "answer": 16208,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106123,
        "fields": {
            "answer": 16208,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.018
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106124,
        "fields": {
            "answer": 16208,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106125,
        "fields": {
            "answer": 16208,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106126,
        "fields": {
            "answer": 16208,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.018
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106128,
        "fields": {
            "answer": 16209,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106129,
        "fields": {
            "answer": 16209,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106130,
        "fields": {
            "answer": 16209,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106131,
        "fields": {
            "answer": 16209,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106132,
        "fields": {
            "answer": 16209,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106134,
        "fields": {
            "answer": 16209,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106475,
        "fields": {
            "answer": 15989,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.031077489
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106476,
        "fields": {
            "answer": 15989,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.01707268
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106477,
        "fields": {
            "answer": 15989,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106478,
        "fields": {
            "answer": 15989,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.063484552
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106479,
        "fields": {
            "answer": 15989,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.101161187
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106480,
        "fields": {
            "answer": 15989,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.076790791
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106481,
        "fields": {
            "answer": 15989,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106482,
        "fields": {
            "answer": 15989,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.076717933
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106484,
        "fields": {
            "answer": 15989,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.101160643
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106485,
        "fields": {
            "answer": 15989,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106486,
        "fields": {
            "answer": 15989,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106487,
        "fields": {
            "answer": 15989,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.006793701
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106488,
        "fields": {
            "answer": 15989,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106489,
        "fields": {
            "answer": 15989,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106490,
        "fields": {
            "answer": 15980,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106491,
        "fields": {
            "answer": 15980,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106492,
        "fields": {
            "answer": 15980,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106493,
        "fields": {
            "answer": 15980,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.009
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106494,
        "fields": {
            "answer": 16006,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106495,
        "fields": {
            "answer": 16006,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.009
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106496,
        "fields": {
            "answer": 16008,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106497,
        "fields": {
            "answer": 16008,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106498,
        "fields": {
            "answer": 16010,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106499,
        "fields": {
            "answer": 16010,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106500,
        "fields": {
            "answer": 16010,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106501,
        "fields": {
            "answer": 16010,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106502,
        "fields": {
            "answer": 16016,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106503,
        "fields": {
            "answer": 16020,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106504,
        "fields": {
            "answer": 16020,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106505,
        "fields": {
            "answer": 16020,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106506,
        "fields": {
            "answer": 16041,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106507,
        "fields": {
            "answer": 16041,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106508,
        "fields": {
            "answer": 16041,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106509,
        "fields": {
            "answer": 16041,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106510,
        "fields": {
            "answer": 16041,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106511,
        "fields": {
            "answer": 16041,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106512,
        "fields": {
            "answer": 16041,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106513,
        "fields": {
            "answer": 16041,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106514,
        "fields": {
            "answer": 16041,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106515,
        "fields": {
            "answer": 16041,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106516,
        "fields": {
            "answer": 16041,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106517,
        "fields": {
            "answer": 16041,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106518,
        "fields": {
            "answer": 16041,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106519,
        "fields": {
            "answer": 16041,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106520,
        "fields": {
            "answer": 16041,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106521,
        "fields": {
            "answer": 16041,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106522,
        "fields": {
            "answer": 16041,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106523,
        "fields": {
            "answer": 16041,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106524,
        "fields": {
            "answer": 16041,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106525,
        "fields": {
            "answer": 16041,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106526,
        "fields": {
            "answer": 16043,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106527,
        "fields": {
            "answer": 16043,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106528,
        "fields": {
            "answer": 16043,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106529,
        "fields": {
            "answer": 16043,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106530,
        "fields": {
            "answer": 16043,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106531,
        "fields": {
            "answer": 16043,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106532,
        "fields": {
            "answer": 16043,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106533,
        "fields": {
            "answer": 16043,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106534,
        "fields": {
            "answer": 16043,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106535,
        "fields": {
            "answer": 16043,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106536,
        "fields": {
            "answer": 16043,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106537,
        "fields": {
            "answer": 16043,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106538,
        "fields": {
            "answer": 16043,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106539,
        "fields": {
            "answer": 16043,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106540,
        "fields": {
            "answer": 16043,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106541,
        "fields": {
            "answer": 16043,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106542,
        "fields": {
            "answer": 16043,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106543,
        "fields": {
            "answer": 16043,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106544,
        "fields": {
            "answer": 16043,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106545,
        "fields": {
            "answer": 16043,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106546,
        "fields": {
            "answer": 16050,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106547,
        "fields": {
            "answer": 16050,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106548,
        "fields": {
            "answer": 16050,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106549,
        "fields": {
            "answer": 16050,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106550,
        "fields": {
            "answer": 16050,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106551,
        "fields": {
            "answer": 16050,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106552,
        "fields": {
            "answer": 16050,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106553,
        "fields": {
            "answer": 16050,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106554,
        "fields": {
            "answer": 16050,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106555,
        "fields": {
            "answer": 16050,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106556,
        "fields": {
            "answer": 16050,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106557,
        "fields": {
            "answer": 16050,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106558,
        "fields": {
            "answer": 16050,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106559,
        "fields": {
            "answer": 16050,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106560,
        "fields": {
            "answer": 16050,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106561,
        "fields": {
            "answer": 16050,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106562,
        "fields": {
            "answer": 16050,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106563,
        "fields": {
            "answer": 16050,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106564,
        "fields": {
            "answer": 16050,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106565,
        "fields": {
            "answer": 16050,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106566,
        "fields": {
            "answer": 16061,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106567,
        "fields": {
            "answer": 16061,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106568,
        "fields": {
            "answer": 16061,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106569,
        "fields": {
            "answer": 16061,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106570,
        "fields": {
            "answer": 16061,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106571,
        "fields": {
            "answer": 16061,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106572,
        "fields": {
            "answer": 16061,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106573,
        "fields": {
            "answer": 16061,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106574,
        "fields": {
            "answer": 16061,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106575,
        "fields": {
            "answer": 16061,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106576,
        "fields": {
            "answer": 16061,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106577,
        "fields": {
            "answer": 16061,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106578,
        "fields": {
            "answer": 16061,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106579,
        "fields": {
            "answer": 16061,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106580,
        "fields": {
            "answer": 16061,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106581,
        "fields": {
            "answer": 16061,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106582,
        "fields": {
            "answer": 16061,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106583,
        "fields": {
            "answer": 16061,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106584,
        "fields": {
            "answer": 16061,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106585,
        "fields": {
            "answer": 16061,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106586,
        "fields": {
            "answer": 16065,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106587,
        "fields": {
            "answer": 16065,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106588,
        "fields": {
            "answer": 16065,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106589,
        "fields": {
            "answer": 16065,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106590,
        "fields": {
            "answer": 16065,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106591,
        "fields": {
            "answer": 16065,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106592,
        "fields": {
            "answer": 16065,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106593,
        "fields": {
            "answer": 16065,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106594,
        "fields": {
            "answer": 16065,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106595,
        "fields": {
            "answer": 16065,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106596,
        "fields": {
            "answer": 16065,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106597,
        "fields": {
            "answer": 16065,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106598,
        "fields": {
            "answer": 16065,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106599,
        "fields": {
            "answer": 16065,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106600,
        "fields": {
            "answer": 16065,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106601,
        "fields": {
            "answer": 16065,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106602,
        "fields": {
            "answer": 16065,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106603,
        "fields": {
            "answer": 16065,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106604,
        "fields": {
            "answer": 16065,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106605,
        "fields": {
            "answer": 16065,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106606,
        "fields": {
            "answer": 16077,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106607,
        "fields": {
            "answer": 16077,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106608,
        "fields": {
            "answer": 16077,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106609,
        "fields": {
            "answer": 16077,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106610,
        "fields": {
            "answer": 16077,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106611,
        "fields": {
            "answer": 16077,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106612,
        "fields": {
            "answer": 16077,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106613,
        "fields": {
            "answer": 16077,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106614,
        "fields": {
            "answer": 16077,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106615,
        "fields": {
            "answer": 16077,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106616,
        "fields": {
            "answer": 16077,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106617,
        "fields": {
            "answer": 16077,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106618,
        "fields": {
            "answer": 16077,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106619,
        "fields": {
            "answer": 16077,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106620,
        "fields": {
            "answer": 16077,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106621,
        "fields": {
            "answer": 16077,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106622,
        "fields": {
            "answer": 16077,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106623,
        "fields": {
            "answer": 16077,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106624,
        "fields": {
            "answer": 16077,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106625,
        "fields": {
            "answer": 16077,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106626,
        "fields": {
            "answer": 16077,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106627,
        "fields": {
            "answer": 16077,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106628,
        "fields": {
            "answer": 16077,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106629,
        "fields": {
            "answer": 16077,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106630,
        "fields": {
            "answer": 16077,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106631,
        "fields": {
            "answer": 16077,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106632,
        "fields": {
            "answer": 16077,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106633,
        "fields": {
            "answer": 16077,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106634,
        "fields": {
            "answer": 16077,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106635,
        "fields": {
            "answer": 16077,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106636,
        "fields": {
            "answer": 16077,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106637,
        "fields": {
            "answer": 16077,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106638,
        "fields": {
            "answer": 16077,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106639,
        "fields": {
            "answer": 16077,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106640,
        "fields": {
            "answer": 16077,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106641,
        "fields": {
            "answer": 16077,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106642,
        "fields": {
            "answer": 16077,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106643,
        "fields": {
            "answer": 16077,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106644,
        "fields": {
            "answer": 16077,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106645,
        "fields": {
            "answer": 16077,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106646,
        "fields": {
            "answer": 16077,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106647,
        "fields": {
            "answer": 16077,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106648,
        "fields": {
            "answer": 16077,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106649,
        "fields": {
            "answer": 16083,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106650,
        "fields": {
            "answer": 16083,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106651,
        "fields": {
            "answer": 16083,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106652,
        "fields": {
            "answer": 16083,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106653,
        "fields": {
            "answer": 16083,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106654,
        "fields": {
            "answer": 16083,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106655,
        "fields": {
            "answer": 16083,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106656,
        "fields": {
            "answer": 16083,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106657,
        "fields": {
            "answer": 16083,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106658,
        "fields": {
            "answer": 16083,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106659,
        "fields": {
            "answer": 16083,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106660,
        "fields": {
            "answer": 16083,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106661,
        "fields": {
            "answer": 16083,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106662,
        "fields": {
            "answer": 16083,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106663,
        "fields": {
            "answer": 16083,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106664,
        "fields": {
            "answer": 16083,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106665,
        "fields": {
            "answer": 16083,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106666,
        "fields": {
            "answer": 16083,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106667,
        "fields": {
            "answer": 16083,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106668,
        "fields": {
            "answer": 16083,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106669,
        "fields": {
            "answer": 16083,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106670,
        "fields": {
            "answer": 16083,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106671,
        "fields": {
            "answer": 16083,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106672,
        "fields": {
            "answer": 16083,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106673,
        "fields": {
            "answer": 16083,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106674,
        "fields": {
            "answer": 16083,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106675,
        "fields": {
            "answer": 16083,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106676,
        "fields": {
            "answer": 16083,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106677,
        "fields": {
            "answer": 16083,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106678,
        "fields": {
            "answer": 16083,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106679,
        "fields": {
            "answer": 16083,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106680,
        "fields": {
            "answer": 16083,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106681,
        "fields": {
            "answer": 16083,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106682,
        "fields": {
            "answer": 16083,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106683,
        "fields": {
            "answer": 16083,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106684,
        "fields": {
            "answer": 16083,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106685,
        "fields": {
            "answer": 16083,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106686,
        "fields": {
            "answer": 16083,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106687,
        "fields": {
            "answer": 16083,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106688,
        "fields": {
            "answer": 16083,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106689,
        "fields": {
            "answer": 16083,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106690,
        "fields": {
            "answer": 16083,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106691,
        "fields": {
            "answer": 16083,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106692,
        "fields": {
            "answer": 16190,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106693,
        "fields": {
            "answer": 16190,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106694,
        "fields": {
            "answer": 16190,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106695,
        "fields": {
            "answer": 16190,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106696,
        "fields": {
            "answer": 16190,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106697,
        "fields": {
            "answer": 16190,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106698,
        "fields": {
            "answer": 16190,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106699,
        "fields": {
            "answer": 16190,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106700,
        "fields": {
            "answer": 16190,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106701,
        "fields": {
            "answer": 16190,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106702,
        "fields": {
            "answer": 16190,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106703,
        "fields": {
            "answer": 16190,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106704,
        "fields": {
            "answer": 16190,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106705,
        "fields": {
            "answer": 16190,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106706,
        "fields": {
            "answer": 16190,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106707,
        "fields": {
            "answer": 16190,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106708,
        "fields": {
            "answer": 16190,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106709,
        "fields": {
            "answer": 16190,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106710,
        "fields": {
            "answer": 16190,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106711,
        "fields": {
            "answer": 16190,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106712,
        "fields": {
            "answer": 16190,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106713,
        "fields": {
            "answer": 16190,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106714,
        "fields": {
            "answer": 16190,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106715,
        "fields": {
            "answer": 16190,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106716,
        "fields": {
            "answer": 16190,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106717,
        "fields": {
            "answer": 16192,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106718,
        "fields": {
            "answer": 16192,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106719,
        "fields": {
            "answer": 16192,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106720,
        "fields": {
            "answer": 16192,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106721,
        "fields": {
            "answer": 16192,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106722,
        "fields": {
            "answer": 16192,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106723,
        "fields": {
            "answer": 16192,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106724,
        "fields": {
            "answer": 16192,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106725,
        "fields": {
            "answer": 16192,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106726,
        "fields": {
            "answer": 16192,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106727,
        "fields": {
            "answer": 16196,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106728,
        "fields": {
            "answer": 16196,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106729,
        "fields": {
            "answer": 16196,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106730,
        "fields": {
            "answer": 16196,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106731,
        "fields": {
            "answer": 16196,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106732,
        "fields": {
            "answer": 16196,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106733,
        "fields": {
            "answer": 16196,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106734,
        "fields": {
            "answer": 16196,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106735,
        "fields": {
            "answer": 16196,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106736,
        "fields": {
            "answer": 16196,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106737,
        "fields": {
            "answer": 16196,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106738,
        "fields": {
            "answer": 16196,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106739,
        "fields": {
            "answer": 16196,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106740,
        "fields": {
            "answer": 16196,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106741,
        "fields": {
            "answer": 16196,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106742,
        "fields": {
            "answer": 16196,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106743,
        "fields": {
            "answer": 16196,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106744,
        "fields": {
            "answer": 16196,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106745,
        "fields": {
            "answer": 16196,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106746,
        "fields": {
            "answer": 16196,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106747,
        "fields": {
            "answer": 16196,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106748,
        "fields": {
            "answer": 16196,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106749,
        "fields": {
            "answer": 16196,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106750,
        "fields": {
            "answer": 16196,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106751,
        "fields": {
            "answer": 16203,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106752,
        "fields": {
            "answer": 16203,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106753,
        "fields": {
            "answer": 16203,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106754,
        "fields": {
            "answer": 16203,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106755,
        "fields": {
            "answer": 16206,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106756,
        "fields": {
            "answer": 16206,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106757,
        "fields": {
            "answer": 16206,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106758,
        "fields": {
            "answer": 16207,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106759,
        "fields": {
            "answer": 16207,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106760,
        "fields": {
            "answer": 16207,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106761,
        "fields": {
            "answer": 16208,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106762,
        "fields": {
            "answer": 16208,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106763,
        "fields": {
            "answer": 16208,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106764,
        "fields": {
            "answer": 16208,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106765,
        "fields": {
            "answer": 16208,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106766,
        "fields": {
            "answer": 16208,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106767,
        "fields": {
            "answer": 16208,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106768,
        "fields": {
            "answer": 16209,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106769,
        "fields": {
            "answer": 16209,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106770,
        "fields": {
            "answer": 16209,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106771,
        "fields": {
            "answer": 16209,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106772,
        "fields": {
            "answer": 16209,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106773,
        "fields": {
            "answer": 16209,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106774,
        "fields": {
            "answer": 16209,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106775,
        "fields": {
            "answer": 16209,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106776,
        "fields": {
            "answer": 16209,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106777,
        "fields": {
            "answer": 16209,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106778,
        "fields": {
            "answer": 16209,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106779,
        "fields": {
            "answer": 16209,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106780,
        "fields": {
            "answer": 16209,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106781,
        "fields": {
            "answer": 16209,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106782,
        "fields": {
            "answer": 16209,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106783,
        "fields": {
            "answer": 16209,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106784,
        "fields": {
            "answer": 16209,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106785,
        "fields": {
            "answer": 16209,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106786,
        "fields": {
            "answer": 16209,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106787,
        "fields": {
            "answer": 16209,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106788,
        "fields": {
            "answer": 16209,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106789,
        "fields": {
            "answer": 16209,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106790,
        "fields": {
            "answer": 16209,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106791,
        "fields": {
            "answer": 16209,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106792,
        "fields": {
            "answer": 16209,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106793,
        "fields": {
            "answer": 16209,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106794,
        "fields": {
            "answer": 16209,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106795,
        "fields": {
            "answer": 16209,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106796,
        "fields": {
            "answer": 16209,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106797,
        "fields": {
            "answer": 16209,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.013
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106798,
        "fields": {
            "answer": 16209,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106799,
        "fields": {
            "answer": 16209,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106800,
        "fields": {
            "answer": 16209,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106801,
        "fields": {
            "answer": 16209,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106802,
        "fields": {
            "answer": 16209,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106803,
        "fields": {
            "answer": 16209,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106804,
        "fields": {
            "answer": 16209,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106805,
        "fields": {
            "answer": 16209,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106806,
        "fields": {
            "answer": 16209,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106807,
        "fields": {
            "answer": 16209,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106808,
        "fields": {
            "answer": 16209,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106809,
        "fields": {
            "answer": 16211,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106810,
        "fields": {
            "answer": 16211,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106811,
        "fields": {
            "answer": 16211,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106812,
        "fields": {
            "answer": 16211,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106813,
        "fields": {
            "answer": 16211,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106814,
        "fields": {
            "answer": 16211,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106815,
        "fields": {
            "answer": 16211,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106816,
        "fields": {
            "answer": 16211,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106817,
        "fields": {
            "answer": 16211,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106818,
        "fields": {
            "answer": 16211,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106819,
        "fields": {
            "answer": 16211,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106820,
        "fields": {
            "answer": 16211,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106821,
        "fields": {
            "answer": 16211,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106822,
        "fields": {
            "answer": 16211,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106823,
        "fields": {
            "answer": 16211,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106824,
        "fields": {
            "answer": 16211,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106825,
        "fields": {
            "answer": 16211,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106826,
        "fields": {
            "answer": 16211,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106827,
        "fields": {
            "answer": 16211,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106828,
        "fields": {
            "answer": 16211,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106829,
        "fields": {
            "answer": 16213,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106830,
        "fields": {
            "answer": 16213,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106831,
        "fields": {
            "answer": 16213,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106832,
        "fields": {
            "answer": 16213,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106833,
        "fields": {
            "answer": 16213,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106834,
        "fields": {
            "answer": 16213,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106835,
        "fields": {
            "answer": 16213,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106836,
        "fields": {
            "answer": 16213,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106837,
        "fields": {
            "answer": 16213,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106838,
        "fields": {
            "answer": 16213,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106839,
        "fields": {
            "answer": 16217,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106840,
        "fields": {
            "answer": 16217,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106841,
        "fields": {
            "answer": 16217,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106842,
        "fields": {
            "answer": 16217,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106843,
        "fields": {
            "answer": 16217,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106844,
        "fields": {
            "answer": 16217,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106845,
        "fields": {
            "answer": 16217,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106846,
        "fields": {
            "answer": 16217,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106847,
        "fields": {
            "answer": 16217,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106848,
        "fields": {
            "answer": 16217,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106849,
        "fields": {
            "answer": 16217,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106850,
        "fields": {
            "answer": 16217,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106851,
        "fields": {
            "answer": 16217,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106852,
        "fields": {
            "answer": 16217,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106853,
        "fields": {
            "answer": 16217,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106854,
        "fields": {
            "answer": 16217,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106855,
        "fields": {
            "answer": 16217,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106856,
        "fields": {
            "answer": 16217,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106857,
        "fields": {
            "answer": 16217,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106858,
        "fields": {
            "answer": 16217,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106859,
        "fields": {
            "answer": 16217,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106860,
        "fields": {
            "answer": 15985,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.047371604
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106861,
        "fields": {
            "answer": 15985,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.004524484
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106862,
        "fields": {
            "answer": 15985,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003700872
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106863,
        "fields": {
            "answer": 15985,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004936514
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106864,
        "fields": {
            "answer": 15985,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.084966164
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106865,
        "fields": {
            "answer": 15985,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.053018618
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106866,
        "fields": {
            "answer": 15985,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003289875
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106867,
        "fields": {
            "answer": 15985,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004130313
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106868,
        "fields": {
            "answer": 15985,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.063815273
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106869,
        "fields": {
            "answer": 15985,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032246474
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106870,
        "fields": {
            "answer": 15985,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003615926
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106871,
        "fields": {
            "answer": 15985,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004127427
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106872,
        "fields": {
            "answer": 15985,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.076241083
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106873,
        "fields": {
            "answer": 15985,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.037738685
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106874,
        "fields": {
            "answer": 15985,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003288378
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106875,
        "fields": {
            "answer": 15985,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005310594
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106876,
        "fields": {
            "answer": 15985,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.062545841
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106877,
        "fields": {
            "answer": 15985,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.026939101
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106878,
        "fields": {
            "answer": 15985,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00356953
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106879,
        "fields": {
            "answer": 15985,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003671087
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106880,
        "fields": {
            "answer": 15985,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.006798321
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106881,
        "fields": {
            "answer": 15985,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.042243477
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106882,
        "fields": {
            "answer": 15985,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00366718
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106883,
        "fields": {
            "answer": 15985,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005346495
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106884,
        "fields": {
            "answer": 15985,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.074579534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106885,
        "fields": {
            "answer": 15985,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.030268112
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106886,
        "fields": {
            "answer": 15985,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004329757
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106887,
        "fields": {
            "answer": 15985,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005351117
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106888,
        "fields": {
            "answer": 15985,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.056332244
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106889,
        "fields": {
            "answer": 15985,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.015845862
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106890,
        "fields": {
            "answer": 15985,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.0041448
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106891,
        "fields": {
            "answer": 15985,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004825683
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106892,
        "fields": {
            "answer": 15985,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.015698601
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106893,
        "fields": {
            "answer": 15985,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.006358553
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106894,
        "fields": {
            "answer": 15985,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003845677
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106895,
        "fields": {
            "answer": 15985,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005676522
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106896,
        "fields": {
            "answer": 15985,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.082189958
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106897,
        "fields": {
            "answer": 15985,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.059791606
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106898,
        "fields": {
            "answer": 15985,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003425222
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106899,
        "fields": {
            "answer": 15985,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003957989
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106900,
        "fields": {
            "answer": 15985,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.0644965
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106901,
        "fields": {
            "answer": 15985,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.064244562
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106902,
        "fields": {
            "answer": 15985,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003225175
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106903,
        "fields": {
            "answer": 15985,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004042426
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106904,
        "fields": {
            "answer": 15985,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.078478072
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106905,
        "fields": {
            "answer": 15985,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.017739401
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106906,
        "fields": {
            "answer": 15985,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004590632
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106907,
        "fields": {
            "answer": 15985,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005758471
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106908,
        "fields": {
            "answer": 15985,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.040091036
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106909,
        "fields": {
            "answer": 15985,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032945996
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106910,
        "fields": {
            "answer": 15985,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003910092
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106911,
        "fields": {
            "answer": 15985,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004949303
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106912,
        "fields": {
            "answer": 15985,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.093093902
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106913,
        "fields": {
            "answer": 15985,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.037732555
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106914,
        "fields": {
            "answer": 15985,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003389737
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106915,
        "fields": {
            "answer": 15985,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00540418
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106916,
        "fields": {
            "answer": 15985,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.064103081
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106917,
        "fields": {
            "answer": 15985,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032724605
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106918,
        "fields": {
            "answer": 15985,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004253638
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106919,
        "fields": {
            "answer": 15985,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003792535
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106920,
        "fields": {
            "answer": 15985,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.042059888
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106921,
        "fields": {
            "answer": 15985,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.003787602
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106922,
        "fields": {
            "answer": 15985,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003991368
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106923,
        "fields": {
            "answer": 15985,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004964561
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106924,
        "fields": {
            "answer": 15985,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.07768326
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106925,
        "fields": {
            "answer": 15985,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.041048459
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106926,
        "fields": {
            "answer": 15985,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003494817
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106927,
        "fields": {
            "answer": 15985,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005192132
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106928,
        "fields": {
            "answer": 15985,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.037575496
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106929,
        "fields": {
            "answer": 15985,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.012502577
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106930,
        "fields": {
            "answer": 15985,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004563604
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106931,
        "fields": {
            "answer": 15985,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.006163417
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106932,
        "fields": {
            "answer": 15985,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.050848155
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106933,
        "fields": {
            "answer": 15985,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.035392925
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106934,
        "fields": {
            "answer": 15985,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002596741
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106935,
        "fields": {
            "answer": 15985,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00321332
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106936,
        "fields": {
            "answer": 15985,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.057479084
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106937,
        "fields": {
            "answer": 15985,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.011599396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106938,
        "fields": {
            "answer": 15985,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004863443
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106939,
        "fields": {
            "answer": 15985,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005709356
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106940,
        "fields": {
            "answer": 15985,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.081687074
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106941,
        "fields": {
            "answer": 15985,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.038619592
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106942,
        "fields": {
            "answer": 15985,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003785122
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106943,
        "fields": {
            "answer": 15985,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004353694
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106944,
        "fields": {
            "answer": 15985,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.097635698
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106945,
        "fields": {
            "answer": 15985,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.051930194
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106946,
        "fields": {
            "answer": 15985,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003369616
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106947,
        "fields": {
            "answer": 15985,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003711964
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106948,
        "fields": {
            "answer": 15985,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.031077489
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106949,
        "fields": {
            "answer": 15985,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.034441954
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106950,
        "fields": {
            "answer": 15985,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003025948
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106951,
        "fields": {
            "answer": 15985,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003791303
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106952,
        "fields": {
            "answer": 15985,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.074385168
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106953,
        "fields": {
            "answer": 15985,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.049014655
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106954,
        "fields": {
            "answer": 15985,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003217358
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106955,
        "fields": {
            "answer": 15985,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003228502
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106956,
        "fields": {
            "answer": 15985,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.01707268
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106957,
        "fields": {
            "answer": 15985,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.025296215
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106958,
        "fields": {
            "answer": 15985,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003517035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106959,
        "fields": {
            "answer": 15985,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004525682
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106960,
        "fields": {
            "answer": 15985,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.011890908
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106961,
        "fields": {
            "answer": 15985,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.039042266
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106962,
        "fields": {
            "answer": 15985,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00392684
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106963,
        "fields": {
            "answer": 15985,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005668499
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106964,
        "fields": {
            "answer": 15985,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.072807928
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106965,
        "fields": {
            "answer": 15985,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.041783256
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106966,
        "fields": {
            "answer": 15985,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003833396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106967,
        "fields": {
            "answer": 15985,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005314735
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106968,
        "fields": {
            "answer": 15985,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.101766266
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106969,
        "fields": {
            "answer": 15985,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.08715753
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106970,
        "fields": {
            "answer": 15985,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003143684
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106971,
        "fields": {
            "answer": 15985,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003605148
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106972,
        "fields": {
            "answer": 15985,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.071054823
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106973,
        "fields": {
            "answer": 15985,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.017060184
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106974,
        "fields": {
            "answer": 15985,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004823868
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106975,
        "fields": {
            "answer": 15985,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005321092
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106976,
        "fields": {
            "answer": 15985,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.069950342
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106977,
        "fields": {
            "answer": 15985,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.000609558
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106978,
        "fields": {
            "answer": 15985,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004308699
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106979,
        "fields": {
            "answer": 15985,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00536058
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106980,
        "fields": {
            "answer": 15985,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.107807272
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106981,
        "fields": {
            "answer": 15985,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.07992566
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106982,
        "fields": {
            "answer": 15985,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003454761
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106983,
        "fields": {
            "answer": 15985,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003598307
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106984,
        "fields": {
            "answer": 15985,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.033135591
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106985,
        "fields": {
            "answer": 15985,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.02889951
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106986,
        "fields": {
            "answer": 15985,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004155096
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106987,
        "fields": {
            "answer": 15985,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005568235
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106988,
        "fields": {
            "answer": 15985,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.063484552
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106989,
        "fields": {
            "answer": 15985,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.100135766
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106990,
        "fields": {
            "answer": 15985,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002489132
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106991,
        "fields": {
            "answer": 15985,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003288979
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106992,
        "fields": {
            "answer": 15985,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.07585684
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106993,
        "fields": {
            "answer": 15985,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.021664236
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106994,
        "fields": {
            "answer": 15985,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004871121
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106995,
        "fields": {
            "answer": 15985,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005334094
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106996,
        "fields": {
            "answer": 15985,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.036973467
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106997,
        "fields": {
            "answer": 15985,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.007598449
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106998,
        "fields": {
            "answer": 15985,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004444084
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 106999,
        "fields": {
            "answer": 15985,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005626827
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107000,
        "fields": {
            "answer": 15985,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.083518056
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107001,
        "fields": {
            "answer": 15985,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.042448405
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107002,
        "fields": {
            "answer": 15985,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004752595
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107003,
        "fields": {
            "answer": 15985,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005657193
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107004,
        "fields": {
            "answer": 15985,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.101161187
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107005,
        "fields": {
            "answer": 15985,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.072521965
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107006,
        "fields": {
            "answer": 15985,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003350955
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107007,
        "fields": {
            "answer": 15985,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004245856
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107008,
        "fields": {
            "answer": 15985,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.03689491
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107009,
        "fields": {
            "answer": 15985,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.023600326
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107010,
        "fields": {
            "answer": 15985,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003606683
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107011,
        "fields": {
            "answer": 15985,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00450686
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107012,
        "fields": {
            "answer": 15985,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.076790791
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107013,
        "fields": {
            "answer": 15985,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.086656755
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107014,
        "fields": {
            "answer": 15985,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003064
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107015,
        "fields": {
            "answer": 15985,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003515615
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107016,
        "fields": {
            "answer": 15985,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.074829339
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107017,
        "fields": {
            "answer": 15985,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.022623446
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107018,
        "fields": {
            "answer": 15985,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004356231
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107019,
        "fields": {
            "answer": 15985,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005854709
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107020,
        "fields": {
            "answer": 15985,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.080504808
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107021,
        "fields": {
            "answer": 15985,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.097138176
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107022,
        "fields": {
            "answer": 15985,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002955832
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107023,
        "fields": {
            "answer": 15985,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003318563
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107024,
        "fields": {
            "answer": 15985,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.080715132
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107025,
        "fields": {
            "answer": 15985,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.051349831
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107026,
        "fields": {
            "answer": 15985,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.006386989
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107027,
        "fields": {
            "answer": 15985,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002924665
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107028,
        "fields": {
            "answer": 15985,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.02393944
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107029,
        "fields": {
            "answer": 15985,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.023858202
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107030,
        "fields": {
            "answer": 15985,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003918555
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107031,
        "fields": {
            "answer": 15985,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.006863218
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107032,
        "fields": {
            "answer": 15985,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.029430239
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107033,
        "fields": {
            "answer": 15985,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.009535114
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107034,
        "fields": {
            "answer": 15985,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003301462
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107035,
        "fields": {
            "answer": 15985,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004493941
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107036,
        "fields": {
            "answer": 15985,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.076717933
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107037,
        "fields": {
            "answer": 15985,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.06579785
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107038,
        "fields": {
            "answer": 15985,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002705664
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107039,
        "fields": {
            "answer": 15985,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002551823
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107040,
        "fields": {
            "answer": 15985,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066379475
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107041,
        "fields": {
            "answer": 15985,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.052319882
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107042,
        "fields": {
            "answer": 15985,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00334882
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107043,
        "fields": {
            "answer": 15985,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005386749
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107044,
        "fields": {
            "answer": 15985,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.035469286
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107045,
        "fields": {
            "answer": 15985,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.012003017
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107046,
        "fields": {
            "answer": 15985,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002651371
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107047,
        "fields": {
            "answer": 15985,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002853591
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107048,
        "fields": {
            "answer": 15985,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.059187839
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107049,
        "fields": {
            "answer": 15985,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.003418619
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107050,
        "fields": {
            "answer": 15985,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003691037
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107051,
        "fields": {
            "answer": 15985,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005610567
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107052,
        "fields": {
            "answer": 15985,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.052363528
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107053,
        "fields": {
            "answer": 15985,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.013901696
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107054,
        "fields": {
            "answer": 15985,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003557514
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107055,
        "fields": {
            "answer": 15985,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00443799
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107056,
        "fields": {
            "answer": 15985,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.022131483
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107057,
        "fields": {
            "answer": 15985,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.037682987
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107058,
        "fields": {
            "answer": 15985,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002976826
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107059,
        "fields": {
            "answer": 15985,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003667727
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107060,
        "fields": {
            "answer": 15985,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.064278134
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107061,
        "fields": {
            "answer": 15985,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032707234
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107062,
        "fields": {
            "answer": 15985,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00379644
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107063,
        "fields": {
            "answer": 15985,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005235471
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107064,
        "fields": {
            "answer": 15985,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.101160643
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107065,
        "fields": {
            "answer": 15985,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.095000496
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107066,
        "fields": {
            "answer": 15985,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00348936
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107067,
        "fields": {
            "answer": 15985,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004138177
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107068,
        "fields": {
            "answer": 15985,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.067010362
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107069,
        "fields": {
            "answer": 15985,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.033357036
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107070,
        "fields": {
            "answer": 15985,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003840759
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107071,
        "fields": {
            "answer": 15985,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004840673
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107072,
        "fields": {
            "answer": 15985,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.05898646
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107073,
        "fields": {
            "answer": 15985,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.014379597
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107074,
        "fields": {
            "answer": 15985,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004362253
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107075,
        "fields": {
            "answer": 15985,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005460793
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107076,
        "fields": {
            "answer": 15985,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.075236604
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107077,
        "fields": {
            "answer": 15985,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.028737333
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107078,
        "fields": {
            "answer": 15985,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003424249
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107079,
        "fields": {
            "answer": 15985,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004588274
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107080,
        "fields": {
            "answer": 15985,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.036739114
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107081,
        "fields": {
            "answer": 15985,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.028575442
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107082,
        "fields": {
            "answer": 15985,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003664071
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107083,
        "fields": {
            "answer": 15985,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003767285
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107084,
        "fields": {
            "answer": 15985,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.041892146
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107085,
        "fields": {
            "answer": 15985,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.020119072
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107086,
        "fields": {
            "answer": 15985,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003507431
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107087,
        "fields": {
            "answer": 15985,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005032256
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107088,
        "fields": {
            "answer": 15985,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.023886141
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107089,
        "fields": {
            "answer": 15985,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.0098915
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107090,
        "fields": {
            "answer": 15985,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003307445
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107091,
        "fields": {
            "answer": 15985,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005290742
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107092,
        "fields": {
            "answer": 15985,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066237424
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107093,
        "fields": {
            "answer": 15985,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.006714796
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107094,
        "fields": {
            "answer": 15985,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.005439427
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107095,
        "fields": {
            "answer": 15985,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005674077
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107096,
        "fields": {
            "answer": 15985,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.022333663
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107097,
        "fields": {
            "answer": 15985,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.031981124
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107098,
        "fields": {
            "answer": 15985,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004518245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107099,
        "fields": {
            "answer": 15985,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00515097
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107100,
        "fields": {
            "answer": 15985,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.03578722
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107101,
        "fields": {
            "answer": 15985,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032173255
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107102,
        "fields": {
            "answer": 15985,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003766255
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107103,
        "fields": {
            "answer": 15985,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004830104
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107104,
        "fields": {
            "answer": 15985,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.061303516
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107105,
        "fields": {
            "answer": 15985,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.003284473
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107106,
        "fields": {
            "answer": 15985,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004351741
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107107,
        "fields": {
            "answer": 15985,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.006205307
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107108,
        "fields": {
            "answer": 15985,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.007070167
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107109,
        "fields": {
            "answer": 15985,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.022709775
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107110,
        "fields": {
            "answer": 15985,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002639144
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107111,
        "fields": {
            "answer": 15985,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002902427
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107112,
        "fields": {
            "answer": 15985,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.05187487
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107113,
        "fields": {
            "answer": 15985,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.002094317
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107114,
        "fields": {
            "answer": 15985,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003787573
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107115,
        "fields": {
            "answer": 15985,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005138376
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107116,
        "fields": {
            "answer": 15985,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.017908158
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107117,
        "fields": {
            "answer": 15985,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.033415139
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107118,
        "fields": {
            "answer": 15985,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004252651
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107119,
        "fields": {
            "answer": 15985,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005715459
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107120,
        "fields": {
            "answer": 15985,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066557729
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107121,
        "fields": {
            "answer": 15985,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.022398458
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107122,
        "fields": {
            "answer": 15985,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004025936
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107123,
        "fields": {
            "answer": 15985,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005417091
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107124,
        "fields": {
            "answer": 15985,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.055212932
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107125,
        "fields": {
            "answer": 15985,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.001722081
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107126,
        "fields": {
            "answer": 15985,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003826554
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107127,
        "fields": {
            "answer": 15985,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005159524
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107128,
        "fields": {
            "answer": 15985,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.031796262
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107129,
        "fields": {
            "answer": 15985,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.025264893
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107130,
        "fields": {
            "answer": 15985,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.005883525
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107131,
        "fields": {
            "answer": 15985,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.007835276
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107132,
        "fields": {
            "answer": 15985,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.063330405
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107133,
        "fields": {
            "answer": 15985,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.016637326
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107134,
        "fields": {
            "answer": 15985,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004184396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107135,
        "fields": {
            "answer": 15985,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004431812
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107136,
        "fields": {
            "answer": 15985,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.06408731
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107137,
        "fields": {
            "answer": 15985,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.051589705
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107138,
        "fields": {
            "answer": 15985,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003063425
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107139,
        "fields": {
            "answer": 15985,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002911396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107140,
        "fields": {
            "answer": 15985,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.031650942
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107141,
        "fields": {
            "answer": 15985,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.009058356
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107142,
        "fields": {
            "answer": 15985,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003887387
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107143,
        "fields": {
            "answer": 15985,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004483366
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107144,
        "fields": {
            "answer": 15985,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.013587202
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107145,
        "fields": {
            "answer": 15985,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.033833045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107146,
        "fields": {
            "answer": 15985,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004879725
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107147,
        "fields": {
            "answer": 15985,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005351238
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107148,
        "fields": {
            "answer": 15985,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.006793701
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107149,
        "fields": {
            "answer": 15985,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.00075635
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107150,
        "fields": {
            "answer": 15985,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003263475
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107151,
        "fields": {
            "answer": 15985,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004934742
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107152,
        "fields": {
            "answer": 15985,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.088447112
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107153,
        "fields": {
            "answer": 15985,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.03442627
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107154,
        "fields": {
            "answer": 15985,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003813721
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107155,
        "fields": {
            "answer": 15985,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005165153
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107156,
        "fields": {
            "answer": 15985,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.034835911
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107157,
        "fields": {
            "answer": 15985,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.030332002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107158,
        "fields": {
            "answer": 15985,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00410284
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107159,
        "fields": {
            "answer": 15985,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005063822
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107160,
        "fields": {
            "answer": 15985,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066165806
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107161,
        "fields": {
            "answer": 15985,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.02259082
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107162,
        "fields": {
            "answer": 15985,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004244082
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107163,
        "fields": {
            "answer": 15985,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003764485
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107164,
        "fields": {
            "answer": 15985,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.029076796
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107165,
        "fields": {
            "answer": 15985,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.013288804
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107166,
        "fields": {
            "answer": 15985,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00419069
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107167,
        "fields": {
            "answer": 15985,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004489687
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107168,
        "fields": {
            "answer": 15985,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.010613952
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107169,
        "fields": {
            "answer": 15985,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.011571398
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107170,
        "fields": {
            "answer": 15985,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.0033931
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107171,
        "fields": {
            "answer": 15985,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.0045346
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107172,
        "fields": {
            "answer": 15985,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.042837438
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107173,
        "fields": {
            "answer": 15985,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.018510946
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107174,
        "fields": {
            "answer": 15985,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003766233
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107175,
        "fields": {
            "answer": 15985,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005903085
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107176,
        "fields": {
            "answer": 15985,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.0535225
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107177,
        "fields": {
            "answer": 15985,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032638596
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107178,
        "fields": {
            "answer": 15985,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003307945
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107179,
        "fields": {
            "answer": 15985,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004993505
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107180,
        "fields": {
            "answer": 15985,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.012816894
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107181,
        "fields": {
            "answer": 15985,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.10405812
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107182,
        "fields": {
            "answer": 15985,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002058759
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107183,
        "fields": {
            "answer": 15985,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00270976
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107184,
        "fields": {
            "answer": 15985,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.027007458
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107185,
        "fields": {
            "answer": 15985,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.077654228
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107186,
        "fields": {
            "answer": 15985,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002562262
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107187,
        "fields": {
            "answer": 15985,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004659419
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107188,
        "fields": {
            "answer": 15985,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.073310438
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107189,
        "fields": {
            "answer": 15985,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.026701042
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107190,
        "fields": {
            "answer": 15985,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004296954
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107191,
        "fields": {
            "answer": 15985,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005390372
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107192,
        "fields": {
            "answer": 15989,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.047371604
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107193,
        "fields": {
            "answer": 15989,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.004524484
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107194,
        "fields": {
            "answer": 15989,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003700872
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107195,
        "fields": {
            "answer": 15989,
            "state": 15258,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004936514
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107196,
        "fields": {
            "answer": 15989,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.084966164
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107197,
        "fields": {
            "answer": 15989,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.053018618
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107198,
        "fields": {
            "answer": 15989,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003289875
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107199,
        "fields": {
            "answer": 15989,
            "state": 15266,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004130313
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107200,
        "fields": {
            "answer": 15989,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.063815273
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107201,
        "fields": {
            "answer": 15989,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032246474
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107202,
        "fields": {
            "answer": 15989,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003615926
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107203,
        "fields": {
            "answer": 15989,
            "state": 15274,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004127427
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107204,
        "fields": {
            "answer": 15989,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.076241083
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107205,
        "fields": {
            "answer": 15989,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.037738685
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107206,
        "fields": {
            "answer": 15989,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003288378
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107207,
        "fields": {
            "answer": 15989,
            "state": 15282,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005310594
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107208,
        "fields": {
            "answer": 15989,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.062545841
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107209,
        "fields": {
            "answer": 15989,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.026939101
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107210,
        "fields": {
            "answer": 15989,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00356953
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107211,
        "fields": {
            "answer": 15989,
            "state": 15290,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003671087
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107212,
        "fields": {
            "answer": 15989,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.006798321
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107213,
        "fields": {
            "answer": 15989,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.042243477
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107214,
        "fields": {
            "answer": 15989,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00366718
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107215,
        "fields": {
            "answer": 15989,
            "state": 15298,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005346495
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107216,
        "fields": {
            "answer": 15989,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.074579534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107217,
        "fields": {
            "answer": 15989,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.030268112
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107218,
        "fields": {
            "answer": 15989,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004329757
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107219,
        "fields": {
            "answer": 15989,
            "state": 15306,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005351117
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107220,
        "fields": {
            "answer": 15989,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.056332244
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107221,
        "fields": {
            "answer": 15989,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.015845862
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107222,
        "fields": {
            "answer": 15989,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.0041448
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107223,
        "fields": {
            "answer": 15989,
            "state": 15314,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004825683
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107224,
        "fields": {
            "answer": 15989,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.015698601
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107225,
        "fields": {
            "answer": 15989,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.006358553
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107226,
        "fields": {
            "answer": 15989,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003845677
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107227,
        "fields": {
            "answer": 15989,
            "state": 15322,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005676522
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107228,
        "fields": {
            "answer": 15989,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.082189958
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107229,
        "fields": {
            "answer": 15989,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.059791606
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107230,
        "fields": {
            "answer": 15989,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003425222
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107231,
        "fields": {
            "answer": 15989,
            "state": 15330,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003957989
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107232,
        "fields": {
            "answer": 15989,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.0644965
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107233,
        "fields": {
            "answer": 15989,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.064244562
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107234,
        "fields": {
            "answer": 15989,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003225175
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107235,
        "fields": {
            "answer": 15989,
            "state": 15338,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004042426
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107236,
        "fields": {
            "answer": 15989,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.078478072
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107237,
        "fields": {
            "answer": 15989,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.017739401
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107238,
        "fields": {
            "answer": 15989,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004590632
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107239,
        "fields": {
            "answer": 15989,
            "state": 15346,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005758471
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107240,
        "fields": {
            "answer": 15989,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.040091036
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107241,
        "fields": {
            "answer": 15989,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032945996
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107242,
        "fields": {
            "answer": 15989,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003910092
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107243,
        "fields": {
            "answer": 15989,
            "state": 15354,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004949303
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107244,
        "fields": {
            "answer": 15989,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.093093902
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107245,
        "fields": {
            "answer": 15989,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.037732555
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107246,
        "fields": {
            "answer": 15989,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003389737
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107247,
        "fields": {
            "answer": 15989,
            "state": 15362,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00540418
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107248,
        "fields": {
            "answer": 15989,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.064103081
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107249,
        "fields": {
            "answer": 15989,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032724605
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107250,
        "fields": {
            "answer": 15989,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004253638
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107251,
        "fields": {
            "answer": 15989,
            "state": 15370,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003792535
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107252,
        "fields": {
            "answer": 15989,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.042059888
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107253,
        "fields": {
            "answer": 15989,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.003787602
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107254,
        "fields": {
            "answer": 15989,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003991368
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107255,
        "fields": {
            "answer": 15989,
            "state": 15386,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004964561
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107256,
        "fields": {
            "answer": 15989,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.07768326
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107257,
        "fields": {
            "answer": 15989,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.041048459
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107258,
        "fields": {
            "answer": 15989,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003494817
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107259,
        "fields": {
            "answer": 15989,
            "state": 15394,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005192132
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107260,
        "fields": {
            "answer": 15989,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.037575496
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107261,
        "fields": {
            "answer": 15989,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.012502577
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107262,
        "fields": {
            "answer": 15989,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004563604
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107263,
        "fields": {
            "answer": 15989,
            "state": 15418,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.006163417
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107264,
        "fields": {
            "answer": 15989,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.050848155
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107265,
        "fields": {
            "answer": 15989,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.035392925
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107266,
        "fields": {
            "answer": 15989,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002596741
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107267,
        "fields": {
            "answer": 15989,
            "state": 15426,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00321332
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107268,
        "fields": {
            "answer": 15989,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.057479084
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107269,
        "fields": {
            "answer": 15989,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.011599396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107270,
        "fields": {
            "answer": 15989,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004863443
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107271,
        "fields": {
            "answer": 15989,
            "state": 15434,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005709356
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107272,
        "fields": {
            "answer": 15989,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.081687074
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107273,
        "fields": {
            "answer": 15989,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.038619592
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107274,
        "fields": {
            "answer": 15989,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003785122
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107275,
        "fields": {
            "answer": 15989,
            "state": 15442,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004353694
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107276,
        "fields": {
            "answer": 15989,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.097635698
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107277,
        "fields": {
            "answer": 15989,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.051930194
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107278,
        "fields": {
            "answer": 15989,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003369616
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107279,
        "fields": {
            "answer": 15989,
            "state": 15450,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003711964
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107280,
        "fields": {
            "answer": 15989,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.034441954
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107281,
        "fields": {
            "answer": 15989,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003025948
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107282,
        "fields": {
            "answer": 15989,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003791303
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107283,
        "fields": {
            "answer": 15989,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.074385168
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107284,
        "fields": {
            "answer": 15989,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.049014655
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107285,
        "fields": {
            "answer": 15989,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003217358
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107286,
        "fields": {
            "answer": 15989,
            "state": 15466,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003228502
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107287,
        "fields": {
            "answer": 15989,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.025296215
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107288,
        "fields": {
            "answer": 15989,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003517035
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107289,
        "fields": {
            "answer": 15989,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004525682
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107290,
        "fields": {
            "answer": 15989,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.011890908
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107291,
        "fields": {
            "answer": 15989,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.039042266
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107292,
        "fields": {
            "answer": 15989,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00392684
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107293,
        "fields": {
            "answer": 15989,
            "state": 15482,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005668499
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107294,
        "fields": {
            "answer": 15989,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.072807928
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107295,
        "fields": {
            "answer": 15989,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.041783256
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107296,
        "fields": {
            "answer": 15989,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003833396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107297,
        "fields": {
            "answer": 15989,
            "state": 15490,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005314735
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107298,
        "fields": {
            "answer": 15989,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.08715753
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107299,
        "fields": {
            "answer": 15989,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003143684
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107300,
        "fields": {
            "answer": 15989,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003605148
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107301,
        "fields": {
            "answer": 15989,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.071054823
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107302,
        "fields": {
            "answer": 15989,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.017060184
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107303,
        "fields": {
            "answer": 15989,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004823868
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107304,
        "fields": {
            "answer": 15989,
            "state": 15514,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005321092
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107305,
        "fields": {
            "answer": 15989,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.069950342
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107306,
        "fields": {
            "answer": 15989,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.000609558
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107307,
        "fields": {
            "answer": 15989,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004308699
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107308,
        "fields": {
            "answer": 15989,
            "state": 15522,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00536058
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107309,
        "fields": {
            "answer": 15989,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.107807272
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107310,
        "fields": {
            "answer": 15989,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.07992566
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107311,
        "fields": {
            "answer": 15989,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003454761
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107312,
        "fields": {
            "answer": 15989,
            "state": 15530,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003598307
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107313,
        "fields": {
            "answer": 15989,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.033135591
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107314,
        "fields": {
            "answer": 15989,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.02889951
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107315,
        "fields": {
            "answer": 15989,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004155096
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107316,
        "fields": {
            "answer": 15989,
            "state": 15538,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005568235
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107317,
        "fields": {
            "answer": 15989,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.100135766
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107318,
        "fields": {
            "answer": 15989,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002489132
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107319,
        "fields": {
            "answer": 15989,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003288979
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107320,
        "fields": {
            "answer": 15989,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.07585684
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107321,
        "fields": {
            "answer": 15989,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.021664236
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107322,
        "fields": {
            "answer": 15989,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004871121
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107323,
        "fields": {
            "answer": 15989,
            "state": 15554,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005334094
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107324,
        "fields": {
            "answer": 15989,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.036973467
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107325,
        "fields": {
            "answer": 15989,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.007598449
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107326,
        "fields": {
            "answer": 15989,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004444084
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107327,
        "fields": {
            "answer": 15989,
            "state": 15562,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005626827
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107328,
        "fields": {
            "answer": 15989,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.083518056
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107329,
        "fields": {
            "answer": 15989,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.042448405
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107330,
        "fields": {
            "answer": 15989,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004752595
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107331,
        "fields": {
            "answer": 15989,
            "state": 15570,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005657193
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107332,
        "fields": {
            "answer": 15989,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.072521965
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107333,
        "fields": {
            "answer": 15989,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003350955
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107334,
        "fields": {
            "answer": 15989,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004245856
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107335,
        "fields": {
            "answer": 15989,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.03689491
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107336,
        "fields": {
            "answer": 15989,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.023600326
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107337,
        "fields": {
            "answer": 15989,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003606683
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107338,
        "fields": {
            "answer": 15989,
            "state": 15586,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00450686
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107339,
        "fields": {
            "answer": 15989,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.086656755
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107340,
        "fields": {
            "answer": 15989,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003064
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107341,
        "fields": {
            "answer": 15989,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003515615
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107342,
        "fields": {
            "answer": 15989,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.074829339
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107343,
        "fields": {
            "answer": 15989,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.022623446
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107344,
        "fields": {
            "answer": 15989,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004356231
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107345,
        "fields": {
            "answer": 15989,
            "state": 15602,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005854709
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107346,
        "fields": {
            "answer": 15989,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.097138176
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107347,
        "fields": {
            "answer": 15989,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002955832
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107348,
        "fields": {
            "answer": 15989,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003318563
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107349,
        "fields": {
            "answer": 15989,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.080715132
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107350,
        "fields": {
            "answer": 15989,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.051349831
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107351,
        "fields": {
            "answer": 15989,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.006386989
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107352,
        "fields": {
            "answer": 15989,
            "state": 15618,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002924665
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107353,
        "fields": {
            "answer": 15989,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.02393944
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107354,
        "fields": {
            "answer": 15989,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.023858202
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107355,
        "fields": {
            "answer": 15989,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003918555
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107356,
        "fields": {
            "answer": 15989,
            "state": 15634,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.006863218
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107357,
        "fields": {
            "answer": 15989,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.029430239
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107358,
        "fields": {
            "answer": 15989,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.009535114
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107359,
        "fields": {
            "answer": 15989,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003301462
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107360,
        "fields": {
            "answer": 15989,
            "state": 15642,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004493941
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107361,
        "fields": {
            "answer": 15989,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.06579785
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107362,
        "fields": {
            "answer": 15989,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002705664
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107363,
        "fields": {
            "answer": 15989,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002551823
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107364,
        "fields": {
            "answer": 15989,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066379475
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107365,
        "fields": {
            "answer": 15989,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.052319882
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107366,
        "fields": {
            "answer": 15989,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00334882
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107367,
        "fields": {
            "answer": 15989,
            "state": 15666,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005386749
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107368,
        "fields": {
            "answer": 15989,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.035469286
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107369,
        "fields": {
            "answer": 15989,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.012003017
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107370,
        "fields": {
            "answer": 15989,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002651371
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107371,
        "fields": {
            "answer": 15989,
            "state": 15674,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002853591
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107372,
        "fields": {
            "answer": 15989,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.059187839
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107373,
        "fields": {
            "answer": 15989,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.003418619
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107374,
        "fields": {
            "answer": 15989,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003691037
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107375,
        "fields": {
            "answer": 15989,
            "state": 15682,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005610567
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107376,
        "fields": {
            "answer": 15989,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.052363528
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107377,
        "fields": {
            "answer": 15989,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.013901696
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107378,
        "fields": {
            "answer": 15989,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003557514
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107379,
        "fields": {
            "answer": 15989,
            "state": 15690,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00443799
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107380,
        "fields": {
            "answer": 15989,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.022131483
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107381,
        "fields": {
            "answer": 15989,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.037682987
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107382,
        "fields": {
            "answer": 15989,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002976826
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107383,
        "fields": {
            "answer": 15989,
            "state": 15706,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003667727
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107384,
        "fields": {
            "answer": 15989,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.064278134
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107385,
        "fields": {
            "answer": 15989,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032707234
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107386,
        "fields": {
            "answer": 15989,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00379644
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107387,
        "fields": {
            "answer": 15989,
            "state": 15714,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005235471
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107388,
        "fields": {
            "answer": 15989,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.095000496
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107389,
        "fields": {
            "answer": 15989,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00348936
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107390,
        "fields": {
            "answer": 15989,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004138177
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107391,
        "fields": {
            "answer": 15989,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.067010362
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107392,
        "fields": {
            "answer": 15989,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.033357036
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107393,
        "fields": {
            "answer": 15989,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003840759
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107394,
        "fields": {
            "answer": 15989,
            "state": 15730,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004840673
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107395,
        "fields": {
            "answer": 15989,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.05898646
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107396,
        "fields": {
            "answer": 15989,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.014379597
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107397,
        "fields": {
            "answer": 15989,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004362253
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107398,
        "fields": {
            "answer": 15989,
            "state": 15738,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005460793
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107399,
        "fields": {
            "answer": 15989,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.075236604
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107400,
        "fields": {
            "answer": 15989,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.028737333
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107401,
        "fields": {
            "answer": 15989,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003424249
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107402,
        "fields": {
            "answer": 15989,
            "state": 15746,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004588274
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107403,
        "fields": {
            "answer": 15989,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.036739114
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107404,
        "fields": {
            "answer": 15989,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.028575442
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107405,
        "fields": {
            "answer": 15989,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003664071
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107406,
        "fields": {
            "answer": 15989,
            "state": 15754,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003767285
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107407,
        "fields": {
            "answer": 15989,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.041892146
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107408,
        "fields": {
            "answer": 15989,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.020119072
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107409,
        "fields": {
            "answer": 15989,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003507431
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107410,
        "fields": {
            "answer": 15989,
            "state": 15762,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005032256
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107411,
        "fields": {
            "answer": 15989,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.023886141
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107412,
        "fields": {
            "answer": 15989,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.0098915
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107413,
        "fields": {
            "answer": 15989,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003307445
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107414,
        "fields": {
            "answer": 15989,
            "state": 15770,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005290742
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107415,
        "fields": {
            "answer": 15989,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066237424
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107416,
        "fields": {
            "answer": 15989,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.006714796
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107417,
        "fields": {
            "answer": 15989,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.005439427
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107418,
        "fields": {
            "answer": 15989,
            "state": 15778,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005674077
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107419,
        "fields": {
            "answer": 15989,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.022333663
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107420,
        "fields": {
            "answer": 15989,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.031981124
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107421,
        "fields": {
            "answer": 15989,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004518245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107422,
        "fields": {
            "answer": 15989,
            "state": 15786,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00515097
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107423,
        "fields": {
            "answer": 15989,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032173255
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107424,
        "fields": {
            "answer": 15989,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003766255
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107425,
        "fields": {
            "answer": 15989,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004830104
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107426,
        "fields": {
            "answer": 15989,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.061303516
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107427,
        "fields": {
            "answer": 15989,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.003284473
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107428,
        "fields": {
            "answer": 15989,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004351741
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107429,
        "fields": {
            "answer": 15989,
            "state": 15802,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.006205307
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107430,
        "fields": {
            "answer": 15989,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.022709775
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107431,
        "fields": {
            "answer": 15989,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002639144
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107432,
        "fields": {
            "answer": 15989,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002902427
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107433,
        "fields": {
            "answer": 15989,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.05187487
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107434,
        "fields": {
            "answer": 15989,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.002094317
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107435,
        "fields": {
            "answer": 15989,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003787573
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107436,
        "fields": {
            "answer": 15989,
            "state": 15818,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005138376
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107437,
        "fields": {
            "answer": 15989,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.017908158
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107438,
        "fields": {
            "answer": 15989,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.033415139
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107439,
        "fields": {
            "answer": 15989,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004252651
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107440,
        "fields": {
            "answer": 15989,
            "state": 15826,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005715459
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107441,
        "fields": {
            "answer": 15989,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066557729
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107442,
        "fields": {
            "answer": 15989,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.022398458
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107443,
        "fields": {
            "answer": 15989,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004025936
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107444,
        "fields": {
            "answer": 15989,
            "state": 15834,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005417091
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107445,
        "fields": {
            "answer": 15989,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.055212932
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107446,
        "fields": {
            "answer": 15989,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.001722081
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107447,
        "fields": {
            "answer": 15989,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003826554
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107448,
        "fields": {
            "answer": 15989,
            "state": 15842,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005159524
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107449,
        "fields": {
            "answer": 15989,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.031796262
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107450,
        "fields": {
            "answer": 15989,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.025264893
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107451,
        "fields": {
            "answer": 15989,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.005883525
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107452,
        "fields": {
            "answer": 15989,
            "state": 15850,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.007835276
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107453,
        "fields": {
            "answer": 15989,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.063330405
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107454,
        "fields": {
            "answer": 15989,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.016637326
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107455,
        "fields": {
            "answer": 15989,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004184396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107456,
        "fields": {
            "answer": 15989,
            "state": 15858,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004431812
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107457,
        "fields": {
            "answer": 15989,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.06408731
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107458,
        "fields": {
            "answer": 15989,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.051589705
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107459,
        "fields": {
            "answer": 15989,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003063425
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107460,
        "fields": {
            "answer": 15989,
            "state": 15866,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.002911396
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107461,
        "fields": {
            "answer": 15989,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.031650942
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107462,
        "fields": {
            "answer": 15989,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.009058356
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107463,
        "fields": {
            "answer": 15989,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003887387
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107464,
        "fields": {
            "answer": 15989,
            "state": 15874,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004483366
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107465,
        "fields": {
            "answer": 15989,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.013587202
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107466,
        "fields": {
            "answer": 15989,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.033833045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107467,
        "fields": {
            "answer": 15989,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004879725
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107468,
        "fields": {
            "answer": 15989,
            "state": 15882,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005351238
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107469,
        "fields": {
            "answer": 15989,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.00075635
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107470,
        "fields": {
            "answer": 15989,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003263475
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107471,
        "fields": {
            "answer": 15989,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004934742
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107472,
        "fields": {
            "answer": 15989,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.088447112
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107473,
        "fields": {
            "answer": 15989,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.03442627
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107474,
        "fields": {
            "answer": 15989,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003813721
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107475,
        "fields": {
            "answer": 15989,
            "state": 15898,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005165153
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107476,
        "fields": {
            "answer": 15989,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.034835911
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107477,
        "fields": {
            "answer": 15989,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.030332002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107478,
        "fields": {
            "answer": 15989,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00410284
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107479,
        "fields": {
            "answer": 15989,
            "state": 15906,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005063822
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107480,
        "fields": {
            "answer": 15989,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.066165806
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107481,
        "fields": {
            "answer": 15989,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.02259082
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107482,
        "fields": {
            "answer": 15989,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004244082
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107483,
        "fields": {
            "answer": 15989,
            "state": 15914,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.003764485
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107484,
        "fields": {
            "answer": 15989,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.029076796
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107485,
        "fields": {
            "answer": 15989,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.013288804
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107486,
        "fields": {
            "answer": 15989,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.00419069
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107487,
        "fields": {
            "answer": 15989,
            "state": 15922,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004489687
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107488,
        "fields": {
            "answer": 15989,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.010613952
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107489,
        "fields": {
            "answer": 15989,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.011571398
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107490,
        "fields": {
            "answer": 15989,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.0033931
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107491,
        "fields": {
            "answer": 15989,
            "state": 15930,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.0045346
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107492,
        "fields": {
            "answer": 15989,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.042837438
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107493,
        "fields": {
            "answer": 15989,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": -0.018510946
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107494,
        "fields": {
            "answer": 15989,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003766233
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107495,
        "fields": {
            "answer": 15989,
            "state": 15938,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005903085
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107496,
        "fields": {
            "answer": 15989,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.0535225
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107497,
        "fields": {
            "answer": 15989,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.032638596
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107498,
        "fields": {
            "answer": 15989,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.003307945
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107499,
        "fields": {
            "answer": 15989,
            "state": 15946,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004993505
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107500,
        "fields": {
            "answer": 15989,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.10405812
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107501,
        "fields": {
            "answer": 15989,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002058759
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107502,
        "fields": {
            "answer": 15989,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.00270976
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107503,
        "fields": {
            "answer": 15989,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.077654228
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107504,
        "fields": {
            "answer": 15989,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.002562262
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107505,
        "fields": {
            "answer": 15989,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.004659419
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107506,
        "fields": {
            "answer": 15989,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": -0.073310438
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107507,
        "fields": {
            "answer": 15989,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8001,
            "state_multiplier": 0.026701042
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107508,
        "fields": {
            "answer": 15989,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8002,
            "state_multiplier": 0.004296954
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 107509,
        "fields": {
            "answer": 15989,
            "state": 15970,
            "candidate": 8000,
            "affected_candidate": 8003,
            "state_multiplier": 0.005390372
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170029,
        "fields": {
            "answer": 170022,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170030,
        "fields": {
            "answer": 170022,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170031,
        "fields": {
            "answer": 170022,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170032,
        "fields": {
            "answer": 170022,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170033,
        "fields": {
            "answer": 170022,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170034,
        "fields": {
            "answer": 170022,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170035,
        "fields": {
            "answer": 170022,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170036,
        "fields": {
            "answer": 170022,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170037,
        "fields": {
            "answer": 170022,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170038,
        "fields": {
            "answer": 170022,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170039,
        "fields": {
            "answer": 170022,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170040,
        "fields": {
            "answer": 170022,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170041,
        "fields": {
            "answer": 170022,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170042,
        "fields": {
            "answer": 170022,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170043,
        "fields": {
            "answer": 170021,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170044,
        "fields": {
            "answer": 170021,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170045,
        "fields": {
            "answer": 170021,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170046,
        "fields": {
            "answer": 170021,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170047,
        "fields": {
            "answer": 170021,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170048,
        "fields": {
            "answer": 170021,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170049,
        "fields": {
            "answer": 170021,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170050,
        "fields": {
            "answer": 170021,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170051,
        "fields": {
            "answer": 170021,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170052,
        "fields": {
            "answer": 170021,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170053,
        "fields": {
            "answer": 170021,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170054,
        "fields": {
            "answer": 170021,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170055,
        "fields": {
            "answer": 170021,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170056,
        "fields": {
            "answer": 170021,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170057,
        "fields": {
            "answer": 16213,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170058,
        "fields": {
            "answer": 16213,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170059,
        "fields": {
            "answer": 16213,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170060,
        "fields": {
            "answer": 16213,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170061,
        "fields": {
            "answer": 16213,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170062,
        "fields": {
            "answer": 16211,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170063,
        "fields": {
            "answer": 16211,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170064,
        "fields": {
            "answer": 16211,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170065,
        "fields": {
            "answer": 16211,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170066,
        "fields": {
            "answer": 16211,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170067,
        "fields": {
            "answer": 16215,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170068,
        "fields": {
            "answer": 16215,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170069,
        "fields": {
            "answer": 16215,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170070,
        "fields": {
            "answer": 16215,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170071,
        "fields": {
            "answer": 16215,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170072,
        "fields": {
            "answer": 16215,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170073,
        "fields": {
            "answer": 16215,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170074,
        "fields": {
            "answer": 16215,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170075,
        "fields": {
            "answer": 16215,
            "state": 15722,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170076,
        "fields": {
            "answer": 16215,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170077,
        "fields": {
            "answer": 16215,
            "state": 15810,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170078,
        "fields": {
            "answer": 16215,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170079,
        "fields": {
            "answer": 16215,
            "state": 15954,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170080,
        "fields": {
            "answer": 16215,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170081,
        "fields": {
            "answer": 16217,
            "state": 15458,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170082,
        "fields": {
            "answer": 16217,
            "state": 15474,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170083,
        "fields": {
            "answer": 16217,
            "state": 15498,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170084,
        "fields": {
            "answer": 16217,
            "state": 15546,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170085,
        "fields": {
            "answer": 16217,
            "state": 15578,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170086,
        "fields": {
            "answer": 16217,
            "state": 15594,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170087,
        "fields": {
            "answer": 16217,
            "state": 15610,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170088,
        "fields": {
            "answer": 16217,
            "state": 15650,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170089,
        "fields": {
            "answer": 16217,
            "state": 15794,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170090,
        "fields": {
            "answer": 16217,
            "state": 15890,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 170091,
        "fields": {
            "answer": 16217,
            "state": 15962,
            "candidate": 8000,
            "affected_candidate": 8000,
            "state_multiplier": 0.0075
        }
    }
];

campaignTrail_temp.answer_feedback_json = [
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15981,
        "fields": {
            "answer": 15980,
            "candidate": 8000,
            "answer_feedback": "The last few days of campaigning go exceptionally well. Even some of McMorrow's former supporters come out to volunteer for you, and the returns from Grand Rapids and the college towns are looking pretty good! Stevens does well in her home territory, but by the end of the night, it's clear that you've won comfortably. Congratulations, akhi!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15984,
        "fields": {
            "answer": 15983,
            "candidate": 8000,
            "answer_feedback": "Yeah, you manage to win over some of the Democrats who were concerned about your chances in November, though the final week isn't particularly exciting for your more ardent supporters. It's a terribly long night at the Majestic Theatre. Come Wednesday morning, you've clinched the nomination by the slimmest of margins. Will you really beat da Big Rogers in November? We'll see..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15988,
        "fields": {
            "answer": 15985,
            "candidate": 8000,
            "answer_feedback": "Unfortunately, man... the last few days of the primary are spent rehashing the fight over Stevens' donors. The ads keep coming, and your attacks do little to bring out anyone who wasn't already with you. Turnout among your supporters falls short, and Stevens narrowly clinches the nomination... Damn!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15990,
        "fields": {
            "answer": 15989,
            "candidate": 8000,
            "answer_feedback": "Why not, bro?? Stevens spends the last few days appearing alongside Michigan Democrats while you're already talking about Mike Rogers. Come Tuesday, turnout is disappointing in some of the very places your campaign was counting on. By the time the networks call the race for Stevens, you're having to think about a concession speech rather than a general election campaign... Lock in."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15994,
        "fields": {
            "answer": 15993,
            "candidate": 8000,
            "answer_feedback": "Alright! The whole Detroit Health Department stuff gives voters some experience to judge you on, especially given the fact that you actually HELPED families. Crazy, right?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 15997,
        "fields": {
            "answer": 15996,
            "candidate": 8000,
            "answer_feedback": "Quite a straightforward message, but this is what they want! These days, your best bet is to stick with affordability, bringing up grocery, gas, and rent prices. Saying you'll fight for every Michigander matters in these midterms too. Getting da eggs down!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16000,
        "fields": {
            "answer": 15998,
            "candidate": 8000,
            "answer_feedback": "In times like this, it'll surely fire up the base but might alienate crossover voters, people who're lookin' for someone to reach across the aisle. It might be crazy, but some people still have love for the Donald..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16004,
        "fields": {
            "answer": 16002,
            "candidate": 8000,
            "answer_feedback": "An outsider pitch that will definitely resonate with independents, people who want someone new, I guess. Just make sure you back it up with examples of how you'll be different once you're in office!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16007,
        "fields": {
            "answer": 16006,
            "candidate": 8000,
            "answer_feedback": "This will definitely soothe the base where it matters most: Detroit and Oakland. These primaries were kinda rowdy, so it's important to repair this broken coalition..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16009,
        "fields": {
            "answer": 16008,
            "candidate": 8000,
            "answer_feedback": "Detroit will be very strong, but the suburbs need some of you too. Don't get too comfortable focusing on the core part of the state, though! Getting some crossovers wouldn't hurt."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16011,
        "fields": {
            "answer": 16010,
            "candidate": 8000,
            "answer_feedback": "This is pretty risky. Stealing from Rogers would be juicy, but don't assume whoever wins the primary will win the whole party! Keep the balance, akhi!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16013,
        "fields": {
            "answer": 16012,
            "candidate": 8000,
            "answer_feedback": "I dunno, akhi... I'd be careful with this typa confidence. You think they'll just all get along without you putting in the work? Sore Stevens supporters and other voters who weren't fully behind you in the primary may still need some convincing that there's a place for them in your campaign. It certainly won't happen on its own."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16017,
        "fields": {
            "answer": 16016,
            "candidate": 8000,
            "answer_feedback": "Release the Obamanation! He and Kamala draw a big, juicy crowd in Detroit. Kamala talks up your work in public health, and Obama gets a good laugh out of some of your old remarks about him. The folks at your voter registration tables have their hands full!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16019,
        "fields": {
            "answer": 16018,
            "candidate": 8000,
            "answer_feedback": "You get to keep your mutation brand, I suppose. Your old remarks about Obama are still making the rounds in Republican ads, though, and it would've been nice to have the man himself standing beside you in Detroit... why no Obamanation?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16021,
        "fields": {
            "answer": 16020,
            "candidate": 8000,
            "answer_feedback": "Their names will, obviously, attract lots of attention, but some might not be so enthusiastic about seeing national figures all over the campaign trail. The publicity is useful but isn't necessarily translating into enthusiasm."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16024,
        "fields": {
            "answer": 16023,
            "candidate": 8000,
            "answer_feedback": "A plan that connects your two main themes, good, good. You're not only tackling that affordability problem, but also giving voters someone to hold responsible: Big Fat Corporations! The mother is satisfied!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16026,
        "fields": {
            "answer": 16025,
            "candidate": 8000,
            "answer_feedback": "Quite a popular plan these days, but the base might want a more populist edge. That being said, Tax the Rich! The mother is hesitantly satisfied!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16028,
        "fields": {
            "answer": 16027,
            "candidate": 8000,
            "answer_feedback": "Yep, Medicare for All! You had to tie it to this issue. But okay, it makes sense: $1,000 for an ambulance ride is... unique. The mother stares at you for a little bit, but nods."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16030,
        "fields": {
            "answer": 16029,
            "candidate": 8000,
            "answer_feedback": "I sense a dodge... that poor woman has brought you her electric bill and you've just told her to 'give you a little more time.' Give them something to note, akhi!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16033,
        "fields": {
            "answer": 16032,
            "candidate": 8000,
            "answer_feedback": "A strong consumer-protection message that will definitely open up ears in working communities. Insurance really shouldn't be crazy... like, $248 per month shouldn't be the norm!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16035,
        "fields": {
            "answer": 16034,
            "candidate": 8000,
            "answer_feedback": "This market framing will give ol' Suburbia a more moderate, practical way to connect with your campaign. Just make sure you get that consumer-protection message along; workers need to know if you'll stand up to companies when the market ISN'T in their favor..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16037,
        "fields": {
            "answer": 16036,
            "candidate": 8000,
            "answer_feedback": "Yeah, I get you're trying to show voters you know your place, but you should at least put some ideas on the table. Stronger consumer protection... federal oversight... don't just sit on the sidelines, akhi."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16039,
        "fields": {
            "answer": 16038,
            "candidate": 8000,
            "answer_feedback": "A bipartisan framing will numb attacks from the other side, but voters still want to know what changes you actually plan to make. Bring something to the table!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16042,
        "fields": {
            "answer": 16041,
            "candidate": 8000,
            "answer_feedback": "Yes, an answer that speaks directly to the concerns of the auto industry. Tariffs don't have the best reputation right now, and we oughta be friendly with Canada anyway; we're something like siblings!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16044,
        "fields": {
            "answer": 16043,
            "candidate": 8000,
            "answer_feedback": "China?? Nobody said anything about Beijing, akhi... but I guess it could appeal across party lines with people who still want domestic industries protected. Though... this sudden shift may look like a distraction."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16046,
        "fields": {
            "answer": 16045,
            "candidate": 8000,
            "answer_feedback": "Nahh... dunno about this. You supporting tariffs like this? The very policies causing concern among voters? It could muddy your concern with Rogers too... If you want to take the open mind approach, be more specific."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16048,
        "fields": {
            "answer": 16047,
            "candidate": 8000,
            "answer_feedback": "Ahhh, connecting tariffs to everyday prices, perfect. Bringing up Big Rogers' support of Trump too? Wowee! Make sure you talk about what you'd do, though."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16051,
        "fields": {
            "answer": 16050,
            "candidate": 8000,
            "answer_feedback": "Unions see a fighter in you! The workers at the gate are especially glad to hear you bring up pensions. A fair few of them have put years into that plant and are worried about more than just their next paycheck. Let's go and unionize! :D"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16053,
        "fields": {
            "answer": 16052,
            "candidate": 8000,
            "answer_feedback": "Yeahh, pretty strong words for the company, and the guys at the gate appreciate that too. They'd still like to know if there's any hope of getting their jobs back, though..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16056,
        "fields": {
            "answer": 16054,
            "candidate": 8000,
            "answer_feedback": "Yeahh, you're being painfully honest with these workers. And offering retraining and other jobs risks sounding like you're just telling them to move on! They wanna know if you'll fight for their jobs today, not promise opportunities down the road! They sigh and turn away... damn..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16057,
        "fields": {
            "answer": 16055,
            "candidate": 8000,
            "answer_feedback": "It's good you're not rushing to make solutions, but the answer is so cautious it risks getting lost in the noise for workers trying to look to someone to act! The people need solutions now!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16060,
        "fields": {
            "answer": 16059,
            "candidate": 8000,
            "answer_feedback": "This gives workers an actual picture of what an EV transition could actually mean beyond just changing the cars. Connecting industrial growth and labor protections, this is pretty concrete, akhi!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16062,
        "fields": {
            "answer": 16061,
            "candidate": 8000,
            "answer_feedback": "This appeals to some workers who are worried about being forced through a transition before the industry is ready, but slowing down mandates could annoy the greens! You could be a little clearer that you're not abandoning the EV investment..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16064,
        "fields": {
            "answer": 16063,
            "candidate": 8000,
            "answer_feedback": "This is quite a strong environmental message; the Greens will cheer! Though the auto workers might get rowdy. Some could hear this as putting the environment ahead of their job security. Crazy!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16066,
        "fields": {
            "answer": 16065,
            "candidate": 8000,
            "answer_feedback": "A good pro-worker message that actually uses the concept of tariffs? They could work, I guess! And yeahh... nobody wants China all in here, so it could create room for bipartisanship."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16069,
        "fields": {
            "answer": 16068,
            "candidate": 8000,
            "answer_feedback": "You strike a useful balance between addressing immediate healthcare costs and keeping Medicare For All as the golden goal! The nurse nods as you explain your plan, and the hall cheers! Bien joué!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16071,
        "fields": {
            "answer": 16070,
            "candidate": 8000,
            "answer_feedback": "Wow, you are REALLY going for dat Medicare For All! But there's something, akhi... how the hell will you pay for this?! What about the budget? What about taxes? Address these more. The nurse is all for it, though!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16073,
        "fields": {
            "answer": 16072,
            "candidate": 8000,
            "answer_feedback": "Some of the more moderate Democrats are happy to hear this. The people who've been coming to your events since 2018 to hear you talk about universal healthcare are a little perplexed... where's our Medicare for All, papa? The nurse hesitantly nods..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16075,
        "fields": {
            "answer": 16074,
            "candidate": 8000,
            "answer_feedback": "Solid way to attack Rogers' own option. Would the people pick a limited prescription-drug program or an ultimate healthcare reform? Really, what even is a TrumpRx? The nurse nods; you seem to have gotten her approval."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16078,
        "fields": {
            "answer": 16077,
            "candidate": 8000,
            "answer_feedback": "Good attention for the northern counties keeps it balanced without making it a whole partisan fight. But is this gonna win them over for you? We'll see. Nah, I'm trolling you, they would never... or would they?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16080,
        "fields": {
            "answer": 16079,
            "candidate": 8000,
            "answer_feedback": "Good case, but Medicaid is quite a polarizing subject to the ruralmen. Maybe take a little off the leader-blaming and go full-on to showing your own special plans."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16082,
        "fields": {
            "answer": 16081,
            "candidate": 8000,
            "answer_feedback": "A partisan answer that doesn't earn much goodwill. This could take attention away from the actual people and hospitals affected. You're better off just offering your own solutions than attacking..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16084,
        "fields": {
            "answer": 16083,
            "candidate": 8000,
            "answer_feedback": "A bipartisan outreach that resonates in the countryside. It's always good to unite. But once again, putting plans on the board first-ask is much juicier."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16087,
        "fields": {
            "answer": 16086,
            "candidate": 8000,
            "answer_feedback": "The emails bring in enough moolah to buy some more airtime, and the volunteers are out knocking doors again. The outside groups still have you beat on TV, but the campaign's in considerably better shape than it was a week ago."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16089,
        "fields": {
            "answer": 16088,
            "candidate": 8000,
            "answer_feedback": "Son?? Whatever happened to 'Money out of politics'?!?! There's others to do this, more door-knocking, more emails, why resort to this? You've changed, akhi... you really have..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16091,
        "fields": {
            "answer": 16090,
            "candidate": 8000,
            "answer_feedback": "Ah... okay, the Mamdani Method! Pretty efficient, but you still cede the airwaves... I like the Minecraft and TikToks, though!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16093,
        "fields": {
            "answer": 16092,
            "candidate": 8000,
            "answer_feedback": "This'll help in the short term, but you're no Elon Musk, man. Plus, pouring in your own money kinda clashes with the whole 'Money out of Politics' thing. You need donations!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16096,
        "fields": {
            "answer": 16095,
            "candidate": 8000,
            "answer_feedback": "Great shift to the pocketbooks. Redirecting the conversation from your faith toward healthcare, affordability, the stuff people ACTUALLY should care about is a pro gamer move. Make it clear that attacks like this should be UNACCEPTABLE, though."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16098,
        "fields": {
            "answer": 16097,
            "candidate": 8000,
            "answer_feedback": "Moving speech and response, but the stories may continue. Though, it's solid as it avoids getting dragged into a defense argument and gives voters something to think about. Do they really wanna vote for a candidate who lets attacks like this happen?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16100,
        "fields": {
            "answer": 16099,
            "candidate": 8000,
            "answer_feedback": "The attacks go unanswered and marinate. You may come off as dismissive, especially to supporters who want to see someone stand up for themselves and others facing religious discrimination. Akhi, don't let them just talk!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16102,
        "fields": {
            "answer": 16101,
            "candidate": 8000,
            "answer_feedback": "Super counterattack, though it might deepen the divide even more. It's probably gonna benefit you much more than it does Rogers anyway."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16105,
        "fields": {
            "answer": 16104,
            "candidate": 8000,
            "answer_feedback": "You give a clear position on military aid to Israel, also recognizing that Jewish and Arab Michiganders deserve safety and respect. Let's hope Netanyahu doesn't get you for this... the server admins anger easy..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16107,
        "fields": {
            "answer": 16106,
            "candidate": 8000,
            "answer_feedback": "Yeah, I see how it is... a careful approach is definitely for the best; most people walk this route anyway. Just stay on the tightrope!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16109,
        "fields": {
            "answer": 16108,
            "candidate": 8000,
            "answer_feedback": "With an issue like this, maybe it'd actually be better to just stay on message, but you might be leaving something here to be discussed. Saying it's not why most folks are in the room can make 'em feel brushed aside..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16111,
        "fields": {
            "answer": 16110,
            "candidate": 8000,
            "answer_feedback": "Great, you don't really pick a side, but instead attempt to include and unite both sides. Muslims and Jews together. Israelis and Palestinians. I pray it ends well..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16115,
        "fields": {
            "answer": 16113,
            "candidate": 8000,
            "answer_feedback": "Wow! Super response! It's a pretty good exchange for you. Rogers wants to talk about the threat from Iran, but he's the one stuck defending a war while gas back home is approaching five dollars. He's left speechless. You might be the only one 'winning' this election! Get it? ..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16116,
        "fields": {
            "answer": 16114,
            "candidate": 8000,
            "answer_feedback": "You skip the war altogether to instead talk about oil companies, which could function as a good alternative. Rogers, on the other hand, looks unimpressed, ready to argue that the answer ignores how important the Iran War is! Stop the nukes!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16118,
        "fields": {
            "answer": 16117,
            "candidate": 8000,
            "answer_feedback": "What?? Are you an imposter? Yes, to the Iran War? Rogers seizes on the answer, arguing that you're asking people who are struggling with gas and groceries to wait without immediate relief. Ouch."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16120,
        "fields": {
            "answer": 16119,
            "candidate": 8000,
            "answer_feedback": "Most viewers are confused. A question about gas being shifted to healthcare?! Rogers looked frustrated by the change in subject and accuses you of dodging the question about Iran and rising gas prices. Not the best look..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16123,
        "fields": {
            "answer": 16122,
            "candidate": 8000,
            "answer_feedback": "You offer a concrete proposal: temporarily pause the gas tax while finding another way to support road repairs. Rogers agrees with the proposal but challenges your suggestion that corporate contributions can make up for the lost road funding. How quickly could that money actually reach Michigan? Gives you something to think about, I guess."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16125,
        "fields": {
            "answer": 16124,
            "candidate": 8000,
            "answer_feedback": "Viewers are pretty divided: some appreciate your rejection of what they see as a short political fix, but others are disappointed that you're dismissing something that could offer immediate relief at the pump. Rogers quickly jumps in, accusing you of putting road budgets ahead of families struggling with rising costs. Maybe you needed a little more reassurance for drivers."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16127,
        "fields": {
            "answer": 16126,
            "candidate": 8000,
            "answer_feedback": "A way to press household costs without cutting into road funding... neat. Rogers challenges you to explain who would qualify for the rebate and how it would be funded, arguing that families need more than another promise from Washington. I guess the idea is clear; the implementation needs to be just as clear too."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16129,
        "fields": {
            "answer": 16128,
            "candidate": 8000,
            "answer_feedback": "Confusion? Rogers gets to present himself as the candidate with a definite position while you're still weighing the options. He just stole your advantage, akhi. There could've been answers here..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16132,
        "fields": {
            "answer": 16131,
            "candidate": 8000,
            "answer_feedback": "The town hall is satisfied, especially the youngsters, who appreciate your commitment to defending Michigan's vote. They're eager to hear what specific legislation you would support in the Senate!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16134,
        "fields": {
            "answer": 16133,
            "candidate": 8000,
            "answer_feedback": "Aww... the hall responds with very warm applause, some cooing at your soft words. Though, some reproductive-rights advocates would've appreciated a stronger emphasis on protecting access."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16136,
        "fields": {
            "answer": 16135,
            "candidate": 8000,
            "answer_feedback": "Some attendees are indeed more focused on the price of eggs or something, but advocates worry that saying the issue has 'already been settled' makes it sound less urgent."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16138,
        "fields": {
            "answer": 16137,
            "candidate": 8000,
            "answer_feedback": "The crowd is filled with cheers and 'Yeahs!' as you turn the question to Big Rogers! A few in the hall, though, know you basically dodged and would rather hear YOU talk about your own plans. Ayyy, that don't matter though! Answer the question, Rogers!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16141,
        "fields": {
            "answer": 16140,
            "candidate": 8000,
            "answer_feedback": "Latino and urban voters mobilize behind you! Bad ICE! Reform might be the best idea here, especially considering the people who just want a balance."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16143,
        "fields": {
            "answer": 16142,
            "candidate": 8000,
            "answer_feedback": "The base cheers, but holy, the swing and rurals are gonna recoil! Lots have questions about what would replace the agency... how would border security be handled then... do we NEED to abolish it completely, akhi?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16145,
        "fields": {
            "answer": 16144,
            "candidate": 8000,
            "answer_feedback": "Quite the narrow path, but it's a good answer. Some question how one would distinguish criminal activity from immigration violations, but yeah. Nobody wants someone who's been living here for 20 years to randomly get booted..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16147,
        "fields": {
            "answer": 16146,
            "candidate": 8000,
            "answer_feedback": "This looks pretty passive for someone like you. Most will see this as a dodge on an important question. Why not talk about da problems?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16150,
        "fields": {
            "answer": 16149,
            "candidate": 8000,
            "answer_feedback": "Jyd. Quick and easy. You don't flip-flop and stand on your point to nay the SAVE Act. They're still eager to see what safeguards you WILL think about, though."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16152,
        "fields": {
            "answer": 16151,
            "candidate": 8000,
            "answer_feedback": "A compromise that draws quite mixed reactions. I guess it's nice to stand on it, but tweak it a bit to fit your ideas."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16154,
        "fields": {
            "answer": 16153,
            "candidate": 8000,
            "answer_feedback": "Your coalition is... confused? Are you Abdul El-Sayed? Are you?! You claimed to oppose the SAVE Act; why are you changing your position now? 🩴🩴"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16156,
        "fields": {
            "answer": 16155,
            "candidate": 8000,
            "answer_feedback": "Yeah, again it's very nice to stay on point, but now the issue is Rogers' to define! Solutions! He could've just stole yo' chains!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16159,
        "fields": {
            "answer": 16158,
            "candidate": 8000,
            "answer_feedback": "Some solid free airtime for you to just stand there, and...actually be there! Rogers looks like he's evading! Not a good look for him, missing first period."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16162,
        "fields": {
            "answer": 16160,
            "candidate": 8000,
            "answer_feedback": "La fairs… but c'mon, this could be some free airtime and an easy opportunity to make your case! A true gamer wouldn't miss out on free points..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16163,
        "fields": {
            "answer": 16161,
            "candidate": 8000,
            "answer_feedback": "Very dramatic, Akhi. Hahah. Our very own comedian! Critics may call it a stunt. Of course, it's good for you anyway, though, the fact that you showed up and he didn't."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16166,
        "fields": {
            "answer": 16165,
            "candidate": 8000,
            "answer_feedback": "You draw the firm boundary between your public record and personal identity. Rogers can keep pressing the original accusation, but now he also has to explain why he chose to frame it that way. Good job keeping your composure; most people just fall for the ragebait..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16168,
        "fields": {
            "answer": 16167,
            "candidate": 8000,
            "answer_feedback": "This is a direct way to challenge the accusation, and it gives reporters something concrete to follow up on after the debate. Rogers raises a fair distinction between your general record and the specific security-clearance question, though. If you make a promise like this, be prepared to follow through. Some of these 'I'll release my record' plans don't go well."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16170,
        "fields": {
            "answer": 16169,
            "candidate": 8000,
            "answer_feedback": "The exchange doesn't quite go away... but you do manage to change the subject. Rogers, of course, keeps pressing the security-clearance issue, only for the moderator to move the discussion toward healthcare and the economy. That's a relief: those are considerably friendlier subjects for your campaign. Still, the unanswered question gives Rogers something to work with in his closing ads."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16172,
        "fields": {
            "answer": 16171,
            "candidate": 8000,
            "answer_feedback": "Rogers attempts to get the last word, insisting that voters deserve answers rather than dismissal. Most actually are curious about why you didn't address it, invested in what you're hiding. I feel like a lot of people are searching on Google 'El-Sayed Muslim Brotherhood' right now..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16175,
        "fields": {
            "answer": 16174,
            "candidate": 8000,
            "answer_feedback": "You make the direct appeal to Stevens' supporters, emphasizing your shared priorities. That's a clear invitation for them to join the campaign! Rogers challenges you to explain what separates your agenda from his, however, and the reference to Trump may not be enough for voters who want to hear more about policy. Give 'em a reason to stay..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16177,
        "fields": {
            "answer": 16176,
            "candidate": 8000,
            "answer_feedback": "Hmmm... some Stevens supporters actually do appreciate your promise to be transparent about policy differences, but that AIPAC remark could make the exchange look personal. Rogers seizes on the comment, accusing you of trying to divide Democratic voters rather than bring them together. I feel you could draw contrasts without letting the conversation become another primary fight, akhi."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16179,
        "fields": {
            "answer": 16178,
            "candidate": 8000,
            "answer_feedback": "You decline to take Rogers' invitation to revisit the primary and return to costs and healthcare. That keeps your message consistent, but it doesn't do much to reassure Stevens supporters who are still deciding whether they belong in your coalition. You don't have to answer every provocation, but a little more acknowledgment of their concerns could help..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16182,
        "fields": {
            "answer": 16181,
            "candidate": 8000,
            "answer_feedback": "Perfecto. A finish with a concise summary of your campaign: reduce corporate influence, lower costs, and make healthcare accessible. 'Money out of politics, money in your pocket.' Let's go."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16184,
        "fields": {
            "answer": 16183,
            "candidate": 8000,
            "answer_feedback": "You turn the wheel to drive home the golden goal, Medicare for All! It draws support from the working viewers; some still wonder how the heck you're gonna fund it!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16186,
        "fields": {
            "answer": 16185,
            "candidate": 8000,
            "answer_feedback": "You frame the election as a choice about what the Senate should do and who it should serve. The 'Your vote is your voice' line becomes a prominent part of the post-debate conversation, inspiring turnout. We have a message to carry to the final stretch and conquer!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16188,
        "fields": {
            "answer": 16187,
            "candidate": 8000,
            "answer_feedback": "An end with criticizing Rogers' record, offering voters a different direction. I'm sure the contrast is clear, akhi; a final appeal usually benefits from giving voters something positive to charge with, not just someone to vote against. Positivity!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16191,
        "fields": {
            "answer": 16190,
            "candidate": 8000,
            "answer_feedback": "The tour doesn't exactly draw enormous crowds, but it gives you something more valuable than a packed rally. You hear the same complaint over and over about how far people have to drive to see a specialist. You even get a few conversations with people who voted Republican last time! Not a bad day's work..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16193,
        "fields": {
            "answer": 16192,
            "candidate": 8000,
            "answer_feedback": "Your strongest soldiers appreciate the extra support, and turnout looks healthy in your strongholds. Northern Michigan, on the other hand, is untouched; it couldn't hurt just giving voters a reason to consider you. Will it matter on Tuesday, though? Maybe not."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16195,
        "fields": {
            "answer": 16194,
            "candidate": 8000,
            "answer_feedback": "Yeahhh... Unfortunately, this thought rings false and alienates up in the North. When you meet them up in Missaukee, ONE transgender rights question makes the whole town hall get rowdy... guess y'all don't have as much in common as you thought, akhi..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16197,
        "fields": {
            "answer": 16196,
            "candidate": 8000,
            "answer_feedback": "A quieter approach like this seems to work nicely. No camera crew or scripted speech, you look very convincing to these northerners."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16200,
        "fields": {
            "answer": 16199,
            "candidate": 8000,
            "answer_feedback": "Stevens' own chief of staff resigns, and a good number of Michigan Democrats are already telling the press what they think of her decision. You leave them to it and go back to talking about costs. What an odd situation..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16202,
        "fields": {
            "answer": 16201,
            "candidate": 8000,
            "answer_feedback": "Top 10 Anime Betrayals! Your supporters are furious with her. Unfortunately, there are still plenty of Democrats who voted for Stevens in August, and the Rogers campaign is happy to get another round of coverage out of your quarrel with her two days before the election..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16204,
        "fields": {
            "answer": 16203,
            "candidate": 8000,
            "answer_feedback": "With Whitmer and Peters out asking Democrats to vote for you, there's a lot less doubt over where the party leadership stands. The cameras have something other than Stevens and Rogers to cover now. More importantly, the campaign can spend its last weekend talking about what it wants to accomplish rather than defending internal divisions. Welly doney!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16212,
        "fields": {
            "answer": 16211,
            "candidate": 8000,
            "answer_feedback": "Your golden voice mixed with an optimistic closing like this can reach beyond your strongest soldiers. 'Your vote is your voice' plays in every voter's brain. Let's go win this!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16214,
        "fields": {
            "answer": 16213,
            "candidate": 8000,
            "answer_feedback": "Simple, quick, and easy. You rally your base to spring into action and claim the ballots. Voters, Assemble!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16216,
        "fields": {
            "answer": 16215,
            "candidate": 8000,
            "answer_feedback": "It's a decent closing, but it may underuse the momentum you have. Give them something to think about when waiting in line — a little more urgency."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16218,
        "fields": {
            "answer": 16217,
            "candidate": 8000,
            "answer_feedback": "A unity message that will definitely mobilize along party lines. Bring your uncle, bring your brother, bring your sister, bring your momma! The turnout will go crazy..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16219,
        "fields": {
            "answer": 16206,
            "candidate": 8000,
            "answer_feedback": "An army of your team makes one last push to get Detroit out to vote. It's most certainly one of the most important places to turn out, but was it the right choice to focus strictly on it?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16220,
        "fields": {
            "answer": 16207,
            "candidate": 8000,
            "answer_feedback": "Your campaign makes one last push in Macomb and Oakland, hoping to win over those who are still on the fence. Troy is filled to the brim with ads and mail! We'll see on Tuesday how that turns out..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16221,
        "fields": {
            "answer": 16208,
            "candidate": 8000,
            "answer_feedback": "Your campaign gives Grand Rapids and the rest of West Michigan some last-minute attention. Let's see if it pays off on Tuesday..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 16222,
        "fields": {
            "answer": 16209,
            "candidate": 8000,
            "answer_feedback": "You spend the last stretch of the campaign getting your message out to small-town Michigan, hoping they somehow change their minds to cross over. Let's see how our country brothers vote on Tuesday..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 108010,
        "fields": {
            "answer": 108001,
            "candidate": 8000,
            "answer_feedback": "Wowee, Big Tech gets to pay its own electric bill! The woman likes that, and the union guys are pretty happy you haven't forgotten about them either."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 108011,
        "fields": {
            "answer": 108002,
            "candidate": 8000,
            "answer_feedback": "Yeahh, plenty of folks here want a pause, but so does Big Rogers! They're gonna wanna know what those protections actually are, akhi..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 108012,
        "fields": {
            "answer": 108003,
            "candidate": 8000,
            "answer_feedback": "Erm... the township already tried saying no to the data center. The folks here were kinda hoping to get some help from Washington on that one..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 170023,
        "fields": {
            "answer": 170021,
            "candidate": 8000,
            "answer_feedback": "Yikes. This Stevens drama just goes on and on, but this seems to be the final word on this issue. Stevens reaffirms her support for you on Saturday and agrees to appear alongside you at Sunday's unity event. Good..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 170024,
        "fields": {
            "answer": 170022,
            "candidate": 8000,
            "answer_feedback": "Yikes. This response is NOT going to make her happy. Still, Stevens reassures Democratic leadership that she'll honor her endorsement and stick with you. Phew, it's not like she'll switch up and endorse Rogers, right?"
        }
    }
];

// [JETS_ENDINGS_START]
campaignTrail_temp.multiple_endings = true;

const endingDefs = [
    {
        "id": 1797039566063,
        "variable": 0,
        "operator": ">",
        "amount": 0,
        "endingTitle": "ABDUL EL-SAYED WINS 2026 MICHIGAN SENATE ELECTION!!",
        "endingSubtitle": "DETROIT, MICHIGAN -- NOVEMBER 3, 2026",
        "endingText": "<p>Tonight, Michigan made history. After a hard-fought campaign, you've defeated Big Rogers to become the next United States senator from Michigan!</p><p>You traveled across the state, making the case that healthcare is a human right, that working families deserve an economy that works for them, and that government should answer to ordinary people, not some corporate investments, and... it paid off!</p><p>Your victory represents a remarkable breakthrough for Michigan progressives and a major upset in a race that many political observers had considered too close to call. Really, he had you down 3% and now you've overcome him! But, to be honest, this was definitely quite the year for Democrats. It's good you surfed the blue wave and achieved greatness.</p><p>As the celebrations for you continue in Detroit, one thing is clear: Michigan has sent a new voice to Washington. Let's go, Sayed!!!</p>",
        "endingImage": "https://npr.brightspotcdn.com/dims4/default/4ba406a/2147483647/strip/true/crop/4006x2441%2B0%2B0/resize/880x536%21/quality/90/?url=https%3A%2F%2Fnpr.brightspotcdn.com%2Fdims3%2Fdefault%2Fstrip%2Ffalse%2Fcrop%2F4006x2441+0+0%2Fresize%2F4006x2441%21%2Fquality%2F85%2Fformat%2Fwebp%2F%3Furl%3Dhttp%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Fd6%2F54%2F11f2e0ef47f8b35d8664ee5fd6af%2Fgettyimages-2302991445.jpg",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"win\",\n    \"title\": \"ABDUL EL-SAYED WINS 2026 MICHIGAN SENATE ELECTION!!\",\n    \"subtitle\": \"DETROIT, MICHIGAN -- NOVEMBER 3, 2026\",\n    \"content\": \"<p>Tonight, Michigan made history. After a hard-fought campaign, you've defeated Big Rogers to become the next United States senator from Michigan!</p><p>You traveled across the state, making the case that healthcare is a human right, that working families deserve an economy that works for them, and that government should answer to ordinary people, not some corporate investments, and... it paid off!</p><p>Your victory represents a remarkable breakthrough for Michigan progressives and a major upset in a race that many political observers had considered too close to call. Really, he had you down 3% and now you've overcome him! But, to be honest, this was definitely quite the year for Democrats. It's good you surfed the blue wave and achieved greatness.</p><p>As the celebrations for you continue in Detroit, one thing is clear: Michigan has sent a new voice to Washington. Let's go, Sayed!!!</p>\",\n    \"image\": \"https://npr.brightspotcdn.com/dims4/default/4ba406a/2147483647/strip/true/crop/4006x2441%2B0%2B0/resize/880x536%21/quality/90/?url=https%3A%2F%2Fnpr.brightspotcdn.com%2Fdims3%2Fdefault%2Fstrip%2Ffalse%2Fcrop%2F4006x2441+0+0%2Fresize%2F4006x2441%21%2Fquality%2F85%2Fformat%2Fwebp%2F%3Furl%3Dhttp%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Fd6%2F54%2F11f2e0ef47f8b35d8664ee5fd6af%2Fgettyimages-2302991445.jpg\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"15985\",\n    \"answerConditionAnswers\": \"15985, 15989\",\n    \"audio\": {\n      \"title\": \"Beautiful Day \",\n      \"artist\": \"U2\",\n      \"cover\": \"https://www.irishtimes.com/resizer/v2/RXHNQCJGOQHE6RLEK5Q25377YA.jpg?auth=ed03139fae9aaa5bdb0c2f7edce277dc9ce8ee3f1f77bfc4ba7ccf8791ad3ef8&height=1600&smart=true&width=1600\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093043107-8dc2c3c8-d81d-44e0-b918-5d14896af741.mp3\"\n    }\n  },\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"win\",\n    \"title\": \"\\\"You can just go on and call me Senator.\\\"\",\n    \"subtitle\": \"\\\"Gimme three months and his golf buddies in Florida wouldn’t even vote for him. \\\"\",\n    \"content\": \"<p>\\\"JD, Habibi! There is this delicious irony in the fact that you're constitutionally obligated to swear me in January. So you know what that means? Wolverine one, Buckeye zero. Donald, look, I know you struggled with my name. So after JD swears me in January, you could just go on and call me Senator.\\\"</p><p>\\\"To the Super PACs and special interests who tried to beat us, we are coming for your system of politics. To APAC who spent $42 million against us, thank you for giving me the opportunity to beat you twice. And I want to say something here. See, they try to call you hateful if you believe that Palestinian kids should get to grow up in the land of their forefathers, you will not be murdered by our tax dollars. If you believe in equal rights to peace, dignity and self-determination, that's not hate, it's love.\\\"</p><p>\\\"This work is bigger than one senator. It's about changing the face of our politics. So please do not send me to DC all by myself. All right, I need y'all to come with me. Winning a single US Senate seat was never the goal.\\\"</p>\",\n    \"image\": \"https://npr.brightspotcdn.com/dims4/default/03db630/2147483647/strip/true/crop/2403x1602%2B0%2B0/resize/880x587%21/quality/90/?url=https%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F74%2Fe4%2F16a433b2401b92569b9db0209427%2Fap26308252089682.jpg\",\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 7,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"WHAT DID HE SEE?!?!?!?!\",\n    \"subtitle\": \"\\\"I’ll smoke him by 7. Bet on it.\\\"\",\n    \"content\": \"<p>Akhi, are you some typa fortune-teller? \\\"I'll smoke him by 7\\\" you said, and yes you did! You made me a lotta cash on Kalshi, my guy... anyways, enjoy your Senate term!</p>\",\n    \"image\": \"https://media.discordapp.net/attachments/1054255630677966889/1581133232655564820/image.png?ex=6b2fccd2&is=6b2e7b52&hm=b7fb88415a6faf9534cd9dc56ae58a39aee25e1323a6c5a1f6b347380a27b097&format=webp&quality=lossless&width=416&height=512\",\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
        "audioTitle": "Beautiful Day ",
        "audioArtist": "U2",
        "audioCover": "https://www.irishtimes.com/resizer/v2/RXHNQCJGOQHE6RLEK5Q25377YA.jpg?auth=ed03139fae9aaa5bdb0c2f7edce277dc9ce8ee3f1f77bfc4ba7ccf8791ad3ef8&height=1600&smart=true&width=1600",
        "audioUrl": "https://www.image2url.com/r2/default/audio/1797093043107-8dc2c3c8-d81d-44e0-b918-5d14896af741.mp3",
        "endingAccentColor": "#11299e",
        "endingBackgroundColor": "transparent",
        "endingTextColor": "#ffffff",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "win",
        "answerConditionType": "not_has",
        "answerConditionAnswer": "15985",
        "answerConditionAnswers": "15985, 15989"
    },
    {
        "id": 1797090615472,
        "variable": 0,
        "operator": ">",
        "amount": 0,
        "endingTitle": "HALEY STEVENS CONCEDES SENATE SEAT TO MIKE ROGERS",
        "endingSubtitle": "How could this happen?",
        "endingText": "<p>You lose the nomination, not by a lot, but very narrowly. Somehow, some way, maybe by a miracle, Mike Rogers has flipped the seat!</p><p>The transition from primary season to the general election might've proved difficult, as Democrats struggled to present a unified front without you. Rogers seemed to have capitalized on the divided political environment, and gotten one up on Haley Stevens.</p><p>Yeah, this must be quite sad sitting at home. Having lost the nomination, you now watch the party lose the seat. Big Rogers is headed for Washington. Mrs. Stevens is headed home...</p>",
        "endingImage": "https://static.politico.com/3b/e9/f1daf64949928b1776673a1caba2/u-s-congress-37720.jpg",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"loss\",\n    \"title\": \"HALEY STEVENS CONCEDES SENATE SEAT TO MIKE ROGERS\",\n    \"subtitle\": \"How could this happen?\",\n    \"content\": \"<p>You lose the nomination, not by a lot, but very narrowly. Somehow, some way, maybe by a miracle, Mike Rogers has flipped the seat!</p><p>The transition from primary season to the general election might've proved difficult, as Democrats struggled to present a unified front without you. Rogers seemed to have capitalized on the divided political environment, and gotten one up on Haley Stevens.</p><p>Yeah, this must be quite sad sitting at home. Having lost the nomination, you now watch the party lose the seat. Big Rogers is headed for Washington. Mrs. Stevens is headed home...</p>\",\n    \"image\": \"https://static.politico.com/3b/e9/f1daf64949928b1776673a1caba2/u-s-congress-37720.jpg\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"15985\",\n    \"answerConditionAnswers\": \"15985, 15989\",\n    \"audio\": {\n      \"title\": \"The Scientist\",\n      \"artist\": \"Coldplay\",\n      \"cover\": \"https://cdn.shoplightspeed.com/shops/634895/files/70936944/coldplay-a-rush-of-blood-to-the-head-clear-vinyl.jpg\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093022921-a9f2e85f-e5f1-4b60-bda1-95e8ecf4e796.mp3\"\n    }\n  }\n]",
        "audioTitle": "The Scientist",
        "audioArtist": "Coldplay",
        "audioCover": "https://cdn.shoplightspeed.com/shops/634895/files/70936944/coldplay-a-rush-of-blood-to-the-head-clear-vinyl.jpg",
        "audioUrl": "https://www.image2url.com/r2/default/audio/1797093022921-a9f2e85f-e5f1-4b60-bda1-95e8ecf4e796.mp3",
        "endingAccentColor": "#11299e",
        "endingBackgroundColor": "transparent",
        "endingTextColor": "#f7f7f7",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "loss",
        "answerConditionType": "has",
        "answerConditionAnswer": "15985",
        "answerConditionAnswers": "15985, 15989"
    },
    {
        "id": 1797091339674,
        "variable": 0,
        "operator": ">",
        "amount": 0,
        "endingTitle": "HALEY STEVENS WINS 2026 MICHIGAN SENATE ELECTION!",
        "endingSubtitle": "Welp, in the end, the Democrats still win. Or no?",
        "endingText": "<p>Woah! Democrats have held Michigan's U.S. Senate seat, with Haley Stevens defeating Mike Rogers in a closely watched general election.</p><p>After winning the Democratic nomination against El-Sayed, she seemed to have run a very successful campaign. In the closing weeks, it looked pretty competitive, but she ultimately rode the blue wave and secured victory.</p><p>For you, this could be consolation after your primary defeat. At least the blues won! Imagine if they didn't...</p>",
        "endingImage": "https://image.bastillepost.com/1200x/wp-content/uploads/global/2026/08/d225039fb83645478b0893878b3af043_Election_2_26_Michigan_Senate_6394_.jpg.webp",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"win\",\n    \"title\": \"HALEY STEVENS WINS 2026 MICHIGAN SENATE ELECTION!\",\n    \"subtitle\": \"Welp, in the end, the Democrats still win. Or no?\",\n    \"content\": \"<p>Woah! Democrats have held Michigan's U.S. Senate seat, with Haley Stevens defeating Mike Rogers in a closely watched general election.</p><p>After winning the Democratic nomination against El-Sayed, she seemed to have run a very successful campaign. In the closing weeks, it looked pretty competitive, but she ultimately rode the blue wave and secured victory.</p><p>For you, this could be consolation after your primary defeat. At least the blues won! Imagine if they didn't...</p>\",\n    \"image\": \"https://image.bastillepost.com/1200x/wp-content/uploads/global/2026/08/d225039fb83645478b0893878b3af043_Election_2_26_Michigan_Senate_6394_.jpg.webp\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"15989\",\n    \"answerConditionAnswers\": \"15985, 15989\",\n    \"audio\": {\n      \"title\": \"All These Things That I've Done\",\n      \"artist\": \"The Killers\",\n      \"cover\": \"https://upload.wikimedia.org/wikipedia/en/0/0a/All-These-Things-That-I%27ve-Done.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093018601-703431c9-0ced-4014-8de9-b9b098044db3.mp3\"\n    }\n  }\n]",
        "audioTitle": "All These Things That I've Done",
        "audioArtist": "The Killers",
        "audioCover": "https://upload.wikimedia.org/wikipedia/en/0/0a/All-These-Things-That-I%27ve-Done.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "audioUrl": "https://www.image2url.com/r2/default/audio/1797093018601-703431c9-0ced-4014-8de9-b9b098044db3.mp3",
        "endingAccentColor": "#11299e",
        "endingBackgroundColor": "transparent",
        "endingTextColor": "#ffffff",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "win",
        "answerConditionType": "has",
        "answerConditionAnswer": "15989",
        "answerConditionAnswers": "15985, 15989"
    },
    {
        "id": 1797092080487,
        "variable": 0,
        "operator": ">",
        "amount": 0,
        "endingTitle": "MIKE ROGERS WINS 2026 MICHIGAN SENATE ELECTION!",
        "endingSubtitle": "DETROIT, MICHIGAN -- NOVEMBER 3, 2026",
        "endingText": "<p>Oof. Michigan stayed up late... and in the end the seat went the other way. Rogers flipped the seat Democrats have held for YEARS! Detroit probably held for you, as did the suburbs and the college towns, but it wasn't enough. The blue wave... was a failure for Michigan.</p><p>Some point to a close, hard-fought campaign that never stopped making its case. Others wonder if a different nominee would've changed this. Haley Stevens? Who knows?</p><p>I guess it wasn't for nothing. It brought thousands of new voters and pushed Medicare for All. You might just go back to public health work. 2 years, 6 years... something could come next! Look for your next fight. Don't give up hope!</p>",
        "endingImage": "https://bc.gmg.io/image/upload/q_auto%2Cc_lfill%2Cw_2560%2Ch_1707%2Cf_webp/media/gmg/CPVWRNHJBNB6FNHRZBWA6OJE2Q.jpg?api_key=ksat_9a37fc89631abedf",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"loss\",\n    \"title\": \"MIKE ROGERS WINS 2026 MICHIGAN SENATE ELECTION!\",\n    \"subtitle\": \"DETROIT, MICHIGAN -- NOVEMBER 3, 2026\",\n    \"content\": \"<p>Oof. Michigan stayed up late... and in the end the seat went the other way. Rogers flipped the seat Democrats have held for YEARS! Detroit probably held for you, as did the suburbs and the college towns, but it wasn't enough. The blue wave... was a failure for Michigan.</p><p>Some point to a close, hard-fought campaign that never stopped making its case. Others wonder if a different nominee would've changed this. Haley Stevens? Who knows?</p><p>I guess it wasn't for nothing. It brought thousands of new voters and pushed Medicare for All out more to the mainst. You might just go back to public health work. 2 years, 6 years... something could come next! Look for your next fight. Don't give up hope!</p>\",\n    \"image\": \"https://bc.gmg.io/image/upload/q_auto%2Cc_lfill%2Cw_2560%2Ch_1707%2Cf_webp/media/gmg/CPVWRNHJBNB6FNHRZBWA6OJE2Q.jpg?api_key=ksat_9a37fc89631abedf\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"15989\",\n    \"answerConditionAnswers\": \"15989, 15985\",\n    \"audio\": {\n      \"title\": \"Hurt\",\n      \"artist\": \"Johnny Cash\",\n      \"cover\": \"https://cdn.shopify.com/s/files/1/0473/2760/8990/files/Ny0yNzc3LmpwZWc.jpg?v=1774006284\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093025205-c1f4661b-3a6c-47b1-a3eb-d52556f90328.mp3\"\n    }\n  }\n]",
        "audioTitle": "Hurt",
        "audioArtist": "Johnny Cash",
        "audioCover": "https://cdn.shopify.com/s/files/1/0473/2760/8990/files/Ny0yNzc3LmpwZWc.jpg?v=1774006284",
        "audioUrl": "https://www.image2url.com/r2/default/audio/1797093025205-c1f4661b-3a6c-47b1-a3eb-d52556f90328.mp3",
        "endingAccentColor": "#11299e",
        "endingBackgroundColor": "transparent",
        "endingTextColor": "#ffffff",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "loss",
        "answerConditionType": "not_has",
        "answerConditionAnswer": "15989",
        "answerConditionAnswers": "15989, 15985"
    }
];

const opMap = {
    ">": (a, b) => a > b,
    ">=": (a, b) => a >= b,
    "==": (a, b) => a == b,
    "<=": (a, b) => a <= b,
    "<": (a, b) => a < b,
    "!=": (a, b) => a != b
};

const getEndingImageEl = () => {
    const imageContainer = document.querySelector(".person_image");
    if (!imageContainer) return null;
    if (imageContainer.tagName && imageContainer.tagName.toLowerCase() === "img") {
        return imageContainer;
    }
    return imageContainer.querySelector("img");
};

const readVariable = (name) => {
    if (!name || typeof name !== "string") return undefined;
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) return undefined;
    try {
        return eval("(typeof " + name + " !== 'undefined') ? " + name + " : undefined;");
    } catch (_err) {
        return undefined;
    }
};

const parseConditionValue = (value) => {
    if (value == null || value === "") return "";
    const n = Number(value);
    if (!Number.isNaN(n)) return n;
    return value;
};

const checkOutcomeCondition = (entry, finalOutcome) => {
    const cond = String(entry?.outcomeCondition || "ignore");
    if (cond === "ignore") return true;
    return cond === String(finalOutcome || "");
};

const matchesPrimaryCondition = (entry, quickstats, finalOutcome) => {
    if (!checkOutcomeCondition(entry, finalOutcome)) return false;

    const cond = String(entry?.outcomeCondition || "ignore");
    if (cond !== "ignore") {
        // explicit outcome match bypasses stat threshold checks
        return true;
    }

    const opFn = opMap[entry?.operator] || opMap[">"];
    const left = quickstats?.[Number(entry?.variable) || 0];
    const right = Number(entry?.amount) || 0;
    return opFn(left, right);
};

const checkExtraConditions = (entry, playerAnswers) => {
    // check variable conditions
    if (Array.isArray(entry.variableConditions) && entry.variableConditions.length > 0) {
        const operator = entry.variableConditionOperator || "AND";
        const results = entry.variableConditions.map((cond) => {
            const left = readVariable(cond.variable);
            const right = parseConditionValue(cond.value);
            const opFn = opMap[cond.comparator] || opMap["=="];
            return opFn(left, right);
        });

        if (operator === "AND") {
            if (!results.every((r) => r)) return false;
        } else if (operator === "OR") {
            if (!results.some((r) => r)) return false;
        }
    }

    const answerType = entry.answerConditionType || "ignore";
    if (answerType !== "ignore") {
        const rawAnswers = String(entry.answerConditionAnswers || entry.answerConditionAnswer || "").trim();
        const answerIds = rawAnswers
            .split(/[s,]+/)
            .filter((v) => v.length > 0)
            .map((v) => Number(v))
            .filter((v) => Number.isFinite(v));

        if (answerIds.length === 0) return false;

        const hasAny = Array.isArray(playerAnswers) && answerIds.some((id) => playerAnswers.includes(id));
        if (answerType === "has" && !hasAny) return false;
        if (answerType === "not_has" && hasAny) return false;
    }

    return true;
};

const playEndingSong = (title, artist, cover, url) => {
    if (!url) return;
    const PlaylistCtor = (typeof window !== "undefined" && window.Playlist)
        || (typeof Playlist !== "undefined" ? Playlist : null);
    const SongCtor = (typeof window !== "undefined" && window.Song)
        || (typeof Song !== "undefined" ? Song : null);
    const changePlaylistFn = (typeof window !== "undefined" && window.changePlaylist)
        || (typeof changePlaylist === "function" ? changePlaylist : null);

    if (PlaylistCtor && SongCtor && typeof changePlaylistFn === "function") {
        try {
            const playlist = new PlaylistCtor();
            const song = new SongCtor(title || "", artist || "", cover || "", url);
            if (typeof playlist.addSong === "function") {
                playlist.addSong(song);
                changePlaylistFn(playlist);
                return;
            }
        } catch (err) {
            console.warn("Failed to route ending song:", err);
        }
    }

    // fallback for custom players: drive the shared audio element directly
    const audioEl = document.getElementById("audio") || document.querySelector("audio#audio, audio");
    if (!audioEl) return;

    if (audioEl.src !== url) {
        audioEl.src = url;
    }

    const player = document.getElementById("player");
    if (player) {
        const titleEl = player.querySelector("#title");
        const artistEl = player.querySelector("#artist");
        const coverEl = player.querySelector("#cover");
        if (titleEl) titleEl.textContent = title || "";
        if (artistEl) artistEl.textContent = artist || "";
        if (coverEl && cover) coverEl.src = cover;
    }

    const playPromise = audioEl.play?.();
    if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
    }
};

const styleEndingDescription = () => {
    const desc = document.querySelector("#final_results_description");
    if (!desc) return;

    const e = campaignTrail_temp;
    const theme = e._endingTheme || {};
    const bg = theme.backgroundColor || "#ffffff";
    const fg = theme.textColor || "#000000";
    const border = theme.accentColor || "#11299e";
    const isBorderTransparent = String(border).toLowerCase() === "transparent";

    Object.assign(desc.style, {
        textAlign: "left",
        width: "72%",
        maxHeight: "20em",
        minHeight: "8em",
        height: "auto",
        display: "block",
        margin: "0 auto",
        overflowY: "auto",
        overflowX: "hidden",
        whiteSpace: "normal",
        overflowWrap: "anywhere",
        wordBreak: "break-word",
        transform: "translateZ(0)",
        backgroundColor: bg,
        color: fg,
        border: isBorderTransparent ? "none" : "2px solid " + border,
        borderRadius: "4px",
        padding: "10px"
    });

    desc.dataset.endingStyled = "1";
};

const applyEndingImage = (slide) => {
    const imageEl = getEndingImageEl();
    if (!imageEl || !slide) return;

    if (slide.image === false) {
        imageEl.style.display = "none";
        imageEl.removeAttribute("src");
        return;
    }

    const e = campaignTrail_temp;
    const theme = e._endingTheme || {};
    const border = theme.accentColor || "#11299e";
    const imageBorder = String(border).toLowerCase() === "transparent" ? "none" : "3px solid " + border;

    if (!imageEl.dataset.endingStyled) {
        Object.assign(imageEl.style, {
            border: imageBorder,
            display: "block",
            width: "210px",
            height: "250px",
            objectFit: "cover"
        });
        imageEl.dataset.endingStyled = "1";
    } else {
        imageEl.style.display = "block";
        imageEl.style.border = imageBorder;
    }

    if (slide.image && imageEl.getAttribute("src") !== slide.image) {
        imageEl.src = slide.image;
    }
};

const applyEndingButtons = () => {
    const e = campaignTrail_temp;
    const theme = e._endingTheme || {};
    const imageEl = getEndingImageEl();
    if (!imageEl || !imageEl.parentNode) return;

    let btnContainer = document.getElementById("ending_slide_buttons");
    if (!btnContainer) {
        btnContainer = document.createElement("div");
        btnContainer.id = "ending_slide_buttons";
        Object.assign(btnContainer.style, {
            display: "flex",
            gap: "20px",
            left: "13px",
            top: "280px",
            position: "absolute"
        });
        imageEl.parentNode.insertBefore(btnContainer, imageEl.nextSibling);
    }

    let buttonsHtml = "";
    if (e.page > 0) {
        buttonsHtml += '<button onclick="endingConstructor(-1)">Back</button>';
    }
    if (e.page < e.endingSlides.length - 1) {
        buttonsHtml += '<button onclick="endingConstructor(1)">Next</button>';
    }

    if (btnContainer.innerHTML !== buttonsHtml) {
        btnContainer.innerHTML = buttonsHtml;
    }

    const buttonBg = theme.accentColor || "#11299e";
    const isBtnTransparent = String(buttonBg).toLowerCase() === "transparent";
    const buttonBgColor = isBtnTransparent ? "transparent" : buttonBg;
    const buttonText = isBtnTransparent ? (theme.textColor || "#000000") : "#ffffff";
    const buttonBorder = isBtnTransparent ? ("1px solid " + buttonText) : ("1px solid " + buttonBg);

    btnContainer.querySelectorAll("button").forEach((btn) => {
        Object.assign(btn.style, {
            backgroundColor: buttonBgColor,
            border: buttonBorder,
            color: buttonText,
            padding: "4px 10px",
            cursor: "pointer"
        });
    });
};

const syncEndingSlideDom = () => {
    const e = campaignTrail_temp;
    const slide = e.endingSlides?.[e.page];
    if (!slide) return;

    styleEndingDescription();
    applyEndingImage(slide);
    applyEndingButtons();

    if (slide.audio && slide.audio.url) {
        const key = [slide.audio.title || "", slide.audio.artist || "", slide.audio.url || ""].join("|");
        const globalKey = (typeof window !== "undefined" && window.__tctLastEndingAudioKey) || "";

        const currentAudioEl = document.getElementById("audio") || document.querySelector("audio#audio, audio");
        const currentSrc = currentAudioEl ? (currentAudioEl.currentSrc || currentAudioEl.src || "") : "";
        const sameSrcLoaded = !!currentSrc && currentSrc.includes(slide.audio.url);

        if (e._endingAudioPlayedKey !== key && globalKey !== key && !sameSrcLoaded) {
            playEndingSong(slide.audio.title, slide.audio.artist, slide.audio.cover, slide.audio.url);
        }

        e._endingAudioPlayedKey = key;
        if (typeof window !== "undefined") {
            window.__tctLastEndingAudioKey = key;
        }
    }
};

const syncEndingSlideDomDeferred = () => {
    requestAnimationFrame(() => {
        syncEndingSlideDom();
    });
};

const buildSlides = (entry, quickstats, finalOutcome) => {
    if (entry && entry.endingSlidesJson) {
        try {
            const parsed = JSON.parse(entry.endingSlidesJson);
            if (Array.isArray(parsed) && parsed.length > 0) {
                const normalizeSlide = (slide) => ({
                    variable: Number(slide?.variable ?? 0),
                    operator: slide?.operator || ">",
                    amount: Number(slide?.amount ?? 0),
                    outcomeCondition: slide?.outcomeCondition || "ignore",
                    title: slide?.title || "",
                    subtitle: slide?.subtitle || "",
                    content: slide?.content || "",
                    image: slide?.image,
                    audio: slide?.audio && slide.audio.url ? {
                        title: slide.audio.title || "",
                        artist: slide.audio.artist || "",
                        cover: slide.audio.cover || "",
                        url: slide.audio.url || ""
                    } : undefined
                });

                const hasGroups = parsed.some((slide) => slide && slide.slideGroup);
                if (!hasGroups) {
                    return parsed.map((slide) => normalizeSlide(slide));
                }

                const groupMap = new Map();
                const groupOrder = [];
                for (const slide of parsed) {
                    const groupKey = slide?.slideGroup || "main";
                    if (!groupMap.has(groupKey)) {
                        groupMap.set(groupKey, []);
                        groupOrder.push(groupKey);
                    }
                    groupMap.get(groupKey).push(slide);
                }

                const playerAnswers = campaignTrail_temp?.player_answers || [];
                const selectedSlides = [];

                for (const groupKey of groupOrder) {
                    const groupSlides = groupMap.get(groupKey) || [];
                    let selected = groupSlides.find((slide) => {
                        return matchesPrimaryCondition(slide, quickstats, finalOutcome)
                            && checkExtraConditions(slide, playerAnswers);
                    });
                    if (!selected) selected = groupSlides[0];
                    if (selected) selectedSlides.push(normalizeSlide(selected));
                }

                return selectedSlides;
            }
        } catch (err) {
            console.warn("Invalid endingSlidesJson for ending", entry?.id, err);
        }
    }

    const fallbackSlide = {
        title: entry?.endingTitle || "",
        subtitle: entry?.endingSubtitle || "",
        content: entry?.endingText || "",
        image: entry?.endingHideImage ? false : (entry?.endingImage || undefined)
    };

    if (entry?.audioUrl) {
        fallbackSlide.audio = {
            title: entry.audioTitle || "",
            artist: entry.audioArtist || "",
            cover: entry.audioCover || "",
            url: entry.audioUrl || ""
        };
    }

    return [fallbackSlide];
};

const constructSlide = (direction = 1) => {
    const e = campaignTrail_temp;
    if (!Array.isArray(e.endingSlides) || e.endingSlides.length === 0) return "";

    e.page += direction;
    if (e.page < 0) e.page = 0;
    if (e.page >= e.endingSlides.length) e.page = e.endingSlides.length - 1;

    const currentSlide = e.endingSlides[e.page];
    if (!currentSlide) return "";

    let html = "";
    if (currentSlide.title) html += "<h3>" + currentSlide.title + "</h3>";
    if (currentSlide.subtitle) html += "<h4>" + currentSlide.subtitle + "</h4>";
    html += (currentSlide.content || "") + "<br><br>";
    return html;
};

endingConstructor = (direction = 1) => {
    const desc = document.querySelector("#final_results_description");
    if (!desc) return;
    desc.innerHTML = constructSlide(direction);
    syncEndingSlideDomDeferred();
};

endingPicker = (out, totv, aa, quickstats) => {
    const playerAnswers = campaignTrail_temp?.player_answers || [];
    for (const entry of endingDefs) {
        let isMatch = false;

        try {
            const parsed = entry.endingSlidesJson ? JSON.parse(entry.endingSlidesJson) : [];
            if (Array.isArray(parsed) && parsed.length > 0) {
                const groupMap = new Map();
                for (const slide of parsed) {
                    const groupKey = slide?.slideGroup || "main";
                    if (!groupMap.has(groupKey)) {
                        groupMap.set(groupKey, []);
                    }
                    groupMap.get(groupKey).push(slide);
                }

                const mainSlides = groupMap.get("main") || parsed;
                let validMain = mainSlides.find((slide) => {
                    return matchesPrimaryCondition(slide, quickstats, out)
                        && checkExtraConditions(slide, playerAnswers);
                });

                if (validMain) isMatch = true;
            } else {
                // legacy format without json slides
                if (matchesPrimaryCondition(entry, quickstats, out) && checkExtraConditions(entry, playerAnswers)) {
                    isMatch = true;
                }
            }
        } catch(e) {
            // legacy format without json slides
            if (matchesPrimaryCondition(entry, quickstats, out) && checkExtraConditions(entry, playerAnswers)) {
                isMatch = true;
            }
        }

        if (isMatch) {
            const e = campaignTrail_temp;
            e.multiple_endings = true;
            e.page = -1;
            e._endingTheme = {
                accentColor: (entry?.endingAccentColor != null && entry.endingAccentColor !== "") ? entry.endingAccentColor : "#11299e",
                backgroundColor: (entry?.endingBackgroundColor != null && entry.endingBackgroundColor !== "") ? entry.endingBackgroundColor : "#ffffff",
                textColor: (entry?.endingTextColor != null && entry.endingTextColor !== "") ? entry.endingTextColor : "#000000"
            };
            e.endingSlides = buildSlides(entry, quickstats, out);
            e._endingAudioPlayedKey = (typeof window !== "undefined" && window.__tctLastEndingAudioKey) || "";

            const html = constructSlide(1);
            syncEndingSlideDomDeferred();
            return html;
        }
    }

    return "";
};

// [JETS_ENDINGS_END]

//#startcode
campaignTrail_temp.multiple_endings = true;

campaignTrail_temp.cyoa = true;
campaignTrail_temp.global_parameter_json[0].fields.question_count = campaignTrail_temp.questions_json.length;
campaignTrail_temp.election_json[0].fields.has_visits = 0;
campaignTrail_temp.election_json[0].fields.winning_electoral_vote_number = 42;
campaignTrail_temp.player_visits = [];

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
    const answerData = campaignTrail_temp.answers_json;

   // find the indices of the objects with the specified PKs
    const index1 = answerData.findIndex(item => Number(item.pk) === Number(pk1));
    const index2 = answerData.findIndex(item => Number(item.pk) === Number(pk2));

    // check if objects with those PKs exist
    if (index1 === -1 || index2 === -1) return;

    // swap the question assignment
    const tempQuestion = answerData[index1].fields.question;
    answerData[index1].fields.question = answerData[index2].fields.question;
    answerData[index2].fields.question = tempQuestion;

    // if takeEffects is true, answers swap effects also
    if (takeEffects) {
        const otherJsons = [
            campaignTrail_temp.answer_score_global_json,
            campaignTrail_temp.answer_score_issue_json,
            campaignTrail_temp.answer_score_state_json,
            campaignTrail_temp.answer_feedback_json
        ];

        otherJsons.forEach(jsonData => {
            if (!jsonData) return;
            jsonData.forEach(item => {
                const itemAns = Number(item.fields.answer);
                if (itemAns === Number(pk1)) {
                    item.fields.answer = pk2;
                } else if (itemAns === Number(pk2)) {
                    item.fields.answer = pk1;
                }
            });
        });
    }
}

// Candidate switching wahoo - from Moonbeam
function setCandidateIdentity(candidatePk, options) {
    const cand = campaignTrail_temp.candidate_json.find(p => Number(p.pk) === Number(candidatePk));
    if (cand?.fields) {
        if (options.first !== undefined) cand.fields.first_name = options.first;
        if (options.last !== undefined) cand.fields.last_name = options.last;
        if (options.color !== undefined) cand.fields.color_hex = options.color;
    }

    if (Number(campaignTrail_temp.candidate_id) === Number(candidatePk)) {
        if (options.last !== undefined) campaignTrail_temp.candidate_last_name = options.last;
        if (options.first !== undefined) campaignTrail_temp.candidate_first_name = options.first;
    }

    if (options.issueScores && campaignTrail_temp.candidate_issue_score_json) {
        const updateScore = (issueId, score) => {
            let targetScore = campaignTrail_temp.candidate_issue_score_json.find(
                item => Number(item.fields.candidate) === Number(candidatePk) &&
                        Number(item.fields.issue) === Number(issueId)
            );

            if (targetScore?.fields) {
                targetScore.fields.issue_score = Number(score);
            } else {
                campaignTrail_temp.candidate_issue_score_json.push({
                    model: "campaign_trail.candidate_issue_score",
                    fields: {
                        candidate: Number(candidatePk),
                        issue: Number(issueId),
                        issue_score: Number(score)
                    }
                });
            }
        };

        if (!Array.isArray(options.issueScores) && typeof options.issueScores === 'object') {
            Object.entries(options.issueScores).forEach(([issueId, score]) => {
                updateScore(issueId, score);
            });
        }
        else if (Array.isArray(options.issueScores)) {
            options.issueScores.forEach(({ issue, score }) => {
                updateScore(issue, score);
            });
        }
    }
}
// index to assign into question_number before nextQuestion()
function tunnel(pk) {
  const idx = getQuestionIndexFromPk(pk);
  return idx >= 0 ? idx - 1 : -1;
}

// for backwards compatibility
function getJumpIndexFromPk(pk) {
  return tunnel(pk);
}
function getQuestionNumberFromPk(pk) {
  return tunnel(pk);
}

cyoAdventure = function (a) {
    const ans = Number(campaignTrail_temp.player_answers[campaignTrail_temp.player_answers.length - 1]);
    e.noCounter = campaignTrail_temp.player_answers.length;
    // candidate switch CYOA here
    if (ans == 15985 || ans == 15989) {
        setCandidateIdentity(8000, { first: "Haley", last: "Stevens", color: "#00bfff" });
    }

    // [JETS_CYOA_VARIABLE_EFFECTS_START]
    // Branching logic
    if ([15985, 15989].includes(ans)) {
        e.global_parameter_json[0].fields.question_count = e.question_number + 1;
    }
    else if (ans == 170021) {
        campaignTrail_temp.question_number = tunnel(16205);
    }
    // [JETS_CYOA_VARIABLE_EFFECTS_END]
    // [JETS_CYOA_BRANCHING_START]
    // Branching logic

    if ([15985, 15989].includes(ans)) {
        e.global_parameter_json[0].fields.question_count = e.question_number + 1;
    }
    else if (ans == 170021) {
        campaignTrail_temp.question_number = tunnel(16205);
    }
    // [JETS_CYOA_BRANCHING_END]
}

const buildMidtermScorecard = (marginPct) => {
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    const t = (marginPct + 1.0) / 8.1;

    const houseSeats = clamp(Math.round(20 + 20 * t), -15, 65);
    const senateSeats = clamp(Math.round(3 + 4 * t), -3, 10);
    const govSeats = clamp(Math.round(3 + 1 * t), -2, 7);
    const sign = (n) => (n > 0 ? "+" + n : String(n));

    return {
        title: "2026 UNITED STATES MIDTERM ELECTION RESULTS",
        subtitle: "Elsewhere inside the Land of the Free..",
        image: "https://www.aljazeera.com/wp-content/uploads/2026/11/AFP__20261104__D6CD4FY__v1__HighRes__UsVoteGeorgia-1793783605.jpg?fit=1170%2C780&quality=80",
        content:
            "<p>Let's see if the political winds that carried you to this result in Michigan blew the same way everywhere else!:</p>" +
            "<ul>" +
            "<li>U.S. Senate: Democrats net " + sign(senateSeats) + " seats elsewhere</li>" +
            "<li>U.S. House: Democrats net " + sign(houseSeats) + " seats</li>" +
            "<li>Governor\u2019s races: " + Math.abs(govSeats) + " state" + (Math.abs(govSeats) === 1 ? "" : "s") + " flip " + (govSeats >= 0 ? "from Republican to Democratic" : "from Democratic to Republican") +
            "</li>" +
            "</ul>"
    };
};

const computePV = () => {
    try {
        const T = campaignTrail_temp;
        const rows = T.final_overall_results || [];
        const meId = Number(T.candidate_id);
        let me = null, opp = null, total = 0;
        for (const x of rows) {
            const f = x.fields || x;
            const id = Number(f.candidate ?? f.candidate_id);
            const pv = Number(f.popular_votes);
            if (!Number.isFinite(pv)) continue;
            total += pv;
            if (id === meId) me = pv;
            else if (opp === null || pv > opp) opp = pv;
        }
        if (me === null || opp === null || total === 0) return null;
        return { me, opp, margin: (me - opp) / total * 100 };
    } catch (err) { return null; }
};

// ===== POPULAR VOTE WINNER + OPTIONAL "extra" SLIDES =====
// Kept OUTSIDE the ending-editor block so it survives re-exports from the ending editor.
(function () {
    const baseEndingPicker = endingPicker;
    endingPicker = (out, totv, aa, quickstats) => {
        const pv = computePV();
        if (pv) {
            out = pv.margin > 0 ? "win" : pv.margin < 0 ? "loss" : "tie";            // popular vote decides the winner for endings
            quickstats = Array.isArray(quickstats) ? quickstats.slice() : [];
            quickstats[1] = Math.round(pv.margin * 100) / 100; // "variable 1" = real popular vote margin
        } else if (Array.isArray(quickstats) && typeof quickstats[1] === "number" && quickstats[1] !== 0) {
            out = quickstats[1] > 0 ? "win" : "loss";          // fallback if results are not available
        }

        const html = baseEndingPicker(out, totv, aa, quickstats);

        // slide groups named "extra..." only show when their own condition matches
        try {
            const T = campaignTrail_temp;
            if (Array.isArray(T.endingSlides) && T.endingSlides.length > 1) {
                const answers = T.player_answers || [];
                const skip = new Set();
                for (const entry of endingDefs) {
                    let parsed = [];
                    try { parsed = JSON.parse(entry.endingSlidesJson || "[]"); } catch (err) { parsed = []; }
                    const groups = new Map();
                    for (const s of parsed) {
                        const k = s?.slideGroup || "main";
                        if (!groups.has(k)) groups.set(k, []);
                        groups.get(k).push(s);
                    }
                    for (const [k, list] of groups) {
                        if (!String(k).startsWith("extra")) continue;
                        const ok = list.some((s) => matchesPrimaryCondition(s, quickstats, out) && checkExtraConditions(s, answers));
                        if (!ok) list.forEach((s) => skip.add((s.title || "") + "||" + (s.content || "")));
                    }
                }
                T.endingSlides = T.endingSlides.filter((s, i) => i === 0 || !skip.has((s.title || "") + "||" + (s.content || "")));
            }
        } catch (err) { console.warn("extra-slide filter skipped", err); }

// append the fictional "rest of the country" midterm scorecard, if we have a real popular-vote margin to scale it from
        try {
            if (pv && Array.isArray(campaignTrail_temp.endingSlides)) {
                campaignTrail_temp.endingSlides.push(buildMidtermScorecard(pv.margin));
            }
        } catch (err) { console.warn("midterm scorecard skipped", err); }

        return html;
    };
})();


$(`<style>

#game_window:has(.inner_window_question) .inner_window_sign_display {
    padding: .35em .5em;
}

#game_window:has(.inner_window_question) #progress_bar {
    margin: .1em auto .45em;
    flex-shrink: 0;
}

#game_window:has(.inner_window_question) #campaign_sign {
    background-image: url("https://file.garden/aNtjn2887DiA_8HP/Abdul_Campaign_Sign_Wide_1920x866%20(3).webp");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    background-color: #f7f9fc;
    border: 0;
    width: 100%;
    height: auto;
    aspect-ratio: 1920 / 866;
    margin: 0 auto;
    box-sizing: border-box;
    overflow: hidden;
    flex-shrink: 0;
}

#game_window:has(.inner_window_question) #campaign_sign p,
#game_window:has(.inner_window_question) #campaign_sign h3 {
    color: transparent !important;
    text-shadow: none !important;
    font-size: 0 !important;
    line-height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
}
</style>`).appendTo("head");

campaignTrail_temp.candidate_last_name = "El-Sayed";
campaignTrail_temp.running_mate_last_name = "For Senate";
campaignTrail_temp.candidate_image_url = "https://file.garden/aNtjn2887DiA_8HP/abdul-2.jpg";
campaignTrail_temp.running_mate_image_url = "https://file.garden/aNtjn2887DiA_8HP/vote-abdul.jpg"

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
    // reuse the player's existing audio element so the on-screen controls work for ending songs too
    audioInstance = document.getElementById("audio");
    if (!audioInstance) {
      audioInstance = document.createElement("audio");
      audioInstance.id = "audio";
      document.body.appendChild(audioInstance);
    }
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
    activePlaylist.playNext();
    playSongAtIndex();
  });

  prevBtn.addEventListener("click", () => {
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
function getStevensMood() {
  const ans = new Set((campaignTrail_temp.player_answers || []).map(Number));
  if (ans.has(15985) || ans.has(15989)) {
    return { label: "N/A", detail: "You lost the primary to Stevens. There's no relationship left to track \u2014 she's the nominee now!" };
  }
  if (ans.has(16199) || ans.has(16201) || ans.has(16203)) {
    return { label: "Gone", detail: "Two days before the election, Stevens endorsed Mike Rogers. Whatever goodwill existed, it's over now." };
  }
  const weights = {
    15980: 1, 15983: 0, 15985: -2, 15989: 0,
    16006: 1, 16008: 0, 16010: -1, 16012: 0,
    16174: 1, 16176: -2, 16178: 0,
    170021: 2, 170022: -2
  };
  let score = 0, touched = false;
  for (const pk in weights) {
    if (ans.has(Number(pk))) { score += weights[pk]; touched = true; }
  }
  if (!touched) return { label: "Unknown", detail: "You haven't had a moment with Stevens yet. Too early to say how she feels about you..." };
  if (score >= 4) return { label: "Delighted", detail: "Stevens has been publicly warm toward you, crediting you for reaching out and keeping your word." };
  if (score >= 1) return { label: "Content", detail: "Stevens seems satisfied with how you've handled things between you, even if she hasn't said much publicly." };
  if (score >= -1) return { label: "Neutral", detail: "Stevens hasn't said much about you. The relationship is... fine, I guess." };
  if (score >= -4) return { label: "Dissatisfied", detail: "Stevens and her allies have grumbled about your approach in private conversations with reporters." };
  return { label: "Furious", detail: "Stevens is reportedly livid, and her team isn't bothering to hide it from the press anymore. Gulp..." };
}

function setupStevensWatch() {
  if (document.getElementById("stevens_watch_btn")) return;
  const btn = document.createElement("button");
  btn.id = "stevens_watch_btn";
  btn.textContent = "Stevens Watch";
  Object.assign(btn.style, {
    position: "fixed", bottom: "16px", right: "16px", zIndex: "9999",
    padding: "8px 14px", background: "#00287E", color: "#fff",
    border: "1px solid #86473F", borderRadius: "6px", cursor: "pointer",
    fontFamily: "sans-serif", fontSize: "13px"
  });
  btn.addEventListener("click", () => {
    const mood = getStevensMood();
    let modal = document.getElementById("stevens_watch_modal");
    if (modal) modal.remove();
    modal = document.createElement("div");
    modal.id = "stevens_watch_modal";
    Object.assign(modal.style, {
      position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
      background: "#00205b", color: "#fff", border: "2px solid #86473F", borderRadius: "8px",
      padding: "16px", width: "280px", zIndex: "10000", fontFamily: "sans-serif"
    });
    modal.innerHTML =
      '<h3 style="margin:0 0 8px;">Haley Stevens</h3>' +
      '<p style="margin:0 0 6px;"><b>Current mood: </b>' + mood.label + '</p>' +
      '<p style="font-size:12px;line-height:1.4;">' + mood.detail + '</p>' +
      '<button id="stevens_watch_close" style="margin-top:8px;padding:4px 10px;cursor:pointer;">Close</button>';
    document.body.appendChild(modal);
    document.getElementById("stevens_watch_close").addEventListener("click", () => modal.remove());
  });
  document.body.appendChild(btn);
}
setupStevensWatch();

function getDebateStanding() {
  const ans = new Set((campaignTrail_temp.player_answers || []).map(Number));

  if (ans.has(15985) || ans.has(15989)) {
    return {
      overall: "N/A",
      detail: "You lost the primary, you never even made it to the general election debate stage!",
      d1: "Did not qualify",
      d2: "Did not qualify",
      d3: "Did not qualify"
    };
  }

  let total = 0;
  let debatesHeld = 0;

  // Debate 1: FOX 2 Solo Town Hall (Q 16157)
  let d1 = "Not held yet";
  if (ans.has(16158)) { d1 = "A — Strong solo showcase"; total += 2; debatesHeld++; }
  else if (ans.has(16161)) { d1 = "B+ — Viral empty-chair stunt"; total += 1; debatesHeld++; }
  else if (ans.has(16160)) { d1 = "D — Skipped free airtime"; total -= 2; debatesHeld++; }

  // Debate 2: Grand Rapids (Q 16112 & Q 16121)
  let d2 = "Not held yet";
  if (ans.has(16113) || ans.has(16114) || ans.has(16117) || ans.has(16119)) {
    let s2 = 0;
    if (ans.has(16113)) s2 += 2;
    else if (ans.has(16114)) s2 += 1;
    else if (ans.has(16119)) s2 -= 1;
    else if (ans.has(16117)) s2 -= 2;

    if (ans.has(16122)) s2 += 2;
    else if (ans.has(16126)) s2 += 1;
    else if (ans.has(16124)) s2 -= 1;
    else if (ans.has(16128)) s2 -= 2;

    total += s2;
    debatesHeld++;
    if (s2 >= 3) d2 = "A — Dominated on cost of living";
    else if (s2 >= 1) d2 = "B — Solid exchanges";
    else if (s2 >= -1) d2 = "C — Mixed night";
    else d2 = "D — Put on the defensive!";
  }

  // Debate 3: Final Debate (Q 16164, Q 16173, Q 16180)
  let d3 = "Not held yet";
  if (ans.has(16165) || ans.has(16167) || ans.has(16169) || ans.has(16171)) {
    let s3 = 0;
    if (ans.has(16165)) s3 += 2;
    else if (ans.has(16167)) s3 += 1;
    else if (ans.has(16171)) s3 -= 2;

    if (ans.has(16174)) s3 += 2;
    else if (ans.has(16176)) s3 -= 2;

    if (ans.has(16181)) s3 += 2;
    else if (ans.has(16185) || ans.has(16183)) s3 += 1;
    else if (ans.has(16187)) s3 -= 1;

    total += s3;
    debatesHeld++;
    if (s3 >= 5) d3 = "A+ — Knockout closing performance";
    else if (s3 >= 2) d3 = "B+ — Held strong under fire";
    else if (s3 >= 0) d3 = "C — Survived the attacks...";
    else d3 = "D — Hurt by clearance & primary fights...";
  }

  if (debatesHeld === 0) {
    return {
      overall: "Pending",
      detail: "No debates have taken place yet. Prep your talking points before FOX 2!",
      d1, d2, d3
    };
  }

  let overall = "Mixed";
  let detail = "Pundits see the debate series as roughly even so far, with both sides landing fierce hits.";
  if (total >= 7) {
    overall = "Commanding Lead";
    detail = "Observers agree you've clearly won the debate cycle, putting Mike Rogers on the back foot across Michigan...";
  } else if (total >= 3) {
    overall = "Ahead";
    detail = "You've had the upper hand on stage, scoring key points on affordability and healthcare, somewhat of a Dean Withers.";
  } else if (total <= -3) {
    overall = "Struggling";
    detail = "Rough debate nights have given Rogers plenty of soundbites for his closing ad blitz...oof.";
  }

  return { overall, detail, d1, d2, d3 };
}

function setupDebateWatch() {
  if (document.getElementById("debate_watch_btn")) return;
  const btn = document.createElement("button");
  btn.id = "debate_watch_btn";
  btn.textContent = "Debate Review";
  Object.assign(btn.style, {
    position: "fixed", bottom: "16px", right: "136px", zIndex: "9999",
    padding: "8px 14px", background: "#00287E", color: "#fff",
    border: "1px solid #86473F", borderRadius: "6px", cursor: "pointer",
    fontFamily: "sans-serif", fontSize: "13px"
  });
  btn.addEventListener("click", () => {
    const existingStevens = document.getElementById("stevens_watch_modal");
    if (existingStevens) existingStevens.remove();

    const st = getDebateStanding();
    let modal = document.getElementById("debate_watch_modal");
    if (modal) modal.remove();
    modal = document.createElement("div");
    modal.id = "debate_watch_modal";
    Object.assign(modal.style, {
      position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
      background: "#00205b", color: "#fff", border: "2px solid #86473F", borderRadius: "8px",
      padding: "16px", width: "310px", zIndex: "10000", fontFamily: "sans-serif"
    });
    modal.innerHTML =
      '<h3 style="margin:0 0 8px;">2026 Senate Debates</h3>' +
      '<p style="margin:0 0 6px;"><b>Overall standing: </b>' + st.overall + '</p>' +
      '<p style="font-size:12px;line-height:1.4;margin:0 0 8px;">' + st.detail + '</p>' +
      '<ul style="font-size:12px;line-height:1.5;padding-left:18px;margin:0 0 10px;">' +
        '<li><b>FOX 2:</b> ' + st.d1 + '</li>' +
        '<li><b>Grand Rapids:</b> ' + st.d2 + '</li>' +
        '<li><b>Final Debate:</b> ' + st.d3 + '</li>' +
      '</ul>' +
      '<button id="debate_watch_close" style="padding:4px 10px;cursor:pointer;">Close</button>';
    document.body.appendChild(modal);
    document.getElementById("debate_watch_close").addEventListener("click", () => modal.remove());
  });
  document.body.appendChild(btn);
}
setupDebateWatch();


(function () {
    const baseEndingPicker = endingPicker;

})();

(function () {
    const originalElectionNight = electionNight;

    electionNight = function (type = 'general', timestep = 10, states = []) {
        if (type !== 'general' || !campaignTrail_temp.final_state_results?.length) return originalElectionNight.apply(this, arguments);
        clearTimeout(window.results_timeout);
        const electionPlaylist = new Playlist();
        const electionSong = new Song(
          "The Man",
          "The Killers",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBY0XqxGUp8nI6c5LgtHJS6wfWIg8wL1hl8SpHJHyp6g&s=10",
          "https://www.image2url.com/r2/default/audio/1797206437676-e97ae10d-4b9e-4c3e-9918-1d0a4d9f537b.mp3"
        );
        electionPlaylist.addSong(electionSong);
        changePlaylist(electionPlaylist);

        const sortedCands = getSortedCands().map(c => {
            const fields = campaignTrail_temp.candidate_json.find(r => Number(r.pk) === Number(c.candidate))?.fields;
            return fields ? { ...c, last_name: fields.last_name, color: fields.color_hex } : c;
        });
        const stateMap = mapPkToFields(campaignTrail_temp.states_json);
        const election = PROPS.ELECTIONS.get(String(campaignTrail_temp.election_id));
        const defaultColor = PROPS.PARAMS.default_map_color_hex;
        const opacity = campaignTrail_temp.stateOpacity ?? 1;
        const results = campaignTrail_temp.final_state_results;
        const totalVotes = results.reduce((sum, county) => sum + county.result.reduce((n, r) => n + Number(r.votes), 0), 0);
        const largestCounty = Math.max(1, ...campaignTrail_temp.states_json.map(s => s.fields.popular_votes));
        const counties = results.map(county => {
            const state = stateMap.get(String(county.state));
            const votes = county.result.slice().sort((a, b) => b.votes - a.votes);
            const total = votes.reduce((n, r) => n + Number(r.votes), 0);
            const margin = total ? (votes[0].votes - (votes[1]?.votes || 0)) / total : 0;
            const close = state.poll_closing_time - 120 + (["Gogebic", "Iron", "Dickinson", "Menominee"].includes(state.name) ? 60 : 0);
            const call = close + Math.max(3, Math.round(8 + 150 * Math.exp(-12 * margin) + Math.random() * 12));
            const finish = Math.max(call + 12, close + Math.round(45 + 190 * Math.sqrt(total / largestCounty) + Math.random() * 70));
            const bias = Math.random();
            const favored = bias < 0.35 ? votes[1]?.candidate : votes[0]?.candidate;
            county.result_time = finish + 120;
            return { state, votes, total, close, call, finish, favored, strength: bias < 0.65 ? 0.2 + Math.random() * 0.65 : 0.05, progress: 0, stall: 0, snapshot: [], counted: 0, called: false };
        });
        campaignTrail_temp.final_overall_results = sortedCands.map(c => ({ candidate: c.candidate, electoral_votes: 0, popular_votes: 0 }));
        let time = -15;
        let tickRate = 600;
        let isPaused = false;
        let started = false;
        let finished = false;
        let leaving = false;
        let winnerDeclared = false;
        let popupOpen = true;
        let activeCounty = null;
        const initialStyles = Object.fromEntries(counties.map(c => [c.state.abbr, { fill: defaultColor, "fill-opacity": opacity }]));

        $("#game_window").html(`
            <div class="game_header">${window.corrr}</div>
            <div id="main_content_area">
                <div id="map_container"></div>
                <div id="menu_container">
                    <div id="overall_result_container"><div id="overall_result">
                        <h3>TOTAL PERCENTAGE</h3><ul id="top_bar_list">${sortedCands.map(c => `<li><span style="color:${c.color};background-color:${c.color}">--</span> ${c.last_name}: 0.0% (0 counties)</li>`).join('')}</ul>
                        <p id="progress_text">7:45 PM ET<br>0% reporting<br>0 of ${counties.length} counties called</p>
                    </div></div>
                    <div id="state_result_container"><div id="state_result">
                        <h3>COUNTY RESULTS</h3><p>Hover or click a county to view live returns.</p>
                    </div></div>
                </div>
            </div>
            <div id="map_footer"><div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button id="pause_play_btn" disabled>PAUSE</button>
                <label for="speed_selector">Speed:</label><select id="speed_selector">
                    <option value="1000">Very Slow</option><option value="800">Slow</option><option value="600" selected>Default</option><option value="400">Fast</option><option value="300">Very Fast</option><option value="0">Instant</option>
                </select><button id="final_result_button">Final Results</button>
            </div></div>
            <style>
                #menu_container:has(#top_bar_list) {
                    display: flex;
                    flex-direction: column;
                    gap: .75em;
                    box-sizing: border-box;
                }
                #menu_container:has(#top_bar_list) #overall_result_container,
                #menu_container:has(#top_bar_list) #state_result_container {
                    flex: 1 1 0;
                    min-height: 0;
                    height: auto;
                }
                #menu_container:has(#top_bar_list) #overall_result,
                #menu_container:has(#top_bar_list) #state_result {
                    height: 100%;
                    box-sizing: border-box;
                    margin: 0;
                    overflow: auto;
                    scrollbar-color: #aebfda #f7f9fc;
                    line-height: 1.25;
                }
                #menu_container:has(#top_bar_list) h3 {
                    margin-bottom: .35em;
                }
                #menu_container:has(#top_bar_list) #top_bar_list {
                    font-size: .85em;
                    margin: .35em 0;
                    padding: 0 .45em;
                }
                #menu_container:has(#top_bar_list) #top_bar_list li {
                    margin: .3em 0;
                    line-height: 1.25;
                }
                #menu_container:has(#top_bar_list) #progress_text {
                    font-size: .9em;
                    line-height: 1.25;
                    margin: .5em .25em;
                }
                #menu_container:has(#top_bar_list) #state_result p {
                    font-size: .9em;
                    line-height: 1.25;
                    margin: .25em;
                }
                #menu_container:has(#top_bar_list) #state_result table {
                    border-spacing: 1px;
                    font-size: .85em !important;
                }
                #menu_container:has(#top_bar_list) #state_result td {
                    padding: 1px 2px;
                    overflow-wrap: anywhere;
                }
            </style>
            <div class="overlay" id="election_night_overlay"></div>
            <div class="overlay_window" id="election_night_window">
                <div class="overlay_window_content" id="election_night_content"><h3>Advisor Feedback</h3><img src="${election.advisor_url}" width="208" height="128"/><p>${campaignTrail_temp.ElectionPopup}</p></div>
                <div class="overlay_buttons" id="election_night_buttons"><button id="ok_button">OK</button></div>
            </div>`);

        const hoverHandler = (event, data) => {
            activeCounty = counties.find(c => c.state.abbr === data.name);
            updateStateSidebar();
        };
        $("#map_container").usmap({ stateStyles: { fill: "transparent" }, stateHoverStyles: { fill: "transparent" }, stateSpecificStyles: initialStyles, stateSpecificHoverStyles: initialStyles, click: hoverHandler, mouseover: hoverHandler });

        function formatClock(t) {
            const minutes = ((20 * 60 + t) % 1440 + 1440) % 1440;
            const hour = Math.floor(minutes / 60);
            return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'} ET`;
        }

        function calculateStateSnapshot(c) {
            const raw = Math.max(0, Math.min(1, (time - c.close) / (c.finish - c.close)));
            if (raw >= 1) c.progress = 1;
            else if (c.stall > 0) c.stall--;
            else if (raw > 0 && Math.random() < 0.12) c.stall = 2 + Math.floor(Math.random() * 5);
            else c.progress = Math.max(c.progress, raw);
            c.snapshot = c.votes.map(r => ({ candidate: r.candidate, votes: c.progress === 1 ? Number(r.votes) : Math.floor(r.votes * Math.pow(c.progress, r.candidate === c.favored ? 1 - c.strength : 1 + c.strength * 0.4)) })).sort((a, b) => b.votes - a.votes);
            c.counted = c.snapshot.reduce((n, r) => n + r.votes, 0);
            c.called = time >= c.call;
        }

        function updateStateSidebar() {
            if (!activeCounty) return;
            const c = activeCounty;
            let html = `<h3>${c.state.name} County</h3>`;
            if (time < c.close) html += `<p>Polls close in ${c.close - time} minutes.</p>`;
            else {
                const pct = c.total ? Math.floor(c.counted / c.total * 100) : 100;
                html += `<p>${pct}% reporting<br>${c.called && c.votes[0].votes > (c.votes[1]?.votes || 0) ? 'Projected winner: ' + sortedCands.find(r => r.candidate === c.votes[0].candidate)?.last_name : c.progress === 1 ? 'Final returns' : 'Counting...'}</p>`;
                html += '<table style="width:100%;font-size:0.9em;">';
                c.snapshot.forEach(r => {
                    const cand = sortedCands.find(x => x.candidate === r.candidate);
                    if (cand) html += `<tr><td><span style="color:${cand.color};background:${cand.color}">--</span> ${cand.last_name}</td><td style="text-align:right;">${formatNumbers(r.votes)}</td><td style="text-align:right;">${c.counted ? (100 * r.votes / c.counted).toFixed(1) : '0.0'}%</td></tr>`;
                });
                html += '</table>';
                if (c.snapshot.length > 1 && c.counted) html += `<p>Lead: ${formatNumbers(c.snapshot[0].votes - c.snapshot[1].votes)} votes</p>`;
            }
            $("#state_result").html(html);
        }

        function finalResListener() {
            if (leaving) return;
            leaving = true;
            clearTimeout(window.results_timeout);
            $("#election_night_overlay, #election_night_window").remove();
            $("#map_footer").html('<i>Processing results...</i>');
            handleFinalResults(10000);
            m();
        }

        function loop() {
            if (isPaused || popupOpen || finished || leaving || !$("#top_bar_list").length) return;
            clearTimeout(window.results_timeout);
            if (tickRate === 0) time = Math.max(...counties.map(c => c.finish));
            const currentPVs = Object.fromEntries(sortedCands.map(c => [c.candidate, 0]));
            const currentCounties = Object.fromEntries(sortedCands.map(c => [c.candidate, 0]));
            let counted = 0, called = 0;
            const styles = {};
            counties.forEach(c => {
                calculateStateSnapshot(c);
                counted += c.counted;
                c.snapshot.forEach(r => { if (r.candidate in currentPVs) currentPVs[r.candidate] += r.votes; });
                const winner = c.votes[0];
                const hasWinner = winner && winner.votes > (c.votes[1]?.votes || 0);
                if (c.called) {
                    called++;
                    if (hasWinner && winner.candidate in currentCounties) currentCounties[winner.candidate]++;
                }
                const leader = c.called && hasWinner ? winner : c.snapshot[0];
                const cand = leader && (c.called ? hasWinner : leader.votes > 0 && leader.votes > (c.snapshot[1]?.votes || 0)) ? sortedCands.find(r => r.candidate === leader.candidate) : null;
                const margin = c.counted && c.snapshot.length > 1 ? (c.snapshot[0].votes - c.snapshot[1].votes) / c.counted : 0;
                styles[c.state.abbr] = { fill: cand ? cand.color : defaultColor, "fill-opacity": cand && !c.called ? Math.min(opacity, 0.35 + margin * 3) : opacity };
            });
            $("#top_bar_list").html(sortedCands.map(c => `<li><span style="color:${c.color};background-color:${c.color}">--</span> ${c.last_name}: ${counted ? (100 * currentPVs[c.candidate] / counted).toFixed(1) : '0.0'}% (${currentCounties[c.candidate]} counties)</li>`).join(''));
            $("#progress_text").html(`<strong>${formatClock(time)}</strong><br>${totalVotes ? Math.floor(100 * counted / totalVotes) : 100}% reporting<br>${called} of ${counties.length} counties called`);
            updateUsMapStyles({ stateSpecificStyles: styles, stateSpecificHoverStyles: styles });
            updateStateSidebar();
            const complete = counties.every(c => c.progress === 1);
            const ranked = sortedCands.map(c => ({candidate: c.candidate, popular_votes: currentPVs[c.candidate]})).sort((a, b) => b.popular_votes - a.popular_votes);
            if (!winnerDeclared && ranked.length > 1 && ranked[0].popular_votes - ranked[1].popular_votes > totalVotes - counted) {
                winnerDeclared = true;
                if (tickRate !== 0) {
                    popupOpen = true;
                    $("#pause_play_btn").prop('disabled', true);
                    showOutcomePopup(campaignTrail_temp.election_id, ranked);
                    $("#ok_button").click(() => {
                        $("#election_night_overlay, #election_night_window").remove();
                        popupOpen = false;
                        $("#pause_play_btn").prop('disabled', false);
                        loop();
                    });
                    $("#overlay_result_button").click(finalResListener);
                    return;
                }
            }
            if (complete) {
                finished = true;
                $("#pause_play_btn").text('COMPLETE').prop('disabled', true);
                handleFinalResults(10000);
            } else {
                window.results_timeout = setTimeout(() => { time += 3; loop(); }, tickRate);
            }
        }

        $("#ok_button").click(() => {
            $("#election_night_overlay, #election_night_window").remove();
            popupOpen = false;
            started = true;
            $("#pause_play_btn").prop('disabled', false);
            loop();
        });
        $("#pause_play_btn").click(function () {
            if (!started || popupOpen || finished) return;
            isPaused = !isPaused;
            clearTimeout(window.results_timeout);
            $(this).text(isPaused ? 'PLAY' : 'PAUSE');
            if (!isPaused) loop();
        });
        $("#speed_selector").change(function () {
            tickRate = Number($(this).val());
            if (started && !isPaused && !popupOpen && !finished) loop();
        });
        $("#final_result_button").click(finalResListener);
    };
})();

(function () {
  const VISUALIZATION_MODES = {
    SOLID: 'solid', MARGINS: 'margins', VOTE_SHARE: 'vote_share',
    CANDIDATE_STRENGTH: 'candidate_strength', COMPETITIVENESS: 'competitiveness',
    TURNOUT_CHANGE: 'turnout_change',
    ISSUE_STANCE: 'issue_stance', ISSUE_WEIGHT: 'issue_weight',
    CANDIDATE_ISSUE_ALIGNMENT: 'candidate_issue_alignment', COALITION_BUILDER: 'coalition_builder',
    CANDIDATE_COMBINER: 'candidate_combiner'
  };

  let currentMode = VISUALIZATION_MODES.SOLID, selectedCandidateIndex = 0, candidatePerformanceMode = 'absolute';
  let styleCache = {}, isInitialized = false, candidateMaxPercentages = {};
  let selectedIssueIndex = 0, selectedAlignmentCandidateIndex = 0, alignmentComparisonMode = 'single';
  let selectedComparisonCandidates = [0, 1, 2, 3], coalitionCandidateIndex = 0, coalitionVoteShare = 0.5;
  let coalitionMode = 'solid', coalitionResults = {}, candidates = [], coalitionTargetState = 'Statewide', coalitionStateOverrides = {};
  let combinedCandidateIndex1 = 0, combinedCandidateIndex2 = 2, combinedCandidateIndex3 = -1, combinerResults = {};
  let showAverageIssueStance = false, legendPosition = null, legendMoved = false;

  const colorCache = {}, stateUpdateQueue = [];
  let animationFrameRequested = false;

  const dragState = { isDragging: false, currentElement: null, startX: 0, startY: 0, startLeft: 0, startTop: 0 };

  function cr(tag, props = {}, style = {}, children = []) {
    const el = document.createElement(tag);
    Object.assign(el, props);
    Object.assign(el.style, style);
    children.forEach(c => {
      if (c != null) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }

  function makeLegendTable(items, extraRowCallback = null) {
    const table = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    items.forEach(item => {
      const tr = table.insertRow();
      const colorCell = tr.insertCell();
      Object.assign(colorCell.style, { width: '14px', height: '12px', backgroundColor: item.color, border: '1px solid #ddd' });
      const labelCell = tr.insertCell();
      labelCell.innerHTML = item.label;
      Object.assign(labelCell.style, { paddingLeft: '6px', fontSize: '10px' });
      if (extraRowCallback) extraRowCallback(tr, item);
    });
    return table;
  }

  function makeDraggable(element, handle = null) {
    const dragHandle = handle || element;
    dragHandle.style.cursor = 'move';
    if (!handle) element.style.borderTop = '3px solid #007acc';
    else {
      handle.style.background = 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)';
      handle.style.borderBottom = '1px solid #ccc';
    }

    const drag = (e) => {
      if (!dragState.isDragging || dragState.currentElement !== element) return;
      e.preventDefault();
      const deltaX = e.clientX - dragState.startX;
      const deltaY = e.clientY - dragState.startY;
      const newLeft = Math.max(0, Math.min(dragState.startLeft + deltaX, window.innerWidth - element.offsetWidth));
      const newTop = Math.max(0, Math.min(dragState.startTop + deltaY, window.innerHeight - element.offsetHeight));
      element.style.left = newLeft + 'px';
      element.style.top = newTop + 'px';
    };

    const stopDrag = (e) => {
      if (!dragState.isDragging || dragState.currentElement !== element) return;
      dragState.isDragging = false;
      dragState.currentElement = null;
      element.style.zIndex = '1000';
      element.style.opacity = '1';
      document.removeEventListener('mousemove', drag);
      document.removeEventListener('mouseup', stopDrag);
      document.body.style.userSelect = '';

      if (['map_legend', 'map_controls'].includes(element.id)) {
        const rect = element.getBoundingClientRect();
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        if (element.id === 'map_legend') {
          legendPosition = { left: rect.left, top: rect.top + scrollTop };
          legendMoved = true;
        }
      }
    };

    const startDrag = (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragState.isDragging = true;
      dragState.currentElement = element;
      const rect = element.getBoundingClientRect();
      dragState.startX = e.clientX;
      dragState.startY = e.clientY;
      dragState.startLeft = rect.left;
      dragState.startTop = rect.top;

      Object.assign(element.style, {
        position: 'absolute', left: rect.left + 'px', top: rect.top + 'px',
        right: 'auto', bottom: 'auto', zIndex: '10001', opacity: '0.9'
      });

      document.addEventListener('mousemove', drag);
      document.addEventListener('mouseup', stopDrag);
      document.body.style.userSelect = 'none';
    };

    dragHandle.addEventListener('mousedown', startDrag);
    dragHandle.addEventListener('touchstart', e => startDrag(new MouseEvent('mousedown', { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY })));
    document.addEventListener('touchmove', e => dragState.isDragging && dragState.currentElement === element && drag(new MouseEvent('mousemove', { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY })) && e.preventDefault(), { passive: false });
    document.addEventListener('touchend', e => dragState.isDragging && dragState.currentElement === element && stopDrag(new MouseEvent('mouseup', {})));
  }

  function getActiveCandidates() {
    if (candidates.length) return candidates;
    const res = campaignTrail_temp.final_overall_results || [];
    candidates = res.map(r => campaignTrail_temp.candidate_json.find(c => c.pk === r.candidate)).filter(Boolean);
    return candidates;
  }

  function hexToRgb(hex) {
    const norm = hex.replace(/^#/, '');
    if (colorCache[norm]?.rgb) return colorCache[norm].rgb;
    const num = parseInt(norm, 16);
    const rgb = [(num >> 16) & 0xff, (num >> 8) & 0xff, num & 0xff];
    colorCache[norm] = { rgb };
    return rgb;
  }

  function rgbToHex(r, g, b) {
    r = Math.max(0, Math.min(255, Math.round(r)));
    g = Math.max(0, Math.min(255, Math.round(g)));
    b = Math.max(0, Math.min(255, Math.round(b)));
    const key = `${r},${g},${b}`;
    if (colorCache[key]?.hex) return colorCache[key].hex;
    const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    colorCache[key] = { hex };
    return hex;
  }

  function interpolateColor(c1, c2, factor = 0.5) {
    if (factor <= 0) return c1;
    if (factor >= 1) return c2;
    return c1.map((v, i) => Math.round(v + factor * (c2[i] - v)));
  }

  function darkenColor(color, amount = 30) {
    const key = `dark_${color}_${amount}`;
    if (colorCache[key]) return colorCache[key];
    return colorCache[key] = rgbToHex(...hexToRgb(color).map(v => Math.max(0, v - amount)));
  }

  function blendMarginColor(baseColor, margin) {
    const key = `margin_${baseColor}_${(margin * 1000 | 0)}`;
    if (colorCache[key]) return colorCache[key];
    let factor = margin < 0.01 ? 0.15 :
      margin < 0.05 ? 0.15 + (margin - 0.01) * 8 :
        margin < 0.10 ? 0.47 + (margin - 0.05) * 5 :
          margin < 0.15 ? 0.72 + (margin - 0.10) * 3 :
            0.87 + Math.min((margin - 0.15) * 1.3, 0.13);
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], hexToRgb(baseColor), factor));
  }

  function blendPerformanceColor(baseColor, percent, data) {
    const key = `perf_${baseColor}_${percent.toFixed(4)}_${data.max.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];

    const baseRGB = hexToRgb(baseColor);
    let targetRGB, intensity;

    if (data.max <= 0.15) {
      const norm = percent / Math.max(data.max, 0.001);
      if (norm > 0.85) { targetRGB = baseRGB; intensity = 0.9; }
      else if (norm > 0.70) { targetRGB = baseRGB.map(c => Math.min(255, c + 15)); intensity = 0.75; }
      else if (norm > 0.55) { targetRGB = baseRGB.map(c => Math.min(255, c + 35)); intensity = 0.60; }
      else if (norm > 0.40) { targetRGB = baseRGB.map(c => Math.min(255, c + 60)); intensity = 0.45; }
      else if (norm > 0.25) { targetRGB = baseRGB.map(c => Math.min(255, c + 90)); intensity = 0.35; }
      else if (norm > 0.10) { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.25; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 150)); intensity = 0.18; }
    } else if (data.max > 0.75 && data.max - data.p90 > 0.15) {
      if (percent > data.p90) { targetRGB = baseRGB; intensity = 0.95; }
      else if (percent > data.avg) { targetRGB = baseRGB.map(c => Math.min(255, c + 30)); intensity = 0.6 + ((percent - data.avg) / (data.p90 - data.avg || 1) * 0.3); }
      else if (percent > data.p10) { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.3 + ((percent - data.p10) / (data.avg - data.p10 || 1) * 0.25); }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.2 + (data.p10 > 0 ? (percent / data.p10) * 0.15 : 0); }
    } else if (data.max > 0.40) {
      const norm = Math.min(1, percent / data.max);
      if (norm > 0.8) { targetRGB = baseRGB; intensity = 0.85 + (norm - 0.8) * 0.75; }
      else if (norm > 0.6) { targetRGB = baseRGB.map(c => Math.min(255, c + 20)); intensity = 0.7 + (norm - 0.6) * 0.75; }
      else if (norm > 0.4) { targetRGB = baseRGB.map(c => Math.min(255, c + 50)); intensity = 0.5 + (norm - 0.4) * 1.0; }
      else if (norm > 0.2) { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.3 + (norm - 0.2) * 1.0; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 110)); intensity = 0.2 + norm * 0.5; }
    } else if (data.max > 0.15) {
      const exp = Math.pow(percent / data.max, 0.7);
      if (exp > 0.7) { targetRGB = baseRGB.map(c => Math.min(255, c + 10)); intensity = 0.7 + (exp - 0.7) * 0.8; }
      else if (exp > 0.4) { targetRGB = baseRGB.map(c => Math.min(255, c + 40)); intensity = 0.45 + (exp - 0.4) * 0.8; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.25 + exp * 0.5; }
    }
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], targetRGB, intensity));
  }

  function blendRelativePerformanceColor(baseColor, relPct, avg) {
    const key = `rel_perf_${baseColor}_${relPct.toFixed(4)}_${avg.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];
    const baseRGB = hexToRgb(baseColor);
    let targetRGB, intensity;

    if (avg < 0.10) {
      const ratio = avg > 0 ? (relPct + avg) / avg : 1;
      if (ratio > 2.0) { targetRGB = baseRGB.map(c => Math.max(0, c - 30)); intensity = 0.95; }
      else if (ratio > 1.5) { targetRGB = baseRGB.map(c => Math.max(0, c - 20)); intensity = 0.85; }
      else if (ratio > 1.2) { targetRGB = baseRGB; intensity = 0.75; }
      else if (ratio > 0.8) { targetRGB = baseRGB.map(c => Math.min(255, c + 30)); intensity = 0.60; }
      else if (ratio > 0.5) { targetRGB = baseRGB.map(c => Math.min(255, c + 60)); intensity = 0.45; }
      else if (ratio > 0.2) { targetRGB = baseRGB.map(c => Math.min(255, c + 90)); intensity = 0.30; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.20; }
    } else {
      if (relPct > 0.15) { targetRGB = baseRGB.map(c => Math.max(0, c - 30)); intensity = 0.95; }
      else if (relPct > 0.10) { targetRGB = baseRGB.map(c => Math.max(0, c - 20)); intensity = 0.90; }
      else if (relPct > 0.05) { targetRGB = baseRGB.map(c => Math.max(0, c - 10)); intensity = 0.85; }
      else if (relPct > 0.02) { targetRGB = baseRGB; intensity = 0.80; }
      else if (relPct > -0.02) { targetRGB = baseRGB.map(c => Math.min(255, c + 20)); intensity = 0.65; }
      else if (relPct > -0.05) { targetRGB = baseRGB.map(c => Math.min(255, c + 40)); intensity = 0.50; }
      else if (relPct > -0.10) { targetRGB = baseRGB.map(c => Math.min(255, c + 70)); intensity = 0.35; }
      else if (relPct > -0.15) { targetRGB = baseRGB.map(c => Math.min(255, c + 100)); intensity = 0.25; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 130)); intensity = 0.15; }
    }
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], targetRGB, intensity));
  }

  function getCompetitivenessColor(margin) {
    const m = margin;
    return m < 0.01 ? "#FF0000" : m < 0.025 ? "#FF3300" : m < 0.05 ? "#FF6600" :
      m < 0.075 ? "#FF9900" : m < 0.10 ? "#FFCC00" : m < 0.15 ? "#FFFF00" :
        m < 0.20 ? "#AADD00" : m < 0.30 ? "#55BB00" : "#0000FF";
  }

  function getTurnoutChangeColor(c) {
    return c <= -10 ? "#8B0000" : c <= -7.5 ? "#B22222" : c <= -5 ? "#FF0000" :
      c <= -2.5 ? "#FF6347" : c <= -1 ? "#FFA07A" : c < 1 ? "#F5F5F5" :
        c < 2.5 ? "#90EE90" : c < 5 ? "#3CB371" : c < 7.5 ? "#2E8B57" :
          c < 10 ? "#228B22" : "#006400";
  }

  function getStanceNumber(val) {
    const params = campaignTrail_temp.global_parameter_json?.[0]?.fields;
    if (params) {
      if (val <= params.issue_stance_1_max) return 1;
      if (val <= params.issue_stance_2_max) return 2;
      if (val <= params.issue_stance_3_max) return 3;
      if (val <= params.issue_stance_4_max) return 4;
      if (val <= params.issue_stance_5_max) return 5;
      if (val <= params.issue_stance_6_max) return 6;
      return 7;
    }
    return val <= -0.71 ? 1 : val <= -0.42 ? 2 : val <= -0.13 ? 3 : val <= 0.16 ? 4 : val <= 0.45 ? 5 : val <= 0.74 ? 6 : 7;
  }

  function getIssueStanceColor(val) {
    return ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][getStanceNumber(val) - 1];
  }

  function getIssueWeightRange(idx) {
    const issue = campaignTrail_temp.issues_json?.[idx];
    if (!issue) return null;
    let min = Infinity, max = -Infinity, has = false;
    campaignTrail_temp.state_issue_score_json?.forEach(s => {
      if (s.fields.issue === issue.pk) { min = Math.min(min, s.fields.weight); max = Math.max(max, s.fields.weight); has = true; }
    });
    return has ? { min, max } : null;
  }

  function getIssueWeightColor(weight, idx) {
    const range = getIssueWeightRange(idx);
    if (!range) return "#F8F8FF";
    if (range.min === range.max) return "#C9C9C9";
    return rgbToHex(...interpolateColor([248, 248, 255], [0, 0, 205], Math.max(0, Math.min(1, (weight - range.min) / (range.max - range.min)))));
  }

  function getCandidateIssueAlignment(sScore, cScore) {
    const a = Math.abs(sScore - cScore);
    return a < 0.2 ? "#006400" : a < 0.4 ? "#228B22" : a < 0.6 ? "#32CD32" :
      a < 0.8 ? "#FFD700" : a < 1.0 ? "#FF8C00" : a < 1.2 ? "#FF4500" : "#8B0000";
  }

  function blendVoteShareColor(baseColor, voteShare) {
    const key = `voteshare_${baseColor}_${voteShare.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];
    const [r, g, b] = hexToRgb(baseColor).map(c => c / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b), diff = max - min;
    let h = 0, s = 0, l = (max + min) / 2;
    if (diff !== 0) {
      s = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);
      h = (max === r ? (g - b) / diff + (g < b ? 6 : 0) : max === g ? (b - r) / diff + 2 : (r - g) / diff + 4) / 6;
    }
    const h2r = (p, q, t) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const rgbFn = (h, s, l) => {
      if (s === 0) return [l * 255, l * 255, l * 255];
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
      return [h2r(p, q, h + 1 / 3) * 255, h2r(p, q, h) * 255, h2r(p, q, h - 1 / 3) * 255];
    };
    let nL, nS;
    if (voteShare < 0.10) { nL = 0.97; nS = Math.min(s * 0.15, 0.1); }
    else if (voteShare < 0.20) { nL = 0.95; nS = Math.min(s * 0.25, 0.2); }
    else if (voteShare < 0.30) { nL = 0.92; nS = Math.min(s * 0.4, 0.35); }
    else if (voteShare < 0.40) { nL = 0.88; nS = Math.min(s * 0.6, 0.5); }
    else if (voteShare < 0.50) { nL = 0.82; nS = Math.min(s * 0.8, 0.7); }
    else if (voteShare < 0.60) { nL = 0.72; nS = Math.min(s * 1.0, 0.85); }
    else if (voteShare < 0.70) { nL = 0.60; nS = Math.min(s * 1.1, 0.95); }
    else if (voteShare < 0.80) { nL = 0.48; nS = Math.min(s * 1.15, 1.0); }
    else if (voteShare < 0.90) { nL = 0.35; nS = Math.min(s * 1.2, 1.0); }
    else { nL = 0.25; nS = Math.min(s * 1.25, 1.0); }
    return colorCache[key] = rgbToHex(...rgbFn(h, nS, nL));
  }

  function calculatePercentile(values, p) {
    if (!values?.length) return 0;
    const s = [...values].sort((a, b) => a - b);
    return s[Math.floor(s.length * (p / 100))];
  }

  function getTurnoutChangeData() {
    const out = {};
    campaignTrail_temp.states_json.forEach(state => {
      let v = 0;
      const res = campaignTrail_temp.final_state_results.find(r => r.state === state.pk);
      if (res?.result) res.result.forEach(c => v += c.votes || 0);
      else v = state.fields.popular_votes;
      const orig = campaignTrail_temp.TurnoutSystem?.originalTurnouts?.[state.pk] || state.fields.popular_votes;
      out[state.pk] = orig > 0 ? ((v - orig) / orig) * 100 : 0;
    });
    return out;
  }

  function analyzePerformanceData() {
    candidateMaxPercentages = {};
    getActiveCandidates().forEach(c => {
      candidateMaxPercentages[c.pk] = { max: 0, min: 1, avg: 0, median: 0, counts: 0, percentiles: [], pk: c.pk };
    });
    campaignTrail_temp.final_state_results.forEach(s => {
      if (s.abbr === "DC") return;
      s.result.forEach(r => {
        const d = candidateMaxPercentages[r.candidate];
        if (d) { d.max = Math.max(d.max, r.percent); d.min = Math.min(d.min, r.percent); d.avg += r.percent; d.counts++; d.percentiles.push(r.percent); }
      });
    });
    Object.values(candidateMaxPercentages).forEach(d => {
      if (d.counts > 0) {
        d.avg /= d.counts;
        d.percentiles.sort((a, b) => a - b);
        d.median = d.percentiles[Math.floor(d.percentiles.length / 2)];
        d.p10 = calculatePercentile(d.percentiles, 10);
        d.p90 = calculatePercentile(d.percentiles, 90);
        d.p95 = calculatePercentile(d.percentiles, 95);
      }
    });
  }

  function getPerformanceThresholds(pk) {
    const d = candidateMaxPercentages[pk];
    if (!d || d.counts === 0) return [0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.05];
    let max = d.max, thresholds;
    const dcRes = campaignTrail_temp.final_state_results.find(r => r.abbr === "DC")?.result.find(c => c.candidate === pk);
    if (dcRes && dcRes.percent === max && max > d.p90 * 1.3 && d.p90 > 0.10) max = d.p90 * 1.1;

    if (max <= 0.15) {
      if (max > 0.08) thresholds = [max, max * 0.85, max * 0.7, max * 0.55, max * 0.4, max * 0.25, max * 0.12];
      else if (max > 0.03) thresholds = [max, max * 0.8, max * 0.6, max * 0.4, max * 0.25, max * 0.1];
      else { const inc = max / 5; thresholds = [max, max - inc * 0.8, max - inc * 1.8, max - inc * 2.9, max - inc * 4.1]; }
    } else if (max > 0.50) {
      if (max - d.p90 > 0.20) thresholds = [max, Math.max(d.p90, max * 0.88), Math.max(d.avg + (d.p90 - d.avg) * 0.6, max * 0.75), Math.max(d.avg, max * 0.62), Math.max(d.avg * 0.7, max * 0.45), Math.max(d.p10, max * 0.28), Math.max(d.min, max * 0.15)];
      else thresholds = [max, max * 0.85, max * 0.7, max * 0.55, max * 0.4, max * 0.25, max * 0.12];
    } else if (max > 0.25) thresholds = [max, max * 0.82, max * 0.65, max * 0.48, max * 0.32, max * 0.18, max * 0.08];
    else { const base = Math.pow(max, 1 / 6); thresholds = [max, Math.pow(base, 5), Math.pow(base, 4.2), Math.pow(base, 3.5), Math.pow(base, 2.8), Math.pow(base, 2), Math.pow(base, 1.2)]; }

    thresholds = thresholds.filter(v => v > 0).filter((v, i, a) => i === 0 || v < a[i - 1] * 0.9);
    if (thresholds.length < 4) { const st = max / 4; thresholds = [max, max - st, max - st * 2, max - st * 3].filter(v => v > 0); }
    return thresholds;
  }

  function getCoalitionPerformanceThresholds(d) {
    if (!d || d.max === d.min) return [0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.05];
    const max = Math.max(d.max, 0.01);
    if (max > 0.75 && max - d.p90 > 0.15) return max > d.p90 ? [max, d.p90 + (max - d.p90) * 0.5, d.p90, d.avg + (d.p90 - d.avg) * 0.5, d.avg, d.p10, d.min].filter((v, i, a) => i === 0 || v < a[i - 1] * 0.95) : [max, d.p90, d.avg, d.p10, d.min];
    else if (max > 0.40) return [1, 0.95, 0.9, 0.8, 0.65, 0.5, 0.3].map(s => Math.max(max * s, max - (0.04 * (1 - s) * 10)));
    else if (max > 0.10) return [max, max * 0.8, max * 0.6, max * 0.4, max * 0.25, max * 0.15];
    else if (max > 0.03) return [max, max * 0.75, max * 0.5, max * 0.25, max * 0.1];
    else { const st = max / 4; return [max, max - st, max - st * 2, max - st * 3, 0].filter(v => v > 0); }
  }

  function getTopCandidates(limit = 5) {
    let tot = 0, cands = campaignTrail_temp.final_overall_results.map(r => {
      tot += r.popular_votes;
      return { pk: r.candidate, candidate: campaignTrail_temp.candidate_json.find(c => c.pk === r.candidate), popular_votes: r.popular_votes };
    }).filter(c => c.candidate);
    return cands.sort((a, b) => b.popular_votes - a.popular_votes).slice(0, limit);
  }

  function getEffectiveCandidateIssueScore(candPk, issuePk) {
    const baseObj = campaignTrail_temp.candidate_issue_score_json?.find(
      ci => ci.fields.candidate === candPk && ci.fields.issue === issuePk
    );
    if (!baseObj) return null;

    const gp = campaignTrail_temp.global_parameter_json?.[0]?.fields ?? {};
    const candWeight = gp.candidate_issue_weight ?? 1;
    const rmWeight = gp.running_mate_issue_weight ?? 0;
    const isPlayer = String(candPk) === String(campaignTrail_temp.candidate_id);

    let rmScore = 0;
    let activeRmWeight = 0;
    if (isPlayer) {
      const rmIssue = campaignTrail_temp.running_mate_issue_score_json?.find(
        x => x.fields.issue === issuePk
      );
      if (rmIssue) {
        rmScore = rmIssue.fields.issue_score;
        activeRmWeight = rmWeight;
      }
    }

    let g = 0, b = 0;
    const answers = campaignTrail_temp.player_answers || [];
    if (answers.length > 0 && campaignTrail_temp.answer_score_issue_json) {
      const answersSet = new Set(answers.map(Number));
      for (const answ of campaignTrail_temp.answer_score_issue_json) {
        const f = answ.fields;
        if (f.issue !== issuePk || !answersSet.has(Number(f.answer))) continue;

        let tag = f.tag;
        if (!tag) {
          if (f.candidate != null && f.state == null) tag = 'CANDIDATE';
          else if (f.state != null && f.candidate == null) tag = 'STATE';
          else if (f.candidate == null && f.state == null) tag = 'CANDIDATE';
        }

        if (tag === 'CANDIDATE') {
          const targetCand = f.candidate ?? campaignTrail_temp.candidate_id;
          if (String(targetCand) === String(candPk)) {
            g += f.issue_score * f.issue_importance;
            b += f.issue_importance;
          }
        }
      }
    }

    const denom = candWeight + activeRmWeight + b;
    return denom > 0
      ? (baseObj.fields.issue_score * candWeight + rmScore * activeRmWeight + g) / denom
      : baseObj.fields.issue_score;
  }

  function prepareStyles() {
    if (Object.keys(styleCache).length > 0) return;
    analyzePerformanceData();
    const tChange = getTurnoutChangeData();
    styleCache = { solid: {}, margins: {}, candidate_strength: {}, competitiveness: {}, turnout_change: {}, vote_share: {}, issue_stance: {}, issue_weight: {}, candidate_issue_alignment: {}, coalition_builder: {}, candidate_combiner: {} };
    if (!getActiveCandidates().length) return;

    campaignTrail_temp.final_state_results.forEach(sr => {
      const abbr = sr.abbr, id = sr.state;
      if (sr.result.length) {
        const winId = sr.result[0].candidate, win = getActiveCandidates().find(c => c.pk === winId);
        if (win) {
          const m = sr.result.length >= 2 ? sr.result[0].percent - sr.result[1].percent : 1;
          const mc = blendMarginColor(win.fields.color_hex, m);
          styleCache.solid[abbr] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) };
          styleCache.margins[abbr] = { fill: mc, hoverFill: darkenColor(mc) };
          const cc = getCompetitivenessColor(m);
          styleCache.competitiveness[abbr] = { fill: cc, hoverFill: darkenColor(cc) };
          const tc = getTurnoutChangeColor(tChange[id] || 0);
          styleCache.turnout_change[abbr] = { fill: tc, hoverFill: darkenColor(tc) };
          const vc = blendVoteShareColor(win.fields.color_hex, sr.result[0].percent);
          styleCache.vote_share[abbr] = { fill: vc, hoverFill: darkenColor(vc) };

          if (campaignTrail_temp.issues_json && campaignTrail_temp.state_issue_score_json) {
            styleCache.issue_stance[abbr] = { stanceValues: [] }; styleCache.issue_weight[abbr] = {}; styleCache.candidate_issue_alignment[abbr] = {};
            campaignTrail_temp.issues_json.forEach((iss, iIdx) => {
              const sid = campaignTrail_temp.state_issue_score_json.find(si => si.fields.state === id && si.fields.issue === iss.pk);
              if (sid) {
                const ss = sid.fields.state_issue_score, w = sid.fields.weight, sc = getIssueStanceColor(ss);
                styleCache.issue_stance[abbr][iIdx] = { fill: sc, hoverFill: darkenColor(sc), stanceValue: ss };
                styleCache.issue_stance[abbr].stanceValues.push(ss);
                const wc = getIssueWeightColor(w, iIdx);
                styleCache.issue_weight[abbr][iIdx] = { fill: wc, hoverFill: darkenColor(wc) };
                styleCache.candidate_issue_alignment[abbr][iIdx] = {};
                getActiveCandidates().forEach((cand, cIdx) => {
                  const cScore = getEffectiveCandidateIssueScore(cand.pk, iss.pk);
                  const alignC = cScore != null ? getCandidateIssueAlignment(ss, cScore) : "#C9C9C9";
                  styleCache.candidate_issue_alignment[abbr][iIdx][cIdx] = { fill: alignC, hoverFill: darkenColor(alignC), alignment: cScore != null ? Math.abs(ss - cScore) : 999 };
                });
              }
            });
            if (styleCache.issue_stance[abbr].stanceValues.length) {
              const avg = styleCache.issue_stance[abbr].stanceValues.reduce((a, b) => a + b, 0) / styleCache.issue_stance[abbr].stanceValues.length;
              const ac = getIssueStanceColor(avg);
              styleCache.issue_stance[abbr].average = { fill: ac, hoverFill: darkenColor(ac), stanceValue: avg };
              styleCache.candidate_issue_alignment[abbr].average = {};
              getActiveCandidates().forEach((cand, cIdx) => {
                let t = 0, c = 0;
                campaignTrail_temp.issues_json.forEach(iss => {
                  const cScore = getEffectiveCandidateIssueScore(cand.pk, iss.pk);
                  if (cScore != null) { t += cScore; c++; }
                });
                const cavg = c > 0 ? t / c : 0;
                const alignC = c > 0 ? getCandidateIssueAlignment(avg, cavg) : "#C9C9C9";
                styleCache.candidate_issue_alignment[abbr].average[cIdx] = { fill: alignC, hoverFill: darkenColor(alignC), alignment: c > 0 ? Math.abs(avg - cavg) : 999 };
              });
            }
          }

          styleCache.coalition_builder[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
          styleCache.candidate_strength[abbr] = {};
          const tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
          getActiveCandidates().forEach((cand, idx) => {
            const cr = sr.result.find(r => r.candidate === cand.pk), cd = candidateMaxPercentages[cand.pk];
            const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === cand.pk);
            const nAvg = nr && tot > 0 ? nr.popular_votes / tot : 0;
            if (cr) {
              const pc = blendPerformanceColor(cand.fields.color_hex, cr.percent, cd);
              const rpc = blendRelativePerformanceColor(cand.fields.color_hex, cr.percent - nAvg, nAvg);
              styleCache.candidate_strength[abbr][idx] = { fill: pc, hoverFill: darkenColor(pc), relativeFill: rpc, relativeHoverFill: darkenColor(rpc) };
            } else styleCache.candidate_strength[abbr][idx] = { fill: "#EEEEEE", hoverFill: "#DDDDDD", relativeFill: "#EEEEEE", relativeHoverFill: "#DDDDDD" };
          });
        }
      } else {
        ['solid', 'margins', 'competitiveness', 'turnout_change', 'vote_share', 'coalition_builder'].forEach(k => styleCache[k][abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" });
        styleCache.candidate_strength[abbr] = {}; getActiveCandidates().forEach((_, i) => styleCache.candidate_strength[abbr][i] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" });
      }
      styleCache.candidate_combiner[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
    });
  }

  function processStateUpdateQueue() {
    if (!stateUpdateQueue.length) return;
    if (window._isExporting) {
      stateUpdateQueue.forEach(u => { u.shape.attr('fill', u.fill); if (typeof u.shape.data === 'function') { u.shape.data('originalFill', u.fill); u.shape.data('hoverFill', u.hoverFill); } });
      stateUpdateQueue.length = 0;
      return;
    }
    if (animationFrameRequested) return;
    animationFrameRequested = true;
    requestAnimationFrame(() => {
      stateUpdateQueue.forEach(u => {
        u.shape.attr('fill', u.fill);
        if (typeof u.shape.data === 'function') { u.shape.data('originalFill', u.fill); u.shape.data('hoverFill', u.hoverFill); }
      });
      stateUpdateQueue.length = 0; animationFrameRequested = false;
    });
  }

  function updateMapStyles() {
    const map = $('#map_container').data('plugin-usmap');
    if (!isInElectionMapView() || !map?.stateShapes) return;
    let s = {};
    const cands = getActiveCandidates();
    switch (currentMode) {
      case VISUALIZATION_MODES.MARGINS: s = styleCache.margins; break;
      case VISUALIZATION_MODES.CANDIDATE_STRENGTH:
        for (const a in styleCache.candidate_strength) {
          const d = styleCache.candidate_strength[a][selectedCandidateIndex];
          s[a] = d ? { fill: candidatePerformanceMode === 'relative' ? d.relativeFill : d.fill, hoverFill: candidatePerformanceMode === 'relative' ? d.relativeHoverFill : d.hoverFill } : { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
        } break;
      case VISUALIZATION_MODES.COMPETITIVENESS: s = styleCache.competitiveness; break;
      case VISUALIZATION_MODES.TURNOUT_CHANGE: s = styleCache.turnout_change; break;
      case VISUALIZATION_MODES.VOTE_SHARE: s = styleCache.vote_share; break;
      case VISUALIZATION_MODES.ISSUE_STANCE:
        for (const a in styleCache.issue_stance) s[a] = styleCache.issue_stance[a][showAverageIssueStance ? 'average' : selectedIssueIndex] || { fill: "#EEEEEE", hoverFill: "#DDDDDD" }; break;
      case VISUALIZATION_MODES.ISSUE_WEIGHT:
        for (const a in styleCache.issue_weight) s[a] = showAverageIssueStance ? { fill: "#C9C9C9", hoverFill: "#AAAAAA" } : (styleCache.issue_weight[a][selectedIssueIndex] || { fill: "#EEEEEE", hoverFill: "#DDDDDD" }); break;
      case VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT:
        for (const a in styleCache.candidate_issue_alignment) {
          if (alignmentComparisonMode === 'comparison') {
            let bA = 999, bC = -1, bHex = "#EEEEEE";
            selectedComparisonCandidates.forEach(i => {
              const d = styleCache.candidate_issue_alignment[a]?.[showAverageIssueStance ? 'average' : selectedIssueIndex]?.[i];
              if (d && d.alignment < bA) { bA = d.alignment; bC = i; bHex = cands[i].fields.color_hex; }
            });
            if (bC !== -1) {
              const c = rgbToHex(...interpolateColor(hexToRgb(bHex), [255, 255, 255], 0.1 + Math.min(bA / 2.0, 1.0) * 0.8));
              s[a] = { fill: c, hoverFill: darkenColor(c) };
            } else s[a] = { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
          } else {
            const d = styleCache.candidate_issue_alignment[a]?.[showAverageIssueStance ? 'average' : selectedIssueIndex]?.[selectedAlignmentCandidateIndex];
            s[a] = d && d.alignment < 999 ? d : { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
          }
        } break;
      case VISUALIZATION_MODES.COALITION_BUILDER:
        coalitionResults = calculateCoalitionResults(coalitionCandidateIndex, coalitionVoteShare);
        const pVs = Object.values(coalitionResults.states).map(d => d.newVoteShare);
        const cD = { max: Math.max(...pVs), min: Math.min(...pVs), avg: pVs.reduce((a, b) => a + b, 0) / pVs.length, p10: calculatePercentile(pVs, 10), p90: calculatePercentile(pVs, 90) };
        for (const a in coalitionResults.states) {
          const d = coalitionResults.states[a], win = cands.find(c => c.pk === d.newWinner);
          if (win) {
            const m = d.newResults.length >= 2 ? d.newResults[0].percent - d.newResults[1].percent : d.newResults[0].percent;
            if (coalitionMode === 'solid') s[a] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) };
            else if (coalitionMode === 'margins') { const mc = blendMarginColor(win.fields.color_hex, m); s[a] = { fill: mc, hoverFill: darkenColor(mc) }; }
            else { const t = cands[coalitionCandidateIndex], tr = d.newResults.find(r => r.candidate === t.pk), pc = blendPerformanceColor(t.fields.color_hex, tr ? tr.percent : 0, cD); s[a] = { fill: pc, hoverFill: darkenColor(pc) }; }
          } else s[a] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" };
        } break;
      case VISUALIZATION_MODES.CANDIDATE_COMBINER:
          combinerResults = calculateCombinerResults(combinedCandidateIndex1, combinedCandidateIndex2, combinedCandidateIndex3);
          campaignTrail_temp.final_state_results.forEach(r => {
            const d = combinerResults.states?.[r.abbr];
            if (d?.newWinner) { const win = cands.find(c => c.pk === d.newWinner); if (win) { const mc = blendMarginColor(win.fields.color_hex, d.projectedMargin); s[r.abbr] = { fill: mc, hoverFill: darkenColor(mc) }; } }
            else { const win = cands.find(c => c.pk === r.result[0]?.candidate); if (win) s[r.abbr] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) }; }
          });
        break;
      default: s = styleCache.solid;
    }

    stateUpdateQueue.length = 0;
    for (const a in s) if (map.stateShapes[a]) stateUpdateQueue.push({ shape: map.stateShapes[a], fill: s[a]?.fill || "#C9C9C9", hoverFill: s[a]?.hoverFill || darkenColor(s[a]?.fill || "#C9C9C9") });
    processStateUpdateQueue();
  }

  function createSolidLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Winner' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const items = getTopCandidates().map(c => ({
      color: c.candidate.fields.color_hex,
      label: c.candidate.fields.last_name
    }));
    f.appendChild(makeLegendTable(items));
    return cr('div', {}, {}, [f]);
  }

  function createMarginLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Margin of victory' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    const ranges = [{ l: ">15% (Safe)", m: 0.20 }, { l: "10-15% (Solid)", m: 0.12 }, { l: "5-10% (Likely)", m: 0.07 }, { l: "1-5% (Lean)", m: 0.03 }, { l: "<1% (Tossup)", m: 0.005 }];
    const tops = getTopCandidates();
    tops.forEach(({ candidate: c, pk }, idx) => {
      const nr = t.insertRow(), nc = nr.insertCell(); nc.colSpan = 2; nc.style.padding = '5px 3px';
      nc.appendChild(cr('span', {}, { display: 'inline-block', width: '12px', height: '12px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999', verticalAlign: 'bottom' }));
      nc.appendChild(document.createTextNode(c.fields.last_name)); nc.style.fontWeight = 'bold';
      ranges.forEach(r => {
        const row = t.insertRow(), cc = row.insertCell(); Object.assign(cc.style, { width: '14px', height: '12px', backgroundColor: blendMarginColor(c.fields.color_hex, r.m), border: '1px solid #ddd' });
        const lc = row.insertCell(); lc.textContent = r.l; Object.assign(lc.style, { paddingLeft: '6px', fontSize: '10px' });
      });
      if (idx !== tops.length - 1) { const sr = t.insertRow(), sc = sr.insertCell(); sc.colSpan = 2; sc.style.height = '5px'; }
    });
    f.appendChild(t);
    return cr('div', {}, { paddingRight: '5px' }, [f]);
  }

  function createPerformanceLegend(cIdx) {
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    const d = candidateMaxPercentages[c.pk]; if (!d) return null;
    const th = getPerformanceThresholds(c.pk), f = document.createDocumentFragment(), fmt = v => v >= 0.01 ? Math.round(v * 100) + '%' : (v * 100).toFixed(1) + '%';
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} performance` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: `Best: ${fmt(d.max)} | Avg: ${fmt(d.avg)}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(cr('div', { textContent: 'Darker = higher performance | Lighter = lower performance' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#777', fontStyle: 'italic' }));
    const t = makeLegendTable(th.map((v, i) => ({
      color: blendPerformanceColor(c.fields.color_hex, i === 0 ? v : i === th.length - 1 ? v * 0.5 : (v + th[i - 1]) / 2, d),
      label: i === 0 ? `${fmt(v)}+` : i === th.length - 1 ? `Up to ${fmt(th[i - 1])}` : `${fmt(v)} - ${fmt(th[i - 1])}`
    })));
    f.appendChild(t);
    const dcRes = campaignTrail_temp.final_state_results.find(r => r.abbr === "DC")?.result.find(r => r.candidate === c.pk);
    if (dcRes) f.appendChild(cr('div', { textContent: `DC is ignored (${(dcRes.percent * 100).toFixed(1)}%)` }, { fontSize: '9px', marginTop: '5px', textAlign: 'center', color: '#777', fontStyle: 'italic' }));
    return cr('div', {}, {}, [f]);
  }

  function createRelativePerformanceLegend(cIdx) {
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} vs Statewide average` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === c.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
    const avg = nr && tot > 0 ? nr.popular_votes / tot : 0;
    f.appendChild(cr('div', { textContent: `Statewide average: ${(avg * 100).toFixed(1)}%` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    let b = -1, w = 1, bS = '', wS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const cr = r.result.find(x => x.candidate === c.pk);
      if (cr) { const rel = cr.percent - avg; if (rel > b) { b = rel; bS = r.abbr; } if (rel < w) { w = rel; wS = r.abbr; } }
    });
    f.appendChild(cr('div', { textContent: `Best: ${bS} (+${(b * 100).toFixed(1)}%) | Worst: ${wS} (${(w * 100).toFixed(1)}%)` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#666' }));
    const ranges = avg < 0.10 ? [
      { l: "2x+ statewide avg", r: avg * 2.0 }, { l: "1.5-2x statewide", r: avg * 0.75 }, { l: "1.2-1.5x statewide", r: avg * 0.35 },
      { l: "0.8-1.2x statewide", r: 0 }, { l: "0.5-0.8x statewide", r: -avg * 0.4 }, { l: "0.2-0.5x statewide", r: -avg * 0.7 }, { l: "<0.2x statewide", r: -avg * 0.9 }
    ] : [
      { l: "+15%+", r: 0.18 }, { l: "+10 to +15%", r: 0.125 }, { l: "+5 to +10% ", r: 0.075 }, { l: "+2 to +5%", r: 0.035 },
      { l: "-2 to +2%", r: 0 }, { l: "-2 to -5%", r: -0.035 }, { l: "-5 to -10%", r: -0.075 }, { l: "-10 to -15%", r: -0.125 }, { l: "-15%+", r: -0.18 }
    ];
    f.appendChild(makeLegendTable(ranges.map(r => ({ color: blendRelativePerformanceColor(c.fields.color_hex, r.r, avg), label: r.l }))));
    return cr('div', {}, {}, [f]);
  }

  function createCompetitivenessLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Race competitiveness' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let mC = { state: '', m: 1 }, lC = { state: '', m: 0 };
    campaignTrail_temp.final_state_results.forEach(r => {
      if (r.result.length >= 2) {
        const m = r.result[0].percent - r.result[1].percent;
        if (m < mC.m) mC = { state: r.abbr, m };
        if (m > lC.m) lC = { state: r.abbr, m };
      }
    });
    f.appendChild(cr('div', { textContent: `Most competitive: ${mC.state} | Least: ${lC.state}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([
      { color: "#FF0000", label: "<1% (Tossup)" }, { color: "#FF3300", label: "1-2.5% (Very Close)" }, { color: "#FF6600", label: "2.5-5% (Close)" },
      { color: "#FF9900", label: "5-7.5% (Lean)" }, { color: "#FFCC00", label: "7.5-10% (Likely)" }, { color: "#FFFF00", label: "10-15% (Safe)" },
      { color: "#AADD00", label: "15-20% (Very Safe)" }, { color: "#55BB00", label: "20-30% (Solid)" }, { color: "#0000FF", label: ">30% (Landslide)" }
    ]));
    return cr('div', {}, {}, [f]);
  }

  function createTurnoutChangeLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Turnout change' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: campaignTrail_temp.TurnoutSystem ? '(% change from baseline turnout)' : '(% change from baseline turnout)' }, { fontSize: '9px', marginBottom: '5px', color: '#777', textAlign: 'center' }));
    f.appendChild(makeLegendTable([
      { color: "#006400", label: ">10% (Major increase)" }, { color: "#228B22", label: "7.5-10% (Large increase)" }, { color: "#2E8B57", label: "5-7.5% (Significant)" },
      { color: "#3CB371", label: "2.5-5% (Moderate)" }, { color: "#90EE90", label: "1-2.5% (Minor increase)" }, { color: "#F5F5F5", label: "±1% (Minimal change)" },
      { color: "#FFA07A", label: "-1 to -2.5% (Minor drop)" }, { color: "#FF6347", label: "-2.5 to -5% (Moderate)" }, { color: "#FF0000", label: "-5 to -7.5% (Significant)" },
      { color: "#B22222", label: "-7.5 to -10% (Large drop)" }, { color: "#8B0000", label: "<-10% (Major decrease)" }
    ]));
    return cr('div', {}, {}, [f]);
  }

  function createCoalitionBuilderLegend() {
    if (!coalitionResults?.states) return null;
    const c = getActiveCandidates()[coalitionCandidateIndex]; if (!c) return null;
    const f = document.createDocumentFragment();
    const oCnt = coalitionResults.overrideCount || 0;
    const nTxt = `Michigan: ${(coalitionResults.newNatPct * 100).toFixed(1)}%${oCnt ? ` (${oCnt} override${oCnt > 1 ? 's' : ''})` : ''}`;
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} coalition - ${nTxt}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));

    const tCounties = coalitionResults.totalCounties;
    let fS = 0, lS = 0, fmt = v => v >= 0.01 ? Math.round(v * 100) + '%' : (v * 100).toFixed(1) + '%';
    for (const a in coalitionResults.states) {
      const d = coalitionResults.states[a], oW = campaignTrail_temp.final_state_results.find(r => r.abbr === a)?.result[0]?.candidate;
      if (d.wouldWin && oW !== c.pk) fS++; else if (!d.wouldWin && oW === c.pk) lS++;
    }
    f.appendChild(cr('div', { textContent: `Counties won: ${tCounties}/${campaignTrail_temp.final_state_results.length}${fS > 0 ? ` | Flipped: ${fS}` : ''}${lS > 0 ? ` | Lost: ${lS}` : ''}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#333', fontWeight: 'bold' }));
    const net = fS - lS;
    f.appendChild(cr('div', { textContent: net > 0 ? `Net gain: ${net} counties` : net < 0 ? `Net loss: ${Math.abs(net)} counties` : 'No net change in counties won' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));

    if (coalitionMode === 'performance') {
      const pVs = Object.values(coalitionResults.states).map(s => s.newVoteShare);
      const cD = { max: Math.max(...pVs), min: Math.min(...pVs), avg: pVs.reduce((a, b) => a + b, 0) / pVs.length, p10: calculatePercentile(pVs, 10), p90: calculatePercentile(pVs, 90), percentiles: pVs.sort((a, b) => a - b) };
      const th = getCoalitionPerformanceThresholds(cD);
      f.appendChild(cr('div', { textContent: `Coalition best: ${fmt(cD.max)} | Avg: ${fmt(cD.avg)}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
      f.appendChild(makeLegendTable(th.map((v, i) => ({ color: blendPerformanceColor(c.fields.color_hex, v, cD), label: i === 0 ? `${fmt(v)}+` : i === th.length - 1 ? `Up to ${fmt(v)}` : `${fmt(v)} - ${fmt(th[i - 1])}` }))));
    } else if (coalitionMode === 'solid') {
      f.appendChild(makeLegendTable(getActiveCandidates().map(cand => ({ color: cand.fields.color_hex, label: `${cand.fields.last_name} wins` }))));
    } else {
      getActiveCandidates().forEach(cand => {
        f.appendChild(cr('div', { textContent: cand.fields.last_name }, { fontWeight: 'bold', marginTop: '5px' }));
        f.appendChild(makeLegendTable([{ color: blendMarginColor(cand.fields.color_hex, 0.20), label: '>15% (Safe)' }, { color: blendMarginColor(cand.fields.color_hex, 0.07), label: '5-10% (Likely)' }, { color: blendMarginColor(cand.fields.color_hex, 0.005), label: '<1% (Tossup)' }]));
      });
    }
    return cr('div', {}, {}, [f]);
  }

  function createVoteShareLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Winner vote share' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let tV = 0, cV = 0, wW = { s: 1.0, st: '' };
    const cvs = {};
    campaignTrail_temp.final_state_results.forEach(r => {
      if (r.result.length > 0) {
        const v = r.result[0].percent, c = r.result[0].candidate;
        tV += v; cV++;
        if (v < wW.s) wW = { s: v, st: r.abbr };
        (cvs[c] = cvs[c] || []).push(v);
      }
    });
    f.appendChild(cr('div', { textContent: cV > 0 ? `Average winner share: ${Math.round(tV / cV * 100)}% | Weakest win: ${wW.st} (${Math.round(wW.s * 100)}%)` : 'No results' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    const ranges = [{ min: 0.9, max: 1, l: "90-100%", m: 0.95 }, { min: 0.8, max: 0.9, l: "80-90%", m: 0.85 }, { min: 0.7, max: 0.8, l: "70-80%", m: 0.75 }, { min: 0.6, max: 0.7, l: "60-70%", m: 0.65 }, { min: 0.5, max: 0.6, l: "50-60%", m: 0.55 }, { min: 0.4, max: 0.5, l: "40-50%", m: 0.45 }, { min: 0.3, max: 0.4, l: "30-40%", m: 0.35 }, { min: 0.2, max: 0.3, l: "20-30%", m: 0.25 }, { min: 0.1, max: 0.2, l: "10-20%", m: 0.15 }, { min: 0, max: 0.1, l: "0-10%", m: 0.05 }];
    const tops = getTopCandidates();
    tops.forEach(({ candidate: c, pk }, idx) => {
      if (!cvs[pk]?.length) return;
      const nr = t.insertRow(), nc = nr.insertCell(); nc.colSpan = 2; nc.style.padding = '4px 0 2px';
      nc.appendChild(cr('span', {}, { display: 'inline-block', width: '12px', height: '12px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999', verticalAlign: 'bottom' }));
      nc.appendChild(document.createTextNode(c.fields.last_name)); nc.style.fontWeight = 'bold';
      ranges.filter(r => cvs[pk].some(s => r.max === 1 ? s >= r.min : s >= r.min && s < r.max)).forEach(r => {
        const row = t.insertRow(), cc = row.insertCell(); Object.assign(cc.style, { width: '14px', height: '12px', backgroundColor: blendVoteShareColor(c.fields.color_hex, r.m), border: '1px solid #ddd' });
        const lc = row.insertCell(); lc.textContent = r.l; Object.assign(lc.style, { paddingLeft: '6px', fontSize: '10px' });
      });
      if (idx !== tops.length - 1) { const sr = t.insertRow(), sc = sr.insertCell(); sc.colSpan = 2; sc.style.height = '5px'; }
    });
    f.appendChild(t);
    return cr('div', {}, { paddingRight: '5px' }, [f]);
  }

  function getLegendNode(mode) {
    const lFn = {
      [VISUALIZATION_MODES.SOLID]: createSolidLegend,
      [VISUALIZATION_MODES.MARGINS]: createMarginLegend,
      [VISUALIZATION_MODES.CANDIDATE_STRENGTH]: () => candidatePerformanceMode === 'relative' ? createRelativePerformanceLegend(selectedCandidateIndex) : createPerformanceLegend(selectedCandidateIndex),
      [VISUALIZATION_MODES.COMPETITIVENESS]: createCompetitivenessLegend,
      [VISUALIZATION_MODES.TURNOUT_CHANGE]: createTurnoutChangeLegend,
      [VISUALIZATION_MODES.VOTE_SHARE]: createVoteShareLegend,
      [VISUALIZATION_MODES.ISSUE_STANCE]: () => createIssueStanceLegend(selectedIssueIndex),
      [VISUALIZATION_MODES.ISSUE_WEIGHT]: () => createIssueWeightLegend(selectedIssueIndex),
      [VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT]: () => alignmentComparisonMode === 'comparison' ? createComparisonAlignmentLegend(selectedIssueIndex) : createCandidateIssueAlignmentLegend(selectedIssueIndex, selectedAlignmentCandidateIndex),
      [VISUALIZATION_MODES.COALITION_BUILDER]: createCoalitionBuilderLegend,
      [VISUALIZATION_MODES.CANDIDATE_COMBINER]: createCandidateCombinerLegend,

    }[mode];
    return lFn ? lFn() : null;
  }

  function openExportDialog() {
    if (document.getElementById('export_modal')) return;

    const modal = cr('div', { id: 'export_modal' }, { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', zIndex: '10005', width: '300px' });
    modal.appendChild(cr('h3', { textContent: 'Export map(s)' }, { marginTop: '0', textAlign: 'center', fontFamily: 'sans-serif' }));
    modal.appendChild(cr('p', { textContent: 'Select map modes to combine into a single image grid:' }, { fontSize: '13px', color: '#555', marginBottom: '10px', fontFamily: 'sans-serif' }));

    const opts = [
      { v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Margin of victory' },
      { v: 'vote_share', t: 'Winner vote share' }, { v: 'candidate_strength', t: 'Candidate performance' },
      { v: 'competitiveness', t: 'Race competitiveness' }, { v: 'turnout_change', t: 'Turnout change' }
    ];

    const checks = [];
    opts.forEach(o => {
      const lbl = cr('label', {}, { display: 'block', marginBottom: '4px', fontSize: '13px', cursor: 'pointer', fontFamily: 'sans-serif' });
      const cb = cr('input', { type: 'checkbox', value: o.v, checked: true }, { marginRight: '6px' });
      lbl.appendChild(cb);
      lbl.appendChild(document.createTextNode(o.t));
      checks.push({ cb, ...o });
      modal.appendChild(lbl);
    });

    const btnContainer = cr('div', {}, { display: 'flex', justifyContent: 'space-between', marginTop: '15px' });
    const cancelBtn = cr('button', { textContent: 'Cancel' }, { padding: '6px 10px', cursor: 'pointer', background: '#ccc', border: 'none', borderRadius: '3px' });
    cancelBtn.addEventListener('click', () => modal.remove());

    const startBtn = cr('button', { textContent: 'Generate grid' }, { padding: '6px 10px', cursor: 'pointer', background: '#007acc', color: 'white', border: 'none', borderRadius: '3px', fontWeight: 'bold' });
    startBtn.addEventListener('click', async () => {
      const selected = checks.filter(c => c.cb.checked);
      if (!selected.length) { alert('Please select at least one map mode.'); return; }
      startBtn.textContent = 'Generating...';
      startBtn.disabled = true;
      cancelBtn.disabled = true;
      try { await runExport(selected); } catch (e) { alert('Unable to export maps.'); }
      modal.remove();
    });

    btnContainer.appendChild(cancelBtn);
    btnContainer.appendChild(startBtn);
    modal.appendChild(btnContainer);

    document.body.appendChild(modal);
  }

  async function runExport(selectedModes) {
    if (!window.html2canvas) {
      await new Promise((res, reject) => {
        const s = document.createElement('script');
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
        s.onload = res; s.onerror = reject;
        document.head.appendChild(s);
      });
    }

    const origMode = currentMode;
    const n = selectedModes.length;
    let cols = 1;
    if (n === 2 || n === 4) cols = 2;
    else if (n >= 3) cols = 3;

    const exportStage = cr('div', { id: 'export_stage' }, {
      position: 'absolute', top: '-9999px', left: '-9999px',
      display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: '30px', background: '#eaeaea', padding: '30px', zIndex: -1
    });
    document.body.appendChild(exportStage);

    window._isExporting = true;

    try {
    for (let i = 0; i < selectedModes.length; i++) {
      const mode = selectedModes[i];
      currentMode = mode.v;

      updateMapStyles();
      updateLegend();

      const cell = cr('div', {}, {
        background: 'white', padding: '20px', borderRadius: '8px',
        boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'sans-serif'
      });

      cell.appendChild(cr('h2', { textContent: mode.t }, { margin: '0 0 15px 0', fontSize: '22px', color: '#333' }));

      const row = cr('div', {}, { display: 'flex', gap: '0px', alignItems: 'center' });

      const origMap = document.getElementById('map_container');
      const cloneMap = origMap.cloneNode(true);
      cloneMap.id = '';
      Object.assign(cloneMap.style, { width: origMap.clientWidth + 'px', height: origMap.clientHeight + 'px', position: 'relative', margin: '0', padding: '0' });
      row.appendChild(cloneMap);

      const legWrap = cr('div', {}, { position: 'relative', zIndex: '100', width: '200px', background: '#fcfcfc', border: '1px solid #ddd', padding: '12px', borderRadius: '4px', boxSizing: 'border-box' });
      const spec = getLegendNode(mode.v);
      if (spec) legWrap.appendChild(spec);
      row.appendChild(legWrap);

      cell.appendChild(row);
      exportStage.appendChild(cell);
    }

    await new Promise(r => setTimeout(r, 100));

    const canvas = await html2canvas(exportStage, { scale: 2, useCORS: true, logging: false, backgroundColor: '#eaeaea' });

    const link = document.createElement('a');
    link.download = `Election_Maps_Grid_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    } finally {
    exportStage.remove();
    window._isExporting = false;
    currentMode = origMode;
    const sel = document.getElementById('visualization_mode');
    if (sel) sel.value = origMode;

    updateControls();
    updateMapStyles();
    updateLegend();
    }
  }

  function updateControls() {
    if (!isInElectionMapView()) return;
    let ctrl = document.getElementById('map_controls');

    if (ctrl && !document.getElementById('grid_export_btn')) {
      ctrl.remove();
      ctrl = null;
    }

    if (ctrl) {
      const t = (id, cond) => { const el = document.getElementById(id); if (el) el.style.display = cond ? 'block' : 'none'; };
      t('candidate_selector_container', currentMode === VISUALIZATION_MODES.CANDIDATE_STRENGTH);
      t('coalition_controls_container', currentMode === VISUALIZATION_MODES.COALITION_BUILDER);
      t('combiner_controls_container', currentMode === VISUALIZATION_MODES.CANDIDATE_COMBINER);
      const isIss = ['issue_stance', 'issue_weight', 'candidate_issue_alignment'].includes(currentMode);
      t('issue_selector_container', isIss);
      if (isIss) { t('alignment_candidate_container', currentMode === VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT); t('single_alignment_container', alignmentComparisonMode === 'single'); t('comparison_alignment_container', alignmentComparisonMode === 'comparison'); }
      const ms = document.getElementById('visualization_mode'); if (ms && ms.value !== currentMode) ms.value = currentMode;
      return;
    }

    ctrl = cr('div', { id: 'map_controls' }, { position: 'absolute', background: '#f8f8f8', color: '#222', border: '1px solid #aab7c9', padding: '8px', borderRadius: '4px', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', zIndex: '1000', width: '180px' });
    const cont = document.querySelector('.container'), mapC = document.getElementById('map_container');
    const sT = document.documentElement.scrollTop || document.body.scrollTop;
    if (cont && mapC) { const cR = cont.getBoundingClientRect(), mR = mapC.getBoundingClientRect(); ctrl.style.left = (cR.left >= 200 ? cR.left - 200 : Math.max(8, mR.right - 192)) + 'px'; ctrl.style.top = (mR.top + sT) + 'px'; }
    else if (cont) { const cR = cont.getBoundingClientRect(); ctrl.style.left = (cR.left >= 200 ? cR.left - 200 : Math.max(8, cR.right - 192)) + 'px'; ctrl.style.top = Math.max(20, cR.top + sT + 200) + 'px'; }
    else { ctrl.style.top = '200px'; ctrl.style.left = '20px'; }

    const frag = document.createDocumentFragment();
    const hnd = cr('div', {}, { height: '20px', marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)', borderBottom: '1px solid #ccc', cursor: 'move', marginLeft: '-8px', marginRight: '-8px', marginTop: '-8px', borderRadius: '4px 4px 0 0' }, [cr('span', { textContent: '⋮⋮' }, { color: '#999', fontSize: '12px', letterSpacing: '2px' })]);
    frag.appendChild(hnd);
    frag.appendChild(cr('div', { textContent: 'Data Visualizer' }, { fontWeight: 'bold', fontSize: '12px', textAlign: 'center', marginBottom: '6px' }));

    let tO; const tU = (d = 10) => { clearTimeout(tO); tO = setTimeout(() => { updateMapStyles(); updateLegend(); }, d); };
    const sel = (id, opts, val, cb) => {
      const s = cr('select', { id }, { width: '100%', padding: '4px', marginBottom: '4px' });
      opts.forEach(o => s.appendChild(cr('option', { value: o.v, textContent: o.t, selected: o.v === val })));
      s.addEventListener('change', cb); return s;
    };

    frag.appendChild(sel('visualization_mode', [
      { v: 'solid', t: 'Solid colors' },
      { v: 'margins', t: 'Margin of victory' }, { v: 'vote_share', t: 'Winner vote share' }, { v: 'candidate_strength', t: 'Candidate performance' },
      { v: 'competitiveness', t: 'Race competitiveness' }, { v: 'turnout_change', t: 'Turnout change' },
      { v: 'issue_stance', t: 'Issue stance' }, { v: 'issue_weight', t: 'Issue importance' }, { v: 'candidate_issue_alignment', t: 'Issue alignment' },
      { v: 'coalition_builder', t: 'Coalition builder' }, { v: 'candidate_combiner', t: 'Candidate combiner' }
    ], currentMode, function () { currentMode = this.value; updateControls(); tU(); }));

    const cands = getActiveCandidates();
    const candOpts = cands.map((c, i) => ({ v: i, t: c.fields.last_name }));

    const candDiv = cr('div', { id: 'candidate_selector_container' }, { display: 'none' });
    candDiv.appendChild(sel('candidate_selector', candOpts, selectedCandidateIndex, function () { selectedCandidateIndex = parseInt(this.value); tU(); }));
    const pBtn = cr('button', { textContent: candidatePerformanceMode === 'absolute' ? 'Show relative to statewide average' : 'Show absolute performance' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px', width: '100%', marginTop: '4px' });
    pBtn.addEventListener('click', function () { candidatePerformanceMode = candidatePerformanceMode === 'absolute' ? 'relative' : 'absolute'; this.textContent = candidatePerformanceMode === 'absolute' ? 'Show relative to statewide average' : 'Show absolute performance'; tU(); });
    candDiv.appendChild(pBtn); frag.appendChild(candDiv);

    const coalDiv = cr('div', { id: 'coalition_controls_container' }, { display: 'none', marginBottom: '8px' });
    const cSel = sel('coalition_candidate_selector', candOpts, coalitionCandidateIndex, function () {
      coalitionCandidateIndex = parseInt(this.value);
      coalitionStateOverrides = {};
      const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === cands[coalitionCandidateIndex]?.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
      coalitionVoteShare = nr && tot > 0 ? nr.popular_votes / tot : 0.35;
      uVL(); tU();
    });

    const stateOpts = [{ v: 'Statewide', t: 'Statewide Swing' }];
    [...(campaignTrail_temp.states_json || [])].sort((a, b) => a.fields.abbr.localeCompare(b.fields.abbr)).forEach(s => stateOpts.push({ v: s.fields.abbr, t: `${s.fields.name} County` }));
    const stSel = sel('coalition_state_selector', stateOpts, coalitionTargetState, function () {
      coalitionTargetState = this.value; uVL();
    });

    const slLbl = cr('div', {}, { fontSize: '11px', marginBottom: '3px', textAlign: 'center' });
    const uVL = () => {
      const c = cands[coalitionCandidateIndex];
      const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === c?.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0), actNat = nr && tot > 0 ? nr.popular_votes / tot : 0.35;
      let curV, actV, pre = '';

      if (coalitionTargetState === 'Statewide') {
        curV = coalitionVoteShare; actV = actNat; pre = 'Statewide';
      } else {
        const sr = campaignTrail_temp.final_state_results.find(r => r.abbr === coalitionTargetState);
        actV = sr ? (sr.result.find(x => x.candidate === c?.pk)?.percent || 0) : 0;
        curV = coalitionStateOverrides[coalitionTargetState] ?? coalitionResults?.states?.[coalitionTargetState]?.newVoteShare ?? actV;
        pre = coalitionTargetState;
      }

      if (vS) vS.value = curV;
      slLbl.innerHTML = `${pre} vote share: `;
      const vD = cr('span', { innerHTML: `${(curV * 100).toFixed(1)}%` }, { cursor: 'pointer', textDecoration: 'underline', color: '#0066cc' });

      vD.addEventListener('click', function (e) {
        e.stopPropagation();
        const inp = cr('input', { type: 'number', min: '0', max: '100', step: '0.1', value: (curV * 100).toFixed(1) }, { width: '50px', fontSize: '11px', textAlign: 'center', position: 'absolute', zIndex: '1001', left: this.getBoundingClientRect().left + 'px', top: this.getBoundingClientRect().top + 'px' });
        document.body.appendChild(inp); inp.focus(); inp.select(); this.style.visibility = 'hidden';
        const fin = (save) => {
          if (save) {
            let v = parseFloat(inp.value);
            if (!isNaN(v)) {
              v = Math.max(0, Math.min(100, v)) / 100;
              if (coalitionTargetState === 'Statewide') { coalitionVoteShare = v; coalitionStateOverrides = {}; }
              else { coalitionStateOverrides[coalitionTargetState] = v; }
              if (vS) vS.value = v;
              uVL(); tU(50);
            }
          }
          vD.style.visibility = 'visible'; if (inp.parentNode) inp.parentNode.removeChild(inp);
        };
        inp.addEventListener('blur', () => fin(true)); inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') fin(true); if (ev.key === 'Escape') fin(false); });
      });
      slLbl.appendChild(vD); slLbl.appendChild(cr('span', { textContent: ` (Actual: ${(actV * 100).toFixed(1)}%)` }));
    };

    const vS = cr('input', { type: 'range', min: '0', max: '1', step: '0.001', value: coalitionVoteShare }, { width: '100%', marginBottom: '4px' });
    vS.addEventListener('input', function () {
      const v = parseFloat(this.value);
      if (coalitionTargetState === 'Statewide') { coalitionVoteShare = v; coalitionStateOverrides = {}; }
      else { coalitionStateOverrides[coalitionTargetState] = v; }
      uVL(); tU(50);
    });

    uVL();
    coalDiv.appendChild(cSel); coalDiv.appendChild(stSel); coalDiv.appendChild(cr('div', {}, { marginBottom: '4px' }, [slLbl])); coalDiv.appendChild(vS);
    coalDiv.appendChild(sel('coalition_mode_selector', [{ v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Projected margins' }, { v: 'performance', t: 'Candidate performance' }], coalitionMode, function () { coalitionMode = this.value; tU(); }));
    frag.appendChild(coalDiv);

    const cmbDiv = cr('div', { id: 'combiner_controls_container' }, { display: 'none', marginBottom: '8px' });
    const sTDiv = cr('div', { id: 'single_team_container' }, { display: 'block' });
    const lbl = t => cr('div', { textContent: t }, { fontSize: '11px', marginBottom: '3px' });
    sTDiv.appendChild(lbl('Primary candidate:')); sTDiv.appendChild(sel('combiner_candidate_selector1', candOpts, combinedCandidateIndex1, function () { combinedCandidateIndex1 = parseInt(this.value); tU(); }));
    sTDiv.appendChild(lbl('Combine with:')); sTDiv.appendChild(sel('combiner_candidate_selector2', candOpts, combinedCandidateIndex2, function () { combinedCandidateIndex2 = parseInt(this.value); tU(); }));
    cmbDiv.appendChild(sTDiv);
    frag.appendChild(cmbDiv);

    const issDiv = cr('div', { id: 'issue_selector_container' }, { display: 'none', marginBottom: '8px' });
    const issOpts = (campaignTrail_temp.issues_json || []).map((iss, i) => ({ v: i, t: iss.fields.name }));
    issOpts.push({ v: 'average', t: 'Average of all issues' });
    issDiv.appendChild(sel('issue_selector', issOpts, showAverageIssueStance ? 'average' : selectedIssueIndex, function () { if (this.value === 'average') { showAverageIssueStance = true; selectedIssueIndex = 0; } else { showAverageIssueStance = false; selectedIssueIndex = parseInt(this.value); } tU(); }));

    const aCDiv = cr('div', { id: 'alignment_candidate_container' }, { display: 'none' });
    const aBtn = cr('button', { textContent: alignmentComparisonMode === 'single' ? 'Compare multiple' : 'Single view' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px' });
    aBtn.addEventListener('click', function () { alignmentComparisonMode = alignmentComparisonMode === 'single' ? 'comparison' : 'single'; this.textContent = alignmentComparisonMode === 'single' ? 'Compare multiple' : 'Single view'; document.getElementById('single_alignment_container').style.display = alignmentComparisonMode === 'single' ? 'block' : 'none'; document.getElementById('comparison_alignment_container').style.display = alignmentComparisonMode === 'comparison' ? 'block' : 'none'; tU(); });
    aCDiv.appendChild(cr('div', {}, { marginBottom: '4px', textAlign: 'center' }, [aBtn]));
    aCDiv.appendChild(cr('div', { id: 'single_alignment_container' }, { display: alignmentComparisonMode === 'single' ? 'block' : 'none' }, [sel('alignment_candidate_selector', cands.map((c, i) => ({ v: i, t: c.fields.last_name + ' alignment' })), selectedAlignmentCandidateIndex, function () { selectedAlignmentCandidateIndex = parseInt(this.value); tU(); })]));

    const cmpDiv = cr('div', { id: 'comparison_alignment_container' }, { display: alignmentComparisonMode === 'comparison' ? 'block' : 'none', fontSize: '10px' }, [cr('div', { textContent: `Select candidates (max ${Math.min(cands.length, 8)}):` }, { marginBottom: '3px', fontWeight: 'bold' })]);
    selectedComparisonCandidates = selectedComparisonCandidates.filter(i => i < cands.length);
    if (!selectedComparisonCandidates.length && cands.length > 0) selectedComparisonCandidates = [0, 1].filter(i => i < cands.length);
    cands.forEach((c, i) => {
      const cb = cr('input', { type: 'checkbox', id: `cand_check_${i}`, value: i, checked: selectedComparisonCandidates.includes(i) }, { marginRight: '4px' });
      cb.addEventListener('change', function () { const max = Math.min(cands.length, 8); if (this.checked) { if (selectedComparisonCandidates.length < max) selectedComparisonCandidates.push(i); else { this.checked = false; alert(`Maximum ${max} candidates can be compared`); } } else { if (selectedComparisonCandidates.length > 1) selectedComparisonCandidates = selectedComparisonCandidates.filter(x => x !== i); else this.checked = true; } tU(); });
      const lb = cr('label', { htmlFor: `cand_check_${i}`, textContent: c.fields.last_name }, { cursor: 'pointer' });
      cmpDiv.appendChild(cr('div', {}, { marginBottom: '2px' }, [cb, lb]));
    });
    aCDiv.appendChild(cmpDiv); issDiv.appendChild(aCDiv); frag.appendChild(issDiv);

    const expDiv = cr('div', {}, { marginTop: '8px', borderTop: '1px solid #ccc', paddingTop: '8px' });
    const expBtn = cr('button', { id: 'grid_export_btn', textContent: 'Export map(s)' }, { fontSize: '11px', padding: '4px', width: '100%', cursor: 'pointer', backgroundColor: '#e6ffe6', border: '1px solid #aaa', borderRadius: '3px', fontWeight: 'bold' });
    expBtn.addEventListener('click', openExportDialog);
    expDiv.appendChild(expBtn);
    frag.appendChild(expDiv);

    ctrl.appendChild(frag); document.body.appendChild(ctrl);
    makeDraggable(ctrl, hnd);
    updateControls();
  }

  function createIssueStanceLegend(iIdx) {
    const f = document.createDocumentFragment();
    if (showAverageIssueStance) {
      f.appendChild(cr('div', { textContent: 'Average issue stance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
      f.appendChild(cr('div', { textContent: 'Average of numeric issue scores. Select an individual issue for its stance labels.' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#666' }));
      f.appendChild(makeLegendTable(["1: Lowest", "2", "3", "4: Middle", "5", "6", "7: Highest"].map((l, i) => ({ color: ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][i], label: l }))));
    } else {
      const iss = campaignTrail_temp.issues_json?.[iIdx]; if (!iss) return null;
      f.appendChild(cr('div', { textContent: iss.fields.name + ' stance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
      const items = [];
      for (let s = 1; s <= 7; s++) if (iss.fields[`stance_${s}`]) items.push({ color: ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][s - 1], label: `${s}: ${iss.fields[`stance_${s}`]}` });
      f.appendChild(makeLegendTable(items));
    }
    return cr('div', {}, {}, [f]);
  }

  function calculateCombinerResults(idx1, idx2, idx3 = -1) {
    const cands = getActiveCandidates(), vIdxs = idx3 !== -1 ? [idx1, idx2, idx3] : [idx1, idx2];
    if (vIdxs.length >= cands.length || new Set(vIdxs).size !== vIdxs.length || vIdxs.some(i => i >= cands.length || i < 0)) return {};
    const c1 = cands[idx1], c2 = cands[idx2], c3 = idx3 !== -1 ? cands[idx3] : null, res = {}; let tCounties = 0;
    campaignTrail_temp.final_state_results.forEach(r => {
      const county = 1;
      const o1 = r.result.find(x => x.candidate === c1.pk), o2 = r.result.find(x => x.candidate === c2.pk), o3 = c3 ? r.result.find(x => x.candidate === c3.pk) : null;
      const v1 = o1?.percent || 0, v2 = o2?.percent || 0, v3 = o3?.percent || 0, cV = v1 + v2 + v3;
      const nRes = r.result.filter(x => ![c1.pk, c2.pk, c3?.pk].includes(x.candidate)).map(x => ({ ...x }));
      nRes.push({ candidate: c1.pk, percent: cV, votes: (o1?.votes || 0) + (o2?.votes || 0) + (o3?.votes || 0) });
      nRes.sort((a, b) => b.percent - a.percent);
      const wWin = nRes[0].candidate === c1.pk && nRes[0].percent > (nRes[1]?.percent || 0);
      res[r.abbr] = { wouldWin: wWin, counties: county, combinedVoteShare: cV, originalCandidate1Votes: v1, originalCandidate2Votes: v2, originalCandidate3Votes: v3, projectedMargin: nRes.length >= 2 ? nRes[0].percent - nRes[1].percent : nRes[0].percent, newWinner: nRes[0].candidate, newResults: nRes };
      if (wWin) tCounties += county;
    });
    return { states: res, totalCounties: tCounties, candidate1Index: idx1, candidate2Index: idx2, candidate3Index: idx3, candidate1: c1, candidate2: c2, candidate3: c3 };
  }

  function calculateCoalitionResults(idx, targetV) {
    const c = getActiveCandidates()[idx]; if (!c) return {};
    const res = {}; let tCounties = 0, simNat = 0, totAll = 0;
    const nV = campaignTrail_temp.final_overall_results.find(r => r.candidate === c.pk)?.popular_votes || 0;
    const nTot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
    const actNat = nTot > 0 ? nV / nTot : 0, nSw = targetV - actNat;

    campaignTrail_temp.final_state_results.forEach(r => {
      const sD = campaignTrail_temp.states_json.find(s => s.pk === r.state);
      const county = 1;
      let sV = 0; r.result.forEach(x => sV += x.votes || 0);
      if (sV === 0) sV = sD?.fields.popular_votes || 0;
      totAll += sV;

      const cV = r.result.find(x => x.candidate === c.pk)?.percent || 0;
      let nTV = coalitionStateOverrides[r.abbr];

      if (nTV === undefined) {
        const cM = r.result.length >= 2 ? r.result[0].percent - r.result[1].percent : 1;
        const mod = cM < 0.05 ? 1.4 : cM < 0.10 ? 1.2 : cM < 0.20 ? 1.0 : 0.7;
        nTV = Math.max(0, Math.min(1, cV + nSw * mod));
      }
      simNat += nTV * sV;

      const oT = r.result.filter(x => x.candidate !== c.pk).reduce((s, x) => s + x.percent, 0);
      const rem = 1 - nTV;
      const nRes = r.result.map(x => x.candidate === c.pk ? { ...x, percent: nTV } : { ...x, percent: rem * (oT > 0 ? x.percent / oT : 0) }).sort((a, b) => b.percent - a.percent);
      const wW = nRes[0].candidate === c.pk && nRes[0].percent > (nRes[1]?.percent || 0), nM = nRes.length >= 2 ? nRes[0].percent - nRes[1].percent : nRes[0].percent;
      res[r.abbr] = { wouldWin: wW, counties: county, currentVoteShare: cV, newVoteShare: nTV, projectedMargin: wW ? nM : 0, newWinner: nRes[0].candidate, newResults: nRes, swing: nTV - cV };
      if (wW) tCounties += county;
    });

    return { states: res, totalCounties: tCounties, candidateIndex: idx, targetVoteShare: targetV, newNatPct: totAll > 0 ? simNat / totAll : targetV, overrideCount: Object.keys(coalitionStateOverrides).length };
  }

  function createIssueWeightLegend(iIdx) {
    if (showAverageIssueStance) return cr('div', {}, {}, [cr('div', { textContent: 'No data' }, { fontWeight: 'bold', textAlign: 'center' }), cr('p', { textContent: 'The "Average of all issues" view is not applicable to Issue importance. Please select a specific issue from the dropdown.' }, { fontSize: '10px', textAlign: 'center', margin: '5px 0 0 0', color: '#555' })]);
    const iss = campaignTrail_temp.issues_json?.[iIdx]; if (!iss) return null;
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: iss.fields.name + ' Importance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let hW = -1, lW = 999, hS = '', lS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const w = campaignTrail_temp.state_issue_score_json?.find(s => s.fields.state === r.state && s.fields.issue === iss.pk)?.fields.weight;
      if (w != null) { if (w > hW) { hW = w; hS = r.abbr; } if (w < lW) { lW = w; lS = r.abbr; } }
    });
    f.appendChild(cr('div', { textContent: hS && lS ? (hW === lW ? `All counties uniform` : `Highest priority: ${hS} (${hW.toFixed(2)}) | Lowest: ${lS} (${lW.toFixed(2)})`) : 'No weight data available' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    const rng = getIssueWeightRange(iIdx);
    if (rng && rng.min === rng.max) {
      f.appendChild(makeLegendTable([{ color: "#C9C9C9", label: `Uniform importance (${rng.min.toFixed(2)})` }]));
    } else if (rng) {
      const sz = (rng.max - rng.min) / 5, items = [];
      for (let i = 4; i >= 0; i--) {
        const mn = rng.min + (i * sz), mx = i === 4 ? rng.max : rng.min + ((i + 1) * sz);
        items.push({ color: getIssueWeightColor((mn + mx) / 2, iIdx), label: i === 4 ? `${mn.toFixed(2)}+ (Highest)` : i === 0 ? `${mn.toFixed(2)}-${mx.toFixed(2)} (Lowest)` : `${mn.toFixed(2)}-${mx.toFixed(2)}` });
      }
      f.appendChild(makeLegendTable(items));
    } else {
      f.appendChild(makeLegendTable([{ color: "#0000CD", label: "0.85+ (Critical)" }, { color: "#1E90FF", label: "0.70-0.85 (Very High)" }, { color: "#4682B4", label: "0.55-0.70 (High)" }, { color: "#87CEEB", label: "0.40-0.55 (Moderate)" }, { color: "#B0C4DE", label: "0.25-0.40 (Low)" }, { color: "#E6E6FA", label: "0.10-0.25 (Very Low)" }, { color: "#F8F8FF", label: "<0.10 (Minimal)" }]));
    }
    return cr('div', {}, {}, [f]);
  }

  function createCandidateCombinerLegend() {
    if (!combinerResults?.states) return cr('div', { textContent: 'Choose two different candidates.' });
    const f = document.createDocumentFragment(), { candidate1: c1, candidate2: c2, candidate3: c3, totalCounties: tCounties } = combinerResults;
    f.appendChild(cr('div', { textContent: `${c1.fields.last_name} + ${c2.fields.last_name}${c3 ? ` + ${c3.fields.last_name}` : ''}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const total = campaignTrail_temp.final_overall_results.reduce((sum, r) => sum + r.popular_votes, 0);
    const votes = campaignTrail_temp.final_overall_results.filter(r => [c1.pk, c2.pk, c3?.pk].includes(r.candidate)).reduce((sum, r) => sum + r.popular_votes, 0);
    f.appendChild(cr('div', { textContent: `Statewide vote share: ${total ? (votes / total * 100).toFixed(1) : '0.0'}%` }, { fontSize: '10px', marginBottom: '5px', textAlign: 'center', fontWeight: 'bold' }));
    f.appendChild(cr('div', { textContent: `Counties won: ${tCounties}/${campaignTrail_temp.final_state_results.length}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    getActiveCandidates().filter(cand => cand.pk !== c2.pk && cand.pk !== c3?.pk).forEach(cand => {
      f.appendChild(cr('div', { textContent: cand.pk === c1.pk ? 'Combined candidates' : cand.fields.last_name }, { fontWeight: 'bold', marginTop: '5px' }));
      f.appendChild(makeLegendTable([{ color: blendMarginColor(cand.fields.color_hex, 0.20), label: '>15% (Safe)' }, { color: blendMarginColor(cand.fields.color_hex, 0.07), label: '5-10% (Likely)' }, { color: blendMarginColor(cand.fields.color_hex, 0.005), label: '<1% (Tossup)' }]));
    });
    const flips = [];
    for (const a in combinerResults.states) {
      const oW = campaignTrail_temp.final_state_results.find(r => r.abbr === a)?.result[0]?.candidate, nW = combinerResults.states[a].newWinner;
      if (oW !== nW && nW === c1.pk) flips.push({ abbr: a, m: combinerResults.states[a].projectedMargin });
    }
    if (flips.length) {
      const fL = flips.sort((a, b) => a.m - b.m).map(s => `${s.abbr} (+${(s.m * 100).toFixed(1)}%)`);
      f.appendChild(cr('div', {}, { marginTop: '8px', padding: '4px', backgroundColor: '#f9f9f9', border: '1px solid #ddd', borderRadius: '3px' }, [
        cr('div', { textContent: `Counties flipped (${flips.length})` }, { fontWeight: 'bold', fontSize: '10px', marginBottom: '3px', textAlign: 'center' }),
        cr('div', { textContent: fL.length > 3 ? Array.from({ length: Math.ceil(fL.length / 3) }, (_, i) => fL.slice(i * 3, i * 3 + 3).join(', ')).join('\n') : fL.join(', ') }, { fontSize: '9px', textAlign: 'center', lineHeight: '1.2', whiteSpace: fL.length > 3 ? 'pre-line' : 'normal' })
      ]));
    } else f.appendChild(cr('div', { textContent: 'No counties flipped by combination' }, { marginTop: '8px', fontSize: '9px', textAlign: 'center', color: '#666', fontStyle: 'italic' }));
    return cr('div', {}, {}, [f]);
  }

  function createCandidateIssueAlignmentLegend(iIdx, cIdx) {
    if (!campaignTrail_temp.issues_json || (iIdx >= campaignTrail_temp.issues_json.length && !showAverageIssueStance)) return null;
    const isA = showAverageIssueStance, iss = isA ? { fields: { name: "Average of all issues" } } : campaignTrail_temp.issues_json[iIdx];
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    let cS = 0, cN = 1;
    if (isA) {
      let t = 0, ct = 0; campaignTrail_temp.issues_json.forEach(i => { const score = getEffectiveCandidateIssueScore(c.pk, i.pk); if (score != null) { t += score; ct++; } });
      cS = ct > 0 ? t / ct : 0; cN = getStanceNumber(cS);
    } else {
      const score = getEffectiveCandidateIssueScore(c.pk, iss.pk);
      if (score == null) return null; cS = score; cN = getStanceNumber(cS);
    }
    let bA = 2, wA = 0, bS = '', wS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const a = isA
        ? (styleCache.candidate_issue_alignment[r.abbr]?.average?.[cIdx]?.alignment ?? 999)
        : (styleCache.candidate_issue_alignment[r.abbr]?.[iIdx]?.[cIdx]?.alignment ?? 999);
      if (a < 999) { if (a < bA) { bA = a; bS = r.abbr; } if (a > wA) { wA = a; wS = r.abbr; } }
    });
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} - ${iss.fields.name}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { innerHTML: `Candidate stance: ${isA ? `${cN}: ${["Very Conservative", "Conservative", "Somewhat Conservative", "Moderate", "Somewhat Liberal", "Liberal", "Very Liberal"][cN - 1]}` : (iss.fields[`stance_${cN}`] || `Stance ${cN}`)} (${cS.toFixed(2)})` }, { fontSize: '9px', marginBottom: '3px', textAlign: 'center', color: '#333', fontWeight: 'bold' }));
    f.appendChild(cr('div', { textContent: `Best: ${bS} (${bA.toFixed(2)}) | Worst: ${wS} (${wA.toFixed(2)})` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([{ color: "#006400", label: "Perfect Sync (0-0.2)" }, { color: "#228B22", label: "Well Aligned (0.2-0.4)" }, { color: "#32CD32", label: "Generally Aligned (0.4-0.6)" }, { color: "#FFD700", label: "Somewhat Off (0.6-0.8)" }, { color: "#FF8C00", label: "Misaligned (0.8-1.0)" }, { color: "#FF4500", label: "Very Misaligned (1.0-1.2)" }, { color: "#8B0000", label: "Completely Opposed (1.2+)" }]));
    return cr('div', {}, {}, [f]);
  }

  function createComparisonAlignmentLegend(iIdx) {
    if (!campaignTrail_temp.issues_json || (iIdx >= campaignTrail_temp.issues_json.length && !showAverageIssueStance)) return null;
    const isA = showAverageIssueStance, iss = isA ? { fields: { name: "Average of all issues" } } : campaignTrail_temp.issues_json[iIdx], cands = getActiveCandidates();
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `Alignment comparison - ${iss.fields.name}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse', marginBottom: '8px' });
    const hR = t.insertRow(); hR.style.backgroundColor = '#f0f0f0';
    [{ t: 'Candidate', a: 'left' }, { t: 'Best match', a: 'center' }].forEach(h => { const c = hR.insertCell(); c.textContent = h.t; Object.assign(c.style, { fontWeight: 'bold', fontSize: '9px', padding: '3px', textAlign: h.a }); });
    selectedComparisonCandidates.filter(i => i < cands.length).forEach(i => {
      const c = cands[i], r = t.insertRow(); let cS = 0;
      if (isA) { let tS = 0, ct = 0; campaignTrail_temp.issues_json.forEach(iss2 => { const score = getEffectiveCandidateIssueScore(c.pk, iss2.pk); if (score != null) { tS += score; ct++; } }); cS = ct > 0 ? tS / ct : 0; }
      else cS = getEffectiveCandidateIssueScore(c.pk, iss.pk) ?? 0;
      const nC = r.insertCell(); nC.style.fontSize = '9px'; nC.style.padding = '3px';
      nC.appendChild(cr('span', {}, { display: 'inline-block', width: '10px', height: '10px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999' }));
      nC.appendChild(document.createTextNode(`${c.fields.last_name} (${cS.toFixed(2)})`));
      let bA = 999, bS = '';
      campaignTrail_temp.final_state_results.forEach(sr => { const a = styleCache.candidate_issue_alignment[sr.abbr]?.[isA ? 'average' : iIdx]?.[i]?.alignment ?? 999; if (a < bA) { bA = a; bS = sr.abbr; } });
      const bsC = r.insertCell(); bsC.textContent = bS ? `${bS} (${bA.toFixed(2)})` : 'N/A'; Object.assign(bsC.style, { fontSize: '9px', padding: '3px', textAlign: 'center' });
    });
    f.appendChild(t);
    f.appendChild(cr('div', {}, { fontSize: '9px', marginTop: '5px' }, [cr('div', { textContent: 'Map shows best-aligned candidate per county' }, { fontWeight: 'bold', marginBottom: '3px', textAlign: 'center' })]));
    return cr('div', {}, {}, [f]);
  }

  function updateLegend() {
    if (!isInElectionMapView()) return;
    let leg = document.getElementById('map_legend');
    if (currentMode === VISUALIZATION_MODES.SOLID && !window._isExporting) { if (leg) leg.style.display = 'none'; return; }
    let cCont;
    if (!leg) {
      leg = cr('div', { id: 'map_legend' }, { position: 'absolute', background: '#f8f8f8', color: '#222', border: '1px solid #aab7c9', padding: '8px', borderRadius: '4px', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', zIndex: '1000', fontSize: '11px' });
      const hnd = cr('div', {}, { height: '20px', marginBottom: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)', borderBottom: '1px solid #ccc', cursor: 'move', marginLeft: '-8px', marginRight: '-8px', marginTop: '-8px', borderRadius: '4px 4px 0 0' }, [cr('span', { textContent: '⋮⋮' }, { color: '#999', fontSize: '12px', letterSpacing: '2px' })]);
      leg.appendChild(hnd);
      cCont = cr('div', { id: 'map_legend_content' }); leg.appendChild(cCont);
      if (legendMoved && legendPosition) { leg.style.left = legendPosition.left + 'px'; leg.style.top = legendPosition.top + 'px'; document.body.appendChild(leg); }
      else {
        const ctrl = document.getElementById('map_controls'), sT = document.documentElement.scrollTop || document.body.scrollTop;
        if (ctrl) {
          leg.style.visibility = 'hidden'; document.body.appendChild(leg);
          const r = ctrl.getBoundingClientRect();
          if ((r.bottom + 15 + leg.offsetHeight) < window.innerHeight) { leg.style.top = (r.bottom + sT + 15) + 'px'; leg.style.left = r.left + 'px'; }
          else if ((r.right + 15 + leg.offsetWidth) < window.innerWidth) { leg.style.top = (r.top + sT) + 'px'; leg.style.left = (r.right + 15) + 'px'; }
          else { leg.style.top = Math.max(sT + 10, r.top + sT - leg.offsetHeight - 15) + 'px'; leg.style.left = r.left + 'px'; }
          leg.style.visibility = 'visible';
        } else { leg.style.top = '350px'; leg.style.left = '20px'; document.body.appendChild(leg); }
      }
      makeDraggable(leg, hnd);
    } else { leg.style.display = 'block'; cCont = document.getElementById('map_legend_content'); }
    leg.style.width = '180px';
    leg.style.maxHeight = '55vh'; leg.style.overflowY = 'auto';

    const spec = getLegendNode(currentMode);
    if (spec) cCont.replaceChildren(spec);
    else cCont.replaceChildren();
  }

  function isInElectionMapView() {
    return document.getElementById('map_container') && document.getElementById('final_election_map_button')?.disabled === true;
  }

  function initVisualization() {
    if (!isInElectionMapView()) {
      if (isInitialized) {
        document.getElementById('map_controls')?.remove();
        document.getElementById('map_legend')?.remove();
        document.getElementById('export_modal')?.remove();
        isInitialized = false; stateUpdateQueue.length = 0;
        styleCache = {}; candidates = [];
      }
      return;
    }
    const map = $('#map_container').data('plugin-usmap');
    if (!map?.stateShapes || !campaignTrail_temp.final_state_results?.length || !campaignTrail_temp.final_overall_results?.length) return;
    if (isInitialized && document.getElementById('map_controls')) return;
    if (!isInitialized) {
      candidates = []; styleCache = {};
      currentMode = VISUALIZATION_MODES.SOLID;
      coalitionTargetState = 'Statewide'; coalitionStateOverrides = {}; coalitionResults = {};
      const active = getActiveCandidates();
      selectedCandidateIndex = Math.min(selectedCandidateIndex, Math.max(0, active.length - 1));
      selectedAlignmentCandidateIndex = Math.min(selectedAlignmentCandidateIndex, Math.max(0, active.length - 1));
      coalitionCandidateIndex = Math.min(coalitionCandidateIndex, Math.max(0, active.length - 1));
      combinedCandidateIndex1 = 0; combinedCandidateIndex2 = Math.min(2, Math.max(0, active.length - 1));
      selectedComparisonCandidates = active.map((_, i) => i).slice(0, 4);
      const c = active[coalitionCandidateIndex];
      const tot = campaignTrail_temp.final_overall_results.reduce((sum, r) => sum + r.popular_votes, 0);
      coalitionVoteShare = tot ? (campaignTrail_temp.final_overall_results.find(r => r.candidate === c?.pk)?.popular_votes || 0) / tot : 0;
      prepareStyles();
      isInitialized = true;
    }
    updateControls(); updateMapStyles(); updateLegend();
    if (!map._customHoverAttached) {
      map.options.mouseover = function (e, d) { d.shape.attr({ fill: d.shape.data('hoverFill') || d.shape.attr('fill') }); if (map.options.click) map.options.click(e, d); return false; };
      map.options.mouseout = function (e, d) { d.shape.attr({ fill: d.shape.data('originalFill') || d.shape.attr('fill') }); return false; };
      map._customHoverAttached = true;
    }
  }

  const targetNode = document.getElementById('game_window');
  if (targetNode) {
    if (window.bobert) window.bobert.disconnect();
    document.getElementById('map_controls')?.remove();
    document.getElementById('map_legend')?.remove();
    window.bobert = new MutationObserver(initVisualization);
    window.bobert.observe(targetNode, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
    initVisualization();
  }
})();
//#endcode

campaignTrail_temp.jet_data = [{
    "nicknames": {
        "8000": "Sayed",
        "8001": "Rogers",
        "8002": "Christensen",
        "8003": "Long/Others"
    },
    "banner_data": {
        "canName": "",
        "canImage": "",
        "runName": "",
        "runImage": "",
        "signColor": "#00287E",
        "signBorderColor": "#86473F"
    },
    "mapping_data": {
        "dx": -232,
        "dy": -38.46,
        "x": 563.86,
        "y": 632.41
    },
    "player_candidate": 8000,
    "mapping_enabled": true,
    "endings_enabled": true,
    "ending_data": {
        "1797039566063": {
            "id": 1797039566063,
            "variable": 0,
            "operator": ">",
            "amount": 0,
            "endingTitle": "ABDUL EL-SAYED WINS 2026 MICHIGAN SENATE ELECTION!!",
            "endingSubtitle": "DETROIT, MICHIGAN -- NOVEMBER 3, 2026",
            "endingImage": "https://npr.brightspotcdn.com/dims4/default/4ba406a/2147483647/strip/true/crop/4006x2441%2B0%2B0/resize/880x536%21/quality/90/?url=https%3A%2F%2Fnpr.brightspotcdn.com%2Fdims3%2Fdefault%2Fstrip%2Ffalse%2Fcrop%2F4006x2441+0+0%2Fresize%2F4006x2441%21%2Fquality%2F85%2Fformat%2Fwebp%2F%3Furl%3Dhttp%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Fd6%2F54%2F11f2e0ef47f8b35d8664ee5fd6af%2Fgettyimages-2302991445.jpg",
            "endingText": "<p>Tonight, Michigan made history. After a hard-fought campaign, you've defeated Big Rogers to become the next United States senator from Michigan!</p><p>You traveled across the state, making the case that healthcare is a human right, that working families deserve an economy that works for them, and that government should answer to ordinary people, not some corporate investments, and... it paid off!</p><p>Your victory represents a remarkable breakthrough for Michigan progressives and a major upset in a race that many political observers had considered too close to call. Really, he had you down 3% and now you've overcome him! But, to be honest, this was definitely quite the year for Democrats. It's good you surfed the blue wave and achieved greatness.</p><p>As the celebrations for you continue in Detroit, one thing is clear: Michigan has sent a new voice to Washington. Let's go, Sayed!!!</p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"win\",\n    \"title\": \"ABDUL EL-SAYED WINS 2026 MICHIGAN SENATE ELECTION!!\",\n    \"subtitle\": \"DETROIT, MICHIGAN -- NOVEMBER 3, 2026\",\n    \"content\": \"<p>Tonight, Michigan made history. After a hard-fought campaign, you've defeated Big Rogers to become the next United States senator from Michigan!</p><p>You traveled across the state, making the case that healthcare is a human right, that working families deserve an economy that works for them, and that government should answer to ordinary people, not some corporate investments, and... it paid off!</p><p>Your victory represents a remarkable breakthrough for Michigan progressives and a major upset in a race that many political observers had considered too close to call. Really, he had you down 3% and now you've overcome him! But, to be honest, this was definitely quite the year for Democrats. It's good you surfed the blue wave and achieved greatness.</p><p>As the celebrations for you continue in Detroit, one thing is clear: Michigan has sent a new voice to Washington. Let's go, Sayed!!!</p>\",\n    \"image\": \"https://npr.brightspotcdn.com/dims4/default/4ba406a/2147483647/strip/true/crop/4006x2441%2B0%2B0/resize/880x536%21/quality/90/?url=https%3A%2F%2Fnpr.brightspotcdn.com%2Fdims3%2Fdefault%2Fstrip%2Ffalse%2Fcrop%2F4006x2441+0+0%2Fresize%2F4006x2441%21%2Fquality%2F85%2Fformat%2Fwebp%2F%3Furl%3Dhttp%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Fd6%2F54%2F11f2e0ef47f8b35d8664ee5fd6af%2Fgettyimages-2302991445.jpg\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"15985\",\n    \"answerConditionAnswers\": \"15985, 15989\",\n    \"audio\": {\n      \"title\": \"Beautiful Day \",\n      \"artist\": \"U2\",\n      \"cover\": \"https://www.irishtimes.com/resizer/v2/RXHNQCJGOQHE6RLEK5Q25377YA.jpg?auth=ed03139fae9aaa5bdb0c2f7edce277dc9ce8ee3f1f77bfc4ba7ccf8791ad3ef8&height=1600&smart=true&width=1600\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093043107-8dc2c3c8-d81d-44e0-b918-5d14896af741.mp3\"\n    }\n  },\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"win\",\n    \"title\": \"\\\"You can just go on and call me Senator.\\\"\",\n    \"subtitle\": \"\\\"Gimme three months and his golf buddies in Florida wouldn’t even vote for him. \\\"\",\n    \"content\": \"<p>\\\"JD, Habibi! There is this delicious irony in the fact that you're constitutionally obligated to swear me in January. So you know what that means? Wolverine one, Buckeye zero. Donald, look, I know you struggled with my name. So after JD swears me in January, you could just go on and call me Senator.\\\"</p><p>\\\"To the Super PACs and special interests who tried to beat us, we are coming for your system of politics. To APAC who spent $42 million against us, thank you for giving me the opportunity to beat you twice. And I want to say something here. See, they try to call you hateful if you believe that Palestinian kids should get to grow up in the land of their forefathers, you will not be murdered by our tax dollars. If you believe in equal rights to peace, dignity and self-determination, that's not hate, it's love.\\\"</p><p>\\\"This work is bigger than one senator. It's about changing the face of our politics. So please do not send me to DC all by myself. All right, I need y'all to come with me. Winning a single US Senate seat was never the goal.\\\"</p>\",\n    \"image\": \"https://npr.brightspotcdn.com/dims4/default/03db630/2147483647/strip/true/crop/2403x1602%2B0%2B0/resize/880x587%21/quality/90/?url=https%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F74%2Fe4%2F16a433b2401b92569b9db0209427%2Fap26308252089682.jpg\",\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 7,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"WHAT DID HE SEE?!?!?!?!\",\n    \"subtitle\": \"\\\"I’ll smoke him by 7. Bet on it.\\\"\",\n    \"content\": \"<p>Akhi, are you some typa fortune-teller? \\\"I'll smoke him by 7\\\" you said, and yes you did! You made me a lotta cash on Kalshi, my guy... anyways, enjoy your Senate term!</p>\",\n    \"image\": \"https://media.discordapp.net/attachments/1054255630677966889/1581133232655564820/image.png?ex=6b2fccd2&is=6b2e7b52&hm=b7fb88415a6faf9534cd9dc56ae58a39aee25e1323a6c5a1f6b347380a27b097&format=webp&quality=lossless&width=416&height=512\",\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
            "audioTitle": "Beautiful Day ",
            "audioArtist": "U2",
            "audioCover": "https://www.irishtimes.com/resizer/v2/RXHNQCJGOQHE6RLEK5Q25377YA.jpg?auth=ed03139fae9aaa5bdb0c2f7edce277dc9ce8ee3f1f77bfc4ba7ccf8791ad3ef8&height=1600&smart=true&width=1600",
            "audioUrl": "https://www.image2url.com/r2/default/audio/1797093043107-8dc2c3c8-d81d-44e0-b918-5d14896af741.mp3",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "transparent",
            "endingTextColor": "#ffffff",
            "variableConditionOperator": "AND",
            "outcomeCondition": "win",
            "answerConditionType": "not_has",
            "answerConditionAnswer": "15985",
            "answerConditionAnswers": "15985, 15989",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        },
        "1797090615472": {
            "id": 1797090615472,
            "variable": 0,
            "operator": ">",
            "amount": 0,
            "endingTitle": "HALEY STEVENS CONCEDES SENATE SEAT TO MIKE ROGERS",
            "endingSubtitle": "How could this happen?",
            "endingImage": "https://static.politico.com/3b/e9/f1daf64949928b1776673a1caba2/u-s-congress-37720.jpg",
            "endingText": "<p>You lose the nomination, not by a lot, but very narrowly. Somehow, some way, maybe by a miracle, Mike Rogers has flipped the seat!</p><p>The transition from primary season to the general election might've proved difficult, as Democrats struggled to present a unified front without you. Rogers seemed to have capitalized on the divided political environment, and gotten one up on Haley Stevens.</p><p>Yeah, this must be quite sad sitting at home. Having lost the nomination, you now watch the party lose the seat. Big Rogers is headed for Washington. Mrs. Stevens is headed home...</p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"loss\",\n    \"title\": \"HALEY STEVENS CONCEDES SENATE SEAT TO MIKE ROGERS\",\n    \"subtitle\": \"How could this happen?\",\n    \"content\": \"<p>You lose the nomination, not by a lot, but very narrowly. Somehow, some way, maybe by a miracle, Mike Rogers has flipped the seat!</p><p>The transition from primary season to the general election might've proved difficult, as Democrats struggled to present a unified front without you. Rogers seemed to have capitalized on the divided political environment, and gotten one up on Haley Stevens.</p><p>Yeah, this must be quite sad sitting at home. Having lost the nomination, you now watch the party lose the seat. Big Rogers is headed for Washington. Mrs. Stevens is headed home...</p>\",\n    \"image\": \"https://static.politico.com/3b/e9/f1daf64949928b1776673a1caba2/u-s-congress-37720.jpg\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"15985\",\n    \"answerConditionAnswers\": \"15985, 15989\",\n    \"audio\": {\n      \"title\": \"The Scientist\",\n      \"artist\": \"Coldplay\",\n      \"cover\": \"https://cdn.shoplightspeed.com/shops/634895/files/70936944/coldplay-a-rush-of-blood-to-the-head-clear-vinyl.jpg\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093022921-a9f2e85f-e5f1-4b60-bda1-95e8ecf4e796.mp3\"\n    }\n  }\n]",
            "audioTitle": "The Scientist",
            "audioArtist": "Coldplay",
            "audioCover": "https://cdn.shoplightspeed.com/shops/634895/files/70936944/coldplay-a-rush-of-blood-to-the-head-clear-vinyl.jpg",
            "audioUrl": "https://www.image2url.com/r2/default/audio/1797093022921-a9f2e85f-e5f1-4b60-bda1-95e8ecf4e796.mp3",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "transparent",
            "endingTextColor": "#f7f7f7",
            "variableConditionOperator": "AND",
            "outcomeCondition": "loss",
            "answerConditionType": "has",
            "answerConditionAnswer": "15985",
            "answerConditionAnswers": "15985, 15989",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        },
        "1797091339674": {
            "id": 1797091339674,
            "variable": 0,
            "operator": ">",
            "amount": 0,
            "endingTitle": "HALEY STEVENS WINS 2026 MICHIGAN SENATE ELECTION!",
            "endingSubtitle": "Welp, in the end, the Democrats still win. Or no?",
            "endingImage": "https://image.bastillepost.com/1200x/wp-content/uploads/global/2026/08/d225039fb83645478b0893878b3af043_Election_2_26_Michigan_Senate_6394_.jpg.webp",
            "endingText": "<p>Woah! Democrats have held Michigan's U.S. Senate seat, with Haley Stevens defeating Mike Rogers in a closely watched general election.</p><p>After winning the Democratic nomination against El-Sayed, she seemed to have run a very successful campaign. In the closing weeks, it looked pretty competitive, but she ultimately rode the blue wave and secured victory.</p><p>For you, this could be consolation after your primary defeat. At least the blues won! Imagine if they didn't...</p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"win\",\n    \"title\": \"HALEY STEVENS WINS 2026 MICHIGAN SENATE ELECTION!\",\n    \"subtitle\": \"Welp, in the end, the Democrats still win. Or no?\",\n    \"content\": \"<p>Woah! Democrats have held Michigan's U.S. Senate seat, with Haley Stevens defeating Mike Rogers in a closely watched general election.</p><p>After winning the Democratic nomination against El-Sayed, she seemed to have run a very successful campaign. In the closing weeks, it looked pretty competitive, but she ultimately rode the blue wave and secured victory.</p><p>For you, this could be consolation after your primary defeat. At least the blues won! Imagine if they didn't...</p>\",\n    \"image\": \"https://image.bastillepost.com/1200x/wp-content/uploads/global/2026/08/d225039fb83645478b0893878b3af043_Election_2_26_Michigan_Senate_6394_.jpg.webp\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"15989\",\n    \"answerConditionAnswers\": \"15985, 15989\",\n    \"audio\": {\n      \"title\": \"All These Things That I've Done\",\n      \"artist\": \"The Killers\",\n      \"cover\": \"https://upload.wikimedia.org/wikipedia/en/0/0a/All-These-Things-That-I%27ve-Done.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093018601-703431c9-0ced-4014-8de9-b9b098044db3.mp3\"\n    }\n  }\n]",
            "audioTitle": "All These Things That I've Done",
            "audioArtist": "The Killers",
            "audioCover": "https://upload.wikimedia.org/wikipedia/en/0/0a/All-These-Things-That-I%27ve-Done.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
            "audioUrl": "https://www.image2url.com/r2/default/audio/1797093018601-703431c9-0ced-4014-8de9-b9b098044db3.mp3",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "transparent",
            "endingTextColor": "#ffffff",
            "variableConditionOperator": "AND",
            "outcomeCondition": "win",
            "answerConditionType": "has",
            "answerConditionAnswer": "15989",
            "answerConditionAnswers": "15985, 15989",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        },
        "1797092080487": {
            "id": 1797092080487,
            "variable": 0,
            "operator": ">",
            "amount": 0,
            "endingTitle": "MIKE ROGERS WINS 2026 MICHIGAN SENATE ELECTION!",
            "endingSubtitle": "DETROIT, MICHIGAN -- NOVEMBER 3, 2026",
            "endingImage": "https://bc.gmg.io/image/upload/q_auto%2Cc_lfill%2Cw_2560%2Ch_1707%2Cf_webp/media/gmg/CPVWRNHJBNB6FNHRZBWA6OJE2Q.jpg?api_key=ksat_9a37fc89631abedf",
            "endingText": "<p>Oof. Michigan stayed up late... and in the end the seat went the other way. Rogers flipped the seat Democrats have held for YEARS! Detroit probably held for you, as did the suburbs and the college towns, but it wasn't enough. The blue wave... was a failure for Michigan.</p><p>Some point to a close, hard-fought campaign that never stopped making its case. Others wonder if a different nominee would've changed this. Haley Stevens? Who knows?</p><p>I guess it wasn't for nothing. It brought thousands of new voters and pushed Medicare for All. You might just go back to public health work. 2 years, 6 years... something could come next! Look for your next fight. Don't give up hope!</p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"loss\",\n    \"title\": \"MIKE ROGERS WINS 2026 MICHIGAN SENATE ELECTION!\",\n    \"subtitle\": \"DETROIT, MICHIGAN -- NOVEMBER 3, 2026\",\n    \"content\": \"<p>Oof. Michigan stayed up late... and in the end the seat went the other way. Rogers flipped the seat Democrats have held for YEARS! Detroit probably held for you, as did the suburbs and the college towns, but it wasn't enough. The blue wave... was a failure for Michigan.</p><p>Some point to a close, hard-fought campaign that never stopped making its case. Others wonder if a different nominee would've changed this. Haley Stevens? Who knows?</p><p>I guess it wasn't for nothing. It brought thousands of new voters and pushed Medicare for All out more to the mainst. You might just go back to public health work. 2 years, 6 years... something could come next! Look for your next fight. Don't give up hope!</p>\",\n    \"image\": \"https://bc.gmg.io/image/upload/q_auto%2Cc_lfill%2Cw_2560%2Ch_1707%2Cf_webp/media/gmg/CPVWRNHJBNB6FNHRZBWA6OJE2Q.jpg?api_key=ksat_9a37fc89631abedf\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"15989\",\n    \"answerConditionAnswers\": \"15989, 15985\",\n    \"audio\": {\n      \"title\": \"Hurt\",\n      \"artist\": \"Johnny Cash\",\n      \"cover\": \"https://cdn.shopify.com/s/files/1/0473/2760/8990/files/Ny0yNzc3LmpwZWc.jpg?v=1774006284\",\n      \"url\": \"https://www.image2url.com/r2/default/audio/1797093025205-c1f4661b-3a6c-47b1-a3eb-d52556f90328.mp3\"\n    }\n  }\n]",
            "audioTitle": "Hurt",
            "audioArtist": "Johnny Cash",
            "audioCover": "https://cdn.shopify.com/s/files/1/0473/2760/8990/files/Ny0yNzc3LmpwZWc.jpg?v=1774006284",
            "audioUrl": "https://www.image2url.com/r2/default/audio/1797093025205-c1f4661b-3a6c-47b1-a3eb-d52556f90328.mp3",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "transparent",
            "endingTextColor": "#ffffff",
            "variableConditionOperator": "AND",
            "outcomeCondition": "loss",
            "answerConditionType": "not_has",
            "answerConditionAnswer": "15989",
            "answerConditionAnswers": "15989, 15985",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        }
    },
    "cyoa_enabled": true,
    "cyoa_data": {
        "1797094697897": {
            "triggers": [
                15985,
                15989
            ],
            "question": 15978,
            "id": 1797094697897,
            "action": "skipElectionNight"
        },
        "1797957773797": {
            "triggers": [
                170021
            ],
            "question": 16205,
            "id": 1797957773797
        }
    },
    "cyoa_candidate_switches": {
        "1797094425905": {
            "id": 1797094425905,
            "triggers": [
                15985,
                15989
            ],
            "candidate": "8000",
            "first_name": "Haley",
            "last_name": "Stevens",
            "color_hex": "#00bfff"
        }
    }
}
]
