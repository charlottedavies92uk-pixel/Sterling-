"use client"
import { useState, useEffect } from "react"

export default function VTStackSettings() {
  const [mode, setMode] = useState("test")
  const [apiKey, setApiKey] = useState("")
  const [saved, setSaved] = useState(false)
  const [testing, setTesting] = useState(false)

  // Webhook URL - Sterling go use this to hear when money enter
  const webhookUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/api/webhook/vtstack`

  useEffect(() => {
    fetch("/api/admin/settings/vtstack").then(r => r.json()).then(d => {
      if (d.mode) setMode(d.mode)
      if (d.apiKey) setApiKey(d.apiKey)
    })
  }, [])

  const save = async () => {
    await fetch("/api/admin/settings/vtstack", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, apiKey })
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const testConnection = async () => {
    setTesting(true)
    const res = await fetch("/api/admin/settings/vtstack/test", { method: "POST" })
    const data = await res.json()
    alert(data.ok ? "Connected! VTStack dey work ✅" : "Failed: " + data.error)
    setTesting(false)
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>VTStack Settings</h1>
      <p>For user virtual accounts - each user go get him own aza</p>

      <label>Mode</label>
      <div style={{ display: "flex", gap: 10, margin: "10px 0" }}>
        <button onClick={() => setMode("test")} style={{ padding: "10px 20px", background: mode === "test" ? "#f97316" : "#eee", color: mode === "test" ? "#fff" : "#000", borderRadius: 8 }}>Test</button>
        <button onClick={() => setMode("live")} style={{ padding: "10px 20px", background: mode === "live" ? "#16a34a" : "#eee", color: mode === "live" ? "#fff" : "#000", borderRadius: 8 }}>Live</button>
      </div>

      <label>API Key</label>
      <input
        type="password"
        value={apiKey}
        onChange={e => setApiKey(e.target.value)}
        placeholder="Paste your VTStack API Key here"
        style={{ width: "100%", padding: 12, borderRadius: 8, border: "1px solid #ddd", margin: "8px 0" }}
      />
      <p style={{ fontSize: 12, color: "#666" }}>Get am from VTStack Dashboard → Developers → Standard API Key</p>

      <label>Webhook URL - Copy am go paste for VTStack</label>
      <input
        value={webhookUrl}
        readOnly
        onClick={e => { navigator.clipboard.writeText(webhookUrl); alert("Copied! Paste am for VTStack Webhook URL") }}
        style={{ width: "100%", padding: 12, borderRadius: 8, border: "1px solid #ddd", margin: "8px 0", background: "#f9f9f9" }}
      />

      <button onClick={save} style={{ width: "100%", padding: 14, background: "#f97316", color: "#fff", borderRadius: 8, border: "none", marginTop: 10 }}>Save</button>
      <button onClick={testConnection} style={{ width: "100%", padding: 14, background: "#000", color: "#fff", borderRadius: 8, border: "none", marginTop: 10 }}>{testing ? "Testing..." : "Test Connection"}</button>
      {saved && <p style={{ color: "green" }}>✅ Saved!</p>}
    </div>
  )
}
