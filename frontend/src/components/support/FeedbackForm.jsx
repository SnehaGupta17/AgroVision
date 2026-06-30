import { useState } from "react";
import toast from "react-hot-toast";
import { Lightbulb, Loader2, MessageSquare, Send, Star } from "lucide-react";

import { TextField } from "./SupportShared";

const initialForm = {
  rating: 0,
  review: "",
  suggestions: ""
};

export default function FeedbackForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(initialForm);

  const updateField = (key, value) => {
    setFormData((current) => ({
      ...current,
      [key]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await onSubmit(formData);
      toast.success("Feedback submitted");
      setFormData(initialForm);
    } catch (error) {
      const message = error.response?.data?.detail || "Unable to submit feedback";
      toast.error(Array.isArray(message) ? "Please check the feedback fields" : message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <span className="text-xs font-bold text-gray-500 mb-2 flex items-center gap-1.5">
          <Star className="w-3.5 h-3.5" /> Rating
        </span>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => updateField("rating", rating)}
              aria-label={`Rate ${rating}`}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                formData.rating >= rating
                  ? "bg-amber-50 border-amber-200 text-amber-500"
                  : "bg-gray-50 border-gray-100 text-gray-300 hover:bg-gray-100"
              }`}
            >
              <Star className="w-5 h-5 fill-current" />
            </button>
          ))}
        </div>
      </div>

      <TextField
        label="Review"
        icon={MessageSquare}
        as="textarea"
        rows={4}
        value={formData.review}
        onChange={(event) => updateField("review", event.target.value)}
        className="resize-none"
        required
      />
      <TextField
        label="Suggestions"
        icon={Lightbulb}
        as="textarea"
        rows={4}
        value={formData.suggestions}
        onChange={(event) => updateField("suggestions", event.target.value)}
        className="resize-none"
      />

      <button
        type="submit"
        disabled={isSubmitting || !formData.rating}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-green-700 disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        Submit Feedback
      </button>
    </form>
  );
}
