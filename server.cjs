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
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var contactMessages = [
  {
    id: "1",
    name: "Gi\xE1o vi\xEAn \u0110\xE1nh gi\xE1",
    email: "giaovien@school.edu.vn",
    message: "Ch\xE0o em, danh m\u1EE5c h\u1ECDc t\u1EADp thi\u1EBFt k\u1EBF r\u1EA5t s\xE1ng t\u1EA1o v\xE0 \u0111\u1ED9c \u0111\xE1o! Th\u1EA7y \u0111\xE1nh gi\xE1 cao c\xE1ch t\xEDch h\u1EE3p c\xE1c b\xE0i t\u1EADp t\u01B0\u01A1ng t\xE1c.",
    timestamp: "2026-07-11T14:30:00Z"
  }
];
var ai = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new import_genai.GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
} catch (error) {
  console.error("L\u1ED7i kh\u1EDFi t\u1EA1o Gemini API client:", error);
}
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: (/* @__PURE__ */ new Date()).toISOString() });
});
app.get("/api/contact/messages", (req, res) => {
  res.json(contactMessages);
});
app.post("/api/contact/submit", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    res.status(400).json({ error: "Vui l\xF2ng nh\u1EADp \u0111\u1EA7y \u0111\u1EE7 h\u1ECD t\xEAn, email v\xE0 l\u1EDDi nh\u1EAFn." });
    return;
  }
  const newMessage = {
    id: Date.now().toString(),
    name: String(name),
    email: String(email),
    message: String(message),
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
  contactMessages.unshift(newMessage);
  res.json({ success: true, message: "L\u1EDDi nh\u1EAFn c\u1EE7a b\u1EA1n \u0111\xE3 \u0111\u01B0\u1EE3c g\u1EEDi th\xE0nh c\xF4ng!", data: newMessage });
});
app.post("/api/gemini/refine-prompt", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    res.status(400).json({ error: "N\u1ED9i dung prompt kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng." });
    return;
  }
  if (!process.env.GEMINI_API_KEY || !ai) {
    const simulatedRefined = `[VAI TR\xD2]: Chuy\xEAn gia Thi\u1EBFt k\u1EBF UI/UX v\xE0 Ph\xE1t tri\u1EC3n Th\u01B0\u01A1ng hi\u1EC7u
[B\u1ED0I C\u1EA2NH]: C\u1EA7n t\u1EA1o n\u1ED9i dung m\xF4 t\u1EA3 cho d\u1EF1 \xE1n portfolio c\u1EE7a m\u1ED9t nh\xE0 thi\u1EBFt k\u1EBF tr\u1EBB chuy\xEAn v\u1EC1 Tr\xED tu\u1EC7 Nh\xE2n t\u1EA1o (AI).
[NHI\u1EC6M V\u1EE4]: Vi\u1EBFt m\u1ED9t \u0111o\u1EA1n gi\u1EDBi thi\u1EC7u h\u1EA5p d\u1EABn v\u1EC1 b\u1EA3n th\xE2n (kho\u1EA3ng 150 t\u1EEB) t\u1EADp trung v\xE0o tinh th\u1EA7n \u0111\u1ED5i m\u1EDBi s\xE1ng t\u1EA1o, \xE1p d\u1EE5ng AI m\u1ED9t c\xE1ch c\xF3 \u0111\u1EA1o \u0111\u1EE9c v\xE0 chuy\xEAn nghi\u1EC7p.
[R\xC0O C\u1EA2N/Y\xCAU C\u1EA6U]: Ng\xF4n ng\u1EEF ti\u1EBFng Vi\u1EC7t, gi\u1ECDng \u0111i\u1EC7u chuy\xEAn nghi\u1EC7p, cu\u1ED1n h\xFAt, t\u1ED1i \u01B0u t\u1EEB kh\xF3a SEO cho l\u0129nh v\u1EF1c c\xF4ng ngh\u1EC7.

D\u01B0\u1EDBi \u0111\xE2y l\xE0 n\u1ED9i dung \u0111\u1EC1 xu\u1EA5t:
"T\xF4i l\xE0 m\u1ED9t nh\xE0 thi\u1EBFt k\u1EBF UI/UX lu\xF4n khao kh\xE1t \u0111\u1ECBnh h\xECnh t\u01B0\u01A1ng lai s\u1ED1 b\u1EB1ng c\xE1ch k\u1EBFt h\u1EE3p s\u1EE9c m\u1EA1nh c\u1EE7a thi\u1EBFt k\u1EBF l\u1EA5y ng\u01B0\u1EDDi d\xF9ng l\xE0m trung t\xE2m v\xE0 Tr\xED tu\u1EC7 Nh\xE2n t\u1EA1o \u0111\u1ED9t ph\xE1. V\u1EDBi b\u1ED9 nguy\xEAn t\u1EAFc l\xE0m vi\u1EC7c nghi\xEAm t\xFAc, t\xF4i bi\u1EBFn nh\u1EEFng th\xE1ch th\u1EE9c ph\u1EE9c t\u1EA1p th\xE0nh tr\u1EA3i nghi\u1EC7m t\u01B0\u01A1ng t\xE1c m\u01B0\u1EE3t m\xE0 v\xE0 tr\u1EF1c quan..."`;
    const basicResponse = `Ch\xE0o b\u1EA1n, t\xF4i l\xE0 m\u1ED9t nh\xE0 thi\u1EBFt k\u1EBF UI/UX v\xE0 t\xF4i bi\u1EBFt d\xF9ng AI. T\xF4i th\xEDch l\xE0m thi\u1EBFt k\u1EBF \u1EE9ng d\u1EE5ng di \u0111\u1ED9ng v\xE0 trang web. T\xF4i mu\u1ED1n t\xECm m\u1ED9t c\xF4ng vi\u1EC7c t\u1ED1t \u0111\u1EC3 ph\xE1t tri\u1EC3n k\u1EF9 n\u0103ng c\u1EE7a m\xECnh.`;
    const explanation = `T\u1EA1i sao prompt c\u1EA3i ti\u1EBFn ho\u1EA1t \u0111\u1ED9ng hi\u1EC7u qu\u1EA3 h\u01A1n:
1. X\xE1c \u0111\u1ECBnh r\xF5 VAI TR\xD2 (Role): Gi\xFAp AI \u0111\xF3ng vai chuy\xEAn gia UI/UX \u0111\u1ECBnh h\u01B0\u1EDBng vi\u1EBFt \u0111\xFAng t\u1EEB ng\u1EEF chuy\xEAn ng\xE0nh.
2. Cung c\u1EA5p B\u1ED0I C\u1EA2NH (Context): Gi\xFAp AI hi\u1EC3u r\xF5 m\u1EE5c \u0111\xEDch vi\u1EBFt cho danh m\u1EE5c h\u1ECDc t\u1EADp c\xE1 nh\xE2n.
3. Ch\u1EC9 \u0111\u1ECBnh c\xE1c R\xC0O C\u1EA2N (Constraints): Gi\u1EDBi h\u1EA1n \u0111\u1ED9 d\xE0i, ng\xF4n ng\u1EEF ti\u1EBFng Vi\u1EC7t v\xE0 gi\u1ECDng \u0111i\u1EC7u c\u1EE5 th\u1EC3, tr\xE1nh vi\u1EC7c AI sinh v\u0103n b\u1EA3n lan man.`;
    res.json({
      originalPrompt: prompt,
      refinedPrompt: `\u0110\xF3ng vai l\xE0 m\u1ED9t Chuy\xEAn gia thi\u1EBFt k\u1EBF UI/UX v\xE0 AI, h\xE3y vi\u1EBFt m\u1ED9t \u0111o\u1EA1n gi\u1EDBi thi\u1EC7u chuy\xEAn nghi\u1EC7p d\u1EF1a tr\xEAn \xFD t\u01B0\u1EDFng th\xF4 sau: "${prompt}". S\u1EED d\u1EE5ng gi\u1ECDng \u0111i\u1EC7u hi\u1EC7n \u0111\u1EA1i, truy\u1EC1n c\u1EA3m h\u1EE9ng, gi\u1EDBi h\u1EA1n d\u01B0\u1EDBi 150 t\u1EEB.`,
      basicResponse,
      refinedResponse: simulatedRefined,
      explanation,
      isSimulated: true
    });
    return;
  }
  try {
    const systemInstruction = `B\u1EA1n l\xE0 m\u1ED9t Chuy\xEAn gia Prompt Engineering (K\u1EF9 s\u01B0 c\xE2u l\u1EC7nh). 
Nhi\u1EC7m v\u1EE5 c\u1EE7a b\u1EA1n l\xE0 ph\xE2n t\xEDch "prompt th\xF4" c\u1EE7a ng\u01B0\u1EDDi d\xF9ng, n\xE2ng c\u1EA5p n\xF3 th\xE0nh m\u1ED9t "prompt c\u1EA3i ti\u1EBFn" si\xEAu chuy\xEAn nghi\u1EC7p \xE1p d\u1EE5ng \u0111\u1EA7y \u0111\u1EE7 c\xE1c k\u1EF9 thu\u1EADt vi\u1EBFt prompt (Vai tr\xF2, B\u1ED1i c\u1EA3nh, Nhi\u1EC7m v\u1EE5, Gi\u1EDBi h\u1EA1n).
Sau \u0111\xF3, h\xE3y m\xF4 ph\u1ECFng v\xE0 sinh ra hai c\xE2u tr\u1EA3 l\u1EDDi:
1. C\xE2u tr\u1EA3 l\u1EDDi C\u01A1 b\u1EA3n (Basic Response): Ph\u1EA3n h\u1ED3i c\u1EE7a AI th\xF4ng th\u01B0\u1EDDng \u0111\u1ED1i v\u1EDBi prompt th\xF4 ban \u0111\u1EA7u.
2. C\xE2u tr\u1EA3 l\u1EDDi \u0110\xE3 T\u1ED1i \u01B0u (Refined Response): Ph\u1EA3n h\u1ED3i c\u1EE7a AI ch\u1EA5t l\u01B0\u1EE3ng cao \u0111\u1ED1i v\u1EDBi prompt c\u1EA3i ti\u1EBFn \u0111\xE3 \u0111\u01B0\u1EE3c t\u1ED1i \u01B0u.
Cu\u1ED1i c\xF9ng, h\xE3y \u0111\u01B0a ra m\u1ED9t ph\u1EA7n gi\u1EA3i th\xEDch ng\u1EAFn g\u1ECDn t\u1EA1i sao c\xE2u l\u1EC7nh c\u1EA3i ti\u1EBFn l\u1EA1i ho\u1EA1t \u0111\u1ED9ng xu\u1EA5t s\u1EAFc h\u01A1n.

H\xE3y tr\u1EA3 v\u1EC1 k\u1EBFt qu\u1EA3 d\u01B0\u1EDBi \u0111\u1ECBnh d\u1EA1ng JSON c\xF3 c\u1EA5u tr\xFAc nh\u01B0 sau:
{
  "refinedPrompt": "n\u1ED9i dung prompt \u0111\xE3 \u0111\u01B0\u1EE3c t\u1ED1i \u01B0u ho\xE0n ch\u1EC9nh",
  "basicResponse": "ph\u1EA3n h\u1ED3i ng\u1EAFn, th\xF4ng th\u01B0\u1EDDng cho prompt g\u1ED1c",
  "refinedResponse": "ph\u1EA3n h\u1ED3i c\u1EF1c k\u1EF3 chi ti\u1EBFt, chuy\xEAn nghi\u1EC7p v\xE0 \u0111\u1EA7y \u0111\u1EE7 cho prompt c\u1EA3i ti\u1EBFn",
  "explanation": "gi\u1EA3i th\xEDch ng\u1EAFn g\u1ECDn v\u1EC1 c\xE1c k\u1EF9 thu\u1EADt prompt \u0111\xE3 \xE1p d\u1EE5ng (nh\u01B0 Vai tr\xF2, B\u1ED1i c\u1EA3nh, R\xE0o c\u1EA3n...)"
}`;
    const promptText = `H\xE3y ph\xE2n t\xEDch v\xE0 n\xE2ng c\u1EA5p prompt th\xF4 sau \u0111\xE2y: "${prompt}"`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.7
      }
    });
    const resultText = response.text || "{}";
    const data = JSON.parse(resultText);
    res.json({
      originalPrompt: prompt,
      refinedPrompt: data.refinedPrompt || prompt,
      basicResponse: data.basicResponse || "Kh\xF4ng th\u1EC3 sinh ph\u1EA3n h\u1ED3i c\u01A1 b\u1EA3n.",
      refinedResponse: data.refinedResponse || "Kh\xF4ng th\u1EC3 sinh ph\u1EA3n h\u1ED3i c\u1EA3i ti\u1EBFn.",
      explanation: data.explanation || "Gi\u1EA3i th\xEDch c\xE1c k\u1EF9 thu\u1EADt Prompt Engineering.",
      isSimulated: false
    });
  } catch (error) {
    console.error("L\u1ED7i khi x\u1EED l\xFD v\u1EDBi Gemini API:", error);
    res.status(500).json({ error: "L\u1ED7i h\u1EC7 th\u1ED1ng khi k\u1EBFt n\u1ED1i v\u1EDBi m\xF4 h\xECnh AI.", details: error.message });
  }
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
startServer().catch((err) => {
  console.error("L\u1ED7i kh\u1EDFi \u0111\u1ED9ng server:", err);
});
//# sourceMappingURL=server.cjs.map
