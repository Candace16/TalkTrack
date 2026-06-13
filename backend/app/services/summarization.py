from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain
from ..core.config import settings

def summarize_transcript(transcript_text: str):
    if not settings.OPENAI_API_KEY:
        return {"summary": "OpenAI API key not set.", "action_items": []}
    
    llm = ChatOpenAI(api_key=settings.OPENAI_API_KEY, model="gpt-4o", temperature=0)
    
    # Executive Summary
    summary_prompt = PromptTemplate(
        input_variables=["transcript"],
        template="""Summarize the following meeting transcript in an executive format (3-5 sentences). 
        Extract key decisions and the overall sentiment.
        
        Transcript:
        {transcript}
        
        Summary:"""
    )
    
    summary_chain = LLMChain(llm=llm, prompt=summary_prompt)
    executive_summary = summary_chain.run(transcript_text)
    
    return {
        "executive_summary": executive_summary,
        "action_items": [] # To be implemented with structured output
    }
