/**
 * This JavaScript was automatically generated from a source file.
 * Editing this file directly isn't recommended; if you want to modify the functionality of this module,
 * make a clone, contact the original developer for support, or make an external js file and attach it to the
 * page or module.
 */

!function(e,t){"function"==typeof define&&define.amd?define([],t):"undefined"!=typeof exports?t():(t(),e.moduleSrc={})}("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:this,function(){"use strict";var e,t,o,n,l;(l=document.querySelector(".button--to-top"))&&(document.addEventListener("scroll",function(){500<=window.scrollY?l.classList.add("show"):l.classList.remove("show")}),e=document.querySelector(".button--to-top"),t=document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'),o={top:0,left:0,behavior:"smooth"},n="scrollBehavior"in document.documentElement.style,e.addEventListener("click",function(e){e.preventDefault(),n?window.scrollTo(o):window.scrollTo(o.left,o.top),t[0].focus({preventScroll:!0})}))});