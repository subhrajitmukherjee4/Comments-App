import { useState } from "react";
import CommentForm from "./CommentForm";

export default function Comment() {
  let [comments, setComments] = useState([]);

  let addNewComment = (comment) => {
    setComments((currComments) => [...currComments, comment]);
  };

  return (
    <>
      <div>
        <h4 className="text-2xl font-semibold text-gray-800 mb-4">
          All Comments
        </h4>

        {comments.length === 0 && (
          <p className="text-gray-500">No comments yet. Be the first to post!</p>
        )}

        <div className="space-y-4">
          {comments.map((comment, i) => (
            <div
              key={i}
              className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm"
            >
              <span className="block text-gray-700 font-medium">
                {comment.remarks}
              </span>
              <span className="text-yellow-600 font-semibold">
                Rating: {comment.rating}
              </span>
              <p className="text-gray-500 mt-1">- @{comment.username}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="my-6 border-gray-300" />

      <CommentForm addNewComment={addNewComment} />
    </>
  );
}
