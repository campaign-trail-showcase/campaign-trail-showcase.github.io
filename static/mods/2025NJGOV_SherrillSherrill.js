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

// Generated mapping code
(function(e,t,n,r,i){function s(e,t,n,r){r=r instanceof Array?r:[];var i={};for(var s=0;s<r.length;s++){i[r[s]]=true}var o=function(e){this.element=e};o.prototype=n;e.fn[t]=function(){var n=arguments;var r=this;this.each(function(){var s=e(this);var u=s.data("plugin-"+t);if(!u){u=new o(s);s.data("plugin-"+t,u);if(u._init){u._init.apply(u,n)}}else if(typeof n[0]=="string"&&n[0].charAt(0)!="_"&&typeof u[n[0]]=="function"){var a=Array.prototype.slice.call(n,1);var f=u[n[0]].apply(u,a);if(n[0]in i){r=f}}});return r}}var o=370,u=215,a=10;var f={stateStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},stateHoverStyles:{fill:"#33c",stroke:"#000",scale:[1.1,1.1]},stateSpecificStyles:{},stateSpecificHoverStyles:{},click:null,mouseover:null,mouseout:null,clickState:{},mouseoverState:{},mouseoutState:{},showLabels:true,labelWidth:20,labelHeight:15,labelGap:6,labelRadius:3,labelBackingStyles:{fill:"#333",stroke:"#666","stroke-width":1,"stroke-linejoin":"round",scale:[1,1]},labelBackingHoverStyles:{fill:"#33c",stroke:"#000"},stateSpecificLabelBackingStyles:{},stateSpecificLabelBackingHoverStyles:{},labelTextStyles:{fill:"#fff",stroke:"none","font-weight":300,"stroke-width":0,"font-size":"10px"},labelTextHoverStyles:{},stateSpecificLabelTextStyles:{},stateSpecificLabelTextHoverStyles:{}};var l={_init:function(t){this.options={};e.extend(this.options,f,t);var n=this.element.width();var i=this.element.height();var s=this.element.width()/o;var l=this.element.height()/u;this.scale=Math.min(s,l);this.labelAreaWidth=Math.ceil(a/this.scale);var c=o+Math.max(0,this.labelAreaWidth-a);this.paper=r(this.element.get(0),c,u);this.paper.setSize(n,i);this.paper.setViewBox(-500, -75, 1000, 735, false);this.stateHitAreas={};this.stateShapes={};this.topShape=null;this._initCreateStates();this.labelShapes={};this.labelTexts={};this.labelHitAreas={};if(this.options.showLabels){this._initCreateLabels()}},_initCreateStates:function(){var t=this.options.stateStyles;var n=this.paper;var r={"Sussex":"M103.09,62.04l4.34-1.21  l34.48,42.12l6.34-2.03l3.46,4.97l10.32-5.2l3.03-5.3l-0.77-4.94l23.86-27.45l23.77-26.89L154.86,0.57l-4.51,2.3l-6.07,0.54  l-1.87,3.76l-4.76,1.68l0.27,2.43l-6.52,5.36l-5.53,10.47l-1.01,3.17l1.34,2l-3.94,8.77l-7.17,9.78l-10.04,6.47L103.09,62.04", "Passaic":"M188.14,63.01l2.79,2.23  l-1.83,9.68l3.61-3.07l5.13-1.52l3.48,4.03l-1.01,3.93l2.63-2.08l5.13,3.83l5.79-0.43l0.81,2.22l2.45-0.78l4.65,2.06l1.89-1.02  l0.27,5.29l2.79-0.05l0.69,1.47l-0.29,7.06l-1.76,3.3l0.95,2.61l2.92,1.63l-0.87,2.91l2,3.03l11.21,5.58l11.64,9.11l1.55-2.54  l0.04-6.3l2.42-0.22l-4.11-6.12l0.07-7.83l-2.05-1.22l-1.18-3.72l1.23-5.66l-5.15-3.97l-0.12,1.51l-9.41-1.03l-4.11-2.45l-4.18-5.96  l10.22-26.62l-26.55-15.77L188.14,63.01", "Bergen":"M228.23,78.51l4.18,5.96  l4.11,2.45l9.41,1.03l0.12-1.51l5.15,3.97l-1.23,5.66l1.18,3.72l2.05,1.22l-0.07,7.83l4.11,6.12l-2.42,0.22l-0.04,6.3l-1.55,2.54  l-3.03,7.73l4.66,3.47l3.56-1.03l1.37,2.54l5.71-9.15l3.23-0.49l4.3-4.02l4.07,5.04l2.88-3.24l7.69-20.35l4.97-21.5l-54.19-31.15  L228.23,78.51", "Warren":"M65.47,153.19l1.21,2.35  l3.51,1.31L66,162.92l2.03,5.67l-2.33,1.69l1.97,5.76l7.82-8.39l6.25-2.21l10.81-9.28l14.08-7.08l13.88-17.67l6.84-3.67l2.74-3.52  l2.98-4.14l-0.57-2.73l3.43-3.4l-0.72-4.6l6.69-6.41l-34.48-42.12l-0.72,2.12l-7.26,4.33l-2.33,6.07L78.66,84.68l-0.62,4.12  l2.48,0.88l0.44,3.52l6.65,9.04l0.66,4.54l4.2,6.58l-2.64,4.14l-5.2,0.08l2.03,5.21l-4.34,7.64l-4.55,3.95l-6.49-0.96l-1.33,3.63  l-3.08,2.34l2.49,4.64L65.47,153.19", "Morris":"M120.51,131.42l11.37,10.41  l10,1.67l7.27,3.62l29.73-8.72l1.12,5.54l3.18,0.92l0.75,4.41l2.31,2.64l-3.57,7.26l1.84,4.25l10.99-5.77l10.21-10.08l2.03-0.09  l3.3-4.81l2.5-3.57L210,137.6l1.95-7.61l5.58-5.53l0.67-6.9l2.23-3.77l-3.49-0.73l0.59-8.57l5.46-0.45l3.54,1.39l-0.36,1.4  l2.22-0.54l0.87-2.91l-2.92-1.63l-0.95-2.61l1.76-3.3l0.29-7.06l-0.69-1.47l-2.79,0.05l-0.27-5.29l-1.89,1.02l-4.65-2.06l-2.45,0.78  l-0.81-2.22l-5.79,0.43l-5.13-3.83l-2.63,2.08l1.01-3.93l-3.48-4.03l-5.13,1.52l-3.61,3.07l1.83-9.68l-2.79-2.23l-23.86,27.45  l0.77,4.94l-3.03,5.3l-10.32,5.2l-3.46-4.97l-6.34,2.03l-6.69,6.41l0.72,4.6l-3.43,3.4l0.57,2.73l-2.98,4.14l-2.74,3.52  L120.51,131.42", "Essex":"M210,137.6l3.52,1.51l-2.5,3.57  l8.09,5.07l4.13,0.89l2.9-2.03l11.04,3.38l3.67,4.73l7.24-0.16l3.07,1.21l3.17-3.62l0.55-4.58l-1.13-5.49l-6.06,1.4l0.18-6.22  l2.34-5.51l3.03-7.73l-11.64-9.11l-11.21-5.58l-2-3.03l-2.22,0.54l0.36-1.4l-3.54-1.39l-5.46,0.45l-0.59,8.57l3.49,0.73l-2.23,3.77  l-0.67,6.9l-5.58,5.53L210,137.6", "Hunterdon":"M66.84,179.16l2.03,2.6  l3.55,0.78l3.69-2.54l4.31,0.51l8.49,7.18l1.09,12.85l-1.56,7.16l2,8.54l5.34,3.29l5.62-1.5l5.1,2.78l4.18,13.07l15.41-0.99  l-2.47-7.11l11.95-1.68l-1.07-7.06l10.47-2l-8.55-21l3.96,2.62l10.86-18.32l-2.06-1.04l0.48-2.68l3.27-4.8l-4.21-2.93l1.41-4.73  l-1.94-2.53l2.7-8.02l-1.76-4.47l-7.27-3.62l-10-1.67l-11.37-10.41l-13.88,17.67l-14.08,7.08l-10.81,9.28l-6.25,2.21l-7.82,8.39  L66.84,179.16", "Somerset":"M136.44,194.03l8.55,21  l4.56,11.26l12.52-3.72l4.94,1.66l0.62,2.16l4.33-2.99l1.54-6.63l22.29-17.3l-1-2.1l-3.1-2.57l-7.81-10.73l2.74-5.19l8.49-3.91  l6.64-4.62l4.02-10.19l-0.77-1.03l-2.62,2.3l-2.08-1.61l-3.2,2.44l-1.59-4.6l-10.99,5.77l-1.84-4.25l3.57-7.26l-2.31-2.64  l-0.75-4.41l-3.18-0.92l-1.12-5.54l-29.73,8.72l1.76,4.47l-2.7,8.02l1.94,2.53l-1.41,4.73l4.21,2.93l-3.27,4.8l-0.48,2.68l2.06,1.04  l-10.86,18.32L136.44,194.03", "Union":"M195.11,174.97l26.54-2.15  l3.85,3.63l10.91-1.99l1.91-0.99l2.21,2.36l0.16-8.94l7.28-6.85l1.88,1.05l1.79-3.48l-3.55-3.04l-7.24,0.16l-3.67-4.73l-11.04-3.38  l-2.9,2.03l-4.13-0.89l-8.09-5.07l-3.3,4.81l-2.03,0.09l-10.21,10.08l1.59,4.6l3.2-2.44l2.08,1.61l2.62-2.3l0.77,1.03l-4.02,10.19  L195.11,174.97", "Mercer":"M110.69,233.87l13.13,10.77  l4.52,10.29l12.45,7.56l3.06,7.13l3.31,1.76l2.53,4l0.17,2.71l2.3-2.48l-1.1-3.24l3.19-1.4l12.7,8.86l5.9,1.07l-4.22-10.28  l2.36-0.94l0.7,1.61l4.46-1.6l6.21-7.59l9.52-5.36l-0.9-1.87l0.44-5.35l-7.75-4.48l-4.85,0.45l-11.27-7.5l-1.7-5.16l1.78-6.45  l-0.62-2.16l-4.94-1.66l-12.52,3.72l-4.56-11.26l-10.47,2l1.07,7.06l-11.95,1.68l2.47,7.11L110.69,233.87", "Hudson":"M247.67,143.48l6.06-1.4  l1.13,5.49l4.09-3.97l-3.69,13.49l-4.62,7.27l10.34-1.86l-2.91-3.94l5.71,2l-3.62-2.67l4.28,1.47l-1.76-2.27l1.85-5.07l1.74,1.53  l3.38-3.37l2.54-9l-0.87-2.68l5.78-10.37l-4.07-5.04l-4.3,4.02l-3.23,0.49l-5.71,9.15l-1.37-2.54l-3.56,1.03l-4.66-3.47l-2.34,5.51  L247.67,143.48", "Middlesex":"M165.85,232.84l1.7,5.16  l11.27,7.5l4.85-0.45l7.75,4.48l-0.44,5.35l3.97-0.18l12.35-6.99l2.69-5l22.79-23.54l0.18-5.75l3.96-3.97l-6.47-3.7l-4.89-8.29  l4.46-0.38l2.32-4.56l-1.02-7.6l6.75-1.54l2.48-7.57l-4.11-1.37l-10.91,1.99l-3.85-3.63l-26.54,2.15l-8.49,3.91l-2.74,5.19  l7.81,10.73l3.1,2.57l1,2.1l-22.29,17.3l-1.54,6.63l-4.33,2.99L165.85,232.84", "Camden":"M75.8,339.4l8.74,8.61l-0.29,7.05  l2.82,4.61L84.51,363l2.23,1.35l1.41-2.06l2.3,0.38l1.53,4.38l4.08,3.68l-0.41,3.61l7.58,5.9l7.94,2.36l4.56,6.45l1.96,8.67  l4.52,4.04l23.89-27.39l-12.27-12.07l-4.46-1.95l-7.48,2.38l-3.47-0.61l-6.23-23.7l-5.26-7.38l-4.18-2.53l1.57-2.24l-6.89-1.49  l0.28-8.39l-3.09-2.66l-3.23,0.39l-5.24,4.15l1.9,1.12l-1.01,0.8l-3.86,0.41l-2.48,2.88l-1.39-1.66l-1.75,0.42l-0.96,5.33l1.41,5.96  L75.8,339.4", "Gloucester":"M25.99,361.2l2.84,1.82  l-0.44,1.95l4.67,9.42l8.74,8.42l13.05,3.14l0.93,3.18l8.65-0.33l23.7,22.11l14.16,13.15l19.89-22.27l-4.47-4.09l-1.96-8.67  l-4.56-6.45l-7.94-2.36l-7.58-5.9l0.41-3.61l-4.08-3.68l-1.53-4.38l-2.3-0.38l-1.41,2.06L84.51,363l2.56-3.32l-2.82-4.61l0.29-7.05  l-8.74-8.61l-6.91,0.94l-16.93,8.33l-9.09-0.23l-10.16,5.98L25.99,361.2", "Burlington":"M91.39,314.11l3.23-0.39  l3.09,2.66l-0.28,8.39l6.89,1.49l-1.57,2.24l4.18,2.53l5.26,7.38l6.23,23.7l3.47,0.61l7.48-2.38l4.46,1.95l12.27,12.07l12.9,11.49  l2.04,12.3l4.31,1.44l3.27-0.06l6.28,4.89l3.89-0.01l2.98,4.56l2.4,0.61l-0.5,1.67l3.92-0.11l3.62,3.28l1.72-1.47l-0.05,1.96  l4.44-1.52l3.79,1.13l2.02-2.52l2.78-0.96l2.19-5.56l0.03-40.85l-28.92-69.9l-6.38-13.82l-5.9-1.07l-12.7-8.86l-3.19,1.4l1.1,3.24  l-2.3,2.48l-3.71,3.99l-3.56,0.28l-4.48,3.03l-6.7-1.2l-2.14,6.56l-1.7,2.37l-15.61,4.25l-6.84,4.36l1.25,0.33l-2.45,3.02  l-11.89,5.88L91.39,314.11", "Salem":"M0.5,399.46l1.04,3.67l9.41,6.78  l-6.28,7.25l1.23,1.83l-0.21,9.45l-2.72-1.2l0.3,7.05l12.91,6.3l4.42,8.51l3.16,3.63l1.26-1.64l1.6-1.86l-1.58-2.17l1.03-6.69  l-0.52-2.44l2.15-2.41l5.99,1.47l4.64-7.52l5.47-1.63l12.84-13.98l27.96,23.03l3.51-25.99l-23.7-22.11l-8.65,0.33l-0.93-3.18  l-13.05-3.14l-8.74-8.42l-4.67-9.42l0.44-1.95l-2.84-1.82l-7.53,4.33l-3.77,11.8l-1.53-0.14l-3.69,4.63l-1.3,6.32l-7.24,7.28  L0.5,399.46", "Cumberland":"M25.03,451.1l5.05,8.41  l10.8,3.96l2.21,6.93l4.25,4.54l1.01-2.63l5.6,0.48l2.34,6.24l5.61,2.4l2.76,3.9l3.16,1.2l2.4,7.03l-1.1,1.84l5.02,4.75l5.78-7.08  l4.69,0.94l8.19-2.68l2.04,1.35l-0.79,4.76l9.33,0.51l11.08,3.33l-1.98-8.67l5.18-4.3l2.64-16.17l3.77-4.26l1.78-13.12l-0.92-9.63  l-22.65-21.07l-14.16-13.15l-3.51,25.99l-27.96-23.03l-12.84,13.98l-5.47,1.63l-4.64,7.52l-5.99-1.47l-1.63,4.84l-1.03,6.69  l1.88,0.69l-0.29,1.48L25.03,451.1", "Cape May":"M103.92,555.91l2.18,2.14  l6.37,0.53l8.92-3.08l0.01-1.28l1.65,1.47l12.92-11.42l1.27-1.87l-2.66-5.47l-1.04-2.33l1.74-1.21l-0.23,1.27l1.89,0.5l2.96-5.23  l-1.59,6.73L151.56,519l-1.29-5.26l5.63-10.76l-2.71,0.55l-0.29,1.68l-1.7-1.39l-0.29-3.67l3.36-3.55l2.22,5.4l2.89-2.71l-2.22-2.74  l3.68-1.54l12.27-13.9l4.78-2.89l1.11-3.6l-6.66,4.91l-3.77-1.03l0.84,3.14l-3.8,2.46l1.85-7.35l-10.05-1.29l-0.51-1.47l-2.89,1.55  l-1.94-0.48l-13.12-1.55l-3.49-1.64l-5.17-0.2l-6.23-3.77l-3.77,4.26l-2.64,16.17l-5.18,4.3l1.98,8.67l4.98,4.91l0.17,6.65  l-11.85,26.6l-2.36,10.17l1.13-0.08L103.92,555.91 M125.21,544.03l0.09-4.38l1.89-1.49l1.89,1.25l1.19-4.13l4.32,1.64l-3.37,5.76  l-2.69-2.21l-0.65,1.93l-1.46-1.39L125.21,544.03", "Atlantic":"M184.45,463.78l-1.16-2.87  l1.55-0.34L184.45,463.78 M186.25,460.29l-1.41,0.27l0.15-7.03l3.38,1.49l2.11,4.05l-1.65,2.48l0.81,1.31l-3.66,2L186.25,460.29   M156.93,468.39l0.67-2.38l3.25,2.5l-0.54,1.21L156.93,468.39 M124.93,445.13l0.92,9.63l-1.78,13.12l6.23,3.77l5.17,0.2l3.49,1.64  l15.06,2.03l2.89-1.55l0.51,1.47l4.18-1.82l-2.73-2.14l1.45-1.78l4.03,2.12l1.09-2.07l1.25,3.89l6.02-3.72l4.43,1.68l0.25-1.65  l1.71-0.59l-1.89-2.97l1.36-3.68l3.46,1.92l0.36,4.25l3.61-4.02l-1.16,5.38l19.14-10.65l-2.88-6.13l-2.11-0.25l-1.66-2.9l-0.96,1.54  l-0.12-1.66l-5.37,1.4l0.45-4.57l3.64-2.18l-0.55-3.54l3.99-4l2.91,0.79l3.2,7.56l1.52,0.13l-0.99-2.36l2.53-3.49l-2.31-2.52  l1.57-2.17l-2.89-2.71l0.49-1.75l3.14,3.18l1.89-1.29l-5.21-6.32l0.06-7.85l-2.07-2.56l-2.94,2.82l-1.29-0.55l0.29-3.65l-2.19,2.46  l-1.68-1.72l-1.85,1.05l-1.36-1.92l-1.61,1.44l-2.22-3.67l-5.74-2.11l-2.75-4.57l-3.99-1.08l-6.28-4.89l-7.57-1.39l-2.04-12.3  l-12.9-11.49l-43.83,49.7L124.93,445.13 M180.36,471.14l2.02-2.25l-2.41-3.63l0.25,2.83l-1.13,1.29l-1.96,2.24L180.36,471.14   M203.7,455.83l1.41,0.64l12.96-13.34l-0.23-4.84l2.94,0.34l2.82-4.86l-0.29-1.98l-1.33,0.91l0.46-2.64l-3.28,0.67l-4.12-1.53  l-0.32,2.35l-1.77,0.16l0.22,2.86l-1.75,0.7l-0.68,7.4l1.2,1.61l-2.06,3.79l-1.32-1.35l-2.37,0.88l0.25,1.45l-4.06,3.87  L203.7,455.83 M217.88,440.85l-1.58-1.67l-1.08,2.3L217.88,440.85", "Ocean":"M208.14,364.63l-0.03,40.85  l-2.19,5.56l-2.78,0.96l0.83,3.69l2.04-1.17l-0.67,1.5l2.1,2.45l5.04-1.85l4.38,1.71l1.58,6.79l4.35,0.69l1.87-6.48l-7.44-6.44  l-0.07-3.65l1.67,0.72l2.9-5.08l3.9-0.9l1.57-2.68l3.42,2.13l-0.49-5.08l2.47,0.08l-0.06-4.14l6.25-0.05l-0.92-2.3l1.67-4.74  l2.28,0.07l-0.46-3.43l1.79,0.22l4.94-5.69l-2.04-0.85l1.03-5.1l-4.05-1.83l1.37-10.83l4.3-5.56l-0.79-1.55l3.39-3.79l-0.64-1.5  l1.75-0.57l-0.07-1.65l1.83,0.38l-1.86-6.86l2.78-6.01l2.91-1.85l0.15-2.62l-6.25,0.85l-8.31-3.77l4.14-1.1l4.89,2.86l3.81-1.81  l-1.2-0.99l1.85-1.13l-1.17-1.81l1.35-6.08l-0.67-1.28l-2.63,2.35l-0.12-1.31l-2.87-0.3l0.31-1.7l4.88-0.76l0.71-2.59l-3.01-1.32  l0.89-1.28l3.12-0.26l3.38,2.71l2.14-2.46l-1.21-1.37l4.33-2.26l-0.49-2.49l-9.06,0.02l-1.54-3.27l2.29,2.16l5.96-1.97l4.7,0.6  l2.5-8.35l-3.28-1.12l-1.03,2.37l-3.84,0.16l-3-2.86l-0.49-5.43l-1.4-2.21l-8.06,8.72l-4.24-2.5l-9.41,0.12l-2.36-1.96l0.28-2.85  l-4.08-8.79l-24.53-0.69l-26.16,21.71L208.14,364.63 M244.02,397.9l5.04-10.18l-5.53,5.68l-0.58,4.42L244.02,397.9 M256.4,370.17  l-0.5-2.24l-2,0.01l-0.69,2.06L256.4,370.17 M254.11,377.64l4.55-7.74l0.11-3.31l-2.37,3.58l-2.87,4.34L254.11,377.64   M256.59,363.45l3.21,2.88l0.14-4.17l-3.58-2.14L256.59,363.45 M259.94,360.85l0.87-9l-2.38,7.31L259.94,360.85 M266.37,310.21  l-3.99,11.87l-0.37,17.49L266.37,310.21", "Monmouth":"M272.45,225.7l-6.43,4.86  l-3.39,0.06l5.06-4.71l5.77-1.8l-0.36-1.63l6.53,2.45L272.45,225.7 M179.21,294.74l26.16-21.71l24.53,0.69l4.08,8.79l-0.28,2.85  l2.36,1.96l9.41-0.12l4.24,2.5l8.06-8.72l4.05,9.7l2.28,0.74l3.95-5.39l2.2,2.29l9.61-40.18l0.04-13.06l-2.95-0.03l-4.69,4.12  l0.79-3.91l-1.63-1.99l3.52,0.62l1.41-3.29l2.96-0.2l-0.49-1.26l2.73-2.22l-1.92-1.99l0.58-6.24l-14.51-2.98l-2.4-2.75l-11.21-5.24  l-3.52,1.97l-4.27-2.1l-4.34,4.54l-0.04-1.7l-3.02-0.99l-3.96,3.97l-0.18,5.75l-22.79,23.54l-2.69,5l-12.35,6.99l-3.97,0.18  l0.9,1.87l-9.52,5.36l-6.21,7.59l-4.46,1.6l-0.7-1.61l-2.36,0.94L179.21,294.74 M275.51,206.14l3.63,10.23l1.07-3.49l-2.84-7.89  l-4.21-1.44L275.51,206.14"};var tr={};var i={};for(var s in r){i={};if(this.options.stateSpecificStyles[s]){e.extend(i,t,this.options.stateSpecificStyles[s])}else{i=t}this.stateShapes[s]=n.path(r[s]).attr(i);if(tr[s]){if(this.stateShapes[s].node&&this.stateShapes[s].node.setAttribute){this.stateShapes[s].node.setAttribute("transform",tr[s])}else{this.stateShapes[s].transform(tr[s])}}this.topShape=this.stateShapes[s];this.stateHitAreas[s]=n.path(r[s]).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});if(tr[s]){if(this.stateHitAreas[s].node&&this.stateHitAreas[s].node.setAttribute){this.stateHitAreas[s].node.setAttribute("transform",tr[s])}else{this.stateHitAreas[s].transform(tr[s])}}this.stateHitAreas[s].node.dataState=s}this._onClickProxy=e.proxy(this,"_onClick");this._onMouseOverProxy=e.proxy(this,"_onMouseOver"),this._onMouseOutProxy=e.proxy(this,"_onMouseOut");for(var s in this.stateHitAreas){this.stateHitAreas[s].toFront();e(this.stateHitAreas[s].node).bind("mouseout",this._onMouseOutProxy);e(this.stateHitAreas[s].node).bind("click",this._onClickProxy);e(this.stateHitAreas[s].node).bind("mouseover",this._onMouseOverProxy)}},_initCreateLabels:function(){var t=this.paper;var n=[];var r=860;var i=220;var s=this.options.labelWidth;var o=this.options.labelHeight;var u=this.options.labelGap;var a=this.options.labelRadius;var f=s/this.scale;var l=o/this.scale;var c=(s+u)/this.scale;var h=(o+u)/this.scale*.5;var p=a/this.scale;var d=this.options.labelBackingStyles;var v=this.options.labelTextStyles;var m={};for(var g=0,y,b,w;g<n.length;++g){w=n[g];y=(g+1)%2*c+r;b=g*h+i,m={};if(this.options.stateSpecificLabelBackingStyles[w]){e.extend(m,d,this.options.stateSpecificLabelBackingStyles[w])}else{m=d}this.labelShapes[w]=t.rect(y,b,f,l,p).attr(m);m={};if(this.options.stateSpecificLabelTextStyles[w]){e.extend(m,v,this.options.stateSpecificLabelTextStyles[w])}else{e.extend(m,v)}if(m["font-size"]){m["font-size"]=parseInt(m["font-size"])/this.scale+"px"}this.labelTexts[w]=t.text(y+f/2,b+l/2,w).attr(m);this.labelHitAreas[w]=t.rect(y,b,f,l,p).attr({fill:"#000","stroke-width":0,opacity:0,cursor:"pointer"});this.labelHitAreas[w].node.dataState=w}for(var w in this.labelHitAreas){this.labelHitAreas[w].toFront();e(this.labelHitAreas[w].node).bind("mouseout",this._onMouseOutProxy);e(this.labelHitAreas[w].node).bind("click",this._onClickProxy);e(this.labelHitAreas[w].node).bind("mouseover",this._onMouseOverProxy)}},_getStateFromEvent:function(e){var t=e.target&&e.target.dataState||e.dataState;return this._getState(t)},_getState:function(e){var t=this.stateShapes[e];var n=this.stateHitAreas[e];var r=this.labelShapes[e];var i=this.labelTexts[e];var s=this.labelHitAreas[e];return{shape:t,hitArea:n,name:e,labelBacking:r,labelText:i,labelHitArea:s}},_onMouseOut:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseout",e,t)},_defaultMouseOutAction:function(t){var n={};if(this.options.stateSpecificStyles[t.name]){e.extend(n,this.options.stateStyles,this.options.stateSpecificStyles[t.name])}else{n=this.options.stateStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingStyles[t.name]){e.extend(n,this.options.labelBackingStyles,this.options.stateSpecificLabelBackingStyles[t.name])}else{n=this.options.labelBackingStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_onClick:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("click",e,t)},_onMouseOver:function(e){var t=this._getStateFromEvent(e);if(!t.hitArea){return}return!this._triggerEvent("mouseover",e,t)},_defaultMouseOverAction:function(t){this.bringShapeToFront(t.shape);this.paper.safari();var n={};if(this.options.stateSpecificHoverStyles[t.name]){e.extend(n,this.options.stateHoverStyles,this.options.stateSpecificHoverStyles[t.name])}else{n=this.options.stateHoverStyles}t.shape.animate(n,this.options.stateHoverAnimation);if(t.labelBacking){var n={};if(this.options.stateSpecificLabelBackingHoverStyles[t.name]){e.extend(n,this.options.labelBackingHoverStyles,this.options.stateSpecificLabelBackingHoverStyles[t.name])}else{n=this.options.labelBackingHoverStyles}t.labelBacking.animate(n,this.options.stateHoverAnimation)}},_triggerEvent:function(t,n,r){var i=r.name;var s=false;var o=e.Event("usmap"+t+i);o.originalEvent=n;if(this.options[t+"State"][i]){s=this.options[t+"State"][i](o,r)===false}if(o.isPropagationStopped()){this.element.trigger(o,[r]);s=s||o.isDefaultPrevented()}if(!o.isPropagationStopped()){var u=e.Event("usmap"+t);u.originalEvent=n;if(this.options[t]){s=this.options[t](u,r)===false||s}if(!u.isPropagationStopped()){this.element.trigger(u,[r]);s=s||u.isDefaultPrevented()}}if(!s){switch(t){case"mouseover":this._defaultMouseOverAction(r);break;case"mouseout":this._defaultMouseOutAction(r);break}}return!s},trigger:function(e,t,n){t=t.replace("usmap","");e=e.toUpperCase();var r=this._getState(e);this._triggerEvent(t,n,r)},bringShapeToFront:function(e){if(this.topShape){e.insertAfter(this.topShape)}this.topShape=e}};var c=[];s(e,"usmap",l,c)})(jQuery,document,window,Raphael)

