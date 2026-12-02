# Pokémon Trivia Challenge

Pokémon Trivia Challenge is an interactive, retro-themed trivia web application built with JavaScript.
Each round selects 10 random, non-repeating questions from an initial pool of 16 Pokémon questions, 
dynamically updating the question text, artwork, answer options, and progress bar after every turn. 

Once all 10 questions are completed, the app displays the final score alongside a Pokémon Trainer Rank and provides a replay option to start a fresh round.

Users can also expand the trivia pool by adding custom Pokémon questions with four answer choices and an optional image URL.
Client-side form validation ensures all required fields are completed before saving new entries to `localStorage`, allowing custom questions to persist across browser refreshes and appear in future Trivia attempts.
