---
title: "Hapi 远程共享"
sidebar_label: "Hapi 远程共享"
---

# Hapi 远程共享

> 远程共享 Agent 会话 | 最后更新：2026-02-02

---

## 概述

**Hapi 远程共享** 允许你将本地的 Agent 会话通过 Web 或 Telegram 进行远程共享。这意味着你可以在手机或其他设备上监控和控制你的 Agent，或者与同事分享当前的调试会话。

---

## 核心功能

### 1. Web 访问
通过浏览器访问本地运行的 Agent 会话。

- **实时日志**：查看 Agent 的输出流。
- **交互控制**：发送指令给 Agent。
- **Web App**：提供移动端友好的界面。

### 2. Telegram 集成
通过 Telegram Bot 与你的 Agent 互动。

- **消息推送**：Agent 的输出会推送到 Telegram 聊天。
- **远程控制**：在 Telegram 中回复消息即可发送指令。
- **Mini App**：在 Telegram 内直接打开 Web 界面。

### 3. 公网访问 (Cloudflared)
无需复杂的网络配置，通过 Cloudflare Tunnel 将本地服务安全地暴露到公网。

- **快速隧道**：一键生成临时的公网 URL。
- **认证隧道**：使用你自己的 Cloudflare 账户和域名。

---

## 快速开始

### 启用 Hapi 服务

1. 打开 **设置 (Settings)** -> **Hapi**。
2. 开启 **启动 Hapi 服务 (Start Hapi Service)** 开关。
3. 服务启动后，你可以在本地浏览器访问 `http://localhost:3006` (默认端口)。

> **提示**：如果系统未安装 `hapi`，灵枢会自动使用 `npx` 运行，但这可能会稍慢。建议全局安装：`npm install -g @twsxtd/hapi`。

### 开启公网访问

为了在局域网外访问，你需要开启 Cloudflared 隧道：

1. 在 Hapi 设置页面的 **公网访问 (Public Access)** 区域。
2. 如果未安装 Cloudflared，点击 **安装 (Install)** 按钮。
3. 开启开关。
4. 稍等片刻，你将获得一个公网 URL (例如 `https://random-name.trycloudflare.com`)。

---

## 配置详解

### 基础配置

- **服务器端口 (Server Port)**: 本地 Hapi 服务监听的端口，默认为 `3006`。
- **访问令牌 (Access Token)**: 用于保护接口安全的 Token。建议生成一个随机 Token，以免被未授权访问。

### Telegram 配置 (可选)

如果你想通过 Telegram 控制 Agent：

1. 在 Telegram 中找 [@BotFather](https://t.me/BotFather) 创建一个新的 Bot，获取 **Token**。
2. 获取你的 Telegram **Chat ID** (可以找 [@userinfobot](https://t.me/userinfobot))。
3. 在灵枢设置中填写：
    - **Telegram Bot Token**: 刚才获取的 Token。
    - **Allowed Chat IDs**: 你的 Chat ID (多个 ID 用逗号分隔)。
    - **Public URL**: Cloudflared 生成的公网 URL (用于 Mini App 跳转)。

### Cloudflared 配置

- **模式 (Mode)**:
    - **Quick Tunnel**: 快速模式，无需账户，URL 随机且并在重启后变化。
    - **Auth Tunnel**: 认证模式，使用你的 Cloudflare Tunnel Token，支持固定域名。
- **HTTP/2**: 在某些网络环境（如防火墙限制 QUIC 协议）下，开启此选项可能提高连接稳定性。

---

## 安全建议

1. **设置强 Token**：始终设置复杂的 `cliApiToken`，防止未授权访问。
2. **限制 Chat ID**：务必配置 `Allowed Chat IDs`，只允许你信任的 Telegram 账号与 Bot 交互。
3. **不用时关闭**：如果不需要远程访问，建议关闭 Cloudflared 隧道或整个 Hapi 服务。

---

## Happy 集成

**Happy** 是一个增强的 Agent 运行环境。

- 如果你安装了 [Happy](https://github.com/slopus/happy) (`npm install -g happy-sc`), 灵枢可以识别并允许你通过 Happy 运行 Agent。
- 在设置中开启 **Enable Happy Agent** 即可。

---

## 常见问题

**Q: 启动 Cloudflared 失败？**
A: 请检查网络连接。国内用户可能需要配置系统代理。

**Q: Telegram Bot 不响应？**
A: 检查 Bot Token 是否正确，以及你的 Chat ID 是否在允许列表中。确保 `Public URL` 已正确配置且可从公网访问。

---

## 相关文档

- [Agent协作](./agent-collaboration)
- [设置系统](./settings-system)
