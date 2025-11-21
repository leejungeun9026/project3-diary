import React from 'react'

const Editor = ({ initData, onSubmit }) => {
  return (
    <div className='Editor'>
      <section className="editor_section">
        <h4>오늘 날짜</h4>
      </section>
      <section className="editor_section">
        <h4>오늘 감정</h4>
      </section>
      <section className="editor_section">
        <h4>오늘 일기</h4>
      </section>
      <section className="editor_section">
        <h4>작성완료, 취소</h4>
      </section>
    </div>
  )
}

export default Editor