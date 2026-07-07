import React, { useState } from "react";

export default function UserReply({ activeUser, onSubmit, comment }) {
  const [text, setText] = useState(`@${comment} `);
  console.log(text.trim().length);
  console.log(comment.trim().length);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim().length === comment.trim().length + 1) {
      alert("Please enter some text before replying.");
      return;
    }
    onSubmit(text);
    setText("");
  };

  return (
    <>
      <form
        className="profile-comment-container-large-screen"
        onSubmit={handleSubmit}
      >
        <img
          src={activeUser.image.webp}
          alt={`profile picture for ${activeUser.username}`}
          className="size-10"
        />
        <textarea
          placeholder="Add a comment..."
          onChange={(e) => setText(e.target.value)}
          id="reply-text"
          value={text}
        ></textarea>
        <button type="submit" className="btn-1 text-2 text-white uppercase">
          Reply
        </button>
      </form>
      <form
        className="profile-comment-container-small-screen"
        onSubmit={handleSubmit}
      >
        <textarea
          placeholder="Add a comment..."
          onChange={(e) => setText(e.target.value)}
          id="reply-text"
          value={text}
        ></textarea>
        <div className="profile-comment-small-screen-bottom-content">
          <img
            src={activeUser.image.webp}
            alt={`profile picture for ${activeUser.username}`}
            className="size-10"
          />

          <button type="submit" className="btn-1 text-2 text-white uppercase">
            Reply
          </button>
        </div>
      </form>
    </>
  );
}
