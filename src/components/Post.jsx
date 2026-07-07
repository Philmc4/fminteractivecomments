import React, { useState } from "react";
import { FaReply, FaTrash } from "react-icons/fa6";
import { MdModeEditOutline } from "react-icons/md";

import Scorecard from "./Scorecard";
import Replies from "./Replies";
import ProfileComment from "./ProfileComment";
import UserReply from "./UserReply";
import Popup from "./Popup";

export default function Post({
  activeUser,
  comment,
  comments,
  setComments,
  parentId = null,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [deletePopup, setDeletePopup] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [showDialog, setShowDialog] = useState(false);
  const [replyDialog, setReplyDialog] = useState(false);

  const handleAddReply = (text) => {
    const newReply = {
      id: Date.now(),
      content: text,
      createdAt: "Just now",
      score: 0,
      user: activeUser,
      replyingTo: comment.user.username,
    };

    const updated = comments.map((c) => {
      if (c.id === (parentId || comment.id)) {
        return { ...c, replies: [newReply, ...(c.replies || [])] };
      }
      return c;
    });

    setComments(updated);
    setShowDialog(false);
    setReplyDialog(false);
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
    setDeletePopup(false);
  };

  const saveEdit = () => {
    const updated = comments.map((c) => {
      if (c.id === comments.id) return { ...c, content: editContent };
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

  return (
    <>
      {deletePopup && (
        <Popup setPopupOpen={setDeletePopup} deleteComment={deleteComment} />
      )}
      <div className="comment-main-container-large-screen">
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
                <button className="delete" onClick={() => setDeletePopup(true)}>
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
          {/* <p className="text-2 text-Grey-500">{comment.content}</p> */}
        </div>
      </div>
      <div className="comment-main-container-small-screen">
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
        <div className="small-screen-comment-bottom-content">
          <Scorecard score={comment.score} />
          <div className="content-top-container">
            {comment.user.username === activeUser.username ? (
              <div className="user-edit">
                <button className="delete" onClick={() => setDeletePopup(true)}>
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

        {/* <div className="main-content-container"></div> */}
      </div>
      {showDialog && (
        <UserReply
          activeUser={activeUser}
          comments={comments}
          setComments={setComments}
          onSubmit={handleAddReply}
          comment={comment.user.username}
        />
      )}

      {comment.replies.length >= 1 && (
        <div className="replies-list-main-container">
          {comment.replies.map((reply) => (
            <Replies
              onSubmit={handleAddReply}
              reply={reply}
              activeUser={activeUser}
              key={reply.id}
              comment={reply}
              comments={comments}
              setComments={setComments}
              showDialog={replyDialog}
              setShowDialog={setReplyDialog}
            />
          ))}
        </div>
      )}
    </>
  );
}
