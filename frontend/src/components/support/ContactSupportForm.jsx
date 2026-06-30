import { useState } from "react";
import toast from "react-hot-toast";
import { FileUp, Loader2, Mail, MessageSquareText, Phone, Send, Tag, User } from "lucide-react";

import { ISSUE_CATEGORIES } from "../../data/supportContent";
import { TextField } from "./SupportShared";
import { fieldClass } from "./supportStyles";

const initialForm = {
  name: "",
  email: "",
  mobile_number: "",
  subject: "",
  issue_category: ISSUE_CATEGORIES[0],
  description: "",
  attachment: null
};

export default function ContactSupportForm({ onSubmit, isSubmitting }) {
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
      toast.success("Support ticket submitted");
      setFormData(initialForm);
      event.currentTarget.reset();
    } catch (error) {
      const message = error.response?.data?.detail || "Unable to submit support ticket";
      toast.error(Array.isArray(message) ? "Please check the ticket details" : message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField
          label="Name"
          icon={User}
          value={formData.name}
          onChange={(event) => updateField("name", event.target.value)}
          required
        />
        <TextField
          label="Email"
          icon={Mail}
          type="email"
          value={formData.email}
          onChange={(event) => updateField("email", event.target.value)}
          required
        />
        <TextField
          label="Mobile Number"
          icon={Phone}
          value={formData.mobile_number}
          onChange={(event) => updateField("mobile_number", event.target.value)}
          required
        />
        <TextField
          label="Subject"
          icon={Tag}
          value={formData.subject}
          onChange={(event) => updateField("subject", event.target.value)}
          required
        />
      </div>

      <label className="block">
        <span className="text-xs font-bold text-gray-500 mb-1.5 flex items-center gap-1.5">
          <MessageSquareText className="w-3.5 h-3.5" /> Issue Category
        </span>
        <select
          value={formData.issue_category}
          onChange={(event) => updateField("issue_category", event.target.value)}
          className={fieldClass}
          required
        >
          {ISSUE_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <TextField
        label="Description"
        icon={MessageSquareText}
        as="textarea"
        rows={5}
        value={formData.description}
        onChange={(event) => updateField("description", event.target.value)}
        className="resize-none"
        required
      />

      <label className="block">
        <span className="text-xs font-bold text-gray-500 mb-1.5 flex items-center gap-1.5">
          <FileUp className="w-3.5 h-3.5" /> Attachment Upload
        </span>
        <input
          type="file"
          onChange={(event) => updateField("attachment", event.target.files?.[0] || null)}
          className="block w-full rounded-xl border border-dashed border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-500 file:mr-4 file:rounded-lg file:border-0 file:bg-green-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-green-700 hover:bg-gray-100"
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-green-700 disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        Submit Ticket
      </button>
    </form>
  );
}
