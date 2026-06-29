import React, { useMemo, useState } from "react";
import { Deposit, Product, Submission, UserStats, SystemConfig, Notice } from "../types";
import {
  Check,
  X,
  PlusCircle,
  Trash2,
  Upload,
  Settings,
  RefreshCw,
  AlertCircle,
  BellRing,
  ShieldCheck,
  UserMinus,
  DollarSign,
  Network,
  Users,
  WalletCards,
  ShoppingCart,
  Gift,
  MessageCircle,
  Package,
  ClipboardCheck,
  Save,
  Eye,
  Edit3
} from "lucide-react";
import { motion } from "motion/react";

interface AdminPanelProps {
  deposits: Deposit[];
  products: Product[];
  submissions: Submission[];
  users: UserStats[];
  config: SystemConfig;
  notices: Notice[];
  onApproveDeposit: (depositId: string) => Promise<void>;
  onRejectDeposit: (depositId: string) => Promise<void>;
  onAddProduct: (name: string, description: string, price: number) => Promise<void>;
  onDeleteProduct: (productId: string) => Promise<void>;
  onUploadMails: (productId: string, mailsList: string) => Promise<void>;
  onActionSubmission: (submissionId: string, status: "approved" | "rejected") => Promise<void>;
  onToggleBlockUser: (userId: string) => Promise<void>;
  onUpdateUserBalance: (userId: string, amount: number) => Promise<void>;
  onUpdateConfig: (config: Partial<SystemConfig>) => Promise<void>;
  onUpdateNotice: (content: string) => Promise<void>;
  onRefresh: () => void;
}

type AdminTab = "dashboard" | "deposits" | "products" | "users" | "tasks" | "notices" | "settings" | "referrals";

const money = (n: number) => `৳${Number(n || 0).toLocaleString("en-US")}`;
const statusBn = (s: string) => s === "approved" ? "Approved" : s === "rejected" ? "Rejected" : "Pending";

