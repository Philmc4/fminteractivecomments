import "./index.css";
import commentData from "../Data/data.json";
import { useState } from "react";
import Post from "./components/Post";
import ProfileComment from "./components/ProfileComment";

function App() {
  const [data, setData] = useState(commentData);
  const activeUser = data.currentUser;
  const [comments, setComments] = useState(commentData.comments);

  const handleAddComment = (text) => {
    const newComment = {
      id: Date.now(),
      content: text,
      createdAt: "Just now",
      score: 0,
      user: activeUser,
      replies: [],
    };
    setComments((prev) => [...prev, newComment]);
  };

  // const handleAddReply = (text) => {
  //   const newReply = {
  //     id: Date.now(),
  //     content: text,
  //     createdAt: "Just now",
  //     score: 0,
  //     user: activeUser,
  //     replyingTo: comments.user.username,
  //   };

  //   const updated = comments.map((c) => {
  //     if (c.id === (parentId || comment.id)) {
  //       return { ...c, replies: [newReply, ...(c.replies || [])] };
  //     }
  //     return c;
  //   });

  //   setComments(updated);
  // };
  return (
    <main>
      {comments.map((comment) => (
        <div className="post-and-reply-container" key={comment.id}>
          <Post
            comment={comment}
            activeUser={activeUser}
            comments={comments}
            setComments={setComments}
          />
        </div>
      ))}
      <ProfileComment
        activeUser={activeUser}
        comments={comments}
        setComments={setComments}
        onSubmit={handleAddComment}
      />
    </main>
  );
}

export default App;
