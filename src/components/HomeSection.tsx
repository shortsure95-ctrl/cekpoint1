import React, { useMemo, useState } from "react";
import { Product, Notice, SystemConfig } from "../types";
import {
  ShoppingCart,
  Copy,
  Check,
  Bell,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Server,
  Globe2,
  Mail,
  Sparkles,
  PlayCircle,
  ArrowRight,
  AlertCircle,
  PackageCheck,
  Wallet,
  X,
  Download,
  Link as LinkIcon,
  Users,
  Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HomeSectionProps {
  products: Product[];
  notices: Notice[];
  config: SystemConfig;
  userBalance: number;
  onRefresh: () => void;
  onBuy: (productId: string, quantity: number) => Promise<{ purchasedMails: string[] }>;
}

const productMeta = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes("proxy") || lower.includes("প্রক্সি")) {
    if (lower.includes("owl")) {
      return {
        Icon: Globe2,
        title: "Proxy",
        badge: "Residential",
        iconClass: "service-icon indigo",
        accent: "from-blue-500 to-indigo-600"
      };
    }
    return {
      Icon: Server,
      title: "Proxy",
      badge: "High Speed",
      iconClass: "service-icon violet",
      accent: "from-violet-500 to-blue-600"
    };
  }
  if (lower.includes("mail") || lower.includes("fresh")) {
    return {
      Icon: Mail,
      title: "Service",
      badge: "Fresh Service",
      iconClass: "service-icon rose",
      accent: "from-rose-500 to-pink-600"
    };
  }
  return {
    Icon: Sparkles,
    title: "Digital",
    badge: "Premium",
    iconClass: "service-icon blue",
    accent: "from-sky-500 to-blue-600"
  };
};

const safeProductName = (name: string) => {
  return name
    .replace(/hotmail/gi, "Fresh")
    .replace(/gmail/gi, "Digital")
    .replace(/outlook/gi, "Mail")
    .replace(/account/gi, "Service")
    .replace(/অ্যাকাউন্ট/gi, "সার্ভিস");
};

const safeDescription = (description: string) => {
  if (!description) return "দ্রুত ডেলিভারি, ব্যালেন্স পেমেন্ট এবং এডমিন সাপোর্টসহ সার্ভিস।";
  return description
    .replace(/হটমেইল/gi, "ফ্রেশ")
    .replace(/আউটলুক/gi, "ডিজিটাল")
    .replace(/মেইল ক্রয়ের/gi, "সার্ভিস অর্ডারের")
    .replace(/অ্যাকাউন্ট/gi, "সার্ভিস");
};

