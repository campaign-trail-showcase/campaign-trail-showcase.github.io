
// Generated mapping code
(function(e,t,n,r,i){function s(e,t,n,r){r=r instanceof Array?r:[];var i={};for(var s=0;s<r.length;s++){i[r[s]]=true}var o=function(e){this.element=e};o.prototype=n;e.fn[t]=function(){var n=arguments;var r=this;this.each(function(){var s=e(this);var u=s.data("plugin-"+t);if(!u){u=new o(s);s.data("plugin-"+t,u);if(u._init){u._init.apply(u,n)}}else if(typeof n[0]=="string"&&n[0].charAt(0)!="_"&&typeof u[n[0]]=="function"){var a=Array.prototype.slice.call(n,1);var f=u[n[0]].apply(u,a);if(n[0]in i){r=f}}});return r}}var o=370,u=215,a=10;var f={stateStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},stateHoverStyles:{fill:"#33c",stroke:"#000",scale:[1.1,1.1]},stateSpecificStyles:{},stateSpecificHoverStyles:{},click:null,mouseover:null,mouseout:null,clickState:{},mouseoverState:{},mouseoutState:{},showLabels:true,labelWidth:20,labelHeight:15,labelGap:6,labelRadius:3,labelBackingStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},labelBackingHoverStyles:{fill:"#33c",stroke:"#000"},stateSpecificLabelBackingStyles:{},stateSpecificLabelBackingHoverStyles:{},labelTextStyles:{fill:"#fff",stroke:"none","font-weight":300,"stroke-width":0,"font-size":"10px"},labelTextHoverStyles:{},stateSpecificLabelTextStyles:{},stateSpecificLabelTextHoverStyles:{}};var l={_init:function(t){this.options={};e.extend(this.options,f,t);var n=this.element.width();var i=this.element.height();var s=this.element.width()/o;var l=this.element.height()/u;this.scale=Math.min(s,l);this.labelAreaWidth=Math.ceil(a/this.scale);var c=o+Math.max(0,this.labelAreaWidth-a);this.paper=r(this.element.get(0),c,u);this.paper.setSize(n,i);this.paper.setViewBox(-31.67, 9.79, 1004.74, 596.32, false);this.stateHitAreas={};this.stateShapes={};this.topShape=null;this._initCreateStates();this.labelShapes={};this.labelTexts={};this.labelHitAreas={};if(this.options.showLabels){this._initCreateLabels()}},_initCreateStates:function(){var t=this.options.stateStyles;var n=this.paper;var r={"AL":"m 628.5,466.4 0.6,0.2 1.3,-2.7 1.5,-4.4 2.3,0.6 3.1,6 v 1 l -2.7,1.9 2.7,0.3 5.2,-2.5 -0.3,-7.6 -2.5,-1.8 -2,-2 0.4,-4 10.5,-1.5 25.7,-2.9 6.7,-0.6 5.6,0.1 -0.5,-2.2 -1.5,-0.8 -0.9,-1.1 1,-2.6 -0.4,-5.2 -1.6,-4.5 0.8,-5.1 1.7,-4.8 -0.2,-1.7 -1.8,-0.7 -0.5,-3.6 -2.7,-3.4 -2,-6.5 -1.4,-6.7 -1.8,-5 -3.8,-16 -3.5,-7.9 -0.8,-5.6 0.1,-2.2 -9,0.8 -23.4,2.2 -12.2,0.8 -0.2,6.4 0.2,16.7 -0.7,31 -0.3,14.1 2.8,18.8 1.6,14.7 z", "AR":"m 587.3,346.1 -6.4,-0.7 0.9,-3.1 3.1,-2.6 0.6,-2.3 -1.8,-2.9 -31.9,1.2 -23.3,0.7 -23.6,0.3 1.5,6.9 0.1,8.5 1.4,10.9 0.3,38.2 2.1,1.6 3,-1.2 2.9,1.2 0.4,10.1 25.2,-0.2 26.8,-0.8 0.9,-1.9 -0.3,-3.8 -1.7,-3.1 1.5,-1.4 -1.4,-2.2 0.7,-2.4 1.1,-5.9 2.7,-2.3 -0.8,-2.2 4,-5.6 2.5,-1.1 -0.1,-1.7 -0.5,-1.7 2.9,-5.8 2.5,-1.1 0.2,-3.3 2.1,-1.4 0.9,-4.1 -1.4,-4 4.2,-2.4 0.3,-2.1 1.2,-4.2 0.9,-3.1 z", "CA":"m 122.7,385.9 -19.7,-2.7 -10,-1.5 -0.5,-1.8 v -9.4 l -0.3,-3.2 -2.6,-4.2 -0.8,-2.3 -3.9,-4.2 -2.9,-4.7 -2.7,-0.2 -3.2,-0.8 -0.3,-1 1.5,-0.6 -0.6,-3.2 -1.5,-2.1 -4.8,-0.8 -3.9,-2.1 -1.1,-2.3 -2.6,-4.8 -2.9,-3.1 H 57 l -3.9,-2.1 -4.5,-1.8 -4.2,-0.5 -2.4,-2.7 0.5,-1.9 1.8,-7.1 0.8,-1.9 v -2.4 l -1.6,-1 -0.5,-2.9 -1.5,-2.6 -3.4,-5.8 -1.3,-3.1 -1.5,-4.7 -1.6,-5.3 -3.2,-4.4 -0.5,-2.9 0.8,-3.9 h 1.1 l 2.1,-1.6 1.1,-3.6 -1,-2.7 -2.7,-0.5 -1.9,-2.6 -2.1,-3.7 -0.2,-8.2 0.6,-1.9 0.6,-2.3 0.5,-2.4 -5.7,-6.3 V 236 l 0.3,-0.5 0.3,-3.2 -1.3,-4 -2.3,-4.8 -2.7,-4.5 -1.8,-3.9 1,-3.7 0.6,-5.8 1.8,-3.1 0.3,-6.5 -1.1,-3.6 -1.6,-4.2 -2.7,-4.2 0.8,-3.2 1.5,-4.2 1.8,-0.8 0.3,-1.1 3.1,-2.6 5.2,-11.8 0.2,-7.4 1.69,-4.9 38.69,11.8 25.6,6.6 -8,31.3 -8.67,33.1 12.63,19.2 42.16,62.3 17.1,26.1 -0.4,3.1 2.8,5.2 1.1,5.4 1,1.5 0.7,0.6 -0.2,1.4 -1.4,1 -3.4,1.6 -1.9,2.1 -1.7,3.9 -0.5,4.7 -2.6,2.5 -2.3,1.1 -0.1,6.2 -0.6,1.9 1,1.7 3,0.3 -0.4,1.6 -1.4,2 -3.9,0.6 z M 48.8,337 l 1.3,1.5 -0.2,1.3 -3.2,-0.1 -0.6,-1.2 -0.6,-1.5 z m 1.9,0 1.2,-0.6 3.6,2.1 3.1,1.2 -0.9,0.6 -4.5,-0.2 -1.6,-1.6 z m 20.7,19.8 1.8,2.3 0.8,1 1.5,0.6 0.6,-1.5 -1,-1.8 -2.7,-2 -1.1,0.2 v 1.2 z m -1.4,8.7 1.8,3.2 1.2,1.9 -1.5,0.2 -1.3,-1.2 c 0,0 -0.7,-1.5 -0.7,-1.9 v -2.2 z", "CO":"m 380.2,235.5 -36,-3.5 -79.1,-8.6 -2.2,22.1 -7,50.4 -1.9,13.7 34,3.9 37.5,4.4 34.7,3 14.3,0.6 z", "CT":"m 852,190.9 3.6,-3.2 1.9,-2.1 0.8,0.6 2.7,-1.5 5.2,-1.1 7,-3.5 -0.6,-4.2 -0.8,-4.4 -1.6,-6 -4.3,1.1 -21.8,4.7 0.6,3.1 1.5,7.3 v 8.3 l -0.9,2.1 1.7,2.2 z", "DE":"m 834.4,247.2 -1,0.5 -3.6,-2.4 -1.8,-4.7 -1.9,-3.6 -2.3,-1 -2.1,-3.6 0.5,-2 0.5,-2.3 0.1,-1.1 -0.6,0.1 -1.7,1 -2,1.7 -0.2,0.3 1.4,4.1 2.3,5.6 3.7,16.1 5,-0.3 6,-1.1 z", "FL":"m 750.2,445.2 -5.2,-0.7 -0.7,0.8 1.5,4.4 -0.4,5.2 -4.1,-1 -0.2,-2.8 H 737 l -5.3,0.7 -32.4,1.9 -8.2,-0.3 -1.7,-1.7 -2.5,-4.2 H 681 l -6.6,0.5 -35.4,4.2 -0.3,2.8 1.6,1.6 2.9,2 0.3,8.4 3.3,-0.6 6,-2.1 6,-0.5 4.4,-0.6 7.6,1.8 8.1,3.9 1.6,1.5 2.9,1.1 1.6,1.9 0.3,2.7 3.2,-1.3 h 3.9 l 3.6,-1.9 3.7,-3.6 3.1,0.2 0.5,-1.1 -0.8,-1 0.2,-1.9 4,-0.8 h 2.6 l 2.9,1.5 4.2,1.5 2.4,3.7 2.7,1 1.1,3.4 3.4,1.6 1.6,2.6 1.9,0.6 5.2,1.3 1.3,3.1 3,3.7 v 9.5 l -1.5,4.7 0.3,2.7 1.3,4.8 1.8,4 0.8,-0.5 1.5,-4.5 -2.6,-1 -0.3,-0.6 1.6,-0.6 4.5,1 0.2,1.6 -3.2,5.5 -2.1,2.4 3.6,3.7 2.6,3.1 2.9,5.3 2.9,3.9 2.1,5 1.8,0.3 1.6,-2.1 1.8,1.1 2.6,4 0.6,3.6 3.1,4.4 0.8,-1.3 3.9,0.3 3.6,2.3 3.4,5.2 0.8,3.4 0.3,2.9 1.1,1 1.3,0.5 2.4,-1 1.5,-1.6 3.9,-0.2 3.1,-1.5 2.7,-3.2 -0.5,-1.9 -0.3,-2.4 0.6,-1.9 -0.3,-1.9 2.4,-1.3 0.3,-3.4 -0.6,-1.8 -0.5,-12 -1.3,-7.6 -4.5,-8.2 -3.6,-5.8 -2.6,-5.3 -2.9,-2.9 -2.9,-7.4 0.7,-1.4 1.1,-1.3 -1.6,-2.9 -4,-3.7 -4.8,-5.5 -3.7,-6.3 -5.3,-9.4 -3.7,-9.7 -2.3,-7.3 z m 17.7,132.7 2.4,-0.6 1.3,-0.2 1.5,-2.3 2.3,-1.6 1.3,0.5 1.7,0.3 0.4,1.1 -3.5,1.2 -4.2,1.5 -2.3,1.2 z m 13.5,-5 1.2,1.1 2.7,-2.1 5.3,-4.2 3.7,-3.9 2.5,-6.6 1,-1.7 0.2,-3.4 -0.7,0.5 -1,2.8 -1.5,4.6 -3.2,5.3 -4.4,4.2 -3.4,1.9 z", "GA":"m 750.2,444.2 -5.6,-0.7 -1.4,1.6 1.6,4.7 -0.3,3.9 -2.2,-0.6 -0.2,-3 h -5.2 l -5.3,0.7 -32.3,1.9 -7.7,-0.3 -1.4,-1.2 -2.5,-4.3 -0.8,-3.3 -1.6,-0.9 -0.5,-0.5 0.9,-2.2 -0.4,-5.5 -1.6,-4.5 0.8,-4.9 1.7,-4.8 -0.2,-2.5 -1.9,-0.7 -0.4,-3.2 -2.8,-3.5 -1.9,-6.2 -1.5,-7 -1.7,-4.8 -3.8,-16 -3.5,-8 -0.8,-5.3 0.1,-2.3 3.3,-0.3 13.6,-1.6 18.6,-2 6.3,-1.1 0.5,1.4 -2.2,0.9 -0.9,2.2 0.4,2 1.4,1.6 4.3,2.7 3.2,-0.1 3.2,4.7 0.6,1.6 2.3,2.8 0.5,1.7 4.7,1.8 3,2.2 2.3,3 2.3,1.3 2,1.8 1.4,2.7 2.1,1.9 4.1,1.8 2.7,6 1.7,5.1 2.8,0.7 2.1,1.9 2,5.7 2.9,1.6 1.7,-0.8 0.4,1.2 -3.3,6.2 0.5,2.6 -1.5,4.2 -2.3,10 0.8,6.3 z", "IA":"m 556.8,183.6 2.1,2.1 0.3,0.7 -2,3 0.3,4 2.6,4.1 3.1,1.6 2.4,0.3 0.9,1.8 0.2,2.4 2.5,1 0.9,1.1 0.5,1.6 3.8,3.3 0.6,1.9 -0.7,3 -1.7,3.7 -0.6,2.4 -2.1,1.6 -1.6,0.5 -5.7,1.5 -1.6,4.8 0.8,1.8 1.7,1.5 -0.2,3.5 -1.9,1.4 -0.7,1.8 v 2.4 l -1.4,0.4 -1.7,1.4 -0.5,1.7 0.4,1.7 -1.3,1 -2.3,-2.7 -1.4,-2.8 -8.3,0.8 -10,0.6 -49.2,1.2 -1.6,-4.3 -0.4,-6.7 -1.4,-4.2 -0.7,-5.2 -2.2,-3.7 -1,-4.6 -2.7,-7.8 -1.1,-5.6 -1.4,-1.9 -1.3,-2.9 1.7,-3.8 1.2,-6.1 -2.7,-2.2 -0.3,-2.4 0.7,-2.4 1.8,-0.3 61.1,-0.6 21.2,-0.7 z", "IL":"m 618.7,214.3 -0.8,-2.6 -1.3,-3.7 -1.6,-1.8 -1.5,-2.6 -0.4,-5.5 -15.9,1.8 -17.4,1 h -12.3 l 0.2,2.1 2.2,0.9 1.1,1.4 0.4,1.4 3.9,3.4 0.7,2.4 -0.7,3.3 -1.7,3.7 -0.8,2.7 -2.4,1.9 -1.9,0.6 -5.2,1.3 -1.3,4.1 0.6,1.1 1.9,1.8 -0.2,4.3 -2.1,1.6 -0.5,1.3 v 2.8 l -1.8,0.6 -1.4,1.2 -0.4,1.2 0.4,2 -1.6,1.3 -0.9,2.8 0.3,3.9 2.3,7 7,7.6 5.7,3.7 v 4.4 l 0.7,1.2 6.6,0.6 2.7,1.4 -0.7,3.5 -2.2,6.2 -0.8,3 2,3.7 6.4,5.3 4.8,0.8 2.2,5.1 2,3.4 -0.9,2.8 1.5,3.8 1.7,2.1 1.6,-0.3 1,-2.2 2.4,-1.7 2.8,-1 6.1,2.5 0.5,-0.2 v -1.1 l -1.2,-2.7 0.4,-2.8 2.4,-1.6 3.4,-1.2 -0.5,-1.3 -0.8,-2 1.2,-1.3 1,-2.7 v -4 l 0.4,-4.9 2.5,-3 1.8,-3.8 2.5,-4 -0.5,-5.3 -1.8,-3.2 -0.3,-3.3 0.8,-5.3 -0.7,-7.2 -1.1,-15.8 -1.4,-15.3 -0.9,-11.7 z", "IN":"m 622.9,216.1 1.5,1 1.1,-0.3 2.1,-1.9 2.5,-1.8 14.3,-1.1 18.4,-1.8 1.6,15.5 4.9,42.6 -0.6,2.9 1.3,1.6 0.2,1.3 -2.3,1.6 -3.6,1.7 -3.2,0.4 -0.5,4.8 -4.7,3.6 -2.9,4 0.2,2.4 -0.5,1.4 h -3.5 l -1.4,-1.7 -5.2,3 0.2,3.1 -0.9,0.2 -0.5,-0.9 -2.4,-1.7 -3.6,1.5 -1.4,2.9 -1.2,-0.6 -1.6,-1.8 -4.4,0.5 -5.7,1 -2.5,1.3 v -2.6 l 0.4,-4.7 2.3,-2.9 1.8,-3.9 2.7,-4.2 -0.5,-5.8 -1.8,-3.1 -0.3,-3.2 0.8,-5.3 -0.7,-7.1 -0.9,-12.6 -2.5,-30.1 z", "KS":"m 485.9,259.5 -43.8,-0.6 -40.6,-1.2 -21.7,-0.9 -4.3,64.8 24.3,1 44.7,2.1 46.3,0.6 12.6,-0.3 0.7,-35 -1.2,-11.1 -2.5,-2 -2.4,-3 -2.3,-3.6 0.6,-3 1.7,-1.4 v -2.1 l -0.8,-0.7 -2.6,-0.2 -3.5,-3.4 z", "KY":"m 607.2,331.8 12.6,-0.7 0.1,-4.1 h 4.3 l 30.4,-3.2 45.1,-4.3 5.6,-3.6 3.9,-2.1 0.1,-1.9 6,-7.8 4.1,-3.6 2.1,-2.4 -3.3,-2 -2.5,-2.7 -3,-3.8 -0.5,-2.2 -2.6,-1.4 -0.9,-1.9 -0.2,-6.1 -2.6,-2 -1.9,-1.1 -0.5,-2.3 -1.3,0.2 -2,1.2 -2.5,2.7 -1.9,-1.7 -2.5,-0.5 -2.4,1.4 h -2.3 l -1.8,-2 -5.6,-0.1 -1.8,-4.5 -2.9,-1.5 -2.1,0.8 -4.2,0.2 -0.5,2.1 1.2,1.5 0.3,2.1 -2.8,2 -3.8,1.8 -2.6,0.4 -0.5,4.5 -4.9,3.6 -2.6,3.7 0.2,2.2 -0.9,2.3 -4.5,-0.1 -1.3,-1.3 -3.9,2.2 0.2,3.3 -2.4,0.6 -0.8,-1.4 -1.7,-1.2 -2.7,1.1 -1.8,3.5 -2.2,-1 -1.4,-1.6 -3.7,0.4 -5.6,1 -2.8,1.3 -1.2,3.4 -1,1 1.5,3.7 -4.2,1.4 -1.9,1.4 -0.4,2.2 1.2,2.4 v 2.2 l -1.6,0.4 -6.1,-2.5 -2.3,0.9 -2,1.4 -0.8,1.8 1.7,2.4 -0.9,1.8 -0.1,3.3 -2.4,1.3 -2.1,1.7 z", "LA":"m 526.9,485.9 8.1,-0.3 10.3,3.6 6.5,1.1 3.7,-1.5 3.2,1.1 3.2,1 0.8,-2.1 -3.2,-1.1 -2.6,0.5 -2.7,-1.6 0.8,-1.5 3.1,-1 1.8,1.5 1.8,-1 3.2,0.6 1.5,2.4 0.3,2.3 4.5,0.3 1.8,1.8 -0.8,1.6 -1.3,0.8 1.6,1.6 8.4,3.6 3.6,-1.3 1,-2.4 2.6,-0.6 1.8,-1.5 1.3,1 0.8,2.9 -2.3,0.8 0.6,0.6 3.4,-1.3 2.3,-3.4 0.8,-0.5 -2.1,-0.3 0.8,-1.6 -0.2,-1.5 2.1,-0.5 1.1,-1.3 0.6,0.8 0.6,3.1 4.2,0.6 4,1.9 1,1.5 h 2.9 l 1.1,1 2.3,-3.1 V 493 h -1.3 l -3.4,-2.7 -5.8,-0.8 -3.2,-2.3 1.1,-2.7 2.3,0.3 0.2,-0.6 -1.8,-1 v -0.5 h 3.2 l 1.8,-3.1 -1.3,-1.9 -0.3,-2.7 -1.5,0.2 -1.9,2.1 -0.6,2.6 -3.1,-0.6 -1,-1.8 1.8,-1.9 1.9,-1.7 -2.2,-6.5 -3.4,-3.4 1,-7.3 -0.2,-0.5 -1.3,0.2 -33.1,1.4 -0.8,-2.4 0.8,-8.5 8.6,-14.8 -0.9,-2.6 1.4,-0.4 0.4,-2 -2.2,-2 0.1,-1.9 -2,-4.5 -0.4,-5.1 0.1,-0.7 -26.4,0.8 -25.2,0.1 0.4,9.7 0.7,9.5 0.5,3.7 2.6,4.5 0.9,4.4 4.3,6 0.3,3.1 0.6,0.8 -0.7,8.3 -2.8,4.6 1.2,2.4 -0.5,2.6 -0.8,7.3 -1.3,3 0.2,3.7 z", "MA":"m 887.5,172.5 -0.5,-2.3 0.8,-1.5 2.9,-1.5 0.8,3.1 -0.5,1.8 -2.4,1.5 v 1 l 1.9,-1.5 3.9,-4.5 3.9,-1.9 4.2,-1.5 -0.3,-2.4 -1,-2.9 -1.9,-2.4 -1.8,-0.8 -2.1,0.2 -0.5,0.5 1,1.3 1.5,-0.8 2.1,1.6 0.8,2.7 -1.8,1.8 -2.3,1 -3.6,-0.5 -3.9,-6 -2.3,-2.6 h -1.8 l -1.1,0.8 -1.9,-2.6 0.3,-1.5 2.4,-5.2 -2.9,-4.4 -3.7,1.8 -1.8,2.9 -18.3,4.7 -13.8,2.5 -0.6,10.6 0.7,4.9 22,-4.8 11.2,-2.8 2,1.6 3.4,4.3 2.9,4.7 z m 12.5,1.4 2.2,-0.7 0.5,-1.7 1,0.1 1,2.3 -1.3,0.5 -3.9,0.1 z m -9.4,0.8 2.3,-2.6 h 1.6 l 1.8,1.5 -2.4,1 -2.2,1 z", "MD":"m 834.8,264.1 1.7,-3.8 0.5,-4.8 -6.3,1.1 -5.8,0.3 -3.8,-16.8 -2.3,-5.5 -1.5,-4.6 -22.2,4.3 -37.6,7.6 2,10.4 4.8,-4.9 2.5,-0.7 1.4,-1.5 1.8,-2.7 1.6,0.7 2.6,-0.2 2.6,-2.1 2,-1.5 2.1,-0.6 1.5,1.1 2.7,1.4 1.9,1.8 1.3,1.4 4.8,1.6 -0.6,2.9 5.8,2.1 2.1,-2.6 3.7,2.5 -2.1,3.3 -0.7,3.3 -1.8,2.6 v 2.1 l 0.3,0.8 2,1.3 3.4,1.1 4.3,-0.1 3.1,1 2.1,0.3 1,-2.1 -1.5,-2.1 v -1.8 l -2.4,-2.1 -2.1,-5.5 1.3,-5.3 -0.2,-2.1 -1.3,-1.3 c 0,0 1.5,-1.6 1.5,-2.3 0,-0.6 0.5,-2.1 0.5,-2.1 l 1.9,-1.3 1.9,-1.6 0.5,1 -1.5,1.6 -1.3,3.7 0.3,1.1 1.8,0.3 0.5,5.5 -2.1,1 0.3,3.6 0.5,-0.2 1.1,-1.9 1.6,1.8 -1.6,1.3 -0.3,3.4 2.6,3.4 3.9,0.5 1.6,-0.8 3.2,4.2 1,0.4 z m -14.5,0.2 1.1,2.5 0.2,1.8 1.1,1.9 c 0,0 0.9,-0.9 0.9,-1.2 0,-0.3 -0.7,-3.1 -0.7,-3.1 l -0.7,-2.3 z", "ME":"m 865.8,91.9 1.5,0.4 v -2.6 l 0.8,-5.5 2.6,-4.7 1.5,-4 -1.9,-2.4 v -6 l 0.8,-1 0.8,-2.7 -0.2,-1.5 -0.2,-4.8 1.8,-4.8 2.9,-8.9 2.1,-4.2 h 1.3 l 1.3,0.2 v 1.1 l 1.3,2.3 2.7,0.6 0.8,-0.8 v -1 l 4,-2.9 1.8,-1.8 1.5,0.2 6,2.4 1.9,1 9.1,29.9 h 6 l 0.8,1.9 0.2,4.8 2.9,2.3 h 0.8 l 0.2,-0.5 -0.5,-1.1 2.8,-0.5 1.9,2.1 2.3,3.7 V 85 l -2.1,4.7 -1.9,0.6 -3.4,3.1 -4.8,5.5 h -1.3 c -0.6,0 -1,-2.1 -1,-2.1 l -1.8,0.2 -1,1.5 -2.4,1.5 -1,1.5 1.6,1.5 -0.5,0.6 -0.5,2.7 -1.9,-0.2 v -1.6 l -0.3,-1.3 -1.5,0.3 -1.8,-3.2 -2.1,1.3 1.3,1.5 0.3,1.1 -0.8,1.3 0.3,3.1 0.2,1.6 -1.6,2.6 -2.9,0.5 -0.3,2.9 -5.3,3.1 -1.3,0.5 -1.6,-1.5 -3.1,3.6 1,3.2 -1.5,1.3 -0.2,4.4 -1.1,6.3 -2.2,-0.9 -0.5,-3.1 -4,-1.1 -0.2,-2.5 -11.7,-37.43 z m 36.5,15.6 1.5,-1.5 1.4,1.1 0.6,2.4 -1.7,0.9 z m 6.7,-5.9 1.8,1.9 c 0,0 1.3,0.1 1.3,-0.2 0,-0.3 0.2,-2 0.2,-2 l 0.9,-0.8 -0.8,-1.8 -2,0.7 z", "MI":"m 644.5,211 19.1,-1.9 0.2,1.1 9.9,-1.5 12,-1.7 0.1,-0.6 0.2,-1.5 2.1,-3.7 2,-1.7 -0.2,-5.1 1.6,-1.6 1.1,-0.3 0.2,-3.6 1.5,-3 1.1,0.6 0.2,0.6 0.8,0.2 1.9,-1 -0.4,-9.1 -3.2,-8.2 -2.3,-9.1 -2.4,-3.2 -2.6,-1.8 -1.6,1.1 -3.9,1.8 -1.9,5 -2.7,3.7 -1.1,0.6 -1.5,-0.6 c 0,0 -2.6,-1.5 -2.4,-2.1 0.2,-0.6 0.5,-5 0.5,-5 l 3.4,-1.3 0.8,-3.4 0.6,-2.6 2.4,-1.6 -0.3,-10 -1.6,-2.3 -1.3,-0.8 -0.8,-2.1 0.8,-0.8 1.6,0.3 0.2,-1.6 -2.6,-2.2 -1.3,-2.6 h -2.6 l -4.5,-1.5 -5.5,-3.4 h -2.7 l -0.6,0.6 -1,-0.5 -3.1,-2.3 -2.9,1.8 -2.9,2.3 0.3,3.6 1,0.3 2.1,0.5 0.5,0.8 -2.6,0.8 -2.6,0.3 -1.5,1.8 -0.3,2.1 0.3,1.6 0.3,5.5 -3.6,2.1 -0.6,-0.2 v -4.2 l 1.3,-2.4 0.6,-2.4 -0.8,-0.8 -1.9,0.8 -1,4.2 -2.7,1.1 -1.8,1.9 -0.2,1 0.6,0.8 -0.6,2.6 -2.3,0.5 v 1.1 l 0.8,2.4 -1.1,6.1 -1.6,4 0.6,4.7 0.5,1.1 -0.8,2.4 -0.3,0.8 -0.3,2.7 3.6,6 2.9,6.5 1.5,4.8 -0.8,4.7 -1,6 -2.4,5.2 -0.3,2.7 -3.2,3.1 z m -33.3,-72.4 -1.3,-1.1 -1.8,-10.4 -3.7,-1.3 -1.7,-2.3 -12.6,-2.8 -2.8,-1.1 -8.1,-2.2 -7.8,-1 -3.9,-5.3 0.7,-0.5 2.7,-0.8 3.6,-2.3 v -1 l 0.6,-0.6 6,-1 2.4,-1.9 4.4,-2.1 0.2,-1.3 1.9,-2.9 1.8,-0.8 1.3,-1.8 2.3,-2.3 4.4,-2.4 4.7,-0.5 1.1,1.1 -0.3,1 -3.7,1 -1.5,3.1 -2.3,0.8 -0.5,2.4 -2.4,3.2 -0.3,2.6 0.8,0.5 1,-1.1 3.6,-2.9 1.3,1.3 h 2.3 l 3.2,1 1.5,1.1 1.5,3.1 2.7,2.7 3.9,-0.2 1.5,-1 1.6,1.3 1.6,0.5 1.3,-0.8 h 1.1 l 1.6,-1 4,-3.6 3.4,-1.1 6.6,-0.3 4.5,-1.9 2.6,-1.3 1.5,0.2 v 5.7 l 0.5,0.3 2.9,0.8 1.9,-0.5 6.1,-1.6 1.1,-1.1 1.5,0.5 v 7 l 3.2,3.1 1.3,0.6 1.3,1 -1.3,0.3 -0.8,-0.3 -3.7,-0.5 -2.1,0.6 -2.3,-0.2 -3.2,1.5 h -1.8 l -5.8,-1.3 -5.2,0.2 -1.9,2.6 -7,0.6 -2.4,0.8 -1.1,3.1 -1.3,1.1 -0.5,-0.2 -1.5,-1.6 -4.5,2.4 h -0.6 l -1.1,-1.6 -0.8,0.2 -1.9,4.4 -1,4 -3.2,6.9 z m -29.6,-56.5 1.8,-2.1 2.2,-0.8 5.4,-3.9 2.3,-0.6 0.5,0.5 -5.1,5.1 -3.3,1.9 -2.1,0.9 z m 86.2,32.1 0.6,2.5 3.2,0.2 1.3,-1.2 c 0,0 -0.1,-1.5 -0.4,-1.6 -0.3,-0.2 -1.6,-1.9 -1.6,-1.9 l -2.2,0.2 -1.6,0.2 -0.3,1.1 z", "MN":"M 464.6,66.79 464,70.7 v 10.27 l 1.6,5.03 1.9,3.32 0.5,9.93 1.8,13.45 1.8,7.3 0.4,6.4 v 5.3 l -1.6,1.8 -1.8,1.3 v 1.5 l 0.9,1.7 4.1,3.5 0.7,3.2 v 35.9 l 60.3,-0.6 21.2,-0.7 -0.5,-6 -1.8,-2.1 -7.2,-4.6 -3.6,-5.3 -3.4,-0.9 -2,-2.8 h -3.2 l -3.5,-3.8 -0.5,-7 0.1,-3.9 1.5,-3 -0.7,-2.7 -2.8,-3.1 2.2,-6.1 5.4,-4 1.2,-1.4 -0.2,-8 0.2,-3 2.6,-3 3.8,-2.9 1.3,-0.2 4.5,-5 1.8,-0.8 2.3,-3.9 2.4,-3.6 3.1,-2.6 4.8,-2 9.2,-4.1 3.9,-1.8 0.6,-2.3 -4.4,0.4 -0.7,1.1 h -0.6 l -1.8,-3.1 -8.9,0.3 -1,0.8 h -1 l -0.5,-1.3 -0.8,-1.8 -2.6,0.5 -3.2,3.2 -1.6,0.8 h -3.1 l -2.6,-1 v -2.1 l -1.3,-0.2 -0.5,0.5 -2.6,-1.3 -0.5,-2.9 -1.5,0.5 -0.5,1 -2.4,-0.5 -5.3,-2.4 -3.9,-2.6 h -2.9 l -1.3,-1 -2.3,0.6 -1.1,1.1 -0.3,1.3 h -4.8 v -2.1 l -6.3,-0.3 -0.3,-1.5 h -4.8 l -1.6,-1.6 -1.5,-6.1 -0.8,-5.5 -1.9,-0.8 -2.3,-0.5 -0.6,0.2 -0.3,8.2 -30.1,-0.03 z", "MO":"m 593.1,338.7 0.5,-5.9 4.2,-3.4 1.9,-1 v -2.9 l 0.7,-1.6 -1.1,-1.6 -2.4,0.3 -2.1,-2.5 -1.7,-4.5 0.9,-2.6 -2,-3.2 -1.8,-4.6 -4.6,-0.7 -6.8,-5.6 -2.2,-4.2 0.8,-3.3 2.2,-6 0.6,-3 -1.9,-1 -6.9,-0.6 -1.1,-1.9 v -4.1 l -5.3,-3.5 -7.2,-7.8 -2.3,-7.3 -0.5,-4.2 0.7,-2.4 -2.6,-3.1 -1.2,-2.4 -7.7,0.8 -10,0.6 -48.8,1.2 1.3,2.6 -0.1,2.2 2.3,3.6 3,3.9 3.1,3 2.6,0.2 1.4,1.1 v 2.9 l -1.8,1.6 -0.5,2.3 2.1,3.2 2.4,3 2.6,2.1 1.3,11.6 -0.8,40 0.5,5.7 23.7,-0.2 23.3,-0.7 32.5,-1.3 2.2,3.7 -0.8,3.1 -3.1,2.5 -0.5,1.8 5.2,0.5 4.1,-1.1 z", "MS":"m 604.3,472.5 2.6,-4.2 1.8,0.8 6.8,-1.9 2.1,0.3 1.5,0.8 h 5.2 l 0.4,-1.6 -1.7,-14.8 -2.8,-19 1,-45.1 -0.2,-16.7 0.2,-6.3 -4.8,0.3 -19.6,1.6 -13,0.4 -0.2,3.2 -2.8,1.3 -2.6,5.1 0.5,1.6 0.1,2.4 -2.9,1.1 -3.5,5.1 0.8,2.3 -3,2.5 -1,5.7 -0.6,1.9 1.6,2.5 -1.5,1.4 1.5,2.8 0.3,4.2 -1.2,2.5 -0.2,0.9 0.4,5 2,4.5 -0.1,1.7 2.3,2 -0.7,3.1 -0.9,0.3 0.6,1.9 -8.6,15 -0.8,8.2 0.5,1.5 24.2,-0.7 8.2,-0.7 1.9,-0.3 0.6,1.4 -1,7.1 3.3,3.3 2.2,6.4 z", "NC":"M 786.7,357.7 774,350 l -3.1,-0.8 -16.6,2.1 -1.6,-3 -2.8,-2.2 -16.7,0.5 -7.4,0.9 -9.2,4.5 -6.8,2.7 -6.5,1.2 -13.4,1.4 0.1,-4.1 1.7,-1.3 2.7,-0.7 0.7,-3.8 3.9,-2.5 3.9,-1.5 4.5,-3.7 4.4,-2.3 0.7,-3.2 4.1,-3.8 0.7,1 2.5,0.2 2.4,-3.6 1.7,-0.4 2.6,0.3 1.8,-4 2.5,-2.4 0.5,-1.8 0.1,-3.5 4.4,0.1 38.5,-5.6 57.5,-12.3 2,4.8 3.6,6.5 2.4,2.4 0.6,2.3 -2.4,0.2 0.8,0.6 -0.3,4.2 -2.6,1.3 -0.6,2.1 -1.3,2.9 -3.7,1.6 -2.4,-0.3 -1.5,-0.2 -1.6,-1.3 0.3,1.3 v 1 h 1.9 l 0.8,1.3 -1.9,6.3 h 4.2 l 0.6,1.6 2.3,-2.3 1.3,-0.5 -1.9,3.6 -3.1,4.8 H 828 l -1.1,-0.5 -2.7,0.6 -5.2,2.4 -6.5,5.3 -3.4,4.7 -1.9,6.5 -0.5,2.4 -4.7,0.5 -5.1,1.5 z m 49.3,-26.2 2.6,-2.5 3.2,-2.6 1.5,-0.6 0.2,-2 -0.6,-6.1 -1.5,-2.3 -0.6,-1.9 0.7,-0.2 2.7,5.5 0.4,4.4 -0.2,3.4 -3.4,1.5 -2.8,2.4 -1.1,1.2 z", "NE":"m 470.3,204.3 -1,-2.3 -0.5,-1.6 -2.9,-1.6 -4.8,-1.5 -2.2,-1.2 -2.6,0.1 -3.7,0.4 -4.2,1.2 -6,-4.1 -2.2,-2 -10.7,0.6 -41.5,-2.4 -35.6,-2.2 -4.3,43.7 33.1,3.3 -1.4,21.1 21.7,1 40.6,1.2 43.8,0.6 h 4.5 l -2.2,-3 -2.6,-3.9 0.1,-2.3 -1.4,-2.7 -1.9,-5.2 -0.4,-6.7 -1.4,-4.1 -0.5,-5 -2.3,-3.7 -1,-4.7 -2.8,-7.9 -1,-5.3 z", "NH":"m 881.7,141.3 1.1,-3.2 -2.7,-1.2 -0.5,-3.1 -4.1,-1.1 -0.3,-3 -11.7,-37.48 -0.7,0.08 -0.6,1.6 -0.6,-0.5 -1,-1 -1.5,1.9 -0.2,2.29 0.5,8.41 1.9,2.8 v 4.3 l -3.9,4.8 -2.4,0.9 v 0.7 l 1.1,1.9 v 8.6 l -0.8,9.2 -0.2,4.7 1,1.4 -0.2,4.7 -0.5,1.5 1,1.1 5.1,-1.2 13.8,-3.5 1.7,-2.9 4,-1.9 z", "NJ":"m 823.7,228.3 0.1,-1.5 2.7,-1.3 1.7,-2.8 1.7,-2.4 3.3,-3.2 v -1.2 l -6.1,-4.1 -1,-2.7 -2.7,-0.3 -0.1,-0.9 -0.7,-2.2 2.2,-1.1 0.2,-2.9 -1.3,-1.3 0.2,-1.2 1.9,-3.1 V 193 l 2.5,-3.1 5.6,2.5 6.4,1.9 2.5,1.2 0.1,1.8 -0.5,2.7 0.4,4.5 -2.1,1.9 -1.1,1 0.5,0.5 2.7,-0.3 1.1,-0.8 1.6,3.4 0.2,9.4 0.6,1.1 -1.1,5.5 -3.1,6.5 -2.7,4 -0.8,4.8 -2.1,2.4 h -0.8 l -0.3,-2.7 0.8,-1 -0.2,-1.5 -4,-0.6 -4.8,-2.3 -3.2,-2.9 -1,-2 z", "NV":"m 123.1,173.6 38.7,8.5 26,5.2 -10.6,53.1 -5.4,29.8 -3.3,15.5 -2.1,11.1 -2.6,16.4 -1.7,3.1 -1.6,-0.1 -1.2,-2.6 -2.8,-0.5 -1.3,-1.1 -1.8,0.1 -0.9,0.8 -1.8,1.3 -0.3,7.3 -0.3,1.5 -0.5,12.4 -1.1,1.8 -16.7,-25.5 -42.1,-62.1 -12.43,-19 8.55,-32.6 8.01,-31.3 z", "NY":"m 843.4,200 0.5,-2.7 -0.2,-2.4 -3,-1.5 -6.5,-2 -6,-2.6 -0.6,-0.4 -2.7,-0.3 -2,-1.5 -2.1,-5.9 -3.3,-0.5 -2.4,-2.4 -38.4,8.1 -31.6,6 -0.5,-6.5 1.6,-1.2 1.3,-1.1 1,-1.6 1.8,-1.1 1.9,-1.8 0.5,-1.6 2.1,-2.7 1.1,-1 -0.2,-1 -1.3,-3.1 -1.8,-0.2 -1.9,-6.1 2.9,-1.8 4.4,-1.5 4,-1.3 3.2,-0.5 6.3,-0.2 1.9,1.3 1.6,0.2 2.1,-1.3 2.6,-1.1 5.2,-0.5 2.1,-1.8 1.8,-3.2 1.6,-1.9 h 2.1 l 1.9,-1.1 0.2,-2.3 -1.5,-2.1 -0.3,-1.5 1.1,-2.1 v -1.5 h -1.8 l -1.8,-0.8 -0.8,-1.1 -0.2,-2.6 5.8,-5.5 0.6,-0.8 1.5,-2.9 2.9,-4.5 2.7,-3.7 2.1,-2.4 2.4,-1.8 3.1,-1.2 5.5,-1.3 3.2,0.2 4.5,-1.5 7.4,-2.2 0.7,4.9 2.4,6.5 0.8,5 -1,4.2 2.6,4.5 0.8,2 -0.9,3.2 3.7,1.7 2.7,10.2 v 5.8 l -0.6,10.9 0.8,5.4 0.7,3.6 1.5,7.3 v 8.1 l -1.1,2.3 2.1,2.7 0.5,0.9 -1.9,1.8 0.3,1.3 1.3,-0.3 1.5,-1.3 2.3,-2.6 1.1,-0.6 1.6,0.6 2.3,0.2 7.9,-3.9 2.9,-2.7 1.3,-1.5 4.2,1.6 -3.4,3.6 -3.9,2.9 -7.1,5.3 -2.6,1 -5.8,1.9 -4,1.1 -1,-0.4 z", "OH":"m 663.8,211.2 1.7,15.5 4.8,41.1 3.9,-0.2 2.3,-0.8 3.6,1.8 1.7,4.2 5.4,0.1 1.8,2 h 1.7 l 2.4,-1.4 3.1,0.5 1.5,1.3 1.8,-2 2.3,-1.4 2.4,-0.4 0.6,2.7 1.6,1 2.6,2 0.8,0.2 2,-0.1 1.2,-0.6 v -2.1 l 1.7,-1.5 0.1,-4.8 1.1,-4.2 1.9,-1.3 1,0.7 1,1.1 0.7,0.2 0.4,-0.4 -0.9,-2.7 v -2.2 l 1.1,-1.4 2.5,-3.6 1.3,-1.5 2.2,0.5 2.1,-1.5 3,-3.3 2.2,-3.7 0.2,-5.4 0.5,-5 V 230 l -1.2,-3.2 1.2,-1.8 1.3,-1.2 -0.6,-2.8 -4.3,-25.6 -6.2,3.7 -3.9,2.3 -3.4,3.7 -4,3.9 -3.2,0.8 -2.9,0.5 -5.5,2.6 -2.1,0.2 -3.4,-3.1 -5.2,0.6 -2.6,-1.5 -2.2,-1.3 z", "OR":"m 67.44,158.9 28.24,7.2 27.52,6.5 17,3.7 8.8,-35.1 1.2,-4.4 2.4,-5.5 -0.7,-1.3 -2.5,0.1 -1.3,-1.8 0.6,-1.5 0.4,-3.3 4.7,-5.7 1.9,-0.9 0.9,-0.8 0.7,-2.7 0.8,-1.1 3.9,-5.7 3.7,-4 0.2,-3.26 -3.4,-2.49 -1.2,-4.55 -13.1,-3.83 -15.3,-3.47 -14.8,0.37 -1.1,-1.31 -5.1,1.84 -4.5,-0.48 -2.4,-1.58 -1.3,0.54 -4.68,-0.29 -1.96,-1.43 -4.84,-1.77 -1.1,-0.07 -4.45,-1.27 -1.76,1.52 -6.26,-0.24 -5.31,-3.85 0.21,-9.28 -2.05,-3.5 -4.1,-0.6 -0.7,-2.5 -2.4,-0.5 -5.8,2.1 -2.3,6.5 -3.2,10 -3.2,6.5 -5,14.1 -6.5,13.6 -8.1,12.6 -1.9,2.9 -0.8,8.6 -1.3,6 2.71,3.5 z", "PA":"m 736.6,192.2 1.3,-0.5 5.7,-5.5 0.7,6.9 33.5,-6.5 36.9,-7.8 2.3,2.3 3.1,0.4 2,5.6 2.4,1.9 2.8,0.4 0.1,0.1 -2.6,3.2 v 3.1 l -1.9,3.1 -0.2,1.9 1.3,1.3 -0.2,1.9 -2.4,1.1 1,3.4 0.2,1.1 2.8,0.3 0.9,2.5 5.9,3.9 v 0.4 l -3.1,3 -1.5,2.2 -1.7,2.8 -2.7,1.2 -1.4,0.3 -2.1,1.3 -1.6,1.4 -22.4,4.3 -38.7,7.8 -11.3,1.4 -3.9,0.7 -5.1,-22.4 -4.3,-25.9 z", "RI":"m 873.6,175.7 -0.8,-4.4 -1.6,-6 5.7,-1.5 1.5,1.3 3.4,4.3 2.8,4.4 -2.8,1.4 -1.3,-0.2 -1.1,1.8 -2.4,1.9 -2.8,1.1 z", "SC":"m 759,413.6 -2.1,-1 -1.9,-5.6 -2.5,-2.3 -2.5,-0.5 -1.5,-4.6 -3,-6.5 -4.2,-1.8 -1.9,-1.8 -1.2,-2.6 -2.4,-2 -2.3,-1.3 -2.2,-2.9 -3.2,-2.4 -4.4,-1.7 -0.4,-1.4 -2.3,-2.8 -0.5,-1.5 -3.8,-5.4 -3.4,0.1 -3.9,-2.5 -1.2,-1.2 -0.2,-1.4 0.6,-1.6 2.7,-1.3 -0.8,-2 6.4,-2.7 9.2,-4.5 7.1,-0.9 16.4,-0.5 2.3,1.9 1.8,3.5 4.6,-0.8 12.6,-1.5 2.7,0.8 12.5,7.4 10.1,8.3 -5.3,5.4 -2.6,6.1 -0.5,6.3 -1.6,0.8 -1.1,2.7 -2.4,0.6 -2.1,3.6 -2.7,2.7 -2.3,3.4 -1.6,0.8 -3.6,3.4 -2.9,0.2 1,3.2 -5,5.3 -2.3,1.6 z", "TN":"m 670.8,359.6 -13.1,1.2 -23.3,2.2 -37.6,2.7 -11.8,0.4 0.9,-0.6 0.9,-4.5 -1.2,-3.6 3.9,-2.3 0.4,-2.5 1.2,-4.3 3,-9.5 0.5,-5.6 0.3,-0.2 12.3,-0.2 13.6,-0.8 0.1,-3.9 3.5,-0.1 30.4,-3.3 54,-5.2 10.3,-1.5 7.6,-0.2 2.4,-1.9 1.3,0.3 -0.1,3.3 -0.4,1.6 -2.4,2.2 -1.6,3.6 -2,-0.4 -2.4,0.9 -2.2,3.3 -1.4,-0.2 -0.8,-1.2 -1.1,0.4 -4.3,4 -0.8,3.1 -4.2,2.2 -4.3,3.6 -3.8,1.5 -4.4,2.8 -0.6,3.6 -2.5,0.5 -2,1.7 -0.2,4.8 z", "TX":"m 282.8,425.6 37,3.6 29.3,1.9 7.4,-97.7 54.4,2.4 -1.7,23.3 -1,18 0.2,2 4.4,4.1 2,1.1 h 1.8 l 0.5,-1.2 0.7,0.9 2.4,0.2 1.1,-0.6 v -0.2 l 1,0.5 -0.4,3.7 4.5,0.7 2.4,0.9 4.2,0.7 2.6,1.8 2.8,-1.9 2.7,0.6 2.2,3.1 0.8,0.1 v 2.1 l 3.3,1.1 2.5,-2.1 1.5,0.5 2.1,0.1 0.6,2.1 5.2,2 2.3,-0.5 1.9,-4 h 0.1 l 1.1,1.9 4.6,0.9 3.4,1.3 3.2,1 2.4,-1.2 0.7,-2.3 h 3.6 l 2.1,1 3,-2 h 0.4 l 0.5,1.4 h 4.7 l 1.9,-1.8 1.3,0.4 1.7,2.1 3.3,1.9 3.4,1 2.5,1.4 2.7,2 3.1,-1.2 2.1,0.8 0.7,20 0.7,9.5 0.6,4.1 2.6,4.4 0.9,4.5 4.2,5.9 0.3,3.1 0.6,0.8 -0.7,7.7 -2.9,4.8 1.3,2.6 -0.5,2.4 -0.8,7.2 -1.3,3 0.3,4.2 -5.6,1.6 -9.9,4.5 -1,1.9 -2.6,1.9 -2.1,1.5 -1.3,0.8 -5.7,5.3 -2.7,2.1 -5.3,3.2 -5.7,2.4 -6.3,3.4 -1.8,1.5 -5.8,3.6 -3.4,0.6 -3.9,5.5 -4,0.3 -1,1.9 2.3,1.9 -1.5,5.5 -1.3,4.5 -1.1,3.9 -0.8,4.5 0.8,2.4 1.8,7 1,6.1 1.8,2.7 -1,1.5 -3.1,1.9 -5.7,-3.9 -5.5,-1.1 -1.3,0.5 -3.2,-0.6 -4.2,-3.1 -5.2,-1.1 -7.6,-3.4 -2.1,-3.9 -1.3,-6.5 -3.2,-1.9 -0.6,-2.3 0.6,-0.6 0.3,-3.4 -1.3,-0.6 -0.6,-1 1.3,-4.4 -1.6,-2.3 -3.2,-1.3 -3.4,-4.4 -3.6,-6.6 -4.2,-2.6 0.2,-1.9 -5.3,-12.3 -0.8,-4.2 -1.8,-1.9 -0.2,-1.5 -6,-5.3 -2.6,-3.1 v -1.1 l -2.6,-2.1 -6.8,-1.1 -7.4,-0.6 -3.1,-2.3 -4.5,1.8 -3.6,1.5 -2.3,3.2 -1,3.7 -4.4,6.1 -2.4,2.4 -2.6,-1 -1.8,-1.1 -1.9,-0.6 -3.9,-2.3 v -0.6 l -1.8,-1.9 -5.2,-2.1 -7.4,-7.8 -2.3,-4.7 v -8.1 l -3.2,-6.5 -0.5,-2.7 -1.6,-1 -1.1,-2.1 -5,-2.1 -1.3,-1.6 -7.1,-7.9 -1.3,-3.2 -4.7,-2.3 -1.5,-4.4 -2.6,-2.9 -1.7,-0.5 z m 174.4,141.7 -0.6,-7.1 -2.7,-7.2 -0.6,-7 1.5,-8.2 3.3,-6.9 3.5,-5.4 3.2,-3.6 0.6,0.2 -4.8,6.6 -4.4,6.5 -2,6.6 -0.3,5.2 0.9,6.1 2.6,7.2 0.5,5.2 0.2,1.5 z", "VA":"m 834.7,265.2 -0.2,2.8 -2.9,3.8 -0.4,4.6 0.5,3.4 -1.8,5 -2.2,1.9 -1.5,-4.6 0.4,-5.4 1.6,-4.2 0.7,-3.3 -0.1,-1.7 z m -60.3,44.6 -38.6,5.6 -4.8,-0.1 -2.2,-0.3 -2.5,1.9 -7.3,0.1 -10.3,1.6 -6.7,0.6 4.1,-2.6 4.1,-2.3 v -2.1 l 5.7,-7.3 4.1,-3.7 2.2,-2.5 3.6,4.3 3.8,0.9 2.7,-1 2,-1.5 2.4,1.2 4.6,-1.3 1.7,-4.4 2.4,0.7 3.2,-2.3 1.6,0.4 2.8,-3.2 0.2,-2.7 -0.8,-1.2 4.8,-10.5 1.8,-5.2 0.5,-4.7 0.7,-0.2 1.1,1.7 1.5,1.2 3.9,-0.2 1.7,-8.1 3,-0.6 0.8,-2.6 2.8,-2.2 1.1,-2.1 1.8,-4.3 0.1,-4.6 3.6,1.4 6.6,3.1 0.3,-5.2 3.4,1.2 -0.6,2.9 8.6,3.1 1.4,1.8 -0.8,3.3 -1.3,1.3 -0.5,1.7 0.5,2.4 2,1.3 3.9,1.4 2.9,1 4.9,0.9 2.2,2.1 3.2,0.4 0.9,1.2 -0.4,4.7 1.4,1.1 -0.5,1.9 1.2,0.8 -0.2,1.4 -2.7,-0.1 0.1,1.6 2.3,1.5 0.1,1.4 1.8,1.8 0.5,2.5 -2.6,1.4 1.6,1.5 5.8,-1.7 3.7,6.2 z", "VT":"m 832.7,111.3 2.4,6.5 0.8,5.3 -1,3.9 2.5,4.4 0.9,2.3 -0.7,2.6 3.3,1.5 2.9,10.8 v 5.3 l 11.5,-2.1 -1,-1.1 0.6,-1.9 0.2,-4.3 -1,-1.4 0.2,-4.7 0.8,-9.3 v -8.5 l -1.1,-1.8 v -1.6 l 2.8,-1.1 3.5,-4.4 v -3.6 l -1.9,-2.7 -0.3,-5.79 -26.1,6.79 z", "WI":"m 541.4,109.9 2.9,0.5 2.9,-0.6 7.4,-3.2 2.9,-1.9 2.1,-0.8 1.9,1.5 -1.1,1.1 -1.9,3.1 -0.6,1.9 1,0.6 1.8,-1 1.1,-0.2 2.7,0.8 0.6,1.1 1.1,0.2 0.6,-1.1 4,5.3 8.2,1.2 8.2,2.2 2.6,1.1 12.3,2.6 1.6,2.3 3.6,1.2 1.7,10.2 1.6,1.4 1.5,0.9 -1.1,2.3 -1.8,1.6 -2.1,4.7 -1.3,2.4 0.2,1.8 1.5,0.3 1.1,-1.9 1.5,-0.8 0.8,-2.3 1.9,-1.8 2.7,-4 4.2,-6.3 0.8,-0.5 0.3,1 -0.2,2.3 -2.9,6.8 -2.7,5.7 -0.5,3.2 -0.6,2.6 0.8,1.3 -0.2,2.7 -1.9,2.4 -0.5,1.8 0.6,3.6 0.6,3.4 -1.5,2.6 -0.8,2.9 -1,3.1 1.1,2.4 0.6,6.1 1.6,4.5 -0.2,3 -15.9,1.8 -17.5,1 H 567 l -0.7,-1.5 -2.9,-0.4 -2.6,-1.3 -2.3,-3.7 -0.3,-3.6 2,-2.9 -0.5,-1.4 -2.1,-2.2 -0.8,-3.3 -0.6,-6.8 -2.1,-2.5 -7,-4.5 -3.8,-5.4 -3.4,-1 -2.2,-2.8 h -3.2 l -2.9,-3.3 -0.5,-6.5 0.1,-3.8 1.5,-3.1 -0.8,-3.2 -2.5,-2.8 1.8,-5.4 5.2,-3.8 1.6,-1.9 -0.2,-8.1 0.2,-2.8 2.4,-2.8 z", "WV":"m 758.9,254.3 5.8,-6 2.6,-0.8 1.6,-1.5 1.5,-2.2 1.1,0.3 3.1,-0.2 4.6,-3.6 1.5,-0.5 1.3,1 2.6,1.2 3,3 -0.4,4.3 -5.4,-2.6 -4.8,-1.8 -0.1,5.9 -2.6,5.7 -2.9,2.4 -0.8,2.3 -3,0.5 -1.7,8.1 -2.8,0.2 -1.1,-1 -1.2,-2 -2.2,0.5 -0.5,5.1 -1.8,5.1 -5,11 0.9,1.4 -0.1,2 -2.2,2.5 -1.6,-0.4 -3.1,2.3 -2.8,-0.8 -1.8,4.9 -3.8,1 -2.5,-1.3 -2.5,1.9 -2.3,0.7 -3.2,-0.8 -3.8,-4.5 -3.5,-2.2 -2.5,-2.5 -2.9,-3.7 -0.5,-2.3 -2.8,-1.7 -0.6,-1.3 -0.2,-5.6 0.3,0.1 2.4,-0.2 1.8,-1 V 275 l 1.7,-1.5 0.1,-5.2 0.9,-3.6 1.1,-0.7 0.4,0.3 1,1.1 1.7,0.5 1.1,-1.3 -1,-3.1 v -1.6 l 3.1,-4.6 1.2,-1.3 2,0.5 2.6,-1.8 3.1,-3.4 2.4,-4.1 0.2,-5.6 0.5,-4.8 v -4.9 l -1.1,-3 0.9,-1.3 0.8,-0.7 4.3,19.3 4.3,-0.8 11.2,-1.3 z"};var tr={};var i={};for(var s in r){i={};if(this.options.stateSpecificStyles[s]){e.extend(i,t,this.options.stateSpecificStyles[s])}else{i=t}this.stateShapes[s]=n.path(r[s]).attr(i);if(tr[s]){if(this.stateShapes[s].node&&this.stateShapes[s].node.setAttribute){this.stateShapes[s].node.setAttribute("transform",tr[s])}else{this.stateShapes[s].transform(tr[s])}}this.topShape=this.stateShapes[s];this.stateHitAreas[s]=n.path(r[s]).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});if(tr[s]){if(this.stateHitAreas[s].node&&this.stateHitAreas[s].node.setAttribute){this.stateHitAreas[s].node.setAttribute("transform",tr[s])}else{this.stateHitAreas[s].transform(tr[s])}}this.stateHitAreas[s].node.dataState=s}this._onClickProxy=e.proxy(this,"_onClick");this._onMouseOverProxy=e.proxy(this,"_onMouseOver"),this._onMouseOutProxy=e.proxy(this,"_onMouseOut");for(var s in this.stateHitAreas){this.stateHitAreas[s].toFront();e(this.stateHitAreas[s].node).bind("mouseout",this._onMouseOutProxy);e(this.stateHitAreas[s].node).bind("click",this._onClickProxy);e(this.stateHitAreas[s].node).bind("mouseover",this._onMouseOverProxy)}},_initCreateLabels:function(){var t=this.paper;var n=[];var r=860;var i=220;var s=this.options.labelWidth;var o=this.options.labelHeight;var u=this.options.labelGap;var a=this.options.labelRadius;var f=s/this.scale;var l=o/this.scale;var c=(s+u)/this.scale;var h=(o+u)/this.scale*.5;var p=a/this.scale;var d=this.options.labelBackingStyles;var v=this.options.labelTextStyles;var m={};for(var g=0,y,b,w;g<n.length;++g){w=n[g];y=(g+1)%2*c+r;b=g*h+i,m={};if(this.options.stateSpecificLabelBackingStyles[w]){e.extend(m,d,this.options.stateSpecificLabelBackingStyles[w])}else{m=d}this.labelShapes[w]=t.rect(y,b,f,l,p).attr(m);m={};if(this.options.stateSpecificLabelTextStyles[w]){e.extend(m,v,this.options.stateSpecificLabelTextStyles[w])}else{e.extend(m,v)}if(m["font-size"]){m["font-size"]=parseInt(m["font-size"])/this.scale+"px"}this.labelTexts[w]=t.text(y+f/2,b+l/2,w).attr(m);this.labelHitAreas[w]=t.rect(y,b,f,l,p).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.labelHitAreas[w].node.dataState=w}for(var w in this.labelHitAreas){this.labelHitAreas[w].toFront();e(this.labelHitAreas[w].node).bind("mouseout",this._onMouseOutProxy);e(this.labelHitAreas[w].node).bind("click",this._onClickProxy);e(this.labelHitAreas[w].node).bind("mouseover",this._onMouseOverProxy)}},_getStateFromEvent:function(e){var t=e.target&&e.target.dataState||e.dataState;return this._getState(t)},_getState:function(e){var t=this.stateShapes[e];var n=this.stateHitAreas[e];var r=this.labelShapes[e];var i=this.labelTexts[e];var s=this.labelHitAreas[e];return{shape:t,hitArea:n,name:e,labelBacking:r,labelText:i,labelHitArea:s}},_onMouseOut:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseout",e,t)},_defaultMouseOutAction:function(t){var n={};if(this.options.stateSpecificStyles[t.name]){e.extend(n,this.options.stateStyles,this.options.stateSpecificStyles[t.name])}else{n=this.options.stateStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingStyles[t.name]){e.extend(n,this.options.labelBackingStyles,this.options.stateSpecificLabelBackingStyles[t.name])}else{n=this.options.labelBackingStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_onClick:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("click",e,t)},_onMouseOver:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseover",e,t)},_defaultMouseOverAction:function(t){this.bringShapeToFront(t.shape);this.paper.safari();var n={};if(this.options.stateSpecificHoverStyles[t.name]){e.extend(n,this.options.stateHoverStyles,this.options.stateSpecificHoverStyles[t.name])}else{n=this.options.stateHoverStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingHoverStyles[t.name]){e.extend(n,this.options.labelBackingHoverStyles,this.options.stateSpecificLabelBackingHoverStyles[t.name])}else{n=this.options.labelBackingHoverStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_triggerEvent:function(t,n,r){var i=r.name;var s=false;var o=e.Event("usmap"+t+i);o.originalEvent=n;if(this.options[t+"State"][i]){s=this.options[t+"State"][i](o,r)===false}if(o.isPropagationStopped()){this.element.trigger(o,[r]);s=s||o.isDefaultPrevented()}if(!o.isPropagationStopped()){var u=e.Event("usmap"+t);u.originalEvent=n;if(this.options[t]){s=this.options[t](u,r)===false||s}if(!u.isPropagationStopped()){this.element.trigger(u,[r]);s=s||u.isDefaultPrevented()}}if(!s){switch(t){case"mouseover":this._defaultMouseOverAction(r);break;case"mouseout":this._defaultMouseOutAction(r);break}}return!s},trigger:function(e,t,n){t=t.replace("usmap","");e=e.toUpperCase();var r=this._getState(e);this._triggerEvent(t,n,r)},bringShapeToFront:function(e){if(this.topShape){e.insertAfter(this.topShape)}this.topShape=e}};var c=[];s(e,"usmap",l,c)})(jQuery,document,window,Raphael)

