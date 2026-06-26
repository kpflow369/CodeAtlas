from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from dotenv import load_dotenv

load_dotenv()

from langchain_core.messages import SystemMessage, HumanMessage

from chat_memory import add_user_message, add_ai_message, get_conversation

from prompts import REPO_QA_PROMPT

llm = ChatGoogleGenerativeAI(model = 'gemini-2.5-flash')

def generate_answer(question, retreived_chunks):

    context=""

    for chunk in retreived_chunks:
        context += f"""
FILE:
{chunk["path"]}

{chunk["chunk"]}

"""
        messages = [
            SystemMessage(content=REPO_QA_PROMPT)
        ]

        messages.extend(get_conversation())

        messages.append(HumanMessage(content=f"""
Repository Context:

{context}

Question:

{question}
"""))
        
    response = llm.invoke(messages)

    add_user_message(question)

    add_ai_message(response.content)

    return response.content