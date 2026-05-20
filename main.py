import streamlit as st


st.set_page_config(page_title="First Streamlit App")

st.title("AI Collaboration Practice")
st.write("This is the first Streamlit app.")

# Info message: simple practice flow for beginners.
st.info("1) Type your name  2) Click 'Start Practice'")

# Name input
name = st.text_input("Your name", placeholder="e.g. Alex")

# Start button
start_clicked = st.button("Start Practice", type="primary")

# Divider
st.divider()

# Welcome message on button click
if start_clicked:
    name = name.strip()
    if name:
        st.success(f"Welcome, {name}! Let's start.")
    else:
        st.warning("Please type your name first.")
