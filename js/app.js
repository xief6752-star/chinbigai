// --- 1. Mock Data: AI Relay Providers ---
const relayProviders = [
  {
    id: "openrouter",
    name: "OpenRouter",
    url: "https://openrouter.ai",
    reviewUrl: "reviews/openrouter.html",
    direct: false, // Requires VPN
    billing: false, // Does not support domestic invoice
    global: true,  // Global aggregator
    fidelity: "excellent", // 'excellent', 'good', 'warning', 'danger'
    fidelityText: "100% 官方正版",
    latency: "320ms",
    features: "全球聚合/计费最透明/支持所有开源闭源大模型",
    // Prices in USD per 1M tokens
    prices: {
      "gpt-4o": { input: 2.5, output: 10.0 },
      "claude-3-5-sonnet": { input: 3.0, output: 15.0 },
      "deepseek-v3": { input: 0.14, output: 0.28 },
      "gpt-3-5-turbo": { input: 0.5, output: 1.5 }
    },
    isUSD: true
  },
  {
    id: "together",
    name: "Together AI",
    url: "https://together.ai",
    reviewUrl: "#",
    direct: false,
    billing: false,
    global: true,
    fidelity: "excellent",
    fidelityText: "100% 官方正版",
    latency: "350ms",
    features: "专注于超高并发开源大模型托管/响应速度极快",
    prices: {
      "gpt-4o": null,
      "claude-3-5-sonnet": null,
      "deepseek-v3": { input: 0.14, output: 0.28 },
      "gpt-3-5-turbo": null
    },
    isUSD: true
  },
  {
    id: "shiyun",
    name: "诗云 API",
    url: "https://shiyunapi.com",
    reviewUrl: "reviews/shiyun.html",
    direct: true,
    billing: true,
    global: false,
    fidelity: "excellent",
    fidelityText: "99.9% (高保真)",
    latency: "110ms",
    features: "企业级对公开票/国内独占绿色高速直连通道",
    // Prices in RMB per 1M tokens
    prices: {
      "gpt-4o": { input: 13.5, output: 54.0 },
      "claude-3-5-sonnet": { input: 16.5, output: 82.5 },
      "deepseek-v3": { input: 0.8, output: 1.6 },
      "gpt-3-5-turbo": { input: 2.5, output: 7.5 }
    },
    isUSD: false
  },
  {
    id: "fourks",
    name: "4ksAPI",
    url: "https://4ksapi.com",
    reviewUrl: "#",
    direct: true,
    billing: true,
    global: false,
    fidelity: "good",
    fidelityText: "98.5% (偶有延迟)",
    latency: "140ms",
    features: "财务对账清晰/老牌商家服务较稳/支持国内卡",
    prices: {
      "gpt-4o": { input: 14.5, output: 58.0 },
      "claude-3-5-sonnet": { input: 17.5, output: 87.5 },
      "deepseek-v3": { input: 0.9, output: 1.8 },
      "gpt-3-5-turbo": { input: 2.8, output: 8.4 }
    },
    isUSD: false
  },
  {
    id: "siliconflow",
    name: "硅基流动",
    url: "https://siliconflow.cn",
    reviewUrl: "#",
    direct: true,
    billing: true,
    global: false,
    fidelity: "excellent",
    fidelityText: "100% (自托管/官方)",
    latency: "45ms",
    features: "极速国产大模型托管/开源首选/注册送14元",
    prices: {
      "gpt-4o": null, // Unsupported
      "claude-3-5-sonnet": null,
      "deepseek-v3": { input: 1.0, output: 2.0 },
      "gpt-3-5-turbo": null
    },
    isUSD: false
  },
  {
    id: "koala",
    name: "KoalaAPI",
    url: "https://koalaapi.com",
    reviewUrl: "#",
    direct: true,
    billing: false,
    global: false,
    fidelity: "good",
    fidelityText: "96.5% (偶尔风控)",
    latency: "170ms",
    features: "海外模型线路多/小额充值方便/售后响应快",
    prices: {
      "gpt-4o": { input: 16.0, output: 64.0 },
      "claude-3-5-sonnet": { input: 19.0, output: 95.0 },
      "deepseek-v3": { input: 1.2, output: 2.4 },
      "gpt-3-5-turbo": { input: 3.2, output: 9.6 }
    },
    isUSD: false
  }
];

// Constant Exchange Rate USD to CNY
const USD_TO_CNY = 7.25;

// --- 2. DOM Elements ---
const relayTableBody = document.getElementById("relay-table-body");
const searchInput = document.getElementById("relay-search");
const filterTags = document.querySelectorAll(".filter-tag");

const calcModelSelect = document.getElementById("calc-model");
const calcPromptInput = document.getElementById("calc-prompt");
const calcCompletionInput = document.getElementById("calc-completion");
const calcResultsBody = document.getElementById("calculator-results-body");

