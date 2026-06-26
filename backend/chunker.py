from langchain_text_splitters import RecursiveCharacterTextSplitter

def chunk_text(text):

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        separators=[
            "\nclass ",
            "\ndef ",
            "\nfunction ",
            "\ncontract ",
            "\ninterface ",
            "\nstruct ",
            "\nenum ",
            "\n\n",
            "\n",
            " ",
            ""
        ]
    )

    return splitter.split_text(text)