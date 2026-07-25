A LITTLE WORLD MADE JUST FOR YOU
=================================

Files:
  index.html   - all the page structure/content
  style.css    - all colors, fonts, layout, animations
  script.js    - all interactivity (click effects, player, map, etc.)
  audio/       - put your audio files in here

HOW TO VIEW IT
  Just double-click index.html to open it in any browser.
  For best results (especially the audio player), open the folder
  in a simple local server rather than directly as a file — e.g. in
  VS Code, right-click index.html > "Open with Live Server."

WHAT TO PERSONALIZE (search these in the files):

1. HIS SONG (script.js + index.html)
   - Add your audio file to the audio/ folder, e.g. audio/obey.mp3
   - In index.html, find: <audio id="song-audio" src="" preload="none">
   - Change src="" to src="audio/obey.mp3"
   - You may also want to add real album art: replace the
     .vinyl-label div content in index.html with an <img>.

2. AMBIENT OCEAN SOUND (script.js)
   - Find the comment "AMBIENT OCEAN SOUND TOGGLE"
   - Change: const ambientAudio = new Audio();
     to:     const ambientAudio = new Audio('audio/ocean-ambience.mp3');

3. YOUR LETTER (index.html)
   - Find the section with id="letter"
   - Just click directly into the text on the live page and type,
     or edit the text inside <div id="letter-text"> in index.html.

4. SPAGHETTI SECTION NOTE (index.html)
   - Find class="note-placeholder" inside the id="spaghetti" section
     and replace the placeholder text with your own note.

5. TRAVEL DESTINATIONS TEXT (script.js)
   - Find the "destinations" object near the top of the Travel Map
     section in script.js and edit the title/text for each place.

6. TIMELINE DESCRIPTIONS (index.html)
   - Inside the id="timeline" section, each .timeline-stop has a
     short <p> description you can rewrite to be more specific/personal.

7. COLORS (style.css)
   - All colors are defined as CSS variables at the very top of
     style.css inside :root{ ... }. Change those to retheme
     the whole site at once.

Everything else (waves, stars, plane, car, fish, hearts, etc.) is
generated with pure CSS/JS animation — no external images needed,
so there's nothing that can break or go missing.

Made with love. 💙
