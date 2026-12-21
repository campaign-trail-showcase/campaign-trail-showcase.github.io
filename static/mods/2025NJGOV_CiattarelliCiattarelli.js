const customModStylesheet = document.createElement("style");
document.head.insertBefore(customModStylesheet, document.head.firstChild);
function addModStyleRule(rule, index) {
  const sheet = customModStylesheet.sheet;
  const insertionIndex = index === 0 ? 0 : sheet.cssRules.length;
  try {
    sheet.insertRule(rule, insertionIndex);
  } catch (error) {
    if (error.name !== "SyntaxError") throw error;
    console.error("Skipping invalid mod CSS rule:", rule, error);
  }
}

//This makes the GOP side have no RNG. This is inherently more difficult and I don't think having to replay with the same answers to win because of bad luck is fun.//

campaignTrail_temp.global_parameter_json[0].fields.global_variance = 0;
campaignTrail_temp.global_parameter_json[0].fields.global_variance = 0;

////

// Generated mapping code
(function(e,t,n,r,i){function s(e,t,n,r){r=r instanceof Array?r:[];var i={};for(var s=0;s<r.length;s++){i[r[s]]=true}var o=function(e){this.element=e};o.prototype=n;e.fn[t]=function(){var n=arguments;var r=this;this.each(function(){var s=e(this);var u=s.data("plugin-"+t);if(!u){u=new o(s);s.data("plugin-"+t,u);if(u._init){u._init.apply(u,n)}}else if(typeof n[0]=="string"&&n[0].charAt(0)!="_"&&typeof u[n[0]]=="function"){var a=Array.prototype.slice.call(n,1);var f=u[n[0]].apply(u,a);if(n[0]in i){r=f}}});return r}}var o=370,u=215,a=10;var f={stateStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},stateHoverStyles:{fill:"#33c",stroke:"#000",scale:[1.1,1.1]},stateSpecificStyles:{},stateSpecificHoverStyles:{},click:null,mouseover:null,mouseout:null,clickState:{},mouseoverState:{},mouseoutState:{},showLabels:true,labelWidth:20,labelHeight:15,labelGap:6,labelRadius:3,labelBackingStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},labelBackingHoverStyles:{fill:"#33c",stroke:"#000"},stateSpecificLabelBackingStyles:{},stateSpecificLabelBackingHoverStyles:{},labelTextStyles:{fill:"#fff",stroke:"none","font-weight":300,"stroke-width":0,"font-size":"10px"},labelTextHoverStyles:{},stateSpecificLabelTextStyles:{},stateSpecificLabelTextHoverStyles:{}};var l={_init:function(t){this.options={};e.extend(this.options,f,t);var n=this.element.width();var i=this.element.height();var s=this.element.width()/o;var l=this.element.height()/u;this.scale=Math.min(s,l);this.labelAreaWidth=Math.ceil(a/this.scale);var c=o+Math.max(0,this.labelAreaWidth-a);this.paper=r(this.element.get(0),c,u);this.paper.setSize(n,i);this.paper.setViewBox(-500, -75, 1000, 735, false);this.stateHitAreas={};this.stateShapes={};this.topShape=null;this._initCreateStates();this.labelShapes={};this.labelTexts={};this.labelHitAreas={};if(this.options.showLabels){this._initCreateLabels()}},_initCreateStates:function(){var t=this.options.stateStyles;var n=this.paper;var r={"Sussex":"M103.09,62.04l4.34-1.21  l34.48,42.12l6.34-2.03l3.46,4.97l10.32-5.2l3.03-5.3l-0.77-4.94l23.86-27.45l23.77-26.89L154.86,0.57l-4.51,2.3l-6.07,0.54  l-1.87,3.76l-4.76,1.68l0.27,2.43l-6.52,5.36l-5.53,10.47l-1.01,3.17l1.34,2l-3.94,8.77l-7.17,9.78l-10.04,6.47L103.09,62.04", "Passaic":"M188.14,63.01l2.79,2.23  l-1.83,9.68l3.61-3.07l5.13-1.52l3.48,4.03l-1.01,3.93l2.63-2.08l5.13,3.83l5.79-0.43l0.81,2.22l2.45-0.78l4.65,2.06l1.89-1.02  l0.27,5.29l2.79-0.05l0.69,1.47l-0.29,7.06l-1.76,3.3l0.95,2.61l2.92,1.63l-0.87,2.91l2,3.03l11.21,5.58l11.64,9.11l1.55-2.54  l0.04-6.3l2.42-0.22l-4.11-6.12l0.07-7.83l-2.05-1.22l-1.18-3.72l1.23-5.66l-5.15-3.97l-0.12,1.51l-9.41-1.03l-4.11-2.45l-4.18-5.96  l10.22-26.62l-26.55-15.77L188.14,63.01", "Bergen":"M228.23,78.51l4.18,5.96  l4.11,2.45l9.41,1.03l0.12-1.51l5.15,3.97l-1.23,5.66l1.18,3.72l2.05,1.22l-0.07,7.83l4.11,6.12l-2.42,0.22l-0.04,6.3l-1.55,2.54  l-3.03,7.73l4.66,3.47l3.56-1.03l1.37,2.54l5.71-9.15l3.23-0.49l4.3-4.02l4.07,5.04l2.88-3.24l7.69-20.35l4.97-21.5l-54.19-31.15  L228.23,78.51", "Warren":"M65.47,153.19l1.21,2.35  l3.51,1.31L66,162.92l2.03,5.67l-2.33,1.69l1.97,5.76l7.82-8.39l6.25-2.21l10.81-9.28l14.08-7.08l13.88-17.67l6.84-3.67l2.74-3.52  l2.98-4.14l-0.57-2.73l3.43-3.4l-0.72-4.6l6.69-6.41l-34.48-42.12l-0.72,2.12l-7.26,4.33l-2.33,6.07L78.66,84.68l-0.62,4.12  l2.48,0.88l0.44,3.52l6.65,9.04l0.66,4.54l4.2,6.58l-2.64,4.14l-5.2,0.08l2.03,5.21l-4.34,7.64l-4.55,3.95l-6.49-0.96l-1.33,3.63  l-3.08,2.34l2.49,4.64L65.47,153.19", "Morris":"M120.51,131.42l11.37,10.41  l10,1.67l7.27,3.62l29.73-8.72l1.12,5.54l3.18,0.92l0.75,4.41l2.31,2.64l-3.57,7.26l1.84,4.25l10.99-5.77l10.21-10.08l2.03-0.09  l3.3-4.81l2.5-3.57L210,137.6l1.95-7.61l5.58-5.53l0.67-6.9l2.23-3.77l-3.49-0.73l0.59-8.57l5.46-0.45l3.54,1.39l-0.36,1.4  l2.22-0.54l0.87-2.91l-2.92-1.63l-0.95-2.61l1.76-3.3l0.29-7.06l-0.69-1.47l-2.79,0.05l-0.27-5.29l-1.89,1.02l-4.65-2.06l-2.45,0.78  l-0.81-2.22l-5.79,0.43l-5.13-3.83l-2.63,2.08l1.01-3.93l-3.48-4.03l-5.13,1.52l-3.61,3.07l1.83-9.68l-2.79-2.23l-23.86,27.45  l0.77,4.94l-3.03,5.3l-10.32,5.2l-3.46-4.97l-6.34,2.03l-6.69,6.41l0.72,4.6l-3.43,3.4l0.57,2.73l-2.98,4.14l-2.74,3.52  L120.51,131.42", "Essex":"M210,137.6l3.52,1.51l-2.5,3.57  l8.09,5.07l4.13,0.89l2.9-2.03l11.04,3.38l3.67,4.73l7.24-0.16l3.07,1.21l3.17-3.62l0.55-4.58l-1.13-5.49l-6.06,1.4l0.18-6.22  l2.34-5.51l3.03-7.73l-11.64-9.11l-11.21-5.58l-2-3.03l-2.22,0.54l0.36-1.4l-3.54-1.39l-5.46,0.45l-0.59,8.57l3.49,0.73l-2.23,3.77  l-0.67,6.9l-5.58,5.53L210,137.6", "Hunterdon":"M66.84,179.16l2.03,2.6  l3.55,0.78l3.69-2.54l4.31,0.51l8.49,7.18l1.09,12.85l-1.56,7.16l2,8.54l5.34,3.29l5.62-1.5l5.1,2.78l4.18,13.07l15.41-0.99  l-2.47-7.11l11.95-1.68l-1.07-7.06l10.47-2l-8.55-21l3.96,2.62l10.86-18.32l-2.06-1.04l0.48-2.68l3.27-4.8l-4.21-2.93l1.41-4.73  l-1.94-2.53l2.7-8.02l-1.76-4.47l-7.27-3.62l-10-1.67l-11.37-10.41l-13.88,17.67l-14.08,7.08l-10.81,9.28l-6.25,2.21l-7.82,8.39  L66.84,179.16", "Somerset":"M136.44,194.03l8.55,21  l4.56,11.26l12.52-3.72l4.94,1.66l0.62,2.16l4.33-2.99l1.54-6.63l22.29-17.3l-1-2.1l-3.1-2.57l-7.81-10.73l2.74-5.19l8.49-3.91  l6.64-4.62l4.02-10.19l-0.77-1.03l-2.62,2.3l-2.08-1.61l-3.2,2.44l-1.59-4.6l-10.99,5.77l-1.84-4.25l3.57-7.26l-2.31-2.64  l-0.75-4.41l-3.18-0.92l-1.12-5.54l-29.73,8.72l1.76,4.47l-2.7,8.02l1.94,2.53l-1.41,4.73l4.21,2.93l-3.27,4.8l-0.48,2.68l2.06,1.04  l-10.86,18.32L136.44,194.03", "Union":"M195.11,174.97l26.54-2.15  l3.85,3.63l10.91-1.99l1.91-0.99l2.21,2.36l0.16-8.94l7.28-6.85l1.88,1.05l1.79-3.48l-3.55-3.04l-7.24,0.16l-3.67-4.73l-11.04-3.38  l-2.9,2.03l-4.13-0.89l-8.09-5.07l-3.3,4.81l-2.03,0.09l-10.21,10.08l1.59,4.6l3.2-2.44l2.08,1.61l2.62-2.3l0.77,1.03l-4.02,10.19  L195.11,174.97", "Mercer":"M110.69,233.87l13.13,10.77  l4.52,10.29l12.45,7.56l3.06,7.13l3.31,1.76l2.53,4l0.17,2.71l2.3-2.48l-1.1-3.24l3.19-1.4l12.7,8.86l5.9,1.07l-4.22-10.28  l2.36-0.94l0.7,1.61l4.46-1.6l6.21-7.59l9.52-5.36l-0.9-1.87l0.44-5.35l-7.75-4.48l-4.85,0.45l-11.27-7.5l-1.7-5.16l1.78-6.45  l-0.62-2.16l-4.94-1.66l-12.52,3.72l-4.56-11.26l-10.47,2l1.07,7.06l-11.95,1.68l2.47,7.11L110.69,233.87", "Hudson":"M247.67,143.48l6.06-1.4  l1.13,5.49l4.09-3.97l-3.69,13.49l-4.62,7.27l10.34-1.86l-2.91-3.94l5.71,2l-3.62-2.67l4.28,1.47l-1.76-2.27l1.85-5.07l1.74,1.53  l3.38-3.37l2.54-9l-0.87-2.68l5.78-10.37l-4.07-5.04l-4.3,4.02l-3.23,0.49l-5.71,9.15l-1.37-2.54l-3.56,1.03l-4.66-3.47l-2.34,5.51  L247.67,143.48", "Middlesex":"M165.85,232.84l1.7,5.16  l11.27,7.5l4.85-0.45l7.75,4.48l-0.44,5.35l3.97-0.18l12.35-6.99l2.69-5l22.79-23.54l0.18-5.75l3.96-3.97l-6.47-3.7l-4.89-8.29  l4.46-0.38l2.32-4.56l-1.02-7.6l6.75-1.54l2.48-7.57l-4.11-1.37l-10.91,1.99l-3.85-3.63l-26.54,2.15l-8.49,3.91l-2.74,5.19  l7.81,10.73l3.1,2.57l1,2.1l-22.29,17.3l-1.54,6.63l-4.33,2.99L165.85,232.84", "Camden":"M75.8,339.4l8.74,8.61l-0.29,7.05  l2.82,4.61L84.51,363l2.23,1.35l1.41-2.06l2.3,0.38l1.53,4.38l4.08,3.68l-0.41,3.61l7.58,5.9l7.94,2.36l4.56,6.45l1.96,8.67  l4.52,4.04l23.89-27.39l-12.27-12.07l-4.46-1.95l-7.48,2.38l-3.47-0.61l-6.23-23.7l-5.26-7.38l-4.18-2.53l1.57-2.24l-6.89-1.49  l0.28-8.39l-3.09-2.66l-3.23,0.39l-5.24,4.15l1.9,1.12l-1.01,0.8l-3.86,0.41l-2.48,2.88l-1.39-1.66l-1.75,0.42l-0.96,5.33l1.41,5.96  L75.8,339.4", "Gloucester":"M25.99,361.2l2.84,1.82  l-0.44,1.95l4.67,9.42l8.74,8.42l13.05,3.14l0.93,3.18l8.65-0.33l23.7,22.11l14.16,13.15l19.89-22.27l-4.47-4.09l-1.96-8.67  l-4.56-6.45l-7.94-2.36l-7.58-5.9l0.41-3.61l-4.08-3.68l-1.53-4.38l-2.3-0.38l-1.41,2.06L84.51,363l2.56-3.32l-2.82-4.61l0.29-7.05  l-8.74-8.61l-6.91,0.94l-16.93,8.33l-9.09-0.23l-10.16,5.98L25.99,361.2", "Burlington":"M91.39,314.11l3.23-0.39  l3.09,2.66l-0.28,8.39l6.89,1.49l-1.57,2.24l4.18,2.53l5.26,7.38l6.23,23.7l3.47,0.61l7.48-2.38l4.46,1.95l12.27,12.07l12.9,11.49  l2.04,12.3l4.31,1.44l3.27-0.06l6.28,4.89l3.89-0.01l2.98,4.56l2.4,0.61l-0.5,1.67l3.92-0.11l3.62,3.28l1.72-1.47l-0.05,1.96  l4.44-1.52l3.79,1.13l2.02-2.52l2.78-0.96l2.19-5.56l0.03-40.85l-28.92-69.9l-6.38-13.82l-5.9-1.07l-12.7-8.86l-3.19,1.4l1.1,3.24  l-2.3,2.48l-3.71,3.99l-3.56,0.28l-4.48,3.03l-6.7-1.2l-2.14,6.56l-1.7,2.37l-15.61,4.25l-6.84,4.36l1.25,0.33l-2.45,3.02  l-11.89,5.88L91.39,314.11", "Salem":"M0.5,399.46l1.04,3.67l9.41,6.78  l-6.28,7.25l1.23,1.83l-0.21,9.45l-2.72-1.2l0.3,7.05l12.91,6.3l4.42,8.51l3.16,3.63l1.26-1.64l1.6-1.86l-1.58-2.17l1.03-6.69  l-0.52-2.44l2.15-2.41l5.99,1.47l4.64-7.52l5.47-1.63l12.84-13.98l27.96,23.03l3.51-25.99l-23.7-22.11l-8.65,0.33l-0.93-3.18  l-13.05-3.14l-8.74-8.42l-4.67-9.42l0.44-1.95l-2.84-1.82l-7.53,4.33l-3.77,11.8l-1.53-0.14l-3.69,4.63l-1.3,6.32l-7.24,7.28  L0.5,399.46", "Cumberland":"M25.03,451.1l5.05,8.41  l10.8,3.96l2.21,6.93l4.25,4.54l1.01-2.63l5.6,0.48l2.34,6.24l5.61,2.4l2.76,3.9l3.16,1.2l2.4,7.03l-1.1,1.84l5.02,4.75l5.78-7.08  l4.69,0.94l8.19-2.68l2.04,1.35l-0.79,4.76l9.33,0.51l11.08,3.33l-1.98-8.67l5.18-4.3l2.64-16.17l3.77-4.26l1.78-13.12l-0.92-9.63  l-22.65-21.07l-14.16-13.15l-3.51,25.99l-27.96-23.03l-12.84,13.98l-5.47,1.63l-4.64,7.52l-5.99-1.47l-1.63,4.84l-1.03,6.69  l1.88,0.69l-0.29,1.48L25.03,451.1", "Cape May":"M103.92,555.91l2.18,2.14  l6.37,0.53l8.92-3.08l0.01-1.28l1.65,1.47l12.92-11.42l1.27-1.87l-2.66-5.47l-1.04-2.33l1.74-1.21l-0.23,1.27l1.89,0.5l2.96-5.23  l-1.59,6.73L151.56,519l-1.29-5.26l5.63-10.76l-2.71,0.55l-0.29,1.68l-1.7-1.39l-0.29-3.67l3.36-3.55l2.22,5.4l2.89-2.71l-2.22-2.74  l3.68-1.54l12.27-13.9l4.78-2.89l1.11-3.6l-6.66,4.91l-3.77-1.03l0.84,3.14l-3.8,2.46l1.85-7.35l-10.05-1.29l-0.51-1.47l-2.89,1.55  l-1.94-0.48l-13.12-1.55l-3.49-1.64l-5.17-0.2l-6.23-3.77l-3.77,4.26l-2.64,16.17l-5.18,4.3l1.98,8.67l4.98,4.91l0.17,6.65  l-11.85,26.6l-2.36,10.17l1.13-0.08L103.92,555.91 M125.21,544.03l0.09-4.38l1.89-1.49l1.89,1.25l1.19-4.13l4.32,1.64l-3.37,5.76  l-2.69-2.21l-0.65,1.93l-1.46-1.39L125.21,544.03", "Atlantic":"M184.45,463.78l-1.16-2.87  l1.55-0.34L184.45,463.78 M186.25,460.29l-1.41,0.27l0.15-7.03l3.38,1.49l2.11,4.05l-1.65,2.48l0.81,1.31l-3.66,2L186.25,460.29   M156.93,468.39l0.67-2.38l3.25,2.5l-0.54,1.21L156.93,468.39 M124.93,445.13l0.92,9.63l-1.78,13.12l6.23,3.77l5.17,0.2l3.49,1.64  l15.06,2.03l2.89-1.55l0.51,1.47l4.18-1.82l-2.73-2.14l1.45-1.78l4.03,2.12l1.09-2.07l1.25,3.89l6.02-3.72l4.43,1.68l0.25-1.65  l1.71-0.59l-1.89-2.97l1.36-3.68l3.46,1.92l0.36,4.25l3.61-4.02l-1.16,5.38l19.14-10.65l-2.88-6.13l-2.11-0.25l-1.66-2.9l-0.96,1.54  l-0.12-1.66l-5.37,1.4l0.45-4.57l3.64-2.18l-0.55-3.54l3.99-4l2.91,0.79l3.2,7.56l1.52,0.13l-0.99-2.36l2.53-3.49l-2.31-2.52  l1.57-2.17l-2.89-2.71l0.49-1.75l3.14,3.18l1.89-1.29l-5.21-6.32l0.06-7.85l-2.07-2.56l-2.94,2.82l-1.29-0.55l0.29-3.65l-2.19,2.46  l-1.68-1.72l-1.85,1.05l-1.36-1.92l-1.61,1.44l-2.22-3.67l-5.74-2.11l-2.75-4.57l-3.99-1.08l-6.28-4.89l-7.57-1.39l-2.04-12.3  l-12.9-11.49l-43.83,49.7L124.93,445.13 M180.36,471.14l2.02-2.25l-2.41-3.63l0.25,2.83l-1.13,1.29l-1.96,2.24L180.36,471.14   M203.7,455.83l1.41,0.64l12.96-13.34l-0.23-4.84l2.94,0.34l2.82-4.86l-0.29-1.98l-1.33,0.91l0.46-2.64l-3.28,0.67l-4.12-1.53  l-0.32,2.35l-1.77,0.16l0.22,2.86l-1.75,0.7l-0.68,7.4l1.2,1.61l-2.06,3.79l-1.32-1.35l-2.37,0.88l0.25,1.45l-4.06,3.87  L203.7,455.83 M217.88,440.85l-1.58-1.67l-1.08,2.3L217.88,440.85", "Ocean":"M208.14,364.63l-0.03,40.85  l-2.19,5.56l-2.78,0.96l0.83,3.69l2.04-1.17l-0.67,1.5l2.1,2.45l5.04-1.85l4.38,1.71l1.58,6.79l4.35,0.69l1.87-6.48l-7.44-6.44  l-0.07-3.65l1.67,0.72l2.9-5.08l3.9-0.9l1.57-2.68l3.42,2.13l-0.49-5.08l2.47,0.08l-0.06-4.14l6.25-0.05l-0.92-2.3l1.67-4.74  l2.28,0.07l-0.46-3.43l1.79,0.22l4.94-5.69l-2.04-0.85l1.03-5.1l-4.05-1.83l1.37-10.83l4.3-5.56l-0.79-1.55l3.39-3.79l-0.64-1.5  l1.75-0.57l-0.07-1.65l1.83,0.38l-1.86-6.86l2.78-6.01l2.91-1.85l0.15-2.62l-6.25,0.85l-8.31-3.77l4.14-1.1l4.89,2.86l3.81-1.81  l-1.2-0.99l1.85-1.13l-1.17-1.81l1.35-6.08l-0.67-1.28l-2.63,2.35l-0.12-1.31l-2.87-0.3l0.31-1.7l4.88-0.76l0.71-2.59l-3.01-1.32  l0.89-1.28l3.12-0.26l3.38,2.71l2.14-2.46l-1.21-1.37l4.33-2.26l-0.49-2.49l-9.06,0.02l-1.54-3.27l2.29,2.16l5.96-1.97l4.7,0.6  l2.5-8.35l-3.28-1.12l-1.03,2.37l-3.84,0.16l-3-2.86l-0.49-5.43l-1.4-2.21l-8.06,8.72l-4.24-2.5l-9.41,0.12l-2.36-1.96l0.28-2.85  l-4.08-8.79l-24.53-0.69l-26.16,21.71L208.14,364.63 M244.02,397.9l5.04-10.18l-5.53,5.68l-0.58,4.42L244.02,397.9 M256.4,370.17  l-0.5-2.24l-2,0.01l-0.69,2.06L256.4,370.17 M254.11,377.64l4.55-7.74l0.11-3.31l-2.37,3.58l-2.87,4.34L254.11,377.64   M256.59,363.45l3.21,2.88l0.14-4.17l-3.58-2.14L256.59,363.45 M259.94,360.85l0.87-9l-2.38,7.31L259.94,360.85 M266.37,310.21  l-3.99,11.87l-0.37,17.49L266.37,310.21", "Monmouth":"M272.45,225.7l-6.43,4.86  l-3.39,0.06l5.06-4.71l5.77-1.8l-0.36-1.63l6.53,2.45L272.45,225.7 M179.21,294.74l26.16-21.71l24.53,0.69l4.08,8.79l-0.28,2.85  l2.36,1.96l9.41-0.12l4.24,2.5l8.06-8.72l4.05,9.7l2.28,0.74l3.95-5.39l2.2,2.29l9.61-40.18l0.04-13.06l-2.95-0.03l-4.69,4.12  l0.79-3.91l-1.63-1.99l3.52,0.62l1.41-3.29l2.96-0.2l-0.49-1.26l2.73-2.22l-1.92-1.99l0.58-6.24l-14.51-2.98l-2.4-2.75l-11.21-5.24  l-3.52,1.97l-4.27-2.1l-4.34,4.54l-0.04-1.7l-3.02-0.99l-3.96,3.97l-0.18,5.75l-22.79,23.54l-2.69,5l-12.35,6.99l-3.97,0.18  l0.9,1.87l-9.52,5.36l-6.21,7.59l-4.46,1.6l-0.7-1.61l-2.36,0.94L179.21,294.74 M275.51,206.14l3.63,10.23l1.07-3.49l-2.84-7.89  l-4.21-1.44L275.51,206.14"};var tr={};var i={};for(var s in r){i={};if(this.options.stateSpecificStyles[s]){e.extend(i,t,this.options.stateSpecificStyles[s])}else{i=t}this.stateShapes[s]=n.path(r[s]).attr(i);if(tr[s]){if(this.stateShapes[s].node&&this.stateShapes[s].node.setAttribute){this.stateShapes[s].node.setAttribute("transform",tr[s])}else{this.stateShapes[s].transform(tr[s])}}this.topShape=this.stateShapes[s];this.stateHitAreas[s]=n.path(r[s]).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});if(tr[s]){if(this.stateHitAreas[s].node&&this.stateHitAreas[s].node.setAttribute){this.stateHitAreas[s].node.setAttribute("transform",tr[s])}else{this.stateHitAreas[s].transform(tr[s])}}this.stateHitAreas[s].node.dataState=s}this._onClickProxy=e.proxy(this,"_onClick");this._onMouseOverProxy=e.proxy(this,"_onMouseOver"),this._onMouseOutProxy=e.proxy(this,"_onMouseOut");for(var s in this.stateHitAreas){this.stateHitAreas[s].toFront();e(this.stateHitAreas[s].node).bind("mouseout",this._onMouseOutProxy);e(this.stateHitAreas[s].node).bind("click",this._onClickProxy);e(this.stateHitAreas[s].node).bind("mouseover",this._onMouseOverProxy)}},_initCreateLabels:function(){var t=this.paper;var n=[];var r=860;var i=220;var s=this.options.labelWidth;var o=this.options.labelHeight;var u=this.options.labelGap;var a=this.options.labelRadius;var f=s/this.scale;var l=o/this.scale;var c=(s+u)/this.scale;var h=(o+u)/this.scale*.5;var p=a/this.scale;var d=this.options.labelBackingStyles;var v=this.options.labelTextStyles;var m={};for(var g=0,y,b,w;g<n.length;++g){w=n[g];y=(g+1)%2*c+r;b=g*h+i,m={};if(this.options.stateSpecificLabelBackingStyles[w]){e.extend(m,d,this.options.stateSpecificLabelBackingStyles[w])}else{m=d}this.labelShapes[w]=t.rect(y,b,f,l,p).attr(m);m={};if(this.options.stateSpecificLabelTextStyles[w]){e.extend(m,v,this.options.stateSpecificLabelTextStyles[w])}else{e.extend(m,v)}if(m["font-size"]){m["font-size"]=parseInt(m["font-size"])/this.scale+"px"}this.labelTexts[w]=t.text(y+f/2,b+l/2,w).attr(m);this.labelHitAreas[w]=t.rect(y,b,f,l,p).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.labelHitAreas[w].node.dataState=w}for(var w in this.labelHitAreas){this.labelHitAreas[w].toFront();e(this.labelHitAreas[w].node).bind("mouseout",this._onMouseOutProxy);e(this.labelHitAreas[w].node).bind("click",this._onClickProxy);e(this.labelHitAreas[w].node).bind("mouseover",this._onMouseOverProxy)}},_getStateFromEvent:function(e){var t=e.target&&e.target.dataState||e.dataState;return this._getState(t)},_getState:function(e){var t=this.stateShapes[e];var n=this.stateHitAreas[e];var r=this.labelShapes[e];var i=this.labelTexts[e];var s=this.labelHitAreas[e];return{shape:t,hitArea:n,name:e,labelBacking:r,labelText:i,labelHitArea:s}},_onMouseOut:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseout",e,t)},_defaultMouseOutAction:function(t){var n={};if(this.options.stateSpecificStyles[t.name]){e.extend(n,this.options.stateStyles,this.options.stateSpecificStyles[t.name])}else{n=this.options.stateStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingStyles[t.name]){e.extend(n,this.options.labelBackingStyles,this.options.stateSpecificLabelBackingStyles[t.name])}else{n=this.options.labelBackingStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_onClick:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("click",e,t)},_onMouseOver:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseover",e,t)},_defaultMouseOverAction:function(t){this.bringShapeToFront(t.shape);this.paper.safari();var n={};if(this.options.stateSpecificHoverStyles[t.name]){e.extend(n,this.options.stateHoverStyles,this.options.stateSpecificHoverStyles[t.name])}else{n=this.options.stateHoverStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingHoverStyles[t.name]){e.extend(n,this.options.labelBackingHoverStyles,this.options.stateSpecificLabelBackingHoverStyles[t.name])}else{n=this.options.labelBackingHoverStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_triggerEvent:function(t,n,r){var i=r.name;var s=false;var o=e.Event("usmap"+t+i);o.originalEvent=n;if(this.options[t+"State"][i]){s=this.options[t+"State"][i](o,r)===false}if(o.isPropagationStopped()){this.element.trigger(o,[r]);s=s||o.isDefaultPrevented()}if(!o.isPropagationStopped()){var u=e.Event("usmap"+t);u.originalEvent=n;if(this.options[t]){s=this.options[t](u,r)===false||s}if(!u.isPropagationStopped()){this.element.trigger(u,[r]);s=s||u.isDefaultPrevented()}}if(!s){switch(t){case"mouseover":this._defaultMouseOverAction(r);break;case"mouseout":this._defaultMouseOutAction(r);break}}return!s},trigger:function(e,t,n){t=t.replace("usmap","");e=e.toUpperCase();var r=this._getState(e);this._triggerEvent(t,n,r)},bringShapeToFront:function(e){if(this.topShape){e.insertAfter(this.topShape)}this.topShape=e}};var c=[];s(e,"usmap",l,c)})(jQuery,document,window,Raphael)

