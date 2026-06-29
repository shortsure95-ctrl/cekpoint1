import React, { useState } from "react";
import { Submission, SystemConfig } from "../types";
import { CheckCircle, AlertCircle, Clock, Link, FileText, Send, ShieldCheck, CalendarClock, ExternalLink, Info, ClipboardCheck } from "lucide-react";
import { motion } from "motion/react";

interface TaskSectionProps {
  submissions: Submission[];
  config: SystemConfig;
  onSubmitTask: (sheetLink: string, note: string, taskType: '2FA' | '3day_old') => Promise<void>;
  onRefresh: () => void;
}

const statusText = (status: Submission["status"]) => {
  if (status === "approved") return "Approved";
  if (status === "rejected") return "Rejected";
  return "Pending";
};

export const TaskSection: React.FC<TaskSectionProps> = ({ submissions, onSubmitTask, onRefresh }) => {
  const [sheetLink, setSheetLink] = useState("");
  const [note, setNote] = useState("");
  const [taskType, setTaskType] = useState<'2FA' | '3day_old'>('2FA');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!sheetLink.trim()) return setError("গুগল শিট/কাজের লিঙ্কটি দিন।");
    if (!/^https?:\/\//i.test(sheetLink.trim())) return setError("সঠিক লিঙ্ক দিন, যেমন https://docs.google.com/...");
    setSubmitting(true);
    try {
      await onSubmitTask(sheetLink.trim(), note.trim(), taskType);
      setSuccess("টাস্ক সাবমিট হয়েছে। এডমিন রিভিউ করার পর স্ট্যাটাস আপডেট হবে।");
      setSheetLink("");
      setNote("");
      onRefresh();
    } catch (err: any) {
      setError(err.message || "সাবমিট করতে সমস্যা হয়েছে।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="task-ui space-y-5">
      <section className="task-hero fade-up">
        <div className="task-hero-icon"><ClipboardCheck className="w-7 h-7" /></div>
        <div>
          <span>Task Submit</span>
          <h2>আপনার completed work link জমা দিন</h2>
          <p>শুধু Google Sheet বা কাজের প্রমাণ লিঙ্ক দিন। কোনো password, OTP, private 2FA code বা ব্যক্তিগত লগইন তথ্য জমা দেবেন না।</p>
        </div>
      </section>

      <section className="task-type-grid fade-up delay-1">
        <button onClick={() => setTaskType("2FA")} className={taskType === "2FA" ? "selected" : ""}>
          <ShieldCheck className="w-6 h-6" />
          <strong>2FA Setup Task</strong>
          <small>নিরাপত্তা সেটআপ সম্পন্ন কাজ</small>
        </button>
        <button onClick={() => setTaskType("3day_old")} className={taskType === "3day_old" ? "selected" : ""}>
          <CalendarClock className="w-6 h-6" />
          <strong>3 Day Old Task</strong>
          <small>৩ দিনের পুরনো কাজের রিপোর্ট</small>
        </button>
      </section>

      <section className="form-card fade-up delay-2">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="field-block">
            <label>Google Sheet / Task Link *</label>
            <div className="input-with-icon">
              <Link className="w-4 h-4" />
              <input value={sheetLink} onChange={(e) => setSheetLink(e.target.value)} placeholder="https://docs.google.com/spreadsheets/..." />
            </div>
          </div>
          <div className="field-block">
            <label>Note / কাজের সংক্ষিপ্ত বিবরণ</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} placeholder="কাজের অবস্থা, sheet row number, বা admin-এর জন্য প্রয়োজনীয় safe note লিখুন..." />
          </div>
          <div className="safe-note"><Info className="w-4 h-4" /> ব্যক্তিগত password, OTP, 2FA secret, recovery code বা third-party credential এখানে দেবেন না।</div>
          {error && <div className="error-box"><AlertCircle className="w-4 h-4" /> {error}</div>}
          {success && <div className="success-box"><CheckCircle className="w-4 h-4" /> {success}</div>}
          <button disabled={submitting} className="primary-btn full" type="submit"><Send className="w-4 h-4" /> {submitting ? "জমা হচ্ছে..." : "টাস্ক সাবমিট করুন"}</button>
        </form>
      </section>

      <section className="history-card fade-up delay-3">
        <div className="history-head"><h3><FileText className="w-4 h-4" /> সাবমিট হিস্ট্রি</h3><span>{submissions.length}</span></div>
        {submissions.length === 0 ? (
          <div className="empty-card compact">এখনও কোনো টাস্ক সাবমিট করা হয়নি।</div>
        ) : (
          <div className="task-history-list">
            {submissions.map((sub) => (
              <motion.article key={sub.id} whileHover={{ y: -2 }}>
                <div>
                  <strong>{sub.taskType === "3day_old" ? "3 Day Old Task" : "2FA Setup Task"}</strong>
                  <small>{new Date(sub.createdAt).toLocaleString()}</small>
                  <a href={sub.sheetLink} target="_blank" rel="noopener noreferrer">Link open <ExternalLink className="w-3 h-3" /></a>
                  {sub.note && <p>{sub.note}</p>}
                </div>
                <span className={`status-pill ${sub.status}`}>{statusText(sub.status)}</span>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
