from ai import ask_ai
import webbrowser
from datetime import datetime


def handle_query(query):
    query = query.lower()

    # COMMANDS
    if "open youtube" in query:
        webbrowser.open("https://youtube.com")
        return "Opening YouTube"

    elif "open google" in query:
        webbrowser.open("https://google.com")
        return "Opening Google"

    elif "time" in query:
        return datetime.now().strftime("Current time is %H:%M")

    elif "search" in query:
        term = query.replace("search", "").strip()
        webbrowser.open(f"https://google.com/search?q={term}")
        return f"Searching for {term}"

    # 🔥 AI FALLBACK
    else:
        return ask_ai(query)