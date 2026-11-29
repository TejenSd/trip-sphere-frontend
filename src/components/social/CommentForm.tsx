import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface CommentFormProps {
  tripId: string;
  onSubmit: (content: string) => void;
}

export const CommentForm: React.FC<CommentFormProps> = ({ onSubmit }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        placeholder="Write a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 border-none bg-slate-50/50 focus:ring-0 focus:border-transparent pl-4"
        label=""
      />
      <Button variant="primary" size="sm" type="submit" disabled={!content.trim()}>
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
};