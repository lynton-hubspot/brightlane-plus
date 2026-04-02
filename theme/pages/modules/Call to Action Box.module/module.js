/**
 * This JavaScript was automatically generated from a source file.
 * Editing this file directly isn't recommended; if you want to modify the functionality of this module,
 * make a clone, contact the original developer for support, or make an external js file and attach it to the
 * page or module.
 */

!function(e,t){"function"==typeof define&&define.amd?define([],t):"undefined"!=typeof exports?t():(t(),e.moduleSrc={})}("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:this,function(){"use strict";document.querySelectorAll(".cta-box-dialog").forEach(function(e){function n(){t.open()}var t=new window.ModalDialog.default(e),o=e.querySelector(".countdown-timer");switch(o&&(o.dataset.active=!1,e.addEventListener("dialog.close",function(){o.dataset.active=!1}),e.addEventListener("dialog.open",function(){o.dataset.active=!0})),e.dataset.type){case"scroll":var i=Number(e.dataset.scrollThreshold)/100;window.addEventListener("scroll",function e(){window.scrollY/document.documentElement.scrollHeight>i&&(n(),window.removeEventListener("scroll",e))},{passive:!0});break;case"exit-intent":window.addEventListener("mousemove",function e(t){t.clientY<50&&(n(),window.removeEventListener("mousemove",e))},{passive:!0});break;case"delay":setTimeout(function(){n()},Number(e.dataset.delay))}})});