<div align="center">

<img src="docs/assets/moshare-hero-banner.png" alt="MoShare — Zero-Router 5 GHz Android Transfer & Phone Clone" width="100%" />

<br />
<br />

# MoShare

**High-Speed, Zero-Router 5 GHz P2P File Transfer, Full Android Phone Clone & Universal APK Suite**

[![Live Showcase](https://img.shields.io/badge/Live%20Showcase-GitHub%20Pages-B84B2E?style=for-the-badge&logo=githubpages&logoColor=white)](https://mohamedredaaa.github.io/moshare-releases/)
[![Latest Release](https://img.shields.io/github/v/release/Mohamedredaaa/moshare-releases?style=for-the-badge&color=146947&label=Download%20APK)](https://github.com/Mohamedredaaa/moshare-releases/releases/latest)
[![Android](https://img.shields.io/badge/Android-9%2B%20(API%2028%E2%80%9335)-164334?style=for-the-badge&logo=android&logoColor=white)](#download--installation)
[![Kotlin](https://img.shields.io/badge/Kotlin-2.3.20-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white)](#tech-stack)
[![Jetpack Compose](https://img.shields.io/badge/Jetpack%20Compose-Material%203-DF7254?style=for-the-badge&logo=jetpackcompose&logoColor=white)](#tech-stack)
[![Unit Tests](https://img.shields.io/badge/Unit%20Tests-241%20Passing-146947?style=for-the-badge)](#tech-stack)
[![Bank-Safe DEX](https://img.shields.io/badge/Bank--Safe%20DEX-0%20Hits-0F5137?style=for-the-badge)](#3-dual-edition-architecture--bank-safe-isolation)

[Live Showcase Site](https://mohamedredaaa.github.io/moshare-releases/) •
[Download Latest APK](https://github.com/Mohamedredaaa/moshare-releases/releases/latest) •
[Visual Showcase](#visual-showcase) •
[Core Strengths](#core-engineering-strengths) •
[Live Benchmarks](#transport-modes--verified-benchmarks) •
[Architecture](#system-architecture) •
[Verify APK](#verify-signed-apk-integrity)

</div>

---

## Overview

**MoShare** is a native Android file-transfer and phone-migration engine built from the ground up in **Kotlin & Jetpack Compose** to replace ad-heavy transfer apps (like SHAREit) with a **100% offline, zero-tracker, zero-cloud, high-throughput** experience.

It combines a custom **Zero-Copy 5 GHz Direct Turbo** data plane, **TLS 1.3 certificate-pinned** control channel, **unified smart device discovery** (merging Wi-Fi Aware, BLE OOB, and mDNS into one card per phone), a built-in **PC & iPhone Web Share** portal, open-source **Quick Share** interop, a **Huawei-style Phone Clone** workflow, and a **Universal APK/XAPK/APKS/APKM Extractor & Installer** — all engineered with strict **Bank-Safe DEX isolation** so banking apps never flag it.

> **Interactive Showcase:** Explore live speed calculators, screen previews, Light/Dark modes, and native Arabic RTL at **[mohamedredaaa.github.io/moshare-releases](https://mohamedredaaa.github.io/moshare-releases/)**.

---

## Visual Showcase

<div align="center">
  <img src="docs/assets/moshare-showcase-strip.png" alt="MoShare Material 3 Light, Botanical Dark, Native Arabic RTL, and Web Share" width="100%" />
</div>

<br />

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/home-dark.png" alt="Botanical Dark Home" width="100%" /><br />
      <b>Home (Dark Mode)</b><br />
      <sub>Pine &amp; Terracotta Material 3 Expressive UI</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/home-arabic-rtl.png" alt="Native Arabic RTL Home" width="100%" /><br />
      <b>Native Arabic RTL</b><br />
      <sub>Instant EN/AR switch with 100% mirrored layout</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/receive-qr-dark.png" alt="Receive QR and 6-Digit PIN" width="100%" /><br />
      <b>Receive &amp; Pairing</b><br />
      <sub>5 GHz Direct / Same Wi-Fi, QR + 6-digit PIN</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/connect-unified.png" alt="Unified Connect Screen" width="100%" /><br />
      <b>Unified Smart Connect</b><br />
      <sub>1 smart card per device + QR + manual PIN</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/send-apps-picker.png" alt="Apps Picker with Real Icons" width="100%" /><br />
      <b>Smart Content Picker</b><br />
      <sub>Real launcher icons, +Data toggle, live ETA &amp; streams</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/phone-clone.png" alt="Full Phone Clone" width="100%" /><br />
      <b>Full Phone Clone</b><br />
      <sub>Select apps, media, folders &amp; data with sub-pickers</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/web-share.png" alt="PC and iPhone Web Share" width="100%" /><br />
      <b>PC &amp; iPhone Web Share</b><br />
      <sub>Zero-app browser portal with resumable uploads</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/assets/screenshots/apk-extractor.png" alt="APK Extractor and Universal Installer" width="100%" /><br />
      <b>APK / XAPK Suite</b><br />
      <sub>Extract split bundles &amp; install .apk/.xapk/.apks/.apkm</sub>
    </td>
  </tr>
</table>

---

## Core Engineering Strengths

### 1. High-Throughput Hybrid Transfer Engine (`95.0 MB/s` Peak / `67.8 MB/s` Avg Measured Live)
- **Zero-Copy Turbo Data Plane:** On private Direct Hotspot/P2P links, streams large payloads via kernel-level `FileChannel.transferTo` (`sendfile`) over an ephemeral 256-bit token-authenticated data socket bound strictly to the private interface (never `0.0.0.0`).
- **Adaptive Hardware Profiling & Configurable Parallelism:** Probes CPU cores, RAM, Android API, and Wi-Fi link speed (`2.4 / 5 / 6 GHz`, Wi-Fi 6) to negotiate optimal TCP buffers and worker pools — with manual override in **Send → Tune** (`Auto`, **`1×` strict file-by-file / app-by-app**, `2×`, `4×`, `6×`, `8×`).
- **End-to-End Integrity & Resumable Checkpoints:** Hardware/slicing-by-8 **CRC32C** verification (mandatory on every APK & split), SQLite resumable checkpoints with tail SHA-256 verification, per-package synchronized stale-split cleanup, and `isPartialRetry` protocol protection so retrying a failed split never wipes previously delivered splits.

### 2. Unified Smart Connect & Omni-Interop
- **Zero-Duplicate Discovery:** Merges **Wi-Fi Aware (NAN 5 GHz)**, **BLE GATT OOB**, and **LAN mDNS** sightings of the same physical phone (matching normalized 8-char certificate fingerprints even when BLE short names truncate) into **one single smart card** that automatically selects the fastest path.
- **Turbo-Connect:** Pre-warmed Wi-Fi scan caches, coalesced & Mutex-serialized BLE GATT OOB prefetch with 20s failure cooldown (preventing Android's 5-scans/30s throttle), 5s fingerprint-validated cache with automatic fresh-GATT retry, and safe BSSID pinning with automatic SSID-only fallback.
- **PC & iPhone Web Share:** Embedded lightweight HTTP portal supporting bidirectional transfers, QR auto-auth, PIN protection, background foreground service, and resumable chunked uploads (`POST /api/upload` with conflict-safe offset locking).
- **Quick Share Interop:** Open-source implementation of Nearby Connections (`_FC9F5ED42C8A._tcp.`) with **UKEY2 + D2D encryption**, strict manifest `payloadId` & byte-length enforcement, and 1 MB pre-approval `BYTES` cap — shown *only* for external non-MoShare devices.

### 3. Dual-Edition Architecture & Bank-Safe Isolation
Many migration apps trigger banking app root/accessibility/privileged-service warnings. MoShare solves this at compile time via two isolated Gradle product flavors:

| Capability | `standard` (`com.moshare.app`) | `shizuku` (`com.moshare.app.shizuku`) |
| :--- | :---: | :---: |
| **100% Bank-Safe DEX (`BANK_SAFE_HITS=0`)** | **Verified** | Privileged Edition |
| 5 GHz Direct Turbo, Wi-Fi Aware, BLE OOB & Same Wi-Fi TLS 1.3 | Yes | Yes |
| PC & iPhone Web Share + Quick Share Interop | Yes | Yes |
| Apps (APK + Splits), Photos, Videos, Music, Documents & Folders | Yes | Yes |
| APK Extractor & Universal Installer (`.apk`/`.xapk`/`.apks`/`.apkm`) | Yes | Yes |
| Silent Batch Split-APK Install, `/Android/data` & OBB, Home Layout | Standard / SAF | **Shizuku Accelerated** |
| Shizuku SDK / Privileged AIDL / Contacts / Calendar / Settings in DEX | **Stripped (0 bytes)** | Included |

### 4. Security-First Local Networking
- **TLS 1.3 Pinned Control Plane:** Every device generates an ephemeral self-signed X.509 certificate (BouncyCastle) and pins peer SHA-256 fingerprints across QR, BLE OOB, and remembered devices.
- **Constant-Time Auth & Strict Boundaries:** `MessageDigest.isEqual` token & 6-digit PIN verification, receiver approval modal with pairing check code, canonical path sanitization preventing directory traversal, and **zero** internet telemetry or analytics.

### 5. Universal Android Package Suite & Storage Health
- **APK Extractor:** Exports single `.apk` or full split-APK bundles as `.xapk` / `.apks` straight to `Download/MoShare/Extracted`.
- **Universal Package Installer:** Inspects `.apk`, `.xapk`, `.apks`, `.apkm`, and `.zip` bundles before installing — showing real app icons, split count, OBB payloads, ABI match, and `minSdk` compatibility (e.g., flagging Android 10+ apps on Android 9 devices before installation).
- **Received Hub & Storage Inspector:** Organizes files in `Download/MoShare/{Apps,Photos,Videos,Music,Files,Extracted}`, audits APK health (`Ready` / `Installed` / `Broken`), finds exact CRC32C duplicates, and breaks down internal vs. public storage down to the byte.

### 6. Material 3 Expressive Craft & Native Arabic RTL
- Custom **Pine & Terracotta** light and botanical obsidian dark color tokens with WCAG AA contrast, `48dp` interactive touch targets, reduced-motion support, and clean zero-clutter UI copy.
- **100% Bilingual English & Arabic (RTL)** with automated unit-test parity verification across every string key and format placeholder (`values/strings.xml` ↔ `values-ar/strings.xml`).

---

## Transport Modes & Verified Benchmarks

Real-world hardware benchmarks measured live on **Direct 5 GHz Wi-Fi 6 (Zero Router)** transferring **`2.01 GB` (16 items) in `30s`** (`67.8 MB/s` avg, `95.0 MB/s` peak, Auto-Optimized 4 streams • 256 KB buffer):

| Transport Mode | Router Needed? | Measured / Typical Speed | Best For |
| :--- | :---: | :--- | :--- |
| **USB-C Direct (Tethering / RNDIS)** | No | **~40–90+ MB/s** | Wired bulk Phone Clone (100+ GB) |
| **5 GHz Personal Hotspot** | No | **~35–80+ MB/s** | Maximum wireless 80 MHz channel |
| **5 GHz Direct Turbo (Wi-Fi 6 • 4 Streams)** | No | **Live: `95.0 MB/s` peak / `67.8 MB/s` avg** (`2.01 GB` in `30s`) | Fastest automatic zero-router link |
| **Wi-Fi Aware (NAN 5 GHz)** | No | **~25–60 MB/s** | Direct 5 GHz while keeping internet active |
| **Same Wi-Fi (5 GHz Router, TLS 1.3)** | Yes | **~25–55 MB/s** *(4–10 MB/s on 2.4 GHz)* | Trusted router transfers & Quick Share |
| **PC & iPhone Web Share (HTTP)** | Optional | **~20–50 MB/s** *(on 5 GHz)* | Cross-platform browser sharing (no app) |
| **Direct `LocalOnlyHotspot` (OEM 2.4 GHz)** | No | **Live: `11.3 MB/s` peak / `3.3 MB/s` avg** | Router-free fallback when Wi-Fi is OFF |

---

## System Architecture

```mermaid
flowchart LR
    subgraph Discovery["Unified Discovery & Pairing"]
        QR["QR + 6-Digit PIN"]
        BLE["BLE GATT OOB"]
        NAN["Wi-Fi Aware 5G"]
        MDNS["LAN mDNS"]
        QS["Quick Share mDNS"]
    end

    subgraph Control["Pinned Control Plane"]
        TLS["TLS 1.3 Socket\nCert-Pinned + Token/PIN"]
        PROF["AdaptiveDeviceProfiler\nStreams • Buffers • Mode"]
        CKPT["SQLite CheckpointStore\nResume + Partial Retry"]
    end

    subgraph Data["High-Speed Data Planes"]
        ZC["Zero-Copy Turbo TCP\nsendfile (Private Direct)"]
        TLSD["Multi-Stream TLS 1.3\n(Shared Router Wi-Fi)"]
        WEB["WebShareServer\nChunked Resumable HTTP"]
        QSE["QuickShareEngine\nUKEY2 + D2D Encrypted"]
    end

    subgraph Storage["Storage, Integrity & Packages"]
        CRC["CRC32C Verifier\nMandatory on APKs"]
        PUB["Download/MoShare/\nApps • Media • Files"]
        PKG["Universal Installer\n& APK/XAPK Extractor"]
    end

    QR & BLE & NAN & MDNS --> TLS
    QS --> QSE
    TLS --> PROF
    TLS --> CKPT
    PROF --> ZC
    PROF --> TLSD
    ZC & TLSD --> CRC --> PUB --> PKG
    WEB & QSE --> PUB
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Language & Build** | Kotlin `2.3.20` • Android Gradle Plugin `9.0.1` • Gradle Version Catalogs • R8 Minification |
| **UI & Design System** | Jetpack Compose (`BOM 2025.05.00`) • Material 3 • Custom Pine & Terracotta Tonal Tokens |
| **Concurrency & Serialization** | Kotlinx Coroutines `1.10.2` • Kotlinx Serialization JSON `1.8.1` |
| **Networking & Discovery** | `WifiP2pManager` • `WifiManager.LocalOnlyHotspot` • `WifiAwareManager` • BLE GATT • NSD mDNS • Java NIO `FileChannel` |
| **Security & Crypto** | TLS 1.3 (`SSLSocket`) • BouncyCastle `1.80` • UKEY2 / D2D • SHA-256 Pinning • Slicing-by-8 CRC32C |
| **Camera & QR** | CameraX `1.4.2` • ZXing Core `3.5.3` |
| **Privileged Edition (Optional)** | Shizuku API & Provider `13.1.5` (`shizuku` flavor only — zero footprint in `standard`) |
| **Verification** | JUnit 4 • Coroutines Test • `118` Standard + `123` Shizuku unit tests (`241` passing) • Automated DEX Bank-Safe audit |

---

## Download & Installation

Pre-built signed APKs with SHA-256 checksums are published on **[MoShare Releases](https://github.com/Mohamedredaaa/moshare-releases/releases/latest)**:

- **[`MoShare-v2.0.3-standard.apk`](https://github.com/Mohamedredaaa/moshare-releases/releases/latest)** — Recommended for daily use (100% Bank-Safe, zero Shizuku dependencies).
- **[`MoShare-v2.0.3-shizuku.apk`](https://github.com/Mohamedredaaa/moshare-releases/releases/latest)** — For power users running Shizuku who want silent batch split-APK installs and `/Android/data` + OBB restore.

In-app OTA updates automatically check `Mohamedredaaa/moshare-releases` and verify the downloaded APK against `SHA256SUMS.txt` before prompting to install.

---

## Verify Signed APK Integrity

Every release is signed with the official certificate `CN=MoShare, OU=Mobile, O=MoShare, L=Cairo, C=EG` and accompanied by `SHA256SUMS.txt`:

```powershell
# Verify SHA-256 matches SHA256SUMS.txt from the release
Get-FileHash .\MoShare-v2.0.3-standard.apk -Algorithm SHA256
```

---

Built by **Mohamed Reda** ([@Mohamedredaaa](https://github.com/Mohamedredaaa)).
