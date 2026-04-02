/**
 * This JavaScript was automatically generated from a source file.
 * Editing this file directly isn't recommended; if you want to modify the functionality of this module,
 * make a clone, contact the original developer for support, or make an external js file and attach it to the
 * page or module.
 */

!function(e,t){"function"==typeof define&&define.amd?define([],t):"undefined"!=typeof exports?t():(t(),e.moduleSrc={})}("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:this,function(){"use strict";var e=document.querySelectorAll(".page-nav"),n=[];e.forEach(function(e){var t=e.closest(".dnd-section"),a=e.querySelector(".hs-input");t.classList.add("page-nav-wrapper"),n.push(t),a.addEventListener("change",function(e){if(e.target.value){var t=a.querySelector('option[value="'.concat(e.target.value,'"]'));switch(t.dataset.type){case"anchor":var n=document.querySelector(t.value);n&&n.scrollIntoView(!0);break;case"link":t.dataset.target?window.open(t.value,t.dataset.target):document.location=t.value}}})}),window.themeUtility.multiEventListener([{element:window,events:["resize","load","none"]}],function(){var t=0;n.forEach(function(e){e.style.setProperty("--page-nav-offset","".concat(t,"px")),t+=e.offsetHeight}),document.documentElement.style.setProperty("--page-nav-height","".concat(t,"px"))})});