campaignTrail_temp.questions_json = [
    {
        "model": "campaign_trail.question",
        "pk": 3849,
        "fields": {
            "description": "Congratulations General! You have been selected as the Democratic nominee at the national convention in Cincinnati. What would you like to emphasize in your campaign letter? Do keep in mind copies of it will be mailed to newspapers across the nation."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 166,
        "fields": {
            "description": "The convention has nominated Senator Thomas Bayard as your vice presidential nominee. What do you have to say about your selection of running mate?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 179,
        "fields": {
            "description": "By and large, what do you have to say about your primary opponent, James Garfield? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 170,
        "fields": {
            "description": "Do you have any comments to make on James Weaver and the Greenback Party, and furthermore, the greenback movement as a whole? Could you state a definitive position on the currency issue? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 196,
        "fields": {
            "description": "Speaking of Greenbackers - will you attempt to gain fusion tickets with James B. Weaver, in an attempt to consolidate the anti-Republican vote?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 193,
        "fields": {
            "description": "Times are changing, and some advisors recommend a shake up in an already competitive race. While it has seldom been tried before, would you consider personally campaigning on your own behalf?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 182,
        "fields": {
            "description": "Since construction of the transcontinental railroad began, Chinese labor has been used en masse, with the Chinese population in America exploding. This had led to several groups, including many workers, to believe that they are depressing Native wages. Any comment?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 194,
        "fields": {
            "description": "Would you care to speak on labor unions? Do you believe they have too much power in society? Should their power be curbed or should their growth be facilitated? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 184,
        "fields": {
            "description": "Throughout his presidency, Rutherford Hayes has consistently supported the assimilation of Native Americans into our culture, with a drop in Indian conflicts in the frontier. Will you pursue a similar policy as president? Will you be harsher, softer, or continue on the same course?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 197,
        "fields": {
            "description": "There is currently a burgeoning movement advocating for the restriction of the sale and consumption of alcohol known as the \"Temperance Movement.\" They have nominated Neal Dow, a famous temperance advocate known for enacting the \"Maine Laws,\" as their nominee. Do you have any opinions on this movement?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 167,
        "fields": {
            "description": "Republicans have been launching prolonged attacks against your running mate, Senator Bayard. They cite his previous alignment with the \"Copperhead\" Peace Democrats and his loud opposition to Reconstruction and the postwar amendments as proof that Democrats wish to overturn the results of the Civil War. "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 208,
        "fields": {
            "description": "To what extent do you plan to emphasize your military service during the Mexican-American War and Civil War? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 240,
        "fields": {
            "description": "In 1877,  a series of railroad strikes in major cities took place, caused by poor working conditions and pauper wages. While most were peaceful, some strikers resorted to violence - burning buildings and railroads. The end result was over 100 deaths. President Hayes ended up sending federal troops to suppress the strikes. Did you support the actions of the president here?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 187,
        "fields": {
            "description": "Looping back to the Greenback party, they support an array of left wing reforms, including support for an eight-hour workday, industrial health and safety regulation, the abolition of child labor, a graduated income tax, and women's suffrage. Do you have any stance on the these matters?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 195,
        "fields": {
            "description": "What will be your topic <i> du jour? </i>"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 242,
        "fields": {
            "description": "The Bland-Allison Act passed in 1878 despite the veto of President Hayes. It established that the the treasury department is required to purchase and issue silver dollars annually along with gold. Do you think the act should remain in place or be repealed?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 186,
        "fields": {
            "description": "Do you have any attacks to levy on Garfield's running mate, Chester Alan Arthur? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 168,
        "fields": {
            "description": "What is your overall stance on the expansion of voting rights for the freedman in the South? Would you support any new legislation on the matter? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 192,
        "fields": {
            "priority": -1,
            "description": "Bayard's selection as your running mate has also angered many soft-money men, specifically in the West, who are deflated by his hard money stance. Would you care to win over the West?  "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 3702,
        "fields": {
            "description": "Besides the Chinese question, do you support immigration from other nations - namely Ireland, Germany, and Italy? Do note some crucial states, like New York, hold high immigrant populations. "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 241,
        "fields": {
            "description": "A handful of Southern states, namely as Florida, Tennessee, and North Carolina, seem close this year. This is odd, as the end of Reconstruction seemingly returned these states to Democratic domination. Would you care to redirect funding from New York or Indiana to try and hold onto these Southern states? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 3704,
        "fields": {
            "description": "Do you believe the results of the 1876 Election were truly fair? It is a common belief in the Democratic party that the election was stolen. "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 223,
        "fields": {
            "description": "A common Republican fearmongering charge is that if elected, Democrats will turn back the clock on the Civil War and Reconstruction, undoing progress and enabling the South to return to the Antebellum period. These attacks are exacerbated by your running mate. Do you have a rebuttal to this charge? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 216,
        "fields": {
            "description": "What is your stance on foreign policy? Do you support the Monroe Doctrine and President Hayes’s recent interventions in Latin America?\n"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 3763,
        "fields": {
            "description": "Due to cold weather concerns, Maine traditionally holds their local elections in September as opposed to October or November like the rest of the nation, making the state a forecast for things to come. Republicans have constantly held onto Maine, and have always gone on to win the White House. <br> Would you care to see how the results turn out? </br>"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 4240,
        "fields": {
            "description": "What will be your topic <i> du jour? </i>"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 211,
        "fields": {
            "description": "Can you state your final, definitive position on the tariff issue? "
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 226,
        "fields": {
            "description": "Be completely honest. Do you support patronage, and will you make any efforts towards Civil Service reform as President of these United States?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 3703,
        "fields": {
            "description": "Your have campaign has received a letter sent by Garfield to wealthy businessman, in which Garfield stated \"individuals and companies have the right to buy labor where they can get it cheapest,\" implying support for unrestricted Chinese immigration. However, the authenticity of this letter is uncertain. Do you go ahead and leak this anyways?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 3706,
        "fields": {
            "description": "The campaign is coming to a close. In the final weeks of the election, where would you like to expend your war chest and send the parties finest orators?"
        }
    }
];

campaignTrail_temp.answers_json = [
    {
        "model": "campaign_trail.answer",
        "pk": 1356,
        "fields": {
            "question": 166,
            "description": "He's experienced. Bayard has served in political roles since Reconstruction and hails from a prominent political family in Delaware."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1363,
        "fields": {
            "question": 168,
            "description": "The postwar amendments have gone far enough in this regard. We are fine in terms of civil rights legislation. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1364,
        "fields": {
            "question": 168,
            "description": "No need to talk about it at the moment."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1369,
        "fields": {
            "question": 170,
            "description": "It seems the gold standard is something both parties agree upon. I believe the issuing of Greenbacks to be a foolhardy idea. It would cause an unprecedented financial crisis, and is fiscally irresponsible. Rather, I support a firm pegging to the gold standard to renew American prosperity. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1370,
        "fields": {
            "question": 170,
            "description": "I support the issues of greenbacks, they worked well during the Civil War. In addition, they can create inflation, allowing assistance in farmers paying debts, and shall help lift up the common man. Additionally, this could help me gain support from the Weaver crowd. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1399,
        "fields": {
            "question": 179,
            "description": "Garfield may fancy himself as a reformist, but make no mistake, he is a corrupt crony politician. He was involved in Crédit Mobilier and will demonstrate the same corruption as previous Republican administrations. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1400,
        "fields": {
            "question": 179,
            "description": "Who is James Garfield? I'm not too worried this. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1401,
        "fields": {
            "question": 179,
            "description": "For any disagreements we may have about Garfield on policy, he is a respectable and honorable individual, as well as a fellow Union general. Let's avoid petty mudslinging this campaign.  "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1402,
        "fields": {
            "question": 179,
            "description": "Garfield is little more than a puppet for Roscoe Conkling and the corrupt Republican political machines. Notice how he has yet to make a concrete statement on Civil Service Reform?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1408,
        "fields": {
            "question": 182,
            "description": "It is a shame that that the Chinese are being treated this way. America is built on immigrants, the poor, and the oppressed, and I cannot understand why someone would discriminate against them."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1409,
        "fields": {
            "question": 182,
            "description": "Chinese immigrants are depressing Native wages, and undermine American culture, traditions, and values with their refusal to assimilate. I support any attempts to limit Chinese immigration. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1410,
        "fields": {
            "question": 182,
            "description": "Deep down, I support the plight of the Chinese, but I can't say that out loud, that would be tantamount to suicide."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1415,
        "fields": {
            "question": 184,
            "description": "I see no issue with our current course. We should continue the efforts of assimilation to civilize the Indian, as we have made great strides. The boarding schools in particular seem to be working well."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1416,
        "fields": {
            "question": 184,
            "description": "Hayes has not gone far enough. These Indians spill white blood, and make terrible use of perfectly good farming lands with their hogwash rituals. We ought to use the military to remove them by force."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1424,
        "fields": {
            "question": 186,
            "description": "I don't think thats a good idea. We should keep the race between me and Garfield without getting deep into the mud."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1425,
        "fields": {
            "question": 186,
            "description": "Arthur is a corrupt and talentless stooge who only rose due to shameless bootlicking of Conkling. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1431,
        "fields": {
            "question": 187,
            "description": "These radical, agrarian, and populistic reforms creeping into the political mainstream is truly frightening. I sincerely hope such a question is never asked of me again. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1432,
        "fields": {
            "question": 187,
            "description": "I do not have any intention of speaking about such proposals that will never be enacted. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1455,
        "fields": {
            "question": 192,
            "description": "The West is too sparsely populated for this to matter much. I will not change my policies to appeal to such an untamed and wild region. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1456,
        "fields": {
            "question": 192,
            "description": "Bayard may be a firm gold man, but I shall need to come out in the opposite to win over the West. I will come out in favor of greenbacks to win over Western states."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1460,
        "fields": {
            "question": 193,
            "description": "This election appears to be dangerously close. Perhaps speaking throughout New York, the most populous state in the Union, will help create some separation?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1461,
        "fields": {
            "question": 193,
            "description": "Actively campaigning breaks too many norms and may harm my standing. Rather, I would prefer to campaign from the comfort of my residence."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1462,
        "fields": {
            "question": 193,
            "description": "It is unbecoming as someone running for such a high office to treat it with such a lack of decorum. Groveling for votes in beneath the dignity of the presidency. I shall remain at my post on Governor's Island. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1464,
        "fields": {
            "question": 194,
            "description": "I am a steadfast supporter of labor unions. They are the only way to effectively counter the greed of big business and must be expanded as much as possible. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1465,
        "fields": {
            "question": 194,
            "description": "Collective bargaining should have no place in our society - negotiations should only be between man and employer with no outside interference. I oppose labor unions and believe their power shall be significantly curbed."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1466,
        "fields": {
            "question": 194,
            "description": "I will not be touching this issue with a ten foot pole. It is too poisonous. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1468,
        "fields": {
            "question": 195,
            "description": "I will discuss my stance against Chinese immigration; restrictions are pertinent to protect American labor."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1469,
        "fields": {
            "question": 195,
            "description": "It's important for me to discuss my stance on the tariff issue. I support low tariffs to bolster prosperity and foster international trade with foreign powers. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1470,
        "fields": {
            "question": 195,
            "description": "I will emphasize my commitment to reform and my anti-corruption stance. I will enact considerable civil service reforms as president. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1472,
        "fields": {
            "question": 196,
            "description": "Why would we sacrifice the prestige of our party with such a deal? Is it not a sign weakness to compromise with a fringe force? "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1476,
        "fields": {
            "question": 197,
            "description": "Nothing destroys so many lives as the pernicious habit of drinking alcohol. It is my dream to see a Prohibition amendment passed before I die."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1477,
        "fields": {
            "question": 197,
            "description": "Any attempts to prevent the consumption of alcohol, while good intentioned, are foolish and misguided. I oppose any attempt at a Prohibition law. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1478,
        "fields": {
            "question": 197,
            "description": "If there are laws to ban public drunkenness and a ban of liquor sales on Sunday, I am all for those measures. A blanket temperance law is a bridge too far."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1479,
        "fields": {
            "question": 197,
            "description": "I have no intention of debating temperance at the present moment."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1514,
        "fields": {
            "question": 208,
            "description": "We should bring this up constantly. I fought valiantly to preserve our Union, and I'm proud of it. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1515,
        "fields": {
            "question": 208,
            "description": "Maybe we can bring it up every now and then, but I don't plan on making it a centerpiece of my campaign. There are more pertinent issues at hand."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1516,
        "fields": {
            "question": 208,
            "description": "I do not plan on bringing this up in my campaign. There are far more important things to discuss."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1523,
        "fields": {
            "question": 211,
            "description": "I don't really have a strong stance in either direction on this issue. The tariff question is a local question. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1536,
        "fields": {
            "question": 216,
            "description": "We should be tough on foreign policy and protect American interests. I support President Hayes' strong actions in Latin America."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1537,
        "fields": {
            "question": 216,
            "description": "Why do we need to discuss foreign policy? Domestic issues take precedent."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1538,
        "fields": {
            "question": 216,
            "description": "I believe the Monroe Doctrine is an outdated document; I also believe we should take a more isolationist foreign policy, and direct our coffers to our own citizens. I rebuke the Hayes administration for their imperialist wars."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1559,
        "fields": {
            "question": 223,
            "description": "These rumors are false. Republicans trying to reopen sectional wounds to score political points is saddening to see. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1567,
        "fields": {
            "question": 226,
            "description": "I do not support patronage. I will enact several Civil Service reforms as president to end such a disgraceful practice."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1568,
        "fields": {
            "question": 226,
            "description": "I do not necessarily approve of patronage, but I will not make any efforts to end the system. A person who supports me may expect a job in my administration. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1611,
        "fields": {
            "question": 240,
            "description": "The strikes were totally justified, brought on by abuse and mistreatment and the greed of bosses. These workers should not have been silenced and I condemn the administration. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1612,
        "fields": {
            "question": 240,
            "description": "I believe the workers are entitled to better conditions, and I shall work to improve standards as president. That being said, I condemn the violence and believe President Hayes made the right choice intervening. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1613,
        "fields": {
            "question": 240,
            "description": "These radicals had no right to disrupt American industry for months on end. They disrespect law, order, and private property. I support the actions of the President and will crack down on rioting."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1614,
        "fields": {
            "question": 240,
            "description": "The original strikes were justified but I disagree with the violence. I support the actions of President Hayes, however."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1615,
        "fields": {
            "question": 241,
            "description": "There is no need. We will likely win the South regardless, and states like New York should serve as our top priority. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1616,
        "fields": {
            "question": 241,
            "description": "A Democrat losing in the South again would be simply embarrassing. While it wouldn't be preferable, if we must divert resources, divert plenty. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1617,
        "fields": {
            "question": 242,
            "description": "This act is an acceptable compromise. Gold is still favored over silver regardless. The act should remain in place but a further pursuing of silver isn't necessary. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1618,
        "fields": {
            "question": 242,
            "description": "The provisions in this act do not go far enough. The coinage of silver should be unlimited and free as opposed to some arbitrary amount."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 1619,
        "fields": {
            "question": 242,
            "description": "The gold standard is the ideal monetary system. I will pursue a repeal of this half measure the day I assume the presidency and officially end bimetallism once and for all."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3558,
        "fields": {
            "question": 193,
            "description": "Actively campaigning breaks too many norms and may harm my standing. Rather, I would prefer to campaign from the comfort of my residence. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3596,
        "fields": {
            "question": 184,
            "description": "I’m not so sure if this is the right move. Assimilation has caused unnecessary strife. We must give the natives greater cultural autonomy if we want a permanent peace."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3597,
        "fields": {
            "question": 184,
            "description": "I’m not so sure if this is the right move. Assimilation has caused unnecessary strife. We must collaborate with the natives if we want a permanent peace."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3614,
        "fields": {
            "question": 167,
            "description": "Oh please! Bayard is as good a Unionist as any! Just look at his record. I stand by him 1000% and I'm sure these attacks will amount to nothing."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3649,
        "fields": {
            "question": 242,
            "description": "This act is a halfway measure that satisfies no man. Silver men argue this doesn't go far enough and gold men oppose any silver coinage. It needs to be repealed."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3676,
        "fields": {
            "question": 168,
            "description": "No one deserves discrimination due to the color of their skin. Are all not children of God? No, we shall properly enforce the 15th and 14th amendments in the South. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3692,
        "fields": {
            "question": 241,
            "description": "Perhaps we can redirect a small bit of funding to holding the deep south, but not much. I want most of it reserved for important swing states like New York and Indiana. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3728,
        "fields": {
            "question": 216,
            "description": "I support the Monroe Doctrine as established American policy. I will always protect American interests, but I will be careful regarding future interventions."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3746,
        "fields": {
            "question": 3702,
            "description": "I am not only skeptical of immigrants from China, but also immigrants in general. How can any hyphenated American truly embrace and assimilate into our great nation while being half American? "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3747,
        "fields": {
            "question": 3702,
            "description": "I am a friend of all European immigrants. Immigrants built this great nation, and we must open our arms to the poor, downtrodden, and oppressed. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3748,
        "fields": {
            "question": 3703,
            "description": "This letter could drastically turn the tide of the election. Let's roll the dice."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3757,
        "fields": {
            "question": 3704,
            "description": "There was clearly fraud in the election, and I refuse to support the results. With that being said, we should only really emphasize this point in the South."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3759,
        "fields": {
            "question": 3704,
            "description": "I believe the results of the election to be accurate and set in stone. Us Democrats need to stop floating this around and move into the future. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3761,
        "fields": {
            "question": 3704,
            "description": "So-called ''President'' Hayes has been unjustly put in the White House through election chicanery and maneuvering by Republicans. Hayes is an illegitimate president and it should be Tilden in the presidential chair, not RutherFraud."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3764,
        "fields": {
            "question": 3763,
            "description": "Why not?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3774,
        "fields": {
            "question": 3706,
            "description": "New York with its 35 electoral vote will decide the election. Crossing the border into New Jersey couldn't hurt either. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3783,
        "fields": {
            "question": 195,
            "description": "We need to emphasize my Unionist credentials. We need to constantly remind voters about my Civil War service."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3786,
        "fields": {
            "question": 187,
            "description": "While of course I do support the free market, perhaps some of these reforms could be topics of interest in my administration. I am always one to favor better working conditions and a fair playing field for all. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3794,
        "fields": {
            "question": 3702,
            "description": "I support any immigrant community that can read, write, and assimilate into American culture. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3796,
        "fields": {
            "question": 3702,
            "description": "No comment."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3850,
        "fields": {
            "question": 3849,
            "description": "The best approach is to tap into my war hero appeal. I will not discuss any of the major issues and de-politicize my campaign. Rather, we shall discuss my wartime achievements. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3860,
        "fields": {
            "question": 196,
            "description": "I will support any proposal for fusion tickets, if feasible. Let's see if we can get fusion tickets put together in every competitive state. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3871,
        "fields": {
            "question": 3706,
            "description": "Illinois and Indiana. They represent the birth of our party, and Indiana was lost by Hayes last election."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3877,
        "fields": {
            "question": 3706,
            "description": "The West Coast. While sparsely populated, they represent a fine and truly beautiful region that is oft-neglected. Besides, with the Morey Letter, I need to regain my support out there. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3879,
        "fields": {
            "question": 3706,
            "description": "North Carolina. I understand it is not as needed electorally, but it could reaffirm this \"Solid South\" I keep hearing so much about. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3886,
        "fields": {
            "question": 3849,
            "description": "The Grant administration was the most corrupt administration in American history, and President Hayes has not championed reform as promised. Maybe both wings of the Republicans are truly two sides of the same coin, each controlled by Conkling. Meanwhile, I will vigorously pursue reform and eradicate the spoils system."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3890,
        "fields": {
            "question": 3849,
            "description": "We shall campaign as a moderate, conciliatory leader above petty partisan battles. I bring reasonable, tested, and sensible policies to most issues of the day. I am an avowed moderate on tariffs, currency, and labor issues."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3900,
        "fields": {
            "question": 3849,
            "description": "We need to win over the support of more traditional Democrats who may be inclined to not trust me. I support low tariffs, a reduction in the size of government, non-interference in foreign affairs, and respect for the rights of the states."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3906,
        "fields": {
            "question": 166,
            "description": "Thomas Bayard is a strong unity pick. He was my main competitor for the Democratic nomination, and his selection proves the Democrats are united, regardless of exact and specific points of view."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 3925,
        "fields": {
            "question": 196,
            "description": "I will support any proposal for fusion tickets, if feasible. If Weaver can withdraw from all states that seem competitive, we shall respond in kind in safe Republican states. Weaver can also remain on ballots in the South. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4039,
        "fields": {
            "question": 3704,
            "description": "I don't believe the results were legitimate, but I don't plan to touch on this much. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4048,
        "fields": {
            "question": 211,
            "description": "We need high tariffs on most products to facilitate interior trade and grow our prosperity, as well as to product our industrial workers from foreign competition. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4052,
        "fields": {
            "question": 211,
            "description": "We need low tariffs or free trade, to facilitate trade with foreign powers and lower prices for consumers. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4060,
        "fields": {
            "question": 211,
            "description": "I believe we need to keep tariffs low on most products, but in areas where we have new growing industries, tariffs can be higher."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4062,
        "fields": {
            "question": 3703,
            "description": "This letter could drastically turn the tide of the election. Let's roll the dice."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4063,
        "fields": {
            "question": 3703,
            "description": "This letter could drastically turn the tide of the election. Let's roll the dice."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4076,
        "fields": {
            "question": 3703,
            "description": "Christ no, I'd rather not get involved in a thing like this. If its proven to be fake, my campaign could be destroyed."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4082,
        "fields": {
            "question": 167,
            "description": "We should have Bayard give a speech to assuage these concerns. I'm sure it will go over well."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4083,
        "fields": {
            "question": 167,
            "description": "I shall speak on this myself. As a Civil War general, I am uniquely qualified to truly let bygones be bygones. I have to intention of reversing the sacrifices of our boys in blue. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4084,
        "fields": {
            "question": 167,
            "description": "I don't think there is much I can respond with here. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4238,
        "fields": {
            "question": 192,
            "description": "Bayard may be a firm gold man, but realistically, he's the Vice President! He will not have any significant input in my administration and will be relegated to his duties in such an office. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4241,
        "fields": {
            "question": 4240,
            "description": "I will discuss my stance against Chinese immigration; restrictions are pertinent to protect American labor."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4248,
        "fields": {
            "question": 4240,
            "description": "It's important for me to discuss my stance on the tariff issue. I support low tariffs to bolster prosperity and foster international trade with foreign powers. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4253,
        "fields": {
            "question": 4240,
            "description": "I will emphasize my commitment to reform and my anti-corruption stance. I will enact considerable civil service reforms as president. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 4258,
        "fields": {
            "question": 4240,
            "description": "We need to emphasize my Unionist credentials. We need to constantly remind voters about my Civil War service."
        }
    }
];

campaignTrail_temp.states_json = [
    {
        "model": "campaign_trail.state",
        "pk": 3178,
        "fields": {
            "name": "Alabama",
            "abbr": "AL",
            "electoral_votes": 10,
            "popular_votes": 151902,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3187,
        "fields": {
            "name": "Arkansas",
            "abbr": "AR",
            "electoral_votes": 6,
            "popular_votes": 107772,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3196,
        "fields": {
            "name": "California",
            "abbr": "CA",
            "electoral_votes": 6,
            "popular_votes": 164321,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3205,
        "fields": {
            "name": "Colorado",
            "abbr": "CO",
            "electoral_votes": 3,
            "popular_votes": 53546,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3214,
        "fields": {
            "name": "Connecticut",
            "abbr": "CT",
            "electoral_votes": 6,
            "popular_votes": 132798,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3223,
        "fields": {
            "name": "Delaware",
            "abbr": "DE",
            "electoral_votes": 3,
            "popular_votes": 29458,
            "poll_closing_time": 125,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3232,
        "fields": {
            "name": "Florida",
            "abbr": "FL",
            "electoral_votes": 4,
            "popular_votes": 51618,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3241,
        "fields": {
            "name": "Georgia",
            "abbr": "GA",
            "electoral_votes": 11,
            "popular_votes": 156305,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3250,
        "fields": {
            "name": "Iowa",
            "abbr": "IA",
            "electoral_votes": 11,
            "popular_votes": 322668,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3259,
        "fields": {
            "name": "Illinois ",
            "abbr": "IL",
            "electoral_votes": 21,
            "popular_votes": 622305,
            "poll_closing_time": 130,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3268,
        "fields": {
            "name": "Indiana",
            "abbr": "IN",
            "electoral_votes": 15,
            "popular_votes": 470747,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3277,
        "fields": {
            "name": "Kansas",
            "abbr": "KS",
            "electoral_votes": 5,
            "popular_votes": 201236,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3286,
        "fields": {
            "name": "Kentucky",
            "abbr": "KY",
            "electoral_votes": 12,
            "popular_votes": 267097,
            "poll_closing_time": 14,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3295,
        "fields": {
            "name": "Lousiana ",
            "abbr": "LA",
            "electoral_votes": 8,
            "popular_votes": 104462,
            "poll_closing_time": 124,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3304,
        "fields": {
            "name": "Massachusetts",
            "abbr": "MA",
            "electoral_votes": 13,
            "popular_votes": 282265,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3313,
        "fields": {
            "name": "Maryland",
            "abbr": "MD",
            "electoral_votes": 8,
            "popular_votes": 172221,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3322,
        "fields": {
            "name": "Maine",
            "abbr": "ME",
            "electoral_votes": 7,
            "popular_votes": 143903,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3331,
        "fields": {
            "name": "Michigan",
            "abbr": "MI",
            "electoral_votes": 11,
            "popular_votes": 352701,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3340,
        "fields": {
            "name": "Minnesota",
            "abbr": "MN",
            "electoral_votes": 5,
            "popular_votes": 150770,
            "poll_closing_time": 122,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3349,
        "fields": {
            "name": "Missouri",
            "abbr": "MO",
            "electoral_votes": 15,
            "popular_votes": 397289,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3358,
        "fields": {
            "name": "Mississippi",
            "abbr": "MS",
            "electoral_votes": 8,
            "popular_votes": 151902,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3367,
        "fields": {
            "name": "North Carolina",
            "abbr": "NC",
            "electoral_votes": 10,
            "popular_votes": 239820,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3376,
        "fields": {
            "name": "Nebraska",
            "abbr": "NE",
            "electoral_votes": 3,
            "popular_votes": 87452,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3385,
        "fields": {
            "name": "New Hampshire",
            "abbr": "NH",
            "electoral_votes": 5,
            "popular_votes": 86361,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3394,
        "fields": {
            "name": "New Jersey",
            "abbr": "NJ",
            "electoral_votes": 9,
            "popular_votes": 245928,
            "poll_closing_time": 135,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3403,
        "fields": {
            "name": "Nevada",
            "abbr": "NV",
            "electoral_votes": 3,
            "popular_votes": 18345,
            "poll_closing_time": 125,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3412,
        "fields": {
            "name": "New York",
            "abbr": "NY",
            "electoral_votes": 35,
            "popular_votes": 1103945,
            "poll_closing_time": 150,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3421,
        "fields": {
            "name": "Ohio",
            "abbr": "OH",
            "electoral_votes": 22,
            "popular_votes": 724967,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3430,
        "fields": {
            "name": "Oregon",
            "abbr": "OR",
            "electoral_votes": 3,
            "popular_votes": 40863,
            "poll_closing_time": 126,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3439,
        "fields": {
            "name": "Pennsylvania",
            "abbr": "PA",
            "electoral_votes": 29,
            "popular_votes": 874783,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3448,
        "fields": {
            "name": "Rhode Island",
            "abbr": "RI",
            "electoral_votes": 4,
            "popular_votes": 29235,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3457,
        "fields": {
            "name": "South Carolina",
            "abbr": "SC",
            "electoral_votes": 7,
            "popular_votes": 169793,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3466,
        "fields": {
            "name": "Tennessee",
            "abbr": "TN",
            "electoral_votes": 12,
            "popular_votes": 243263,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3475,
        "fields": {
            "name": "Texas",
            "abbr": "TX",
            "electoral_votes": 8,
            "popular_votes": 241726,
            "poll_closing_time": 128,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3484,
        "fields": {
            "name": "Virginia ",
            "abbr": "VA",
            "electoral_votes": 11,
            "popular_votes": 212281,
            "poll_closing_time": 129,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3493,
        "fields": {
            "name": "Vermont",
            "abbr": "VT",
            "electoral_votes": 5,
            "popular_votes": 48829,
            "poll_closing_time": 13,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3502,
        "fields": {
            "name": "Wisconsin",
            "abbr": "WI",
            "electoral_votes": 10,
            "popular_votes": 267214,
            "poll_closing_time": 125,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    },
    {
        "model": "campaign_trail.state",
        "pk": 3511,
        "fields": {
            "name": "West Virginia ",
            "abbr": "WV",
            "electoral_votes": 5,
            "popular_votes": 112641,
            "poll_closing_time": 128,
            "winner_take_all_flg": 1,
            "election": "5"
        }
    }
];

campaignTrail_temp.issues_json = [
    {
        "model": "campaign_trail.issue",
        "pk": 6,
        "fields": {
            "name": "Corruption",
            "description": "Corruption has been a lingering issue since Grant, when the rot and stench of corruption consumed his administration, souring public opinion of Reconstruction in the process. President Hayes has made significant strides in trying to reduce corruption, but much work is to be done.",
            "stance_1": "Indifferent",
            "stance_desc_1": "Corruption is not a major issue in this state, and they may be more lukewarm to Civil Service Reform.\n",
            "stance_2": "Indifferent",
            "stance_desc_2": "Corruption is not a major issue in this state, and they may be more lukewarm to Civil Service Reform.\n",
            "stance_3": "Slightly Against",
            "stance_desc_3": "This state is anti-corruption and may support some Civil Service Reforms.\n",
            "stance_4": "Slightly Against",
            "stance_desc_4": "This state is anti-corruption and may support some Civil Service Reforms.\n",
            "stance_5": "Against",
            "stance_desc_5": "This state is anti-corruption and supports civil service reform to root out corruption.\n",
            "stance_6": "Against",
            "stance_desc_6": "This state is anti-corruption and supports civil service reform to root out corruption.\n",
            "stance_7": "Strongly Against",
            "stance_desc_7": "This state is anti-corruption and supports drastic civil service reform to root out corruption.\n",
            "election": 5
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 7,
        "fields": {
            "name": "Tariffs",
            "description": "Tariffs have been a defining and deeply sectional issue since the Republic was founded; some may believe the Civil War began because of it. The main way the government earns funds, the North favors protection and the South free trade. As Republicans favor protection and have been in power for 20 years, tariffs remain sky high. ",
            "stance_1": "Strongly Supportive",
            "stance_desc_1": "Believes tariffs are the only way to bolster internal trade, and is steadfastly against any tariff reductions.\n",
            "stance_2": "Supportive",
            "stance_desc_2": "Believes tariffs are the only way to bolster internal trade, and is against tariff reductions.\n",
            "stance_3": "Slightly Supportive",
            "stance_desc_3": "Supports high tariffs to a degree, but may have a more nuanced stance on the issue.\n",
            "stance_4": "Moderate",
            "stance_desc_4": "Has no strong stance, but can be swayed in either direction.",
            "stance_5": "Slightly Opposed",
            "stance_desc_5": "Against high tariffs, but may have a more nuanced view on the issue.\n\n",
            "stance_6": "Opposed",
            "stance_desc_6": "Believes low tariffs are the only way to bolster international trade, and is against tariff raises.\n\n",
            "stance_7": "Strongly Opposed",
            "stance_desc_7": "\nBelieves low tariffs are the only way to bolster international trade, and are steadfastedly against tariff raises.\n",
            "election": 5
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 8,
        "fields": {
            "name": "Economics",
            "description": "A broad scope of economic issues, ranging from currency to Greenbacks to government relief. ",
            "stance_1": "Very Conservative",
            "stance_desc_1": "Strongly favors the gold standard, strongly opposes Greenbacks, and strongly opposes efforts for government relief. ",
            "stance_2": "Conservative",
            "stance_desc_2": "Favors the gold standard, opposes Greenbacks, and opposes efforts for government relief. ",
            "stance_3": "Leans Conservative ",
            "stance_desc_3": "Favors the gold standard, opposes Greenbacks, and opposes efforts for government relief. ",
            "stance_4": "Moderate",
            "stance_desc_4": "May support limited use of greenbacks and some economic relief for struggling workers, and perhaps some limits to the Gold Standard.\n",
            "stance_5": "Leans Progressive",
            "stance_desc_5": "Likely supports greenbacks and economic relief.\n",
            "stance_6": "Progressive",
            "stance_desc_6": "Supports greenbacks and economic relief.\n",
            "stance_7": "Very Progressive ",
            "stance_desc_7": "Strongly supports greenbacks and economic relief.\n",
            "election": 5
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 9,
        "fields": {
            "name": "Labor and Business",
            "description": "Issues regarding Labor Unions and Businesses.",
            "stance_1": "Very Conservative",
            "stance_desc_1": "Believes Labor Unions are threats to society and must be eradicated. Would support labor leaders being imprisoned if necessary. Believes in a lack of interference on government regulations on business.\n",
            "stance_2": "Conservative",
            "stance_desc_2": "Believes Labor Unions are threats to society, but would prefer going after them via the courts as opposed to force. Does not believe the government should regulate business.\n",
            "stance_3": "Leans Conservative",
            "stance_desc_3": "Believes Labor Unions are threats to society, but would prefer going after them via the courts as opposed to force. Does not believe the government should regulate business.\n",
            "stance_4": "Moderate",
            "stance_desc_4": "Has no strong opinions on labor issues, but can be swayed in either direction.\n",
            "stance_5": "Leans Progressive",
            "stance_desc_5": "Supports labor unions, but is weary of strikes and violence. Supports some government regulations on business.\n",
            "stance_6": "Progressive",
            "stance_desc_6": "Supports labor unions, and opposes efforts to undermine them. Supports government regulations on business.\n",
            "stance_7": "Very Progressive",
            "stance_desc_7": "Believes any attempt to go after or undermine labor unions is tyranny by the government. Believes Robber Barrons are evil and supports any government action to curb their power.\n",
            "election": 5
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 10,
        "fields": {
            "name": "Immigrants",
            "description": "Since Columbus landed on the shores of the Caribbean, immigrants have come from their homelands in numerous waves. The tides wax and wane, and but never cease. Immigrants are viewed with distrust or disdain by many, but are a crucial voting bloc. ",
            "stance_1": "None",
            "stance_desc_1": "Has no noticeable immigrant population.",
            "stance_2": "Few",
            "stance_desc_2": "Has little noticeable immigrant population.",
            "stance_3": "Few",
            "stance_desc_3": "Has little noticeable immigrant population.",
            "stance_4": "Some",
            "stance_desc_4": "Has a noticeable immigrant population.",
            "stance_5": "Some",
            "stance_desc_5": "Has a noticeable immigrant population.",
            "stance_6": "Many",
            "stance_desc_6": "Has a very noticeable immigrant population.",
            "stance_7": "Many",
            "stance_desc_7": "Has a very noticeable immigrant population.",
            "election": 5
        }
    }
];

campaignTrail_temp.state_issue_score_json = [
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3182,
        "fields": {
            "state": 3178,
            "issue": 6,
            "state_issue_score": 0.6,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3183,
        "fields": {
            "state": 3178,
            "issue": 7,
            "state_issue_score": 0.9,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3184,
        "fields": {
            "state": 3178,
            "issue": 8,
            "state_issue_score": 0.4,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3185,
        "fields": {
            "state": 3178,
            "issue": 9,
            "state_issue_score": 0,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3186,
        "fields": {
            "state": 3178,
            "issue": 10,
            "state_issue_score": -0.6,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3191,
        "fields": {
            "state": 3187,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3192,
        "fields": {
            "state": 3187,
            "issue": 7,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3193,
        "fields": {
            "state": 3187,
            "issue": 8,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3194,
        "fields": {
            "state": 3187,
            "issue": 9,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3195,
        "fields": {
            "state": 3187,
            "issue": 10,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3200,
        "fields": {
            "state": 3196,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3201,
        "fields": {
            "state": 3196,
            "issue": 7,
            "state_issue_score": 0.2,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3202,
        "fields": {
            "state": 3196,
            "issue": 8,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3203,
        "fields": {
            "state": 3196,
            "issue": 9,
            "state_issue_score": 0.2,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3204,
        "fields": {
            "state": 3196,
            "issue": 10,
            "state_issue_score": 0.5,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3209,
        "fields": {
            "state": 3205,
            "issue": 6,
            "state_issue_score": 0.5,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3210,
        "fields": {
            "state": 3205,
            "issue": 7,
            "state_issue_score": -0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3211,
        "fields": {
            "state": 3205,
            "issue": 8,
            "state_issue_score": 0.6,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3212,
        "fields": {
            "state": 3205,
            "issue": 9,
            "state_issue_score": 0,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3213,
        "fields": {
            "state": 3205,
            "issue": 10,
            "state_issue_score": -0.4,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3218,
        "fields": {
            "state": 3214,
            "issue": 6,
            "state_issue_score": 0.4,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3219,
        "fields": {
            "state": 3214,
            "issue": 7,
            "state_issue_score": -0.8,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3220,
        "fields": {
            "state": 3214,
            "issue": 8,
            "state_issue_score": -0.5,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3221,
        "fields": {
            "state": 3214,
            "issue": 9,
            "state_issue_score": -0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3222,
        "fields": {
            "state": 3214,
            "issue": 10,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3227,
        "fields": {
            "state": 3223,
            "issue": 6,
            "state_issue_score": 0.9,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3228,
        "fields": {
            "state": 3223,
            "issue": 7,
            "state_issue_score": 0.5,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3229,
        "fields": {
            "state": 3223,
            "issue": 8,
            "state_issue_score": -0.4,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3230,
        "fields": {
            "state": 3223,
            "issue": 9,
            "state_issue_score": 0,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3231,
        "fields": {
            "state": 3223,
            "issue": 10,
            "state_issue_score": -0.5,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3236,
        "fields": {
            "state": 3232,
            "issue": 6,
            "state_issue_score": 0.9,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3237,
        "fields": {
            "state": 3232,
            "issue": 7,
            "state_issue_score": 0.6,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3238,
        "fields": {
            "state": 3232,
            "issue": 8,
            "state_issue_score": -0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3239,
        "fields": {
            "state": 3232,
            "issue": 9,
            "state_issue_score": 0.4,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3240,
        "fields": {
            "state": 3232,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3245,
        "fields": {
            "state": 3241,
            "issue": 6,
            "state_issue_score": 0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3246,
        "fields": {
            "state": 3241,
            "issue": 7,
            "state_issue_score": 0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3247,
        "fields": {
            "state": 3241,
            "issue": 8,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3248,
        "fields": {
            "state": 3241,
            "issue": 9,
            "state_issue_score": 0.45,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3249,
        "fields": {
            "state": 3241,
            "issue": 10,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3254,
        "fields": {
            "state": 3250,
            "issue": 6,
            "state_issue_score": 0.9,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3255,
        "fields": {
            "state": 3250,
            "issue": 7,
            "state_issue_score": 0.9,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3256,
        "fields": {
            "state": 3250,
            "issue": 8,
            "state_issue_score": 0.1,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3257,
        "fields": {
            "state": 3250,
            "issue": 9,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3258,
        "fields": {
            "state": 3250,
            "issue": 10,
            "state_issue_score": 0.2,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3263,
        "fields": {
            "state": 3259,
            "issue": 6,
            "state_issue_score": 0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3264,
        "fields": {
            "state": 3259,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3265,
        "fields": {
            "state": 3259,
            "issue": 8,
            "state_issue_score": 0.1,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3266,
        "fields": {
            "state": 3259,
            "issue": 9,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3267,
        "fields": {
            "state": 3259,
            "issue": 10,
            "state_issue_score": 0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3272,
        "fields": {
            "state": 3268,
            "issue": 6,
            "state_issue_score": 0.7,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3273,
        "fields": {
            "state": 3268,
            "issue": 7,
            "state_issue_score": 0.4,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3274,
        "fields": {
            "state": 3268,
            "issue": 8,
            "state_issue_score": 0.1,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3275,
        "fields": {
            "state": 3268,
            "issue": 9,
            "state_issue_score": 0,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3276,
        "fields": {
            "state": 3268,
            "issue": 10,
            "state_issue_score": 0.4,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3281,
        "fields": {
            "state": 3277,
            "issue": 6,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3282,
        "fields": {
            "state": 3277,
            "issue": 7,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3283,
        "fields": {
            "state": 3277,
            "issue": 8,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3284,
        "fields": {
            "state": 3277,
            "issue": 9,
            "state_issue_score": 0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3285,
        "fields": {
            "state": 3277,
            "issue": 10,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3290,
        "fields": {
            "state": 3286,
            "issue": 6,
            "state_issue_score": 0.9,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3291,
        "fields": {
            "state": 3286,
            "issue": 7,
            "state_issue_score": 0.5,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3292,
        "fields": {
            "state": 3286,
            "issue": 8,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3293,
        "fields": {
            "state": 3286,
            "issue": 9,
            "state_issue_score": -0.2,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3294,
        "fields": {
            "state": 3286,
            "issue": 10,
            "state_issue_score": -0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3299,
        "fields": {
            "state": 3295,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3300,
        "fields": {
            "state": 3295,
            "issue": 7,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3301,
        "fields": {
            "state": 3295,
            "issue": 8,
            "state_issue_score": -0.42,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3302,
        "fields": {
            "state": 3295,
            "issue": 9,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3303,
        "fields": {
            "state": 3295,
            "issue": 10,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3308,
        "fields": {
            "state": 3304,
            "issue": 6,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3309,
        "fields": {
            "state": 3304,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3310,
        "fields": {
            "state": 3304,
            "issue": 8,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3311,
        "fields": {
            "state": 3304,
            "issue": 9,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3312,
        "fields": {
            "state": 3304,
            "issue": 10,
            "state_issue_score": 0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3317,
        "fields": {
            "state": 3313,
            "issue": 6,
            "state_issue_score": 0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3318,
        "fields": {
            "state": 3313,
            "issue": 7,
            "state_issue_score": 0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3319,
        "fields": {
            "state": 3313,
            "issue": 8,
            "state_issue_score": -0.331,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3320,
        "fields": {
            "state": 3313,
            "issue": 9,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3321,
        "fields": {
            "state": 3313,
            "issue": 10,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3326,
        "fields": {
            "state": 3322,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3327,
        "fields": {
            "state": 3322,
            "issue": 7,
            "state_issue_score": -0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3328,
        "fields": {
            "state": 3322,
            "issue": 8,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3329,
        "fields": {
            "state": 3322,
            "issue": 9,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3330,
        "fields": {
            "state": 3322,
            "issue": 10,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3335,
        "fields": {
            "state": 3331,
            "issue": 6,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3336,
        "fields": {
            "state": 3331,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3337,
        "fields": {
            "state": 3331,
            "issue": 8,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3338,
        "fields": {
            "state": 3331,
            "issue": 9,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3339,
        "fields": {
            "state": 3331,
            "issue": 10,
            "state_issue_score": 0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3344,
        "fields": {
            "state": 3340,
            "issue": 6,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3345,
        "fields": {
            "state": 3340,
            "issue": 7,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3346,
        "fields": {
            "state": 3340,
            "issue": 8,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3347,
        "fields": {
            "state": 3340,
            "issue": 9,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3348,
        "fields": {
            "state": 3340,
            "issue": 10,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3353,
        "fields": {
            "state": 3349,
            "issue": 6,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3354,
        "fields": {
            "state": 3349,
            "issue": 7,
            "state_issue_score": 0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3355,
        "fields": {
            "state": 3349,
            "issue": 8,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3356,
        "fields": {
            "state": 3349,
            "issue": 9,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3357,
        "fields": {
            "state": 3349,
            "issue": 10,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3362,
        "fields": {
            "state": 3358,
            "issue": 6,
            "state_issue_score": 0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3363,
        "fields": {
            "state": 3358,
            "issue": 7,
            "state_issue_score": 0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3364,
        "fields": {
            "state": 3358,
            "issue": 8,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3365,
        "fields": {
            "state": 3358,
            "issue": 9,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3366,
        "fields": {
            "state": 3358,
            "issue": 10,
            "state_issue_score": -0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3371,
        "fields": {
            "state": 3367,
            "issue": 6,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3372,
        "fields": {
            "state": 3367,
            "issue": 7,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3373,
        "fields": {
            "state": 3367,
            "issue": 8,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3374,
        "fields": {
            "state": 3367,
            "issue": 9,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3375,
        "fields": {
            "state": 3367,
            "issue": 10,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3380,
        "fields": {
            "state": 3376,
            "issue": 6,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3381,
        "fields": {
            "state": 3376,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3382,
        "fields": {
            "state": 3376,
            "issue": 8,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3383,
        "fields": {
            "state": 3376,
            "issue": 9,
            "state_issue_score": 0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3384,
        "fields": {
            "state": 3376,
            "issue": 10,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3389,
        "fields": {
            "state": 3385,
            "issue": 6,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3390,
        "fields": {
            "state": 3385,
            "issue": 7,
            "state_issue_score": -0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3391,
        "fields": {
            "state": 3385,
            "issue": 8,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3392,
        "fields": {
            "state": 3385,
            "issue": 9,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3393,
        "fields": {
            "state": 3385,
            "issue": 10,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3398,
        "fields": {
            "state": 3394,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3399,
        "fields": {
            "state": 3394,
            "issue": 7,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3400,
        "fields": {
            "state": 3394,
            "issue": 8,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3401,
        "fields": {
            "state": 3394,
            "issue": 9,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3402,
        "fields": {
            "state": 3394,
            "issue": 10,
            "state_issue_score": 0.677777,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3407,
        "fields": {
            "state": 3403,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3408,
        "fields": {
            "state": 3403,
            "issue": 7,
            "state_issue_score": 0.5,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3409,
        "fields": {
            "state": 3403,
            "issue": 8,
            "state_issue_score": 0.9,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3410,
        "fields": {
            "state": 3403,
            "issue": 9,
            "state_issue_score": 0.8,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3411,
        "fields": {
            "state": 3403,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3416,
        "fields": {
            "state": 3412,
            "issue": 6,
            "state_issue_score": 0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3417,
        "fields": {
            "state": 3412,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3418,
        "fields": {
            "state": 3412,
            "issue": 8,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3419,
        "fields": {
            "state": 3412,
            "issue": 9,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3420,
        "fields": {
            "state": 3412,
            "issue": 10,
            "state_issue_score": 0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3425,
        "fields": {
            "state": 3421,
            "issue": 6,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3426,
        "fields": {
            "state": 3421,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3427,
        "fields": {
            "state": 3421,
            "issue": 8,
            "state_issue_score": 0.2,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3428,
        "fields": {
            "state": 3421,
            "issue": 9,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3429,
        "fields": {
            "state": 3421,
            "issue": 10,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3434,
        "fields": {
            "state": 3430,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3435,
        "fields": {
            "state": 3430,
            "issue": 7,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3436,
        "fields": {
            "state": 3430,
            "issue": 8,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3437,
        "fields": {
            "state": 3430,
            "issue": 9,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3438,
        "fields": {
            "state": 3430,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3443,
        "fields": {
            "state": 3439,
            "issue": 6,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3444,
        "fields": {
            "state": 3439,
            "issue": 7,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3445,
        "fields": {
            "state": 3439,
            "issue": 8,
            "state_issue_score": 0.6,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3446,
        "fields": {
            "state": 3439,
            "issue": 9,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3447,
        "fields": {
            "state": 3439,
            "issue": 10,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3452,
        "fields": {
            "state": 3448,
            "issue": 6,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3453,
        "fields": {
            "state": 3448,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3454,
        "fields": {
            "state": 3448,
            "issue": 8,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3455,
        "fields": {
            "state": 3448,
            "issue": 9,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3456,
        "fields": {
            "state": 3448,
            "issue": 10,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3461,
        "fields": {
            "state": 3457,
            "issue": 6,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3462,
        "fields": {
            "state": 3457,
            "issue": 7,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3463,
        "fields": {
            "state": 3457,
            "issue": 8,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3464,
        "fields": {
            "state": 3457,
            "issue": 9,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3465,
        "fields": {
            "state": 3457,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3470,
        "fields": {
            "state": 3466,
            "issue": 6,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3471,
        "fields": {
            "state": 3466,
            "issue": 7,
            "state_issue_score": 0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3472,
        "fields": {
            "state": 3466,
            "issue": 8,
            "state_issue_score": -0.3,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3473,
        "fields": {
            "state": 3466,
            "issue": 9,
            "state_issue_score": -0.6,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3474,
        "fields": {
            "state": 3466,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 0
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3479,
        "fields": {
            "state": 3475,
            "issue": 6,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3480,
        "fields": {
            "state": 3475,
            "issue": 7,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3481,
        "fields": {
            "state": 3475,
            "issue": 8,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3482,
        "fields": {
            "state": 3475,
            "issue": 9,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3483,
        "fields": {
            "state": 3475,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3488,
        "fields": {
            "state": 3484,
            "issue": 6,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3489,
        "fields": {
            "state": 3484,
            "issue": 7,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3490,
        "fields": {
            "state": 3484,
            "issue": 8,
            "state_issue_score": -0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3491,
        "fields": {
            "state": 3484,
            "issue": 9,
            "state_issue_score": 0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3492,
        "fields": {
            "state": 3484,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3497,
        "fields": {
            "state": 3493,
            "issue": 6,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3498,
        "fields": {
            "state": 3493,
            "issue": 7,
            "state_issue_score": -0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3499,
        "fields": {
            "state": 3493,
            "issue": 8,
            "state_issue_score": -0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3500,
        "fields": {
            "state": 3493,
            "issue": 9,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3501,
        "fields": {
            "state": 3493,
            "issue": 10,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3506,
        "fields": {
            "state": 3502,
            "issue": 6,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3507,
        "fields": {
            "state": 3502,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3508,
        "fields": {
            "state": 3502,
            "issue": 8,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3509,
        "fields": {
            "state": 3502,
            "issue": 9,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3510,
        "fields": {
            "state": 3502,
            "issue": 10,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3515,
        "fields": {
            "state": 3511,
            "issue": 6,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3516,
        "fields": {
            "state": 3511,
            "issue": 7,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3517,
        "fields": {
            "state": 3511,
            "issue": 8,
            "state_issue_score": 0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3518,
        "fields": {
            "state": 3511,
            "issue": 9,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 3519,
        "fields": {
            "state": 3511,
            "issue": 10,
            "state_issue_score": -0.8,
            "weight": 1.5
        }
    }
];

campaignTrail_temp.candidate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21,
        "fields": {
            "candidate": 20,
            "issue": 6,
            "issue_score": -0.6
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 22,
        "fields": {
            "candidate": 20,
            "issue": 7,
            "issue_score": -0.4
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 23,
        "fields": {
            "candidate": 20,
            "issue": 8,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 24,
        "fields": {
            "candidate": 20,
            "issue": 9,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 25,
        "fields": {
            "candidate": 20,
            "issue": 10,
            "issue_score": 0.15
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 26,
        "fields": {
            "candidate": 21,
            "issue": 6,
            "issue_score": 0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 27,
        "fields": {
            "candidate": 21,
            "issue": 7,
            "issue_score": 0.55
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 28,
        "fields": {
            "candidate": 21,
            "issue": 8,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 29,
        "fields": {
            "candidate": 21,
            "issue": 9,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 30,
        "fields": {
            "candidate": 21,
            "issue": 10,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 31,
        "fields": {
            "candidate": 22,
            "issue": 6,
            "issue_score": -0.75
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 32,
        "fields": {
            "candidate": 22,
            "issue": 7,
            "issue_score": 0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 33,
        "fields": {
            "candidate": 22,
            "issue": 8,
            "issue_score": -0.1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 34,
        "fields": {
            "candidate": 22,
            "issue": 9,
            "issue_score": -0.2
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 35,
        "fields": {
            "candidate": 22,
            "issue": 10,
            "issue_score": -0.6
        }
    }
];

campaignTrail_temp.running_mate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 126,
        "fields": {
            "candidate": 45,
            "issue": 6,
            "issue_score": -0.6
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 127,
        "fields": {
            "candidate": 45,
            "issue": 7,
            "issue_score": -0.65
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 128,
        "fields": {
            "candidate": 45,
            "issue": 8,
            "issue_score": -0.45
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 129,
        "fields": {
            "candidate": 45,
            "issue": 9,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 130,
        "fields": {
            "candidate": 45,
            "issue": 10,
            "issue_score": -0.15
        }
    }
];

campaignTrail_temp.candidate_state_multiplier_json = [
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3179,
        "fields": {
            "candidate": 20,
            "state": 3178,
            "state_multiplier": 37
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3180,
        "fields": {
            "candidate": 21,
            "state": 3178,
            "state_multiplier": 80
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3181,
        "fields": {
            "candidate": 22,
            "state": 3178,
            "state_multiplier": 2
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3188,
        "fields": {
            "candidate": 20,
            "state": 3187,
            "state_multiplier": 38
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3189,
        "fields": {
            "candidate": 21,
            "state": 3187,
            "state_multiplier": 70
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3190,
        "fields": {
            "candidate": 22,
            "state": 3187,
            "state_multiplier": 3
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3197,
        "fields": {
            "candidate": 20,
            "state": 3196,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3198,
        "fields": {
            "candidate": 21,
            "state": 3196,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3199,
        "fields": {
            "candidate": 22,
            "state": 3196,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3206,
        "fields": {
            "candidate": 20,
            "state": 3205,
            "state_multiplier": 69
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3207,
        "fields": {
            "candidate": 21,
            "state": 3205,
            "state_multiplier": 60
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3208,
        "fields": {
            "candidate": 22,
            "state": 3205,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3215,
        "fields": {
            "candidate": 20,
            "state": 3214,
            "state_multiplier": 1.17
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3216,
        "fields": {
            "candidate": 21,
            "state": 3214,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3217,
        "fields": {
            "candidate": 22,
            "state": 3214,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3224,
        "fields": {
            "candidate": 20,
            "state": 3223,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3225,
        "fields": {
            "candidate": 21,
            "state": 3223,
            "state_multiplier": 1.26
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3226,
        "fields": {
            "candidate": 22,
            "state": 3223,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3233,
        "fields": {
            "candidate": 20,
            "state": 3232,
            "state_multiplier": 3.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3234,
        "fields": {
            "candidate": 21,
            "state": 3232,
            "state_multiplier": 4.91
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3235,
        "fields": {
            "candidate": 22,
            "state": 3232,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3242,
        "fields": {
            "candidate": 20,
            "state": 3241,
            "state_multiplier": 45
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3243,
        "fields": {
            "candidate": 21,
            "state": 3241,
            "state_multiplier": 90
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3244,
        "fields": {
            "candidate": 22,
            "state": 3241,
            "state_multiplier": 0.1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3251,
        "fields": {
            "candidate": 20,
            "state": 3250,
            "state_multiplier": 5
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3252,
        "fields": {
            "candidate": 21,
            "state": 3250,
            "state_multiplier": 2.65
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3253,
        "fields": {
            "candidate": 22,
            "state": 3250,
            "state_multiplier": 0.65
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3260,
        "fields": {
            "candidate": 20,
            "state": 3259,
            "state_multiplier": 4.93
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3261,
        "fields": {
            "candidate": 21,
            "state": 3259,
            "state_multiplier": 3.83
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3262,
        "fields": {
            "candidate": 22,
            "state": 3259,
            "state_multiplier": 0.61
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3269,
        "fields": {
            "candidate": 20,
            "state": 3268,
            "state_multiplier": 5
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3270,
        "fields": {
            "candidate": 21,
            "state": 3268,
            "state_multiplier": 4.5
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3271,
        "fields": {
            "candidate": 22,
            "state": 3268,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3278,
        "fields": {
            "candidate": 20,
            "state": 3277,
            "state_multiplier": 4.89
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3279,
        "fields": {
            "candidate": 21,
            "state": 3277,
            "state_multiplier": 0.75
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3280,
        "fields": {
            "candidate": 22,
            "state": 3277,
            "state_multiplier": 0.36
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3287,
        "fields": {
            "candidate": 20,
            "state": 3286,
            "state_multiplier": 30
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3288,
        "fields": {
            "candidate": 21,
            "state": 3286,
            "state_multiplier": 55
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3289,
        "fields": {
            "candidate": 22,
            "state": 3286,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3296,
        "fields": {
            "candidate": 20,
            "state": 3295,
            "state_multiplier": 38
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3297,
        "fields": {
            "candidate": 21,
            "state": 3295,
            "state_multiplier": 80
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3298,
        "fields": {
            "candidate": 22,
            "state": 3295,
            "state_multiplier": 0.04
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3305,
        "fields": {
            "candidate": 20,
            "state": 3304,
            "state_multiplier": 4.76
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3306,
        "fields": {
            "candidate": 21,
            "state": 3304,
            "state_multiplier": 1.6
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3307,
        "fields": {
            "candidate": 22,
            "state": 3304,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3314,
        "fields": {
            "candidate": 20,
            "state": 3313,
            "state_multiplier": 5
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3315,
        "fields": {
            "candidate": 21,
            "state": 3313,
            "state_multiplier": 4.34
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3316,
        "fields": {
            "candidate": 22,
            "state": 3313,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3323,
        "fields": {
            "candidate": 20,
            "state": 3322,
            "state_multiplier": 60
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3324,
        "fields": {
            "candidate": 21,
            "state": 3322,
            "state_multiplier": 45
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3325,
        "fields": {
            "candidate": 22,
            "state": 3322,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3332,
        "fields": {
            "candidate": 20,
            "state": 3331,
            "state_multiplier": 52
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3333,
        "fields": {
            "candidate": 21,
            "state": 3331,
            "state_multiplier": 40
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3334,
        "fields": {
            "candidate": 22,
            "state": 3331,
            "state_multiplier": 9
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3341,
        "fields": {
            "candidate": 20,
            "state": 3340,
            "state_multiplier": 62.28
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3342,
        "fields": {
            "candidate": 21,
            "state": 3340,
            "state_multiplier": 35
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3343,
        "fields": {
            "candidate": 22,
            "state": 3340,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3350,
        "fields": {
            "candidate": 20,
            "state": 3349,
            "state_multiplier": 38
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3351,
        "fields": {
            "candidate": 21,
            "state": 3349,
            "state_multiplier": 60
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3352,
        "fields": {
            "candidate": 22,
            "state": 3349,
            "state_multiplier": 9
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3359,
        "fields": {
            "candidate": 20,
            "state": 3358,
            "state_multiplier": 3.66
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3360,
        "fields": {
            "candidate": 21,
            "state": 3358,
            "state_multiplier": 4.93
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3361,
        "fields": {
            "candidate": 22,
            "state": 3358,
            "state_multiplier": 0.24
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3368,
        "fields": {
            "candidate": 20,
            "state": 3367,
            "state_multiplier": 1.83
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3369,
        "fields": {
            "candidate": 21,
            "state": 3367,
            "state_multiplier": 1.8
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3370,
        "fields": {
            "candidate": 22,
            "state": 3367,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3377,
        "fields": {
            "candidate": 20,
            "state": 3376,
            "state_multiplier": 62
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3378,
        "fields": {
            "candidate": 21,
            "state": 3376,
            "state_multiplier": 32
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3379,
        "fields": {
            "candidate": 22,
            "state": 3376,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3386,
        "fields": {
            "candidate": 20,
            "state": 3385,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3387,
        "fields": {
            "candidate": 21,
            "state": 3385,
            "state_multiplier": 1.3
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3388,
        "fields": {
            "candidate": 22,
            "state": 3385,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3395,
        "fields": {
            "candidate": 20,
            "state": 3394,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3396,
        "fields": {
            "candidate": 21,
            "state": 3394,
            "state_multiplier": 1.42
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3397,
        "fields": {
            "candidate": 22,
            "state": 3394,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3404,
        "fields": {
            "candidate": 20,
            "state": 3403,
            "state_multiplier": 4.07
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3405,
        "fields": {
            "candidate": 21,
            "state": 3403,
            "state_multiplier": 4.04
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3406,
        "fields": {
            "candidate": 22,
            "state": 3403,
            "state_multiplier": 0.28
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3413,
        "fields": {
            "candidate": 20,
            "state": 3412,
            "state_multiplier": 2.72
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3414,
        "fields": {
            "candidate": 21,
            "state": 3412,
            "state_multiplier": 2.04
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3415,
        "fields": {
            "candidate": 22,
            "state": 3412,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3422,
        "fields": {
            "candidate": 20,
            "state": 3421,
            "state_multiplier": 1.97
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3423,
        "fields": {
            "candidate": 21,
            "state": 3421,
            "state_multiplier": 1.62
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3424,
        "fields": {
            "candidate": 22,
            "state": 3421,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3431,
        "fields": {
            "candidate": 20,
            "state": 3430,
            "state_multiplier": 1.18
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3432,
        "fields": {
            "candidate": 21,
            "state": 3430,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3433,
        "fields": {
            "candidate": 22,
            "state": 3430,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3440,
        "fields": {
            "candidate": 20,
            "state": 3439,
            "state_multiplier": 5
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3441,
        "fields": {
            "candidate": 21,
            "state": 3439,
            "state_multiplier": 4.58
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3442,
        "fields": {
            "candidate": 22,
            "state": 3439,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3449,
        "fields": {
            "candidate": 20,
            "state": 3448,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3450,
        "fields": {
            "candidate": 21,
            "state": 3448,
            "state_multiplier": 0.6
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3451,
        "fields": {
            "candidate": 22,
            "state": 3448,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3458,
        "fields": {
            "candidate": 20,
            "state": 3457,
            "state_multiplier": 0.3
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3459,
        "fields": {
            "candidate": 21,
            "state": 3457,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3460,
        "fields": {
            "candidate": 22,
            "state": 3457,
            "state_multiplier": 0.06
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3467,
        "fields": {
            "candidate": 20,
            "state": 3466,
            "state_multiplier": 4.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3468,
        "fields": {
            "candidate": 21,
            "state": 3466,
            "state_multiplier": 4.9
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3469,
        "fields": {
            "candidate": 22,
            "state": 3466,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3476,
        "fields": {
            "candidate": 20,
            "state": 3475,
            "state_multiplier": 23
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3477,
        "fields": {
            "candidate": 21,
            "state": 3475,
            "state_multiplier": 65
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3478,
        "fields": {
            "candidate": 22,
            "state": 3475,
            "state_multiplier": 11
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3485,
        "fields": {
            "candidate": 20,
            "state": 3484,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3486,
        "fields": {
            "candidate": 21,
            "state": 3484,
            "state_multiplier": 1.23
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3487,
        "fields": {
            "candidate": 22,
            "state": 3484,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3494,
        "fields": {
            "candidate": 20,
            "state": 3493,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3495,
        "fields": {
            "candidate": 21,
            "state": 3493,
            "state_multiplier": 0.94
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3496,
        "fields": {
            "candidate": 22,
            "state": 3493,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3503,
        "fields": {
            "candidate": 20,
            "state": 3502,
            "state_multiplier": 4.81
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3504,
        "fields": {
            "candidate": 21,
            "state": 3502,
            "state_multiplier": 3.06
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3505,
        "fields": {
            "candidate": 22,
            "state": 3502,
            "state_multiplier": 0
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3512,
        "fields": {
            "candidate": 20,
            "state": 3511,
            "state_multiplier": 2.96
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3513,
        "fields": {
            "candidate": 21,
            "state": 3511,
            "state_multiplier": 5
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 3514,
        "fields": {
            "candidate": 22,
            "state": 3511,
            "state_multiplier": 0.19
        }
    }
];

campaignTrail_temp.answer_score_global_json = [
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 438,
        "fields": {
            "answer": 1356,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 444,
        "fields": {
            "answer": 1363,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 456,
        "fields": {
            "answer": 1415,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 457,
        "fields": {
            "answer": 1461,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 458,
        "fields": {
            "answer": 1462,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 460,
        "fields": {
            "answer": 1464,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 463,
        "fields": {
            "answer": 1468,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.026
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 464,
        "fields": {
            "answer": 1469,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.053
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 465,
        "fields": {
            "answer": 1472,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": 0.00001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 467,
        "fields": {
            "answer": 1476,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 468,
        "fields": {
            "answer": 1479,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 487,
        "fields": {
            "answer": 1514,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 488,
        "fields": {
            "answer": 1516,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 493,
        "fields": {
            "answer": 1523,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 500,
        "fields": {
            "answer": 1536,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 501,
        "fields": {
            "answer": 1537,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 515,
        "fields": {
            "answer": 1567,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 537,
        "fields": {
            "answer": 1611,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 539,
        "fields": {
            "answer": 1616,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 540,
        "fields": {
            "answer": 1617,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": -0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 576,
        "fields": {
            "answer": 1460,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 579,
        "fields": {
            "answer": 1466,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 582,
        "fields": {
            "answer": 1470,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 586,
        "fields": {
            "answer": 1476,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 587,
        "fields": {
            "answer": 1477,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.0001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 588,
        "fields": {
            "answer": 1479,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 616,
        "fields": {
            "answer": 1538,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 654,
        "fields": {
            "answer": 1613,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.0376
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 655,
        "fields": {
            "answer": 1614,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.000009
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 656,
        "fields": {
            "answer": 1615,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 657,
        "fields": {
            "answer": 1619,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 674,
        "fields": {
            "answer": 1462,
            "candidate": 20,
            "affected_candidate": 22,
            "global_multiplier": 0.075
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3166,
        "fields": {
            "answer": 1401,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3172,
        "fields": {
            "answer": 1402,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3177,
        "fields": {
            "answer": 1468,
            "candidate": 20,
            "affected_candidate": 22,
            "global_multiplier": 0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3530,
        "fields": {
            "answer": 1408,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3537,
        "fields": {
            "answer": 1409,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3560,
        "fields": {
            "answer": 3558,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3590,
        "fields": {
            "answer": 1465,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3598,
        "fields": {
            "answer": 1416,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3601,
        "fields": {
            "answer": 3596,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3602,
        "fields": {
            "answer": 1478,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3621,
        "fields": {
            "answer": 1515,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3623,
        "fields": {
            "answer": 1618,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3651,
        "fields": {
            "answer": 3649,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3678,
        "fields": {
            "answer": 3676,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.05
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3743,
        "fields": {
            "answer": 1568,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.024
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3744,
        "fields": {
            "answer": 1455,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.0052
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3745,
        "fields": {
            "answer": 1456,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.0052
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3788,
        "fields": {
            "answer": 3786,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3799,
        "fields": {
            "answer": 3764,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.0233
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3852,
        "fields": {
            "answer": 3746,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3853,
        "fields": {
            "answer": 1370,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3855,
        "fields": {
            "answer": 3747,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3883,
        "fields": {
            "answer": 3850,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3888,
        "fields": {
            "answer": 3886,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3892,
        "fields": {
            "answer": 3890,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3902,
        "fields": {
            "answer": 3900,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.006
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3912,
        "fields": {
            "answer": 1400,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3913,
        "fields": {
            "answer": 1399,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3923,
        "fields": {
            "answer": 1370,
            "candidate": 22,
            "affected_candidate": 22,
            "global_multiplier": -0.009
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3924,
        "fields": {
            "answer": 3860,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3927,
        "fields": {
            "answer": 3925,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3951,
        "fields": {
            "answer": 1462,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3952,
        "fields": {
            "answer": 3558,
            "candidate": 20,
            "affected_candidate": 20,
            "global_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3973,
        "fields": {
            "answer": 1612,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3983,
        "fields": {
            "answer": 1425,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4034,
        "fields": {
            "answer": 3757,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4035,
        "fields": {
            "answer": 3759,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4036,
        "fields": {
            "answer": 3761,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4043,
        "fields": {
            "answer": 3728,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.0076
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4050,
        "fields": {
            "answer": 4048,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4054,
        "fields": {
            "answer": 4052,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.0076
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4065,
        "fields": {
            "answer": 4062,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4075,
        "fields": {
            "answer": 4063,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4078,
        "fields": {
            "answer": 4076,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4146,
        "fields": {
            "answer": 3676,
            "candidate": 22,
            "affected_candidate": 21,
            "global_multiplier": 18
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4226,
        "fields": {
            "answer": 3614,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4228,
        "fields": {
            "answer": 4082,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4230,
        "fields": {
            "answer": 4083,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4232,
        "fields": {
            "answer": 4084,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4243,
        "fields": {
            "answer": 4241,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.026
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4244,
        "fields": {
            "answer": 4241,
            "candidate": 20,
            "affected_candidate": 22,
            "global_multiplier": 0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4250,
        "fields": {
            "answer": 4248,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": -0.053
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 4255,
        "fields": {
            "answer": 4253,
            "candidate": 21,
            "affected_candidate": 21,
            "global_multiplier": 0.008
        }
    }
];

campaignTrail_temp.answer_score_issue_json = [
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 435,
        "fields": {
            "answer": 1356,
            "issue": 6,
            "issue_score": -0.25,
            "issue_importance": 10
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 436,
        "fields": {
            "answer": 1356,
            "issue": 8,
            "issue_score": -0.25,
            "issue_importance": 10
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 437,
        "fields": {
            "answer": 1356,
            "issue": 10,
            "issue_score": -0.25,
            "issue_importance": 10
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 476,
        "fields": {
            "answer": 1399,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 477,
        "fields": {
            "answer": 1400,
            "issue": 10,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 478,
        "fields": {
            "answer": 1401,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 479,
        "fields": {
            "answer": 1402,
            "issue": 6,
            "issue_score": -0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 485,
        "fields": {
            "answer": 1408,
            "issue": 8,
            "issue_score": -0.4,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 486,
        "fields": {
            "answer": 1410,
            "issue": 7,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 487,
        "fields": {
            "answer": 1410,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 488,
        "fields": {
            "answer": 1410,
            "issue": 9,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 498,
        "fields": {
            "answer": 1424,
            "issue": 10,
            "issue_score": -0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 499,
        "fields": {
            "answer": 1425,
            "issue": 7,
            "issue_score": -0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 500,
        "fields": {
            "answer": 1425,
            "issue": 8,
            "issue_score": -0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 507,
        "fields": {
            "answer": 1431,
            "issue": 10,
            "issue_score": -0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 508,
        "fields": {
            "answer": 1432,
            "issue": 7,
            "issue_score": -0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 509,
        "fields": {
            "answer": 1432,
            "issue": 8,
            "issue_score": -0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 534,
        "fields": {
            "answer": 1460,
            "issue": 6,
            "issue_score": -0.6,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 535,
        "fields": {
            "answer": 1461,
            "issue": 6,
            "issue_score": -0.1,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 536,
        "fields": {
            "answer": 1462,
            "issue": 6,
            "issue_score": 0.2,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 538,
        "fields": {
            "answer": 1464,
            "issue": 7,
            "issue_score": 0.65,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 539,
        "fields": {
            "answer": 1465,
            "issue": 7,
            "issue_score": 0.25,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 540,
        "fields": {
            "answer": 1466,
            "issue": 7,
            "issue_score": -0.2,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 544,
        "fields": {
            "answer": 1469,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 545,
        "fields": {
            "answer": 1470,
            "issue": 7,
            "issue_score": -0.66,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 546,
        "fields": {
            "answer": 1470,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 548,
        "fields": {
            "answer": 1472,
            "issue": 9,
            "issue_score": 0.55,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 552,
        "fields": {
            "answer": 1476,
            "issue": 10,
            "issue_score": 0.75,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 553,
        "fields": {
            "answer": 1477,
            "issue": 10,
            "issue_score": 0.3,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 554,
        "fields": {
            "answer": 1478,
            "issue": 10,
            "issue_score": -0.1,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 555,
        "fields": {
            "answer": 1479,
            "issue": 10,
            "issue_score": -0.6,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 595,
        "fields": {
            "answer": 1516,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 604,
        "fields": {
            "answer": 1536,
            "issue": 9,
            "issue_score": 0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 622,
        "fields": {
            "answer": 1559,
            "issue": 8,
            "issue_score": 0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 623,
        "fields": {
            "answer": 1559,
            "issue": 9,
            "issue_score": 0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 629,
        "fields": {
            "answer": 1567,
            "issue": 8,
            "issue_score": -0.7,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 655,
        "fields": {
            "answer": 1611,
            "issue": 9,
            "issue_score": 0.6,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 656,
        "fields": {
            "answer": 1612,
            "issue": 9,
            "issue_score": 0.55,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 657,
        "fields": {
            "answer": 1613,
            "issue": 9,
            "issue_score": -0.1,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 658,
        "fields": {
            "answer": 1614,
            "issue": 9,
            "issue_score": -0.66,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 4224,
        "fields": {
            "answer": 3676,
            "issue": 8,
            "issue_score": -3,
            "issue_importance": 10,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 4251,
        "fields": {
            "answer": 4248,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 4256,
        "fields": {
            "answer": 4253,
            "issue": 7,
            "issue_score": -0.66,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 4257,
        "fields": {
            "answer": 4253,
            "issue": 8,
            "issue_score": -0.5,
            "issue_importance": 5
        }
    }
];

campaignTrail_temp.answer_score_state_json = [
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3525,
        "fields": {
            "answer": 1469,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3563,
        "fields": {
            "answer": 3558,
            "state": 3421,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0324
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3564,
        "fields": {
            "answer": 3558,
            "state": 3178,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0324
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3565,
        "fields": {
            "answer": 3558,
            "state": 3241,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0324
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3566,
        "fields": {
            "answer": 3558,
            "state": 3295,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0324
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3567,
        "fields": {
            "answer": 3558,
            "state": 3358,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0324
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3627,
        "fields": {
            "answer": 1618,
            "state": 3214,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0543
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3628,
        "fields": {
            "answer": 1618,
            "state": 3259,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0743
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3629,
        "fields": {
            "answer": 1618,
            "state": 3268,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0743
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3630,
        "fields": {
            "answer": 1618,
            "state": 3322,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0743
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3631,
        "fields": {
            "answer": 1618,
            "state": 3385,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0543
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3632,
        "fields": {
            "answer": 1618,
            "state": 3394,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0543
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3633,
        "fields": {
            "answer": 1618,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0743
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3634,
        "fields": {
            "answer": 1618,
            "state": 3421,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0743
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3635,
        "fields": {
            "answer": 1618,
            "state": 3439,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0743
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3636,
        "fields": {
            "answer": 1618,
            "state": 3493,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0543
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3637,
        "fields": {
            "answer": 1618,
            "state": 3196,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3638,
        "fields": {
            "answer": 1618,
            "state": 3205,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3639,
        "fields": {
            "answer": 1618,
            "state": 3277,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3640,
        "fields": {
            "answer": 1618,
            "state": 3286,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3641,
        "fields": {
            "answer": 1618,
            "state": 3367,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3642,
        "fields": {
            "answer": 1618,
            "state": 3376,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3643,
        "fields": {
            "answer": 1618,
            "state": 3403,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3644,
        "fields": {
            "answer": 1618,
            "state": 3430,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3645,
        "fields": {
            "answer": 1618,
            "state": 3466,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3646,
        "fields": {
            "answer": 1618,
            "state": 3484,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0534
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3655,
        "fields": {
            "answer": 1424,
            "state": 3250,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3656,
        "fields": {
            "answer": 1424,
            "state": 3259,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3657,
        "fields": {
            "answer": 1424,
            "state": 3268,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3658,
        "fields": {
            "answer": 1424,
            "state": 3331,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3659,
        "fields": {
            "answer": 1424,
            "state": 3340,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3660,
        "fields": {
            "answer": 1424,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3661,
        "fields": {
            "answer": 1424,
            "state": 3421,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3662,
        "fields": {
            "answer": 1424,
            "state": 3439,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3663,
        "fields": {
            "answer": 1424,
            "state": 3502,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0245
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3664,
        "fields": {
            "answer": 1424,
            "state": 3178,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0212
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3665,
        "fields": {
            "answer": 1424,
            "state": 3241,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0212
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3666,
        "fields": {
            "answer": 1424,
            "state": 3367,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0212
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3667,
        "fields": {
            "answer": 1424,
            "state": 3457,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0212
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3668,
        "fields": {
            "answer": 1424,
            "state": 3484,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0212
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3683,
        "fields": {
            "answer": 1615,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3708,
        "fields": {
            "answer": 1559,
            "state": 3178,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0421
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3709,
        "fields": {
            "answer": 1559,
            "state": 3232,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0421
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3710,
        "fields": {
            "answer": 1559,
            "state": 3241,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0421
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3711,
        "fields": {
            "answer": 1559,
            "state": 3295,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0421
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3712,
        "fields": {
            "answer": 1559,
            "state": 3358,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0421
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3713,
        "fields": {
            "answer": 1559,
            "state": 3367,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0421
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3714,
        "fields": {
            "answer": 1559,
            "state": 3466,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.0421
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3742,
        "fields": {
            "answer": 1568,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0443
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3754,
        "fields": {
            "answer": 3748,
            "state": 3196,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3755,
        "fields": {
            "answer": 3748,
            "state": 3403,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3756,
        "fields": {
            "answer": 3748,
            "state": 3430,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3798,
        "fields": {
            "answer": 3764,
            "state": 3322,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.4
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3801,
        "fields": {
            "answer": 3759,
            "state": 3196,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3802,
        "fields": {
            "answer": 3759,
            "state": 3403,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3803,
        "fields": {
            "answer": 3759,
            "state": 3430,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.0004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3811,
        "fields": {
            "answer": 1619,
            "state": 3196,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.034
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3812,
        "fields": {
            "answer": 1619,
            "state": 3205,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.034
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3813,
        "fields": {
            "answer": 1619,
            "state": 3403,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.034
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3814,
        "fields": {
            "answer": 1619,
            "state": 3430,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.034
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3815,
        "fields": {
            "answer": 1363,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.56
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3816,
        "fields": {
            "answer": 3764,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3839,
        "fields": {
            "answer": 3748,
            "state": 3511,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3866,
        "fields": {
            "answer": 3748,
            "state": 3259,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3867,
        "fields": {
            "answer": 3748,
            "state": 3268,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3868,
        "fields": {
            "answer": 3748,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3869,
        "fields": {
            "answer": 3748,
            "state": 3421,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3870,
        "fields": {
            "answer": 3748,
            "state": 3439,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3874,
        "fields": {
            "answer": 3774,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3875,
        "fields": {
            "answer": 3871,
            "state": 3259,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3876,
        "fields": {
            "answer": 3871,
            "state": 3268,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3881,
        "fields": {
            "answer": 3879,
            "state": 3367,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3882,
        "fields": {
            "answer": 3879,
            "state": 3466,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3884,
        "fields": {
            "answer": 3850,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3885,
        "fields": {
            "answer": 3850,
            "state": 3421,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3889,
        "fields": {
            "answer": 3886,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3898,
        "fields": {
            "answer": 3890,
            "state": 3367,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3899,
        "fields": {
            "answer": 3890,
            "state": 3466,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3903,
        "fields": {
            "answer": 3890,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.0002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3904,
        "fields": {
            "answer": 3890,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.0002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3905,
        "fields": {
            "answer": 3890,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.0002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3908,
        "fields": {
            "answer": 1399,
            "state": 3259,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3909,
        "fields": {
            "answer": 1399,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3910,
        "fields": {
            "answer": 1399,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3911,
        "fields": {
            "answer": 1399,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3914,
        "fields": {
            "answer": 1370,
            "state": 3214,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3915,
        "fields": {
            "answer": 1370,
            "state": 3394,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3916,
        "fields": {
            "answer": 1370,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3917,
        "fields": {
            "answer": 1369,
            "state": 3394,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3918,
        "fields": {
            "answer": 1369,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3919,
        "fields": {
            "answer": 1369,
            "state": 3439,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3920,
        "fields": {
            "answer": 1369,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3921,
        "fields": {
            "answer": 1369,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3922,
        "fields": {
            "answer": 1369,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3928,
        "fields": {
            "answer": 3925,
            "state": 3250,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3929,
        "fields": {
            "answer": 3925,
            "state": 3277,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3930,
        "fields": {
            "answer": 3925,
            "state": 3304,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3931,
        "fields": {
            "answer": 3925,
            "state": 3331,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3932,
        "fields": {
            "answer": 3925,
            "state": 3340,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3933,
        "fields": {
            "answer": 3925,
            "state": 3376,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3934,
        "fields": {
            "answer": 3925,
            "state": 3385,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3935,
        "fields": {
            "answer": 3925,
            "state": 3448,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3936,
        "fields": {
            "answer": 3925,
            "state": 3493,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3937,
        "fields": {
            "answer": 3925,
            "state": 3502,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3938,
        "fields": {
            "answer": 3925,
            "state": 3214,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3939,
        "fields": {
            "answer": 3925,
            "state": 3259,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3940,
        "fields": {
            "answer": 3925,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3941,
        "fields": {
            "answer": 3925,
            "state": 3322,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3942,
        "fields": {
            "answer": 3925,
            "state": 3394,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3943,
        "fields": {
            "answer": 3925,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3944,
        "fields": {
            "answer": 3925,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3945,
        "fields": {
            "answer": 3925,
            "state": 3439,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3946,
        "fields": {
            "answer": 3925,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3947,
        "fields": {
            "answer": 3925,
            "state": 3205,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3948,
        "fields": {
            "answer": 3925,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3949,
        "fields": {
            "answer": 3925,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3950,
        "fields": {
            "answer": 1460,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.0045
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3953,
        "fields": {
            "answer": 1408,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3954,
        "fields": {
            "answer": 1408,
            "state": 3205,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3955,
        "fields": {
            "answer": 1408,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3956,
        "fields": {
            "answer": 1408,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3957,
        "fields": {
            "answer": 1409,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.032
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3958,
        "fields": {
            "answer": 1409,
            "state": 3205,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.032
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3959,
        "fields": {
            "answer": 1409,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.032
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3960,
        "fields": {
            "answer": 1409,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.032
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3961,
        "fields": {
            "answer": 1464,
            "state": 3259,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3962,
        "fields": {
            "answer": 1464,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3963,
        "fields": {
            "answer": 1464,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3964,
        "fields": {
            "answer": 1464,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3965,
        "fields": {
            "answer": 1464,
            "state": 3439,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3966,
        "fields": {
            "answer": 1465,
            "state": 3259,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3967,
        "fields": {
            "answer": 1465,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3968,
        "fields": {
            "answer": 1465,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3969,
        "fields": {
            "answer": 1465,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3970,
        "fields": {
            "answer": 1468,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3971,
        "fields": {
            "answer": 1468,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3972,
        "fields": {
            "answer": 1468,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3974,
        "fields": {
            "answer": 1612,
            "state": 3259,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3975,
        "fields": {
            "answer": 1612,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3976,
        "fields": {
            "answer": 1612,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3977,
        "fields": {
            "answer": 1431,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3978,
        "fields": {
            "answer": 1431,
            "state": 3205,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3979,
        "fields": {
            "answer": 1431,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3980,
        "fields": {
            "answer": 1431,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 3981,
        "fields": {
            "answer": 3786,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.033
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4016,
        "fields": {
            "answer": 3794,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4017,
        "fields": {
            "answer": 3747,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4018,
        "fields": {
            "answer": 1616,
            "state": 3232,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4019,
        "fields": {
            "answer": 1616,
            "state": 3367,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4020,
        "fields": {
            "answer": 1616,
            "state": 3466,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4021,
        "fields": {
            "answer": 1616,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4022,
        "fields": {
            "answer": 1616,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.1
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4023,
        "fields": {
            "answer": 1615,
            "state": 3232,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4024,
        "fields": {
            "answer": 1615,
            "state": 3367,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4025,
        "fields": {
            "answer": 1615,
            "state": 3466,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4026,
        "fields": {
            "answer": 3757,
            "state": 3178,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4027,
        "fields": {
            "answer": 3757,
            "state": 3232,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4028,
        "fields": {
            "answer": 3757,
            "state": 3241,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4029,
        "fields": {
            "answer": 3757,
            "state": 3295,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4030,
        "fields": {
            "answer": 3757,
            "state": 3358,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4031,
        "fields": {
            "answer": 3757,
            "state": 3367,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4032,
        "fields": {
            "answer": 3757,
            "state": 3457,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4033,
        "fields": {
            "answer": 3757,
            "state": 3466,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4037,
        "fields": {
            "answer": 3761,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4038,
        "fields": {
            "answer": 3761,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4041,
        "fields": {
            "answer": 1538,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4042,
        "fields": {
            "answer": 1538,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4044,
        "fields": {
            "answer": 1523,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4045,
        "fields": {
            "answer": 1523,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4046,
        "fields": {
            "answer": 1523,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4047,
        "fields": {
            "answer": 1523,
            "state": 3439,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4051,
        "fields": {
            "answer": 4048,
            "state": 3439,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4055,
        "fields": {
            "answer": 4052,
            "state": 3259,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4056,
        "fields": {
            "answer": 4052,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4057,
        "fields": {
            "answer": 4052,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4058,
        "fields": {
            "answer": 4052,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4059,
        "fields": {
            "answer": 4052,
            "state": 3439,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4066,
        "fields": {
            "answer": 4062,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4067,
        "fields": {
            "answer": 4062,
            "state": 3259,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4068,
        "fields": {
            "answer": 4062,
            "state": 3268,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4069,
        "fields": {
            "answer": 4062,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4070,
        "fields": {
            "answer": 4062,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4071,
        "fields": {
            "answer": 4062,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4072,
        "fields": {
            "answer": 4062,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4073,
        "fields": {
            "answer": 4062,
            "state": 3439,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4211,
        "fields": {
            "answer": 3676,
            "state": 3178,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4212,
        "fields": {
            "answer": 3676,
            "state": 3187,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4213,
        "fields": {
            "answer": 3676,
            "state": 3232,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4214,
        "fields": {
            "answer": 3676,
            "state": 3241,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4215,
        "fields": {
            "answer": 3676,
            "state": 3286,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4216,
        "fields": {
            "answer": 3676,
            "state": 3295,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4217,
        "fields": {
            "answer": 3676,
            "state": 3358,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4218,
        "fields": {
            "answer": 3676,
            "state": 3367,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4219,
        "fields": {
            "answer": 3676,
            "state": 3457,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4220,
        "fields": {
            "answer": 3676,
            "state": 3466,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4221,
        "fields": {
            "answer": 3676,
            "state": 3475,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4222,
        "fields": {
            "answer": 3676,
            "state": 3484,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4223,
        "fields": {
            "answer": 3676,
            "state": 3511,
            "candidate": 21,
            "affected_candidate": 22,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4233,
        "fields": {
            "answer": 1455,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4234,
        "fields": {
            "answer": 1455,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4235,
        "fields": {
            "answer": 1455,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.007
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4236,
        "fields": {
            "answer": 1456,
            "state": 3412,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4237,
        "fields": {
            "answer": 1456,
            "state": 3421,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4245,
        "fields": {
            "answer": 4241,
            "state": 3196,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4246,
        "fields": {
            "answer": 4241,
            "state": 3403,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4247,
        "fields": {
            "answer": 4241,
            "state": 3430,
            "candidate": 21,
            "affected_candidate": 21,
            "state_multiplier": 0.023
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 4252,
        "fields": {
            "answer": 4248,
            "state": 3412,
            "candidate": 20,
            "affected_candidate": 20,
            "state_multiplier": 0.02
        }
    }
];

campaignTrail_temp.answer_feedback_json = [
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 486,
        "fields": {
            "answer": 1356,
            "candidate": 21,
            "answer_feedback": "Bayard should assuage concerns about your lack of political experience, and should help reel in traditional Democrats. However, his past as a Peace Democrat could harm you. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 502,
        "fields": {
            "answer": 1399,
            "candidate": 21,
            "answer_feedback": "Crédit Mobilier is a major sore spot for Garfield, something not many politicians can defend. Firing all canons is the right move."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 507,
        "fields": {
            "answer": 1415,
            "candidate": 21,
            "answer_feedback": "Many Americans share your view, although some fringes think Hayes' hasn't been harsh enough on Natives. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 508,
        "fields": {
            "answer": 1416,
            "candidate": 21,
            "answer_feedback": "Some red blooded patriots are enthused, but this is too far a stance for most Americans."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 515,
        "fields": {
            "answer": 1455,
            "candidate": 21,
            "answer_feedback": "It's hard to tell if this was the best response. Either way, the West will probably turn red, Democrats may be dead, and who knows if there will be a redemption. Not that it matters much though. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 516,
        "fields": {
            "answer": 1456,
            "candidate": 21,
            "answer_feedback": "This is a shocking response. The West is pleased but business backers are alienated. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 520,
        "fields": {
            "answer": 1460,
            "candidate": 21,
            "answer_feedback": "This did not pan out as hoped. You gain a slight boost in New York but are widely criticized and mocked by the press. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 521,
        "fields": {
            "answer": 1461,
            "candidate": 21,
            "answer_feedback": "This is a bold strategy, but it works like a charm. Voters across the country come to your front porch to hear you, and copies of your speeches become hits in newspapers. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 522,
        "fields": {
            "answer": 1462,
            "candidate": 21,
            "answer_feedback": "This is tradition, but advisors feel you missed out on a big opportunity. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 524,
        "fields": {
            "answer": 1464,
            "candidate": 21,
            "answer_feedback": "John D. Rockefeller and all your business backers are immensely angered. Your coffers take a massive hit and you start seeing quite a bit more \"Garfield for President\" posters..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 525,
        "fields": {
            "answer": 1465,
            "candidate": 21,
            "answer_feedback": "Powerful business baron are pleased with your strong stance against unions. Industrial workers? Not such much."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 526,
        "fields": {
            "answer": 1466,
            "candidate": 21,
            "answer_feedback": "I'd have to agree."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 528,
        "fields": {
            "answer": 1468,
            "candidate": 21,
            "answer_feedback": "This is a popular stance in the Western states."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 529,
        "fields": {
            "answer": 1469,
            "candidate": 21,
            "answer_feedback": "This is right in line with Democratic party platform, but whether thats a good thing is up for debate."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 530,
        "fields": {
            "answer": 1470,
            "candidate": 21,
            "answer_feedback": "This is your bread and butter appeal, and one where your party is united in comparison to the Republicans. Anti-Corruption is a winning issue. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 532,
        "fields": {
            "answer": 1472,
            "candidate": 21,
            "answer_feedback": "No harm, no foul. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 536,
        "fields": {
            "answer": 1476,
            "candidate": 21,
            "answer_feedback": "Perhaps it would be best to avoid an issue only the most moral seem to care about."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 537,
        "fields": {
            "answer": 1477,
            "candidate": 20,
            "answer_feedback": "This alienates the morally conservative types, but it shouldn’t hurt too much."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 538,
        "fields": {
            "answer": 1478,
            "candidate": 21,
            "answer_feedback": "This is a moderate position that offends very few people."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 554,
        "fields": {
            "answer": 1567,
            "candidate": 21,
            "answer_feedback": "This is an expected answer. Most Americans agree with the position, and your party is largely united here, in contrast to the Republicans. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 625,
        "fields": {
            "answer": 1516,
            "candidate": 21,
            "answer_feedback": "The reason you became the Democratic nominee is because of your military service. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 635,
        "fields": {
            "answer": 1568,
            "candidate": 21,
            "answer_feedback": "This answer is deflating to many Democrats. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3163,
        "fields": {
            "answer": 1400,
            "candidate": 21,
            "answer_feedback": "I guess Winfield. I understand you don't care about the presidency, but you could try at least a little. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3165,
        "fields": {
            "answer": 1401,
            "candidate": 21,
            "answer_feedback": "You gain some points for sticking to the high road, but Republicans are waving the bloody shirt and you've ought to counter it. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3171,
        "fields": {
            "answer": 1402,
            "candidate": 21,
            "answer_feedback": "It is true that Garfield has yet to make a definite stand on civil service, and he is remaining fairly non-committal towards it. Tying him to corruption is the right call. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3529,
        "fields": {
            "answer": 1408,
            "candidate": 21,
            "answer_feedback": "While your heart is in the right place, most Americans just don't share your view. Both parties support restricting Chinese immigration, as do most ordinary folks. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3536,
        "fields": {
            "answer": 1409,
            "candidate": 21,
            "answer_feedback": "This is a mainstream stance. Regardless of your personal convictions, this view is shared by most mainstream politicians and Americans overall."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3542,
        "fields": {
            "answer": 1410,
            "candidate": 21,
            "answer_feedback": "No harm, no foul."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3543,
        "fields": {
            "answer": 1369,
            "candidate": 21,
            "answer_feedback": "The expected answer for a Democrat candidate; business is pleased, along with Northerners. The Western and Southern wings? Not as much. Lets hope it won't matter."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3546,
        "fields": {
            "answer": 1370,
            "candidate": 21,
            "answer_feedback": "This stance is popular in the West, which is unfortunately the most electorally sparse region. Meanwhile, eastern bankers and Bourbon Democrats are angered by your stance. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3559,
        "fields": {
            "answer": 3558,
            "candidate": 21,
            "answer_feedback": "This is a bold strategy, and it fails. While your speeches are popular for those who view it, you are mocked and ridiculed across the nation for being this brash."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3599,
        "fields": {
            "answer": 3596,
            "candidate": 21,
            "answer_feedback": "This is not a popular answer at the moment."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3600,
        "fields": {
            "answer": 3597,
            "candidate": 21,
            "answer_feedback": "This is not a popular answer at the moment."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3619,
        "fields": {
            "answer": 1514,
            "candidate": 21,
            "answer_feedback": "You can't go wrong with an answer like this. Just be sure to focus on policy matters as well. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3622,
        "fields": {
            "answer": 1618,
            "candidate": 21,
            "answer_feedback": "This is a very unexpected answer, and harms your standing among multiple groups. The West is pleasantly surprised however."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3647,
        "fields": {
            "answer": 1619,
            "candidate": 21,
            "answer_feedback": "This answer is acceptable to the East, which is where the electoral votes are. The Western wing is considering defecting, however,"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3650,
        "fields": {
            "answer": 3649,
            "candidate": 21,
            "answer_feedback": "Attacking this act from the perspective of both sides could work well for you."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3653,
        "fields": {
            "answer": 1617,
            "candidate": 21,
            "answer_feedback": "This response is viewed as an evocation, but thats probably for the best."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3654,
        "fields": {
            "answer": 1424,
            "candidate": 21,
            "answer_feedback": "This is the safe choice. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3670,
        "fields": {
            "answer": 1425,
            "candidate": 21,
            "answer_feedback": "This response feels a bit too \"mean\" to many people."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3674,
        "fields": {
            "answer": 1363,
            "candidate": 21,
            "answer_feedback": "This is the expected answer for a Democrat. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3675,
        "fields": {
            "answer": 1364,
            "candidate": 21,
            "answer_feedback": "Voting rights isn't a major issue. Just don't say you support them. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3677,
        "fields": {
            "answer": 3676,
            "candidate": 21,
            "answer_feedback": "..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3680,
        "fields": {
            "answer": 1431,
            "candidate": 21,
            "answer_feedback": "This response seems overtly hostile to the Western wing of the party. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3681,
        "fields": {
            "answer": 1432,
            "candidate": 21,
            "answer_feedback": "Fair enough."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3687,
        "fields": {
            "answer": 1616,
            "candidate": 21,
            "answer_feedback": "Republican odds of winning the South are well, slim. Advisors feel this to be a waste. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3693,
        "fields": {
            "answer": 3692,
            "candidate": 21,
            "answer_feedback": "This is a decent, balanced approach. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3707,
        "fields": {
            "answer": 1559,
            "candidate": 21,
            "answer_feedback": "Sadly, some attacks never lose their luster."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3723,
        "fields": {
            "answer": 1536,
            "candidate": 21,
            "answer_feedback": "This answer is out of step with the Democratic platform. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3725,
        "fields": {
            "answer": 1537,
            "candidate": 21,
            "answer_feedback": "You could at least try to run for president."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3726,
        "fields": {
            "answer": 1538,
            "candidate": 21,
            "answer_feedback": "This is standard Democratic position, although this stance could hurt your standing in some Northern states. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3729,
        "fields": {
            "answer": 3728,
            "candidate": 21,
            "answer_feedback": "This is a good, moderate position, although some anti-imperialists in your party expected a stronger stance. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3730,
        "fields": {
            "answer": 1611,
            "candidate": 21,
            "answer_feedback": "This response is a bit too radical at this time. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3733,
        "fields": {
            "answer": 1612,
            "candidate": 21,
            "answer_feedback": "This strikes a good balance and appeals to a wide array of people."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3739,
        "fields": {
            "answer": 1613,
            "candidate": 21,
            "answer_feedback": "It's good to lock down the business community, but this answer angers industrial workers."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3740,
        "fields": {
            "answer": 1614,
            "candidate": 21,
            "answer_feedback": "Most people get the sense this response is nothing more then an equivocation. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3752,
        "fields": {
            "answer": 3748,
            "candidate": 21,
            "answer_feedback": "The letter is revealed to be a forgery, and Republicans quickly denounce it. Your campaign sinks in the East, but on the bright side, the Republicans denunciations do not reach the West in time, boosting you there. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3758,
        "fields": {
            "answer": 3757,
            "candidate": 21,
            "answer_feedback": "This is probably your best approach. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3760,
        "fields": {
            "answer": 3759,
            "candidate": 21,
            "answer_feedback": "This annoys and deflates much of the Democratic base, who expected you to agree with them on this issue. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3762,
        "fields": {
            "answer": 3761,
            "candidate": 21,
            "answer_feedback": "This response fires up your most ardent supporters, but alienates moderates and Northerners. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3765,
        "fields": {
            "answer": 3764,
            "candidate": 21,
            "answer_feedback": "Glorious returns! For the first time in thirty years, Republicans have lost the gubernatorial race outright. This shall certainly bode well for things to come."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3775,
        "fields": {
            "answer": 3774,
            "candidate": 21,
            "answer_feedback": "Best of luck General Hancock!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3784,
        "fields": {
            "answer": 3783,
            "candidate": 21,
            "answer_feedback": "Everybody likes a war hero. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3787,
        "fields": {
            "answer": 3786,
            "candidate": 21,
            "answer_feedback": "The conservative end of your party is not satisfied with your response. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3792,
        "fields": {
            "answer": 3746,
            "candidate": 21,
            "answer_feedback": "This state is certainly reminiscent of the Know-Nothings. Unfortunately, immigrants are a larger group, and this statement is met with hostility. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3793,
        "fields": {
            "answer": 3747,
            "candidate": 21,
            "answer_feedback": "Good response. The Democratic party has traditionally been the party of the immigrant. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3795,
        "fields": {
            "answer": 3794,
            "candidate": 21,
            "answer_feedback": "This response is a little on the Nativist side of things, especially for a Democratic nominee. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3797,
        "fields": {
            "answer": 3796,
            "candidate": 21,
            "answer_feedback": "Immigrant supporters of yours were expecting a more vigorous response."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3851,
        "fields": {
            "answer": 3850,
            "candidate": 21,
            "answer_feedback": "This could be a good idea if you care to win over Northerners distrustful about Democrats wartime record. Still, being vague on the issues could be harmful later down the line. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3861,
        "fields": {
            "answer": 3860,
            "candidate": 21,
            "answer_feedback": "Unfortunately, Weaver rejects your proposal for fusion tickets, likely due to your running mate. However, state and local parties coordinate to their liking, and form fusion tickets, including one in Maine. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3865,
        "fields": {
            "answer": 1523,
            "candidate": 21,
            "answer_feedback": "This is about the worst response you could have given. You come off as aloof and uninformed on the issues, and Republicans are making hay with this gaffe as an attack. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3872,
        "fields": {
            "answer": 3871,
            "candidate": 20,
            "answer_feedback": "Best of luck General Hancock!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3878,
        "fields": {
            "answer": 3877,
            "candidate": 20,
            "answer_feedback": "Best of luck General Hancock!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3880,
        "fields": {
            "answer": 3879,
            "candidate": 20,
            "answer_feedback": "Best of luck General Hancock!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3887,
        "fields": {
            "answer": 3886,
            "candidate": 21,
            "answer_feedback": "This fires up core Democrats and is a good response to win over reform minded Republicans. Do note, however, that Hayes has been fairly successful with reform. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3891,
        "fields": {
            "answer": 3890,
            "candidate": 21,
            "answer_feedback": "This could be a decent response, especially coming off the chaotic 1876 election. That said, some in your base are disappointed with your avowed moderation on core issues. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3901,
        "fields": {
            "answer": 3900,
            "candidate": 21,
            "answer_feedback": "This appeal helps unity the party. Unfortunately, nothing is offered to Republicans who could be looking to support you. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3907,
        "fields": {
            "answer": 3906,
            "candidate": 21,
            "answer_feedback": "Bayard should assuage concerns about your lack of political experience, and should help reel in traditional Democrats. However, his past as a Peace Democrat could harm you. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 3926,
        "fields": {
            "answer": 3925,
            "candidate": 21,
            "answer_feedback": "This is a major step. You receive a slight boost in swing states as a result, but others in your party view such a deal with a significantly smaller party as a sign of weakness. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4040,
        "fields": {
            "answer": 4039,
            "candidate": 21,
            "answer_feedback": "No harm, no foul."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4049,
        "fields": {
            "answer": 4048,
            "candidate": 21,
            "answer_feedback": "Some protectionist Democrats in Northern states such as Pennsylvania are pleasantly surprised, but this is out of step with your parties platform. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4053,
        "fields": {
            "answer": 4052,
            "candidate": 21,
            "answer_feedback": "This stance is traditional for a Democrat, but ruins your chances of competing for industrial workers in the Midwest. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4061,
        "fields": {
            "answer": 4060,
            "candidate": 21,
            "answer_feedback": "This is an unorthodox stance, but it seemingly plays well with voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4064,
        "fields": {
            "answer": 4062,
            "candidate": 21,
            "answer_feedback": "A smashing success! You are able to majorly dent Garfield's campaign momentum. A true October surprise! "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4074,
        "fields": {
            "answer": 4063,
            "candidate": 21,
            "answer_feedback": "Perhaps you jumped the gun on this. It is soon apparent this is a forged document, and your momentum halts. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4077,
        "fields": {
            "answer": 4076,
            "candidate": 21,
            "answer_feedback": "Advisors unanimously agree you missed out on something major. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4225,
        "fields": {
            "answer": 3614,
            "candidate": 21,
            "answer_feedback": "Wrong, as it turns out. Bayard supported McClellan in 1864, blamed secession on Republicans, had his military regiment disarmed due to Southern sympathies, and opposed the 14th and 15th amendments. I could go on really, but theres no need to belabor to the point. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4227,
        "fields": {
            "answer": 4082,
            "candidate": 21,
            "answer_feedback": "Assumptions are proven incorrect. Heckled by what you presume are Republican operatives, Bayard lauds the stolen election of 1876 and attacks Reconstruction. Yikes.  "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4229,
        "fields": {
            "answer": 4083,
            "candidate": 21,
            "answer_feedback": "This is probably the best response you could give, in these circumstances, but these attacks will not cease."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4231,
        "fields": {
            "answer": 4084,
            "candidate": 21,
            "answer_feedback": "Silence is the worst option of them all. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4239,
        "fields": {
            "answer": 4238,
            "candidate": 21,
            "answer_feedback": "Bayard is disgruntled, but really, does it matter? Regardless, the West should be somewhat alleviated. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4242,
        "fields": {
            "answer": 4241,
            "candidate": 21,
            "answer_feedback": "This is a popular stance in the Western states."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4249,
        "fields": {
            "answer": 4248,
            "candidate": 21,
            "answer_feedback": "This is right in line with Democratic party platform, but whether thats a good thing is up for debate."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4254,
        "fields": {
            "answer": 4253,
            "candidate": 21,
            "answer_feedback": "This is your bread and butter appeal, and one where your party is united in comparison to the Republicans. Anti-Corruption is a winning issue. "
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 4259,
        "fields": {
            "answer": 4258,
            "candidate": 21,
            "answer_feedback": "Everybody likes a war hero. "
        }
    }
];

campaignTrail_temp.candidate_image_url = "https://file.garden/aXK3gLDTlFOQKNZm/hancock.png?v=1791643548123";
campaignTrail_temp.running_mate_image_url = "https://file.garden/aXK3gLDTlFOQKNZm/bayard.png?v=1791644954017";
campaignTrail_temp.candidate_last_name = "Hancock";
campaignTrail_temp.running_mate_last_name = "Bayard";

// [TCT_BANNER_SIGN_START]
;(() => {
    const css = `
    #campaign_sign {
        background-color: #10008a;
        border-style: solid;
        border-width: .5em;
        border-color: #3762e1;
    }
    `;

    const apply = () => {
        let tag = document.getElementById("campaign_sign_style");
        if (!tag) {
            tag = document.createElement("style");
            tag.id = "campaign_sign_style";
            (document.head || document.documentElement).appendChild(tag);
        }
        tag.textContent = css;
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", apply);
    } else {
        apply();
    }
})();
// [TCT_BANNER_SIGN_END]
// [JETS_ENDINGS_START]
campaignTrail_temp.multiple_endings = true;

const endingDefs = [
    {
        "id": 1791850835189,
        "variable": 0,
        "operator": ">",
        "amount": 0,
        "endingTitle": "That is all right, I can stand it.",
        "endingSubtitle": "",
        "endingText": "<p> Alas, you have lost the 1880 election. Fellow Democrats are rather angry at you, as they sincerely believed your war hero record made you uniquely qualified to restored the White House to Democratic control for the first time in 24 years, especially after 1876. Your foray into politics was certainly amusing, but you are glad it is not a role you never pursued previously. <br><br>  Hopefully you shall be remembered as a Union man, who heeded the call to help the nation and its darkest hour, and not for losing a winnable election. Your wife Almira wakes you to inform you of your loss. Your true feelings can best be described in what you said afterwards. \"That is all right, I can stand it.\" </p>",
        "endingImage": "",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"loss\",\n    \"title\": \"That is all right, I can stand it.\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> Alas, you have lost the 1880 election. Fellow Democrats are rather angry at you, as they sincerely believed your war hero record made you uniquely qualified to restored the White House to Democratic control for the first time in 24 years, especially after 1876. Your foray into politics was certainly amusing, but you are glad it is not a role you never pursued previously. <br><br>  Hopefully you shall be remembered as a Union man, who heeded the call to help the nation and its darkest hour, and not for losing a winnable election. Your wife Almira wakes you to inform you of your loss. Your true feelings can best be described in what you said afterwards. \\\"That is all right, I can stand it.\\\" </p>\",\n    \"image\": \"\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
        "audioTitle": "",
        "audioArtist": "",
        "audioCover": "",
        "audioUrl": "",
        "endingAccentColor": "transparent",
        "endingBackgroundColor": "transparent",
        "endingTextColor": "#000000",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "loss",
        "answerConditionType": "ignore",
        "answerConditionAnswer": "",
        "answerConditionAnswers": ""
    },
    {
        "id": 1796340142536,
        "variable": 0,
        "operator": ">",
        "amount": 185,
        "endingTitle": "Hancock the Superb!",
        "endingSubtitle": "",
        "endingText": "<p> Splendid! This is your most smashing victory since Gettysburg! You have upended the Postbellum order and have become the first Democratic elected since James Buchanan in 1856! Garfield sends you a brief concession telegram, and you prepare to resign from the Army. <br><br> It seems that in Congress, your party has flipped the House, and narrowly, the Senate. Ideally, an agenda shall easily pass. Your first orders of business shall be to dismantle the spoils system and end all political corruption, establish greater autonomy for the states, lower tariffs, and restrict Chinese immigration. If all goes well and your health doesn't fail, you could run for re-election. Godspeed General. </p>",
        "endingImage": "https://upload.wikimedia.org/wikipedia/commons/7/7b/General_Winfield_Scott_Hancock_leading_Ulysses_S_Grant%27s_funeral_procession.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 185,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Hancock the Superb!\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> Splendid! This is your most smashing victory since Gettysburg! You have upended the Postbellum order and have become the first Democratic elected since James Buchanan in 1856! Garfield sends you a brief concession telegram, and you prepare to resign from the Army. <br><br> It seems that in Congress, your party has flipped the House, and narrowly, the Senate. Ideally, an agenda shall easily pass. Your first orders of business shall be to dismantle the spoils system and end all political corruption, establish greater autonomy for the states, lower tariffs, and restrict Chinese immigration. If all goes well and your health doesn't fail, you could run for re-election. Godspeed General. </p>\",\n    \"image\": \"https://upload.wikimedia.org/wikipedia/commons/7/7b/General_Winfield_Scott_Hancock_leading_Ulysses_S_Grant%27s_funeral_procession.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Opinion on Winfield Scott Hancock?\",\n    \"subtitle\": \"\",\n    \"content\": \"<h4> Somalian19290: I've been reading about President Hancock, and the more I read, the less I like. Why was he rated so highly by historians? </h4> \\n<p> Beet168979: \\\"Hancock gets alot of praise, but I don't see it. He scores a lot of points but I think thats mainly the pro-Southern bias demonstrated by most historians of his age. <br><br> real_kommanderyt_politickzs: I don't think Hancock was that bad. His dismantling of the spoils system needs more credit IMO. <br><br> DweebSlayer9000: Yeah but he also was no better then Grant with his bad appointments. <br><br> Dnowh1: Personally I think Hancock giving the states more rights was a good thing. Garfield would have trampled on the Constitution and the rights of states.</p> \",\n    \"image\": \"https://upload.wikimedia.org/wikipedia/commons/f/ff/WScottHancock.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled\",\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
        "audioTitle": "",
        "audioArtist": "",
        "audioCover": "",
        "audioUrl": "",
        "endingAccentColor": "transparent",
        "endingBackgroundColor": "transparent",
        "endingTextColor": "#000000",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "ignore",
        "answerConditionType": "ignore",
        "answerConditionAnswer": "",
        "answerConditionAnswers": ""
    },
    {
        "id": 1796485474488,
        "variable": 0,
        "operator": "==",
        "amount": 369,
        "endingTitle": "ha",
        "endingSubtitle": "",
        "endingText": "yeah no im too lazy to write something for CHEEATERS. like u. ",
        "endingImage": "",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \"==\",\n    \"amount\": 369,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"ha\",\n    \"subtitle\": \"\",\n    \"content\": \"yeah no im too lazy to write something for CHEEATERS. like u. \",\n    \"image\": \"\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
        "audioTitle": "",
        "audioArtist": "",
        "audioCover": "",
        "audioUrl": "",
        "endingAccentColor": "#11299e",
        "endingBackgroundColor": "#ffffff",
        "endingTextColor": "#000000",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "ignore",
        "answerConditionType": "ignore",
        "answerConditionAnswer": "",
        "answerConditionAnswers": ""
    },
    {
        "id": 1796486210467,
        "variable": 0,
        "operator": "==",
        "amount": 185,
        "endingTitle": "Compromise of 1881",
        "endingSubtitle": "",
        "endingText": "<p> It has happened again. The election is disputed. How? As it stands, you have exactly 185 electoral effects, barely enough for an electoral majority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, General Hancock. </p>",
        "endingImage": "https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \"==\",\n    \"amount\": 185,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Compromise of 1881\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> It has happened again. The election is disputed. How? As it stands, you have exactly 185 electoral effects, barely enough for an electoral majority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, General Hancock. </p>\",\n    \"image\": \"https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
        "audioTitle": "",
        "audioArtist": "",
        "audioCover": "",
        "audioUrl": "",
        "endingAccentColor": "#11299e",
        "endingBackgroundColor": "#ffffff",
        "endingTextColor": "#000000",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "ignore",
        "answerConditionType": "ignore",
        "answerConditionAnswer": "",
        "answerConditionAnswers": ""
    },
    {
        "id": 1796486824965,
        "variable": 0,
        "operator": "==",
        "amount": 184,
        "endingTitle": "Compromise of 1881",
        "endingSubtitle": "",
        "endingText": "<p> It has happened again. The election is disputed. How? As it stands, you have exactly 184 electoral effects, barely enough for an electoral minority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, Mr. Garfield. </p>",
        "endingImage": "https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930",
        "endingHideImage": false,
        "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \"==\",\n    \"amount\": 184,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Compromise of 1881\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> It has happened again. The election is disputed. How? As it stands, you have exactly 184 electoral effects, barely enough for an electoral minority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, Mr. Garfield. </p>\",\n    \"image\": \"https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
        "audioTitle": "",
        "audioArtist": "",
        "audioCover": "",
        "audioUrl": "",
        "endingAccentColor": "#11299e",
        "endingBackgroundColor": "#ffffff",
        "endingTextColor": "#000000",
        "variableConditions": [],
        "variableConditionOperator": "AND",
        "outcomeCondition": "ignore",
        "answerConditionType": "ignore",
        "answerConditionAnswer": "",
        "answerConditionAnswers": ""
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

// Beetleslog shuffler

// Beetleslog shuffler

// Beetleslog shuffler

// Beetleslog shuffler

// Beetleslog shuffler

// Beetleslog shuffler

// Beetleslog shuffler

// Beetleslog shuffler

// Beetleslog shuffler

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

// CYOA variables
var Business = 2;
var Unity = 0;
var CivilService = 1;
var Republicanism = 2;

cyoAdventure = function (a) {
    const ans = campaignTrail_temp.player_answers[campaignTrail_temp.player_answers.length - 1];
    e.noCounter = campaignTrail_temp.player_answers.length;

    // [JETS_CYOA_VARIABLE_EFFECTS_START]
    // +-1 Unity
    if (ans == 1400) {
        Unity += -1;
    }

    // -1 Unity
    if ([1401, 1464, 1618].includes(ans)) {
        Unity -= 1;
    }

    // -1 CivilService
    if ([1401, 1363].includes(ans)) {
        CivilService -= 1;
    }

    // +1 Unity
    if ([1399, 1402, 1461, 1473].includes(ans)) {
        Unity += 1;
    }

    // +1 Business
    if ([1399, 1461, 1469, 1369, 1473, 1465, 3611, 3649].includes(ans)) {
        Business += 1;
    }

    // -0.5 Business
    if (ans == 1468) {
        Business -= 0.5;
    }

    // +1 Republicanism
    if ([1469, 1369, 1465, 1536, 1538].includes(ans)) {
        Republicanism += 1;
    }

    // -0 Unity
    if (ans == 1470) {
        Unity -= 0;
    }

    // -1 Republicanism
    if ([1408, 1464, 1360, 3614, 1618, 3718, 1611].includes(ans)) {
        Republicanism -= 1;
    }

    // -3 Business
    if ([1370, 1464, 1611].includes(ans)) {
        Business -= 3;
    }

    // -1.3 Unity
    if (ans == 1370) {
        Unity -= 1.3;
    }

    // -2 Republicanism
    if (ans == 1370) {
        Republicanism -= 2;
    }

    // -1.9 CivilService
    if (ans == 1473) {
        CivilService -= 1.9;
    }

    // -1 Business
    if ([1360, 3614, 1618].includes(ans)) {
        Business -= 1;
    }

    // +0.5 Republicanism
    if (ans == 1619) {
        Republicanism += 0.5;
    }

    // +3 CivilService
    if (ans == 1400) {
        CivilService += 3;
    }
    // [JETS_CYOA_VARIABLE_EFFECTS_END]

    // [JETS_CYOA_BRANCHING_START]
    // Branching logic

    if (ans == 1352) {
        campaignTrail_temp.question_number = tunnel(165);
    }
    // [JETS_CYOA_BRANCHING_END]

}

// [JETS_CYOA_CAMPAIGN_DATA_START]
;(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = `
        #gameStatsPopup {
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 320px;
            background-color: #0f172a;
            border: 2px solid #a80000;
            border-radius: 2px;
            padding: 10px 12px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
            z-index: 10000;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 14px;
            color: #e2e8f0;
            cursor: move;
        }
        #gameStatsContent { pointer-events: none; }
        #gameStatsPopup h3 {
            margin: 0 0 8px;
            font-weight: bold;
            border-bottom: 1px solid #52002c;
            padding-bottom: 4px;
            font-size: 16px;
        }
        .stats-list { line-height: 1.5; }
        #btn_game_stats { margin-left: 1.5em; }
    `;
    document.head.appendChild(styleEl);

    const cyoaTitle = "Your Campaign";

    const bold = (text, color) =>
        `<span style="color: ${color}; font-weight: bold">${text}</span>`;

    const escapeHtml = (text) =>
        String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    function matchTier(value, tiers) {
        for (const [max, text, color] of tiers) {
            if (value <= max) return [text, color];
        }
        const fallback = tiers.at(-1);
        return [fallback?.[1] || "", fallback?.[2] || "#e6e6e6"];
    }

    // parts wrapped in asterisks (*word*) are colored, while unmarked parts stay plain
    // if the text has no asterisks, the whole sentence is colored
    function highlight(text, color) {
        const parts = String(text || "").split("*");
        if (parts.length <= 1) return bold(text || "", color);
        let out = "";
        for (let i = 0; i < parts.length; i++) {
            const seg = parts[i];
            if (!seg) continue;
            if (i % 2 === 1) {
                out += bold(seg, color);
            } else {
                out += escapeHtml(seg);
            }
        }
        return out;
    }

    const STATS = [
    {
            getValue: () => CivilService,
            label: `Civil Service`,
            showLabel: false,
            tiers: [
                [0, `You are *against* Civil Service Reform.`, "#ef4444"],
                [6, `You are *non-committal* on Civil Service Reform.`, "#185fc3"],
                [Infinity, `You are *supportive* of Civil Service Reform.`, "#22c55e"],
            ],
        }
    ];

    function updateGameStatsPopup() {
        const content = document.getElementById("gameStatsContent");
        if (!content) return;

        const lines = STATS.map(({ getValue, tiers, label, showLabel }) => {
            const value = Number(getValue?.());
            const score = Number.isFinite(value) ? value : 0;
            const [text, color] = matchTier(score, tiers);
            const prefix = showLabel && label ? escapeHtml(label) + ": " : "";
            return "• " + prefix + highlight(text, color) + " " + bold("(" + score + ")", color);
        });

        content.innerHTML = `
            <h3>${cyoaTitle}</h3>
            <div class="stats-list">${lines.join("<br>")}</div>
        `;
    }

    function createGameStatsPopup() {
        if (document.getElementById("gameStatsPopup")) return;

        const popup = document.createElement("div");
        popup.id = "gameStatsPopup";
        popup.style.display = "none";
        popup.innerHTML = '<div id="gameStatsContent"></div>';
        document.body.appendChild(popup);

        makePopupDraggable(popup);
        updateGameStatsPopup();
    }

    function makePopupDraggable(el) {
        let offsetX, offsetY;

        function onMouseMove(e) {
            const maxX = window.innerWidth - el.offsetWidth;
            const maxY = window.innerHeight - el.offsetHeight;
            el.style.left   = `${Math.max(0, Math.min(e.clientX - offsetX, maxX))}px`;
            el.style.top    = `${Math.max(0, Math.min(e.clientY - offsetY, maxY))}px`;
            el.style.bottom = "auto";
            el.style.right  = "auto";
        }

        function onMouseUp() {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        }

        el.addEventListener("mousedown", (e) => {
            const rect = el.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
        });
    }

    function toggleGameStatsPopup() {
        const popup = document.getElementById("gameStatsPopup");
        if (!popup) return;
        const showing = popup.style.display === "none";
        popup.style.display = showing ? "block" : "none";
        if (showing) updateGameStatsPopup();
    }

    function injectGameStatsButton() {
        if (document.getElementById("btn_game_stats")) return;
        const anchor = document.getElementById("view_electoral_map");
        if (!anchor) return;

        const btn = document.createElement("button");
        btn.id = "btn_game_stats";
        btn.textContent = "Campaign Data";
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            toggleGameStatsPopup();
        });
        anchor.insertAdjacentElement("afterend", btn);
    }

    createGameStatsPopup();

    const gameWindow = document.getElementById("game_window");
    if (gameWindow) {
        new MutationObserver(() => {
            injectGameStatsButton();
            updateGameStatsPopup();
        }).observe(gameWindow, { childList: true, subtree: true });
    }
})();
// [JETS_CYOA_CAMPAIGN_DATA_END]
//#endcode

campaignTrail_temp.jet_data = [{
    "nicknames": {
        "20": "Garfield",
        "21": "Hancock",
        "22": "Weaver"
    },
    "banner_data": {
        "canName": "Hancock",
        "canImage": "https://file.garden/aXK3gLDTlFOQKNZm/hancock.png?v=1791643548123",
        "runName": "Bayard",
        "runImage": "https://file.garden/aXK3gLDTlFOQKNZm/bayard.png?v=1791644954017",
        "signColor": "#10008a",
        "signBorderColor": "#3762e1"
    },
    "mapping_data": {
        "dx": -31.67,
        "dy": 9.79,
        "x": 1004.74,
        "y": 596.32
    },
    "bunnyhop_pools": [
        {
            "id": 1791950871787,
            "index": 3,
            "spots": 35,
            "spotsCond": "35",
            "spotsAlt": 1
        }
    ],
    "cyoa_variables": {
        "1791662531679": {
            "id": 1791662531679,
            "name": "CivilService",
            "defaultValue": 1
        }
    },
    "cyoa_variable_effects": {
        "3570": {
            "id": 3570,
            "answer": 1473,
            "variable": "CivilService",
            "operation": "subtract",
            "amount": 1.9
        }
    },
    "endings_enabled": true,
    "ending_data": {
        "1791850835189": {
            "id": 1791850835189,
            "variable": 0,
            "operator": ">",
            "amount": 0,
            "endingTitle": "That is all right, I can stand it.",
            "endingSubtitle": "",
            "endingImage": "",
            "endingText": "<p> Alas, you have lost the 1880 election. Fellow Democrats are rather angry at you, as they sincerely believed your war hero record made you uniquely qualified to restored the White House to Democratic control for the first time in 24 years, especially after 1876. Your foray into politics was certainly amusing, but you are glad it is not a role you never pursued previously. <br><br>  Hopefully you shall be remembered as a Union man, who heeded the call to help the nation and its darkest hour, and not for losing a winnable election. Your wife Almira wakes you to inform you of your loss. Your true feelings can best be described in what you said afterwards. \"That is all right, I can stand it.\" </p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"loss\",\n    \"title\": \"That is all right, I can stand it.\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> Alas, you have lost the 1880 election. Fellow Democrats are rather angry at you, as they sincerely believed your war hero record made you uniquely qualified to restored the White House to Democratic control for the first time in 24 years, especially after 1876. Your foray into politics was certainly amusing, but you are glad it is not a role you never pursued previously. <br><br>  Hopefully you shall be remembered as a Union man, who heeded the call to help the nation and its darkest hour, and not for losing a winnable election. Your wife Almira wakes you to inform you of your loss. Your true feelings can best be described in what you said afterwards. \\\"That is all right, I can stand it.\\\" </p>\",\n    \"image\": \"\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
            "audioTitle": "",
            "audioArtist": "",
            "audioCover": "",
            "audioUrl": "",
            "endingAccentColor": "transparent",
            "endingBackgroundColor": "transparent",
            "endingTextColor": "#000000",
            "variableConditionOperator": "AND",
            "outcomeCondition": "loss",
            "answerConditionType": "ignore",
            "answerConditionAnswer": "",
            "answerConditionAnswers": "",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        },
        "1796340142536": {
            "id": 1796340142536,
            "variable": 0,
            "operator": ">",
            "amount": 185,
            "endingTitle": "Hancock the Superb!",
            "endingSubtitle": "",
            "endingImage": "https://upload.wikimedia.org/wikipedia/commons/7/7b/General_Winfield_Scott_Hancock_leading_Ulysses_S_Grant%27s_funeral_procession.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
            "endingText": "<p> Splendid! This is your most smashing victory since Gettysburg! You have upended the Postbellum order and have become the first Democratic elected since James Buchanan in 1856! Garfield sends you a brief concession telegram, and you prepare to resign from the Army. <br><br> It seems that in Congress, your party has flipped the House, and narrowly, the Senate. Ideally, an agenda shall easily pass. Your first orders of business shall be to dismantle the spoils system and end all political corruption, establish greater autonomy for the states, lower tariffs, and restrict Chinese immigration. If all goes well and your health doesn't fail, you could run for re-election. Godspeed General. </p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 185,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Hancock the Superb!\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> Splendid! This is your most smashing victory since Gettysburg! You have upended the Postbellum order and have become the first Democratic elected since James Buchanan in 1856! Garfield sends you a brief concession telegram, and you prepare to resign from the Army. <br><br> It seems that in Congress, your party has flipped the House, and narrowly, the Senate. Ideally, an agenda shall easily pass. Your first orders of business shall be to dismantle the spoils system and end all political corruption, establish greater autonomy for the states, lower tariffs, and restrict Chinese immigration. If all goes well and your health doesn't fail, you could run for re-election. Godspeed General. </p>\",\n    \"image\": \"https://upload.wikimedia.org/wikipedia/commons/7/7b/General_Winfield_Scott_Hancock_leading_Ulysses_S_Grant%27s_funeral_procession.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 0,\n    \"operator\": \">\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Opinion on Winfield Scott Hancock?\",\n    \"subtitle\": \"\",\n    \"content\": \"<h4> Somalian19290: I've been reading about President Hancock, and the more I read, the less I like. Why was he rated so highly by historians? </h4> \\n<p> Beet168979: \\\"Hancock gets alot of praise, but I don't see it. He scores a lot of points but I think thats mainly the pro-Southern bias demonstrated by most historians of his age. <br><br> real_kommanderyt_politickzs: I don't think Hancock was that bad. His dismantling of the spoils system needs more credit IMO. <br><br> DweebSlayer9000: Yeah but he also was no better then Grant with his bad appointments. <br><br> Dnowh1: Personally I think Hancock giving the states more rights was a good thing. Garfield would have trampled on the Constitution and the rights of states.</p> \",\n    \"image\": \"https://upload.wikimedia.org/wikipedia/commons/f/ff/WScottHancock.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled\",\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
            "audioTitle": "",
            "audioArtist": "",
            "audioCover": "",
            "audioUrl": "",
            "endingAccentColor": "transparent",
            "endingBackgroundColor": "transparent",
            "endingTextColor": "#000000",
            "variableConditionOperator": "AND",
            "outcomeCondition": "ignore",
            "answerConditionType": "ignore",
            "answerConditionAnswer": "",
            "answerConditionAnswers": "",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        },
        "1796485474488": {
            "id": 1796485474488,
            "variable": 0,
            "operator": "==",
            "amount": 369,
            "endingTitle": "ha",
            "endingSubtitle": "",
            "endingImage": "",
            "endingText": "yeah no im too lazy to write something for CHEEATERS. like u. ",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \"==\",\n    \"amount\": 369,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"ha\",\n    \"subtitle\": \"\",\n    \"content\": \"yeah no im too lazy to write something for CHEEATERS. like u. \",\n    \"image\": \"\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
            "audioTitle": "",
            "audioArtist": "",
            "audioCover": "",
            "audioUrl": "",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "#ffffff",
            "endingTextColor": "#000000",
            "variableConditionOperator": "AND",
            "outcomeCondition": "ignore",
            "answerConditionType": "ignore",
            "answerConditionAnswer": "",
            "answerConditionAnswers": "",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        },
        "1796486210467": {
            "id": 1796486210467,
            "variable": 0,
            "operator": "==",
            "amount": 185,
            "endingTitle": "Compromise of 1881",
            "endingSubtitle": "",
            "endingImage": "https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930",
            "endingText": "<p> It has happened again. The election is disputed. How? As it stands, you have exactly 185 electoral effects, barely enough for an electoral majority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, General Hancock. </p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \"==\",\n    \"amount\": 185,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Compromise of 1881\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> It has happened again. The election is disputed. How? As it stands, you have exactly 185 electoral effects, barely enough for an electoral majority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, General Hancock. </p>\",\n    \"image\": \"https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
            "audioTitle": "",
            "audioArtist": "",
            "audioCover": "",
            "audioUrl": "",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "#ffffff",
            "endingTextColor": "#000000",
            "variableConditionOperator": "AND",
            "outcomeCondition": "ignore",
            "answerConditionType": "ignore",
            "answerConditionAnswer": "",
            "answerConditionAnswers": "",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        },
        "1796486824965": {
            "id": 1796486824965,
            "variable": 0,
            "operator": "==",
            "amount": 184,
            "endingTitle": "Compromise of 1881",
            "endingSubtitle": "",
            "endingImage": "https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930",
            "endingText": "<p> It has happened again. The election is disputed. How? As it stands, you have exactly 184 electoral effects, barely enough for an electoral minority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, Mr. Garfield. </p>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \"==\",\n    \"amount\": 184,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"Compromise of 1881\",\n    \"subtitle\": \"\",\n    \"content\": \"<p> It has happened again. The election is disputed. How? As it stands, you have exactly 184 electoral effects, barely enough for an electoral minority. Fortunately, Democrats control the United States House, and Senate coattails seem narrow. This will take quite a bit to figure out, won't it? Whatever happens next, tread carefully, and don't betray your principles. Godspeed, Mr. Garfield. </p>\",\n    \"image\": \"https://file.garden/aXK3gLDTlFOQKNZm/USCapital1880?v=1796486552930\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
            "audioTitle": "",
            "audioArtist": "",
            "audioCover": "",
            "audioUrl": "",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "#ffffff",
            "endingTextColor": "#000000",
            "variableConditionOperator": "AND",
            "outcomeCondition": "ignore",
            "answerConditionType": "ignore",
            "answerConditionAnswer": "",
            "answerConditionAnswers": "",
            "variableConditionName": "",
            "variableConditionValue": "",
            "endingMode": "simple"
        }
    },
    "mapping_enabled": true,
    "player_candidate": 21,
    "banner_enabled": true,
    "cyoa_campaign_data_enabled": true,
    "cyoa_campaign_data_stats": {
        "1791662613344": {
            "id": 1791662613344,
            "variable": "CivilService",
            "label": "Civil Service",
            "lowMax": 0,
            "midMax": 6,
            "lowText": "You are *against* Civil Service Reform.",
            "midText": "You are *non-committal* on Civil Service Reform.",
            "highText": "You are *supportive* of Civil Service Reform."
        }
    },
    "campaign_data_style": {
        "title": "Your Campaign",
        "tierMid": "#185fc3",
        "border": "#a80000",
        "h3Border": "#52002c"
    },
    "cyoa_question_swaps": {
        "1795453244300": {
            "id": 1795453244300,
            "swaps": [
                null
            ]
        }
    }
}
]

