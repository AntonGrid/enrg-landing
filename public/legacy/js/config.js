// js/config.js — единая конфигурация проекта
// Источник истины: plans/ENRG_website_truth_sheet.md

export const CONFIG = {
  // Network
  network: "devnet", // "devnet" | "mainnet-beta"

  // RPC
  rpcUrl: "https://api.devnet.solana.com",

  // Oracle API (реальный).
  // Прод-URL можно переопределить до загрузки приложения:
  //   <script>window.ENRG_ORACLE_URL = "https://enrg-oracle.onrender.com/api/v1";</script>
  // Если не задан — используется локальный оракл (localhost:3000).
  oracleUrl: (typeof window !== "undefined" && window.ENRG_ORACLE_URL)
    ? window.ENRG_ORACLE_URL
    : "http://localhost:3000/api/v1",

  // Program IDs (реальные, из Anchor.toml)
  programId: "HkuC3FTGAf9ryPqH7fi3RbUHwP4TKFMg5WgHNWm6Vaxb", // enrg-mvp
  profileProgramId: "78FUdpHn7pWPjnDhA8RWCsXxZq6r4wVPtCcsEKBBvhUt", // enrg-profile

  // Token SRC (Source)
  srcMint: "3PDsZUDQwgx1SV4dSTtyKDEoL9HYCdt4GN63UBYpLvwB", // SRC mint PDA (devnet, канон)
  srcDecimals: 9, // соответствует on-chain SRC_DECIMALS = 9
  srcMaxSupply: 1_000_000_000,
  srcPeg: "1 SRC = 1 MWh",

  // Fee distribution
  protocolFee: 0.15, // 15%
  producerShare: 0.85, // 85%
  feeDistribution: {
    retirement: 0.20, // 20% of fee — protocol-owned supply retirement
    staking: 0.40,   // 40% of fee
    dao: 0.30,       // 30% of fee
    emergency: 0.10, // 10% of fee
  },

  // Source Multipliers
  sourceMultipliers: {
    solar: 1.0,
    wind: 1.0,
    hydro: 1.0,
    biogas: 0.8,
    fossil: 0.5,
  },

  // Auth message (для Ed25519 подписи)
  authMessage: "ENRG Protocol: verify wallet ownership",

  // UI
  toastDuration: 4000, // ms

  // Explorer
  explorerUrl: "https://explorer.solana.com",

  // Devnet faucet
  faucetUrl: "https://faucet.solana.com",

  // Metrics refresh interval
  metricsRefreshMs: 30000, // 30 seconds

  // Dashboard live polling
  dashboardPollMs: 15000, // 15 seconds

  // Backoff при ошибках polling: base 2s -> max 60s
  pollBackoffBaseMs: 2000,
  pollBackoffMaxMs: 60000,

  // Throttle для статусов отдельных устройств (1 запрос на устройство в 5s)
  deviceStatusThrottleMs: 5000,
};