export const AdminPanel: React.FC<AdminPanelProps> = ({
  deposits,
  products,
  submissions,
  users,
  config,
  notices,
  onApproveDeposit,
  onRejectDeposit,
  onAddProduct,
  onDeleteProduct,
  onUploadMails,
  onActionSubmission,
  onToggleBlockUser,
  onUpdateUserBalance,
  onUpdateConfig,
  onUpdateNotice,
  onRefresh
}) => {
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [newProduct, setNewProduct] = useState({ name: "", description: "", price: "" });
  const [stockProductId, setStockProductId] = useState("");
  const [stockText, setStockText] = useState("");
  const [noticeText, setNoticeText] = useState(notices[0]?.content || "");
  const [settingsForm, setSettingsForm] = useState({
    bkashNumber: config.bkashNumber || "01609166109",
    referralBonusPercent: String(config.referralBonusPercent || 5),
    tokenToCodeLink: config.tokenToCodeLink || "",
    twoFactorCodeLink: config.twoFactorCodeLink || "",
    whatsappGroupLink: config.whatsappGroupLink || "",
    adminWhatsApp: config.adminWhatsApp || "",
    developerWhatsApp: config.developerWhatsApp || ""
  });
  const [balanceEdit, setBalanceEdit] = useState<{ userId: string; amount: string } | null>(null);

  const pendingDeposits = deposits.filter((d) => d.status === "pending");
  const approvedDeposits = deposits.filter((d) => d.status === "approved");
  const totalDeposits = approvedDeposits.reduce((sum, d) => sum + d.amount, 0);
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const pendingTasks = submissions.filter((s) => s.status === "pending").length;
  const referralUsers = users.filter((u) => u.referredBy);

  const kpis = [
    { label: "Total Users", value: users.length, icon: Users, className: "blue" },
    { label: "Pending Deposits", value: pendingDeposits.length, icon: WalletCards, className: "amber" },
    { label: "Approved Money", value: money(totalDeposits), icon: DollarSign, className: "green" },
    { label: "Available Stock", value: totalStock, icon: Package, className: "violet" },
    { label: "Referral Users", value: referralUsers.length, icon: Gift, className: "rose" },
    { label: "Pending Tasks", value: pendingTasks, icon: ClipboardCheck, className: "sky" }
  ];

  const flash = (type: "success" | "error", msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 2500);
  };

  const submitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.price) return flash("error", "Product name and price required.");
    try {
      await onAddProduct(newProduct.name.trim(), newProduct.description.trim(), Number(newProduct.price));
      setNewProduct({ name: "", description: "", price: "" });
      flash("success", "Product added.");
    } catch (err: any) {
      flash("error", err.message || "Product add failed.");
    }
  };

  const submitStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stockProductId || !stockText.trim()) return flash("error", "Select product and paste stock items.");
    try {
      await onUploadMails(stockProductId, stockText);
      setStockText("");
      flash("success", "Stock loaded successfully.");
    } catch (err: any) {
      flash("error", err.message || "Stock upload failed.");
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onUpdateConfig({
        bkashNumber: settingsForm.bkashNumber,
        referralBonusPercent: Number(settingsForm.referralBonusPercent),
        tokenToCodeLink: settingsForm.tokenToCodeLink,
        twoFactorCodeLink: settingsForm.twoFactorCodeLink,
        whatsappGroupLink: settingsForm.whatsappGroupLink,
        adminWhatsApp: settingsForm.adminWhatsApp,
        developerWhatsApp: settingsForm.developerWhatsApp
      });
      flash("success", "Settings updated.");
    } catch (err: any) {
      flash("error", err.message || "Settings save failed.");
    }
  };

  const saveNotice = async () => {
    try {
      await onUpdateNotice(noticeText);
      flash("success", "Notice published.");
    } catch (err: any) {
      flash("error", err.message || "Notice update failed.");
    }
  };

  return (
    <div className="admin-ui fade-up">
      <section className="admin-hero">
        <div>
          <span className="eyebrow"><ShieldCheck className="w-3.5 h-3.5" /> Admin Control Center</span>
          <h2>RTN Support Dashboard</h2>
          <p>ডিপোজিট, প্রোডাক্ট স্টক, অর্ডার ডেলিভারি, ইউজার, রেফারেল, নোটিশ এবং টাস্ক এক জায়গায় ম্যানেজ করুন।</p>
        </div>
        <div className="admin-hero-actions">
          <button onClick={onRefresh} className="soft-action"><RefreshCw className="w-4 h-4" /> Refresh</button>
          <button onClick={() => setTab("products")} className="primary-btn"><PlusCircle className="w-4 h-4" /> Add Product</button>
          <button onClick={() => setTab("notices")} className="danger-btn"><BellRing className="w-4 h-4" /> Post Notice</button>
        </div>
      </section>

      {alert && <div className={alert.type === "success" ? "success-box" : "error-box"}>{alert.type === "success" ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />} {alert.msg}</div>}

      <nav className="admin-tabs">
        {[
          ["dashboard", "Dashboard"],
          ["deposits", "Deposits"],
          ["products", "Products"],
          ["users", "Users"],
          ["tasks", "Tasks"],
          ["notices", "Notices"],
          ["referrals", "Referral Tree"],
          ["settings", "Settings"]
        ].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id as AdminTab)} className={tab === id ? "active" : ""}>{label}</button>
        ))}
      </nav>

      {tab === "dashboard" && (
        <div className="space-y-5">
          <section className="kpi-grid">
            {kpis.map((k) => {
              const Icon = k.icon;
              return <motion.div key={k.label} whileHover={{ y: -2 }} className={`kpi-card ${k.className}`}><Icon className="w-5 h-5" /><span>{k.label}</span><strong>{k.value}</strong><small>Live system data</small></motion.div>;
            })}
          </section>
          <section className="admin-grid two">
            <Panel title="Pending Deposit Verifications" action={<button onClick={() => setTab("deposits")}>View all</button>}>
              <DepositTable deposits={pendingDeposits.slice(0, 5)} onApproveDeposit={onApproveDeposit} onRejectDeposit={onRejectDeposit} compact />
            </Panel>
            <Panel title="Product Management" action={<button onClick={() => setTab("products")}>View all</button>}>
              <div className="product-mini-list">
                {products.slice(0, 5).map((p) => <div key={p.id}><span>{p.name}</span><small>Stock: {p.stock}</small><strong>{money(p.price)}</strong></div>)}
              </div>
            </Panel>
          </section>
          <section className="admin-grid three">
            <Panel title="Notice Preview"><p className="small-muted">{notices[0]?.content || "No notice"}</p></Panel>
            <Panel title="Recent Tasks"><TaskList submissions={submissions.slice(0, 4)} onActionSubmission={onActionSubmission} compact /></Panel>
            <Panel title="Referral Overview"><ReferralMini users={users} /></Panel>
          </section>
        </div>
      )}

      {tab === "deposits" && (
        <Panel title="Deposit Approval" action={<span className="counter-pill">{pendingDeposits.length} Pending</span>}>
          <DepositTable deposits={deposits} onApproveDeposit={onApproveDeposit} onRejectDeposit={onRejectDeposit} />
        </Panel>
      )}

      {tab === "products" && (
        <div className="admin-grid two align-start">
          <Panel title="Add New Product">
            <form onSubmit={submitProduct} className="admin-form">
              <input value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Product name, e.g. 9 Proxy 1GB" />
              <textarea value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} placeholder="Short product description" rows={3} />
              <input type="number" min={0} value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="Price" />
              <button className="primary-btn full"><PlusCircle className="w-4 h-4" /> Add Product</button>
            </form>
          </Panel>
          <Panel title="Bulk Stock Upload">
            <form onSubmit={submitStock} className="admin-form">
              <select value={stockProductId} onChange={(e) => setStockProductId(e.target.value)}>
                <option value="">Select product</option>
                {products.map((p) => <option key={p.id} value={p.id}>{p.name} — stock {p.stock}</option>)}
              </select>
              <textarea value={stockText} onChange={(e) => setStockText(e.target.value)} rows={6} placeholder={"Paste delivery stock items, one item per line.\nDo not upload passwords, OTP, private 2FA secrets, or unauthorized credentials."} />
              <button className="primary-btn full"><Upload className="w-4 h-4" /> Load Stock</button>
            </form>
          </Panel>
          <Panel title="Current Products" wide>
            <div className="product-admin-list">
              {products.map((p) => <div key={p.id}><Package className="w-5 h-5" /><div><strong>{p.name}</strong><small>{p.description}</small></div><span>{money(p.price)}</span><span className={p.stock > 0 ? "status-pill approved" : "status-pill rejected"}>{p.stock > 0 ? `${p.stock} stock` : "Out"}</span><button onClick={() => onDeleteProduct(p.id)} className="icon-danger"><Trash2 className="w-4 h-4" /></button></div>)}
            </div>
          </Panel>
        </div>
      )}

      {tab === "users" && (
        <Panel title="Users & Balance">
          <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>User</th><th>Balance</th><th>Deposited</th><th>Referral</th><th>Status</th><th>Action</th></tr></thead><tbody>{users.map((u) => <tr key={u.id}><td><strong>{u.displayName || u.id}</strong><small>{u.id}</small></td><td>{money(u.balance)}</td><td>{money(u.totalDeposited)}</td><td>{u.referralsCount}</td><td><span className={u.isBlocked ? "status-pill rejected" : "status-pill approved"}>{u.isBlocked ? "Blocked" : "Active"}</span></td><td className="actions-cell">{balanceEdit?.userId === u.id ? <><input className="mini-input" type="number" value={balanceEdit.amount} onChange={(e) => setBalanceEdit({ userId: u.id, amount: e.target.value })} /><button onClick={async () => { await onUpdateUserBalance(u.id, Number(balanceEdit.amount)); setBalanceEdit(null); }} className="approve-btn"><Save className="w-3 h-3" /></button></> : <button onClick={() => setBalanceEdit({ userId: u.id, amount: String(u.balance) })} className="soft-action small"><Edit3 className="w-3 h-3" /></button>} {!u.isAdmin && <button onClick={() => onToggleBlockUser(u.id)} className="reject-btn"><UserMinus className="w-3 h-3" /></button>}</td></tr>)}</tbody></table></div>
        </Panel>
      )}

      {tab === "tasks" && <Panel title="Task Submissions"><TaskList submissions={submissions} onActionSubmission={onActionSubmission} /></Panel>}

      {tab === "notices" && (
        <Panel title="Notice Management">
          <textarea value={noticeText} onChange={(e) => setNoticeText(e.target.value)} className="big-textarea" rows={7} placeholder="Write notice here" />
          <button onClick={saveNotice} className="danger-btn"><BellRing className="w-4 h-4" /> Publish Notice</button>
        </Panel>
      )}

      {tab === "referrals" && <Panel title="Referral Tree View"><ReferralMini users={users} large /></Panel>}

      {tab === "settings" && (
        <Panel title="System Settings">
          <form onSubmit={saveSettings} className="settings-grid">
            {Object.entries(settingsForm).map(([key, value]) => (
              <label key={key}><span>{key}</span><input value={value} onChange={(e) => setSettingsForm({ ...settingsForm, [key]: e.target.value })} /></label>
            ))}
            <button className="primary-btn full"><Settings className="w-4 h-4" /> Save Settings</button>
          </form>
        </Panel>
      )}
    </div>
  );
};

