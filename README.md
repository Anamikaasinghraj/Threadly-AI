# Threadly Studio
Use Node 22.14+ or 24 LTS. Open the extracted folder containing package.json in VS Code. In PowerShell run npm.cmd ci then npm.cmd run dev. Visit http://127.0.0.1:3000 or the terminal URL. Stop an older server with Ctrl+C first.
For OpenAI put your own API key after OPENAI_API_KEY= in .env.local. Save and restart. Local development can leave CHAT_ACCESS_CODE blank. Never share your key. Try the sample report and send only with permission. API charges may apply.
On Vercel import the Next.js project and set OPENAI_API_KEY, OPENAI_MODEL=gpt-4.1-mini and a strong random private CHAT_ACCESS_CODE. Never commit .env.local. Use personal access only, add user auth and rate limits before public AI access.
npm.cmd test runs parser, access and simulated API tests. npm.cmd run build compiles production.
The model reads up to 120 shortened messages in five windows on longer chats. Profiles cover up to six participants. Check the citations against the chat. Sender labels are masked but messages may contain personal info. Local cues are simple keywords and may miss context.
