# EMBER — Premium

Restaurant website concept designed and built by Oussama. Episode 001 of Basic to Premium.

## Run
No install or build required. Serve this folder using a static HTTP server (the 3D ES module requires HTTP). From the production workspace run `node tools/serve-episode.mjs premium`.

## Features
Responsive navigation, category filters, product details, demo basket with quantity controls, demo checkout, keyboard-friendly native dialogs and reduced-motion support.

Premium recreates the reference's visual sequence using an original Three.js scene: rotating layered shawarma geometry, glowing grill, carving knife with falling shavings, rising toasted wrap, and separated wrap sections. Four scroll chapters synchronize the scene and typography. The motion is choreographed, not a physical food simulation. It is a recreation, not the reference website's original models or code.

The scene adapts to mobile, stops its loop offscreen, respects reduced motion, and falls back to a photograph when WebGL is unavailable. Add `?capture=1` for a repeatable scroll-controlled pose without the idle rotation. Chapter buttons allow keyboard navigation through the story.

## Content
EMBER is a fictional restaurant. Menu prices are illustrative in MAD. No real orders, payments, addresses or customer data are collected. Basket state resets on reload. Images and food material textures are original AI-generated illustrations. Menu imagery is representative. Typography uses Barlow Condensed and DM Sans bundled locally under the SIL Open Font License (licenses in assets/), with system fallbacks. The bundled Three.js r170 runtime is MIT-licensed; see `vendor/THREE-LICENSE.txt`.

## Deploy
Deploy this directory as a static site with Vercel (framework: Other, no build command). No environment variables are required. Do not include reference footage or production work files.


