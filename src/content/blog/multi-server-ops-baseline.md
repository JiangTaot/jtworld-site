---
title: "多台 Linux 云服务器的轻量巡检与 SSH 安全基线"
description: "如何用极简的 SSH 公钥体系和 PowerShell 批量只读巡检脚本，低成本管理多台 Ubuntu 云主机。"
pubDate: 2026-12-10
tags: ["Linux", "运维", "安全"]
readingTime: "5 分钟"
---

手里同时维护腾讯云、阿里云和海外节点几台 Linux 服务器后，靠记忆去一台台登录排查既容易漏项，也容易留下安全隐患。我用一套极简但严谨的基线把它们管了起来。

## 1. SSH 安全收紧

所有生产节点统一配置本地 `~/.ssh/config` 别名免密登录，并在服务器端通过 `/etc/ssh/sshd_config.d/01-disable-password-auth.conf` 彻底关闭密码认证：

```conf
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
```

修改后务必先执行 `sudo sshd -t` 检查语法，重载后再新开一个终端验证公钥登录与密码拒绝，避免把自己锁在门外。

## 2. 一键 9 项只读巡检

我写了一个本地批处理巡检脚本，每次运行会对所有节点依次采集：

- SSH 连通性（`BatchMode=yes` 8 秒超时）
- 系统负载（1m / 5m / 15m）与运行时长
- 内存 / Swap 占用与根分区磁盘余量
- 网卡累计流量（RX / TX）
- 核心 `systemd` 服务状态与异常单元
- `ss -tulpn` 监听端口快照
- Docker 容器健康度

所有结果自动归档为带时间戳的日志文件，几秒钟就能对多台机器的健康状况心中有数。
