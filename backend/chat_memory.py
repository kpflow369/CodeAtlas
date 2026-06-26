from langchain_core.messages import HumanMessage, AIMessage, SystemMessage

max_history = 10

conversation = []

def add_user_message(message):
    conversation.append(HumanMessage(content=message))

    trim_history()

def add_ai_message(message):
    conversation.append(AIMessage(content=message))

def get_conversation():
    return conversation

def clear_conversation():
    conversation.clear()

def trim_history():
    global conversation

    if len(conversation)>max_history:
        conversation=conversation[-max_history:]