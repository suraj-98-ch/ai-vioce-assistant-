import eel
import logging
from assistant import handle_query

# ===== INIT =====
eel.init("frontend")

# ===== LOGGING =====
logging.basicConfig(level=logging.INFO)


# ===== MAIN API =====
@eel.expose
def process_query(query):
    try:
        logging.info(f"User: {query}")

        response = handle_query(query)

        logging.info(f"Bot: {response}")
        return response

    except Exception as e:
        logging.error(f"Error: {e}")
        return "Something went wrong"


# ===== START APP =====
def start():
    eel.start(
        "index.html",
        size=(900, 600),
        block=True
    )


if __name__ == "__main__":
    start()