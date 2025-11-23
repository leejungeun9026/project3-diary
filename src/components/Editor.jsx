import { useState } from "react";
import "./Editor.css";
import { emotionList, getFormattedDate } from "../util";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import EmotionItem from "./EmotionItem";

const Editor = ({ initData, onSubmit }) => {
  const [state, setState] = useState({
    date: getFormattedDate(new Date()),
    emotionId: 3,
    content: "",
  });

  const handleSubmit = () => {
    onSubmit(state);
  };

  const handleChangeDate = (e) => {
    setState({
      ...state,
      date: e.target.value,
    });
  };

  const handleChangeContent = (e) => {
    setState({
      ...state,
      content: e.target.value,
    });
  };

  const navigate = useNavigate();
  const handleOnGoBack = () => {
    navigate(-1);
  };
  const handleChangeEmotion = (emotionId) => {
    setState({
      ...state,
      emotionId,
    });
  };

  return (
    <div className="Editor">
      <section className="editor_section">
        <h4>오늘 날짜</h4>
        <div className="input_wrapper">
          <input
            type="date"
            name="date"
            value={state.date}
            onChange={handleChangeDate}
          />
        </div>
      </section>
      <section className="editor_section">
        <h4>오늘 감정</h4>
        <div className="input_wrapper emotion_list_wrapper">
          {emotionList.map((item) => (
            <EmotionItem
              key={item.id}
              {...item}
              onClick={handleChangeEmotion}
              isSelected={state.emotionId === item.id}
            />
          ))}
        </div>
      </section>
      <section className="editor_section">
        <h4>오늘 일기</h4>
        <div className="input_wrapper">
          <textarea
            name="content"
            id=""
            placeholder="오늘은 어땠나요?"
            value={state.content}
            onChange={handleChangeContent}
          ></textarea>
        </div>
      </section>
      <section className="editor_section bottom_section">
        <Button text={"취소하기"} onClick={handleOnGoBack} />
        <Button text={"작성 완료"} type={"positive"} onClick={handleSubmit} />
      </section>
    </div>
  );
};

export default Editor;
