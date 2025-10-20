
import React, { useState } from 'react';
import { MOCK_COMMENTS, MOCK_USER } from '../constants';
import type { Comment } from '../types';

export const CommentSection: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment: Comment = {
        id: `c${Date.now()}`,
        user: MOCK_USER,
        text: newComment,
        timestamp: 'Just now',
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  return (
    <div className="p-2 h-full flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start gap-3">
            <img src={comment.user.avatar} alt={comment.user.name} className="w-8 h-8 rounded-full" />
            <div>
              <p className="text-xs font-bold text-gray-300">{comment.user.name}</p>
              <p className="text-sm text-white">{comment.text}</p>
              <p className="text-xs text-gray-500 mt-1">{comment.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleAddComment} className="mt-4 flex gap-2">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-pink"
        />
        <button type="submit" className="bg-brand-pink text-white font-semibold px-4 py-2 rounded-full text-sm">
          Send
        </button>
      </form>
    </div>
  );
};
