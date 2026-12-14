# belote-table-reader
Firefox extension to learn Belote and gain important French granny aura points in life. 

**Learning Belote with AI**

Belote is a very French, rather niche card game. And if you're learning to play, one of the best ways to improve is to play online and ask an AI assistant to help you understand the game: What should I play next? Why? What are my options? Was that a good move? How could I have played that trick differently?

But there's a problem. Every time you want to ask your AI for advice, you have to take a screenshot of your game and upload it. That's unnecessarily resource-intensive. Images require more processing than simple text, and there's no reason to use all that computing power when what you really need is just the state of the game.

So I made a little Firefox extension to solve this.

It reads your current game on the Ouest-France Belote website and turns the entire game state into structured text (JSON). It captures your hand, the cards on the table, the trump suit, who chose trump, the score and the last trick.

All you have to do is press a keyboard shortcut (Option+Z on Mac, Alt+Z on Windows/Linux), then paste the result into your favourite AI assistant.

You can then ask it what to play, why you should play it, what your alternatives are, or get an explanation of what just happened. You can do this throughout the entire game, using your AI as a little Belote tutor sitting next to you.

It's a lightweight way to learn the game, understand the strategy behind your moves and gradually become a better player, without having to upload screenshots every time.


> **Unofficial:** not affiliated with Ouest-France.
> **Privacy:** nothing is collected or sent anywhere. The extension only writes to your clipboard, when you press the shortcut or click the icon.
