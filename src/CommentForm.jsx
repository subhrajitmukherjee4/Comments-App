import { useState } from "react";
 function CommentForm({ addNewComment }) {
  let [formData, setFormData] = useState({
    username: "",
    remarks: "",
    rating: 5,
  });

  let [isValid, setIsValid] = useState(true);

  let handleInputChange = (event) => {
    setFormData((currData) => ({
      ...currData,
      [event.target.name]: event.target.value,
    }));
  };

  let handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.username.trim()) {
      setIsValid(false);
      return;
    }

    setIsValid(true);
    addNewComment(formData);

    setFormData({
      username: "",
      remarks: "",
      rating: 5,
    });
  };

  return (
    <div>
      <h4 className="text-xl font-semibold text-gray-800 mb-4">
        Post a Comment
      </h4>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username */}
        <div>
          <label htmlFor="username" className="block text-gray-700 font-medium">
            Username
          </label>
          <input
            placeholder="Enter username"
            value={formData.username}
            name="username"
            id="username"
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
          {!isValid && (
            <p className="text-red-500 text-sm mt-1">
              Username cannot be empty
            </p>
          )}
        </div>

        {/* Remarks */}
        <div>
          <label htmlFor="remarks" className="block text-gray-700 font-medium">
            Remarks
          </label>
          <textarea
            placeholder="Write your remarks..."
            value={formData.remarks}
            name="remarks"
            id="remarks"
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-lg p-2 mt-1 h-24 resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Rating */}
        <div>
          <label htmlFor="rating" className="block text-gray-700 font-medium">
            Rating
          </label>
          <input
            type="number"
            min={1}
            max={10}
            value={formData.rating}
            name="rating"
            id="rating"
            onChange={handleInputChange}
            className="w-24 border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-lg transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
export default CommentForm;