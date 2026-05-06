from google import genai

client = genai.Client(api_key="AIzaSyAkAyRTJpZ-W7WlO_mD1LYCJ95PGrGH6NQ")


def ask_ai(prompt):
    try:
        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=prompt
        )
        return response.text

    except Exception as e:
        print("Gemini Error:", e)
        return "AI is not available right now"