import mysql.connector

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="bd_chatbot"
    )

def get_answer(question):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT reponse FROM questions_reponses WHERE question = %s", (question,))
    result = cursor.fetchone()
    conn.close()
    if result:
        return result[0]
    else:
        return "Sorry, I don't have an answer for that yet."