function Panel({ title, children, action, wide }: { title: string; children: React.ReactNode; action?: React.ReactNode; wide?: boolean }) {
  return <section className={`admin-panel-card ${wide ? "wide" : ""}`}><div className="panel-head"><h3>{title}</h3>{action}</div>{children}</section>;
}

function DepositTable({ deposits, onApproveDeposit, onRejectDeposit, compact }: { deposits: Deposit[]; onApproveDeposit: (id: string) => Promise<void>; onRejectDeposit: (id: string) => Promise<void>; compact?: boolean }) {
  if (deposits.length === 0) return <div className="empty-card compact">No deposits found.</div>;
  return <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>User</th><th>Amount</th><th>TxID</th><th>Screenshot</th><th>Status</th><th>Action</th></tr></thead><tbody>{deposits.map((d) => <tr key={d.id}><td><strong>{d.userId}</strong><small>{new Date(d.createdAt).toLocaleString()}</small></td><td>{money(d.amount)}</td><td><code>{d.transactionId}</code></td><td>{d.screenshot ? <a href={d.screenshot} target="_blank" rel="noopener noreferrer" className="soft-action small"><Eye className="w-3 h-3" /> View</a> : <span className="small-muted">No file</span>}</td><td><span className={`status-pill ${d.status}`}>{statusBn(d.status)}</span></td><td className="actions-cell">{d.status === "pending" ? <><button onClick={() => onApproveDeposit(d.id)} className="approve-btn"><Check className="w-3 h-3" /> {!compact && "Approve"}</button><button onClick={() => onRejectDeposit(d.id)} className="reject-btn"><X className="w-3 h-3" /> {!compact && "Reject"}</button></> : <span className="small-muted">Done</span>}</td></tr>)}</tbody></table></div>;
}

