from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from dotenv import load_dotenv

load_dotenv()

from project_prompt import PROJECT_ANALYZER_PROMPT

from chat_memory import add_user_message, add_ai_message, get_conversation

from langchain_core.messages import SystemMessage, HumanMessage

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    temperature=0
)

def project_answer(repo_data, question):

    messages = [SystemMessage(content=PROJECT_ANALYZER_PROMPT)]
    messages.extend(get_conversation())

    messages.append(
        HumanMessage(
            content=f"""
Repository Analysis:

{repo_data}

Question:

{question}
"""
        )
    )

    response = llm.invoke(messages)
    add_user_message(question)
    add_ai_message(response.content)
    return response.content