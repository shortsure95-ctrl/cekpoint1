var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");
var app = (0, import_express.default)();
var PORT = 3e3;
var DB_FILE = import_path.default.join(process.cwd(), "db.json");
app.use(import_express.default.json());
function readDB() {
  let db = {
    users: [],
    products: [],
    mails: [],
    deposits: [],
    submissions: [],
    notices: [],
    config: {
      referralBonusPercent: 5,
      bkashNumber: "01609166109",
      tokenToCodeLink: "https://code.yamin.bd/index.php/",
      twoFactorCodeLink: "https://2fa.cn/",
      whatsappGroupLink: "https://chat.whatsapp.com/HyjYM2zc6mTBSOGa0xyWJr",
      adminWhatsApp: "8801609166109",
      developerWhatsApp: "8801609166109"
    },
    chatMessages: []
  };
  try {
    if (import_fs.default.existsSync(DB_FILE)) {
      const data = import_fs.default.readFileSync(DB_FILE, "utf-8");
      db = JSON.parse(data);
    }
  } catch (error) {
    console.error("Error reading database", error);
  }
  if (!db.config) {
    db.config = {};
  }
  if (db.config.referralBonusPercent === void 0) db.config.referralBonusPercent = 5;
  if (!db.config.bkashNumber || db.config.bkashNumber === "01788888888") db.config.bkashNumber = "01609166109";
  if (!db.config.tokenToCodeLink || db.config.tokenToCodeLink.includes("example.com")) db.config.tokenToCodeLink = "https://code.yamin.bd/index.php/";
  if (!db.config.twoFactorCodeLink || db.config.twoFactorCodeLink.includes("example.com")) db.config.twoFactorCodeLink = "https://2fa.cn/";
  if (!db.config.whatsappGroupLink || db.config.whatsappGroupLink.includes("GzB92f7X")) db.config.whatsappGroupLink = "https://chat.whatsapp.com/HyjYM2zc6mTBSOGa0xyWJr";
  if (!db.config.adminWhatsApp || db.config.adminWhatsApp === "8801788888888") db.config.adminWhatsApp = "8801609166109";
  if (!db.config.developerWhatsApp || db.config.developerWhatsApp === "8801700000000") db.config.developerWhatsApp = "8801609166109";
  if (db.config.sourcingLink !== void 0) {
    delete db.config.sourcingLink;
  }
  if (!db.products) db.products = [];
  if (!db.mails) db.mails = [];
  if (!db.deposits) db.deposits = [];
  if (!db.submissions) db.submissions = [];
  if (!db.notices) db.notices = [];
  if (!db.chatMessages) db.chatMessages = [];
  const requiredProducts = [
    {
      id: "prod-fresh-digital-service-1tk",
      name: "Fresh Digital Service 1 tk",
      description: "\u09AB\u09CD\u09B0\u09C7\u09B6 \u09A1\u09BF\u099C\u09BF\u099F\u09BE\u09B2 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u09E7 \u099F\u09BE\u0995\u09BE\u0964 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7\u09B0 \u09AA\u09B0 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u098F\u09AC\u0982 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F \u09AA\u09BE\u09AC\u09C7\u09A8\u0964",
      price: 1,
      stock: 0
    },
    {
      id: "prod-9proxy-1gb",
      name: "9 Proxy 1GB 150 tk",
      description: "\u09EF \u09AA\u09CD\u09B0\u0995\u09CD\u09B8\u09BF \u09E7\u099C\u09BF\u09AC\u09BF \u09E7\u09EB\u09E6 \u099F\u09BE\u0995\u09BE\u0964 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09AF\u09CB\u0997\u09CD\u09AF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u0964",
      price: 150,
      stock: 0
    },
    {
      id: "prod-owlproxy-200mb",
      name: "Owl Proxy 200MB 20 tk",
      description: "\u0986\u0989\u09B2 \u09AA\u09CD\u09B0\u0995\u09CD\u09B8\u09BF \u09E8\u09E6\u09E6\u098F\u09AE\u09AC\u09BF \u09E8\u09E6 \u099F\u09BE\u0995\u09BE\u0964 \u0995\u09BE\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u0964",
      price: 20,
      stock: 0
    }
  ];
  for (const reqP of requiredProducts) {
    if (!db.products.some((p) => p.name.toLowerCase() === reqP.name.toLowerCase() || p.id === reqP.id)) {
      db.products.push(reqP);
    }
  }
  if (db.notices.length === 0) {
    db.notices.push({
      id: "not-default",
      content: "\u0986\u09B8\u09B8\u09BE\u09B2\u09BE\u09AE\u09C1 \u0986\u09B2\u09BE\u0987\u0995\u09C1\u09AE, \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u09B8\u09C7\u09B2\u09BF\u0982 \u0993\u09DF\u09C7\u09AC\u09B8\u09BE\u0987\u099F\u09C7 \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u09B8\u09CD\u09AC\u09BE\u0997\u09A4\u09AE\u0964 \u098F\u0996\u09A8 \u09A5\u09C7\u0995\u09C7 \u0986\u09AA\u09A8\u09BE\u09B0\u09BE \u0996\u09C1\u09AC \u09B8\u09B9\u099C\u09C7\u0987 \u09AC\u09BF\u0995\u09BE\u09B6 \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F\u09C7\u09B0 \u09AE\u09BE\u09A7\u09CD\u09AF\u09AE\u09C7 \u09A1\u09BF\u099C\u09BF\u099F\u09BE\u09B2 \u098F\u09AC\u0982 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F \u0995\u09CD\u09B0\u09DF \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09AC\u09C7\u09A8\u0964 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09A3\u09CD\u09AF \u09A8\u09BF\u09DF\u09AE\u09BF\u09A4 \u09AF\u09C1\u0995\u09CD\u09A4 \u0995\u09B0\u09BE \u09B9\u099A\u09CD\u099B\u09C7\u0964 \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u09C7 \u09B2\u09BE\u0987\u09AD \u099A\u09CD\u09AF\u09BE\u099F \u0985\u09A5\u09AC\u09BE \u09B9\u09CB\u09DF\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8\u0964\n\n\u0993\u09DF\u09C7\u09AC\u09B8\u09BE\u0987\u099F\u09C7\u09B0 \u09A8\u09BF\u09DF\u09AE\u09BE\u09AC\u09B2\u09C0 \u098F\u09AC\u0982 \u09A4\u09A5\u09CD\u09AF\u09BE\u09AC\u09B2\u09C0:\n\u09E7. \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8 \u0995\u09B0\u09C7 \u09A8\u09BF\u09AC\u09C7\u09A8\u0964 \u0995\u09CD\u09B0\u09DF\u09C7\u09B0 \u09AA\u09B0 \u09E7 \u0998\u09A3\u09CD\u099F\u09BE \u0993\u09DF\u09BE\u09B0\u09C7\u09A8\u09CD\u099F\u09BF \u09AA\u09BE\u09AC\u09C7\u09A8\u0964\n\u09E8. \u09AC\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09B8 \u098F\u09A1 \u0995\u09B0\u09BE\u09B0 \u09B8\u09AE\u09DF \u0985\u09AC\u09B6\u09CD\u09AF\u0987 \u09B8\u09A0\u09BF\u0995 \u099F\u09CD\u09B0\u09BE\u09A8\u099C\u09C7\u0995\u09B6\u09A8 \u0986\u0987\u09A1\u09BF (TxID) \u098F\u09AC\u0982 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB\u09B0 \u09AC\u09BF\u0995\u09BE\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0\u099F\u09BF \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09AC\u09C7\u09A8\u0964\n\u09E9. \u0995\u09CB\u09A8\u09CB \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8\u09C7 \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u09A5\u09BE\u0995\u09B2\u09C7 \u09A4\u09CE\u0995\u09CD\u09B7\u09A3\u09BE\u09CE \u098F\u09A1\u09AE\u09BF\u09A8 \u099A\u09CD\u09AF\u09BE\u099F \u0985\u09A5\u09AC\u09BE \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09B9\u09CB\u09DF\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09AC\u09C7\u09A8\u0964\n\u09EA. \u09B0\u09C7\u09AB\u09BE\u09B0\u09C7\u09B2 \u09B2\u09BF\u0982\u0995 \u09B6\u09C7\u09DF\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AC\u09A8\u09CD\u09A7\u09C1\u09A6\u09C7\u09B0 \u0987\u09A8\u09AD\u09BE\u0987\u099F \u0995\u09B0\u09C1\u09A8 \u098F\u09AC\u0982 \u09A4\u09BE\u09A6\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F\u09C7 5% \u09AC\u09CB\u09A8\u09BE\u09B8 \u09B2\u09C1\u09AB\u09C7 \u09A8\u09BF\u09A8\u0964",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  return db;
}
function writeDB(data) {
  try {
    import_fs.default.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing to database", error);
  }
}
function authMiddleware(req, res, next) {
  const userId = req.headers["x-user-id"];
  const password = req.headers["x-user-password"];
  if (!userId) {
    res.status(401).json({ error: "\u0985\u09A8\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8! \u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const user = db.users.find((u) => u.id === userId);
  if (!user || user.password !== password) {
    res.status(401).json({ error: "\u09B2\u0997\u0987\u09A8 \u09A4\u09A5\u09CD\u09AF \u09B8\u09A0\u09BF\u0995 \u09A8\u09DF \u0985\u09A5\u09AC\u09BE \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  if (user.isBlocked) {
    res.status(403).json({ error: "\u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F\u099F\u09BF \u09AC\u09CD\u09B2\u0995 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964 \u09A6\u09DF\u09BE \u0995\u09B0\u09C7 \u098F\u09A1\u09AE\u09BF\u09A8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8\u0964" });
    return;
  }
  req.user = user;
  next();
}
function adminMiddleware(req, res, next) {
  const user = req.user;
  if (!user || !user.isAdmin) {
    res.status(430).json({ error: "\u098F\u0987 \u0995\u09BE\u099C\u099F\u09BF \u0995\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09AA\u09A8\u09BE\u09B0 \u098F\u09A1\u09AE\u09BF\u09A8 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u09A8\u09C7\u0987\u0964" });
    return;
  }
  next();
}
app.post("/api/auth/register", (req, res) => {
  const { id, password, referredBy } = req.body;
  if (!id || !password) {
    res.status(400).json({ error: "\u09AC\u09BF\u0995\u09BE\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0 \u098F\u09AC\u0982 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u0986\u09AC\u09B6\u09CD\u09AF\u09BF\u0995\u0964" });
    return;
  }
  const phoneRegex = /^01[3-9]\d{8}$/;
  if (!phoneRegex.test(id)) {
    res.status(400).json({ error: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u098F\u0995\u099F\u09BF \u09B8\u09A0\u09BF\u0995 \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6\u09C0 \u09E7\u09E7-\u09A1\u09BF\u099C\u09BF\u099F\u09C7\u09B0 \u09B8\u099A\u09B2 \u09AC\u09BF\u0995\u09BE\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09A6\u09BF\u09A8 (\u09AF\u09C7\u09AE\u09A8: 01712345678)" });
    return;
  }
  const db = readDB();
  const existingUser = db.users.find((u) => u.id === id);
  if (existingUser) {
    res.status(400).json({ error: "\u098F\u0987 \u09AC\u09BF\u0995\u09BE\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0\u099F\u09BF \u09A6\u09BF\u09DF\u09C7 \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
    return;
  }
  let referrerId = null;
  if (referredBy && referredBy.trim() !== "") {
    const cleanReferrer = referredBy.trim();
    const referrer = db.users.find((u) => u.id === cleanReferrer);
    if (referrer) {
      referrerId = cleanReferrer;
    } else {
      res.status(400).json({ error: "\u09AA\u09CD\u09B0\u09A6\u09A4\u09CD\u09A4 \u09B0\u09C7\u09AB\u09BE\u09B0\u09C7\u09B2 \u09AC\u09BF\u0995\u09BE\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0\u099F\u09BF \u09B8\u09BF\u09B8\u09CD\u099F\u09C7\u09AE\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
      return;
    }
  }
  const newUser = {
    id,
    password,
    balance: 0,
    referredBy: referrerId,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    isBlocked: false,
    isAdmin: false
  };
  db.users.push(newUser);
  writeDB(db);
  res.json({ message: "\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09B8\u09AB\u09B2 \u09B9\u09DF\u09C7\u099B\u09C7!", user: { id: newUser.id, balance: newUser.balance, isAdmin: newUser.isAdmin } });
});
app.post("/api/auth/login", (req, res) => {
  const { id, password } = req.body;
  if (!id || !password) {
    res.status(400).json({ error: "\u09AC\u09BF\u0995\u09BE\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0 \u098F\u09AC\u0982 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u0986\u09AC\u09B6\u09CD\u09AF\u09BF\u0995\u0964" });
    return;
  }
  const db = readDB();
  const user = db.users.find((u) => u.id === id);
  if (!user || user.password !== password) {
    res.status(401).json({ error: "\u09AC\u09BF\u0995\u09BE\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0 \u0985\u09A5\u09AC\u09BE \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1\u099F\u09BF \u09B8\u09A0\u09BF\u0995 \u09A8\u09DF\u0964" });
    return;
  }
  if (user.isBlocked) {
    res.status(403).json({ error: "\u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F\u099F\u09BF \u09AC\u09CD\u09B2\u0995 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
    return;
  }
  res.json({
    message: "\u09B2\u0997\u0987\u09A8 \u09B8\u09AB\u09B2 \u09B9\u09DF\u09C7\u099B\u09C7!",
    user: {
      id: user.id,
      balance: user.balance,
      isAdmin: user.isAdmin,
      referredBy: user.referredBy
    }
  });
});
app.post("/api/auth/verify-admin-pass", authMiddleware, (req, res) => {
  const user = req.user;
  const { password } = req.body;
  if (!password) {
    res.status(400).json({ error: "\u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09BE \u0986\u09AC\u09B6\u09CD\u09AF\u0995\u0964" });
    return;
  }
  const db = readDB();
  const dbUser = db.users.find((u) => u.id === user.id);
  if (!dbUser) {
    res.status(404).json({ error: "\u0987\u0989\u099C\u09BE\u09B0 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  if (dbUser.adminPasswordAttempts === void 0) {
    dbUser.adminPasswordAttempts = 0;
  }
  if (password === "2026") {
    dbUser.adminPasswordAttempts = 0;
    writeDB(db);
    res.json({ success: true });
  } else {
    dbUser.adminPasswordAttempts += 1;
    if (dbUser.adminPasswordAttempts >= 2) {
      dbUser.isBlocked = true;
      writeDB(db);
      res.status(403).json({
        success: false,
        blocked: true,
        error: "\u09AD\u09C1\u09B2 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u09E8 \u09AC\u09BE\u09B0 \u09A6\u09C7\u0993\u09DF\u09BE\u09DF \u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F\u099F\u09BF \u09AC\u09CD\u09B2\u0995 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964"
      });
    } else {
      writeDB(db);
      res.status(400).json({
        success: false,
        blocked: false,
        attemptsRemaining: 2 - dbUser.adminPasswordAttempts,
        error: `\u09AD\u09C1\u09B2 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1! \u0986\u09B0 ${2 - dbUser.adminPasswordAttempts} \u09AC\u09BE\u09B0 \u09AD\u09C1\u09B2 \u09A6\u09BF\u09B2\u09C7 \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F \u09AC\u09CD\u09B2\u0995 \u09B9\u09AC\u09C7\u0964`
      });
    }
  }
});
app.get("/api/config", (req, res) => {
  const db = readDB();
  res.json(db.config);
});
app.get("/api/notice", (req, res) => {
  const db = readDB();
  res.json(db.notices);
});
app.get("/api/user/profile", authMiddleware, (req, res) => {
  const user = req.user;
  res.json({
    id: user.id,
    balance: user.balance,
    isAdmin: user.isAdmin,
    referredBy: user.referredBy,
    displayName: user.displayName || "",
    avatarUrl: user.avatarUrl || "",
    bKashNumber: user.bKashNumber || user.id,
    // default to register phone
    whatsAppNumber: user.whatsAppNumber || "",
    password: user.password || ""
  });
});
app.post("/api/user/profile/update", authMiddleware, (req, res) => {
  const user = req.user;
  const { displayName, avatarUrl, bKashNumber, whatsAppNumber, password } = req.body;
  const db = readDB();
  const dbUser = db.users.find((u) => u.id === user.id);
  if (dbUser) {
    dbUser.displayName = displayName || "";
    dbUser.avatarUrl = avatarUrl || "";
    dbUser.bKashNumber = bKashNumber || user.id;
    dbUser.whatsAppNumber = whatsAppNumber || "";
    if (password && password.trim() !== "") {
      dbUser.password = password;
    }
    writeDB(db);
    res.json({
      success: true,
      displayName: dbUser.displayName,
      avatarUrl: dbUser.avatarUrl,
      bKashNumber: dbUser.bKashNumber,
      whatsAppNumber: dbUser.whatsAppNumber
    });
  } else {
    res.status(404).json({ error: "\u0987\u0989\u099C\u09BE\u09B0 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
  }
});
app.get("/api/products", (req, res) => {
  const db = readDB();
  const productsWithStock = db.products.map((prod) => {
    const unsoldMailsCount = db.mails.filter((m) => m.productId === prod.id && !m.isSold).length;
    return {
      ...prod,
      stock: unsoldMailsCount
    };
  });
  res.json(productsWithStock);
});
app.post("/api/buy", authMiddleware, (req, res) => {
  const user = req.user;
  const { productId, quantity } = req.body;
  if (!productId || !quantity || quantity <= 0) {
    res.status(400).json({ error: "\u09B8\u09A0\u09BF\u0995 \u09AA\u09A3\u09CD\u09AF \u0986\u0987\u09A1\u09BF \u098F\u09AC\u0982 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3 \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const product = db.products.find((p) => p.id === productId);
  if (!product) {
    res.status(404).json({ error: "\u09AA\u09A3\u09CD\u09AF\u099F\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  const availableMails = db.mails.filter((m) => m.productId === productId && !m.isSold);
  if (availableMails.length < quantity) {
    res.status(400).json({ error: `\u09AA\u09B0\u09CD\u09AF\u09BE\u09AA\u09CD\u09A4 \u09B8\u09CD\u099F\u0995 \u09A8\u09C7\u0987! \u0989\u09AA\u09B2\u09AC\u09CD\u09A7 \u09B8\u09CD\u099F\u0995: ${availableMails.length} \u099F\u09BF\u0964` });
    return;
  }
  const totalPrice = product.price * quantity;
  if (user.balance < totalPrice) {
    res.status(400).json({ error: `\u0986\u09AA\u09A8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09B8 \u09AA\u09B0\u09CD\u09AF\u09BE\u09AA\u09CD\u09A4 \u09A8\u09DF! \u09AA\u09CD\u09B0\u09A6\u09C7\u09DF: \u09F3${totalPrice}, \u09AC\u09B0\u09CD\u09A4\u09AE\u09BE\u09A8 \u09AC\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09B8: \u09F3${user.balance}` });
    return;
  }
  const boughtMails = [];
  let allocated = 0;
  for (const mail of db.mails) {
    if (mail.productId === productId && !mail.isSold && allocated < quantity) {
      mail.isSold = true;
      mail.soldTo = user.id;
      mail.soldAt = (/* @__PURE__ */ new Date()).toISOString();
      boughtMails.push(mail);
      allocated++;
    }
  }
  const userIndex = db.users.findIndex((u) => u.id === user.id);
  db.users[userIndex].balance -= totalPrice;
  writeDB(db);
  res.json({
    message: "\u0995\u09CD\u09B0\u09DF \u09B8\u09AB\u09B2 \u09B9\u09DF\u09C7\u099B\u09C7!",
    purchasedMails: boughtMails.map((m) => m.content),
    totalDeducted: totalPrice,
    newBalance: db.users[userIndex].balance
  });
});
app.get("/api/user/history", authMiddleware, (req, res) => {
  const user = req.user;
  const db = readDB();
  const userDeposits = db.deposits.filter((d) => d.userId === user.id);
  const userPurchases = db.mails.filter((m) => m.soldTo === user.id).map((m) => {
    const prod = db.products.find((p) => p.id === m.productId);
    return {
      id: m.id,
      productName: prod ? prod.name : "Unknown Product",
      content: m.content,
      price: prod ? prod.price : 0,
      soldAt: m.soldAt
    };
  });
  const referrals = db.users.filter((u) => u.referredBy === user.id).map((u) => ({
    id: u.id,
    createdAt: u.createdAt,
    totalDepositedByThem: db.deposits.filter((d) => d.userId === u.id && d.status === "approved").reduce((sum, d) => sum + d.amount, 0)
  }));
  res.json({
    deposits: userDeposits,
    purchases: userPurchases,
    referrals
  });
});
app.post("/api/deposit", authMiddleware, (req, res) => {
  const user = req.user;
  const { amount, bKashNumber, transactionId, screenshot } = req.body;
  if (!amount || amount <= 0 || !bKashNumber || !transactionId) {
    res.status(400).json({ error: "\u09B8\u09AC\u0997\u09C1\u09B2\u09CB \u09AB\u09BF\u09B2\u09CD\u09A1 \u09B8\u09A0\u09BF\u0995\u09AD\u09BE\u09AC\u09C7 \u09AA\u09C2\u09B0\u09A3 \u0995\u09B0\u09C1\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const dup = db.deposits.find((d) => d.transactionId.trim().toUpperCase() === transactionId.trim().toUpperCase());
  if (dup) {
    res.status(400).json({ error: "\u098F\u0987 \u099F\u09CD\u09B0\u09BE\u09A8\u099C\u09C7\u0995\u09B6\u09A8 \u0986\u0987\u09A1\u09BF\u099F\u09BF \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u09B8\u09BE\u09AC\u09AE\u09BF\u099F \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
    return;
  }
  const newDeposit = {
    id: "dep-" + Date.now(),
    userId: user.id,
    amount: Number(amount),
    bKashNumber,
    transactionId: transactionId.trim().toUpperCase(),
    status: "pending",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    approvedAt: null,
    screenshot: screenshot || null
  };
  db.deposits.push(newDeposit);
  writeDB(db);
  res.json({ message: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u09B0\u09BF\u0995\u09CB\u09AF\u09BC\u09C7\u09B8\u09CD\u099F \u099C\u09AE\u09BE \u09A6\u09C7\u0993\u09DF\u09BE \u09B9\u09DF\u09C7\u099B\u09C7! \u098F\u09A1\u09AE\u09BF\u09A8 \u09B6\u09C0\u0998\u09CD\u09B0\u0987 \u09AD\u09C7\u09B0\u09BF\u09AB\u09BE\u0987 \u0995\u09B0\u09AC\u09C7\u09A8\u0964" });
});
app.post("/api/task/submit", authMiddleware, (req, res) => {
  const user = req.user;
  const { sheetLink, note, taskType } = req.body;
  if (!sheetLink) {
    res.status(400).json({ error: "\u0997\u09C1\u0997\u09B2 \u09B6\u09BF\u099F \u09B2\u09BF\u0999\u09CD\u0995\u099F\u09BF \u0986\u09AC\u09B6\u09CD\u09AF\u09BF\u0995\u0964" });
    return;
  }
  const db = readDB();
  const newSubmission = {
    id: "sub-" + Date.now(),
    userId: user.id,
    sheetLink,
    note: note || "",
    status: "pending",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    taskType: taskType || "2FA"
  };
  db.submissions.push(newSubmission);
  writeDB(db);
  res.json({ message: "\u0995\u09BE\u099C \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u0993\u09DF\u09BE\u09B0 \u0997\u09C1\u0997\u09B2 \u09B6\u09BF\u099F \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u099C\u09AE\u09BE \u09A6\u09C7\u0993\u09DF\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!" });
});
app.get("/api/chat/messages", authMiddleware, (req, res) => {
  const user = req.user;
  const db = readDB();
  const messages = db.chatMessages.filter((m) => m.userId === user.id);
  res.json(messages);
});
app.post("/api/chat/send", authMiddleware, (req, res) => {
  const user = req.user;
  const { message } = req.body;
  if (!message || message.trim() === "") {
    res.status(400).json({ error: "\u0996\u09BE\u09B2\u09BF \u09AE\u09C7\u09B8\u09C7\u099C \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09B8\u09AE\u09CD\u09AD\u09AC \u09A8\u09DF\u0964" });
    return;
  }
  const db = readDB();
  const newMessage = {
    id: "chat-" + Date.now(),
    userId: user.id,
    sender: "user",
    message: message.trim(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  db.chatMessages.push(newMessage);
  writeDB(db);
  res.json(newMessage);
});
app.get("/api/admin/deposits", authMiddleware, adminMiddleware, (req, res) => {
  const db = readDB();
  res.json(db.deposits);
});
app.post("/api/admin/deposits/approve", authMiddleware, adminMiddleware, (req, res) => {
  const { depositId } = req.body;
  if (!depositId) {
    res.status(400).json({ error: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u0986\u0987\u09A1\u09BF \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const depositIndex = db.deposits.findIndex((d) => d.id === depositId);
  if (depositIndex === -1) {
    res.status(404).json({ error: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u09B0\u09BF\u0995\u09CB\u09AF\u09BC\u09C7\u09B8\u09CD\u099F\u099F\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  const deposit = db.deposits[depositIndex];
  if (deposit.status !== "pending") {
    res.status(400).json({ error: "\u098F\u0987 \u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u09B0\u09BF\u0995\u09CB\u09AF\u09BC\u09C7\u09B8\u09CD\u099F\u099F\u09BF \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u09AA\u09CD\u09B0\u0995\u09CD\u09B0\u09BF\u09DF\u09BE\u099C\u09BE\u09A4 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
    return;
  }
  const userIndex = db.users.findIndex((u) => u.id === deposit.userId);
  if (userIndex === -1) {
    res.status(404).json({ error: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F\u0995\u09BE\u09B0\u09C0 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  db.deposits[depositIndex].status = "approved";
  db.deposits[depositIndex].approvedAt = (/* @__PURE__ */ new Date()).toISOString();
  db.users[userIndex].balance += deposit.amount;
  const depositor = db.users[userIndex];
  if (depositor.referredBy) {
    const referrerIndex = db.users.findIndex((u) => u.id === depositor.referredBy);
    if (referrerIndex !== -1) {
      const bonusRate = db.config.referralBonusPercent || 5;
      const bonusAmount = Number((deposit.amount * bonusRate / 100).toFixed(2));
      db.users[referrerIndex].balance += bonusAmount;
      db.chatMessages.push({
        id: "chat-system-" + Date.now(),
        userId: depositor.referredBy,
        sender: "admin",
        message: `\u0985\u09AD\u09BF\u09A8\u09A8\u09CD\u09A6\u09A8! \u0986\u09AA\u09A8\u09BE\u09B0 \u09B0\u09C7\u09AB\u09BE\u09B0\u09C7\u09B2 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 (${depositor.id}) \u09F3${deposit.amount} \u09AC\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09B8 \u09AF\u09C1\u0995\u09CD\u09A4 \u0995\u09B0\u09C7\u099B\u09C7\u09A8\u0964 \u0986\u09AA\u09A8\u09BF ${bonusRate}% \u09B9\u09BE\u09B0\u09C7 \u09F3${bonusAmount} \u09B0\u09C7\u09AB\u09BE\u09B0\u09C7\u09B2 \u09AC\u09CB\u09A8\u09BE\u09B8 \u09AA\u09C7\u09DF\u09C7\u099B\u09C7\u09A8!`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
  }
  writeDB(db);
  res.json({ message: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0985\u09CD\u09AF\u09BE\u09AA\u09CD\u09B0\u09C1\u09AD \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7 \u098F\u09AC\u0982 \u09B0\u09C7\u09AB\u09BE\u09B0\u09C7\u09B2 \u09AC\u09CB\u09A8\u09BE\u09B8 (\u09AA\u09CD\u09B0\u09AF\u09CB\u099C\u09CD\u09AF \u0995\u09CD\u09B7\u09C7\u09A4\u09CD\u09B0\u09C7) \u09AC\u09BF\u09A4\u09B0\u09A3 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
});
app.post("/api/admin/deposits/reject", authMiddleware, adminMiddleware, (req, res) => {
  const { depositId } = req.body;
  if (!depositId) {
    res.status(400).json({ error: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u0986\u0987\u09A1\u09BF \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const depositIndex = db.deposits.findIndex((d) => d.id === depositId);
  if (depositIndex === -1) {
    res.status(404).json({ error: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u09B0\u09BF\u0995\u09CB\u09AF\u09BC\u09C7\u09B8\u09CD\u099F\u099F\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  if (db.deposits[depositIndex].status !== "pending") {
    res.status(400).json({ error: "\u098F\u0987 \u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u09B0\u09BF\u0995\u09CB\u09AF\u09BC\u09C7\u09B8\u09CD\u099F\u099F\u09BF \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u09AA\u09CD\u09B0\u0995\u09CD\u09B0\u09BF\u09DF\u09BE\u099C\u09BE\u09A4 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
    return;
  }
  db.deposits[depositIndex].status = "rejected";
  db.deposits[depositIndex].approvedAt = (/* @__PURE__ */ new Date()).toISOString();
  writeDB(db);
  res.json({ message: "\u09A1\u09BF\u09AA\u09CB\u099C\u09BF\u099F \u09B0\u09BF\u0995\u09CB\u09AF\u09BC\u09C7\u09B8\u09CD\u099F \u09B0\u09BF\u099C\u09C7\u0995\u09CD\u099F \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
});
app.get("/api/admin/submissions", authMiddleware, adminMiddleware, (req, res) => {
  const db = readDB();
  res.json(db.submissions);
});
app.post("/api/admin/submissions/action", authMiddleware, adminMiddleware, (req, res) => {
  const { submissionId, status } = req.body;
  if (!submissionId || !status) {
    res.status(400).json({ error: "\u09B8\u09BE\u09AC\u09AE\u09BF\u09B6\u09A8 \u0986\u0987\u09A1\u09BF \u098F\u09AC\u0982 \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8 \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const subIndex = db.submissions.findIndex((s) => s.id === submissionId);
  if (subIndex === -1) {
    res.status(404).json({ error: "\u0995\u09BE\u099C\u099F\u09BF\u09B0 \u09B8\u09BE\u09AC\u09AE\u09BF\u09B6\u09A8 \u09B0\u09C7\u0995\u09B0\u09CD\u09A1 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  db.submissions[subIndex].status = status;
  writeDB(db);
  res.json({ message: `\u0995\u09BE\u099C\u099F\u09BF\u09B0 \u09B8\u09BE\u09AC\u09AE\u09BF\u09B6\u09A8 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 ${status === "approved" ? "\u0985\u09CD\u09AF\u09BE\u09AA\u09CD\u09B0\u09C1\u09AD" : "\u09B0\u09BF\u099C\u09C7\u0995\u09CD\u099F"} \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964` });
});
app.post("/api/admin/products/add", authMiddleware, adminMiddleware, (req, res) => {
  const { name, description, price } = req.body;
  if (!name || !price || price < 0) {
    res.status(400).json({ error: "\u09AA\u09A3\u09CD\u09AF\u099F\u09BF\u09B0 \u09A8\u09BE\u09AE \u098F\u09AC\u0982 \u09B8\u09A0\u09BF\u0995 \u09AE\u09C2\u09B2\u09CD\u09AF \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const newProduct = {
    id: "prod-" + Date.now(),
    name,
    description: description || "",
    price: Number(price),
    stock: 0
  };
  db.products.push(newProduct);
  writeDB(db);
  res.json({ message: "\u09A8\u09A4\u09C1\u09A8 \u09AA\u09A3\u09CD\u09AF \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09AF\u09C1\u0995\u09CD\u09A4 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!", product: newProduct });
});
app.post("/api/admin/products/delete", authMiddleware, adminMiddleware, (req, res) => {
  const { productId } = req.body;
  if (!productId) {
    res.status(400).json({ error: "\u09AA\u09A3\u09CD\u09AF \u0986\u0987\u09A1\u09BF \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u0964" });
    return;
  }
  const db = readDB();
  db.products = db.products.filter((p) => p.id !== productId);
  db.mails = db.mails.filter((m) => !(m.productId === productId && !m.isSold));
  writeDB(db);
  res.json({ message: "\u09AA\u09A3\u09CD\u09AF\u099F\u09BF \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09AE\u09C1\u099B\u09C7 \u09AB\u09C7\u09B2\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
});
app.post("/api/admin/mails/upload", authMiddleware, adminMiddleware, (req, res) => {
  const { productId, mailsList } = req.body;
  if (!productId || !mailsList || mailsList.trim() === "") {
    res.status(400).json({ error: "\u09AA\u09A3\u09CD\u09AF \u0986\u0987\u09A1\u09BF \u098F\u09AC\u0982 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8\u09C7\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const productExists = db.products.some((p) => p.id === productId);
  if (!productExists) {
    res.status(404).json({ error: "\u09AA\u09A3\u09CD\u09AF\u099F\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  const lines = mailsList.split("\n").map((line) => line.trim()).filter((line) => line !== "");
  const addedMails = [];
  for (const content of lines) {
    addedMails.push({
      id: "mail-" + Date.now() + "-" + Math.floor(Math.random() * 1e6),
      productId,
      content,
      isSold: false,
      soldTo: null,
      soldAt: null,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  db.mails.push(...addedMails);
  writeDB(db);
  res.json({ message: `${addedMails.length}\u099F\u09BF \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09B2\u09CB\u09A1 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!` });
});
app.post("/api/admin/config/update", authMiddleware, adminMiddleware, (req, res) => {
  const { referralBonusPercent, bkashNumber, tokenToCodeLink, twoFactorCodeLink, whatsappGroupLink, adminWhatsApp, developerWhatsApp } = req.body;
  const db = readDB();
  db.config = {
    referralBonusPercent: referralBonusPercent !== void 0 ? Number(referralBonusPercent) : db.config.referralBonusPercent,
    bkashNumber: bkashNumber || db.config.bkashNumber,
    tokenToCodeLink: tokenToCodeLink !== void 0 ? tokenToCodeLink : db.config.tokenToCodeLink,
    twoFactorCodeLink: twoFactorCodeLink !== void 0 ? twoFactorCodeLink : db.config.twoFactorCodeLink,
    whatsappGroupLink: whatsappGroupLink !== void 0 ? whatsappGroupLink : db.config.whatsappGroupLink,
    adminWhatsApp: adminWhatsApp || db.config.adminWhatsApp,
    developerWhatsApp: developerWhatsApp || db.config.developerWhatsApp
  };
  writeDB(db);
  res.json({ message: "\u0995\u09A8\u09AB\u09BF\u0997\u09BE\u09B0\u09C7\u09B6\u09A8 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09A1\u09C7\u099F \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!", config: db.config });
});
app.post("/api/admin/notice/update", authMiddleware, adminMiddleware, (req, res) => {
  const { content } = req.body;
  if (content === void 0) {
    res.status(400).json({ error: "\u09A8\u09CB\u099F\u09BF\u09B6\u09C7\u09B0 \u0995\u09A8\u099F\u09C7\u09A8\u09CD\u099F \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u0964" });
    return;
  }
  const db = readDB();
  db.notices = [
    {
      id: "not-" + Date.now(),
      content,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }
  ];
  writeDB(db);
  res.json({ message: "\u09A8\u09CB\u099F\u09BF\u09B6 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09A1\u09C7\u099F \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!" });
});
app.get("/api/admin/users", authMiddleware, adminMiddleware, (req, res) => {
  const db = readDB();
  const usersWithStats = db.users.map((u) => {
    const userPurchases = db.mails.filter((m) => m.soldTo === u.id);
    const userDeposits = db.deposits.filter((d) => d.userId === u.id && d.status === "approved");
    const referralsCount = db.users.filter((ref) => ref.referredBy === u.id).length;
    return {
      id: u.id,
      balance: u.balance,
      referredBy: u.referredBy,
      createdAt: u.createdAt,
      isBlocked: u.isBlocked,
      isAdmin: u.isAdmin,
      purchasesCount: userPurchases.length,
      totalDeposited: userDeposits.reduce((sum, d) => sum + d.amount, 0),
      referralsCount,
      displayName: u.displayName || "",
      avatarUrl: u.avatarUrl || ""
    };
  });
  res.json(usersWithStats);
});
app.post("/api/admin/users/toggle-block", authMiddleware, adminMiddleware, (req, res) => {
  const { userId } = req.body;
  if (!userId) {
    res.status(400).json({ error: "\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 \u0986\u0987\u09A1\u09BF \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u0964" });
    return;
  }
  const db = readDB();
  const userIndex = db.users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    res.status(404).json({ error: "\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  if (db.users[userIndex].isAdmin) {
    res.status(400).json({ error: "\u098F\u09A1\u09AE\u09BF\u09A8 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0\u0995\u09C7 \u09AC\u09CD\u09B2\u0995 \u0995\u09B0\u09BE \u09B8\u09AE\u09CD\u09AD\u09AC \u09A8\u09DF\u0964" });
    return;
  }
  db.users[userIndex].isBlocked = !db.users[userIndex].isBlocked;
  writeDB(db);
  res.json({ message: `\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0\u0995\u09C7 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 ${db.users[userIndex].isBlocked ? "\u09AC\u09CD\u09B2\u0995" : "\u0986\u09A8\u09AC\u09CD\u09B2\u0995"} \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964` });
});
app.post("/api/admin/users/update-balance", authMiddleware, adminMiddleware, (req, res) => {
  const { userId, amount } = req.body;
  if (!userId || amount === void 0) {
    res.status(400).json({ error: "\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 \u0986\u0987\u09A1\u09BF \u098F\u09AC\u0982 \u09AC\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09B8\u09C7\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3 \u0986\u09AC\u09B6\u09CD\u09AF\u09BF\u0995\u0964" });
    return;
  }
  const db = readDB();
  const userIndex = db.users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    res.status(404).json({ error: "\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    return;
  }
  db.users[userIndex].balance = Number(amount);
  writeDB(db);
  res.json({ message: "\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0\u09B0 \u09AC\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09B8 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09A1\u09C7\u099F \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!" });
});
app.get("/api/admin/chat/users", authMiddleware, adminMiddleware, (req, res) => {
  const db = readDB();
  const userIds = Array.from(new Set(db.chatMessages.map((m) => m.userId)));
  const usersWithChats = userIds.map((uid) => {
    const user = db.users.find((u) => u.id === uid);
    const lastMsg = db.chatMessages.filter((m) => m.userId === uid).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
    return {
      id: uid,
      isAdmin: user ? user.isAdmin : false,
      lastMessage: lastMsg ? lastMsg.message : "",
      lastMessageAt: lastMsg ? lastMsg.createdAt : ""
    };
  }).filter((u) => !u.isAdmin);
  res.json(usersWithChats);
});
app.get("/api/admin/chat/messages/:userId", authMiddleware, adminMiddleware, (req, res) => {
  const { userId } = req.params;
  const db = readDB();
  const messages = db.chatMessages.filter((m) => m.userId === userId);
  res.json(messages);
});
app.post("/api/admin/chat/send", authMiddleware, adminMiddleware, (req, res) => {
  const { userId, message } = req.body;
  if (!userId || !message || message.trim() === "") {
    res.status(400).json({ error: "\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u0995\u09BE\u09B0\u09C0 \u0986\u0987\u09A1\u09BF \u098F\u09AC\u0982 \u09AE\u09C7\u09B8\u09C7\u099C \u0986\u09AC\u09B6\u09CD\u09AF\u09BF\u0995\u0964" });
    return;
  }
  const db = readDB();
  const newMessage = {
    id: "chat-" + Date.now(),
    userId,
    sender: "admin",
    message: message.trim(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  db.chatMessages.push(newMessage);
  writeDB(db);
  res.json(newMessage);
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
