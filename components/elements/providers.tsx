'use client'
import PlausibleProvider from 'next-plausible'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PlausibleProvider
      domain="sangisai-2025.negisosu.com" // Plausibleで登録したドメイン
      trackLocalhost={true}        // ローカルでも動作確認したい時に便利
      // selfHosted={true}         // 自ホスト時（必要なら）
      // customDomain="https://stats.example.com" // プロキシ時（後述）
    >
      {children}
    </PlausibleProvider>
  )
}
