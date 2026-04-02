/**
 * This JavaScript was automatically generated from a source file.
 * Editing this file directly isn't recommended; if you want to modify the functionality of this module,
 * make a clone, contact the original developer for support, or make an external js file and attach it to the
 * page or module.
 */

!function(e,t){"function"==typeof define&&define.amd?define([],t):"undefined"!=typeof exports?t():(t(),e.moduleSrc={})}("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:this,function(){"use strict";var t,o,n;t=document.querySelector(".hero-blog-post"),o=t.closest(".blog-post"),(n=t.querySelector(".hero-blog-post__media img"))&&window.themeUtility.multiEventListener([{element:window,events:["none","resize"]},{element:n,events:["load"]}],function(){var e=getComputedStyle(t);o.style.setProperty("--featured-image-height","".concat(n.clientHeight+parseFloat(e.paddingBottom||0),"px"))})});