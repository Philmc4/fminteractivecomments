import React, { useState } from "react";
import { FaReply, FaTrash } from "react-icons/fa6";
import { MdModeEditOutline } from "react-icons/md";
import ProfileComment from "./ProfileComment";
import Popup from "./Popup";
import UserReply from "./UserReply";

import Scorecard from "./Scorecard";

export default function Replies({
  activeUser,
  onSubmit,
  comment,
  comments,
  setComments,
  showDialog,
  setShowDialog,
}) {
  // const [showDialog, setShowDialog] = useState(showDialog);
  const [replyDialog, setReplyDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [popupOpen, setPopupOpen] = useState(false);

  const saveEdit = () => {
    const updated = comments.map((c) => {
      if (c.id === comment.id) return { ...c, content: editContent };
      if (c.replies) {
        c.replies = c.replies.map((r) =>
          r.id === comment.id ? { ...r, content: editContent } : r,
        );
      }
      return c;
    });
    setComments(updated);
    setIsEditing(false);
  };

  const deleteComment = () => {
    const updated = comments
      .map((c) => {
        if (c.id === comment.id) return null;
        if (c.replies) {
          c.replies = c.replies.filter((r) => r.id !== comment.id);
        }
        return c;
      })
      .filter(Boolean);
    setComments(updated);
    setPopupOpen(false);
  };

  return (
    <>
      {popupOpen && (
        <Popup setPopupOpen={setPopupOpen} deleteComment={deleteComment} />
      )}
      <div className="replies-main-container-large-screen">
        <Scorecard score={comment.score} />
        <div className="main-content-container">
          <div className="content-top-container">
            <div className="profile-information">
              <img
                src={comment.user.image.webp}
                alt={`profile pic for ${comment.user.username}`}
                className="size-8"
              />
              <p className="text-2 text-Grey-800">{comment.user.username}</p>
              {comment.user.username === activeUser.username ? (
                <p className="text-3 you-reply-text">you</p>
              ) : (
                ""
              )}
              <p className="text-2-regular text-Grey-500">
                {comment.createdAt}
              </p>
            </div>
            {comment.user.username === activeUser.username ? (
              <div className="user-edit">
                <button className="delete" onClick={() => setPopupOpen(true)}>
                  <FaTrash className="size-3 delete-item" />
                  <p className="text-2 delete-item">Delete</p>
                </button>
                <button className="edit" onClick={() => setIsEditing(true)}>
                  <MdModeEditOutline className="size-5 edit-item" />

                  <p className="text-2 edit-item">Edit</p>
                </button>
              </div>
            ) : (
              <button className="reply" onClick={() => setShowDialog(true)}>
                <FaReply className="size-3 reply-item" />

                <p className="text-2 reply-item">Reply</p>
              </button>
            )}
          </div>
          {isEditing ? (
            <div className="reply-edit-container">
              <textarea
                id="reply-text"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              ></textarea>
              <button
                className="btn-1 text-2 text-white uppercase"
                onClick={saveEdit}
              >
                Update
              </button>
            </div>
          ) : (
            <p className="text-2 text-Grey-500">{comment.content}</p>
          )}
        </div>
      </div>
      <div className="replies-main-container-small-screen">
        <div className="profile-information">
          <img
            src={comment.user.image.webp}
            alt={`profile pic for ${comment.user.username}`}
            className="size-8"
          />
          <p className="text-2 text-Grey-800">{comment.user.username}</p>
          {comment.user.username === activeUser.username ? (
            <p className="text-3 you-reply-text">you</p>
          ) : (
            ""
          )}
          <p className="text-2-regular text-Grey-500">{comment.createdAt}</p>
        </div>
        {isEditing ? (
          <div className="reply-edit-container">
            <textarea
              id="reply-text"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
            ></textarea>
            <button
              className="btn-1 text-2 text-white uppercase"
              onClick={saveEdit}
            >
              Update
            </button>
          </div>
        ) : (
          <p className="text-2 text-Grey-500">{comment.content}</p>
        )}
        <div className="replies-bottom-content-small-screen">
          <Scorecard score={comment.score} />
          <div className="content-top-container">
            {comment.user.username === activeUser.username ? (
              <div className="user-edit">
                <button className="delete" onClick={() => setPopupOpen(true)}>
                  <FaTrash className="size-3 delete-item" />
                  <p className="text-2 delete-item">Delete</p>
                </button>
                <button className="edit" onClick={() => setIsEditing(true)}>
                  <MdModeEditOutline className="size-5 edit-item" />

                  <p className="text-2 edit-item">Edit</p>
                </button>
              </div>
            ) : (
              <button className="reply" onClick={() => setShowDialog(true)}>
                <FaReply className="size-3 reply-item" />

                <p className="text-2 reply-item">Reply</p>
              </button>
            )}
          </div>
        </div>
      </div>
      {showDialog && (
        <UserReply
          activeUser={activeUser}
          onSubmit={onSubmit}
          replyDialog={replyDialog}
          setReplyDialog={setReplyDialog}
          comment={comment.user.username}
        />
      )}
    </>
  );
}