let activeFilter = "all";
let searchQuery = "";

// --- 3. Render Table Function ---
function renderTable() {
  const filteredData = relayProviders.filter(item => {
    // Search Query Filter
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.features.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category Tag Filter
    if (!matchesSearch) return false;
    if (activeFilter === "all") return true;
    if (activeFilter === "domestic") return item.direct;
    if (activeFilter === "overseas") return !item.direct;
    return true;
  });

  // Dynamic Airport Ads Toggle
  const adsContainer = document.getElementById("airport-ads-container");
  if (adsContainer) {
    if (activeFilter === "overseas" || activeFilter === "all") {
      adsContainer.style.display = "block";
    } else {
      adsContainer.style.display = "none";
    }
  }

  if (filteredData.length === 0) {
    relayTableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 3rem;">
          <i data-lucide="info" style="margin: 0 auto 1rem auto; width: 24px; height: 24px;"></i>
          没有找到匹配的中转站，请尝试其他关键词
        </td>
      </tr>
    `;
    lucide.createIcons();
    return;
  }

  relayTableBody.innerHTML = filteredData.map(item => {
    const directBadge = item.direct 
      ? `<span class="badge excellent"><i data-lucide="check" style="width: 12px; height: 12px;"></i> 直连</span>` 
      : `<span class="badge danger"><i data-lucide="x" style="width: 12px; height: 12px;"></i> 海外</span>`;

    const fidelityBadge = `<span class="badge ${item.fidelity === 'excellent' ? 'excellent' : 'good'}">${item.fidelityText}</span>`;

    return `
      <tr>
        <td style="font-weight: 600; color: var(--text-primary); font-size: 1rem;">
          ${item.name}
        </td>
        <td>${directBadge}</td>
        <td>${fidelityBadge}</td>
        <td style="font-family: var(--font-heading); font-weight: 500;">
          ${item.latency}
        </td>
        <td style="color: var(--text-secondary); font-size: 0.85rem; max-width: 320px;">
          ${item.features}
        </td>
        <td>
          <div style="display: flex; gap: 0.5rem;">
            <a href="${item.reviewUrl}" class="btn btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem;">评测</a>
            <a href="${item.url}" target="_blank" rel="noopener" class="btn btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem;">
              官网 <i data-lucide="arrow-up-right" style="width: 10px; height: 10px;"></i>
            </a>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  lucide.createIcons();
}

// --- 4. Pricing Calculator Function ---
function calculatePrices() {
  const selectedModel = calcModelSelect.value;
  const promptTokens = parseFloat(calcPromptInput.value) || 0;
  const completionTokens = parseFloat(calcCompletionInput.value) || 0;

  // Compute total cost in RMB for each provider
  const calculatedList = relayProviders.map(provider => {
    const priceSet = provider.prices[selectedModel];
    
    if (!priceSet) {
      return {
        ...provider,
        cost: Infinity,
        costText: "不支持该模型"
      };
    }

    // Cost formula: (Input * PricePerInput/1M) + (Output * PricePerOutput/1M)
    let promptCost = (promptTokens / 1000000) * priceSet.input;
    let completionCost = (completionTokens / 1000000) * priceSet.output;
    let totalCost = promptCost + completionCost;

    // Convert USD to CNY if needed
    if (provider.isUSD) {
      totalCost = totalCost * USD_TO_CNY;
    }

    return {
      ...provider,
      cost: totalCost,
      costText: `¥${totalCost.toFixed(2)}`
    };
  });

  // Sort by cost ascending
  calculatedList.sort((a, b) => a.cost - b.cost);

  // Render calculator results
  calcResultsBody.innerHTML = calculatedList.map((item, index) => {
    const isCheapest = item.cost !== Infinity && index === 0;
    const cheapestClass = isCheapest ? "cheapest" : "";
    const priceTextClass = isCheapest ? "cheapest-price" : "";
    
    const tagHtml = isCheapest 
      ? `<span class="calc-result-tag"><i data-lucide="trending-down" style="width: 10px; height: 10px;"></i> 最省钱</span>` 
      : "";

    return `
      <div class="calc-result-row ${cheapestClass}">
        <span class="calc-result-name">
          ${item.name}
          ${tagHtml}
        </span>
        <span class="calc-result-price ${priceTextClass}">
          ${item.costText}
        </span>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

// --- 5. Event Listeners ---

// Search input listener
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderTable();
});

// Category Filter click listener
filterTags.forEach(tag => {
  tag.addEventListener("click", () => {
    filterTags.forEach(t => t.classList.remove("active"));
    tag.classList.add("active");
    activeFilter = tag.getAttribute("data-filter");
    renderTable();
  });
});

// Calculator input listeners
[calcModelSelect, calcPromptInput, calcCompletionInput].forEach(elem => {
  elem.addEventListener("input", calculatePrices);
});

// --- 6. Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  renderTable();
  calculatePrices();
});