campaignTrail_temp.questions_json = [
    {
        "model": "campaign_trail.question",
        "pk": 1042,
        "fields": {
            "description": "Congratulations on winning the primary! It was a bit claustrophobic but you put up a strong showing. Now it's time to talk about the campaign, what's your strategy going to be to keep the governors mansion in Democrats' hands?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1044,
        "fields": {
            "description": "Trump's signature legislation, the OBBBA, has just passed the senate and is going back to the house where it will most likely be ratified. How should our campaign respond to the enactment of this policy?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1043,
        "fields": {
            "description": "Immigration issues are in the news today. Speaking of, what do you have to say about immigration policy?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1045,
        "fields": {
            "description": "AI data center policy has been increasing in salience over the past year. New Jersey is ranked #15 in amount of data centers in the country. How do you plan to talk about this issue?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1046,
        "fields": {
            "description": "You've come across some spare time and have the opportunity to hit part of the campaign trail somewhere in the state. Where do you choose to go?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1051,
        "fields": {
            "description": "Texas has just announced that they will be going through a plan to redistrict in the middle of the decade, breaking from standard practice to help Republicans in the 2026 midterms. Reporters are asking what you would do as governor of New Jersey in response, how do you reply?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1055,
        "fields": {
            "description": "On August 11th Donald Trump deployed National Guard soldiers to Washington D.C. Do you have any comment on the matter?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1052,
        "fields": {
            "description": "Affordability is a top concern this cycle, and in New Jersey one of the main parts of the issue is skyrocketing electricity costs, having soared 20% this June. What will your message be to voters?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1077,
        "fields": {
            "description": "Today you got stopped by a reporter who asked you about your stance on LGBTQ issues, in particular about how you would approach transgender issues as governor. What do you tell her?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1065,
        "fields": {
            "description": "While not a top priority this cycle, how do you plan to address gun control as Governor of New Jersey?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1069,
        "fields": {
            "description": "Jack Ciattarelli has been attacking your stance on the Immigrant Trust Directive throughout the campaign. How do you clarify your stance?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1072,
        "fields": {
            "priority": -4,
            "description": "You've talked on the trail about your military background, honesty, and transparency. Is there anything you'd like to spend some time messaging on?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1059,
        "fields": {
            "description": "The first debate between you and Jack Ciattarelli as ordained by New Jersey law is scheduled for tonight. How do you plan to face him?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1053,
        "fields": {
            "description": "Just a few days after the debate one of Ciattarelli's allies got their hands on private military records from 1994, mentioning that you were barred from walking with your graduating class at the USNA for failing to report cheating on a test. How will your campaign respond to these leaks?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1057,
        "fields": {
            "description": "One of the unique factors of education issues in New Jersey is the state's over 500 school districts. This has become a point of debate this election, with advocates for consolidation arguing it would save costs, address historic inequality, and improve education outcomes. What approach will you take to the issue?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1060,
        "fields": {
            "description": "Healthcare policy is a quintessential part of any Democratic campaign. Which part of your healthcare platform do you plan to emphasize?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1068,
        "fields": {
            "description": "The Lieutenant Governor's debate is scheduled for today. How should we prepare Dr. Caldwell against his opponent?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1066,
        "fields": {
            "priority": -7,
            "description": "The final debate between you and Jack Ciattarelli is just a few hours away. What will you do in this final confrontation as you both give your closing message to voters?"
        }
    },
    {
        "model": "campaign_trail.question",
        "pk": 1067,
        "fields": {
            "priority": -6,
            "description": "Well, this is it. The final stretch. Barrack Obama has found time to visit Virginia and New Jersey to lend a helping hand, what message would you like to emphasize to bookend your campaign?"
        }
    }
];

campaignTrail_temp.answers_json = [
    {
        "model": "campaign_trail.answer",
        "pk": 5139,
        "fields": {
            "question": 1042,
            "description": "We need to tie Ciattarelli to Trump. His approval rating is cratering and despite Jack's attempts to market himself as a New Jersey style Republican we have ways to point out that he's MAGA through and through."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5140,
        "fields": {
            "question": 1042,
            "description": "We're going to run a positive campaign spotlighting my personal record and biography fighting for this country. We want to make a broad appeal so we'll avoid emphasizing specifics that could turn people off."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5141,
        "fields": {
            "question": 1042,
            "description": "We're going to take an aggressive campaign schedule meeting with voters across the state, addressing everyone's concerns and showing that we're focused on solutions."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5142,
        "fields": {
            "question": 1042,
            "description": "We need to sit back and consolidate, Ciattarelli is actually making inroads with in-state fundraising. We need to call up our donors and phone our out of state allies to widen the gap."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5143,
        "fields": {
            "question": 1043,
            "description": "Well obviously we have to have order at our southern border, and I support increasing security measures, but the way we've seen the Trump administration handle these issues is clearly not the way to go about it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5144,
        "fields": {
            "question": 1043,
            "description": "I am going to speak clearly and plainly when I say that the way Donald Trump is treating immigrants is wrong. They are good, honest, hardworking people who want the same things as you and I. When I am governor I will fight back against the administration's assault on immigrants."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5145,
        "fields": {
            "question": 1043,
            "description": "I walked the walk in keeping this country safe when I was in the US Navy. When we talk about keeping our state safe we should be going after the worst of the worst, drug dealers, killers, and sex criminals, not working families."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5146,
        "fields": {
            "question": 1043,
            "description": "I think it's best if we not talk about this, clearly the GOP hit on something real with voters last year. We need to recalibrate, keep quiet on the issue."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5147,
        "fields": {
            "question": 1044,
            "description": "This bill is absolutely disgraceful, it strips over $1 trillion dollars from our social safety net to fund a tax cut for the wealthiest. I stand firm in my opposition to it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5148,
        "fields": {
            "question": 1044,
            "description": "We're not really going to talk about it. Don't get me wrong, I personally oppose it, but this race is about New Jersey, not Washington."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5151,
        "fields": {
            "question": 1045,
            "description": "We're going to completely freeze new construction on data centers. That's right, you heard me, a complete and total freeze. These companies are destroying our environment and polluting our water with these constructions, and we're putting a stop to it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5152,
        "fields": {
            "question": 1045,
            "description": "We aren't going to talk about this issue during the campaign. No matter what I say it will push away some type of voter, best to leave it for after the election."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5153,
        "fields": {
            "question": 1045,
            "description": "These data centers create lots of well paying jobs for New Jersey workers, and as governor I hope to see these projects flourish so that we can all share in this prosperity."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5154,
        "fields": {
            "question": 1045,
            "description": "We're releasing a policy plan detailing a balanced approach to this issue. When I take office we're going to make sure that these data centers are paying their fair share on energy costs, meeting certain environmental standards, and creating opportunities for New Jersey communities."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5155,
        "fields": {
            "question": 1046,
            "description": "Let's spend some time in South Jersey, hitting Camden and neighboring counties."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5156,
        "fields": {
            "question": 1046,
            "description": "We're going to rally in North Jersey with local leaders as part of our get out the vote effort."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5157,
        "fields": {
            "question": 1046,
            "description": "Let's drive down the shore for the day, showing we're campaigning for every voter in the state."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5170,
        "fields": {
            "question": 1051,
            "description": "Well I can’t see a scenario where every two or four years we’re redistricting. I can’t see a scenario where that makes life better for anybody. "
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5171,
        "fields": {
            "question": 1051,
            "description": "Texas is going forward with a scheme to steal 5 seats under direct orders from Donald Trump. While we are opposed to gerrymandering on principle we can't just unilaterally disarm."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5172,
        "fields": {
            "question": 1051,
            "description": "I promise that as governor I will not sign off on gerrymandering. It's a zero sum game where the losers are the voters. People should pick their politicians, not the other way around."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5173,
        "fields": {
            "question": 1052,
            "description": "When I take office I will declare a state of emergency to immediately freeze price hikes, upgrade our infrastructure, and force PJM to open up their books. My opponent only has attacks, I have solutions."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5174,
        "fields": {
            "question": 1052,
            "description": "Ciattarelli and his allies have no way to address our state's problems, all they can think about is scrapping green energy projects which would actually drive up prices even more."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5175,
        "fields": {
            "question": 1052,
            "description": "I plan to build our way out of this crisis with new power projects across the state which will create jobs and drive down prices for consumers."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5176,
        "fields": {
            "question": 1053,
            "description": "Let's set the record straight. There was a test at the school that was stolen. I did not realize that it was stolen. I took the test afterwards. I didn't come forward with that information, and when asked, I gave all the information I had, but as I mentioned, I come from an incredibly accountable place, so I didn't walk."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5177,
        "fields": {
            "question": 1053,
            "description": "This is just another way in which the Trump administration is targeting political opponents with an absolute disregard for the law. I'm appalled that the Ciattarelli campaign would try to use illegally obtained records to smear me."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5184,
        "fields": {
            "question": 1055,
            "description": "Once again, President Trump is using our service members and law enforcement for political games to distract from his disastrous policies. Violent crime has fallen steadily over the last two years but Trump never lets facts get in the way. He’d rather use our military as a prop to further his own political agenda."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5185,
        "fields": {
            "question": 1055,
            "description": "These kinds of actions make everyone less safe, deploying armed soldiers to take over the responsibilities of law enforcement sets a dangerous precedent, one that I will not let establish itself in New Jersey. I hope my opponent can say the same."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5189,
        "fields": {
            "question": 1057,
            "description": "The current system we have in our state is unsustainable. The fragmentation of our education system drives up property taxes and creates significant administrative overhead. I would support consolidating smaller districts as governor."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5190,
        "fields": {
            "question": 1057,
            "description": "While I think there are some issues caused by the fragmentation of school districts in our state, forced consolidation is a step too far in my view. I would prefer to see districts merge voluntarily, and would oversee as smooth a transition as possible."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5191,
        "fields": {
            "question": 1057,
            "description": "New Jersey's public schools are some of the most segregated in the United States. Merging school districts would be a step toward addressing historic inequality in our state, combined with other initiatives we have such as our public school choice program"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5196,
        "fields": {
            "question": 1059,
            "description": "We're going to have him on camera as much as we can supporting Trump. We'll bring up how he's hurting our state early and often, letting the audience see Ciattarelli's support for the president."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5197,
        "fields": {
            "question": 1059,
            "description": "Let's brush up on some policy specifics, making sure our lines on affordability and housing are well rehearsed. We don't want to get needled here."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5198,
        "fields": {
            "question": 1059,
            "description": "We're going to take the attack to Ciattarelli, try to draw a character contrast. This persona he's putting on is painfully fake and we're gonna punch right through it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5199,
        "fields": {
            "question": 1059,
            "description": "If we can just hold him to a draw I'd be comfortable with that. We hold a sufficient lead right now, just stopping him from building momentum is enough."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5200,
        "fields": {
            "question": 1060,
            "description": "When we get to Trenton next year I have a plan to cap prescription drug costs and lower insurance rates by taking on insurance companies that try to pick the pockets of New Jerseyans with unexplained rate hikes."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5201,
        "fields": {
            "question": 1060,
            "description": "Let's roll out a platform that promises a new program to ensure near universal coverage before the end of the decade. Most Jerseyans support expanding access, so that's what we're going to do starting next year."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5202,
        "fields": {
            "question": 1060,
            "description": "If my opponent gets his way this November, you and your family could see costs skyrocket because he'll go along with whatever the Trump administration wants. We've seen Washington try to gut the ACA, and make no mistake that Ciattarelli won't fight it."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5220,
        "fields": {
            "question": 1065,
            "description": "Gun violence is a scourge on our country and state, as governor I would seek to uphold and expand upon current restrictions that prevent these weapons from getting into the wrong hands."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5221,
        "fields": {
            "question": 1065,
            "description": "We already have strong laws in our state that address access to firearms, I would mostly focus on equipping law enforcement and mental health services with the tools needed to prevent gun violence."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5222,
        "fields": {
            "question": 1065,
            "description": "I think what we have right now works, but I would be open to adjusting the law so that it doesn't squeeze law abiding gun owners as much. I believe in the right to bear arms."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5223,
        "fields": {
            "question": 1065,
            "description": "I've fought to keep Jerseyans safe my whole career. Anyone can lookup my voting record in congress to see that I'm the candidate who will be tough on gun violence."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5224,
        "fields": {
            "question": 1066,
            "description": "Jack tried to air out my history in the U.S Naval Academy, but he hasn't been entirely honest with voters about his past. Let's bring up Galen publishing."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5225,
        "fields": {
            "question": 1066,
            "description": "I see no reason to play this aggressively. We'll just sit back, make a couple comments about the president, brush up on our proposals."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5226,
        "fields": {
            "question": 1066,
            "description": "Let's keep the conversation on affordability, talking about our plans to deliver relief for New Jersey families."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5227,
        "fields": {
            "question": 1067,
            "description": "Let's finish off by reminding people that I am the candidate who will fight Donald Trump and MAGA extremism while my opponent won't."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5228,
        "fields": {
            "question": 1067,
            "description": "We should mostly focus on our affordability agenda in our last pitch, polls are showing that it's voters #1 issue this cycle."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5229,
        "fields": {
            "question": 1067,
            "description": "Let's just rely on his personal brand, voters like him and that's what matters. That's the whole reason we brought him down specifically!"
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5231,
        "fields": {
            "question": 1068,
            "description": "It may not be his ballpark, but maybe he could throw Gannon off with some unexpected attacks. Let's drill a few rhetorical tactics before the debate."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5232,
        "fields": {
            "question": 1068,
            "description": "Defend, defend, defend. We need to deny the Ciattarelli campaign the opportunity to gain any ground, make sure Dale's prepared for any line of questioning."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5233,
        "fields": {
            "question": 1068,
            "description": "Really I don't think we need to meddle here, Dale's a smart guy. Just let him speak his mind and we should be fine."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5235,
        "fields": {
            "question": 1069,
            "description": "I strongly support the directive, our local police departments cooperating with federal immigration enforcement would erode community trust. We want to make sure that everyone feels safe cooperating with law enforcement."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5236,
        "fields": {
            "question": 1069,
            "description": "This is a plan that's working, and I think these protections are important but I can't say for certain that I would sign it into law. Doing so could open it up to legal challenges, and our top priority is always going to be to follow the law and constitution."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5237,
        "fields": {
            "question": 1069,
            "description": "I can't say I support this policy. Ultimately our law enforcement agencies should be free to make the decisions that they decide best serve their local communities."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5246,
        "fields": {
            "question": 1072,
            "description": "When I become governor I pledge to create a New Jersey Report Card, where anyone can go online and see how the state is spending taxpayer dollars."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5247,
        "fields": {
            "question": 1072,
            "description": "I'm going to release my tax returns so that voters can see I have nothing to hide. Ciattarelli hasn't released his in 10 years, I call on him to follow my example."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5248,
        "fields": {
            "question": 1072,
            "description": "Transparency isn't just a slogan, it's a principle that when applied assures us of fairness and equality. I want to extend that to the workplace by strengthening the NJPBTA so that employees can be more informed about compensation fairness."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5249,
        "fields": {
            "question": 1072,
            "description": "When I go to Trenton next year I promise that I will fight for New Jersey's consumers by tackling deceptive business practices. We will stop companies skimming off the top through junk and hidden fees, putting money back in your pocket."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 5262,
        "fields": {
            "question": 1077,
            "description": "My voting record shows that I'm a supporter of equality for transgender New Jerseyans. I have opposed measures that would force schools to out students or restrict healthcare access, and I would continue to do so as governor."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21122,
        "fields": {
            "question": 1051,
            "description": "I think it's best if we don't talk about this on the trail, anything I say could be used against me here."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21130,
        "fields": {
            "question": 1055,
            "description": "I served this country as a helicopter pilot in the U.S navy, so seeing our troops be used as props to serve the ego of a man who dodged the draft, to punish his enemies, it hurts me on a personal level. I know what it looks like to keep Americans safe, and that is not what this is."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21167,
        "fields": {
            "question": 1077,
            "description": "Wave her away, I don't want to talk about this."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21168,
        "fields": {
            "question": 1077,
            "description": "I am a supporter of gay rights, however on some issues like males competing in women's sports I think fairness also needs to be a part of the question."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21179,
        "fields": {
            "question": 1077,
            "description": "New Jersey is one of the most accepting and safest states in the country to be LGBTQ, and that is something I take pride in. I would like to keep our state moving in this direction and would support codifying current protections that aren't on the books yet."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21211,
        "fields": {
            "question": 1046,
            "description": "I'd rather just spend this time calling up our allies and keeping our warchest full."
        }
    },
    {
        "model": "campaign_trail.answer",
        "pk": 21245,
        "fields": {
            "question": 1066,
            "description": "We've built up a comfortable lead, the last thing we should do is invite destabilization at the 11th hour. Let's just play it as safe as we can."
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
            "state_multiplier": 0.85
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
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20940,
        "fields": {
            "candidate": 1001,
            "state": 20849,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20941,
        "fields": {
            "candidate": 1001,
            "state": 20855,
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20942,
        "fields": {
            "candidate": 1001,
            "state": 20861,
            "state_multiplier": 0.85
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
            "state_multiplier": 0.85
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20945,
        "fields": {
            "candidate": 1001,
            "state": 20879,
            "state_multiplier": 0.95
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20946,
        "fields": {
            "candidate": 1001,
            "state": 20885,
            "state_multiplier": 0.95
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20947,
        "fields": {
            "candidate": 1001,
            "state": 20891,
            "state_multiplier": 0.95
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
            "state_multiplier": 0.85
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
            "state_multiplier": 0.85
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
            "state_multiplier": 0.85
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
            "state_multiplier": 1.25
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20956,
        "fields": {
            "candidate": 1002,
            "state": 20819,
            "state_multiplier": 4.65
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
            "state_multiplier": 1.34
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20959,
        "fields": {
            "candidate": 1002,
            "state": 20837,
            "state_multiplier": 89
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20960,
        "fields": {
            "candidate": 1002,
            "state": 20843,
            "state_multiplier": 1.1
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
            "state_multiplier": 2.2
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
            "state_multiplier": 1.55
        }
    },
    {
        "model": "campaign_trail.candidate_state_multiplier",
        "pk": 20965,
        "fields": {
            "candidate": 1002,
            "state": 20873,
            "state_multiplier": 1.15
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
            "state_multiplier": 1.08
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
            "state_multiplier": 1.1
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
            "state_multiplier": 1.35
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
        "pk": 3086,
        "fields": {
            "answer": 5153,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3096,
        "fields": {
            "answer": 5229,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.035
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3100,
        "fields": {
            "answer": 5246,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3101,
        "fields": {
            "answer": 5247,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3102,
        "fields": {
            "answer": 5248,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3103,
        "fields": {
            "answer": 5249,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3131,
        "fields": {
            "answer": 5143,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3132,
        "fields": {
            "answer": 5144,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3134,
        "fields": {
            "answer": 5151,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3135,
        "fields": {
            "answer": 5153,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3136,
        "fields": {
            "answer": 5154,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3137,
        "fields": {
            "answer": 5171,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3138,
        "fields": {
            "answer": 5172,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3139,
        "fields": {
            "answer": 5174,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3144,
        "fields": {
            "answer": 5185,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3147,
        "fields": {
            "answer": 5191,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3150,
        "fields": {
            "answer": 5198,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3157,
        "fields": {
            "answer": 5228,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3181,
        "fields": {
            "answer": 5147,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3183,
        "fields": {
            "answer": 5191,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3202,
        "fields": {
            "answer": 5147,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3203,
        "fields": {
            "answer": 5171,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3210,
        "fields": {
            "answer": 5200,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3211,
        "fields": {
            "answer": 5201,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3285,
        "fields": {
            "answer": 5141,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3286,
        "fields": {
            "answer": 5142,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3287,
        "fields": {
            "answer": 5148,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3288,
        "fields": {
            "answer": 5148,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3291,
        "fields": {
            "answer": 5151,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.035
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3293,
        "fields": {
            "answer": 5185,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.025
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3316,
        "fields": {
            "answer": 5220,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3317,
        "fields": {
            "answer": 5222,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3318,
        "fields": {
            "answer": 5223,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3319,
        "fields": {
            "answer": 5224,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3320,
        "fields": {
            "answer": 5225,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3323,
        "fields": {
            "answer": 5227,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3324,
        "fields": {
            "answer": 5233,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3325,
        "fields": {
            "answer": 5235,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.035
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3327,
        "fields": {
            "answer": 5236,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.002
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 3328,
        "fields": {
            "answer": 5237,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.04
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21057,
        "fields": {
            "answer": 5139,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21058,
        "fields": {
            "answer": 5140,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21065,
        "fields": {
            "answer": 5142,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21071,
        "fields": {
            "answer": 5145,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21074,
        "fields": {
            "answer": 5146,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21075,
        "fields": {
            "answer": 5146,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21094,
        "fields": {
            "answer": 5157,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21103,
        "fields": {
            "answer": 5170,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21132,
        "fields": {
            "answer": 21130,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21141,
        "fields": {
            "answer": 5184,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21142,
        "fields": {
            "answer": 5173,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21144,
        "fields": {
            "answer": 5175,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21172,
        "fields": {
            "answer": 5262,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21175,
        "fields": {
            "answer": 21167,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21177,
        "fields": {
            "answer": 21168,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.06
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21181,
        "fields": {
            "answer": 21179,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.014
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21187,
        "fields": {
            "answer": 5221,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.012
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21195,
        "fields": {
            "answer": 5196,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.03
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21196,
        "fields": {
            "answer": 5196,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21200,
        "fields": {
            "answer": 5189,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21209,
        "fields": {
            "answer": 5143,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.015
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21213,
        "fields": {
            "answer": 21211,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21229,
        "fields": {
            "answer": 5202,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21230,
        "fields": {
            "answer": 5202,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21236,
        "fields": {
            "answer": 5237,
            "candidate": 1001,
            "affected_candidate": 1005,
            "global_multiplier": 0.2
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21241,
        "fields": {
            "answer": 5224,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": -0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21244,
        "fields": {
            "answer": 21168,
            "candidate": 1001,
            "affected_candidate": 1005,
            "global_multiplier": 0.2
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21247,
        "fields": {
            "answer": 21245,
            "candidate": 1001,
            "affected_candidate": 1002,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21248,
        "fields": {
            "answer": 5227,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": 0.02
        }
    },
    {
        "model": "campaign_trail.answer_score_global",
        "pk": 21249,
        "fields": {
            "answer": 5190,
            "candidate": 1001,
            "affected_candidate": 1001,
            "global_multiplier": -0.005
        }
    }
];

campaignTrail_temp.answer_score_issue_json = [
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2639,
        "fields": {
            "answer": 5139,
            "issue": 101,
            "issue_score": 0.5,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2650,
        "fields": {
            "answer": 5153,
            "issue": 100,
            "issue_score": -0.4,
            "issue_importance": 4
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2651,
        "fields": {
            "answer": 5154,
            "issue": 100,
            "issue_score": 0.4,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2653,
        "fields": {
            "answer": 5154,
            "issue": 102,
            "issue_score": -0.8,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2658,
        "fields": {
            "answer": 5171,
            "issue": 100,
            "issue_score": 0.7,
            "issue_importance": 5
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2659,
        "fields": {
            "answer": 5172,
            "issue": 101,
            "issue_score": 0.6,
            "issue_importance": 3
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2661,
        "fields": {
            "answer": 5174,
            "issue": 102,
            "issue_score": -0.3,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2662,
        "fields": {
            "answer": 5175,
            "issue": 102,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2683,
        "fields": {
            "answer": 5200,
            "issue": 102,
            "issue_score": -0.65,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2684,
        "fields": {
            "answer": 5201,
            "issue": 100,
            "issue_score": 0.7,
            "issue_importance": 4
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2685,
        "fields": {
            "answer": 5201,
            "issue": 102,
            "issue_score": -0.65,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2818,
        "fields": {
            "answer": 5139,
            "issue": 104,
            "issue_score": 0.5,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2819,
        "fields": {
            "answer": 5140,
            "issue": 100,
            "issue_score": 0.4,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2825,
        "fields": {
            "answer": 5141,
            "issue": 102,
            "issue_score": -0.65,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2833,
        "fields": {
            "answer": 5143,
            "issue": 100,
            "issue_score": -0.2,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2834,
        "fields": {
            "answer": 5144,
            "issue": 100,
            "issue_score": 0.6,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2856,
        "fields": {
            "answer": 5191,
            "issue": 100,
            "issue_score": 0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2860,
        "fields": {
            "answer": 5196,
            "issue": 101,
            "issue_score": 0.4,
            "issue_importance": 6
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2882,
        "fields": {
            "answer": 5220,
            "issue": 100,
            "issue_score": 0.6,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2883,
        "fields": {
            "answer": 5221,
            "issue": 100,
            "issue_score": 0.4,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2884,
        "fields": {
            "answer": 5222,
            "issue": 100,
            "issue_score": -0.2,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2887,
        "fields": {
            "answer": 5231,
            "issue": 102,
            "issue_score": -0.6,
            "issue_importance": 0.33
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2890,
        "fields": {
            "answer": 5235,
            "issue": 100,
            "issue_score": 0.7,
            "issue_importance": 2
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2891,
        "fields": {
            "answer": 5235,
            "issue": 104,
            "issue_score": 0.7,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2893,
        "fields": {
            "answer": 5236,
            "issue": 104,
            "issue_score": 0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 2895,
        "fields": {
            "answer": 5237,
            "issue": 104,
            "issue_score": -0.5,
            "issue_importance": 1
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21068,
        "fields": {
            "answer": 5148,
            "issue": 101,
            "issue_score": -0.5,
            "issue_importance": 5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21069,
        "fields": {
            "answer": 5143,
            "issue": 104,
            "issue_score": -0.5,
            "issue_importance": 0.5,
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
            "issue": 104,
            "issue_score": 0.7,
            "issue_importance": 5,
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
            "issue_score": 0.5,
            "issue_importance": 2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21073,
        "fields": {
            "answer": 5145,
            "issue": 104,
            "issue_score": 0.7,
            "issue_importance": 3,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21082,
        "fields": {
            "answer": 5151,
            "issue": 100,
            "issue_score": 0.7,
            "issue_importance": 4,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21087,
        "fields": {
            "answer": 5153,
            "issue": 102,
            "issue_score": 0.8,
            "issue_importance": 6,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21102,
        "fields": {
            "answer": 5147,
            "issue": 101,
            "issue_score": 0.5,
            "issue_importance": 5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21104,
        "fields": {
            "answer": 5170,
            "issue": 100,
            "issue_score": 0.3,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21121,
        "fields": {
            "answer": 5171,
            "issue": 101,
            "issue_score": 0.65,
            "issue_importance": 6,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21124,
        "fields": {
            "answer": 5170,
            "issue": 101,
            "issue_score": 0.6,
            "issue_importance": 3,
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
            "issue": 101,
            "issue_score": 0.6,
            "issue_importance": 3,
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
            "issue_score": 0.5,
            "issue_importance": 5,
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
            "issue_score": 0.45,
            "issue_importance": 4,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21140,
        "fields": {
            "answer": 5184,
            "issue": 101,
            "issue_score": 0.4,
            "issue_importance": 4,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21143,
        "fields": {
            "answer": 5173,
            "issue": 102,
            "issue_score": -0.65,
            "issue_importance": 4,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21173,
        "fields": {
            "answer": 5262,
            "issue": 103,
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
        "pk": 21176,
        "fields": {
            "answer": 21167,
            "issue": 103,
            "issue_score": -0.3,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21178,
        "fields": {
            "answer": 21168,
            "issue": 103,
            "issue_score": -0.7,
            "issue_importance": 3,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21182,
        "fields": {
            "answer": 21179,
            "issue": 103,
            "issue_score": 0.6,
            "issue_importance": 2,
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
            "issue_score": 0.4,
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
            "issue": 102,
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
        "pk": 21199,
        "fields": {
            "answer": 5196,
            "issue": 101,
            "issue_score": 0.8,
            "issue_importance": 6,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21202,
        "fields": {
            "answer": 5190,
            "issue": 100,
            "issue_score": -0.5,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21203,
        "fields": {
            "answer": 5189,
            "issue": 100,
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
        "pk": 21204,
        "fields": {
            "answer": 5191,
            "issue": 103,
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
        "pk": 21205,
        "fields": {
            "answer": 5191,
            "issue": 102,
            "issue_score": -0.8,
            "issue_importance": 1,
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
            "issue": 102,
            "issue_score": -0.8,
            "issue_importance": 3,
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
        "pk": 21208,
        "fields": {
            "answer": 5142,
            "issue": 102,
            "issue_score": 0,
            "issue_importance": 2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21210,
        "fields": {
            "answer": 5151,
            "issue": 102,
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
        "pk": 21214,
        "fields": {
            "answer": 5246,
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
        "pk": 21216,
        "fields": {
            "answer": 5248,
            "issue": 102,
            "issue_score": -0.8,
            "issue_importance": 2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21217,
        "fields": {
            "answer": 5249,
            "issue": 102,
            "issue_score": -0.8,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21227,
        "fields": {
            "answer": 5146,
            "issue": 104,
            "issue_score": -0.5,
            "issue_importance": 0.5,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21231,
        "fields": {
            "answer": 5202,
            "issue": 102,
            "issue_score": -0.65,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21232,
        "fields": {
            "answer": 5202,
            "issue": 101,
            "issue_score": 0.6,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21238,
        "fields": {
            "answer": 5225,
            "issue": 101,
            "issue_score": 0.65,
            "issue_importance": 1,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21239,
        "fields": {
            "answer": 5226,
            "issue": 102,
            "issue_score": -0.6,
            "issue_importance": 0.2,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21240,
        "fields": {
            "answer": 5227,
            "issue": 101,
            "issue_score": 0.55,
            "issue_importance": 3,
            "affected_candidate": null,
            "affected_candidate_shift": 0,
            "affected_state": null,
            "affected_state_shift": 0
        }
    },
    {
        "model": "campaign_trail.answer_score_issue",
        "pk": 21242,
        "fields": {
            "answer": 5228,
            "issue": 102,
            "issue_score": -0.65,
            "issue_importance": 3,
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
        "pk": 21059,
        "fields": {
            "answer": 5141,
            "state": 20807,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21060,
        "fields": {
            "answer": 5141,
            "state": 20825,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21061,
        "fields": {
            "answer": 5141,
            "state": 20843,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21062,
        "fields": {
            "answer": 5141,
            "state": 20897,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21063,
        "fields": {
            "answer": 5141,
            "state": 20909,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21064,
        "fields": {
            "answer": 5141,
            "state": 20921,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21077,
        "fields": {
            "answer": 5151,
            "state": 20807,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21078,
        "fields": {
            "answer": 5151,
            "state": 20825,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21079,
        "fields": {
            "answer": 5151,
            "state": 20843,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21080,
        "fields": {
            "answer": 5151,
            "state": 20897,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21081,
        "fields": {
            "answer": 5151,
            "state": 20909,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.008
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21088,
        "fields": {
            "answer": 5155,
            "state": 20879,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21089,
        "fields": {
            "answer": 5155,
            "state": 20885,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21090,
        "fields": {
            "answer": 5155,
            "state": 20891,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21091,
        "fields": {
            "answer": 5156,
            "state": 20837,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21092,
        "fields": {
            "answer": 5156,
            "state": 20867,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21093,
        "fields": {
            "answer": 5156,
            "state": 20819,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21100,
        "fields": {
            "answer": 5157,
            "state": 20927,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21101,
        "fields": {
            "answer": 5157,
            "state": 20921,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21126,
        "fields": {
            "answer": 5172,
            "state": 20831,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21127,
        "fields": {
            "answer": 5172,
            "state": 20885,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21128,
        "fields": {
            "answer": 5172,
            "state": 20903,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21129,
        "fields": {
            "answer": 5172,
            "state": 20915,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21135,
        "fields": {
            "answer": 21130,
            "state": 20831,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21136,
        "fields": {
            "answer": 21130,
            "state": 20885,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21137,
        "fields": {
            "answer": 21130,
            "state": 20903,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21138,
        "fields": {
            "answer": 21130,
            "state": 20915,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21153,
        "fields": {
            "answer": 5171,
            "state": 20807,
            "candidate": 1001,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21154,
        "fields": {
            "answer": 5171,
            "state": 20825,
            "candidate": 1001,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21155,
        "fields": {
            "answer": 5171,
            "state": 20843,
            "candidate": 1001,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21156,
        "fields": {
            "answer": 5171,
            "state": 20897,
            "candidate": 1001,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21157,
        "fields": {
            "answer": 5171,
            "state": 20909,
            "candidate": 1001,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21158,
        "fields": {
            "answer": 5171,
            "state": 20921,
            "candidate": 1001,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21159,
        "fields": {
            "answer": 5171,
            "state": 20927,
            "candidate": 1001,
            "affected_candidate": 1002,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21160,
        "fields": {
            "answer": 5171,
            "state": 20813,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21161,
        "fields": {
            "answer": 5171,
            "state": 20819,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21162,
        "fields": {
            "answer": 5171,
            "state": 20855,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21163,
        "fields": {
            "answer": 5171,
            "state": 20861,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21164,
        "fields": {
            "answer": 5171,
            "state": 20867,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21165,
        "fields": {
            "answer": 5171,
            "state": 20879,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21166,
        "fields": {
            "answer": 5171,
            "state": 20837,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21174,
        "fields": {
            "answer": 5262,
            "state": 20837,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.005
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21183,
        "fields": {
            "answer": 21179,
            "state": 20837,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21184,
        "fields": {
            "answer": 21179,
            "state": 20855,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21185,
        "fields": {
            "answer": 21179,
            "state": 20867,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21189,
        "fields": {
            "answer": 5223,
            "state": 20813,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21190,
        "fields": {
            "answer": 5223,
            "state": 20831,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21191,
        "fields": {
            "answer": 5223,
            "state": 20849,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21192,
        "fields": {
            "answer": 5223,
            "state": 20873,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21193,
        "fields": {
            "answer": 5223,
            "state": 20885,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21194,
        "fields": {
            "answer": 5223,
            "state": 20891,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": 0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21218,
        "fields": {
            "answer": 5146,
            "state": 20813,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21219,
        "fields": {
            "answer": 5146,
            "state": 20819,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21220,
        "fields": {
            "answer": 5146,
            "state": 20831,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21221,
        "fields": {
            "answer": 5146,
            "state": 20837,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21222,
        "fields": {
            "answer": 5146,
            "state": 20849,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21223,
        "fields": {
            "answer": 5146,
            "state": 20855,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21224,
        "fields": {
            "answer": 5146,
            "state": 20861,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21225,
        "fields": {
            "answer": 5146,
            "state": 20867,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    },
    {
        "model": "campaign_trail.answer_score_state",
        "pk": 21226,
        "fields": {
            "answer": 5146,
            "state": 20873,
            "candidate": 1001,
            "affected_candidate": 1001,
            "state_multiplier": -0.01
        }
    }
];

campaignTrail_temp.answer_feedback_json = [
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2620,
        "fields": {
            "answer": 5139,
            "candidate": 1001,
            "answer_feedback": "There's nothing wrong with this strategy. Polls show Ciattarelli trailing not too far behind, but bringing the conversation to Trump is a good way to blunt his momentum."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2621,
        "fields": {
            "answer": 5140,
            "candidate": 1001,
            "answer_feedback": "It's never a bad thing to mention your service, and your bipartisan credentials play well in certain counties, but you'll have to do more to excite your base and win policy-minded voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2622,
        "fields": {
            "answer": 5141,
            "candidate": 1001,
            "answer_feedback": "While not exactly a new way of doing campaigns this actually plays even better than usual in the current environment. Showing up to listen in places like Salem helps you peel off some would be Ciattarelli voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2623,
        "fields": {
            "answer": 5142,
            "candidate": 1001,
            "answer_feedback": "Your absence from the campaign is noted, but it is true that Ciattarelli's fundraising abilities are at least a little concerning. You manage to widen the gap, but some of your advisors think you're leaving something on the table in the early days of the campaign."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2624,
        "fields": {
            "answer": 5143,
            "candidate": 1001,
            "answer_feedback": "I'm sure you mean well, but this isn't very reassuring for immigrant communities in the state."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2625,
        "fields": {
            "answer": 5144,
            "candidate": 1001,
            "answer_feedback": "You gave an impassioned defense, and lots of immigrants are glad to hear someone sticking up for them. Some pundits will criticize this response, but voters who are starting to fear what immigration enforcement looks like in the 2020s are listening."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2626,
        "fields": {
            "answer": 5145,
            "candidate": 1001,
            "answer_feedback": "Way to tie in a biographical mention. This approach is more specific and reassures immigrant voters while leaving room for centrist voters to feel like they're taking the middle position."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2627,
        "fields": {
            "answer": 5146,
            "candidate": 1001,
            "answer_feedback": "Your silence is noted by the immigrant community that makes up a quarter of the state. While this answer doesn't exactly drive them to the Republicans you're still abandoning a core constituency."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2628,
        "fields": {
            "answer": 5147,
            "candidate": 1001,
            "answer_feedback": "Public opinion is against this bill, and there's no way you can't oppose it as a Democrat. It doesn't help Republicans that Ciattarelli comes out swinging so strongly for it now that you've emphasized the ACA / Medicaid cuts."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2629,
        "fields": {
            "answer": 5148,
            "candidate": 1001,
            "answer_feedback": "Uh... what? You voted AGAINST the bill, and now you're not going to talk about it?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2632,
        "fields": {
            "answer": 5151,
            "candidate": 1001,
            "answer_feedback": "This response is a bit ahead of the curve, and it hardens big tech against your campaign. Maybe it's worth it?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2633,
        "fields": {
            "answer": 5152,
            "candidate": 1001,
            "answer_feedback": "Well, I guess that's technically true. Whatever the case it doesn't seem like this is going to be a top issue this election, and people who have strong opinions on the matter are probably already leaning one way or another."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2634,
        "fields": {
            "answer": 5153,
            "candidate": 1001,
            "answer_feedback": "This... misses the mark... While most voters don't feel that strongly about this issue your position here is disconnected from the mood of the electorate."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2635,
        "fields": {
            "answer": 5154,
            "candidate": 1001,
            "answer_feedback": "This approach works well. While some voters are upset about data centers in general, when you lay out your plan point by point both big business and the voters seem to be okay with it."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2636,
        "fields": {
            "answer": 5155,
            "candidate": 1001,
            "answer_feedback": "You spend the day criss-crossing schools in Burlington, Camden, and Gloucester shaking hands with parents and students."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2637,
        "fields": {
            "answer": 5156,
            "candidate": 1001,
            "answer_feedback": "The rallies go over well, a few people re-run the 2024 playbook and compare yours to Ciattarelli's but he doesn't bite."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2638,
        "fields": {
            "answer": 5157,
            "candidate": 1001,
            "answer_feedback": "You thought the day was a wash as you listened to your interns chatter about how none of the clips were usable when the car stopped for gas at a Wawa. You decided to head in for a drink and on the way helped a senior carry her bags to her car, unknowingly being recorded. The video hits 500k likes on TikTok within a week!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2651,
        "fields": {
            "answer": 5170,
            "candidate": 1001,
            "answer_feedback": "On it's face this statement seems like a repudiation of the suggestion, but when you listen carefully you're actually leaving yourself room to do it \"just this once\". Clever."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2652,
        "fields": {
            "answer": 5171,
            "candidate": 1001,
            "answer_feedback": "This kind of thing is exactly what most Democrats want to hear, especially those in D.C, though it also polarizes the race and energizes Republican turnout. We'll see how this works out."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2653,
        "fields": {
            "answer": 5172,
            "candidate": 1001,
            "answer_feedback": "Well no one can say this stance is unprincipled. Some Democrats are disappointed that New Jersey won't join the fight, but what are they gonna do, vote for the Republican?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2654,
        "fields": {
            "answer": 5173,
            "candidate": 1001,
            "answer_feedback": "This response is well received by voters. Some financial analysts and business groups complain but overall this is a winning message."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2655,
        "fields": {
            "answer": 5174,
            "candidate": 1001,
            "answer_feedback": "This is a fine attack on your opponent, but you should probably talk more about your own plan to fix it. Don't forget that Ciattarelli has spoken in favor of solar and nuclear."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2656,
        "fields": {
            "answer": 5175,
            "candidate": 1001,
            "answer_feedback": "This is a standard supply-side approach that hits the mark with voters who know a bit more about economics, but it doesn't exactly pop. Ciattarelli says that your plan is just more of the same out of Trenton."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2657,
        "fields": {
            "answer": 5176,
            "candidate": 1001,
            "answer_feedback": "Ultimately this scandal doesn't register much with voters, and Ciattarelli's campaign actually receives pushback for using these leaked documents."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2658,
        "fields": {
            "answer": 5177,
            "candidate": 1001,
            "answer_feedback": "Ultimately this scandal doesn't register much with voters, and Ciattarelli's campaign actually receives pushback for using these leaked documents."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2665,
        "fields": {
            "answer": 5184,
            "candidate": 1001,
            "answer_feedback": "This is a good fact focused response, but some progressives wish you would have spoken about the inherent wrongness in deploying the army in a U.S city during a time of peace."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2666,
        "fields": {
            "answer": 5185,
            "candidate": 1001,
            "answer_feedback": "Your public callout leads to a reporter asking Ciattarelli how he feels about the deployment and he doesn't issue any criticism. When asked if he'd allow Trump to nationalize the New Jersey national guard he can only say \"I'd hope he wouldn't have to\". Yikes."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2669,
        "fields": {
            "answer": 5189,
            "candidate": 1001,
            "answer_feedback": "Tying the state's decentralized education system to higher tax rates is a good strategy that extends appeal to suburban voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2670,
        "fields": {
            "answer": 5191,
            "candidate": 1001,
            "answer_feedback": "This wasn't the most expected approach for you to take on this issue, but this makes your stance harder to attack."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2674,
        "fields": {
            "answer": 5196,
            "candidate": 1001,
            "answer_feedback": "He falls for it hook line and sinker. When you bring up the OBBBA he can't help but start talking about how much he supports the president. He does know Trump lost New Jersey, right?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2675,
        "fields": {
            "answer": 5197,
            "candidate": 1001,
            "answer_feedback": "The two of you have an uneventful debate with minimal name calling, but Ciattarelli also seems to have mostly come with prepared answers. Neither of you really gain any ground."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2676,
        "fields": {
            "answer": 5198,
            "candidate": 1001,
            "answer_feedback": "Ouch. This backfires. Without enough substance your personal digs come off as desperate and mean, bouncing off of Ciattarelli as he smiles and gets a laugh from the audience."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2677,
        "fields": {
            "answer": 5199,
            "candidate": 1001,
            "answer_feedback": "And debate him to a draw you do. He tries to get in a few jabs on you throughout the night but you're able to hit back, denying him the catchup opportunity he needed."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2678,
        "fields": {
            "answer": 5200,
            "candidate": 1001,
            "answer_feedback": "Analysts notice a strong emphasis on lowering costs in your speeches."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2679,
        "fields": {
            "answer": 5201,
            "candidate": 1001,
            "answer_feedback": "This comes entirely out of left field for many, especially Ciattarelli. He's on the news the next day calling your plan a socialist disaster that will kill New Jersey business. Some people question if you can really pay for it, but that's a problem for later."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2684,
        "fields": {
            "answer": 5227,
            "candidate": 1001,
            "answer_feedback": "Barrack gets the memo, tearing into Jack in front of the crowd in Newark. \"Mikie’s opponent has now run for governor three times in a row. I mean, I believe in persistence, but at a certain point, so three times in a row. Other two times, he lost. This time, his strategy is to suck up to Donald Trump\". The crowd loves him."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2685,
        "fields": {
            "answer": 5228,
            "candidate": 1001,
            "answer_feedback": "He steps up to the podium and speaks for a bit before getting to the message. \"The economy has been really good for some of Trump’s billionaire friends, and it’s been good for some well-connected corporations who’ve seen their tax bill go down. But for ordinary families, for you, your neighbors, your friends, costs have not gone down\". He's good."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2686,
        "fields": {
            "answer": 5229,
            "candidate": 1001,
            "answer_feedback": "Barrack smirks at your acknowledgement of his political gold status before starting. \"I don’t know many people who started their careers as a Navy helicopter pilot, went to law school, became a federal prosecutor, all while raising four kids. Apparently that was a little bit too easy, so she then decides to run for Congress\". You can't help but let a slight smile spread across your face."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2692,
        "fields": {
            "answer": 5246,
            "candidate": 1001,
            "answer_feedback": "This proposal doesn't exactly make huge waves, but voters broadly see nothing wrong with this idea."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2693,
        "fields": {
            "answer": 5247,
            "candidate": 1001,
            "answer_feedback": "Taking the attack to your opponent isn't necessarily a bad idea. Ciattarelli eventually obliges before the debate, allowing reporters to look at 10 years of his tax history. Things don't change much."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2694,
        "fields": {
            "answer": 5248,
            "candidate": 1001,
            "answer_feedback": "Some businesses argue that this will increase bureaucracy costs, but workers generally like the idea of knowing more about how much they should be getting paid."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2695,
        "fields": {
            "answer": 5249,
            "candidate": 1001,
            "answer_feedback": "This is a fine stance with bipartisan support that aligns with a broader emerging strategy in the Democratic party."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2711,
        "fields": {
            "answer": 5220,
            "candidate": 1001,
            "answer_feedback": "This is a standard liberal response that does fine in New Jersey."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2712,
        "fields": {
            "answer": 5221,
            "candidate": 1001,
            "answer_feedback": "It's true that New Jersey already has many regulations that restrict gun access, and this position offends nobody."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2713,
        "fields": {
            "answer": 5223,
            "candidate": 1001,
            "answer_feedback": "This is an interesting approach, framing the policies you support as a law and order stance. Expect this to appeal to suburban voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2714,
        "fields": {
            "answer": 5224,
            "candidate": 1001,
            "answer_feedback": "\"You know my opponent likes to talk a lot about being a businessman, but I think what New Jersey doesn't know is much about his business\". He tries to divert the conversation to immigrants, but you bring it back again to how he pushed opioids. He keeps a straight face, but beneath the surface he's uncomfortable. He later says he'll be suing for defamation."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2715,
        "fields": {
            "answer": 5225,
            "candidate": 1001,
            "answer_feedback": "When the two of you are asked how you'd rate the president's performance he says he'd give him an A. He supports everything that he is doing. You couldn't have asked for a better sound bite."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2716,
        "fields": {
            "answer": 5226,
            "candidate": 1001,
            "answer_feedback": "This is where Ciattarelli wanted to keep the debate, and you let him. He tries to hammer you and connect Democratic leadership to the current state of things, but your responses are considerate and measured, managing to blunt any attacks."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2717,
        "fields": {
            "answer": 5233,
            "candidate": 1001,
            "answer_feedback": "Unfortunately it seems like he just wasn't on his game. He starts rambling a bit and can't answer several questions clearly. Good thing hardly anyone watches these..."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2718,
        "fields": {
            "answer": 5235,
            "candidate": 1001,
            "answer_feedback": "This is what progressives and activists were looking to hear, and this stance is becoming more popular with fear of federal immigration enforcement authorities on the rise."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 2719,
        "fields": {
            "answer": 5236,
            "candidate": 1001,
            "answer_feedback": "This is less forceful than some people would have liked, a stronger stance might have done better."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21123,
        "fields": {
            "answer": 21122,
            "candidate": 1001,
            "answer_feedback": "No harm no foul."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21131,
        "fields": {
            "answer": 21130,
            "candidate": 1001,
            "answer_feedback": "Way to hit back! The whole ordeal becomes deeply unpopular soon enough and voters connect to your personal and heartfelt message."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21169,
        "fields": {
            "answer": 5262,
            "candidate": 1001,
            "answer_feedback": "This kind of statement is well received in New Jersey."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21170,
        "fields": {
            "answer": 21167,
            "candidate": 1001,
            "answer_feedback": "Uh, why exactly? The clip circulates online and many take your refusal to answer as a signal that you won't be fighting for queer voters."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21171,
        "fields": {
            "answer": 21168,
            "candidate": 1001,
            "answer_feedback": "\"She said what?!\" Higgins yells in frustration. This is not the kind of statement your supporters were looking to hear."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21180,
        "fields": {
            "answer": 21179,
            "candidate": 1001,
            "answer_feedback": "This is about as progressive an answer as you can give, expect LGBT voters to show up for you in the fall!"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21188,
        "fields": {
            "answer": 5222,
            "candidate": 1001,
            "answer_feedback": "What are you trying to do, make a play for conservative voters?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21201,
        "fields": {
            "answer": 5190,
            "candidate": 1001,
            "answer_feedback": "This is essentially the same thing your opponent is saying."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21212,
        "fields": {
            "answer": 21211,
            "candidate": 1001,
            "answer_feedback": "That works too."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21228,
        "fields": {
            "answer": 5202,
            "candidate": 1001,
            "answer_feedback": "You're bringing the conversation back to Trump which all things considered is probably bad for your opponent."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21233,
        "fields": {
            "answer": 5231,
            "candidate": 1001,
            "answer_feedback": "Surprisingly this works! Gannon makes a statement about leaving \"anything on the table\" with regards to taxes, letting Dale outflank him and come out of the debate a winner."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21234,
        "fields": {
            "answer": 5232,
            "candidate": 1001,
            "answer_feedback": "He stumbles slightly at first but eventually finds his footing, managing to leave viewers at home with no strong impression from the debate."
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21235,
        "fields": {
            "answer": 5237,
            "candidate": 1001,
            "answer_feedback": "...Why would you say that? Did you hit your head?"
        }
    },
    {
        "model": "campaign_trail.answer_feedback",
        "pk": 21246,
        "fields": {
            "answer": 21245,
            "candidate": 1001,
            "answer_feedback": "Jack manages to outmaneuver you, using your cautious style to control the room. Respondents say Jack won 57-43."
        }
    }
];

// [CYOA START]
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

var immigration = 0;

cyoAdventure = function (a) {
    const ans = campaignTrail_temp.player_answers[campaignTrail_temp.player_answers.length - 1];
    e.noCounter = campaignTrail_temp.player_answers.length;

    // +2 immigration
    if ([5144, 5235].includes(ans)) {
        immigration += 2;
    }

    // +1 immigration
    if (ans == 5145) {
        immigration += 1;
    }

    // -2 immigration
    if ([5146, 5237].includes(ans)) {
        immigration -= 2;
    }

    // -1 immigration
    if (ans == 5143) {
        immigration -= 1;
    }
}

// [JETS ENDINGS START]
campaignTrail_temp.multiple_endings = true;

const _tctEndingDefs = [
    {
        "id": 1781991998222,
        "variable": 1,
        "operator": ">",
        "amount": 70,
        "endingTitle": "",
        "endingSubtitle": "",
        "endingText": "<div style=\"    overflow-x: clip;    background: #fff;    width: 80%;    position: relative;    left: 10%;    overflow-y: scroll;    height: 25em;    max-height: 25em;\" class=\"cEnd\"><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 20px;    color: #434040;    font-size: 9px;    text-align: left;    margin-left: 3em;    margin-bottom: 0px;    -webkit-font-smoothing: antialiased;\">World &gt; Americas ● 3 min read</h3><h3 style=\"    font-family: CNN Sans Display W04 Bold;    font-size: 32px;    margin-left: 9px;    padding-left: 10px;    padding-right: 120px;    text-align: left;    border-left: 8px solid #B42D00;    padding-top: 0px;\">Sherrill government exits negotiations as American Crisis enters 3rd month.</h3><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 0em;    color: #434040;    font-size: 8px;    text-align: left;    margin-left: 3.5em;    margin-bottom: -13px;    -webkit-font-smoothing: antialiased;\">FEBRUARY 7, 2026</h3><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1.8em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 2.8em;    -webkit-font-smoothing: antialiased;\">By</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/dsiujijusdgipuj.png\\\" style=\"    border-radius: 100%;    width: 27px;    position: relative;    right: 319px;    top: -21px;\"><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 7.8em;    text-decoration: underline;    position: relative;    top: -58px;    left: -3px;    -webkit-font-smoothing: antialiased;\">John King</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/ojiksdojifoij.png\\\" style=\"    border-radius: 8px;    width: 55em;    position: relative;    bottom: 48px;\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/jnihrgeeouhrgi.png\\\" style=\"    width: 54em;    position: relative;    /* right: 319px; */    top: -194%;\"><h3 style=\"    font-family: 'notoserif';    font-weight: 400;    margin-top: 1em;    color: #6E6E64;    font-size: 9px;    text-align: left;    position: relative;    bottom: 89px;    left: 19px;    -webkit-font-smoothing: antialiased;\">The empty speaker podium in the Brady Press Briefing Room of the White House in Washington, D.C. (Getty Images)</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">Mikie Sherrill, posting last night on @POTUS via Twitter (formerly X), announced that negotiations between the Republican Alliance and the United States Provisional Government have been suspended.</h3><h3 style=\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\">Republican Alliance President, Donald Trump, broke his month long silence a few hours later, though only to express anger with California governor Gavin Newsom. The disputed president has reportedly been very upset with the requisitioning of official social media accounts by the Provisional Government in private conversation.</h3><h3 style=\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\">The late night social media post came as a surprise to many observers, who had assumed Donald Trump was incapacitated by his injuries during the chaotic D.C evacuation in January. Skeptics have cautioned reluctance to take this post as proof of life, however it supports recently leaked intelligence assessments from the 5 Eyes Alliance.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">The announcement of the termination of negotiations between the Provisional Government and Republican Alliance was met with concern from American allies. Mark Rutte, Secretary General of NATO, described the developments as \"disappointing\" and urged both parties to resume talks to peacefully resolve the crisis.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">Calls for calm from allies have elicited different responses from the competing governments. The Democrat led Provisional Government's response has been one of cooperation, heeding calls from Brussels to de-escalate and cease preparations for an invasion of states backing the Republican Alliance. Contrarily suspected acting president J.D Vance castigated NATO leaders in a televised address, denouncing what he referred to as globalist interference in American affairs.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">This all comes as European and Asian countries are reputedly anxious about the loss of United States security guarantees. While neither side has explicitly voided standing defense committments, it's widely expected that the Republican Alliance would not honor existing treaties and that the Provisional Government may be incapable of lending enough assistance to deter adversaries such as the PRC, Russia, and Iran.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">Provisional Government President Mikie Sherrill when asked if diplomacy had been ruled out by reporters at her most recent press conference said that \"We are open to all options in pursuance of the restoration of constitutional order and the cessation of insurrection in all territories of the United States.\"</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;    font-style: italic;\">This is a developing story and will be updated</h3><h3 style=\"    margin-bottom: -22px;    position: relative;    bottom: 78px;    left: 8.2em;    width: 75px;    border-top: 12px solid #d71a1a;\"></h3></div>",
        "endingImage": "",
        "endingHideImage": true,
        "endingSlidesJson": "[\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 70,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    overflow-x: clip;    background: #fff;    width: 80%;    position: relative;    left: 10%;    overflow-y: scroll;    height: 25em;    max-height: 25em;\\\" class=\\\"cEnd\\\"><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 20px;    color: #434040;    font-size: 9px;    text-align: left;    margin-left: 3em;    margin-bottom: 0px;    -webkit-font-smoothing: antialiased;\\\">World &gt; Americas ● 3 min read</h3><h3 style=\\\"    font-family: CNN Sans Display W04 Bold;    font-size: 32px;    margin-left: 9px;    padding-left: 10px;    padding-right: 120px;    text-align: left;    border-left: 8px solid #B42D00;    padding-top: 0px;\\\">Sherrill government exits negotiations as American Crisis enters 3rd month.</h3><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 0em;    color: #434040;    font-size: 8px;    text-align: left;    margin-left: 3.5em;    margin-bottom: -13px;    -webkit-font-smoothing: antialiased;\\\">FEBRUARY 7, 2026</h3><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1.8em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 2.8em;    -webkit-font-smoothing: antialiased;\\\">By</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/dsiujijusdgipuj.png\\\" style=\\\"    border-radius: 100%;    width: 27px;    position: relative;    right: 319px;    top: -21px;\\\"><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 7.8em;    text-decoration: underline;    position: relative;    top: -58px;    left: -3px;    -webkit-font-smoothing: antialiased;\\\">John King</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/ojiksdojifoij.png\\\" style=\\\"    border-radius: 8px;    width: 55em;    position: relative;    /* right: 319px; */    bottom: 48px;\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/jnihrgeeouhrgi.png\\\" style=\\\"    width: 54em;    position: relative;    /* right: 319px; */    top: -194%;\\\"><h3 style=\\\"    font-family: 'notoserif';    font-weight: 400;    margin-top: 1em;    color: #6E6E64;    font-size: 9px;    text-align: left;    position: relative;    bottom: 89px;    left: 19px;    -webkit-font-smoothing: antialiased;\\\">The empty speaker podium in the Brady Press Briefing Room of the White House in Washington, D.C. (Getty Images)</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">Mikie Sherrill, posting last night on @POTUS via Twitter (formerly X), announced that negotiations between the Republican Alliance and the United States Provisional Government have been suspended.</h3><h3 style=\\\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\\\">Republican Alliance President, Donald Trump, broke his month long silence a few hours later, though only to express anger with California governor Gavin Newsom. The disputed president has reportedly been very upset with the requisitioning of official social media accounts by the Provisional Government in private conversation.</h3><h3 style=\\\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\\\">The late night social media post came as a surprise to many observers, who had assumed Donald Trump was incapacitated by his injuries during the chaotic D.C evacuation in January. Skeptics have cautioned reluctance to take this post as proof of life, however it supports recently leaked intelligence assessments from the 5 Eyes Alliance.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">The announcement of the termination of negotiations between the Provisional Government and Republican Alliance was met with concern from American allies. Mark Rutte, Secretary General of NATO, described the developments as \\\"disappointing\\\" and urged both parties to resume talks to peacefully resolve the crisis.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">Calls for calm from allies have elicited different responses from the competing governments. The Democrat led Provisional Government's response has been one of cooperation, heeding calls from Brussels to de-escalate and cease preparations for an invasion of states backing the Republican Alliance. Contrarily suspected acting president J.D Vance castigated NATO leaders in a televised address, denouncing what he referred to as globalist interference in American affairs.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">This all comes as European and Asian countries are reputedly anxious about the loss of United States security guarantees. While neither side has explicitly voided standing defense committments, it's widely expected that the Republican Alliance would not honor existing treaties and that the Provisional Government may be incapable of lending enough assistance to deter adversaries such as the PRC, Russia, and Iran.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">Provisional Government President Mikie Sherrill when asked if diplomacy had been ruled out by reporters at her most recent press conference said that \\\"We are open to all options in pursuance of the restoration of constitutional order and the cessation of insurrection in all territories of the United States.\\\"</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;    font-style: italic;\\\">This is a developing story and will be updated</h3><h3 style=\\\"    margin-bottom: -22px;    position: relative;    bottom: 78px;    left: 8.2em;    width: 75px;    border-top: 12px solid #d71a1a;\\\"></h3></div>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<=\",\n    \"amount\": 39,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    width: 100%;    height: 538px;    object-fit: cover;    background-image: url(https://file.garden/agX089whTUPrNnBb/hujirwesdgpuerpou.png);\\\" class=\\\"cEnd\\\"><h3 style=\\\"    color: #fff;    font-size: 40px;    font-family: 'Times New Roman', serif;    text-shadow: 0 2px 5px #5a5a5a;    padding-top: 0.1em;\\\">Cheattarelli</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"God fuckin' damnit, Ronnie. What's the matter with you? I think I recall using the word 'subtlety' when I asked for your help.\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"Well, how do you know that this wasn't just the, ya know... The will of the people?\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"The will of the--- you fuckin' numbskull! Do you think those bastards in Washington are gonna believe that shit?!\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"I'm sorry boss... I- I-, ya know I...\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"You're fuckin' hopeless. HOPELESS. God fuckin' DAMNIT Ronnie! I-I'm gonna have to leave the country! Once the feds get down here and start snooping around, when they get a whiff of operation bigshot--- I'm through! They'll haul my ass off to the penitentiary!\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"...\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"Just--- just get the fuck outta here. Before I do somethin' I'll regret.\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"Yes boss.\\\"</h3></div>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 56,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;\\\">You have won the 2025 New Jersey Gubernatorial Election!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"    color: #fff;    font-weight: normal;    font-size: 16px;    letter-spacing: 0.05em;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    padding-left: 11em;    padding-right: 10em;    position: relative;    z-index: 1;    margin-top: 1em;\\\">Congratulations congresswoman! You have fought and successfully defended the governorship of New Jersey. Pundits across the country thought this race would be close, but it seems they underestimated you!</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;\\\">This isn't the end, there's still the task of governing the state and fulfilling promises you made over the course of the campaign. Wherever you turn your focus first, cost of living, education, or taking up the fight against the Trump administration, you have your work cut out for you.</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;\\\">I'd wish you luck, but with your legislative experience and fighting spirit, I doubt you'll need it. Godspeed Madame Governor!</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/erijuhguihoerghoui.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;\\\">You have won the 2025 New Jersey Gubernatorial Election!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"    color: #fff;    font-weight: normal;    font-size: 16px;    letter-spacing: 0.05em;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    padding-left: 11em;    padding-right: 10em;    position: relative;    z-index: 1;    margin-top: 1em;\\\">Congratulations congresswoman! You have fought and successfully defended the governorship of New Jersey. Some feared that this competitive race could have put a Republican in Trenton for the next 4 years, but you have prevented the worst from coming to pass.</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;\\\">This isn't the end, there's still the task of governing the state and fulfilling promises you made over the course of the campaign. Wherever you turn your focus first, cost of living, education, or taking up the fight against the Trump administration, you have your work cut out for you.</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;\\\">I'd wish you luck, but with your legislative experience and fighting spirit, I doubt you'll need it. Godspeed Madame Governor!</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/erijuhguihoerghoui.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;\\\">You have lost the 2025 New Jersey Gubernatorial Election!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style='    color: #fff;    font-weight: normal;    font-size: 16px;    letter-spacing: 0.05em;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    padding-left: 11em;    padding-right: 10em;    position: relative;    z-index: 1;    margin-top: 1em;'>Well, this isn't the result people were expecting. People are frankly livid with you for grasping defeat from the jaws of victory, and it's hard to blame them. This was a very bad showing.</h3><h3 style='color: #fff;font-weight: normal;font-size: 16px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;'>Your career in politics is probably over now. It's hard to imagine Democrats will be clamoring to have you back after this. You'll finish your term in the house and that'll be it.</h3><h3 style='color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;'>Where did it go wrong? Did you burn too many bridges? Sell out your allies? It's likely that your inability to stand for anything will be diagnosed as the fatal flaw that decided this election. Hopefully other Democrats take caution to avoid your fate.</h3></h3><h3 style='color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;'>I'm sorry, Mikie.</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/ijdfgeoduigouie.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 56,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">Gov. Sherrill signs the New Jersey Affordable Health Plan into law</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - JUNE 15, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/suidguijosdf.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"5201\",\n    \"answerConditionAnswers\": \"5201\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">Gov. Sherrill's healthcare agenda on the rocks, may not have the votes</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - JUNE 15, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/ijpsdokfjiou.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"5201\",\n    \"answerConditionAnswers\": \"5201\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">Gov. Ciattarelli faces backlash, calls to resign over healthcare collapse</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - JULY 5, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/ifjgkop0.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">New Jersey is staring into a healthcare fiscal abyss</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - MAY 20, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/sdjiiojul.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff;height: 25em;overflow-y: clip;max-height: 25em;\\\" class=\\\"wikipcont\\\"><h1 style=\\\"    font-family: Georgia;    color: rgb(16, 20, 24);    position: relative;    top: -0.4em;    font-weight: 400;    text-align: left;    font-size: 24px;    margin-left: 7%;\\\">Delaney Hall</h1><h1 style=\\\"    font-family: sans-serif, arial, verdana;    z-index: 1;    height: 17.5px;    position: absolute;    top: 12%;    font-weight: 400;    text-align: left;    font-size: 11.5px;    margin-left: 7%;    color: rgb(32, 33, 34);    border-bottom: 1.5px solid rgb(32, 33, 34);    border-bottom-left-radius: 2px;    border-bottom-right-radius: 2px;    width: 32px;\\\">Article</h1><h1 style=\\\"    font-family: sans-serif, arial, verdana;    position: absolute;    top: 12%;    font-weight: 400;    text-align: left;    font-size: 11.5px;    margin-left: 14%;    color: rgb(51, 102, 204);\\\">Talk</h1><h1 style=\\\"    font-family: sans-serif, arial, verdana;    position: relative;    margin-top: 2.3em;    top: 0.2em;    font-weight: 400;    text-align: left;    font-size: 11.5px;    margin-left: 7%;\\\">From Wikipedia, the Free Encyclopedia</h1><h2 style=\\\"    font-family: sans-serif, arial, verdana;    position: relative;    font-weight: 400;    text-align: left;    font-size: 12.5px;    margin-top: 1em;    margin-left: 7%;    width: 34em;    white-space: pre-wrap;    line-height: 17px;\\\"><b style=\\\"    font-size: 12px;    font-weight: 600;\\\">Delaney Hall</b> was a facility for <a>immigrant detention</a> in <a>Newark, New Jersey</a>, United States. The facility was managed by the <a>GEO Group</a> under contract for <a>U.S. Immigration and Customs Enforcement</a> (ICE).    Delaney Hall previously held immigrant detainees from 2011 to 2017. The facility re-opened in 2025 and had an authorized capacity of up to 1,196 before being permanently closed in 2027.</h2><rect style=\\\"    height: 0.5px;    position: absolute;    top: 12.5%;    width: 86%;    display: block;    background-color: rgb(162, 169, 177);    margin-left: 7%;\\\"></rect><rect style=\\\"    height: 0.5px;    position: absolute;    top: 19.75%;    width: 86%;    display: block;    background-color: rgb(162, 169, 177);    margin-left: 7%;\\\"></rect><h2 style=\\\"    font-family: sans-serif, arial, verdana;    position: relative;    font-weight: 400;    text-align: left;    font-size: 12.5px;    margin-top: 1em;    margin-left: 7%;    width: 35em;    white-space: pre-wrap;    line-height: 17px;\\\">Delaney Hall's <a>human rights abuses</a> against immigrants became a major flashpoint in 2026 when <a>detainees launched a hunger and labor strike</a> to protest their conditions. Further scrutiny into the situation at Delaney Hall revealed a systemic policy of abuse inside the facility.        <a>Legal proceedings</a> against GEO Group, Immigration and Customs Enforcement, and the Trump administration are still ongoing as of March 2027.</h2><h1 style=\\\"    font-size: 10px;    position: absolute;    top: 38%;    left: 51.5%;    font-family: sans-serif, arial, verdana;    font-weight: 400;    color: rgb(51, 102, 204);\\\">[4]</h1><h1 style=\\\"font-size: 10px;position: absolute;top: 78.5%;left: 51%;font-family: sans-serif, arial, verdana;font-weight: 400;color: rgb(51, 102, 204);\\\">[5]</h1><h1 style=\\\"font-size: 10px;position: absolute;top: 78.5%;left: 52.9%;font-family: sans-serif, arial, verdana;font-weight: 400;color: rgb(51, 102, 204);\\\">[6]</h1><rect style=\\\"    height: 16em;    border: 1px solid rgb(162, 169, 177);    top: 28%;    right: 7%;    position: absolute;    width: 20%;    display: block;    background-color: rgb(248, 249, 250);\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/fdspiopw.png\\\" style=\\\"    width: 90%;    position: relative;    top: 2%;\\\"><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -4%;\\\">Photo of Delaney Hall</h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -8%;    left: 3%;    text-align: left;\\\"><b>Location</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -3%;    left: 3%;    color: rgb(51, 102, 204);    text-align: left;\\\"><b>Coordinates</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: 3.5%;    left: 3%;    text-align: left;\\\"><b>Status</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 14px;    position: relative;    top: -42.05%;    left: 41%;    text-align: left;    width: 10em;\\\">451 Doremus Avenue Newark, New Jersey.</h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -42%;    left: 50%;    text-align: left;    width: 12em;    color: rgb(51, 102, 204);    letter-spacing: 0.5px;\\\">40°43′05.2″N 74°07′42.6″W</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/juipfdscpijuodgpfioj.png\\\" style=\\\"    position: relative;    width: 10px;    top: -61.6%;    left: -5%;\\\"><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 14px;    position: relative;    top: -54.5%;    left: 41%;    text-align: left;    width: 10em;\\\">Closed</h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -54.5%;    left: 3%;    text-align: left;\\\"><b>Managed by</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 14px;    position: relative;    top: -65%;    left: 41%;    text-align: left;    width: 10em;    color: rgb(51, 102, 204);\\\">GEO Group</h2></rect><b style=\\\"    font-size: 12px;    font-weight: 600;    position: absolute;    top: 22.5%;    right: 12%;    font-family: sans-serif, arial, verdana;\\\">Delaney Hall</b></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [\n      {\n        \"variable\": \"immigration\",\n        \"comparator\": \">=\",\n        \"value\": 4\n      }\n    ],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff;height: 25em;overflow-y: clip;max-height: 25em;\\\"><h1 style=\\\"font-family: notoserif;margin: 0;position: relative;font-size: 26px;top: 9%;color: rgb(42, 42, 42);\\\">Mikie Sherrill, welcome to your 1st political disaster. Delaney Hall is a national calamity.</h1><h1 style=\\\"font-family: inter;margin: 0;position: relative;left: -38.5%;top: -19%;font-size: 14px;color: rgb(0, 100, 210);font-weight: 600;\\\">OPINION</h1><h1 style=\\\"font-family: inter;margin: 0;position: relative;left: -22.5%;top: 8%;font-size: 8px;color: rgb(102, 102, 102);font-weight: 600;\\\">Updated: Jun. 02, 2026, 8:59 a.m. | Published: Jun. 01, 2026, 3:18 p.m.</h1><img src=\\\"https://file.garden/agX089whTUPrNnBb/poisrpdoigjip.jfif\\\" style=\\\"    width: 85.7%;    position: relative;    top: 13%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [\n      {\n        \"variable\": \"immigration\",\n        \"comparator\": \">=\",\n        \"value\": 0\n      }\n    ],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff8f0;height: 25em;overflow-y: clip;max-height: 25em;background-image: url(https://file.garden/agX089whTUPrNnBb/repoiaspiojfpiow.png);background-size: cover;\\\"><h1 style=\\\"font-family: garamond;font-weight: 900;margin-left: 1em;margin-top: 0.25em;text-align: left;position: relative;font-size: 28px;color: rgb(0 0 0);\\\">The New Colossus</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-top: -2%;margin-left: 4.1%;text-align: left;position: absolute;font-size: 14px;color: rgb(120 120 120);\\\">BY</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-left: 7.7%;margin-top: -1.9%;text-align: left;position: absolute;font-size: 12px;color: rgb(0 0 0);text-decoration: underline;\\\">EMMA LAZARUS</h1><h1 style=\\\"font-family: garamond;font-weight: 100;margin-top: 4.5%;margin-left: 4.2%;text-align: left;position: relative;font-size: 15.8px;color: rgb(0 0 0);white-space: pre-wrap;\\\">Not like the brazen giant of Greek fame,\\nWith conquering limbs astride from land to land;\\nHere at our sea-washed, sunset gates shall stand\\nA mighty woman with a torch, whose flame\\nIs the imprisoned lightning, and her name\\nMother of Exiles. From her beacon-hand\\nGlows world-wide welcome; her mild eyes command\\nThe air-bridged harbor that twin cities frame.\\n“Keep, ancient lands, your storied pomp!” cries she\\nWith silent lips. “Give me your tired, your poor,\\nYour huddled masses yearning to breathe free,\\nThe wretched refuse of your teeming shore.\\nSend these, the homeless, tempest-tost to me,\\nI lift my lamp beside the golden door!”\\n</h1></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [\n      {\n        \"variable\": \"immigration\",\n        \"comparator\": \"<\",\n        \"value\": 0\n      }\n    ],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff8f0;height: 25em;overflow-y: clip;max-height: 25em;background-image: url(https://file.garden/agX089whTUPrNnBb/repoiaspiojfpiow.png);background-size: cover;\\\"><h1 style=\\\"font-family: garamond;font-weight: 900;margin-left: 1em;margin-top: 0.25em;text-align: left;position: relative;font-size: 28px;color: rgb(0 0 0);\\\">The New Colossus</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-top: -2%;margin-left: 4.1%;text-align: left;position: absolute;font-size: 14px;color: rgb(120 120 120);\\\">BY</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-left: 7.7%;margin-top: -1.9%;text-align: left;position: absolute;font-size: 12px;color: rgb(0 0 0);text-decoration: underline;\\\">EMMA LAZARUS</h1><h1 style=\\\"font-family: garamond;font-weight: 100;margin-top: 4.5%;margin-left: 4.2%;text-align: left;position: relative;font-size: 15.8px;color: rgb(0 0 0);white-space: pre-wrap;\\\">Not like the brazen giant of Greek fame,\\nWith conquering limbs astride from land to land;\\nHere at our sea-washed, sunset gates shall stand\\nA mighty woman with a torch, whose flame\\nIs the imprisoned lightning, and her name\\nMother of Exiles. From her beacon-hand\\nGlows world-wide welcome; her mild eyes command\\nThe air-bridged harbor that twin cities frame.\\n“Keep, ancient lands, your storied pomp!” cries she\\nWith silent lips. “Give me your tired, your poor,\\nYour huddled masses yearning to breathe free,\\nThe wretched refuse of your teeming shore.\\nSend these, the homeless, tempest-tost to me,\\nI lift my lamp beside the golden door!”\\n</h1></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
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
            .split(/[\s,]+/)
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
campaignTrail_temp.candidate_image_url = 'https://file.garden/agX089whTUPrNnBb/dsfkoisdo.png';
campaignTrail_temp.running_mate_image_url = 'https://file.garden/agX089whTUPrNnBb/sdijupkpijusdg.png';
campaignTrail_temp.candidate_last_name = 'Sherill';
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
        "1781991998222": {
            "id": 1781991998222,
            "variable": 1,
            "operator": ">",
            "amount": 70,
            "endingTitle": "",
            "endingSubtitle": "",
            "endingHideImage": true,
            "endingImage": "",
            "endingText": "<div style=\"    overflow-x: clip;    background: #fff;    width: 80%;    position: relative;    left: 10%;    overflow-y: scroll;    height: 25em;    max-height: 25em;\" class=\"cEnd\"><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 20px;    color: #434040;    font-size: 9px;    text-align: left;    margin-left: 3em;    margin-bottom: 0px;    -webkit-font-smoothing: antialiased;\">World &gt; Americas ● 3 min read</h3><h3 style=\"    font-family: CNN Sans Display W04 Bold;    font-size: 32px;    margin-left: 9px;    padding-left: 10px;    padding-right: 120px;    text-align: left;    border-left: 8px solid #B42D00;    padding-top: 0px;\">Sherrill government exits negotiations as American Crisis enters 3rd month.</h3><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 0em;    color: #434040;    font-size: 8px;    text-align: left;    margin-left: 3.5em;    margin-bottom: -13px;    -webkit-font-smoothing: antialiased;\">FEBRUARY 7, 2026</h3><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1.8em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 2.8em;    -webkit-font-smoothing: antialiased;\">By</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/dsiujijusdgipuj.png\\\" style=\"    border-radius: 100%;    width: 27px;    position: relative;    /* right: 319px; */    top: -21px;\"><h3 style=\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 7.8em;    text-decoration: underline;    position: relative;    top: -58px;    left: -3px;    -webkit-font-smoothing: antialiased;\">John King</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/ojiksdojifoij.png\\\" style=\"    border-radius: 8px;    width: 55em;    position: relative;    /* right: 319px; */    bottom: 48px;\"><img src=\"https://file.garden/agX089whTUPrNnBb/jnihrgeeouhrgi.png\" style=\"    width: 54em;    position: relative;    /* right: 319px; */    top: -194%;\"><h3 style=\"    font-family: 'notoserif';    font-weight: 400;    margin-top: 1em;    color: #6E6E64;    font-size: 9px;    text-align: left;    position: relative;    bottom: 89px;    left: 19px;    -webkit-font-smoothing: antialiased;\">The empty speaker podium in the Brady Press Briefing Room of the White House in Washington, D.C. (Getty Images)</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">Mikie Sherrill, posting last night on @POTUS via Twitter (formerly X), announced that negotiations between the Republican Alliance and the United States Provisional Government have been suspended.</h3><h3 style=\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\">Republican Alliance President, Donald Trump, broke his month long silence a few hours later, though only to express anger with California governor Gavin Newsom. The disputed president has reportedly been very upset with the requisitioning of official social media accounts by the Provisional Government in private conversation.</h3><h3 style=\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\">The late night social media post came as a surprise to many observers, who had assumed Donald Trump was incapacitated by his injuries during the chaotic D.C evacuation in January. Skeptics have cautioned reluctance to take this post as proof of life, however it supports recently leaked intelligence assessments from the 5 Eyes Alliance.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">The announcement of the termination of negotiations between the Provisional Government and Republican Alliance was met with concern from American allies. Mark Rutte, Secretary General of NATO, described the developments as \"disappointing\" and urged both parties to resume talks to peacefully resolve the crisis.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">Calls for calm from allies have elicited different responses from the competing governments. The Democrat led Provisional Government's response has been one of cooperation, heeding calls from Brussels to de-escalate and cease preparations for an invasion of states backing the Republican Alliance. Contrarily suspected acting president J.D Vance castigated NATO leaders in a televised address, denouncing what he referred to as globalist interference in American affairs.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">This all comes as European and Asian countries are reputedly anxious about the loss of United States security guarantees. While neither side has explicitly voided standing defense committments, it's widely expected that the Republican Alliance would not honor existing treaties and that the Provisional Government may be incapable of lending enough assistance to deter adversaries such as the PRC, Russia, and Iran.</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\">Provisional Government President Mikie Sherrill when asked if diplomacy had been ruled out by reporters at her most recent press conference said that \"We are open to all options in pursuance of the restoration of constitutional order and the cessation of insurrection in all territories of the United States.\"</h3><h3 style=\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;    font-style: italic;\">This is a developing story and will be updated</h3><h3 style=\"    margin-bottom: -22px;    position: relative;    bottom: 78px;    left: 8.2em;    width: 75px;    border-top: 12px solid #d71a1a;\"></h3></div>",
            "endingSlidesJson": "[\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 70,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    overflow-x: clip;    background: #fff;    width: 80%;    position: relative;    left: 10%;    overflow-y: scroll;    height: 25em;    max-height: 25em;\\\" class=\\\"cEnd\\\"><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 20px;    color: #434040;    font-size: 9px;    text-align: left;    margin-left: 3em;    margin-bottom: 0px;    -webkit-font-smoothing: antialiased;\\\">World &gt; Americas ● 3 min read</h3><h3 style=\\\"    font-family: CNN Sans Display W04 Bold;    font-size: 32px;    margin-left: 9px;    padding-left: 10px;    padding-right: 120px;    text-align: left;    border-left: 8px solid #B42D00;    padding-top: 0px;\\\">Sherrill government exits negotiations as American Crisis enters 3rd month.</h3><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 0em;    color: #434040;    font-size: 8px;    text-align: left;    margin-left: 3.5em;    margin-bottom: -13px;    -webkit-font-smoothing: antialiased;\\\">FEBRUARY 7, 2026</h3><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1.8em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 2.8em;    -webkit-font-smoothing: antialiased;\\\">By</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/dsiujijusdgipuj.png\\\" style=\\\"    border-radius: 100%;    width: 27px;    position: relative;    right: 319px;    top: -21px;\\\"><h3 style=\\\"    font-family: 'CNN Sans Display W04 Bold';    margin-top: 1em;    color: #434040;    font-size: 10px;    text-align: left;    margin-left: 7.8em;    text-decoration: underline;    position: relative;    top: -58px;    left: -3px;    -webkit-font-smoothing: antialiased;\\\">John King</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/ojiksdojifoij.png\\\" style=\\\"    border-radius: 8px;    width: 55em;    position: relative;    /* right: 319px; */    bottom: 48px;\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/jnihrgeeouhrgi.png\\\" style=\\\"    width: 54em;    position: relative;    /* right: 319px; */    top: -194%;\\\"><h3 style=\\\"    font-family: 'notoserif';    font-weight: 400;    margin-top: 1em;    color: #6E6E64;    font-size: 9px;    text-align: left;    position: relative;    bottom: 89px;    left: 19px;    -webkit-font-smoothing: antialiased;\\\">The empty speaker podium in the Brady Press Briefing Room of the White House in Washington, D.C. (Getty Images)</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">Mikie Sherrill, posting last night on @POTUS via Twitter (formerly X), announced that negotiations between the Republican Alliance and the United States Provisional Government have been suspended.</h3><h3 style=\\\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\\\">Republican Alliance President, Donald Trump, broke his month long silence a few hours later, though only to express anger with California governor Gavin Newsom. The disputed president has reportedly been very upset with the requisitioning of official social media accounts by the Provisional Government in private conversation.</h3><h3 style=\\\"font-family: 'notoserif';letter-spacing: 0.025em;font-weight: 400;margin-top: 1em;color: #0c0c0c;font-size: 16px;text-align: left;width: 500px;position: relative;bottom: 89px;left: 10em;-webkit-font-smoothing: antialiased;\\\">The late night social media post came as a surprise to many observers, who had assumed Donald Trump was incapacitated by his injuries during the chaotic D.C evacuation in January. Skeptics have cautioned reluctance to take this post as proof of life, however it supports recently leaked intelligence assessments from the 5 Eyes Alliance.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">The announcement of the termination of negotiations between the Provisional Government and Republican Alliance was met with concern from American allies. Mark Rutte, Secretary General of NATO, described the developments as \\\"disappointing\\\" and urged both parties to resume talks to peacefully resolve the crisis.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">Calls for calm from allies have elicited different responses from the competing governments. The Democrat led Provisional Government's response has been one of cooperation, heeding calls from Brussels to de-escalate and cease preparations for an invasion of states backing the Republican Alliance. Contrarily suspected acting president J.D Vance castigated NATO leaders in a televised address, denouncing what he referred to as globalist interference in American affairs.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">This all comes as European and Asian countries are reputedly anxious about the loss of United States security guarantees. While neither side has explicitly voided standing defense committments, it's widely expected that the Republican Alliance would not honor existing treaties and that the Provisional Government may be incapable of lending enough assistance to deter adversaries such as the PRC, Russia, and Iran.</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;\\\">Provisional Government President Mikie Sherrill when asked if diplomacy had been ruled out by reporters at her most recent press conference said that \\\"We are open to all options in pursuance of the restoration of constitutional order and the cessation of insurrection in all territories of the United States.\\\"</h3><h3 style=\\\"    font-family: 'notoserif';    letter-spacing: 0.025em;    font-weight: 400;    margin-top: 1em;    color: #0c0c0c;    font-size: 16px;    text-align: left;    width: 500px;    position: relative;    bottom: 89px;    left: 10em;    -webkit-font-smoothing: antialiased;    font-style: italic;\\\">This is a developing story and will be updated</h3><h3 style=\\\"    margin-bottom: -22px;    position: relative;    bottom: 78px;    left: 8.2em;    width: 75px;    border-top: 12px solid #d71a1a;\\\"></h3></div>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<=\",\n    \"amount\": 39,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    width: 100%;    height: 538px;    object-fit: cover;    background-image: url(https://file.garden/agX089whTUPrNnBb/hujirwesdgpuerpou.png);\\\" class=\\\"cEnd\\\"><h3 style=\\\"    color: #fff;    font-size: 40px;    font-family: 'Times New Roman', serif;    text-shadow: 0 2px 5px #5a5a5a;    padding-top: 0.1em;\\\">Cheattarelli</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"God fuckin' damnit, Ronnie. What's the matter with you? I think I recall using the word 'subtlety' when I asked for your help.\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"Well, how do you know that this wasn't just the, ya know... The will of the people?\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"The will of the--- you fuckin' numbskull! Do you think those bastards in Washington are gonna believe that shit?!\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"I'm sorry boss... I- I-, ya know I...\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"You're fuckin' hopeless. HOPELESS. God fuckin' DAMNIT Ronnie! I-I'm gonna have to leave the country! Once the feds get down here and start snooping around, when they get a whiff of operation bigshot--- I'm through! They'll haul my ass off to the penitentiary!\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"...\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: left;    padding-right: 34em;    margin-left: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"Just--- just get the fuck outta here. Before I do somethin' I'll regret.\\\"</h3><h3 style=\\\"    color: #c4c4c4;    font-size: 16px;    text-align: right;    padding-left: 36em;    margin-right: 4em;    font-family: 'Times New Roman', serif;    text-shadow: 0 0 16px #ffffff;    padding-top: 0.1em;\\\">\\\"Yes boss.\\\"</h3></div>\",\n    \"image\": false,\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 56,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;\\\">You have won the 2025 New Jersey Gubernatorial Election!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"    color: #fff;    font-weight: normal;    font-size: 16px;    letter-spacing: 0.05em;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    padding-left: 11em;    padding-right: 10em;    position: relative;    z-index: 1;    margin-top: 1em;\\\">Congratulations congresswoman! You have fought and successfully defended the governorship of New Jersey. Pundits across the country thought this race would be close, but it seems they underestimated you!</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;\\\">This isn't the end, there's still the task of governing the state and fulfilling promises you made over the course of the campaign. Wherever you turn your focus first, cost of living, education, or taking up the fight against the Trump administration, you have your work cut out for you.</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;\\\">I'd wish you luck, but with your legislative experience and fighting spirit, I doubt you'll need it. Godspeed Madame Governor!</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/erijuhguihoerghoui.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;\\\">You have won the 2025 New Jersey Gubernatorial Election!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style=\\\"    color: #fff;    font-weight: normal;    font-size: 16px;    letter-spacing: 0.05em;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    padding-left: 11em;    padding-right: 10em;    position: relative;    z-index: 1;    margin-top: 1em;\\\">Congratulations congresswoman! You have fought and successfully defended the governorship of New Jersey. Some feared that this competitive race could have put a Republican in Trenton for the next 4 years, but you have prevented the worst from coming to pass.</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;\\\">This isn't the end, there's still the task of governing the state and fulfilling promises you made over the course of the campaign. Wherever you turn your focus first, cost of living, education, or taking up the fight against the Trump administration, you have your work cut out for you.</h3><h3 style=\\\"color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;\\\">I'd wish you luck, but with your legislative experience and fighting spirit, I doubt you'll need it. Godspeed Madame Governor!</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/erijuhguihoerghoui.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"<h3 style=\\\"    color: #fff;    position: relative;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    font-size: 24px;\\\">You have lost the 2025 New Jersey Gubernatorial Election!</h3>\",\n    \"subtitle\": \"\",\n    \"content\": \"<h3 style='    color: #fff;    font-weight: normal;    font-size: 16px;    letter-spacing: 0.05em;    text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;    padding-left: 11em;    padding-right: 10em;    position: relative;    z-index: 1;    margin-top: 1em;'>Well, this isn't the result people were expecting. People are frankly livid with you for grasping defeat from the jaws of victory, and it's hard to blame them. This was a very bad showing.</h3><h3 style='color: #fff;font-weight: normal;font-size: 16px;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;padding-left: 11em;padding-right: 10em;position: relative;z-index: 1;'>Your career in politics is probably over now. It's hard to imagine Democrats will be clamoring to have you back after this. You'll finish your term in the house and that'll be it.</h3><h3 style='color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;'>Where did it go wrong? Did you burn too many bridges? Sell out your allies? It's likely that your inability to stand for anything will be diagnosed as the fatal flaw that decided this election. Hopefully other Democrats take caution to avoid your fate.</h3></h3><h3 style='color: #fff;font-weight: normal;font-size: 16px;padding-left: 11em;padding-right: 10em;letter-spacing: 0.05em;text-shadow: 0 0 8px #000, 0 0 8px #000, 0 0 8px #000;position: relative;z-index: 1;'>I'm sorry, Mikie.</h3>\",\n    \"image\": \"https://file.garden/agX089whTUPrNnBb/ijdfgeoduigouie.png\",\n    \"slideGroup\": \"main\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 56,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">Gov. Sherrill signs the New Jersey Affordable Health Plan into law</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - JUNE 15, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/suidguijosdf.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"5201\",\n    \"answerConditionAnswers\": \"5201\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">Gov. Sherrill's healthcare agenda on the rocks, may not have the votes</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - JUNE 15, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/ijpsdokfjiou.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"has\",\n    \"answerConditionAnswer\": \"5201\",\n    \"answerConditionAnswers\": \"5201\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">Gov. Ciattarelli faces backlash, calls to resign over healthcare collapse</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - JULY 5, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/ifjgkop0.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"    left: 15%;    top: 0.475em;    position: relative;    width: 70%;    background: #fff;    height: 25em;    overflow-y: clip;\\\"><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 3.5em;    position: absolute;    text-align: center;    height: 1.35em;    font-size: 12px;    top: 7.25em;    left: 3.3em;\\\">HEALTH</h1><h1 style=\\\"    background: #505257;    color: #fff;    font-family: Barlow Condensed;    width: 7.5em;    position: absolute;    top: 7.25em;    left: 8em;    text-align: center;    height: 1.35em;    font-size: 12px;\\\">GOV + LEGISLATURE</h1><h3 style=\\\"    text-align: left;    font-size: 34px;    position: relative;    font-family: Barlow Bold;    top: 2.8em;    left: 1.1em;\\\">New Jersey is staring into a healthcare fiscal abyss</h3><img src=\\\"https://file.garden/agX089whTUPrNnBb/sjipodgpoisd.png\\\" style=\\\"    width: 45%;    position: relative;    top: -28.5%;\\\"><rect style=\\\"    display: block;    position: absolute;    top: 17%;    width: 100%;    height: 28px;    border-top: 2px #78afb1 solid;    border-bottom: 2px #78afb1 solid;    background: #f2f2f2;\\\"><h1 style=\\\"    font-family: Barlow Condensed;    text-align: center;    object-position: center;    margin: 0 !important;    font-size: 14px;    color: #505257;    white-space: pre-wrap;    position: relative;    top: 5px;\\\">GOV + LEGISLATURE    CRIMINAL JUSTICE     EDUCATION    HEALTH    IMMIGRATION    TRANSPORTATION</h1></rect><h2 style=\\\"    position: relative;    top: 3.5em;    left: 3.2em;    white-space: pre-wrap;    font-family: 'Barlow';    font-size: 12px;    text-align: left;\\\">BY:                                          - MAY 20, 2026    12:00 PM</h2><h2 style=\\\"    position: relative;    top: 1.45em;    left: -19.2em;    white-space: pre-wrap;    font-family: 'Barlow Bold';    font-size: 12px;\\\">LILO H. STANTON</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/sdjiiojul.png\\\" style=\\\"    width: 88.3%;    position: relative;    top: 4.5%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"secondary\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff;height: 25em;overflow-y: clip;max-height: 25em;\\\" class=\\\"wikipcont\\\"><h1 style=\\\"    font-family: Georgia;    color: rgb(16, 20, 24);    position: relative;    top: -0.4em;    font-weight: 400;    text-align: left;    font-size: 24px;    margin-left: 7%;\\\">Delaney Hall</h1><h1 style=\\\"    font-family: sans-serif, arial, verdana;    z-index: 1;    height: 17.5px;    position: absolute;    top: 12%;    font-weight: 400;    text-align: left;    font-size: 11.5px;    margin-left: 7%;    color: rgb(32, 33, 34);    border-bottom: 1.5px solid rgb(32, 33, 34);    border-bottom-left-radius: 2px;    border-bottom-right-radius: 2px;    width: 32px;\\\">Article</h1><h1 style=\\\"    font-family: sans-serif, arial, verdana;    position: absolute;    top: 12%;    font-weight: 400;    text-align: left;    font-size: 11.5px;    margin-left: 14%;    color: rgb(51, 102, 204);\\\">Talk</h1><h1 style=\\\"    font-family: sans-serif, arial, verdana;    position: relative;    margin-top: 2.3em;    top: 0.2em;    font-weight: 400;    text-align: left;    font-size: 11.5px;    margin-left: 7%;\\\">From Wikipedia, the Free Encyclopedia</h1><h2 style=\\\"    font-family: sans-serif, arial, verdana;    position: relative;    font-weight: 400;    text-align: left;    font-size: 12.5px;    margin-top: 1em;    margin-left: 7%;    width: 34em;    white-space: pre-wrap;    line-height: 17px;\\\"><b style=\\\"    font-size: 12px;    font-weight: 600;\\\">Delaney Hall</b> was a facility for <a>immigrant detention</a> in <a>Newark, New Jersey</a>, United States. The facility was managed by the <a>GEO Group</a> under contract for <a>U.S. Immigration and Customs Enforcement</a> (ICE).    Delaney Hall previously held immigrant detainees from 2011 to 2017. The facility re-opened in 2025 and had an authorized capacity of up to 1,196 before being permanently closed in 2027.</h2><rect style=\\\"    height: 0.5px;    position: absolute;    top: 12.5%;    width: 86%;    display: block;    background-color: rgb(162, 169, 177);    margin-left: 7%;\\\"></rect><rect style=\\\"    height: 0.5px;    position: absolute;    top: 19.75%;    width: 86%;    display: block;    background-color: rgb(162, 169, 177);    margin-left: 7%;\\\"></rect><h2 style=\\\"    font-family: sans-serif, arial, verdana;    position: relative;    font-weight: 400;    text-align: left;    font-size: 12.5px;    margin-top: 1em;    margin-left: 7%;    width: 35em;    white-space: pre-wrap;    line-height: 17px;\\\">Delaney Hall's <a>human rights abuses</a> against immigrants became a major flashpoint in 2026 when <a>detainees launched a hunger and labor strike</a> to protest their conditions. Further scrutiny into the situation at Delaney Hall revealed a systemic policy of abuse inside the facility.        <a>Legal proceedings</a> against GEO Group, Immigration and Customs Enforcement, and the Trump administration are still ongoing as of March 2027.</h2><h1 style=\\\"    font-size: 10px;    position: absolute;    top: 38%;    left: 51.5%;    font-family: sans-serif, arial, verdana;    font-weight: 400;    color: rgb(51, 102, 204);\\\">[4]</h1><h1 style=\\\"font-size: 10px;position: absolute;top: 78.5%;left: 51%;font-family: sans-serif, arial, verdana;font-weight: 400;color: rgb(51, 102, 204);\\\">[5]</h1><h1 style=\\\"font-size: 10px;position: absolute;top: 78.5%;left: 52.9%;font-family: sans-serif, arial, verdana;font-weight: 400;color: rgb(51, 102, 204);\\\">[6]</h1><rect style=\\\"    height: 16em;    border: 1px solid rgb(162, 169, 177);    top: 28%;    right: 7%;    position: absolute;    width: 20%;    display: block;    background-color: rgb(248, 249, 250);\\\"><img src=\\\"https://file.garden/agX089whTUPrNnBb/fdspiopw.png\\\" style=\\\"    width: 90%;    position: relative;    top: 2%;\\\"><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -4%;\\\">Photo of Delaney Hall</h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -8%;    left: 3%;    text-align: left;\\\"><b>Location</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -3%;    left: 3%;    color: rgb(51, 102, 204);    text-align: left;\\\"><b>Coordinates</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: 3.5%;    left: 3%;    text-align: left;\\\"><b>Status</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 14px;    position: relative;    top: -42.05%;    left: 41%;    text-align: left;    width: 10em;\\\">451 Doremus Avenue Newark, New Jersey.</h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -42%;    left: 50%;    text-align: left;    width: 12em;    color: rgb(51, 102, 204);    letter-spacing: 0.5px;\\\">40°43′05.2″N 74°07′42.6″W</h2><img src=\\\"https://file.garden/agX089whTUPrNnBb/juipfdscpijuodgpfioj.png\\\" style=\\\"    position: relative;    width: 10px;    top: -61.6%;    left: -5%;\\\"><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 14px;    position: relative;    top: -54.5%;    left: 41%;    text-align: left;    width: 10em;\\\">Closed</h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 17px;    position: relative;    top: -54.5%;    left: 3%;    text-align: left;\\\"><b>Managed by</b></h2><h2 style=\\\"    font-family: sans-serif, arial, verdana;    font-weight: 400;    font-size: 8px;    line-height: 14px;    position: relative;    top: -65%;    left: 41%;    text-align: left;    width: 10em;    color: rgb(51, 102, 204);\\\">GEO Group</h2></rect><b style=\\\"    font-size: 12px;    font-weight: 600;    position: absolute;    top: 22.5%;    right: 12%;    font-family: sans-serif, arial, verdana;\\\">Delaney Hall</b></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [\n      {\n        \"variable\": \"immigration\",\n        \"comparator\": \">=\",\n        \"value\": 4\n      }\n    ],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff;height: 25em;overflow-y: clip;max-height: 25em;\\\"><h1 style=\\\"font-family: notoserif;margin: 0;position: relative;font-size: 26px;top: 9%;color: rgb(42, 42, 42);\\\">Mikie Sherrill, welcome to your 1st political disaster. Delaney Hall is a national calamity.</h1><h1 style=\\\"font-family: inter;margin: 0;position: relative;left: -38.5%;top: -19%;font-size: 14px;color: rgb(0, 100, 210);font-weight: 600;\\\">OPINION</h1><h1 style=\\\"font-family: inter;margin: 0;position: relative;left: -22.5%;top: 8%;font-size: 8px;color: rgb(102, 102, 102);font-weight: 600;\\\">Updated: Jun. 02, 2026, 8:59 a.m. | Published: Jun. 01, 2026, 3:18 p.m.</h1><img src=\\\"https://file.garden/agX089whTUPrNnBb/poisrpdoigjip.jfif\\\" style=\\\"    width: 85.7%;    position: relative;    top: 13%;\\\"></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [\n      {\n        \"variable\": \"immigration\",\n        \"comparator\": \">=\",\n        \"value\": 0\n      }\n    ],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \">=\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff8f0;height: 25em;overflow-y: clip;max-height: 25em;background-image: url(https://file.garden/agX089whTUPrNnBb/repoiaspiojfpiow.png);background-size: cover;\\\"><h1 style=\\\"font-family: garamond;font-weight: 900;margin-left: 1em;margin-top: 0.25em;text-align: left;position: relative;font-size: 28px;color: rgb(0 0 0);\\\">The New Colossus</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-top: -2%;margin-left: 4.1%;text-align: left;position: absolute;font-size: 14px;color: rgb(120 120 120);\\\">BY</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-left: 7.7%;margin-top: -1.9%;text-align: left;position: absolute;font-size: 12px;color: rgb(0 0 0);text-decoration: underline;\\\">EMMA LAZARUS</h1><h1 style=\\\"font-family: garamond;font-weight: 100;margin-top: 4.5%;margin-left: 4.2%;text-align: left;position: relative;font-size: 15.8px;color: rgb(0 0 0);white-space: pre-wrap;\\\">Not like the brazen giant of Greek fame,\\nWith conquering limbs astride from land to land;\\nHere at our sea-washed, sunset gates shall stand\\nA mighty woman with a torch, whose flame\\nIs the imprisoned lightning, and her name\\nMother of Exiles. From her beacon-hand\\nGlows world-wide welcome; her mild eyes command\\nThe air-bridged harbor that twin cities frame.\\n“Keep, ancient lands, your storied pomp!” cries she\\nWith silent lips. “Give me your tired, your poor,\\nYour huddled masses yearning to breathe free,\\nThe wretched refuse of your teeming shore.\\nSend these, the homeless, tempest-tost to me,\\nI lift my lamp beside the golden door!”\\n</h1></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [\n      {\n        \"variable\": \"immigration\",\n        \"comparator\": \"<\",\n        \"value\": 0\n      }\n    ],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  },\n  {\n    \"variable\": 1,\n    \"operator\": \"<\",\n    \"amount\": 50,\n    \"outcomeCondition\": \"ignore\",\n    \"title\": \"\",\n    \"subtitle\": \"\",\n    \"content\": \"<div style=\\\"left: 15%;top: 4.9em;position: absolute;width: 70%;background: #fff8f0;height: 25em;overflow-y: clip;max-height: 25em;background-image: url(https://file.garden/agX089whTUPrNnBb/repoiaspiojfpiow.png);background-size: cover;\\\"><h1 style=\\\"font-family: garamond;font-weight: 900;margin-left: 1em;margin-top: 0.25em;text-align: left;position: relative;font-size: 28px;color: rgb(0 0 0);\\\">The New Colossus</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-top: -2%;margin-left: 4.1%;text-align: left;position: absolute;font-size: 14px;color: rgb(120 120 120);\\\">BY</h1><h1 style=\\\"font-family: sans-serif, arial, verdana;font-weight: 100;margin-left: 7.7%;margin-top: -1.9%;text-align: left;position: absolute;font-size: 12px;color: rgb(0 0 0);text-decoration: underline;\\\">EMMA LAZARUS</h1><h1 style=\\\"font-family: garamond;font-weight: 100;margin-top: 4.5%;margin-left: 4.2%;text-align: left;position: relative;font-size: 15.8px;color: rgb(0 0 0);white-space: pre-wrap;\\\">Not like the brazen giant of Greek fame,\\nWith conquering limbs astride from land to land;\\nHere at our sea-washed, sunset gates shall stand\\nA mighty woman with a torch, whose flame\\nIs the imprisoned lightning, and her name\\nMother of Exiles. From her beacon-hand\\nGlows world-wide welcome; her mild eyes command\\nThe air-bridged harbor that twin cities frame.\\n“Keep, ancient lands, your storied pomp!” cries she\\nWith silent lips. “Give me your tired, your poor,\\nYour huddled masses yearning to breathe free,\\nThe wretched refuse of your teeming shore.\\nSend these, the homeless, tempest-tost to me,\\nI lift my lamp beside the golden door!”\\n</h1></div>\",\n    \"image\": false,\n    \"slideGroup\": \"extra-3\",\n    \"variableConditions\": [],\n    \"variableConditionOperator\": \"AND\",\n    \"answerConditionType\": \"ignore\",\n    \"answerConditionAnswer\": \"\",\n    \"answerConditionAnswers\": \"\"\n  }\n]",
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
theme.coloring_title     = "#002b70";
theme.coloring_window    = "#002b70";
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
  font-family: "notoserif";
  src: url(https://file.garden/agX089whTUPrNnBb/fonts/sdkoioa.woff2) format('woff2');
}
@font-face {
    font-family: "CNN Sans Display W04 Bold";
	src: url("https://file.garden/agX089whTUPrNnBb/fonts/iopjkmusdfgjpiokd.woff2")format("woff2");
}
@font-face {
    font-family: "Sans";
    src: url("https://file.garden/agX089whTUPrNnBb/fonts/sdfiokgso.woff") format("woff");
}
@font-face {
	font-family: 'Inter';
	src: url(https://file.garden/agX089whTUPrNnBb/fonts/grfkoisoik.woff2) format('woff2');
}
@font-face {
    font-family: 'Barlow';
    src: url(https://file.garden/agX089whTUPrNnBb/fonts/oiwqwp.woff2) format('woff2');
}
@font-face {
    font-family: 'Barlow Bold';
    font-style: normal;
    src: url(https://file.garden/agX089whTUPrNnBb/fonts/hgfdtokijpdiokjrp.woff2) format('woff2');
}
@font-face {
    font-family: 'Barlow Condensed';
    src: url(https://file.garden/agX089whTUPrNnBb/fonts/hdfoikdo.woff2) format('woff2');
}
#game_window {
	font-family: montserrat;
	height: 45.8em;
	background-image: url(https://file.garden/agX089whTUPrNnBb/ergijioersdjufigvasd.png);
}
#candidate_pic {
    width: 136px;
	height: 162px;
	border-color: #3d4b8c;
    border-width: 3px;
    border-style: outset;
}
#running_mate_pic {
    width: 136px;
	height: 162px;
	border-color: #3d4b8c;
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
    background: #1A2954;
    color: #fff;
    border: solid #1A2954;
    background-image: url("https://file.garden/agX089whTUPrNnBb/sfrgblhjikpao.png");
	background-size: 90% 115%;
	background-position: top;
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
    background: linear-gradient(0deg,rgba(0, 30, 76, 1) 33%, rgba(0, 43, 112, 1) 66%);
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
	background: linear-gradient(0deg,rgba(0, 30, 76, 1) 33%, rgba(0, 43, 112, 1) 66%);
	color: #fff;
	padding: 3px 1px 3px 1px;
	border-width: 0;
	margin-bottom: 0.25em;
}
#overall_result h3 {
	background: linear-gradient(0deg,rgba(0, 30, 76, 1) 33%, rgba(0, 43, 112, 1) 66%);
	color: #fff;
	padding: 5px 1px 5px 1px;
	border-width: 0;
}
#state_info h3 {
	background: linear-gradient(0deg,rgba(0, 30, 76, 1) 33%, rgba(0, 43, 112, 1) 66%);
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
  overallthing2.style.opacity = "0.05";
  }
  }
window.setInterval(updateEnd,10)