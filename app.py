import streamlit as st


st.set_page_config(
    page_title="AI 협업 개발 실습",
    page_icon="🤝",
    layout="centered",
)

st.title("AI 협업 개발 실습")
st.subheader("첫 번째 Streamlit 앱")

st.write(
    "이 앱은 AI와 함께 Streamlit 웹앱을 빠르게 만들어보는 첫 번째 실습 파일입니다."
)

name = st.text_input("이름을 입력하세요")

if name.strip():
    st.success(f"{name}님, 첫 번째 Streamlit 앱에 오신 것을 환영합니다!")
else:
    st.info("이름을 입력하면 환영 메시지가 표시됩니다.")

st.divider()

st.markdown("### 오늘의 실습 체크")

goal = st.checkbox("Streamlit 앱 파일 만들기", value=st.session_state.get("goal", False), key="goal")
run = st.checkbox("터미널에서 앱 실행해보기", value=st.session_state.get("run", False), key="run")
edit = st.checkbox("문구를 직접 수정해보기", value=st.session_state.get("edit", False), key="edit")

completed = sum([goal, run, edit])
st.progress(completed / 3)
st.caption(f"완료한 항목: {completed}/3")
