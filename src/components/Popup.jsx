import React from "react";

export default function Popup({ setPopupOpen, deleteComment }) {
  return (
    <div className="popup-background" onClick={() => setPopupOpen(false)}>
      <div className="popup-main-content">
        <p className="text-1 text-Grey-800">Delete comment</p>
        <p className="text-2-regular text-Grey-500">
          Are you sure you want to delete this comment? This will remove the
          comment and can’t be undone.
        </p>
        <div className="popup-buttons">
          <button
            className="cancel text-2 uppercase text-white"
            onClick={() => setPopupOpen(false)}
          >
            no, cancel
          </button>
          <button
            className="delete-btn text-2 uppercase text-white"
            onClick={deleteComment}
          >
            yes, delete
          </button>
        </div>
      </div>
    </div>
  );
}
