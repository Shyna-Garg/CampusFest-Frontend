import { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";

import Button from "../../ui/Button";
import { registerEvent } from "../../../api/registrationApi";

function RegistrationModal({ event, onClose, onSuccess }) {
  const minSize = event.minTeamSize || 1;
  const maxSize = event.maxTeamSize || 1;

  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState(
    Array.from({ length: minSize }, () => ({
      name: "",
      email: "",
    })),
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addMember = () => {
    if (members.length < maxSize) {
      setMembers([...members, { name: "", email: "" }]);
    }
  };

  const removeMember = (index) => {
    if (members.length > minSize) {
      setMembers(members.filter((_, i) => i !== index));
    }
  };

  const updateMember = (index, field, value) => {
    setMembers((previous) =>
      previous.map((member, i) =>
        i === index ? { ...member, [field]: value } : member,
      ),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    if (!teamName.trim()) {
  setError("Team name is required.");
  return;
}

    const cleanedMembers = members.map((member) => ({
      name: member.name.trim(),
      email: member.email.trim().toLowerCase(),
    }));

    if (cleanedMembers.some((m) => !m.name || !m.email)) {
      setError("Please fill in all member details.");
      return;
    }

    const emails = cleanedMembers.map((m) => m.email);

    if (new Set(emails).size !== emails.length) {
      setError("Team members must have unique email addresses.");
      return;
    }

    try {
      setLoading(true);

      const response = await registerEvent(event._id, {
        teamName: teamName.trim(),
        members: cleanedMembers,
      });

      onSuccess(response);
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl"
      >
        {/* Header */}

        <div className="flex items-center justify-between">
          <h2 id="registration-title" className="text-2xl font-bold">
            Event Registration
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close registration"
            className="rounded-full p-2 hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Event Information */}

        <div className="mt-5 rounded-2xl bg-indigo-50 p-5">
          <h3 className="text-lg font-bold text-indigo-700">{event.title}</h3>

          <p className="mt-2 text-sm text-slate-600">
            Team Size: {minSize} - {maxSize} members
          </p>

          <p className="mt-1 font-semibold text-indigo-600">
            Registration Fee: ₹{event.price}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          {/* Team Name */}

          <label className="text-sm font-semibold">
            Team Name <span className="text-red-500">*</span>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter team name"
              required
              className="mt-2 w-full rounded-xl border p-3 outline-none focus:border-indigo-600"
            />
          </label>

          {/* Team Members */}

          <div className="mt-6 flex items-center justify-between">
            <h3 className="font-bold">Team Members</h3>

            <span className="text-sm text-slate-500">
              {members.length}/{maxSize}
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {members.map((member, index) => (
              <div key={index} className="rounded-2xl border bg-slate-50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold">Member {index + 1}</h4>

                  {members.length > minSize && (
                    <button
                      type="button"
                      onClick={() => removeMember(index)}
                      aria-label={`Remove member ${index + 1}`}
                      className="text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  aria-label={`Member ${index + 1} name`}
                  placeholder="Full Name"
                  value={member.name}
                  onChange={(e) => updateMember(index, "name", e.target.value)}
                  required
                  className="w-full rounded-xl border bg-white p-3 outline-none focus:border-indigo-600"
                />

                <input
                  type="email"
                  aria-label={`Member ${index + 1} email`}
                  placeholder="Email Address"
                  value={member.email}
                  onChange={(e) => updateMember(index, "email", e.target.value)}
                  required
                  className="mt-3 w-full rounded-xl border bg-white p-3 outline-none focus:border-indigo-600"
                />
              </div>
            ))}
          </div>

          {/* Add Member */}

          {members.length < maxSize && (
            <button
              type="button"
              onClick={addMember}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-500 p-3 font-semibold text-indigo-600 hover:bg-indigo-50"
            >
              <Plus size={18} />
              Add Team Member
            </button>
          )}

          {/* Error Message */}

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </div>
          )}

          {/* Submit */}

          <Button
            type="submit"
            disabled={loading}
            className="mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Registering..." : "Confirm Registration"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default RegistrationModal;