export const HomeSection: React.FC<HomeSectionProps> = ({
  products,
  notices,
  config,
  userBalance,
  onRefresh,
  onBuy
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [buying, setBuying] = useState<boolean>(false);
  const [purchasedItems, setPurchasedItems] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [allCopied, setAllCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const latestNotice = useMemo(() => notices?.[0], [notices]);
  const inStock = products.filter((p) => p.stock > 0).length;

  const handleOpenBuyModal = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setPurchasedItems([]);
    setError(null);
    setAllCopied(false);
  };

  const handleBuy = async () => {
    if (!selectedProduct) return;
    setBuying(true);
    setError(null);
    try {
      const res = await onBuy(selectedProduct.id, quantity);
      setPurchasedItems(res.purchasedMails || []);
      onRefresh();
    } catch (err: any) {
      setError(err.message || "ক্রয় করতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setBuying(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const copyAll = () => {
    if (purchasedItems.length === 0) return;
    navigator.clipboard.writeText(purchasedItems.join("\n"));
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 1800);
  };

  const downloadTxt = () => {
    if (!selectedProduct || purchasedItems.length === 0) return;
    const file = new Blob([purchasedItems.join("\n")], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = `${safeProductName(selectedProduct.name).replace(/\s+/g, "-").toLowerCase()}-delivery.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="home-ui space-y-5 md:space-y-6">
      <section className="hero-card fade-up">
        <div className="hero-copy">
          <span className="eyebrow"><Zap className="w-3.5 h-3.5" /> RTN Support</span>
          <h2>Fast digital service, wallet payment and support in one place.</h2>
          <p>ব্যালেন্স এড করুন, সার্ভিস অর্ডার করুন, টাস্ক সাবমিট করুন এবং লাইভ সাপোর্ট নিন—সব এক জায়গায়।</p>
        </div>
        <div className="hero-wallet">
          <span>Current Balance</span>
          <strong>৳{Number(userBalance || 0).toFixed(2)}</strong>
          <small>{inStock} টি সার্ভিস এখন স্টকে</small>
        </div>
      </section>

      <section className="quick-grid fade-up delay-1">
        {config.tokenToCodeLink && (
          <a href={config.tokenToCodeLink} target="_blank" rel="noopener noreferrer" className="quick-card sky">
            <ExternalLink className="w-5 h-5" />
            <span>টোকেন টু কোড</span>
            <small>Open tool</small>
          </a>
        )}
        {config.twoFactorCodeLink && (
          <a href={config.twoFactorCodeLink} target="_blank" rel="noopener noreferrer" className="quick-card violet">
            <ShieldCheck className="w-5 h-5" />
            <span>২-ফ্যাক্টর কোড</span>
            <small>Security tool</small>
          </a>
        )}
        {config.whatsappGroupLink && (
          <a href={config.whatsappGroupLink} target="_blank" rel="noopener noreferrer" className="quick-card green">
            <Users className="w-5 h-5" />
            <span>হোয়াটসঅ্যাপ গ্রুপ</span>
            <small>Join support</small>
          </a>
        )}
      </section>

      <section className="section-head fade-up delay-2">
        <div>
          <p>Marketplace</p>
          <h2><ShoppingCart className="w-5 h-5" /> উপলব্ধ সার্ভিসসমূহ</h2>
        </div>
        <button onClick={onRefresh} className="soft-action"><RefreshCw className="w-4 h-4" /> রিফ্রেশ</button>
      </section>

      <section id="product-grid" className="product-list fade-up delay-3">
        {products.length === 0 ? (
          <div className="empty-card">এই মুহূর্তে কোনো সার্ভিস পাওয়া যাচ্ছে না।</div>
        ) : products.map((product) => {
          const meta = productMeta(product.name);
          const Icon = meta.Icon;
          const out = product.stock <= 0;
          return (
            <motion.article
              key={product.id}
              whileHover={{ y: -3 }}
              className={`service-card ${out ? "is-out" : ""}`}
            >
              <div className={meta.iconClass}>
                <Icon className="w-7 h-7" />
              </div>
              <div className="service-body">
                <div className="service-title-row">
                  <h3>{safeProductName(product.name)}</h3>
                  <span className="mini-badge">{meta.badge}</span>
                </div>
                <p>{safeDescription(product.description)}</p>
                <div className="service-badges">
                  <span className={out ? "stock-badge red" : "stock-badge green"}>{out ? "স্টক শেষ" : `${product.stock} pcs available`}</span>
                  <span className="stock-badge blue">Instant delivery</span>
                </div>
              </div>
              <div className="service-buy">
                <small>প্রতি পিস মূল্য</small>
                <strong>৳{product.price}</strong>
                <button disabled={out} onClick={() => handleOpenBuyModal(product)} className="buy-btn">
                  <ShoppingCart className="w-4 h-4" /> কিনুন
                </button>
              </div>
            </motion.article>
          );
        })}
      </section>

      <section className="notice-card fade-up delay-4">
        <div className="notice-icon"><Bell className="w-5 h-5" /></div>
        <div>
          <div className="notice-title-row"><h3>জরুরী নোটিশ</h3><span>NEW</span></div>
          <p>{latestNotice ? latestNotice.content.replace(/হটমেইল|আউটলুক|মেইল অ্যাকাউন্ট/gi, "ডিজিটাল সার্ভিস") : "স্বাগতম RTN Support এ। সার্ভিস সঠিকভাবে ব্যবহার করুন এবং আপডেট পেতে আমাদের সাথে যুক্ত থাকুন। রেফার করে 5% বোনাস ইনকাম করুন।"}</p>
        </div>
      </section>

      <section className="video-card fade-up delay-5">
        <div className="video-head"><PlayCircle className="w-5 h-5" /><div><h3>Basic Guide Videos</h3><p>নতুন ব্যবহারকারীদের জন্য প্রয়োজনীয় ভিডিও</p></div></div>
        <div className="video-links">
          <a href="https://drive.google.com/file/d/184XVSmHHlBpGkYDkQigD_vzcYSN_zlgS/view?usp=sharing" target="_blank" rel="noopener noreferrer">অ্যাকাউন্ট তৈরির ভিডিও <ArrowRight className="w-4 h-4" /></a>
          <a href="https://drive.google.com/file/d/1pOHUpyuK1vC0XKd11FvyXrzJqBY5Lb9J/view?usp=sharing" target="_blank" rel="noopener noreferrer">2FA অন করার ভিডিও <ArrowRight className="w-4 h-4" /></a>
        </div>
      </section>

      <AnimatePresence>
        {selectedProduct && (
          <div className="modal-wrap">
            <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProduct(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="buy-modal"
            >
              <button className="modal-close" onClick={() => setSelectedProduct(null)}><X className="w-4 h-4" /></button>
              <div className="buy-modal-head">
                <div className={`service-icon ${productMeta(selectedProduct.name).iconClass.split(" ").pop() || "blue"}`}>
                  {React.createElement(productMeta(selectedProduct.name).Icon, { className: "w-7 h-7" })}
                </div>
                <div>
                  <h3>{safeProductName(selectedProduct.name)}</h3>
                  <p>স্টক: {selectedProduct.stock} pcs • মূল্য: ৳{selectedProduct.price}</p>
                </div>
              </div>

              {purchasedItems.length === 0 ? (
                <div className="buy-form">
                  <div className="qty-box">
                    <label>পরিমাণ</label>
                    <input type="number" min={1} max={Math.max(1, selectedProduct.stock)} value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value || 1)))} />
                  </div>
                  <div className="total-box"><Wallet className="w-5 h-5" /><span>মোট কাটবে</span><strong>৳{selectedProduct.price * quantity}</strong></div>
                  {error && <div className="error-box"><AlertCircle className="w-4 h-4" />{error}</div>}
                  <button disabled={buying || selectedProduct.stock <= 0} onClick={handleBuy} className="primary-btn full">
                    {buying ? "অর্ডার প্রসেস হচ্ছে..." : "ব্যালেন্স থেকে কিনুন"}
                  </button>
                </div>
              ) : (
                <div className="delivery-box">
                  <div className="success-line"><PackageCheck className="w-5 h-5" /><div><strong>ক্রয় সফল হয়েছে</strong><p>ডেলিভারি আইটেমগুলো নিচে দেওয়া হলো। কপি/ডাউনলোড করে সংরক্ষণ করুন।</p></div></div>
                  <div className="delivery-actions">
                    <button onClick={copyAll} className="soft-action">{allCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {allCopied ? "Copied" : "Copy All"}</button>
                    <button onClick={downloadTxt} className="soft-action"><Download className="w-4 h-4" /> TXT Download</button>
                  </div>
                  <div className="delivery-list">
                    {purchasedItems.map((item, i) => (
                      <div key={`${item}-${i}`}>
                        <code>{item}</code>
                        <button onClick={() => copyToClipboard(item, i)}>{copiedIndex === i ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