campaignTrail_temp.questions_json = [
    {
        "model": "campaign_trail.question",
        "pk": 1042,
        "fields": {
            "description": "Let's take a step back. You're running in the Republican primary for the chance to run in the upcoming election. What is your strategy to beat Bill Spadea?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 21262,
        "fields": {
            "description": "The primary election is coming up, not much to do now besides sit and wait."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1043,
        "fields": {
            "description": "With the primaries wrapped up it's time to get into the swing of the actual race against Mikie Sherrill. What is your overarching strategy going to be?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1045,
        "fields": {
            "description": "Housing prices are at the forefront of voters minds this election. What would a Ciattarelli administration do about rising housing costs?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1046,
        "fields": {
            "description": "Your campaign website contains a section on government reform for New Jersey. Which aspect of your proposals are you going to emphasize throughout the campaign?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1051,
        "fields": {
            "description": "In 2024 Donald Trump won with a platform of mass deportations, promising to remove millions of immigrants from the country. New Jersey has a very large immigrant community making up 25% of the state's population. What approach should we take to this issue?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1055,
        "fields": {
            "description": "Bill Spadea, still bitter following his loss in the primary, has refused to endorse your campaign. How should we be trying to reach out to his supporters?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1052,
        "fields": {
            "description": "Your campaign has actively courted support from police unions in New Jersey. Today it's official, and with their endorsement you have a bit of time to talk about your platform."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1077,
        "fields": {
            "description": "Affordability is the new talking point that's on the minds of many this November. How do you plan to lower costs for people if you win?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1065,
        "fields": {
            "description": "New Jersey's education system is a hotly debated topic for many parents. Which angle will you approach this issue from?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1069,
        "fields": {
            "description": "Electric bills are a key part of the affordability discourse at the forefront of the race, having jumped nearly 17% just this year. What messaging should we use on this?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1072,
        "fields": {
            "priority": -4,
            "description": "The first debate between you and your opponent is tonight as mandated by New Jersey law. What will you focus on?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1059,
        "fields": {
            "description": "You're giving an interview when the topic of LGBT issues comes up. You're asked how you view these issues and would approach them as governor."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1053,
        "fields": {
            "description": "NARA has mistakenly released an almost fully unredacted copy of Mikie Sherrill's military records. Upon inspection they include performance reviews and a slew of information you could use against her. Should we come out with these?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1057,
        "fields": {
            "description": "Healthcare is a defining issue throughout American politics, being a major issue for the past 30 years. With changes coming to New Jersey's healthcare system from the OBBBA passed earlier this year, how will you navigate this issue?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1060,
        "fields": {
            "description": "The campaign is entering the final stretch, you have a little time on your hands to physically campaign. How will you use it?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1068,
        "fields": {
            "description": "The second and final debate against Mikie Sherrill approaches. What preparations will you make?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1066,
        "fields": {
            "priority": -7,
            "description": "Ibrar Nadeem, your Muslim affairs advisor, has made comments that have landed him in hot water. Statements such as \"I don't take money from Jews\" and \"We want to have a ban on same sex marriage\" are on the news. How will your campaign respond?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1067,
        "fields": {
            "priority": -6,
            "description": "You're sat watching the election results pour in, but it doesn't make any sense... The map, the polls, they said it wouldn't look like this.\n\n\"Jack, it looks like there's been a polling error...\""
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 21254,
        "fields": {
            "description": "Uh oh! you shouldn't be seeing this... Well, unless you're reading the code, in which case hi :D"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 21261,
        "fields": {
            "description": "The primary election is coming up, not much to do now besides sit and wait."
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1044,
        "fields": {
            "description": "The primary election is coming up, not much to do now besides sit and wait."
        }
    }
];

campaignTrail_temp.answers_json = [
    {
        "model": "campaign_trail.answer",
        "pk": 5139,
        "fields": {
            "question": 1042,
            "description": "Listen, this guy's getting his support from a bunch of wackos, I'm not really worried about his odds. Just keep the president cordial and we'll be fine."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5140,
        "fields": {
            "question": 1042,
            "description": "Well if he wants to take up the cuckoo lane that's fine by me. We can use this to contrast ourselves, give off that sort of moderate vibe. Fluff up our more centrist positions."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5141,
        "fields": {
            "question": 1042,
            "description": "We need to nip this in the bud. He's getting his support from the president's people? Make a few calls, see if we can get Donald on board."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5143,
        "fields": {
            "question": 1043,
            "description": "While I'm grateful for the support of the president we have to face the facts. We're gonna need to have a little space between us to win in a state like New Jersey."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5144,
        "fields": {
            "question": 1043,
            "description": "We need to lean in to the movement Trump's created here. He put up the best performance in the state we've had since 2004!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5145,
        "fields": {
            "question": 1043,
            "description": "We'll keep our focus on attacking the Murphy record and the suffocating tax code specifically. These are the sorts of issues voters care most about."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5146,
        "fields": {
            "question": 1043,
            "description": "Let's lean into my camera skills. Let's put a lot of our ads on the app the kids use, what is it, Tick tick?"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5147,
        "fields": {
            "question": 1044,
            "description": "Here's hoping..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5151,
        "fields": {
            "question": 1045,
            "description": "We need to stop overdevelopment of the suburbs and keep the garden in the Garden State. I oppose government overreach that forces communities to build high density housing that they can't sustain and favor building in already existing urban centers."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5152,
        "fields": {
            "question": 1045,
            "description": "Well, I think there are better ways to go about housing affordability than some of these heavy handed mandates from Trenton, but I think we need to get the private sector building more in all of our communities. That's what our housing agenda will do."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5153,
        "fields": {
            "question": 1045,
            "description": "I have a plan to slash property taxes and put money back in homeowners pockets. We'll freeze hikes for our seniors, cap property taxes at a fixed percent of home values, and seriously look into the school funding formula."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5154,
        "fields": {
            "question": 1045,
            "description": "The economy is doing great right now, the president has really turned the situation around. If you're not feeling it yet just wait and see, the American Dream is coming back!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5155,
        "fields": {
            "question": 1046,
            "description": "We'll prioritize the section talking about reforming the political system in Trenton. Term limits for state legislators and a mandatory cooling off period for the state budget are part of my plan to make our politics less corrupt."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5156,
        "fields": {
            "question": 1046,
            "description": "There is a rot spreading in Trenton, and if elected I promise to drain the damn swamp. Waste, fraud, and abuse is clogging the system. When I am elected I will create NJDOGE, and have the Lieutenant Governor root out the corruption plaguing our state."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5157,
        "fields": {
            "question": 1046,
            "description": "We're gonna break the Board of Public Utilities. Murphy's people have been driving up electricity costs with hairbrained schemes to force us into buying more expensive energy. I will ask each and every one of them to resign."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5170,
        "fields": {
            "question": 1051,
            "description": "The president is exactly right. We have millions of illegal aliens lurking in our communities, and as governor I'll do my best to keep our communities safe by removing these criminals."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5171,
        "fields": {
            "question": 1051,
            "description": "We shouldn't rock the boat on immigration. Obviously we support stricter enforcement, but making this a core campaign issue is a bad idea."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5172,
        "fields": {
            "question": 1051,
            "description": "Off the record. Some of the things the president has been saying about immigrants, like \"poisoning the blood of the country\" are concerning to put it mildly. We're not gonna adopt the Democratic position but maybe we should moderate here."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5173,
        "fields": {
            "question": 1052,
            "description": "Our hardworking men and women in uniform deserve the best, and that's just not what Trenton's been giving them. If you care about supporting the people keeping our neighborhoods safe this campaign has a place for you."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5174,
        "fields": {
            "question": 1052,
            "description": "There is a culture of disrespect for cops festering with the leftist types. I don't just plan to help law enforcement with the resources they need, we're also focused on changing the conversation, restoring respect for authority in this state."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5176,
        "fields": {
            "question": 1053,
            "description": "Well this is just rich. She made all this fuss about accountability and honesty, but when you look into it we can see she didn't walk at her graduation from the naval academy because she was involved in a huge cheating scandal! Get this everywhere we can!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5177,
        "fields": {
            "question": 1053,
            "description": "Are you crazy?! You want us to go public attacking with these illegally released documents? No! Get out of my office!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5184,
        "fields": {
            "question": 1055,
            "description": "Really, this guy is nothing to be worried about. Not one of his supporters is going to show up to vote for a Democrat. Just keep the course."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5185,
        "fields": {
            "question": 1055,
            "description": "Let's run a couple ads, remind voters where home is. I'm the candidate preferred by Trump to win this election."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5189,
        "fields": {
            "question": 1057,
            "description": "Premium hikes the likes of which we're seeing are a symptom of inefficient, government run, socialized healthcare. While the government obviously has some role to play, we also need to be mindful of the market and introduce reforms to keep the system working."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5190,
        "fields": {
            "question": 1057,
            "description": "I will protect Medicaid for our seniors as governor, making sure that non-citizens and fraudsters aren't abusing the system and taking away resources from our seniors."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5191,
        "fields": {
            "question": 1057,
            "description": "While there are good things I think we are getting from the current administration, I think we really have to circle back to some of the cuts to healthcare we've seen. If you want someone who can negotiate with the president to get money back into our essential services, I'm your man."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5196,
        "fields": {
            "question": 1059,
            "description": "Well, I'm a personal supporter of gay marriage and always have been. I think that's all I really want to say on it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5197,
        "fields": {
            "question": 1059,
            "description": "What we have in this country are plenty of LGBT people who I'm sure are fine people, but with some of what we see with drag shows for children or transgender education in schools, I think \"groomer\" is the word that comes to mind, and we won't stand for that."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5198,
        "fields": {
            "question": 1059,
            "description": "We're obviously not in the business of policing what people do in their private lives, but I'm definitely concerned about how things are unfolding in our school systems without parental input. I would really like us to look into that."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5200,
        "fields": {
            "question": 1060,
            "description": "Let's juice our suburban turnout, get me meeting parents at schools, shaking hands, the works."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5201,
        "fields": {
            "question": 1060,
            "description": "Let's focus on the coastal region, shoring up our core base in Ocean County and helping our local candidates in Cape May and Atlantic counties."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5202,
        "fields": {
            "question": 1060,
            "description": "Hear me out, what about a tour in the north? I know we won't win, but with so many people maybe it'd be worth it to not leave the area wholly uncontested."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5220,
        "fields": {
            "question": 1065,
            "description": "Schools currently are allowed to completely freeze out parents from raising their own kids. State policy 5756 requires schools to hide if your child is going by a different name or pronouns. It's ridiculous! "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5221,
        "fields": {
            "question": 1065,
            "description": "We're gonna revise the state funding formula, too much of our money is being taken from our best schools to give as a handout to ones that are doing worse. My plan will change it so that every school will get the same amount of money for it's students."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5222,
        "fields": {
            "question": 1065,
            "description": "We're going to make our school system more efficient and work better for our students. We'll incentive districts to voluntarily consolidate and take over special education funding to relieve rural districts."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5224,
        "fields": {
            "question": 1066,
            "description": "These comments are unacceptable, and they do not represent the values or mission of our campaign. This person has been reprimanded and we apologize for any harm or confusion caused by him."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5225,
        "fields": {
            "question": 1066,
            "description": "We stand by Nadeem. I am proud to be the first gubernatorial candidate in this state to have a Muslim as part of his inner circle of advisers, and these attacks and guilty-by-association tactics ignore that I am a long time friend of the Jewish community."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5227,
        "fields": {
            "question": 1067,
            "description": "..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5231,
        "fields": {
            "question": 1068,
            "description": "We don't want any last minute upsets, we'll remain focused on our policy and message in our pitch to voters."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5232,
        "fields": {
            "question": 1068,
            "description": "It's about momentum, and if we sputter out at the end then we're losing. We'll go on the attack tonight."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5233,
        "fields": {
            "question": 1068,
            "description": "Let's lean into personability, try to charm the moderators and audience."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5235,
        "fields": {
            "question": 1069,
            "description": "What we're seeing here is the result of years of Democrats ignoring our states needs. Murphy has been governor for 8 years, they own the current crisis."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5236,
        "fields": {
            "question": 1069,
            "description": "The Democrats with their anti-growth agenda have cancelled countless energy projects in our state and pushed money into disastrous offshore wind projects instead of what we know has been working."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5237,
        "fields": {
            "question": 1069,
            "description": "Energy prices are going up because of big government regulations that are squeezing the free market. We need to loosen up so our utilities providers can pass savings back to the consumers."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5246,
        "fields": {
            "question": 1072,
            "description": "We'll be civil, try to keep the focus on our agenda and avoid talking about the president."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5247,
        "fields": {
            "question": 1072,
            "description": "We'll go on the attack, paint Mikie Sherrill as a radical who wants us to live in a sanctuary state and hormones for any kid who asks."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5248,
        "fields": {
            "question": 1072,
            "description": "We'll play defense, no doubt she'll compare us to Trump. Let's try to minimize the connection there."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5262,
        "fields": {
            "question": 1077,
            "description": "What we have here in New Jersey is a disaster, the government nickle-and-diming you for every cent they can out of your paycheck. I will slash your taxes and let you keep your money."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21122,
        "fields": {
            "question": 1051,
            "description": "The Democrats policies are disastrous, they've turned New Jersey into a sanctuary state and completely defanged our law enforcement. That ends day 1 of a Ciattarelli governorship."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21130,
        "fields": {
            "question": 1055,
            "description": "Now hold on, maybe this isn't such a bad thing. This maniac raving about how I'm not conservative enough, maybe we can use that. Paint it out like we're real moderate types."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21167,
        "fields": {
            "question": 1077,
            "description": "You're paying more at the pump because Democrats hate gas, they want everyone to drive an electric car. Let's end this war on clean American gasoline so working people can actually get ahead."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21168,
        "fields": {
            "question": 1077,
            "description": "It's about fraud, the government wasting your money, companies taking advantage of you, well we're not doing that anymore. We'll be going after waste and predatory tactics so that your money comes back to you."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21263,
        "fields": {
            "question": 21261,
            "description": "Here's hoping..."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21264,
        "fields": {
            "question": 21262,
            "description": "Here's hoping..."
        }
    }
];

campaignTrail_temp.states_json = [
    {
        "model": "campaign_trail.state",
        "pk": 20807,
        "fields": {
            "name": "Sussex",
            "abbr": "Sussex",
            "electoral_votes": 1,
            "popular_votes": 64855,
            "poll_closing_time": 120,
            "winner_take_all_flg": 0,
            "election": 20
        },
        "d": "M103.09,62.04l4.34-1.21  l34.48,42.12l6.34-2.03l3.46,4.97l10.32-5.2l3.03-5.3l-0.77-4.94l23.86-27.45l23.77-26.89L154.86,0.57l-4.51,2.3l-6.07,0.54  l-1.87,3.76l-4.76,1.68l0.27,2.43l-6.52,5.36l-5.53,10.47l-1.01,3.17l1.34,2l-3.94,8.77l-7.17,9.78l-10.04,6.47L103.09,62.04",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20813,
        "fields": {
            "name": "Passaic",
            "abbr": "Passaic",
            "electoral_votes": 1,
            "popular_votes": 149100,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M188.14,63.01l2.79,2.23  l-1.83,9.68l3.61-3.07l5.13-1.52l3.48,4.03l-1.01,3.93l2.63-2.08l5.13,3.83l5.79-0.43l0.81,2.22l2.45-0.78l4.65,2.06l1.89-1.02  l0.27,5.29l2.79-0.05l0.69,1.47l-0.29,7.06l-1.76,3.3l0.95,2.61l2.92,1.63l-0.87,2.91l2,3.03l11.21,5.58l11.64,9.11l1.55-2.54  l0.04-6.3l2.42-0.22l-4.11-6.12l0.07-7.83l-2.05-1.22l-1.18-3.72l1.23-5.66l-5.15-3.97l-0.12,1.51l-9.41-1.03l-4.11-2.45l-4.18-5.96  l10.22-26.62l-26.55-15.77L188.14,63.01",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20819,
        "fields": {
            "name": "Bergen",
            "abbr": "Bergen",
            "electoral_votes": 1,
            "popular_votes": 344661,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M228.23,78.51l4.18,5.96  l4.11,2.45l9.41,1.03l0.12-1.51l5.15,3.97l-1.23,5.66l1.18,3.72l2.05,1.22l-0.07,7.83l4.11,6.12l-2.42,0.22l-0.04,6.3l-1.55,2.54  l-3.03,7.73l4.66,3.47l3.56-1.03l1.37,2.54l5.71-9.15l3.23-0.49l4.3-4.02l4.07,5.04l2.88-3.24l7.69-20.35l4.97-21.5l-54.19-31.15  L228.23,78.51",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20825,
        "fields": {
            "name": "Warren",
            "abbr": "Warren",
            "electoral_votes": 1,
            "popular_votes": 45505,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M65.47,153.19l1.21,2.35  l3.51,1.31L66,162.92l2.03,5.67l-2.33,1.69l1.97,5.76l7.82-8.39l6.25-2.21l10.81-9.28l14.08-7.08l13.88-17.67l6.84-3.67l2.74-3.52  l2.98-4.14l-0.57-2.73l3.43-3.4l-0.72-4.6l6.69-6.41l-34.48-42.12l-0.72,2.12l-7.26,4.33l-2.33,6.07L78.66,84.68l-0.62,4.12  l2.48,0.88l0.44,3.52l6.65,9.04l0.66,4.54l4.2,6.58l-2.64,4.14l-5.2,0.08l2.03,5.21l-4.34,7.64l-4.55,3.95l-6.49-0.96l-1.33,3.63  l-3.08,2.34l2.49,4.64L65.47,153.19",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20831,
        "fields": {
            "name": "Morris",
            "abbr": "Morris",
            "electoral_votes": 1,
            "popular_votes": 228916,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M120.51,131.42l11.37,10.41  l10,1.67l7.27,3.62l29.73-8.72l1.12,5.54l3.18,0.92l0.75,4.41l2.31,2.64l-3.57,7.26l1.84,4.25l10.99-5.77l10.21-10.08l2.03-0.09  l3.3-4.81l2.5-3.57L210,137.6l1.95-7.61l5.58-5.53l0.67-6.9l2.23-3.77l-3.49-0.73l0.59-8.57l5.46-0.45l3.54,1.39l-0.36,1.4  l2.22-0.54l0.87-2.91l-2.92-1.63l-0.95-2.61l1.76-3.3l0.29-7.06l-0.69-1.47l-2.79,0.05l-0.27-5.29l-1.89,1.02l-4.65-2.06l-2.45,0.78  l-0.81-2.22l-5.79,0.43l-5.13-3.83l-2.63,2.08l1.01-3.93l-3.48-4.03l-5.13,1.52l-3.61,3.07l1.83-9.68l-2.79-2.23l-23.86,27.45  l0.77,4.94l-3.03,5.3l-10.32,5.2l-3.46-4.97l-6.34,2.03l-6.69,6.41l0.72,4.6l-3.43,3.4l0.57,2.73l-2.98,4.14l-2.74,3.52  L120.51,131.42",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20837,
        "fields": {
            "name": "Essex",
            "abbr": "Essex",
            "electoral_votes": 1,
            "popular_votes": 245302,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M210,137.6l3.52,1.51l-2.5,3.57  l8.09,5.07l4.13,0.89l2.9-2.03l11.04,3.38l3.67,4.73l7.24-0.16l3.07,1.21l3.17-3.62l0.55-4.58l-1.13-5.49l-6.06,1.4l0.18-6.22  l2.34-5.51l3.03-7.73l-11.64-9.11l-11.21-5.58l-2-3.03l-2.22,0.54l0.36-1.4l-3.54-1.39l-5.46,0.45l-0.59,8.57l3.49,0.73l-2.23,3.77  l-0.67,6.9l-5.58,5.53L210,137.6",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20843,
        "fields": {
            "name": "Hunterdon",
            "abbr": "Hunterdon",
            "electoral_votes": 1,
            "popular_votes": 66747,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M66.84,179.16l2.03,2.6  l3.55,0.78l3.69-2.54l4.31,0.51l8.49,7.18l1.09,12.85l-1.56,7.16l2,8.54l5.34,3.29l5.62-1.5l5.1,2.78l4.18,13.07l15.41-0.99  l-2.47-7.11l11.95-1.68l-1.07-7.06l10.47-2l-8.55-21l3.96,2.62l10.86-18.32l-2.06-1.04l0.48-2.68l3.27-4.8l-4.21-2.93l1.41-4.73  l-1.94-2.53l2.7-8.02l-1.76-4.47l-7.27-3.62l-10-1.67l-11.37-10.41l-13.88,17.67l-14.08,7.08l-10.81,9.28l-6.25,2.21l-7.82,8.39  L66.84,179.16",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20849,
        "fields": {
            "name": "Somerset",
            "abbr": "Somerset",
            "electoral_votes": 1,
            "popular_votes": 140487,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M136.44,194.03l8.55,21  l4.56,11.26l12.52-3.72l4.94,1.66l0.62,2.16l4.33-2.99l1.54-6.63l22.29-17.3l-1-2.1l-3.1-2.57l-7.81-10.73l2.74-5.19l8.49-3.91  l6.64-4.62l4.02-10.19l-0.77-1.03l-2.62,2.3l-2.08-1.61l-3.2,2.44l-1.59-4.6l-10.99,5.77l-1.84-4.25l3.57-7.26l-2.31-2.64  l-0.75-4.41l-3.18-0.92l-1.12-5.54l-29.73,8.72l1.76,4.47l-2.7,8.02l1.94,2.53l-1.41,4.73l4.21,2.93l-3.27,4.8l-0.48,2.68l2.06,1.04  l-10.86,18.32L136.44,194.03",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20855,
        "fields": {
            "name": "Union",
            "abbr": "Union",
            "electoral_votes": 1,
            "popular_votes": 185278,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M195.11,174.97l26.54-2.15  l3.85,3.63l10.91-1.99l1.91-0.99l2.21,2.36l0.16-8.94l7.28-6.85l1.88,1.05l1.79-3.48l-3.55-3.04l-7.24,0.16l-3.67-4.73l-11.04-3.38  l-2.9,2.03l-4.13-0.89l-8.09-5.07l-3.3,4.81l-2.03,0.09l-10.21,10.08l1.59,4.6l3.2-2.44l2.08,1.61l2.62-2.3l0.77,1.03l-4.02,10.19  L195.11,174.97",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20861,
        "fields": {
            "name": "Mercer",
            "abbr": "Mercer",
            "electoral_votes": 1,
            "popular_votes": 128610,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M110.69,233.87l13.13,10.77  l4.52,10.29l12.45,7.56l3.06,7.13l3.31,1.76l2.53,4l0.17,2.71l2.3-2.48l-1.1-3.24l3.19-1.4l12.7,8.86l5.9,1.07l-4.22-10.28  l2.36-0.94l0.7,1.61l4.46-1.6l6.21-7.59l9.52-5.36l-0.9-1.87l0.44-5.35l-7.75-4.48l-4.85,0.45l-11.27-7.5l-1.7-5.16l1.78-6.45  l-0.62-2.16l-4.94-1.66l-12.52,3.72l-4.56-11.26l-10.47,2l1.07,7.06l-11.95,1.68l2.47,7.11L110.69,233.87",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20867,
        "fields": {
            "name": "Hudson",
            "abbr": "Hudson",
            "electoral_votes": 1,
            "popular_votes": 170324,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M247.67,143.48l6.06-1.4  l1.13,5.49l4.09-3.97l-3.69,13.49l-4.62,7.27l10.34-1.86l-2.91-3.94l5.71,2l-3.62-2.67l4.28,1.47l-1.76-2.27l1.85-5.07l1.74,1.53  l3.38-3.37l2.54-9l-0.87-2.68l5.78-10.37l-4.07-5.04l-4.3,4.02l-3.23,0.49l-5.71,9.15l-1.37-2.54l-3.56,1.03l-4.66-3.47l-2.34,5.51  L247.67,143.48",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20873,
        "fields": {
            "name": "Middlesex",
            "abbr": "Middlesex",
            "electoral_votes": 1,
            "popular_votes": 277860,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M165.85,232.84l1.7,5.16  l11.27,7.5l4.85-0.45l7.75,4.48l-0.44,5.35l3.97-0.18l12.35-6.99l2.69-5l22.79-23.54l0.18-5.75l3.96-3.97l-6.47-3.7l-4.89-8.29  l4.46-0.38l2.32-4.56l-1.02-7.6l6.75-1.54l2.48-7.57l-4.11-1.37l-10.91,1.99l-3.85-3.63l-26.54,2.15l-8.49,3.91l-2.74,5.19  l7.81,10.73l3.1,2.57l1,2.1l-22.29,17.3l-1.54,6.63l-4.33,2.99L165.85,232.84",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20879,
        "fields": {
            "name": "Camden",
            "abbr": "Camden",
            "electoral_votes": 1,
            "popular_votes": 207273,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M75.8,339.4l8.74,8.61l-0.29,7.05  l2.82,4.61L84.51,363l2.23,1.35l1.41-2.06l2.3,0.38l1.53,4.38l4.08,3.68l-0.41,3.61l7.58,5.9l7.94,2.36l4.56,6.45l1.96,8.67  l4.52,4.04l23.89-27.39l-12.27-12.07l-4.46-1.95l-7.48,2.38l-3.47-0.61l-6.23-23.7l-5.26-7.38l-4.18-2.53l1.57-2.24l-6.89-1.49  l0.28-8.39l-3.09-2.66l-3.23,0.39l-5.24,4.15l1.9,1.12l-1.01,0.8l-3.86,0.41l-2.48,2.88l-1.39-1.66l-1.75,0.42l-0.96,5.33l1.41,5.96  L75.8,339.4",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20885,
        "fields": {
            "name": "Gloucester",
            "abbr": "Gloucester",
            "electoral_votes": 1,
            "popular_votes": 129266,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M25.99,361.2l2.84,1.82  l-0.44,1.95l4.67,9.42l8.74,8.42l13.05,3.14l0.93,3.18l8.65-0.33l23.7,22.11l14.16,13.15l19.89-22.27l-4.47-4.09l-1.96-8.67  l-4.56-6.45l-7.94-2.36l-7.58-5.9l0.41-3.61l-4.08-3.68l-1.53-4.38l-2.3-0.38l-1.41,2.06L84.51,363l2.56-3.32l-2.82-4.61l0.29-7.05  l-8.74-8.61l-6.91,0.94l-16.93,8.33l-9.09-0.23l-10.16,5.98L25.99,361.2",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20891,
        "fields": {
            "name": "Burlington",
            "abbr": "Burlington",
            "electoral_votes": 1,
            "popular_votes": 193102,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M91.39,314.11l3.23-0.39  l3.09,2.66l-0.28,8.39l6.89,1.49l-1.57,2.24l4.18,2.53l5.26,7.38l6.23,23.7l3.47,0.61l7.48-2.38l4.46,1.95l12.27,12.07l12.9,11.49  l2.04,12.3l4.31,1.44l3.27-0.06l6.28,4.89l3.89-0.01l2.98,4.56l2.4,0.61l-0.5,1.67l3.92-0.11l3.62,3.28l1.72-1.47l-0.05,1.96  l4.44-1.52l3.79,1.13l2.02-2.52l2.78-0.96l2.19-5.56l0.03-40.85l-28.92-69.9l-6.38-13.82l-5.9-1.07l-12.7-8.86l-3.19,1.4l1.1,3.24  l-2.3,2.48l-3.71,3.99l-3.56,0.28l-4.48,3.03l-6.7-1.2l-2.14,6.56l-1.7,2.37l-15.61,4.25l-6.84,4.36l1.25,0.33l-2.45,3.02  l-11.89,5.88L91.39,314.11",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20897,
        "fields": {
            "name": "Salem",
            "abbr": "Salem",
            "electoral_votes": 1,
            "popular_votes": 23255,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M0.5,399.46l1.04,3.67l9.41,6.78  l-6.28,7.25l1.23,1.83l-0.21,9.45l-2.72-1.2l0.3,7.05l12.91,6.3l4.42,8.51l3.16,3.63l1.26-1.64l1.6-1.86l-1.58-2.17l1.03-6.69  l-0.52-2.44l2.15-2.41l5.99,1.47l4.64-7.52l5.47-1.63l12.84-13.98l27.96,23.03l3.51-25.99l-23.7-22.11l-8.65,0.33l-0.93-3.18  l-13.05-3.14l-8.74-8.42l-4.67-9.42l0.44-1.95l-2.84-1.82l-7.53,4.33l-3.77,11.8l-1.53-0.14l-3.69,4.63l-1.3,6.32l-7.24,7.28  L0.5,399.46",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20903,
        "fields": {
            "name": "Cumberland",
            "abbr": "Cumberland",
            "electoral_votes": 1,
            "popular_votes": 40910,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M25.03,451.1l5.05,8.41  l10.8,3.96l2.21,6.93l4.25,4.54l1.01-2.63l5.6,0.48l2.34,6.24l5.61,2.4l2.76,3.9l3.16,1.2l2.4,7.03l-1.1,1.84l5.02,4.75l5.78-7.08  l4.69,0.94l8.19-2.68l2.04,1.35l-0.79,4.76l9.33,0.51l11.08,3.33l-1.98-8.67l5.18-4.3l2.64-16.17l3.77-4.26l1.78-13.12l-0.92-9.63  l-22.65-21.07l-14.16-13.15l-3.51,25.99l-27.96-23.03l-12.84,13.98l-5.47,1.63l-4.64,7.52l-5.99-1.47l-1.63,4.84l-1.03,6.69  l1.88,0.69l-0.29,1.48L25.03,451.1",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20909,
        "fields": {
            "name": "Cape May",
            "abbr": "Cape May",
            "electoral_votes": 1,
            "popular_votes": 44072,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M103.92,555.91l2.18,2.14  l6.37,0.53l8.92-3.08l0.01-1.28l1.65,1.47l12.92-11.42l1.27-1.87l-2.66-5.47l-1.04-2.33l1.74-1.21l-0.23,1.27l1.89,0.5l2.96-5.23  l-1.59,6.73L151.56,519l-1.29-5.26l5.63-10.76l-2.71,0.55l-0.29,1.68l-1.7-1.39l-0.29-3.67l3.36-3.55l2.22,5.4l2.89-2.71l-2.22-2.74  l3.68-1.54l12.27-13.9l4.78-2.89l1.11-3.6l-6.66,4.91l-3.77-1.03l0.84,3.14l-3.8,2.46l1.85-7.35l-10.05-1.29l-0.51-1.47l-2.89,1.55  l-1.94-0.48l-13.12-1.55l-3.49-1.64l-5.17-0.2l-6.23-3.77l-3.77,4.26l-2.64,16.17l-5.18,4.3l1.98,8.67l4.98,4.91l0.17,6.65  l-11.85,26.6l-2.36,10.17l1.13-0.08L103.92,555.91 M125.21,544.03l0.09-4.38l1.89-1.49l1.89,1.25l1.19-4.13l4.32,1.64l-3.37,5.76  l-2.69-2.21l-0.65,1.93l-1.46-1.39L125.21,544.03",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20915,
        "fields": {
            "name": "Atlantic",
            "abbr": "Atlantic",
            "electoral_votes": 1,
            "popular_votes": 99457,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M184.45,463.78l-1.16-2.87  l1.55-0.34L184.45,463.78 M186.25,460.29l-1.41,0.27l0.15-7.03l3.38,1.49l2.11,4.05l-1.65,2.48l0.81,1.31l-3.66,2L186.25,460.29   M156.93,468.39l0.67-2.38l3.25,2.5l-0.54,1.21L156.93,468.39 M124.93,445.13l0.92,9.63l-1.78,13.12l6.23,3.77l5.17,0.2l3.49,1.64  l15.06,2.03l2.89-1.55l0.51,1.47l4.18-1.82l-2.73-2.14l1.45-1.78l4.03,2.12l1.09-2.07l1.25,3.89l6.02-3.72l4.43,1.68l0.25-1.65  l1.71-0.59l-1.89-2.97l1.36-3.68l3.46,1.92l0.36,4.25l3.61-4.02l-1.16,5.38l19.14-10.65l-2.88-6.13l-2.11-0.25l-1.66-2.9l-0.96,1.54  l-0.12-1.66l-5.37,1.4l0.45-4.57l3.64-2.18l-0.55-3.54l3.99-4l2.91,0.79l3.2,7.56l1.52,0.13l-0.99-2.36l2.53-3.49l-2.31-2.52  l1.57-2.17l-2.89-2.71l0.49-1.75l3.14,3.18l1.89-1.29l-5.21-6.32l0.06-7.85l-2.07-2.56l-2.94,2.82l-1.29-0.55l0.29-3.65l-2.19,2.46  l-1.68-1.72l-1.85,1.05l-1.36-1.92l-1.61,1.44l-2.22-3.67l-5.74-2.11l-2.75-4.57l-3.99-1.08l-6.28-4.89l-7.57-1.39l-2.04-12.3  l-12.9-11.49l-43.83,49.7L124.93,445.13 M180.36,471.14l2.02-2.25l-2.41-3.63l0.25,2.83l-1.13,1.29l-1.96,2.24L180.36,471.14   M203.7,455.83l1.41,0.64l12.96-13.34l-0.23-4.84l2.94,0.34l2.82-4.86l-0.29-1.98l-1.33,0.91l0.46-2.64l-3.28,0.67l-4.12-1.53  l-0.32,2.35l-1.77,0.16l0.22,2.86l-1.75,0.7l-0.68,7.4l1.2,1.61l-2.06,3.79l-1.32-1.35l-2.37,0.88l0.25,1.45l-4.06,3.87  L203.7,455.83 M217.88,440.85l-1.58-1.67l-1.08,2.3L217.88,440.85",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20921,
        "fields": {
            "name": "Ocean",
            "abbr": "Ocean",
            "electoral_votes": 1,
            "popular_votes": 277440,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M208.14,364.63l-0.03,40.85  l-2.19,5.56l-2.78,0.96l0.83,3.69l2.04-1.17l-0.67,1.5l2.1,2.45l5.04-1.85l4.38,1.71l1.58,6.79l4.35,0.69l1.87-6.48l-7.44-6.44  l-0.07-3.65l1.67,0.72l2.9-5.08l3.9-0.9l1.57-2.68l3.42,2.13l-0.49-5.08l2.47,0.08l-0.06-4.14l6.25-0.05l-0.92-2.3l1.67-4.74  l2.28,0.07l-0.46-3.43l1.79,0.22l4.94-5.69l-2.04-0.85l1.03-5.1l-4.05-1.83l1.37-10.83l4.3-5.56l-0.79-1.55l3.39-3.79l-0.64-1.5  l1.75-0.57l-0.07-1.65l1.83,0.38l-1.86-6.86l2.78-6.01l2.91-1.85l0.15-2.62l-6.25,0.85l-8.31-3.77l4.14-1.1l4.89,2.86l3.81-1.81  l-1.2-0.99l1.85-1.13l-1.17-1.81l1.35-6.08l-0.67-1.28l-2.63,2.35l-0.12-1.31l-2.87-0.3l0.31-1.7l4.88-0.76l0.71-2.59l-3.01-1.32  l0.89-1.28l3.12-0.26l3.38,2.71l2.14-2.46l-1.21-1.37l4.33-2.26l-0.49-2.49l-9.06,0.02l-1.54-3.27l2.29,2.16l5.96-1.97l4.7,0.6  l2.5-8.35l-3.28-1.12l-1.03,2.37l-3.84,0.16l-3-2.86l-0.49-5.43l-1.4-2.21l-8.06,8.72l-4.24-2.5l-9.41,0.12l-2.36-1.96l0.28-2.85  l-4.08-8.79l-24.53-0.69l-26.16,21.71L208.14,364.63 M244.02,397.9l5.04-10.18l-5.53,5.68l-0.58,4.42L244.02,397.9 M256.4,370.17  l-0.5-2.24l-2,0.01l-0.69,2.06L256.4,370.17 M254.11,377.64l4.55-7.74l0.11-3.31l-2.37,3.58l-2.87,4.34L254.11,377.64   M256.59,363.45l3.21,2.88l0.14-4.17l-3.58-2.14L256.59,363.45 M259.94,360.85l0.87-9l-2.38,7.31L259.94,360.85 M266.37,310.21  l-3.99,11.87l-0.37,17.49L266.37,310.21",
        "transform": ""
    },
    {
        "model": "campaign_trail.state",
        "pk": 20927,
        "fields": {
            "name": "Monmouth",
            "abbr": "Monmouth",
            "electoral_votes": 1,
            "popular_votes": 287153,
            "poll_closing_time": 120,
            "winner_take_all_flg": 1,
            "election": 20
        },
        "d": "M272.45,225.7l-6.43,4.86  l-3.39,0.06l5.06-4.71l5.77-1.8l-0.36-1.63l6.53,2.45L272.45,225.7 M179.21,294.74l26.16-21.71l24.53,0.69l4.08,8.79l-0.28,2.85  l2.36,1.96l9.41-0.12l4.24,2.5l8.06-8.72l4.05,9.7l2.28,0.74l3.95-5.39l2.2,2.29l9.61-40.18l0.04-13.06l-2.95-0.03l-4.69,4.12  l0.79-3.91l-1.63-1.99l3.52,0.62l1.41-3.29l2.96-0.2l-0.49-1.26l2.73-2.22l-1.92-1.99l0.58-6.24l-14.51-2.98l-2.4-2.75l-11.21-5.24  l-3.52,1.97l-4.27-2.1l-4.34,4.54l-0.04-1.7l-3.02-0.99l-3.96,3.97l-0.18,5.75l-22.79,23.54l-2.69,5l-12.35,6.99l-3.97,0.18  l0.9,1.87l-9.52,5.36l-6.21,7.59l-4.46,1.6l-0.7-1.61l-2.36,0.94L179.21,294.74 M275.51,206.14l3.63,10.23l1.07-3.49l-2.84-7.89  l-4.21-1.44L275.51,206.14",
        "transform": ""
    }
];

campaignTrail_temp.issues_json = [
    {
        "model": "campaign_trail.issue",
        "pk": 100,
        "fields": {
            "name": "Ideology",
            "description": "How this county's ideological profile slants overall",
            "stance_1": "Very Conservative",
            "stance_desc_1": "'",
            "stance_2": "Conservative",
            "stance_desc_2": "'",
            "stance_3": "Leans Conservative",
            "stance_desc_3": "'",
            "stance_4": "Moderate",
            "stance_desc_4": "'",
            "stance_5": "Leans Liberal",
            "stance_desc_5": "'",
            "stance_6": "Liberal",
            "stance_desc_6": "'",
            "stance_7": "Very Liberal",
            "stance_desc_7": "'",
            "election": 20
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 101,
        "fields": {
            "name": "Trump",
            "description": "How this county feels about the president and his movement",
            "stance_1": "Trump 2028",
            "stance_desc_1": "'",
            "stance_2": "MAGA",
            "stance_desc_2": "'",
            "stance_3": "Standard Conservative",
            "stance_desc_3": "'",
            "stance_4": "Uneasy",
            "stance_desc_4": "'",
            "stance_5": "Disapproves",
            "stance_desc_5": "'",
            "stance_6": "Disgusted",
            "stance_desc_6": "'",
            "stance_7": "RESIST",
            "stance_desc_7": "'",
            "election": 20
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 102,
        "fields": {
            "name": "Affordability",
            "description": "How upset this county's inhabitants are over cost of living",
            "stance_1": "Furious",
            "stance_desc_1": "'",
            "stance_2": "Angry",
            "stance_desc_2": "'",
            "stance_3": "Upset",
            "stance_desc_3": "'",
            "stance_4": "Displeased",
            "stance_desc_4": "'",
            "stance_5": "Fine",
            "stance_desc_5": "'",
            "stance_6": "No problem",
            "stance_desc_6": "'",
            "stance_7": "Lovin' it",
            "stance_desc_7": "'",
            "election": 20
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 103,
        "fields": {
            "name": "Social Issues",
            "description": "How the people of this county believe issues about equality should be approached",
            "stance_1": "Fascist",
            "stance_desc_1": "'",
            "stance_2": "Don't say gay",
            "stance_desc_2": "'",
            "stance_3": "Squeamish",
            "stance_desc_3": "'",
            "stance_4": "Live and let live",
            "stance_desc_4": "'",
            "stance_5": "Ally",
            "stance_desc_5": "'",
            "stance_6": "In this house we...",
            "stance_desc_6": "'",
            "stance_7": "Woke",
            "stance_desc_7": "'",
            "election": 20
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 104,
        "fields": {
            "name": "Immigrant Communities",
            "description": "How large this county's immigrant community is",
            "stance_1": "N/A",
            "stance_desc_1": "'",
            "stance_2": "Tiny",
            "stance_desc_2": "'",
            "stance_3": "Small",
            "stance_desc_3": "'",
            "stance_4": "Moderate",
            "stance_desc_4": "'",
            "stance_5": "Big",
            "stance_desc_5": "'",
            "stance_6": "Huge",
            "stance_desc_6": "'",
            "stance_7": "Massive",
            "stance_desc_7": "'",
            "election": 20
        }
    },
    {
        "model": "campaign_trail.issue",
        "pk": 105,
        "fields": {
            "name": "Density",
            "description": "How this county's population is distributed",
            "stance_1": "Very Rural",
            "stance_desc_1": "'",
            "stance_2": "Rural",
            "stance_desc_2": "'",
            "stance_3": "Low Density Suburban",
            "stance_desc_3": "'",
            "stance_4": "Suburban",
            "stance_desc_4": "'",
            "stance_5": "High Density Suburban",
            "stance_desc_5": "'",
            "stance_6": "Urban",
            "stance_desc_6": "'",
            "stance_7": "Very Urban",
            "stance_desc_7": "'",
            "election": 20
        }
    }
];

campaignTrail_temp.state_issue_score_json = [
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20808,
        "fields": {
            "state": 20807,
            "issue": 100,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20809,
        "fields": {
            "state": 20807,
            "issue": 101,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20810,
        "fields": {
            "state": 20807,
            "issue": 102,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20811,
        "fields": {
            "state": 20807,
            "issue": 103,
            "state_issue_score": -0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20812,
        "fields": {
            "state": 20807,
            "issue": 104,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20814,
        "fields": {
            "state": 20813,
            "issue": 100,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20815,
        "fields": {
            "state": 20813,
            "issue": 101,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20816,
        "fields": {
            "state": 20813,
            "issue": 102,
            "state_issue_score": -0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20817,
        "fields": {
            "state": 20813,
            "issue": 103,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20818,
        "fields": {
            "state": 20813,
            "issue": 104,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20820,
        "fields": {
            "state": 20819,
            "issue": 100,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20821,
        "fields": {
            "state": 20819,
            "issue": 101,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20822,
        "fields": {
            "state": 20819,
            "issue": 102,
            "state_issue_score": -1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20823,
        "fields": {
            "state": 20819,
            "issue": 103,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20824,
        "fields": {
            "state": 20819,
            "issue": 104,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20826,
        "fields": {
            "state": 20825,
            "issue": 100,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20827,
        "fields": {
            "state": 20825,
            "issue": 101,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20828,
        "fields": {
            "state": 20825,
            "issue": 102,
            "state_issue_score": -0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20829,
        "fields": {
            "state": 20825,
            "issue": 103,
            "state_issue_score": -0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20830,
        "fields": {
            "state": 20825,
            "issue": 104,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20832,
        "fields": {
            "state": 20831,
            "issue": 100,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20833,
        "fields": {
            "state": 20831,
            "issue": 101,
            "state_issue_score": 0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20834,
        "fields": {
            "state": 20831,
            "issue": 102,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20835,
        "fields": {
            "state": 20831,
            "issue": 103,
            "state_issue_score": 0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20836,
        "fields": {
            "state": 20831,
            "issue": 104,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20838,
        "fields": {
            "state": 20837,
            "issue": 100,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20839,
        "fields": {
            "state": 20837,
            "issue": 101,
            "state_issue_score": 1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20840,
        "fields": {
            "state": 20837,
            "issue": 102,
            "state_issue_score": -0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20841,
        "fields": {
            "state": 20837,
            "issue": 103,
            "state_issue_score": 0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20842,
        "fields": {
            "state": 20837,
            "issue": 104,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20844,
        "fields": {
            "state": 20843,
            "issue": 100,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20845,
        "fields": {
            "state": 20843,
            "issue": 101,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20846,
        "fields": {
            "state": 20843,
            "issue": 102,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20847,
        "fields": {
            "state": 20843,
            "issue": 103,
            "state_issue_score": -0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20848,
        "fields": {
            "state": 20843,
            "issue": 104,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20850,
        "fields": {
            "state": 20849,
            "issue": 100,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20851,
        "fields": {
            "state": 20849,
            "issue": 101,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20852,
        "fields": {
            "state": 20849,
            "issue": 102,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20853,
        "fields": {
            "state": 20849,
            "issue": 103,
            "state_issue_score": 0.25,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20854,
        "fields": {
            "state": 20849,
            "issue": 104,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20856,
        "fields": {
            "state": 20855,
            "issue": 100,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20857,
        "fields": {
            "state": 20855,
            "issue": 101,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20858,
        "fields": {
            "state": 20855,
            "issue": 102,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20859,
        "fields": {
            "state": 20855,
            "issue": 103,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20860,
        "fields": {
            "state": 20855,
            "issue": 104,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20862,
        "fields": {
            "state": 20861,
            "issue": 100,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20863,
        "fields": {
            "state": 20861,
            "issue": 101,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20864,
        "fields": {
            "state": 20861,
            "issue": 102,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20865,
        "fields": {
            "state": 20861,
            "issue": 103,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20866,
        "fields": {
            "state": 20861,
            "issue": 104,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20868,
        "fields": {
            "state": 20867,
            "issue": 100,
            "state_issue_score": 0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20869,
        "fields": {
            "state": 20867,
            "issue": 101,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20870,
        "fields": {
            "state": 20867,
            "issue": 102,
            "state_issue_score": -0.7,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20871,
        "fields": {
            "state": 20867,
            "issue": 103,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20872,
        "fields": {
            "state": 20867,
            "issue": 104,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20874,
        "fields": {
            "state": 20873,
            "issue": 100,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20875,
        "fields": {
            "state": 20873,
            "issue": 101,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20876,
        "fields": {
            "state": 20873,
            "issue": 102,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20877,
        "fields": {
            "state": 20873,
            "issue": 103,
            "state_issue_score": 0.25,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20878,
        "fields": {
            "state": 20873,
            "issue": 104,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20880,
        "fields": {
            "state": 20879,
            "issue": 100,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20881,
        "fields": {
            "state": 20879,
            "issue": 101,
            "state_issue_score": 0.7,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20882,
        "fields": {
            "state": 20879,
            "issue": 102,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20883,
        "fields": {
            "state": 20879,
            "issue": 103,
            "state_issue_score": 0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20884,
        "fields": {
            "state": 20879,
            "issue": 104,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20886,
        "fields": {
            "state": 20885,
            "issue": 100,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20887,
        "fields": {
            "state": 20885,
            "issue": 101,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20888,
        "fields": {
            "state": 20885,
            "issue": 102,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20889,
        "fields": {
            "state": 20885,
            "issue": 103,
            "state_issue_score": 0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20890,
        "fields": {
            "state": 20885,
            "issue": 104,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20892,
        "fields": {
            "state": 20891,
            "issue": 100,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20893,
        "fields": {
            "state": 20891,
            "issue": 101,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20894,
        "fields": {
            "state": 20891,
            "issue": 102,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20895,
        "fields": {
            "state": 20891,
            "issue": 103,
            "state_issue_score": 0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20896,
        "fields": {
            "state": 20891,
            "issue": 104,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20898,
        "fields": {
            "state": 20897,
            "issue": 100,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20899,
        "fields": {
            "state": 20897,
            "issue": 101,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20900,
        "fields": {
            "state": 20897,
            "issue": 102,
            "state_issue_score": -0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20901,
        "fields": {
            "state": 20897,
            "issue": 103,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20902,
        "fields": {
            "state": 20897,
            "issue": 104,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20904,
        "fields": {
            "state": 20903,
            "issue": 100,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20905,
        "fields": {
            "state": 20903,
            "issue": 101,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20906,
        "fields": {
            "state": 20903,
            "issue": 102,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20907,
        "fields": {
            "state": 20903,
            "issue": 103,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20908,
        "fields": {
            "state": 20903,
            "issue": 104,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20910,
        "fields": {
            "state": 20909,
            "issue": 100,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20911,
        "fields": {
            "state": 20909,
            "issue": 101,
            "state_issue_score": -0.3,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20912,
        "fields": {
            "state": 20909,
            "issue": 102,
            "state_issue_score": -0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20913,
        "fields": {
            "state": 20909,
            "issue": 103,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20914,
        "fields": {
            "state": 20909,
            "issue": 104,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20916,
        "fields": {
            "state": 20915,
            "issue": 100,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20917,
        "fields": {
            "state": 20915,
            "issue": 101,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20918,
        "fields": {
            "state": 20915,
            "issue": 102,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20919,
        "fields": {
            "state": 20915,
            "issue": 103,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20920,
        "fields": {
            "state": 20915,
            "issue": 104,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20922,
        "fields": {
            "state": 20921,
            "issue": 100,
            "state_issue_score": -1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20923,
        "fields": {
            "state": 20921,
            "issue": 101,
            "state_issue_score": -0.55,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20924,
        "fields": {
            "state": 20921,
            "issue": 102,
            "state_issue_score": -0.6,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20925,
        "fields": {
            "state": 20921,
            "issue": 103,
            "state_issue_score": -0.4,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20926,
        "fields": {
            "state": 20921,
            "issue": 104,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20928,
        "fields": {
            "state": 20927,
            "issue": 100,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20929,
        "fields": {
            "state": 20927,
            "issue": 101,
            "state_issue_score": -0.2,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20930,
        "fields": {
            "state": 20927,
            "issue": 102,
            "state_issue_score": -0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20931,
        "fields": {
            "state": 20927,
            "issue": 103,
            "state_issue_score": 0,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20932,
        "fields": {
            "state": 20927,
            "issue": 104,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20979,
        "fields": {
            "state": 20807,
            "issue": 105,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20980,
        "fields": {
            "state": 20813,
            "issue": 105,
            "state_issue_score": 0.34,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20981,
        "fields": {
            "state": 20819,
            "issue": 105,
            "state_issue_score": 0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20982,
        "fields": {
            "state": 20825,
            "issue": 105,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20983,
        "fields": {
            "state": 20831,
            "issue": 105,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20984,
        "fields": {
            "state": 20837,
            "issue": 105,
            "state_issue_score": 0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20985,
        "fields": {
            "state": 20843,
            "issue": 105,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20986,
        "fields": {
            "state": 20849,
            "issue": 105,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20987,
        "fields": {
            "state": 20855,
            "issue": 105,
            "state_issue_score": 0.9,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20988,
        "fields": {
            "state": 20861,
            "issue": 105,
            "state_issue_score": 0.34,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20989,
        "fields": {
            "state": 20867,
            "issue": 105,
            "state_issue_score": 1,
            "weight": 1
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20990,
        "fields": {
            "state": 20873,
            "issue": 105,
            "state_issue_score": 0.34,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20991,
        "fields": {
            "state": 20879,
            "issue": 105,
            "state_issue_score": 0.34,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20992,
        "fields": {
            "state": 20885,
            "issue": 105,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20993,
        "fields": {
            "state": 20891,
            "issue": 105,
            "state_issue_score": -0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20994,
        "fields": {
            "state": 20897,
            "issue": 105,
            "state_issue_score": -0.8,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20995,
        "fields": {
            "state": 20903,
            "issue": 105,
            "state_issue_score": -0.5,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20996,
        "fields": {
            "state": 20909,
            "issue": 105,
            "state_issue_score": -0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20997,
        "fields": {
            "state": 20915,
            "issue": 105,
            "state_issue_score": -0.15,
            "weight": 1.5
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20998,
        "fields": {
            "state": 20921,
            "issue": 105,
            "state_issue_score": 0.1,
            "weight": 0.3
        }
    },
    {
        "model": "campaign_trail.state_issue_score",
        "pk": 20999,
        "fields": {
            "state": 20927,
            "issue": 105,
            "state_issue_score": 0.1,
            "weight": 1.5
        }
    }
];

campaignTrail_temp.candidate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1000,
        "fields": {
            "candidate": 1001,
            "issue": 100,
            "issue_score": 0.2
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1001,
        "fields": {
            "candidate": 1001,
            "issue": 101,
            "issue_score": 0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1002,
        "fields": {
            "candidate": 1001,
            "issue": 102,
            "issue_score": -0.67
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1003,
        "fields": {
            "candidate": 1001,
            "issue": 103,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1004,
        "fields": {
            "candidate": 1001,
            "issue": 104,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1005,
        "fields": {
            "candidate": 1002,
            "issue": 100,
            "issue_score": -0.8
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1006,
        "fields": {
            "candidate": 1002,
            "issue": 101,
            "issue_score": -0.6
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1007,
        "fields": {
            "candidate": 1002,
            "issue": 102,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1008,
        "fields": {
            "candidate": 1002,
            "issue": 103,
            "issue_score": -0.3
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1009,
        "fields": {
            "candidate": 1002,
            "issue": 104,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 20976,
        "fields": {
            "candidate": 1001,
            "issue": 105,
            "issue_score": 0.2
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 20977,
        "fields": {
            "candidate": 1002,
            "issue": 105,
            "issue_score": -0.2
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21022,
        "fields": {
            "candidate": 1005,
            "issue": 100,
            "issue_score": 0.8
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21023,
        "fields": {
            "candidate": 1005,
            "issue": 101,
            "issue_score": 1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21024,
        "fields": {
            "candidate": 1005,
            "issue": 102,
            "issue_score": -0.7
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21025,
        "fields": {
            "candidate": 1005,
            "issue": 103,
            "issue_score": 0.8
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21026,
        "fields": {
            "candidate": 1005,
            "issue": 104,
            "issue_score": 0.6
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21027,
        "fields": {
            "candidate": 1005,
            "issue": 105,
            "issue_score": 1
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21050,
        "fields": {
            "candidate": 1006,
            "issue": 100,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21051,
        "fields": {
            "candidate": 1006,
            "issue": 101,
            "issue_score": -0.3
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21052,
        "fields": {
            "candidate": 1006,
            "issue": 102,
            "issue_score": 0
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21053,
        "fields": {
            "candidate": 1006,
            "issue": 103,
            "issue_score": -0.2
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21054,
        "fields": {
            "candidate": 1006,
            "issue": 104,
            "issue_score": -0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 21055,
        "fields": {
            "candidate": 1006,
            "issue": 105,
            "issue_score": -0.2
        }
    }
];

campaignTrail_temp.running_mate_issue_score_json = [
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1045,
        "fields": {
            "candidate": 1003,
            "issue": 100,
            "issue_score": 0.3
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1046,
        "fields": {
            "candidate": 1003,
            "issue": 101,
            "issue_score": -0.4
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1047,
        "fields": {
            "candidate": 1003,
            "issue": 102,
            "issue_score": -0.25
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1048,
        "fields": {
            "candidate": 1003,
            "issue": 103,
            "issue_score": 0.5
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 1049,
        "fields": {
            "candidate": 1003,
            "issue": 104,
            "issue_score": 0.45
        }
    },
    {
        "model": "campaign_trail.candidate_issue_score",
        "pk": 20978,
        "fields": {
            "candidate": 209,
            "issue": 105,
            "issue_score": 0.45
        }
    }
];

campaignTrail_temp.candidate_state_multiplier_json = [
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20933,
        "fields": {
            "candidate": 1001,
            "state": 20807,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20934,
        "fields": {
            "candidate": 1001,
            "state": 20813,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20935,
        "fields": {
            "candidate": 1001,
            "state": 20819,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20936,
        "fields": {
            "candidate": 1001,
            "state": 20825,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20937,
        "fields": {
            "candidate": 1001,
            "state": 20831,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20938,
        "fields": {
            "candidate": 1001,
            "state": 20837,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20939,
        "fields": {
            "candidate": 1001,
            "state": 20843,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20940,
        "fields": {
            "candidate": 1001,
            "state": 20849,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20941,
        "fields": {
            "candidate": 1001,
            "state": 20855,
            "state_multiplier": 0.7
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20942,
        "fields": {
            "candidate": 1001,
            "state": 20861,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20943,
        "fields": {
            "candidate": 1001,
            "state": 20867,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20944,
        "fields": {
            "candidate": 1001,
            "state": 20873,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20945,
        "fields": {
            "candidate": 1001,
            "state": 20879,
            "state_multiplier": 1.2
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20946,
        "fields": {
            "candidate": 1001,
            "state": 20885,
            "state_multiplier": 1.05
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20947,
        "fields": {
            "candidate": 1001,
            "state": 20891,
            "state_multiplier": 1.15
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20948,
        "fields": {
            "candidate": 1001,
            "state": 20897,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20949,
        "fields": {
            "candidate": 1001,
            "state": 20903,
            "state_multiplier": 0.9
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20950,
        "fields": {
            "candidate": 1001,
            "state": 20909,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20951,
        "fields": {
            "candidate": 1001,
            "state": 20915,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20952,
        "fields": {
            "candidate": 1001,
            "state": 20921,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20953,
        "fields": {
            "candidate": 1001,
            "state": 20927,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20954,
        "fields": {
            "candidate": 1002,
            "state": 20807,
            "state_multiplier": 1.1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20955,
        "fields": {
            "candidate": 1002,
            "state": 20813,
            "state_multiplier": 1.1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20956,
        "fields": {
            "candidate": 1002,
            "state": 20819,
            "state_multiplier": 2
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20957,
        "fields": {
            "candidate": 1002,
            "state": 20825,
            "state_multiplier": 1.45
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20958,
        "fields": {
            "candidate": 1002,
            "state": 20831,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20959,
        "fields": {
            "candidate": 1002,
            "state": 20837,
            "state_multiplier": 1.5
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20960,
        "fields": {
            "candidate": 1002,
            "state": 20843,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20961,
        "fields": {
            "candidate": 1002,
            "state": 20849,
            "state_multiplier": 1.16
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20962,
        "fields": {
            "candidate": 1002,
            "state": 20855,
            "state_multiplier": 1.05
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20963,
        "fields": {
            "candidate": 1002,
            "state": 20861,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20964,
        "fields": {
            "candidate": 1002,
            "state": 20867,
            "state_multiplier": 1.3
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20965,
        "fields": {
            "candidate": 1002,
            "state": 20873,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20966,
        "fields": {
            "candidate": 1002,
            "state": 20879,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20967,
        "fields": {
            "candidate": 1002,
            "state": 20885,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20968,
        "fields": {
            "candidate": 1002,
            "state": 20891,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20969,
        "fields": {
            "candidate": 1002,
            "state": 20897,
            "state_multiplier": 1.1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20970,
        "fields": {
            "candidate": 1002,
            "state": 20903,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20971,
        "fields": {
            "candidate": 1002,
            "state": 20909,
            "state_multiplier": 1.2
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20972,
        "fields": {
            "candidate": 1002,
            "state": 20915,
            "state_multiplier": 1
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20973,
        "fields": {
            "candidate": 1002,
            "state": 20921,
            "state_multiplier": 1.2
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20974,
        "fields": {
            "candidate": 1002,
            "state": 20927,
            "state_multiplier": 1.25
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21001,
        "fields": {
            "candidate": 1005,
            "state": 20807,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21002,
        "fields": {
            "candidate": 1005,
            "state": 20813,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21003,
        "fields": {
            "candidate": 1005,
            "state": 20819,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21004,
        "fields": {
            "candidate": 1005,
            "state": 20825,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21005,
        "fields": {
            "candidate": 1005,
            "state": 20831,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21006,
        "fields": {
            "candidate": 1005,
            "state": 20837,
            "state_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21007,
        "fields": {
            "candidate": 1005,
            "state": 20843,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21008,
        "fields": {
            "candidate": 1005,
            "state": 20849,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21009,
        "fields": {
            "candidate": 1005,
            "state": 20855,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21010,
        "fields": {
            "candidate": 1005,
            "state": 20861,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21011,
        "fields": {
            "candidate": 1005,
            "state": 20867,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21012,
        "fields": {
            "candidate": 1005,
            "state": 20873,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21013,
        "fields": {
            "candidate": 1005,
            "state": 20879,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21014,
        "fields": {
            "candidate": 1005,
            "state": 20885,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21015,
        "fields": {
            "candidate": 1005,
            "state": 20891,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21016,
        "fields": {
            "candidate": 1005,
            "state": 20897,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21017,
        "fields": {
            "candidate": 1005,
            "state": 20903,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21018,
        "fields": {
            "candidate": 1005,
            "state": 20909,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21019,
        "fields": {
            "candidate": 1005,
            "state": 20915,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21020,
        "fields": {
            "candidate": 1005,
            "state": 20921,
            "state_multiplier": 0.18
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21021,
        "fields": {
            "candidate": 1005,
            "state": 20927,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21029,
        "fields": {
            "candidate": 1006,
            "state": 20807,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21030,
        "fields": {
            "candidate": 1006,
            "state": 20813,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21031,
        "fields": {
            "candidate": 1006,
            "state": 20819,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21032,
        "fields": {
            "candidate": 1006,
            "state": 20825,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21033,
        "fields": {
            "candidate": 1006,
            "state": 20831,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21034,
        "fields": {
            "candidate": 1006,
            "state": 20837,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21035,
        "fields": {
            "candidate": 1006,
            "state": 20843,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21036,
        "fields": {
            "candidate": 1006,
            "state": 20849,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21037,
        "fields": {
            "candidate": 1006,
            "state": 20855,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21038,
        "fields": {
            "candidate": 1006,
            "state": 20861,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21039,
        "fields": {
            "candidate": 1006,
            "state": 20867,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21040,
        "fields": {
            "candidate": 1006,
            "state": 20873,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21041,
        "fields": {
            "candidate": 1006,
            "state": 20879,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21042,
        "fields": {
            "candidate": 1006,
            "state": 20885,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21043,
        "fields": {
            "candidate": 1006,
            "state": 20891,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21044,
        "fields": {
            "candidate": 1006,
            "state": 20897,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21045,
        "fields": {
            "candidate": 1006,
            "state": 20903,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21046,
        "fields": {
            "candidate": 1006,
            "state": 20909,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21047,
        "fields": {
            "candidate": 1006,
            "state": 20915,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21048,
        "fields": {
            "candidate": 1006,
            "state": 20921,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 21049,
        "fields": {
            "candidate": 1006,
            "state": 20927,
            "state_multiplier": 0.01
        }
    }
];

campaignTrail_temp.answer_score_global_json = [
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3100,
        "fields": {
            "answer": 5246,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3101,
        "fields": {
            "answer": 5247,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.0175
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3131,
        "fields": {
            "answer": 5143,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3132,
        "fields": {
            "answer": 5144,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.0125
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3135,
        "fields": {
            "answer": 5153,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3136,
        "fields": {
            "answer": 5154,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3138,
        "fields": {
            "answer": 5172,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3139,
        "fields": {
            "answer": 5174,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3150,
        "fields": {
            "answer": 5198,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3183,
        "fields": {
            "answer": 5191,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3202,
        "fields": {
            "answer": 5147,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3210,
        "fields": {
            "answer": 5200,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3285,
        "fields": {
            "answer": 5141,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.003
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3291,
        "fields": {
            "answer": 5151,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3316,
        "fields": {
            "answer": 5220,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3317,
        "fields": {
            "answer": 5222,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3320,
        "fields": {
            "answer": 5225,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3324,
        "fields": {
            "answer": 5233,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3327,
        "fields": {
            "answer": 5236,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21071,
        "fields": {
            "answer": 5145,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21094,
        "fields": {
            "answer": 5157,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21103,
        "fields": {
            "answer": 5170,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21142,
        "fields": {
            "answer": 5173,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21187,
        "fields": {
            "answer": 5221,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21196,
        "fields": {
            "answer": 5196,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.0035
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21229,
        "fields": {
            "answer": 5202,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21241,
        "fields": {
            "answer": 5224,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21251,
        "fields": {
            "answer": 5140,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21265,
        "fields": {
            "answer": 21264,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.3
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21275,
        "fields": {
            "answer": 5152,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21277,
        "fields": {
            "answer": 5155,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21278,
        "fields": {
            "answer": 5156,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21280,
        "fields": {
            "answer": 5139,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.0025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21282,
        "fields": {
            "answer": 21122,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21283,
        "fields": {
            "answer": 5146,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21289,
        "fields": {
            "answer": 21130,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21291,
        "fields": {
            "answer": 5262,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.0075
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21294,
        "fields": {
            "answer": 21167,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21297,
        "fields": {
            "answer": 21168,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21300,
        "fields": {
            "answer": 5235,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21303,
        "fields": {
            "answer": 5248,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.004
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21305,
        "fields": {
            "answer": 5197,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21306,
        "fields": {
            "answer": 5176,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21307,
        "fields": {
            "answer": 5190,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21322,
        "fields": {
            "answer": 5201,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": 0.001
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21342,
        "fields": {
            "answer": 5231,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21344,
        "fields": {
            "answer": 5227,
            "candidate": 1002,
            "affected_candidate": 1002,
            "global_multiplier": -0.055
        }
    }
];

campaignTrail_temp.answer_score_issue_json = [
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2653,
        "fields": {
            "answer": 5154,
            "issue": 101,
            "issue_score": -1,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2659,
        "fields": {
            "answer": 5172,
            "issue": 104,
            "issue_score": 1,
            "issue_importance": 0.5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2661,
        "fields": {
            "answer": 5174,
            "issue": 100,
            "issue_score": -1,
            "issue_importance": 0.25
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2819,
        "fields": {
            "answer": 5140,
            "issue": 101,
            "issue_score": 0.5,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2825,
        "fields": {
            "answer": 5141,
            "issue": 101,
            "issue_score": -1,
            "issue_importance": 3
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2882,
        "fields": {
            "answer": 5220,
            "issue": 100,
            "issue_score": -1,
            "issue_importance": 0.5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21069,
        "fields": {
            "answer": 5143,
            "issue": 101,
            "issue_score": 0.5,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21070,
        "fields": {
            "answer": 5144,
            "issue": 101,
            "issue_score": -1,
            "issue_importance": 2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21072,
        "fields": {
            "answer": 5145,
            "issue": 100,
            "issue_score": -0.3,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21125,
        "fields": {
            "answer": 21122,
            "issue": 104,
            "issue_score": -1,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21133,
        "fields": {
            "answer": 21130,
            "issue": 101,
            "issue_score": 1,
            "issue_importance": 0.2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21139,
        "fields": {
            "answer": 5185,
            "issue": 101,
            "issue_score": -1,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21186,
        "fields": {
            "answer": 5220,
            "issue": 103,
            "issue_score": -1,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21198,
        "fields": {
            "answer": 5197,
            "issue": 103,
            "issue_score": -2,
            "issue_importance": 2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21205,
        "fields": {
            "answer": 5191,
            "issue": 102,
            "issue_score": -1,
            "issue_importance": 0.2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21206,
        "fields": {
            "answer": 5189,
            "issue": 100,
            "issue_score": -1,
            "issue_importance": 2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21207,
        "fields": {
            "answer": 5177,
            "issue": 101,
            "issue_score": 0.5,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21270,
        "fields": {
            "answer": 5145,
            "issue": 102,
            "issue_score": -0.4,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21271,
        "fields": {
            "answer": 5151,
            "issue": 102,
            "issue_score": 0.8,
            "issue_importance": 1.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21272,
        "fields": {
            "answer": 5151,
            "issue": 105,
            "issue_score": -1,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21273,
        "fields": {
            "answer": 5152,
            "issue": 102,
            "issue_score": -0.8,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21274,
        "fields": {
            "answer": 5152,
            "issue": 105,
            "issue_score": 0.7,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21276,
        "fields": {
            "answer": 5153,
            "issue": 105,
            "issue_score": -0.6,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21279,
        "fields": {
            "answer": 5157,
            "issue": 102,
            "issue_score": -0.6,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21287,
        "fields": {
            "answer": 5170,
            "issue": 104,
            "issue_score": -2,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21288,
        "fields": {
            "answer": 5184,
            "issue": 101,
            "issue_score": 0,
            "issue_importance": 0.25,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21290,
        "fields": {
            "answer": 5173,
            "issue": "100",
            "issue_score": -0.5,
            "issue_importance": 0.25,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21292,
        "fields": {
            "answer": 5262,
            "issue": "100",
            "issue_score": -1,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21293,
        "fields": {
            "answer": 5262,
            "issue": 102,
            "issue_score": -1,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21295,
        "fields": {
            "answer": 21167,
            "issue": "100",
            "issue_score": -1,
            "issue_importance": 0.75,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21298,
        "fields": {
            "answer": 21168,
            "issue": 102,
            "issue_score": -1,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21299,
        "fields": {
            "answer": 5221,
            "issue": 105,
            "issue_score": -1,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21302,
        "fields": {
            "answer": 5237,
            "issue": "100",
            "issue_score": -0.5,
            "issue_importance": 0.25,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21304,
        "fields": {
            "answer": 5196,
            "issue": 103,
            "issue_score": 2,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21308,
        "fields": {
            "answer": 5190,
            "issue": 104,
            "issue_score": -1,
            "issue_importance": 0.25,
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
        "pk": 21315,
        "fields": {
            "answer": 5200,
            "state": 20813,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21316,
        "fields": {
            "answer": 5200,
            "state": 20831,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21317,
        "fields": {
            "answer": 5200,
            "state": 20843,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21318,
        "fields": {
            "answer": 5200,
            "state": 20849,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21319,
        "fields": {
            "answer": 5200,
            "state": 20861,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21320,
        "fields": {
            "answer": 5200,
            "state": 20873,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21321,
        "fields": {
            "answer": 5200,
            "state": 20927,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21330,
        "fields": {
            "answer": 5201,
            "state": 20909,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21331,
        "fields": {
            "answer": 5201,
            "state": 20915,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21332,
        "fields": {
            "answer": 5201,
            "state": 20921,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21333,
        "fields": {
            "answer": 5201,
            "state": 20927,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21338,
        "fields": {
            "answer": 5202,
            "state": 20837,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21339,
        "fields": {
            "answer": 5202,
            "state": 20855,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21340,
        "fields": {
            "answer": 5202,
            "state": 20867,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21341,
        "fields": {
            "answer": 5202,
            "state": 20819,
            "candidate": 1002,
            "affected_candidate": 1002,
            "state_multiplier": 0.002
        }
    }
];

campaignTrail_temp.answer_feedback_json = [
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2620,
        "fields": {
            "answer": 5139,
            "candidate": 1002,
            "answer_feedback": "You have a tremendous advantage over Spadea in your institutional support, letting you build insurmountable momentum against him, but some of your advisors wish you'd made more of an effort to sway the president."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2621,
        "fields": {
            "answer": 5140,
            "candidate": 1002,
            "answer_feedback": "You stick to your guns and run the sort of campaign that commonsense says should work, but polls show Spadea starting to close the gap. Worrisome."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2622,
        "fields": {
            "answer": 5141,
            "candidate": 1002,
            "answer_feedback": "Bill Stepien is sent to talk to the president, and with your gestures of loyalty is able to sway him. He tells you Spadea's campaign is as good as over."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2624,
        "fields": {
            "answer": 5143,
            "candidate": 1002,
            "answer_feedback": "This decision is decried by some but the math does say that Trump still lost this state in a good year. Add to that people like him a lot less than they did last November."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2625,
        "fields": {
            "answer": 5144,
            "candidate": 1002,
            "answer_feedback": "This approach has it's detractors, but the right is pleased by your obedience to the president. We'll see how this works out."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2626,
        "fields": {
            "answer": 5145,
            "candidate": 1002,
            "answer_feedback": "This is a workable strategy, however you won't be able to keep the conversation off of the president forever."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2627,
        "fields": {
            "answer": 5146,
            "candidate": 1002,
            "answer_feedback": "TikTok. It's called TikTok.\n\nThis strategy is interesting. There's a carefully cultivated rightwing infosphere that can slot you right in, but the kinds of voters you reach here probably won't decide an off year governors election."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2628,
        "fields": {
            "answer": 5147,
            "candidate": 1002,
            "answer_feedback": "You're kidding. This rat scrounged up 40%? Whatever, at least you won."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2632,
        "fields": {
            "answer": 5151,
            "candidate": 1002,
            "answer_feedback": "This is consistent with your stated positions, but this NIMBY approach leaves you open to attacks that your plan will actually intensify the housing crisis."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2633,
        "fields": {
            "answer": 5152,
            "candidate": 1002,
            "answer_feedback": "Anyone watching carefully is gobsmacked as you perform a complete U-Turn from what you've been saying your whole career. Many suburban conservatives are distraught that you're capitulating on this issue, but maybe this wins over independent voters?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2634,
        "fields": {
            "answer": 5153,
            "candidate": 1002,
            "answer_feedback": "This position is well received by suburban homeowners, but you're giving nothing to renters or young people living with their parents. Your plans for the school system are also ripe material for Democratic attack ads."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2635,
        "fields": {
            "answer": 5154,
            "candidate": 1002,
            "answer_feedback": "Jack, I'm gonna—\n\nGod, did you just talk to him on the phone and he asked you to say that?! Why would you... Why??? Christ... Okay, well, don't say something like that again."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2636,
        "fields": {
            "answer": 5155,
            "candidate": 1002,
            "answer_feedback": "These proposals are inoffensive, but maybe that's a good thing."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2637,
        "fields": {
            "answer": 5156,
            "candidate": 1002,
            "answer_feedback": "So-... I don't-... uh... You're really going for this whole Trump thing huh?\n\nWell, this might sound good in your head, but you're inviting an association that will probably not go over as well with most voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2638,
        "fields": {
            "answer": 5157,
            "candidate": 1002,
            "answer_feedback": "You've successfully turned this into an opportunity to go on a tirade about offshore wind and renewable energy. I'll let you decide whether you think that's helpful."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2651,
        "fields": {
            "answer": 5170,
            "candidate": 1002,
            "answer_feedback": "This might not be that different from the standard Republican plank in substance, but you're taking a very hard line with your rhetoric... Maybe best to stick with a more policy focused answer, you sound like Jesse Watters here."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2652,
        "fields": {
            "answer": 5171,
            "candidate": 1002,
            "answer_feedback": "You're probably right that silence will do you some favors here, though this doesn't excite any culture warriors."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2653,
        "fields": {
            "answer": 5172,
            "candidate": 1002,
            "answer_feedback": "This isn't the kind of thing that will sway Democrats or energize Republicans to vote for you, but showing that you're an independent thinker could help with the undecided fence sitter types."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2654,
        "fields": {
            "answer": 5173,
            "candidate": 1002,
            "answer_feedback": "Sherrill doesn't exactly lack credibility on law and order, but this is still the expected angle for a Republican."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2655,
        "fields": {
            "answer": 5174,
            "candidate": 1002,
            "answer_feedback": "The endorsement is the main story, but of those listening closer most find this tangent bizarre."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2657,
        "fields": {
            "answer": 5176,
            "candidate": 1002,
            "answer_feedback": "You try to spin this into a huge issue in the race, and you get your wish. Sherrill is able to diffuse your attacks and the egg ends up on your face. Voters view this as a dirty tactic."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2658,
        "fields": {
            "answer": 5177,
            "candidate": 1002,
            "answer_feedback": "Alright."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2665,
        "fields": {
            "answer": 5184,
            "candidate": 1002,
            "answer_feedback": "Well, the real risk is his people staying home, but you're right that his rambling probably won't decide the race."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2666,
        "fields": {
            "answer": 5185,
            "candidate": 1002,
            "answer_feedback": "This is a double edged sword, you're bringing back on some of the more right wing populist voters but feeding Democrats ample material to tie you to the president."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2669,
        "fields": {
            "answer": 5189,
            "candidate": 1002,
            "answer_feedback": "This is a standard conservative position."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2670,
        "fields": {
            "answer": 5191,
            "candidate": 1002,
            "answer_feedback": "The idea that you would be a sort of \"Trump whisperer\" who could get carveouts for your state is an interesting pitch."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2674,
        "fields": {
            "answer": 5196,
            "candidate": 1002,
            "answer_feedback": "This is a bit loose with the facts, but people are willing to look over this to fawn over the idea of a Republican who is or can be convinced to be socially forward thinking."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2675,
        "fields": {
            "answer": 5197,
            "candidate": 1002,
            "answer_feedback": "This comment receives a wide range of denunciations, and even some Republicans in vulnerable seats issue uncomfortable rejections of your statement. Not a winning message in New Jersey, Jack."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2676,
        "fields": {
            "answer": 5198,
            "candidate": 1002,
            "answer_feedback": "This pleases the usual conservative suburban parent types, but obviously this isn't well received by socially liberal voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2678,
        "fields": {
            "answer": 5200,
            "candidate": 1002,
            "answer_feedback": "These voters will be instrumental to whoever wins this fall."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2679,
        "fields": {
            "answer": 5201,
            "candidate": 1002,
            "answer_feedback": "Some question the wisdom of using this time to campaign in a county like Ocean that will already be voting for you by wide margins come November."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2684,
        "fields": {
            "answer": 5227,
            "candidate": 1002,
            "answer_feedback": "All you can do is hope"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2692,
        "fields": {
            "answer": 5246,
            "candidate": 1002,
            "answer_feedback": "Sherrill tries to direct the conversation to Trump a few times but relents after she realizes you won't bite. Besides that you put up a fine performance leading to a slight tick in the polls."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2693,
        "fields": {
            "answer": 5247,
            "candidate": 1002,
            "answer_feedback": "Well, this was a mess. Sherrill kept her composure, causing your attacks to fall flat and cementing the perception in the minds of voters that she's more moderate than you."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2694,
        "fields": {
            "answer": 5248,
            "candidate": 1002,
            "answer_feedback": "Just as expected the conversation arrives at the topic of Donald Trump, but at the end of the day this is a conversation you're always going to lose in New Jersey. Still, you could have done worse."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2711,
        "fields": {
            "answer": 5220,
            "candidate": 1002,
            "answer_feedback": "Some conservative parents rights groups like this answer, but New Jersey is a liberal state where these kinds of culture war issues probably hurt you."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2712,
        "fields": {
            "answer": 5221,
            "candidate": 1002,
            "answer_feedback": "The devil in the details here is that you intend to gut funding for lower income urban districts, but some suburban voters like this idea."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2714,
        "fields": {
            "answer": 5224,
            "candidate": 1002,
            "answer_feedback": "Your public denunciation takes oxygen out of some Democratic attacks, but this incident will hurt regardless."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2715,
        "fields": {
            "answer": 5225,
            "candidate": 1002,
            "answer_feedback": "Most people agree that these comments are unacceptable, you do yourself no favors in standing by them."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2717,
        "fields": {
            "answer": 5233,
            "candidate": 1002,
            "answer_feedback": "You go for it and get a couple laughs, lightening the mood on the stage. Undeterred, Mikie Sherrill rips into your involvement with Galen Publishing and how you pushed opioids. The mood is soured but hopefully you blunted some of the attack."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2718,
        "fields": {
            "answer": 5235,
            "candidate": 1002,
            "answer_feedback": "Not too much of substance, but this is an angle that is tricky to argue against."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2719,
        "fields": {
            "answer": 5236,
            "candidate": 1002,
            "answer_feedback": "Wind power is very polarized in New Jersey, which makes it probably a losing argument statewide to be on the conservative side of the issue."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21123,
        "fields": {
            "answer": 21122,
            "candidate": 1002,
            "answer_feedback": "No harm no foul."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21131,
        "fields": {
            "answer": 21130,
            "candidate": 1002,
            "answer_feedback": "The type of people you think you're targeting with this really don't see much difference between you and Spadea."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21169,
        "fields": {
            "answer": 5262,
            "candidate": 1002,
            "answer_feedback": "This is your bread and butter."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21170,
        "fields": {
            "answer": 21167,
            "candidate": 1002,
            "answer_feedback": "Pundits notice a bit of a populist undercurrent at the end here."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21171,
        "fields": {
            "answer": 21168,
            "candidate": 1002,
            "answer_feedback": "Your line on targeting abusive practices in commerce specifically raise eyebrows, both those of big business and curious voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21188,
        "fields": {
            "answer": 5222,
            "candidate": 1002,
            "answer_feedback": "This is a reasoned approach that moderate voters don't hate, but some suburbanites dislike the idea of bringing kids from surrounding localities to their schools."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21201,
        "fields": {
            "answer": 5190,
            "candidate": 1002,
            "answer_feedback": "Was the comment about \"non-citizen fraud\" really necessary?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21228,
        "fields": {
            "answer": 5202,
            "candidate": 1002,
            "answer_feedback": "It's hostile territory, and you can tell most of the people there don't like you, but the spectacle it creates gets picked up by the news and adds a bit of momentum to your campaign."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21233,
        "fields": {
            "answer": 5231,
            "candidate": 1002,
            "answer_feedback": "You try to control the conversation, but Sherrill rehearsed an attack for tonight. Seemingly out of nowhere she brings up your involvement with Galen Publishing, and the night devolves quickly into hostilities. Polls show that maneuver ended up making her the night's winner."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21234,
        "fields": {
            "answer": 5232,
            "candidate": 1002,
            "answer_feedback": "Mikie had about the same idea, and the two of you end up getting into a shouting match on stage that leaves neither of you the winner."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21235,
        "fields": {
            "answer": 5237,
            "candidate": 1002,
            "answer_feedback": "This line is kind of played already in the electorates visualization of a generic Republican, don't expect this to move the needle much."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21266,
        "fields": {
            "answer": 21264,
            "candidate": 1002,
            "answer_feedback": "@realDonaldTrump Bill Spadea is a patriot and good friend of mine, nothing like \"Nasty\" Jack, a RINO who has been incredibly rude to his president showing NO LOYALTY. I urge all Republicans to vote for BILL SPADEA in the primary election on JUNE 10TH!!! Thank you for your attention to this matter!\n\nYou throw your phone at the wall."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21267,
        "fields": {
            "answer": 21263,
            "candidate": 1002,
            "answer_feedback": "Looks like you were right. With the president's endorsement you secure over 2/3 of the vote, putting Spadea's campaign in the grave."
        }
    }
];


//#startcode
// CYOA Variables
var primary = 0;

campaignTrail_temp.cyoa = true;

let _questionIdxByPk = null;

function _rebuildQuestionIdxMap() {
  _questionIdxByPk = new Map();
  const arr = campaignTrail_temp.questions_json;
  for (let i = 0; i < arr.length; i++) {
    _questionIdxByPk.set(Number(arr[i].pk), i);
  }
}

function getQuestionIndexFromPk(pk) {
  const n = Number(pk);
  if (!_questionIdxByPk) _rebuildQuestionIdxMap();

  let idx = _questionIdxByPk.get(n);

  if (idx == null || campaignTrail_temp.questions_json[idx]?.pk !== n) {
    _rebuildQuestionIdxMap();
    idx = _questionIdxByPk.get(n);
  }
  return idx ?? -1;
}

function getJumpIndexFromPk(pk) {
  const idx = getQuestionIndexFromPk(pk);
  return idx >= 0 ? idx - 1 : -1;
}

function getQuestionNumberFromPk(pk) {
  return getJumpIndexFromPk(pk);
}

function questionSwapper(pk1, pk2) {
    const questionData = campaignTrail_temp.questions_json;

    const index1 = getQuestionIndexFromPk(pk1);
    const index2 = getQuestionIndexFromPk(pk2);

    if (index1 === -1 || index2 === -1) {
        console.warn(`questionSwapper: Could not find question(s) with pk ${pk1} and/or ${pk2}`);
        return false;
    }

    [questionData[index1], questionData[index2]] = [questionData[index2], questionData[index1]];

    _rebuildQuestionIdxMap();

    return true;
}

function answerSwapper(pk1, pk2, takeEffects = true) {
    const answerData = campaignTrail_temp.answers_json;

    const index1 = answerData.findIndex(item => Number(item.pk) === Number(pk1));
    const index2 = answerData.findIndex(item => Number(item.pk) === Number(pk2));

    if (index1 === -1 || index2 === -1) return;

    const tempQuestion = answerData[index1].fields.question;
    answerData[index1].fields.question = answerData[index2].fields.question;
    answerData[index2].fields.question = tempQuestion;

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

cyoAdventure = function (a) {
    const ans = campaignTrail_temp.player_answers[campaignTrail_temp.player_answers.length - 1];
    e.noCounter = campaignTrail_temp.player_answers.length;
    
	if (ans == 5141) {
        questionSwapper(21262, 21261);
    }
    if (ans == 5139) {
        questionSwapper(21262, 1044);
    }
	//Learnt this from 92 MLK, thanks :D
	if (ans == 21264) {
		primary -= 1;
        campaignTrail_temp.question_number = 18;
		campaignTrail_temp.candidate_json[1]["fields"].first_name = "Bill";
        campaignTrail_temp.candidate_json[1]["fields"].last_name = "Spadea";
    }
}

// [JETS_ENDINGS_START]
campaignTrail_temp.multiple_endings = true;

const _tctEndingDefs = [
    {
        "id": 1783175590879,
        "variable": 1,
        "operator": "<",
        "amount": 30,
        "endingTitle": "",
        "endingSubtitle": "",
        "endingText": "<div style=\"\n    width: 100%;\n    height: 541.5px;\n    background: #fff;\n    top: 54px;\n    position: absolute;\n\" class=\"cEnd\"><h1 style=\"\n    font-family: Calibri;\n    font-weight: 500;\n    font-size: 13px;\n\">Approved for Release: 2045/01/22 C03325831 </h1><h1 style=\"\n    font-family: Calibri;\n    font-weight: 500;\n    font-size: 13px;\n    position: relative;\n    top: 37em;\n\">Approved for Release: 2045/01/22 C03325831 </h1><h3 style=\"\n    font-family: Calibri;\n    font-weight: 100;\n    font-size: 16px;\n    text-align: left;\n    margin-left: 5em;\n    position: relative;\n    bottom: 2.3em;\n    margin-right: 5em;\n    white-space: pre-wrap;\n    line-height: 1.3em;\n    border-bottom: solid 1px;\n    height: 132px;\n\">SECRET/NOFORN\n\nTRANSCRIPT EXCERPT: ABIGAIL SPANBERGER AND MIKIE SHERRILL\nDATE OF INTERCEPT: 19 June 2025 \nSOURCE: ██████████████████████████████ (b)(3)\nLOCATION: DOMESTIC TRANSIT CHANNELS REF-████████ (b)(3) \n\n\n</h3><h3 style=\"\n    font-family: Calibri;\n    font-weight: 100;\n    font-size: 14px;\n    text-align: left;\n    margin-left: 6em;\n    position: relative;\n    bottom: 2.5em;\n    white-space: pre-wrap;\n    line-height: 1em;\n\"> Sherrill: And your people, they'll settle this?\n\n Spanberger: Right.\n\n Sherrill: Sorry, I don't understand. I know you have the intelligence connections it's just—\n\n Spanberger: It's a complicated process.\n\n Sherrill: I was under the impression the voting machines weren't hack-able?\n\n Spanberger: They aren't.\n\n Sherrill: Right, so how does it...\n\n Spanberger: They don't tamper with the machines. That's not how it works.\n\n Sherrill: Well can we go over it? Because really it makes me anxious that I don't understand.\n\n Spanberger: Well, we don't so much as hack the machines, rather we hack the mind using it. There's this technique called the \"console\" where we\n                        ███████████████████████████ (b)(1)\n</h3></div>",
        "endingImage": "",
        "endingHideImage": true,
        "endingSlidesJson": "[\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 30,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"\\n    width: 100%;\\n    height: 541.5px;\\n    background: #fff;\\n    top: 54px;\\n    position: absolute;\\n\\\" class=\\\"cEnd\\\"><h1 style=\\\"\\n    font-family: Calibri;\\n    font-weight: 500;\\n    font-size: 13px;\\n\\\">Approved for Release: 2045/01/22 C03325831 </h1><h1 style=\\\"\\n    font-family: Calibri;\\n    font-weight: 500;\\n    font-size: 13px;\\n    position: relative;\\n    top: 37em;\\n\\\">Approved for Release: 2045/01/22 C03325831 </h1><h3 style=\\\"\\n    font-family: Calibri;\\n    font-weight: 100;\\n    font-size: 16px;\\n    text-align: left;\\n    margin-left: 5em;\\n    position: relative;\\n    bottom: 2.3em;\\n    margin-right: 5em;\\n    white-space: pre-wrap;\\n    line-height: 1.3em;\\n    border-bottom: solid 1px;\\n    height: 132px;\\n\\\">SECRET/NOFORN\\n\\nTRANSCRIPT EXCERPT: ABIGAIL SPANBERGER AND MIKIE SHERRILL\\nDATE OF INTERCEPT: 19 June 2025 \\nSOURCE: ██████████████████████████████ (b)(3)\\nLOCATION: DOMESTIC TRANSIT CHANNELS REF-████████ (b)(3) \\n\\n\\n</h3><h3 style=\\\"\\n    font-family: Calibri;\\n    font-weight: 100;\\n    font-size: 14px;\\n    text-align: left;\\n    margin-left: 6em;\\n    position: relative;\\n    bottom: 2.5em;\\n    white-space: pre-wrap;\\n    line-height: 1em;\\n\\\"> Sherrill: And your people, they'll settle this?\\n\\n Spanberger: Right.\\n\\n Sherrill: Sorry, I don't understand. I know you have the intelligence connections it's just—\\n\\n Spanberger: It's a complicated process.\\n\\n Sherrill: I was under the impression the voting machines weren't hack-able?\\n\\n Spanberger: They aren't.\\n\\n Sherrill: Right, so how does it...\\n\\n Spanberger: They don't tamper with the machines. That's not how it works.\\n\\n Sherrill: Well can we go over it? Because really it makes me anxious that I don't understand.\\n\\n Spanberger: Well, we don't so much as hack the machines, rather we hack the mind using it. There's this technique called the \\\"console\\\" where we\\n                        ███████████████████████████ (b)(1)\\n</h3></div>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<=\",\n    \"amount\": 45,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;    margin-bottom: -0.5em;\\\">Sorry! You have lost the 2025 New Jersey Gubernatorial Election.</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"color: #fff;font-weight: normal;font-size: 15px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;margin-top: 1em;white-space: pre-wrap;\\\">This result was expected, but it still stings. Your opponent Mikie Sherrill surpassed expectations and defeated you by double digit margins. The reporters on the air rub it in, talking about voters resounding rejection of your campaign.\\n\\nCountless Republicans will posit their own theories and autopsies of your ill fated campaign, but maybe the truth is that someone like you just can't be governor of New Jersey.\\n\\nMaybe it's easier to tell yourself that.\\n\\nShould you choose you likely still have a future in politics. Maybe some day you will run again, and this small slice of America will offer you another shot you probably don't deserve.\\n</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/ijkusdijusdiju.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<=\",\n    \"amount\": 49.65,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;    margin-bottom: -0.5em;\\\">Sorry! You have lost the 2025 New Jersey Gubernatorial Election.</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"color: #fff;font-weight: normal;font-size: 15px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;margin-top: 1em;white-space: pre-wrap;\\\">This was the expected result from the beginning. This bid was always going to be a longshot, and maybe you got your hopes up a little too high.\\n\\nCountless Republicans will posit their own theories and autopsies of your ill fated campaign, but maybe the truth is that someone like you just can't be governor of New Jersey.\\n\\nMaybe it's easier to tell yourself that.\\n\\nShould you choose you definitely still have a future in politics. Maybe some day you will run again, and this small slice of America will offer you another shot.\\n\\nBetter luck next time.\\n</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/ijkusdijusdiju.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 66,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"\\n    width: 100%;\\n    height: 541.5px;\\n    top: 54px;\\n    position: absolute;\\n    background-image: url(https://file.garden/agX089whTUPrNnBb/fdsjiudijofopi.png);\\n\\\" class=\\\"cEnd\\\"><h1 style=\\\"\\n    color: #fff;\\n    font-family: math;\\n    font-size: 64px;\\n    margin-top: 0;\\n    text-shadow: 0px 2px 5px #ff0000;\\n\\\">Imperator</h1><h1 style=\\\"\\n    color: #fff;\\n    font-family: math;\\n    font-size: 20px;\\n    margin: 5em;\\n    line-height: 0.9em;\\n    margin-top: -2em;\\n    white-space: pre-wrap;\\n    text-shadow: 0px 2px 5px #ff0000;\\n    font-weight: 100;\\n    background: #0000002e;\\n    border-radius: 45px;\\n    filter: drop-shadow(0px 0px 10px #000);\\n\\\">The coronation ceremony has commenced.\\n\\nThese halls which once hosted the seat of a durable and mighty republican government now host leaders from all segments of society come to pledge loyalty to a king.\\n\\nHis conquest over that form of government which seemed so sturdy has empowered him in perpetuity over all those occupants and holders within his domain.\\n\\nEmperor Ciattarelli, who now rules over the whole territory of Nova Caesarea, is not content to let be that form of government that subjugates and makes servile men selected by God to citizens. \\n\\nSwathes of Jacobins fled over the river Hudson before the crown could be placed on his head. This will not stand, and at this very moment he gathers his armies in preparation to destroy the false throne of democratic government sat on the Potomac.\\n\\nHis shadow lingers across the broader realm, and it is only a matter of time before he steps forward into the light to claim what is his right by birth.\\n</h1></div>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<=\",\n    \"amount\": 49.6,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;margin-top: 1em;white-space: pre-wrap;\\\">\\\"The Associated Press has called this race for Mikie Sherrill.\\\"\\n\\nYou sit in your chair watching the news. \\\"Fucking amateur\\\" you mutter to nobody, your teeth gritting. The people on TV start droning on about this blowout result, how all these trends explain the Republican loss, that this is a fundamental reversion.\\n\\nBullshit. The only thing this shows is that a gubernatorial race isn't the time for rookie hour. You know that had you been at the helm, had Donald Trump not waltzed in at the last minute and fucked you over, that they wouldn't be saying any of this.\\n\\nDonald Trump. That fucker.\\n\\nYou open Twitter on your phone and begin to type...\\n</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/dsjiosdiju.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 49.75,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"color: #fff;position: relative;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;font-size: 24px;margin-bottom: -0.75em;\\\">Congratulations! You have won the 2025 New Jersey Gubernatorial Election!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"color: #fff;font-weight: normal;font-size: 15px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 10em;padding-right: 11em;position: relative;z-index: 1;margin-top: 1em;white-space: pre-wrap;\\\">Unbelievable.\\n\\nThat's the only way they could describe it. Swimming against every current you've managed a shock upset against Mikie Sherrill. While Democrats routed Republicans almost everywhere else tonight, you alone stand above the fray.\\n\\nThe contest to contextualize your victory from every angle began as soon as the race was called. Was your win a sign of the MAGA coalition's endurance? a tactful campaign that kept the president at arms length? an accident of fate?\\n\\nWhatever the case, after 10 years of trying, it looks like you will be governor of New Jersey. You still have to work with a Democratic legislature, and there's lots of compromise ahead if you want to get anything done.\\n\\nGood luck. \\n</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/iujsdoihusdoiuhj.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 49.65,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;    margin-bottom: -0.5em;\\\">What?! The 2025 New Jersey Gubernatorial Election is too close to call!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"color: #fff;font-weight: normal;font-size: 18px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;margin-top: 1em;white-space: pre-wrap;\\\" class=\\\"cEnd\\\">What, what, what?!\\n\\nWhile some expected this race would be close, they didn't mean the margin would be this slim!\\n\\nI hope you can afford expensive lawyers, because this one is definitely going to the courts.\\n\\nMaybe Donald Trump can bail you out? Probably not.\\n\\nYou feel a migraine coming on. This is gonna be a long one\\n</h3>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"not_has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 49.6,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"\\n    left: 15%;\\n    top: 0.475em;\\n    position: relative;\\n    width: 70%;\\n    background: #fff;\\n    height: 25em;\\n    overflow-y: clip;\\n\\\" class=\\\"cEnd\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/ispujdipujosd.png\\\" style=\\\"\\n    width: 28%;\\n\\\"><h1 style=\\\"\\n    color: rgb(18,18,18);\\n    font-family: 'Cheltenham';\\n    font-weight: 1000;\\n    font-style: italic;\\n    top: -0.75em;\\n    position: relative;\\n    font-size: 31px;\\n    width: 13em;\\n    left: 4.25em;\\n    text-align: center;\\n\\\">New Jersey Takes Center Stage in Election Crisis</h1><h1 style=\\\"\\n    color: rgb(54,54,54);\\n    font-family: 'Cheltenham';\\n    font-weight: 100;\\n    top: -2.5em;\\n    position: relative;\\n    font-size: 17px;\\n    width: 23em;\\n    left: 5em;\\n    text-align: left;\\n    padding: 0px 52px 16px 60px;\\n    border-bottom: 1px solid rgb(54, 54, 54);\\n\\\">The involvement of federal law enforcement in state elections has divided Americans, the Garden State is the main battlefield.</h1><img src=\\\"https://file.garden/agX089whTUPrNnBb/jisdjsgdpioj%5B.png\\\" style=\\\"\\n    width: 75%;\\n    position: relative;\\n    top: -3em;\\n\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 0,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"\\n    left: 15%;\\n    top: 0.475em;\\n    position: relative;\\n    width: 70%;\\n    background: #fff;\\n    height: 25em;\\n    overflow-y: clip;\\n\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/ispujdipujosd.png\\\" style=\\\"\\n    width: 28%;\\n\\\"><h1 style=\\\"\\n    color: rgb(18,18,18);\\n    font-family: 'Cheltenham';\\n    font-weight: 1000;\\n    font-style: italic;\\n    top: -0.75em;\\n    position: relative;\\n    font-size: 31px;\\n    width: 13em;\\n    left: 4.25em;\\n    text-align: left;\\n\\\">Trump is Repeating a Familiar Mistake in the Texas Senate Race</h1><h1 style=\\\"\\n    color: rgb(54,54,54);\\n    font-family: 'Cheltenham';\\n    font-weight: 100;\\n    top: -2.5em;\\n    position: relative;\\n    font-size: 17px;\\n    width: 23em;\\n    left: 5em;\\n    text-align: left;\\n    padding: 0px 64px 16px 50px;\\n    border-bottom: 1px solid rgb(54, 54, 54);\\n\\\">Senate Republicans have expressed anxiety that the president selecting candidates based on personal preference despite electability issues could cost them their majority.</h1><img src=\\\"https://file.garden/agX089whTUPrNnBb/sdjuiuijsdfg.png\\\" style=\\\"\\n    width: 75%;\\n    position: relative;\\n    top: -3em;\\n\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"21264\",\n    \"answerConditionAnswers\": \"21264\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"\\n    left: 15%;\\n    top: 0.475em;\\n    position: relative;\\n    width: 70%;\\n    background: #fff;\\n    height: 25em;\\n    overflow-y: clip;\\n\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/ispujdipujosd.png\\\" style=\\\"\\n    width: 28%;\\n\\\"><h1 style=\\\"\\n    color: rgb(18,18,18);\\n    font-family: 'Cheltenham';\\n    font-weight: 1000;\\n    font-style: italic;\\n    top: -0.75em;\\n    position: relative;\\n    font-size: 31px;\\n    width: 13em;\\n    left: 4.25em;\\n    text-align: center;\\n\\\">Meet the New Democratic Party</h1><h1 style=\\\"\\n    color: rgb(54,54,54);\\n    font-family: 'Cheltenham';\\n    font-weight: 100;\\n    top: -2.5em;\\n    position: relative;\\n    font-size: 17px;\\n    width: 23em;\\n    left: 5em;\\n    text-align: left;\\n    padding: 0px 52px 16px 60px;\\n    border-bottom: 1px solid rgb(54, 54, 54);\\n\\\">Buoyed by the failures of moderate incumbent Democrats, Democratic Socialist candidates have rode discontent to primary wins across the nation.</h1><img src=\\\"https://file.garden/agX089whTUPrNnBb/uijgsdjuiosdg.png\\\" style=\\\"\\n    width: 75%;\\n    position: relative;\\n    top: -3em;\\n\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"\\n    left: 15%;\\n    top: 0.475em;\\n    position: relative;\\n    width: 70%;\\n    background: #fff;\\n    height: 25em;\\n    overflow-y: clip;\\n\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/ispujdipujosd.png\\\" style=\\\"\\n    width: 28%;\\n\\\"><h1 style=\\\"\\n    color: rgb(18,18,18);\\n    font-family: 'Cheltenham';\\n    font-weight: 1000;\\n    font-style: italic;\\n    top: -0.75em;\\n    position: relative;\\n    font-size: 31px;\\n    width: 13em;\\n    left: 4.25em;\\n    text-align: center;\\n\\\">The End of Donald Trump</h1><h1 style=\\\"\\n    color: rgb(54,54,54);\\n    font-family: 'Cheltenham';\\n    font-weight: 100;\\n    top: -2.5em;\\n    position: relative;\\n    font-size: 17px;\\n    width: 23em;\\n    left: 5em;\\n    text-align: left;\\n    padding: 0px 52px 16px 60px;\\n    border-bottom: 1px solid rgb(54, 54, 54);\\n\\\">The 2026 midterms delivered a Democratic majority despite attempts at election interference, now Donald Trump and his allies are in the fight for their political life.</h1><img src=\\\"https://file.garden/agX089whTUPrNnBb/jiodspjiosdpjio.png\\\" style=\\\"\\n    width: 75%;\\n    position: relative;\\n    top: -3em;\\n\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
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

const _tctOpMap = {
    ">": (a, b) => a > b,
    ">=": (a, b) => a >= b,
    "==": (a, b) => a == b,
    "<=": (a, b) => a <= b,
    "<": (a, b) => a < b,
    "!=": (a, b) => a != b
};

const _tctGetEndingImageEl = () => {
    const imageContainer = document.querySelector(".person_image");
    if (!imageContainer) return null;
    if (imageContainer.tagName && imageContainer.tagName.toLowerCase() === "img") {
        return imageContainer;
    }
    return imageContainer.querySelector("img");
};

const _tctReadVariable = (name) => {
    if (!name || typeof name !== "string") return undefined;
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) return undefined;
    try {
        return eval("(typeof " + name + " !== 'undefined') ? " + name + " : undefined;");
    } catch (_err) {
        return undefined;
    }
};

const _tctParseConditionValue = (value) => {
    if (value == null || value === "") return "";
    const n = Number(value);
    if (!Number.isNaN(n)) return n;
    return value;
};

const _tctCheckOutcomeCondition = (entry, finalOutcome) => {
    const cond = String(entry?.outcomeCondition || "ignore");
    if (cond === "ignore") return true;
    return cond === String(finalOutcome || "");
};

const _tctMatchesPrimaryCondition = (entry, quickstats, finalOutcome) => {
    if (!_tctCheckOutcomeCondition(entry, finalOutcome)) return false;

    const cond = String(entry?.outcomeCondition || "ignore");
    if (cond !== "ignore") {
        // explicit outcome match bypasses stat threshold checks
        return true;
    }

    const opFn = _tctOpMap[entry?.operator] || _tctOpMap[">"];
    const left = quickstats?.[Number(entry?.variable) || 0];
    const right = Number(entry?.amount) || 0;
    return opFn(left, right);
};

const _tctCheckExtraConditions = (entry, playerAnswers) => {
    // check variable conditions
    if (Array.isArray(entry.variableConditions) && entry.variableConditions.length > 0) {
        const operator = entry.variableConditionOperator || "AND";
        const results = entry.variableConditions.map((cond) => {
            const left = _tctReadVariable(cond.variable);
            const right = _tctParseConditionValue(cond.value);
            const opFn = _tctOpMap[cond.comparator] || _tctOpMap["=="];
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

const applyEndingImage = (slide) => {
    const imageEl = _tctGetEndingImageEl();
    if (!imageEl || !slide) return;

    if (slide.image === false) {
        imageEl.style.display = "none";
        imageEl.removeAttribute("src");
        return;
    }

    if (!imageEl.dataset.endingStyled) {
        const e = campaignTrail_temp;
        const theme = e._endingTheme || {};
        const border = theme.accentColor || "#11299e";
        Object.assign(imageEl.style, {
            objectFit: "cover"
        });
        imageEl.dataset.endingStyled = "1";
    } else {
        imageEl.style.display = "block";
        const e = campaignTrail_temp;
        const theme = e._endingTheme || {};
    }

    if (slide.image && imageEl.getAttribute("src") !== slide.image) {
        imageEl.src = slide.image;
    }
};

const applyEndingButtons = () => {
    const e = campaignTrail_temp;
    const theme = e._endingTheme || {};
    const imageEl = _tctGetEndingImageEl();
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
        buttonsHtml += '<button onclick="endingConstructor(-1)" class="backendbtn"><svg viewBox="0 0 48 48" style="width: 150%;position: relative;right: 25%;height: 100%;opacity: 0.5;pointer-events: none;">  <path d="M27.2,24,16.6,34.6a1.9,1.9,0,0,0,.2,3,2.1,2.1,0,0,0,2.7-.2l11.9-12a1.9,1.9,0,0,0,0-2.8l-11.9-12a2.1,2.1,0,0,0-2.7-.2,1.9,1.9,0,0,0-.2,3Z" fill="white" transform="matrix(-1, 0, 0, 1, 48, 0)"></path></svg></button>';
    }
    if (e.page < e.endingSlides.length - 1) {
        buttonsHtml += '<button onclick="endingConstructor(1)" class="fwdendbtn"><svg style="width: 150%;position: relative;right: 25%;height: 100%;opacity: 0.5;pointer-events: none;" viewBox="0 0 48 48">  <path d="M27.2,24,16.6,34.6a1.9,1.9,0,0,0,.2,3,2.1,2.1,0,0,0,2.7-.2l11.9-12a1.9,1.9,0,0,0,0-2.8l-11.9-12a2.1,2.1,0,0,0-2.7-.2,1.9,1.9,0,0,0-.2,3Z" fill="white" style=""></path></svg></button>';
    }

    if (btnContainer.innerHTML !== buttonsHtml) {
        btnContainer.innerHTML = buttonsHtml;
    }
};

const syncEndingSlideDom = () => {
    const e = campaignTrail_temp;
    const slide = e.endingSlides?.[e.page];
    if (!slide) return;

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

const _tctBuildSlides = (entry, quickstats, finalOutcome) => {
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
                        return _tctMatchesPrimaryCondition(slide, quickstats, finalOutcome)
                            && _tctCheckExtraConditions(slide, playerAnswers);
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

const _tctConstructSlide = (direction = 1) => {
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
    desc.innerHTML = _tctConstructSlide(direction);
    syncEndingSlideDomDeferred();
};

endingPicker = (out, totv, aa, quickstats) => {
    const playerAnswers = campaignTrail_temp?.player_answers || [];
    for (const entry of _tctEndingDefs) {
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
                    return _tctMatchesPrimaryCondition(slide, quickstats, out)
                        && _tctCheckExtraConditions(slide, playerAnswers);
                });

                if (validMain) isMatch = true;
            } else {
                // legacy format without json slides
                if (_tctMatchesPrimaryCondition(entry, quickstats, out) && _tctCheckExtraConditions(entry, playerAnswers)) {
                    isMatch = true;
                }
            }
        } catch(e) {
            // legacy format without json slides
            if (_tctMatchesPrimaryCondition(entry, quickstats, out) && _tctCheckExtraConditions(entry, playerAnswers)) {
                isMatch = true;
            }
        }

        if (isMatch) {
            const e = campaignTrail_temp;
            e.multiple_endings = true;
            e.page = -1;
            e._endingTheme = {
                accentColor: entry?.endingAccentColor || "#11299e",
                backgroundColor: entry?.endingBackgroundColor || "#ffffff",
                textColor: entry?.endingTextColor || "#000000"
            };
            e.endingSlides = _tctBuildSlides(entry, quickstats, out);
            e._endingAudioPlayedKey = (typeof window !== "undefined" && window.__tctLastEndingAudioKey) || "";

            const html = _tctConstructSlide(1);
            syncEndingSlideDomDeferred();
            return html;
        }
    }

    return "";
};

// [JETS_ENDINGS_END]

//#startcode
campaignTrail_temp.candidate_image_url = 'https://file.garden/agX089whTUPrNnBb/qpsqlpdx.png';
campaignTrail_temp.running_mate_image_url = 'https://file.garden/agX089whTUPrNnBb/ujispdgpujise.png';
campaignTrail_temp.candidate_last_name = 'Ciattarelli';
campaignTrail_temp.running_mate_last_name = '';
campaignTrail_temp.running_mate_state_id = '1045';
//#endcode

campaignTrail_temp.jet_data = [{
    "nicknames": {
        "1001": "Mikie Sherill",
        "1002": "Jack Ciattarelli",
        "1005": "Socialists",
        "1006": "Libertarians"
    },
    "banner_data": {
        "canName": "",
        "canImage": "",
        "runName": "",
        "runImage": ""
    },
    "mapping_data": {
        "electionPk": "20",
        "mapSvg": "",
        "x": 1000,
        "y": 735,
        "dx": -500,
        "dy": -75,
        "lastImportWarnings": []
    },
    "bunnyhop_enabled": false,
    "bunnyhop_pools": [],
    "mapping_enabled": true,
    "banner_enabled": false,
    "endings_enabled": true,
    "ending_data": {
        "1783175590879": {
            "id": 1783175590879,
            "variable": 0,
            "operator": "!=",
            "amount": -1,
            "endingTitle": "",
            "endingSubtitle": "",
            "endingHideImage": false,
            "endingImage": "",
            "endingText": "Bill Spadea loses!",
            "endingSlidesJson": "[\n  {\n    \"variable\": 0,\n    \"operator\": \"!=\",\n    \"amount\": -1,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"Bill Spadea loses!\",\n    \"image\": \"\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [\n      {\n        \"variable\": \"primary\",\n        \"comparator\": \"==\",\n        \"value\": -1\n      }\n    ],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
            "audioTitle": "",
            "audioArtist": "",
            "audioCover": "",
            "audioUrl": "",
            "endingAccentColor": "#11299e",
            "endingBackgroundColor": "#ffffff",
            "endingTextColor": "#000000",
            "variableConditions": [
                {
                    "variable": "primary",
                    "comparator": "==",
                    "value": -1
                }
            ],
            "variableConditionOperator": "AND",
            "outcomeCondition": "ignore",
            "answerConditionType": "ignore",
            "answerConditionAnswer": "",
            "answerConditionAnswers": "",
            "variableConditionEnabled": false,
            "variableConditionName": "",
            "variableConditionValue": ""
        }
    },
    "cyoa_variables": {
        "1782276167524": {
            "id": 1782276167524,
            "name": "immigration",
            "defaultValue": 0
        }
    },
    "player_candidate": 1001,
    "cyoa_enabled": true,
    "cyoa_data": {},
    "cyoa_variable_effects": {
        "21249": {
            "id": 21249,
            "answer": 5144,
            "variable": "immigration",
            "operation": "add",
            "amount": 2
        },
        "21250": {
            "id": 21250,
            "answer": 5145,
            "variable": "immigration",
            "operation": "add",
            "amount": 1
        },
        "21251": {
            "id": 21251,
            "answer": 5146,
            "variable": "immigration",
            "operation": "subtract",
            "amount": 2
        },
        "21252": {
            "id": 21252,
            "answer": 5143,
            "variable": "immigration",
            "operation": "subtract",
            "amount": 1
        },
        "21253": {
            "id": 21253,
            "answer": 5235,
            "variable": "immigration",
            "operation": "add",
            "amount": 2
        },
        "21255": {
            "id": 21255,
            "answer": 5237,
            "variable": "immigration",
            "operation": "subtract",
            "amount": 2
        }
    },
    "cyoa_question_swaps": {},
    "cyoa_answer_swaps": {},
    "cyoa_campaign_data_enabled": false,
    "cyoa_campaign_data_stats": {}
}
]




function applyTheme(theme) {
    const gameHeader = document.querySelector(".game_header");
    if (gameHeader && theme.coloring_title) {
        gameHeader.style.backgroundColor = theme.coloring_title;
    }

    const gameWindow = document.getElementById("game_window");
    if (gameWindow && theme.coloring_window) {
        gameWindow.style.backgroundColor = theme.coloring_window;
    }

    const container = document.querySelector(".container");
    if (container && theme.coloring_container) {
        container.style.backgroundColor = theme.coloring_container;
    }

    const headerImg = document.getElementById("header");
    if (headerImg && theme.header_image) {
        headerImg.src = theme.header_image;
    }

    const style = document.createElement("style");
    style.textContent = `
      #results_container { color: #000000; }
      #wittyquote { color: #ffffff; }
      .game_header h2 { color: #ffffff; }
      .inner_window_w_desc { background-color: #e7e7e7 !important; color: #000000; }
      .inner_window_front, .person_description_window, .election_description_window, .description_window_small { background-color: #f8f8f8 !important; color: #000000; }
      .campaign_trail_start_emphasis { background-color: #ffa0a0 !important; }
    `;
    document.head.appendChild(style);
}

corrr = '\n              <h2 style="    font-family: Arial;">CAMPAIGN TRAIL SHOWCASE</h2>\n            ';

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

// define / override theme values
theme.coloring_title     = "#70142B";
theme.coloring_window    = "#70142B";
theme.coloring_container = "#ffffff";
theme.header_image = "https://file.garden/agX089whTUPrNnBb/nuihjdgiopeuopji.png";

applyTheme(theme);

addModStyleRule("#overall_result_container{background-color: #00000000 !important; position: relative; z-index: 1;}", 0);
addModStyleRule("#state_result_container{background-color: #00000000 !important;}", 0);
addModStyleRule("#state_info ul{font-size: .7em !important;}", 0);
addModStyleRule("#map_container{background-image: url('https://file.garden/agX089whTUPrNnBb/osdgosogikf.png'); background-size: 143%; border: 2px solid #252525 !important; filter: drop-shadow(0px 0px 10px #000);}", 0);
addModStyleRule("#map_container svg{width: auto; height: 524px; left: -103px !important; top: -50px !important; filter: drop-shadow(0px 0px 3px #555);}", 0);
addModStyleRule("#map_footer{position: relative; z-index: 1;}", 0);

//////////////////////////////////////// Cool map highlight code, feel free to use! This should work on any map :D ////////////////////////////////////////

//This code adds classes to every path on the map dividing them into the clickable ones and the visisble ones.

function classifyPaths() {
	const paths = document.querySelectorAll('#map_container svg path');
	paths.forEach(path => {
		const computedStyle = getComputedStyle(path);
		if (computedStyle.cursor === 'pointer') {
			path.classList.add('clickpath');
		} else {
			path.classList.add('vispath');
		}
	});
}


//Mutation observer that applies the functions whenever the map gets created.

const mapcontainer = document.querySelector('#map_container');
let t1;
const mapobserver = new MutationObserver(() => {
	clearTimeout(t1);
	t1 = setTimeout(() => {
		if (document.querySelector('#map_container')) {
			classifyPaths();
			hoverSetup();
		}
	}, 100);
});
mapobserver.observe(document.body, { childList: true, subtree: true });


//Pairs states and applies the desired effect.

function hoverSetup() {
	const clickablePaths = document.querySelectorAll('#map_container svg path.clickpath');
	clickablePaths.forEach((clickablePath) => {
		const d = clickablePath.getAttribute('d');
		const visualPath = document.querySelector(`#map_container svg path.vispath[d="${d}"]`);
		if (visualPath) {
			clickablePath.addEventListener('mouseover', () => {
				visualPath.style.filter = 'brightness(1.2) saturate(1.5)';
			});
			clickablePath.addEventListener('mouseleave', () => {
				visualPath.style.filter = '';
			});
		}
	});
}

//Transition done with just normal styling. Also I recommend adjusting the styling used depending on your maps color scheme.
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

styling = document.createElement("style");
styling.innerHTML = `
@font-face {
  font-family: "montserrat";
  src: url(https://file.garden/agX089whTUPrNnBb/fonts/sdfsjd.woff2) format('woff2');
}
@font-face {
    font-family: "Cheltenham";
    src: url("https://file.garden/agX089whTUPrNnBb/fonts/qdijuiqi.woff2") format("woff2");
}
#game_window {
	font-family: montserrat;
	height: 45.8em;
	background-image: url(https://file.garden/agX089whTUPrNnBb/ihujodhiuofohuis.png);
}
#candidate_pic {
    width: 136px;
	height: 162px;
	border-color: rgb(127 49 69);
    border-width: 3px;
    border-style: outset;
}
#running_mate_pic {
    width: 136px;
	height: 162px;
	border-color: rgb(127 49 69);
    border-width: 3px;
    border-style: outset;
	object-fit: cover;
}
.inner_window_question {
	height: 61.25%;
	background: linear-gradient(0deg,rgba(240, 240, 240, 1) 33%, rgba(255, 255, 255, 1) 66%);
}
#campaign_sign {
	visibility: hidden;
}
.inner_window_sign_display {
    border-color: #ffffff;
    background: #ffffff;
    color: #000000;
    border: solid rgb(112, 20, 43);
    background-image: url(https://file.garden/agX089whTUPrNnBb/uihwsuiohqipuj.png);
    background-size: 100% 115%;
    background-position: 0% 15%;
    background-repeat: no-repeat;
    height: 27.8%;
}
#progress_bar h3 {
	position: relative;
	bottom: 12px;
}
.inner_window_question h3 {
	padding: 5px 10px 8px 10px !important;
	background-color: #e5e7ed !important;
	width: 98%;
	margin-left: 0;
	border: none;
	border-radius: 25px;
	font-size: 15px;
	line-height: 1.5em;
	margin-bottom: 1em;
}
#overall_result_container {
	background-color: #00000000 !important;
}
#menu_container {
	background: transparent;
}
#question_form {
	line-height: 1.4em;
	font-size: 14.5px;
}
#question_form label {
	display: block;
    margin-bottom: -2.2em;
    position: relative;
    left: 1.8em;
    bottom: 1.5em;
	width: 62em;
	transition: all 0.15s ease;
	background: transparent;
	padding-left: 5px;
}
#question_form label:hover {
	font-weight: normal !important;
	background: #e4e9ef;
	font-size: 1em;
	margin-bottom: -2.2em;
}
.visit_text {
	color: #d0d0d0;
}
.inner_window_question {
	border: solid #F8F8F8;
}
.overlay_window img {
    border: #ffffff38 outset;
}
.overlay_window h3 {
    border: none;
    background: linear-gradient(0deg, rgb(51 1 19) 33%, rgb(112 20 43) 66%);
    color: #ffffff;
    font-family: sans-serif, arial, verdana;
    font-weight: 100;
    border-radius: 10px 10px 0 0;
}
.overlay_window p {
	font-family: sans-serif, arial, verdana;
    font-weight: 100;
    text-shadow: 0px 0px 6px white, 0px 0px 12px white, 0px 0px 24px white, 0px 0px 36px white;
	white-space: break-spaces;
}
.overlay_window {
	background: #dbdbdb;
    filter: drop-shadow(0px 0px 10px black);
    border: 1.5px solid #ffffff4a;
    filter: drop-shadow(0px 0px 10px black);
    border-radius: 10px;
	height: auto;
	padding-bottom: 1em;
}
#state_result {
    background: linear-gradient(0deg, rgb(223 223 223) 33%, rgba(255, 255, 255, 1) 66%);
	border: 1px solid #252525 !important;
    filter: drop-shadow(0px 0px 8px black);
}
#state_info {
    background: linear-gradient(0deg, rgb(223 223 223) 33%, rgba(255, 255, 255, 1) 66%);
	border: 1px solid #252525 !important;
    filter: drop-shadow(0px 0px 8px black);
}
#overall_result {
    background: linear-gradient(0deg, rgb(223 223 223) 33%, rgba(255, 255, 255, 1) 66%);
	border: 1px solid #252525 !important;
    filter: drop-shadow(0px 0px 8px black);
}
#state_result h3 {
	background: linear-gradient(0deg, rgb(51 1 19) 33%, rgb(112 20 43) 66%);
	color: #fff;
	padding: 3px 1px 3px 1px;
	border-width: 0;
	margin-bottom: 0.25em;
}
#overall_result h3 {
	background: linear-gradient(0deg, rgb(51 1 19) 33%, rgb(112 20 43) 66%);
	color: #fff;
	padding: 5px 1px 5px 1px;
	border-width: 0;
}
#state_info h3 {
	background: linear-gradient(0deg, rgb(51 1 19) 33%, rgb(112 20 43) 66%);
	color: #fff;
	padding: 3px 1px 3px 1px;
	border-width: 0;
	margin-bottom: -0.2em;
}
#map_container svg path {
	transition: all 1s cubic-bezier(0, 0, 0, 1) allow-discrete;
}
#game_window input {
	appearance: none;
	-webkit-appearance: none;
	position: relative;
	top: 1px;
	right: 5px;
    width: 1em;
    border-radius: 10px;
    height: 1em;
	transition: all 0.1s ease;
	background: radial-gradient(circle, rgba(255, 255, 255, 0) 27%, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0) 100%), linear-gradient(#ffffff, #e4e4e4);
    box-shadow: rgb(214 214 214) 0px 0px 0px 1px, rgba(255, 255, 255, 0.15) 0px 1px 1px inset;
}
#game_window input:not(:checked):hover {
	appearance: none;
	-webkit-appearance: none;
	box-shadow: rgb(0, 80, 255) 0px 0px 0px 1px, rgba(255, 255, 255, 0.15) 0px 1px 1px inset;
}
#game_window input:checked {
	appearance: none;
    -webkit-appearance: none;
    width: 1em;
    border-radius: 10px;
    height: 1em;
	background: radial-gradient(circle, rgba(255, 255, 255, 1) 27%, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0) 100%), linear-gradient(rgb(0, 80, 255), rgb(53, 58, 255));
    box-shadow: rgb(0, 80, 255) 0px 0px 0px 1px, rgba(255, 255, 255, 0.15) 0px 1px 1px inset;
}
#game_window input:checked:hover {
	appearance: none;
	-webkit-appearance: none;
	background-image: radial-gradient(circle, rgba(255, 255, 255, 1) 27%, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0) 100%), linear-gradient(rgba(0, 61, 191, 1), rgba(38, 40, 189, 1));
}
.final_results_table {
	position: absolute;
	left: 20%;
	bottom: 15%;
}
.person_image {
    position: absolute;
    top: 47px;
    left: -1.5%;
    height: 89.5%;
	width: 48%;
	border: none;
	object-fit: cover;
	pointer-events: none;
	opacity: 0.7;
    filter: drop-shadow(4px -2px 6px black);
}
#difficulty_mult {
    position: absolute;
    color: #fff;
    right: 1em;
    bottom: 1em;
}
#overall_vote_statistics {
	transition: opacity 0.5s !important;
}
#overall_vote_statistics:hover {
	opacity: 1 !important;
}
.fwdendbtn {
	background-color: transparent !important;
    position: absolute;
    left: 57em;
    top: 10.1em;
    height: 5em;
    width: 4em;
    z-index: 2;
    color: rgb(255 255 255);
    cursor: pointer;
    box-shadow: none !important;
	border: none !important;
    padding: 0;
	visibility: hidden;
}
.backendbtn {
	background-color: transparent !important;
    position: absolute;
    left: 9.3em;
    top: 10.1em;
    height: 5em;
    width: 4em;
    z-index: 2;
    color: rgb(255 255 255);
    cursor: pointer;
    box-shadow: none !important;
	border: none !important;
    padding: 0;
	visibility: hidden;
}
.fwdendbtn svg, .backendbtn svg {
	transition: all 0.5s;
	transition-timing-function: cubic-bezier(0, 0, 0, 1);
}
.fwdendbtn:hover svg, .backendbtn:hover svg {
	transform: translate(0px, -0.25em);
	opacity: 1 !important;
}
.fwdendbtn:active svg, .backendbtn:active svg {
	transform: translate(0px, 0.1em);
	opacity: 0.7 !important;
}
.wikipcont h2 a {
	color: rgb(51, 102, 204) !important;
}
`
document.head.appendChild(styling);


hiderstyle = document.createElement("style");
hiderstyle.innerHTML = `
.fwdendbtn, .backendbtn {
	visibility: visible
}
`

//Taken from 2022PA and then I realized it works as an endscreen detector
let hideapplied = false;
function updateEnd(){
  if (document.getElementById("overall_vote_statistics")!=null) {
  overallthing=document.getElementById("overall_vote_statistics").innerHTML;
  overallthing.toString()
  overallthing=overallthing.replace("Electoral Votes","Counties Won")
  overallthing=overallthing.replace(/<br\s*\/?>/g, "")
  document.getElementById("overall_vote_statistics").innerHTML=overallthing
  if (!hideapplied && !document.querySelector(".cEnd")) {
  document.head.appendChild(hiderstyle);
  hideapplied = true;
  }
  }
  if (document.querySelector(".cEnd")?.style.width === "100%") {
  const overallthing2 = document.querySelector("#overall_vote_statistics");
  const endbuttons = document.querySelector("#map_footer");
  overallthing2.style.opacity = "0.05";
  endbuttons.style.bottom = "-2.75em";
  }
  }
window.setInterval(updateEnd,10)