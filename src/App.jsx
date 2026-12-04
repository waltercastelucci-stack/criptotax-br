import React, { useState, useMemo, useEffect } from 'react';
import {
  Calculator, FileText, Image as ImageIcon, Plus, Trash2, Download,
  RotateCcw, Search, TrendingUp, ShieldCheck, AlertTriangle,
  Wallet, DollarSign, Sparkles, CheckCircle2, Loader2
} from 'lucide-react';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";

const INITIAL_TRANSACTIONS = [
  { id: 1, date: '2024-08-23', origin: 'Planilha CSV', type: 'Compra', btc: 0.00070856, totalBrl: 250.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (23/08/2024 13:54:23)' },
  { id: 2, date: '2024-11-09', origin: 'Planilha CSV', type: 'Compra', btc: 0.00026529, totalBrl: 121.27, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (09/11/2024 09:31:52)' },
  { id: 3, date: '2024-11-26', origin: 'Planilha CSV', type: 'Compra', btc: 0.00062771, totalBrl: 350.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (26/11/2024 21:01:22)' },
  { id: 4, date: '2024-12-10', origin: 'Planilha CSV', type: 'Compra', btc: 0.00166314, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (10/12/2024 16:49:22)' },
  { id: 5, date: '2025-01-01', origin: 'Planilha CSV', type: 'Compra', btc: 0.00166026, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (01/01/2025 15:19:26)' },
  { id: 6, date: '2025-02-02', origin: 'Planilha CSV', type: 'Compra', btc: 0.00007652, totalBrl: 47.12, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (02/02/2025 09:14:35)' },
  { id: 7, date: '2025-02-03', origin: 'Planilha CSV', type: 'Compra', btc: 0.00256854, totalBrl: 1500.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (03/02/2025 06:09:48)' },
  { id: 8, date: '2025-03-02', origin: 'Planilha CSV', type: 'Compra', btc: 0.00130951, totalBrl: 691.75, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (02/03/2025 07:34:31)' },
  { id: 9, date: '2025-03-09', origin: 'Planilha CSV', type: 'Compra', btc: 0.00101734, totalBrl: 500.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (09/03/2025 11:06:02)' },
  { id: 10, date: '2025-04-02', origin: 'Planilha CSV', type: 'Compra', btc: 0.00105253, totalBrl: 500.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (02/04/2025 21:07:20)' },
  { id: 11, date: '2025-04-06', origin: 'Planilha CSV', type: 'Compra', btc: 0.00108369, totalBrl: 500.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (06/04/2025 21:41:06)' },
  { id: 12, date: '2025-04-07', origin: 'Planilha CSV', type: 'Compra', btc: 0.00089730, totalBrl: 405.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (07/04/2025 03:19:16)' },
  { id: 13, date: '2025-04-07', origin: 'Planilha CSV', type: 'Compra', btc: 0.00104388, totalBrl: 460.69, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (07/04/2025 04:03:19)' },
  { id: 14, date: '2025-06-02', origin: 'Planilha CSV', type: 'Compra', btc: 0.00033278, totalBrl: 200.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (02/06/2025 18:44:37)' },
  { id: 15, date: '2025-08-21', origin: 'Planilha CSV', type: 'Compra', btc: 0.00159677, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (21/08/2025 08:50:19)' },
  { id: 16, date: '2025-08-26', origin: 'Planilha CSV', type: 'Compra', btc: 0.00083217, totalBrl: 500.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (26/08/2025 10:02:34)' },
  { id: 17, date: '2025-08-29', origin: 'Planilha CSV', type: 'Compra', btc: 0.00084818, totalBrl: 524.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (29/08/2025 05:41:47)' },
  { id: 18, date: '2025-08-29', origin: 'Planilha CSV', type: 'Compra', btc: 0.00079760, totalBrl: 476.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (29/08/2025 06:02:03)' },
  { id: 19, date: '2025-09-22', origin: 'Planilha CSV', type: 'Compra', btc: 0.00165487, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (22/09/2025 17:22:43)' },
  { id: 20, date: '2025-10-16', origin: 'Planilha CSV', type: 'Compra', btc: 0.00168443, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (16/10/2025 16:47:47)' },
  { id: 21, date: '2025-10-17', origin: 'Planilha CSV', type: 'Compra', btc: 0.00172394, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (17/10/2025 06:10:47)' },
  { id: 22, date: '2025-10-30', origin: 'Planilha CSV', type: 'Compra', btc: 0.00171766, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (30/10/2025 12:33:51)' },
  { id: 23, date: '2025-11-04', origin: 'Planilha CSV', type: 'Compra', btc: 0.00177626, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (04/11/2025 10:27:02)' },
  { id: 24, date: '2025-11-04', origin: 'Planilha CSV', type: 'Compra', btc: 0.00184800, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (04/11/2025 17:18:02)' },
  { id: 25, date: '2025-11-11', origin: 'Planilha CSV', type: 'Compra', btc: 0.00183018, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (11/11/2025 20:23:29)' },
  { id: 26, date: '2025-11-12', origin: 'Planilha CSV', type: 'Compra', btc: 0.00000917, totalBrl: 0.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Cashback BTC (12/11/2025 10:26:55)' },
  { id: 27, date: '2025-11-14', origin: 'Planilha CSV', type: 'Compra', btc: 0.00387635, totalBrl: 2000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (14/11/2025 07:15:12)' },
  { id: 28, date: '2025-11-19', origin: 'Planilha CSV', type: 'Compra', btc: 0.00006404, totalBrl: 30.69, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (19/11/2025 15:06:46)' },
  { id: 29, date: '2025-11-19', origin: 'Planilha CSV', type: 'Compra', btc: 0.00192997, totalBrl: 924.87, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (19/11/2025 15:06:58)' },
  { id: 30, date: '2025-11-21', origin: 'Planilha CSV', type: 'Compra', btc: 0.00230889, totalBrl: 1044.44, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (21/11/2025 04:33:32)' },
  { id: 31, date: '2025-12-01', origin: 'Planilha CSV', type: 'Compra', btc: 0.00214864, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (01/12/2025 06:33:45)' },
  { id: 32, date: '2025-12-05', origin: 'Planilha CSV', type: 'Compra', btc: 0.00014970, totalBrl: 72.26, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (05/12/2025 11:51:34)' },
  { id: 33, date: '2025-12-05', origin: 'Planilha CSV', type: 'Compra', btc: 0.00191142, totalBrl: 922.64, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (05/12/2025 11:59:38)' },
  { id: 34, date: '2025-12-14', origin: 'Planilha CSV', type: 'Compra', btc: 0.00205839, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (14/12/2025 13:19:53)' },
  { id: 35, date: '2025-12-15', origin: 'Planilha CSV', type: 'Compra', btc: 0.00213309, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (15/12/2025 14:49:29)' },
  { id: 36, date: '2026-01-21', origin: 'Planilha CSV', type: 'Compra', btc: 0.00219340, totalBrl: 1038.40, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (21/01/2026 13:40:16)' },
  { id: 37, date: '2026-01-28', origin: 'Planilha CSV', type: 'Compra', btc: 0.01082519, totalBrl: 5000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (28/01/2026 22:27:12)' },
  { id: 38, date: '2026-01-31', origin: 'Planilha CSV', type: 'Compra', btc: 0.00242387, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (31/01/2026 18:19:44)' },
  { id: 39, date: '2026-02-05', origin: 'Planilha CSV', type: 'Compra', btc: 0.00569714, totalBrl: 2000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (05/02/2026 14:55:46)' },
  { id: 40, date: '2026-02-12', origin: 'Planilha CSV', type: 'Compra', btc: 0.00293226, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (12/02/2026 14:59:27)' },
  { id: 41, date: '2026-03-06', origin: 'Planilha CSV', type: 'Compra', btc: 0.00014843, totalBrl: 53.95, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (06/03/2026 12:13:43)' },
  { id: 42, date: '2026-03-06', origin: 'Planilha CSV', type: 'Compra', btc: 0.00260281, totalBrl: 946.05, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (06/03/2026 12:14:14)' },
  { id: 43, date: '2026-06-02', origin: 'Planilha CSV', type: 'Compra', btc: 0.00283522, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (02/06/2026 05:56:47)' },
  { id: 44, date: '2026-06-29', origin: 'Planilha CSV', type: 'Venda', btc: 0.00405233, totalBrl: 1261.38, feeBrl: 0.00, notes: 'Mercado Bitcoin - Execução de ordem (29/06/2026 09:29:19)' },
  { id: 45, date: '2026-08-19', origin: 'Planilha CSV', type: 'Compra', btc: 0.00269016, totalBrl: 1000.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (19/08/2026 21:05:09)' },
  { id: 46, date: '2026-09-15', origin: 'Planilha CSV', type: 'Compra', btc: 0.00126825, totalBrl: 500.00, feeBrl: 0.00, notes: 'Mercado Bitcoin - Compra (15/09/2026 12:08:22)' },
  { id: 47, date: '2026-11-23', origin: 'Planilha CSV', type: 'Venda', btc: 0.07518926, totalBrl: 24951.25, feeBrl: 0.00, notes: 'Mercado Bitcoin - Venda (23/11/2026 10:21:01)' },
  { id: 48, date: '2026-11-23', origin: 'Planilha CSV', type: 'Venda', btc: 0.00155113, totalBrl: 515.51, feeBrl: 0.00, notes: 'Mercado Bitcoin - Venda (23/11/2026 10:25:39)' },
  { id: 49, date: '2026-11-23', origin: 'Planilha CSV', type: 'Venda', btc: 0.00002899, totalBrl: 10.17, feeBrl: 0.00, notes: 'Mercado Bitcoin - Venda (23/11/2026 10:33:23)' },
  { id: 50, date: '2026-11-09', origin: 'Manual', type: 'Compra', btc: 0.00023500, totalBrl: 99.50, feeBrl: 0.50, notes: 'Coinbase' },
  { id: 51, date: '2026-11-16', origin: 'Manual', type: 'Compra', btc: 0.00133000, totalBrl: 497.50, feeBrl: 2.50, notes: 'Coinbase' },
  { id: 52, date: '2026-11-23', origin: 'Manual', type: 'Compra', btc: 0.00011900, totalBrl: 45.01, feeBrl: 4.99, notes: 'Coinbase' },
  { id: 53, date: '2026-11-23', origin: 'Manual', type: 'Compra', btc: 0.00268000, totalBrl: 995.00, feeBrl: 5.00, notes: 'Coinbase' },
  { id: 54, date: '2026-11-24', origin: 'Manual', type: 'Compra', btc: 0.00279000, totalBrl: 995.00, feeBrl: 5.00, notes: 'Coinbase' },
  { id: 55, date: '2026-11-26', origin: 'Manual', type: 'Compra', btc: 0.00284000, totalBrl: 995.00, feeBrl: 5.00, notes: 'Coinbase' },
  { id: 56, date: '2026-11-28', origin: 'Manual', type: 'Compra', btc: 0.00294000, totalBrl: 995.00, feeBrl: 5.00, notes: 'Coinbase' },
  { id: 57, date: '2026-11-30', origin: 'Manual', type: 'Compra', btc: 0.01510000, totalBrl: 4975.00, feeBrl: 25.00, notes: 'Coinbase' },
  { id: 58, date: '2026-12-03', origin: 'Manual', type: 'Compra', btc: 0.00472000, totalBrl: 1492.50, feeBrl: 7.50, notes: 'Coinbase' },
  { id: 59, date: '2026-12-03', origin: 'Manual', type: 'Compra', btc: 0.01150000, totalBrl: 3482.50, feeBrl: 17.50, notes: 'Coinbase' },
];

const STORAGE_KEY = 'criptotax_br_transactions_v3_2';

const formatBRL = (val) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

const formatBTC = (val) =>
  `${Number(val || 0).toLocaleString('pt-BR', { minimumFractionDigits: 8, maximumFractionDigits: 8 })} BTC`;

const formatDateBR = (isoDate) => {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
};

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return INITIAL_TRANSACTIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (e) {}
  }, [transactions]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [inputMode, setInputMode] = useState('manual');

  const [date, setDate] = useState('2026-12-03');
  const [type, setType] = useState('Compra');
  const [origin, setOrigin] = useState('Manual');
  const [btc, setBtc] = useState('');
  const [totalBrl, setTotalBrl] = useState('');
  const [feeBrl, setFeeBrl] = useState('0');
  const [notes, setNotes] = useState('');

  const [rawText, setRawText] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [imageMime, setImageMime] = useState('image/png');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [pendingQueue, setPendingQueue] = useState([]);

  const [filterYear, setFilterYear] = useState('TODOS');
  const [filterType, setFilterType] = useState('TODOS');
  const [searchQuery, setSearchQuery] = useState('');

  const { enrichedTransactions, monthlySummary, kpis } = useMemo(() => {
    const sorted = [...transactions]
      .map((t, idx) => ({ ...t, _origIdx: idx }))
      .sort((a, b) => (a.date === b.date ? a._origIdx - b._origIdx : a.date.localeCompare(b.date)));

    let custody = 0;
    let stockCost = 0;
    let avgPrice = 0;

    const enriched = sorted.map((op) => {
      const q = Number(op.btc) || 0;
      const val = Number(op.totalBrl) || 0;
      const fee = Number(op.feeBrl) || 0;
      const monthRef = op.date.slice(0, 7);

      let costBasisSold = 0;
      let profitLoss = 0;

      if (op.type === 'Compra') {
        custody = Number((custody + q).toFixed(8));
        stockCost += val + fee;
        avgPrice = custody > 0 ? stockCost / custody : 0;
      } else if (op.type === 'Venda') {
        costBasisSold = q * avgPrice;
        profitLoss = val - fee - costBasisSold;
        custody = Number(Math.max(0, custody - q).toFixed(8));
        stockCost = Math.max(0, stockCost - costBasisSold);
      } else if (op.type === 'Transferência Cold Wallet') {
        custody = Number(Math.max(0, custody - q).toFixed(8));
      }

      return {
        ...op,
        monthRef,
        custodyAfter: custody,
        stockCostAfter: stockCost,
        avgPriceAfter: avgPrice,
        costBasisSold,
        profitLoss,
      };
    });

    const monthsSet = new Set();
    for (let y = 2024; y <= 2026; y++) {
      const startM = y === 2024 ? 8 : 1;
      for (let m = startM; m <= 12; m++) {
        monthsSet.add(`${y}-${String(m).padStart(2, '0')}`);
      }
    }
    enriched.forEach((op) => monthsSet.add(op.monthRef));
    const months = Array.from(monthsSet).sort();

    let accumulatedLoss = 0;
    let totalDarf = 0;

    const monthly = months.map((m) => {
      const opsInMonth = enriched.filter((o) => o.monthRef === m);
      const totalPurchases = opsInMonth
        .filter((o) => o.type === 'Compra')
        .reduce((acc, o) => acc + Number(o.totalBrl || 0), 0);
      const totalSales = opsInMonth
        .filter((o) => o.type === 'Venda')
        .reduce((acc, o) => acc + Number(o.totalBrl || 0), 0);
      const grossResult = opsInMonth
        .filter((o) => o.type === 'Venda')
        .reduce((acc, o) => acc + o.profitLoss, 0);

      const isExempt = totalSales <= 35000;
      const taxableProfit = !isExempt && grossResult > 0 ? grossResult : 0;
      const lossGenerated = grossResult < 0 ? Math.abs(grossResult) : 0;

      const availableOffset = accumulatedLoss + lossGenerated;
      const taxableBase = Math.max(0, taxableProfit - availableOffset);
      accumulatedLoss = Math.max(0, availableOffset - taxableProfit);

      const darfDue = taxableBase * 0.15;
      totalDarf += darfDue;

      let status = 'SEM VENDAS';
      if (totalSales > 0) {
        status = isExempt ? 'ISENTO (<= 35k)' : 'TRIBUTÁVEL (> 35k)';
      }

      return {
        month: m,
        totalPurchases,
        totalSales,
        grossResult,
        taxableProfit,
        lossGenerated,
        accumulatedLoss,
        taxableBase,
        darfDue,
        status,
      };
    });

    return {
      enrichedTransactions: enriched,
      monthlySummary: monthly,
      kpis: {
        custody,
        avgPrice,
        stockCost,
        accumulatedLoss,
        totalDarf,
      },
    };
  }, [transactions]);

  const handleAddManual = (e) => {
    e.preventDefault();
    const q = parseFloat(String(btc).replace(',', '.'));
    const v = parseFloat(String(totalBrl).replace(',', '.')) || 0;
    const f = parseFloat(String(feeBrl).replace(',', '.')) || 0;
    if (!date || isNaN(q) || q <= 0) return;

    const newOp = {
      id: Date.now(),
      date,
      origin,
      type,
      btc: q,
      totalBrl: type === 'Transferência Cold Wallet' ? 0 : v,
      feeBrl: f,
      notes: notes || `${origin} - ${type}`,
    };
    setTransactions((prev) => [...prev, newOp]);
    setBtc('');
    setTotalBrl('');
    setFeeBrl('0');
    setNotes('');
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleReset = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TRANSACTIONS));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageMime(file.type || 'image/png');
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result;
      setImagePreview(dataUrl);
      const base64 = String(dataUrl).split(',')[1];
      setImageBase64(base64);
    };
    reader.readAsDataURL(file);
  };

const extractWithGemini = async (mode) => {
    if (!apiKey) {
      setAiError('Chave VITE_GEMINI_API_KEY não encontrada no build. Faça um Redeploy na Vercel.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    try {
      const prompt = `Analise este comprovante, nota de corretagem ou extrato e extraia TODAS as operações com Bitcoin (BTC).
Regras:
- "date": data da operação no formato "YYYY-MM-DD" (se o ano não estiver claro, use 2026).
- "type": deve ser exatamente "Compra", "Venda" ou "Transferência Cold Wallet".
- "btc": quantidade de Bitcoin (número decimal, ex: 0.0085).
- "totalBrl": valor total da operação em Reais (número decimal, ex: 3500.00). Se houver comissão/taxa discriminada, informe o valor líquido ou total conforme o recibo.
- "feeBrl": valor da taxa ou comissão em Reais (número decimal, 0 se não houver).
- "notes": nome da corretora e resumo curto (ex: "Coinbase - Compra BTC").`;

      const parts = [{ text: prompt }];
      if (mode === 'text') {
        parts.push({ text: rawText });
      } else if (mode === 'image' && imageBase64) {
        parts.push({
          inlineData: {
            mimeType: imageMime,
            data: imageBase64,
          },
        });
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    date: { type: 'STRING' },
                    type: { type: 'STRING' },
                    btc: { type: 'NUMBER' },
                    totalBrl: { type: 'NUMBER' },
                    feeBrl: { type: 'NUMBER' },
                    notes: { type: 'STRING' },
                  },
                  required: ['date', 'type', 'btc', 'totalBrl'],
                },
              },
            },
          }),
        }
      );

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data?.error?.message || `Erro HTTP ${res.status}`);
      }

      const textOut = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
      const cleaned = textOut.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      const list = Array.isArray(parsed) ? parsed : (parsed.operations || parsed.operacoes || [parsed]);

      if (Array.isArray(list) && list.length > 0 && list[0].btc) {
        setPendingQueue(
          list.map((item, idx) => ({
            id: Date.now() + idx,
            date: item.date || '2026-12-03',
            origin: mode === 'image' ? 'Print / Nota IA' : 'Texto / Extrato IA',
            type: item.type || 'Compra',
            btc: Number(item.btc) || 0,
            totalBrl: Number(item.totalBrl) || 0,
            feeBrl: Number(item.feeBrl) || 0,
            notes: item.notes || 'Extraído via Gemini AI',
          }))
        );
      } else {
        setAiError(`Nenhuma operação válida retornada. Resposta bruta: ${textOut.slice(0, 120)}`);
      }
    } catch (err) {
      setAiError('Falha na API Gemini: ' + (err.message || 'Erro desconhecido'));
    } finally {
      setAiLoading(false);
    }
  };

  const confirmQueue = () => {
    setTransactions((prev) => [...prev, ...pendingQueue]);
    setPendingQueue([]);
    setRawText('');
    setImagePreview(null);
    setImageBase64(null);
  };

  const exportCSV = () => {
    const headers = ['Data', 'Mes_Ref', 'Origem', 'Operacao', 'Qtd_BTC', 'Valor_Total_BRL', 'Taxa_BRL', 'Custodia_BTC', 'Preco_Medio_BRL', 'Lucro_Prejuizo_BRL', 'Notas'];
    const rows = enrichedTransactions.map((t) => [
      formatDateBR(t.date),
      t.monthRef,
      t.origin,
      t.type,
      t.btc.toFixed(8).replace('.', ','),
      t.totalBrl.toFixed(2).replace('.', ','),
      t.feeBrl.toFixed(2).replace('.', ','),
      t.custodyAfter.toFixed(8).replace('.', ','),
      t.avgPriceAfter.toFixed(2).replace('.', ','),
      t.profitLoss.toFixed(2).replace('.', ','),
      `"${(t.notes || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'criptotax_br_lancamentos.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredTransactions = useMemo(() => {
    return [...enrichedTransactions].reverse().filter((t) => {
      if (filterYear !== 'TODOS' && !t.date.startsWith(filterYear)) return false;
      if (filterType !== 'TODOS' && t.type !== filterType) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchNotes = (t.notes || '').toLowerCase().includes(q);
        const matchOrigin = (t.origin || '').toLowerCase().includes(q);
        const matchDate = formatDateBR(t.date).includes(q);
        if (!matchNotes && !matchOrigin && !matchDate) return false;
      }
      return true;
    });
  }, [enrichedTransactions, filterYear, filterType, searchQuery]);

  const currentMonthData = monthlySummary.find((m) => m.month === '2026-12') || monthlySummary[monthlySummary.length - 1];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-slate-950 p-2.5 rounded-xl font-bold shadow-lg shadow-amber-500/20">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">CriptoTax BR</h1>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  Base v3_2 • {transactions.length} ops
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Apuração de IR Bitcoin • Preço Médio Ponderado • Isenção R$ 35k • DARF 4600
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              title="Restaurar os 59 lançamentos originais da planilha v3_2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar Base v3_2
            </button>
            <button
              onClick={exportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-teal-600 hover:bg-teal-500 text-white transition shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar CSV
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Saldo Atual em Custódia</span>
              <Wallet className="w-4 h-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">{formatBTC(kpis.custody)}</div>
            <div className="mt-1 text-xs text-slate-500">
              Custo em estoque: <span className="font-semibold text-slate-700">{formatBRL(kpis.stockCost)}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Preço Médio Ponderado</span>
              <TrendingUp className="w-4 h-4 text-teal-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">{formatBRL(kpis.avgPrice)}</div>
            <div className="mt-1 text-xs text-slate-500">Taxas de compra incorporadas ao custo</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Saldo a Abater (Prejuízo)</span>
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-indigo-700">{formatBRL(kpis.accumulatedLoss)}</div>
            <div className="mt-1 text-xs text-slate-500">Disponível p/ compensar lucros &gt; 35k</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>DARF 4600 Devido (Total)</span>
              <DollarSign className="w-4 h-4 text-rose-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">{formatBRL(kpis.totalDarf)}</div>
            <div className="mt-1 text-xs text-emerald-700 font-medium">
              Vendas Dez/26: {formatBRL(currentMonthData?.totalSales || 0)} (Isento)
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            { id: 'dashboard', label: 'Visão Geral & Lançar Operação' },
            { id: 'ledger', label: `Livro de Lançamentos (${transactions.length})` },
            { id: 'monthly', label: 'Apuração Mensal & DARF' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">Novo Lançamento de Bitcoin</h2>
                <div className="flex rounded-xl bg-slate-100 p-1">
                  {[
                    { id: 'manual', label: 'Manual', icon: Plus },
                    { id: 'text', label: 'Texto / Extrato', icon: FileText },
                    { id: 'image', label: 'Print / Nota', icon: ImageIcon },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        onClick={() => {
                          setInputMode(m.id);
                          setAiError('');
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                          inputMode === m.id
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {inputMode === 'manual' && (
                <form onSubmit={handleAddManual} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Data</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Operação</label>
                      <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      >
                        <option value="Compra">Compra</option>
                        <option value="Venda">Venda</option>
                        <option value="Transferência Cold Wallet">Transferência Cold Wallet (Taxa Rede)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Origem</label>
                      <select
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      >
                        <option value="Manual">Manual</option>
                        <option value="Planilha CSV">Planilha CSV</option>
                        <option value="Nota de Corretagem">Nota de Corretagem</option>
                        <option value="Print de Tela">Print de Tela</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {type === 'Transferência Cold Wallet' ? 'Taxa de Rede (BTC)' : 'Quantidade (BTC)'}
                      </label>
                      <input
                        type="number"
                        step="0.00000001"
                        placeholder="0.00150000"
                        value={btc}
                        onChange={(e) => setBtc(e.target.value)}
                        required
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Valor Total (R$)</label>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="1000.00"
                        value={type === 'Transferência Cold Wallet' ? '0' : totalBrl}
                        onChange={(e) => setTotalBrl(e.target.value)}
                        disabled={type === 'Transferência Cold Wallet'}
                        required={type !== 'Transferência Cold Wallet'}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono disabled:bg-slate-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Taxa Corretora (R$)</label>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={feeBrl}
                        onChange={(e) => setFeeBrl(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Corretora / Observações</label>
                    <input
                      type="text"
                      placeholder="Ex: Coinbase, Mercado Bitcoin, Trezor Safe 3..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 px-4 rounded-xl transition shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar Lançamento ao Livro Caixa
                  </button>
                </form>
              )}

              {inputMode === 'text' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">
                    Cole linhas de extrato CSV, recibos ou descreva suas operações em português (ex: <em>"Comprei 0,005 BTC na Coinbase por R$ 2.500,00 com R$ 12,50 de taxa em 03/12/2026"</em>).
                  </p>
                  <textarea
                    rows={4}
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    placeholder="Cole aqui o texto ou extrato..."
                    className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                  <button
                    onClick={() => extractWithGemini('text')}
                    disabled={aiLoading || !rawText.trim()}
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition"
                  >
                    {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-400" />}
                    Interpretar com IA
                  </button>
                </div>
              )}

              {inputMode === 'image' && (
                <div className="space-y-4">
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-2xl p-6 cursor-pointer hover:border-teal-500 hover:bg-teal-50/30 transition">
                    <ImageIcon className="w-8 h-8 text-slate-400 mb-2" />
                    <span className="text-sm font-semibold text-slate-700">Clique para enviar Print de Tela ou Nota de Corretagem</span>
                    <span className="text-xs text-slate-500 mt-1">PNG, JPG ou WEBP (Coinbase, Mercado Bitcoin, Binance, etc.)</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  {imagePreview && (
                    <div className="space-y-3">
                      <img src={imagePreview} alt="Preview" className="max-h-48 rounded-xl border border-slate-200 mx-auto" />
                      <button
                        onClick={() => extractWithGemini('image')}
                        disabled={aiLoading}
                        className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition"
                      >
                        {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-400" />}
                        Extrair Operações da Imagem
                      </button>
                    </div>
                  )}
                </div>
              )}

              {aiError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{aiError}</span>
                </div>
              )}

              {pendingQueue.length > 0 && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-900">
                      {pendingQueue.length} operação(ões) detectada(s) — Revise antes de confirmar:
                    </span>
                    <button
                      onClick={confirmQueue}
                      className="inline-flex items-center gap-1 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Confirmar Lançamentos
                    </button>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {pendingQueue.map((item) => (
                      <div key={item.id} className="bg-white p-2 rounded-lg border border-amber-200 flex justify-between">
                        <span><strong>{formatDateBR(item.date)}</strong> • {item.type} • {formatBTC(item.btc)}</span>
                        <span className="font-semibold">{formatBRL(item.totalBrl)} (Taxa: {formatBRL(item.feeBrl)})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <h3 className="text-base font-bold text-slate-900">Resumo por Corretora (Custódia Líquida)</h3>
                <div className="space-y-3">
                  {(() => {
                    let mbBtc = 0;
                    let cbBtc = 0;
                    enrichedTransactions.forEach((t) => {
                      const isCb = (t.notes || '').toLowerCase().includes('coinbase');
                      const delta = t.type === 'Compra' ? t.btc : -t.btc;
                      if (isCb) cbBtc += delta;
                      else mbBtc += delta;
                    });
                    return (
                      <>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                          <div>
                            <div className="text-sm font-bold text-slate-800">Coinbase Brasil</div>
                            <div className="text-xs text-slate-500">10 compras (Nov–Dez/2026)</div>
                          </div>
                          <div className="text-sm font-mono font-bold text-teal-700">{formatBTC(cbBtc)}</div>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                          <div>
                            <div className="text-sm font-bold text-slate-800">Mercado Bitcoin</div>
                            <div className="text-xs text-slate-500">49 operações (2024–2026)</div>
                          </div>
                          <div className="text-sm font-mono font-bold text-slate-700">{formatBTC(mbBtc)}</div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">Últimos 5 Lançamentos</h3>
                  <button
                    onClick={() => setActiveTab('ledger')}
                    className="text-xs font-semibold text-teal-600 hover:underline"
                  >
                    Ver todos →
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {[...enrichedTransactions].reverse().slice(0, 5).map((op) => (
                    <div key={op.id} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-slate-800">
                          {formatDateBR(op.date)} • <span className={op.type === 'Compra' ? 'text-teal-700' : 'text-amber-700'}>{op.type}</span>
                        </div>
                        <div className="text-slate-500 truncate max-w-[210px]">{op.notes}</div>
                      </div>
                      <div className="text-right font-mono">
                        <div className="font-bold text-slate-900">{formatBTC(op.btc)}</div>
                        <div className="text-slate-500">{formatBRL(op.totalBrl)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ledger' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filtrar por corretora, nota ou data..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={filterYear}
                  onChange={(e) => setFilterYear(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="TODOS">Todos os Anos</option>
                  <option value="2024">2024</option>
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                </select>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="TODOS">Todas Operações</option>
                  <option value="Compra">Compras</option>
                  <option value="Venda">Vendas</option>
                  <option value="Transferência Cold Wallet">Transferências</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-3 px-3 font-semibold">Data</th>
                    <th className="py-3 px-3 font-semibold">Operação</th>
                    <th className="py-3 px-3 font-semibold text-right">Qtd. BTC</th>
                    <th className="py-3 px-3 font-semibold text-right">Valor Total</th>
                    <th className="py-3 px-3 font-semibold text-right">Taxa</th>
                    <th className="py-3 px-3 font-semibold text-right">Custódia Acum.</th>
                    <th className="py-3 px-3 font-semibold text-right">Preço Médio</th>
                    <th className="py-3 px-3 font-semibold text-right">Lucro/Prej.</th>
                    <th className="py-3 px-3 font-semibold">Corretora / Notas</th>
                    <th className="py-3 px-3 text-center">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTransactions.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 whitespace-nowrap font-medium">{formatDateBR(t.date)}</td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded-full font-semibold ${
                            t.type === 'Compra'
                              ? 'bg-teal-100 text-teal-800'
                              : t.type === 'Venda'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-indigo-100 text-indigo-800'
                          }`}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono">{t.btc.toFixed(8)}</td>
                      <td className="py-2.5 px-3 text-right font-mono">{formatBRL(t.totalBrl)}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-500">{formatBRL(t.feeBrl)}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold">{t.custodyAfter.toFixed(8)}</td>
                      <td className="py-2.5 px-3 text-right font-mono">{formatBRL(t.avgPriceAfter)}</td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono font-bold ${
                          t.profitLoss > 0 ? 'text-emerald-700' : t.profitLoss < 0 ? 'text-rose-700' : 'text-slate-400'
                        }`}
                      >
                        {t.type === 'Venda' ? formatBRL(t.profitLoss) : '-'}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 max-w-xs truncate">{t.notes}</td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="text-slate-400 hover:text-rose-600 transition p-1"
                          title="Excluir lançamento"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'monthly' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Apuração Mensal de Imposto de Renda (2024 – 2026)</h2>
              <p className="text-xs text-slate-500 mt-1">
                Regra RFB: Vendas mensais até R$ 35.000,00 são isentas de IR. Prejuízos acumulam na coluna Saldo a Abater para dedução em meses tributáveis futuros.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-3 px-3 font-semibold">Mês Ref.</th>
                    <th className="py-3 px-3 font-semibold text-right">Total Compras</th>
                    <th className="py-3 px-3 font-semibold text-right">Total Vendas</th>
                    <th className="py-3 px-3 font-semibold text-center">Status Isenção</th>
                    <th className="py-3 px-3 font-semibold text-right">Resultado Vendas</th>
                    <th className="py-3 px-3 font-semibold text-right">Saldo a Abater</th>
                    <th className="py-3 px-3 font-semibold text-right">Base Tributável</th>
                    <th className="py-3 px-3 font-semibold text-right">DARF 4600 (15%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {monthlySummary.map((m) => (
                    <tr key={m.month} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-bold">{m.month}</td>
                      <td className="py-2.5 px-3 text-right font-mono">{formatBRL(m.totalPurchases)}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold">{formatBRL(m.totalSales)}</td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full font-semibold ${
                            m.status === 'ISENTO (<= 35k)'
                              ? 'bg-emerald-100 text-emerald-800'
                              : m.status === 'TRIBUTÁVEL (> 35k)'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {m.status}
                        </span>
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono font-semibold ${
                          m.grossResult > 0 ? 'text-emerald-700' : m.grossResult < 0 ? 'text-rose-700' : 'text-slate-400'
                        }`}
                      >
                        {m.totalSales > 0 ? formatBRL(m.grossResult) : '-'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-indigo-700 font-semibold">
                        {formatBRL(m.accumulatedLoss)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono">{formatBRL(m.taxableBase)}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                        {formatBRL(m.darfDue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