function TaskList({ submissions, onActionSubmission, compact }: { submissions: Submission[]; onActionSubmission: (id: string, status: "approved" | "rejected") => Promise<void>; compact?: boolean }) {
  if (submissions.length === 0) return <div className="empty-card compact">No task submissions.</div>;
  return <div className="task-admin-list">{submissions.map((s) => <div key={s.id}><div><strong>{s.taskType === "3day_old" ? "3 Day Old Task" : "2FA Setup Task"}</strong><small>{s.userId} • {new Date(s.createdAt).toLocaleString()}</small><a href={s.sheetLink} target="_blank" rel="noopener noreferrer">Open link</a>{!compact && s.note && <p>{s.note}</p>}</div><span className={`status-pill ${s.status}`}>{statusBn(s.status)}</span>{s.status === "pending" && <div className="actions-cell"><button onClick={() => onActionSubmission(s.id, "approved")} className="approve-btn"><Check className="w-3 h-3" /></button><button onClick={() => onActionSubmission(s.id, "rejected")} className="reject-btn"><X className="w-3 h-3" /></button></div>}</div>)}</div>;
}

function ReferralMini({ users, large }: { users: UserStats[]; large?: boolean }) {
  const roots = users.filter((u) => !u.referredBy).slice(0, large ? 6 : 2);
  return <div className={`ref-tree ${large ? "large" : ""}`}>{roots.map((root) => { const kids = users.filter((u) => u.referredBy === root.id); return <div className="ref-node-wrap" key={root.id}><div className="ref-node root"><Network className="w-4 h-4" />{root.displayName || root.id}<small>{kids.length} direct users</small></div><div className="ref-children">{kids.slice(0, 4).map((k) => <div key={k.id} className="ref-node"><span>{k.displayName || k.id}</span><small>{money(k.totalDeposited)}</small></div>)}</div></div>;})}</div>;
}
