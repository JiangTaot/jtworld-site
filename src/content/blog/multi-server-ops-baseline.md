---
title: "多台 Linux 云服务器的轻量巡检与 SSH 安全基线"
description: "不装 Agent、不搭重型监控栈，用极简的 SSH 公钥体系和 80 行 PowerShell 批量只读巡检脚本，低成本管好多台 Ubuntu 云主机。"
pubDate: 2026-12-10
tags: ["Linux", "运维", "安全"]
readingTime: "7 分钟"
---

手里同时维护分散在不同云厂商的几台 Linux 主机后，运维很快就会遇到一个尴尬的「中间地带」：

- **纯手工登机器排查**太松散——记不住每台机器的 IP、密钥和跑了哪些服务，久而久之既容易漏项，也容易留下安全隐患；
- **上全套 Prometheus + Grafana + Ansible** 又太重——对于 3~5 台个人或小团队云主机，维护监控平台本身消耗的内存和精力，甚至超过了业务服务。

折腾了一圈之后，我把多机管理收敛成了一套**零 Agent、纯 SSH、默认只读**的轻量基线：服务器端统一收紧 SSH 安全配置，本地用一个 80 行的 PowerShell 脚本一键完成多节点 9 项巡检并自动归档日志。

## 设计原则：零 Agent、纯 SSH、全只读

这套方案刻意坚持三个边界：

1. **不在远端安装额外监控 Agent**：直接复用系统自带的 OpenSSH 和 Linux 基础命令（`uptime`、`free`、`df`、`systemctl`、`ss`），零常驻资源开销。
2. **连接配置收敛到本地**：所有节点的地址、用户与私钥统一维护在 `~/.ssh/config` 中，日常操作只认别名，不再满世界找 IP 和密码。
3. **巡检默认 100% 只读**：所有采集命令只读不写，随时随地放心跑，不会对线上服务造成任何副作用；结果自动写入带时间戳的本地日志，方便事后对比。

## 第一步：SSH 安全基线与免密体系

多机管理的前提是「连接既安全又顺手」。把密码登录关掉、全部切到公钥认证，是性价比最高的一道防线。

### 1. 本地 `~/.ssh/config` 别名收敛

优先使用 `ed25519` 算法生成密钥对，在本地 `~/.ssh/config` 中为每台主机定义简洁的别名：

```sshconfig
Host cloud-a
  HostName 203.0.113.10
  User ubuntu
  IdentityFile ~/.ssh/id_ed25519_cloud_a
  IdentitiesOnly yes
  ServerAliveInterval 60
  ServerAliveCountMax 3

Host cloud-b
  HostName 203.0.113.20
  User ubuntu
  IdentityFile ~/.ssh/id_ed25519_cloud_b
  IdentitiesOnly yes
  ServerAliveInterval 60
  ServerAliveCountMax 3
```

其中 `IdentitiesOnly yes` 很关键：当本地有多把私钥时，它可以防止 SSH 客户端逐个试错触发服务端的 `Too many authentication failures`。

### 2. 服务器端彻底关闭密码认证

不建议直接修改主配置文件 `/etc/ssh/sshd_config`（系统升级时容易产生配置合并冲突），更推荐在 `/etc/ssh/sshd_config.d/` 下新建独立片段，例如 `01-disable-password-auth.conf`：

```conf
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
PermitRootLogin prohibit-password
```

> 注意部分云厂商镜像会在 `/etc/ssh/sshd_config.d/50-cloud-init.conf` 中显式开启 `PasswordAuthentication yes`。OpenSSH 采用「**先匹配生效**」原则，因此把自定义文件命名为 `01-` 开头可以确保优先级高于默认片段，必要时也可直接检查并清理云厂商的覆盖项。

### 3. 「防自锁」四步变更流程

改 SSH 配置最怕手滑把自己锁在服务器外面，每次变更我都严格按这四步走：

1. **保留当前已登录的终端窗口不要关**，作为兜底逃生通道；
2. 执行 `sudo sshd -t` 检查配置语法，确认无任何报错；
3. 执行 `sudo systemctl reload ssh`（或 `sshd`）平滑重载配置；
4. **新开一个终端**做双向验证：既要确认公钥登录正常，也要用 `ssh -o PubkeyAuthentication=no -o PreferredAuthentications=password cloud-a` 确认密码登录已被直接拒绝。

## 第二步：一键 9 项只读巡检脚本

SSH 通道打通后，日常巡检就可以完全自动化了。由于我的主力开发机是 Windows，直接用系统自带的 PowerShell 写了一个约 80 行的 `inspect.ps1`，无需安装 Python 第三方库或 WSL。

### 9 项巡检指标与采集方式

每次运行脚本，会依次对所有目标节点采集以下 9 项核心快照：

| 序号 | 巡检项 | 采集方式 | 关注重点 |
| --- | --- | --- | --- |
| 1 | **SSH 连通性** | `BatchMode=yes` + `ConnectTimeout=8` | 节点是否在线、密钥认证是否正常 |
| 2 | **主机与系统版本** | `hostname` + `/etc/os-release` | 核对目标主机身份与发行版 |
| 3 | **负载与运行时长** | `uptime -p` + `/proc/loadavg` | 1m / 5m / 15m 负载是否异常飙升、有无意外重启 |
| 4 | **内存与 Swap** | `free -h` | 可用内存余量、是否频繁触发 Swap 抖动 |
| 5 | **根分区磁盘** | `df -h /` | 日志或镜像堆积导致的磁盘告警 |
| 6 | **网卡累计流量** | 解析 `/proc/net/dev` | 开机以来 RX / TX 累计流量（GiB），排查异常跑流量 |
| 7 | **核心服务状态** | `systemctl is-active` | `ssh`、`nginx`、`docker`、`fail2ban` 等关键服务是否存活 |
| 8 | **异常系统单元** | `systemctl --failed` | 捕获静默崩溃的后台 unit 或定时任务 |
| 9 | **端口与容器快照** | `ss -tulpn` + `docker ps` | 核对公网监听端口有无异常暴露、容器是否健康 |

### 跨平台脚本与四个避坑细节

核心执行逻辑非常干净（以下是脱敏后的精简骨架）：

```powershell
param(
    [string[]]$Hosts = @("cloud-a", "cloud-b", "edge-c"),
    [string]$Command = ""
)

$defaultCmd = @'
echo "Host: $(hostname) | OS: $(grep -m1 PRETTY_NAME /etc/os-release | cut -d= -f2 | tr -d '"')"
echo "Uptime: $(uptime -p) | Load: $(cut -d' ' -f1-3 /proc/loadavg)"
echo "--- Memory ---"
free -h | sed -n '1,3p'
echo "--- Disk (/) ---"
df -h / | sed -n '1,2p'
echo "--- Network Traffic (Since Boot) ---"
awk -F'[: ]+' '$2 ~ /^(eth|ens|enp|eno)[0-9]/ {rx=$3/1073741824; tx=$11/1073741824; printf "%-8s RX: %.2f GiB | TX: %.2f GiB | Total: %.2f GiB\n", $2, rx, tx, rx+tx}' /proc/net/dev
echo "--- Services ---"
for svc in ssh nginx docker fail2ban; do
  if systemctl list-unit-files "${svc}.service" --no-legend 2>/dev/null | grep -q "${svc}.service"; then
    printf "%-16s %s\n" "${svc}" "$(systemctl is-active "${svc}.service" 2>/dev/null || true)"
  fi
done
failed_cnt=$(systemctl --failed --no-legend --plain 2>/dev/null | wc -l)
if [ "$failed_cnt" -gt 0 ]; then
  echo "[WARN] Failed units:"
  systemctl --failed --no-legend --plain 2>/dev/null
fi
echo "--- Listening Ports ---"
(ss -tulpn 2>/dev/null || netstat -tulpn 2>/dev/null) | awk 'NR==1 || /LISTEN|UNCONN/ && !/127\.0\.0\.5[34]/' | head -n 20
if command -v docker >/dev/null 2>&1; then
  echo "--- Docker ---"
  docker ps --format "table {{.Names}}\t{{.Status}}" 2>/dev/null
fi
'@

$remoteCmd = if ([string]::IsNullOrWhiteSpace($Command)) { $defaultCmd } else { $Command }

foreach ($h in $Hosts) {
    $out = $remoteCmd | ssh -T -o BatchMode=yes -o ConnectTimeout=8 $h "tr -d '\r' | bash -s" 2>&1
    # 输出到控制台并追加到带时间戳的 UTF-8 日志文件...
}
```

实际用下来，有四个不起眼但非常实用的细节：

1. **`BatchMode=yes` + `ConnectTimeout=8`**：一旦某台机器网络抖动或密钥配置失效，8 秒内直接报错跳过，绝不弹出密码提示把整批脚本卡死。
2. **`tr -d '\r' | bash -s`**：Windows 下 PowerShell 的多行字符串默认带 `\r\n`（CRLF），直接通过标准输入喂给 Linux 的 `bash -s` 很容易触发语法报错。在远端管道前加一句 `tr -d '\r'`，彻底消灭跨平台换行符陷阱。
3. **过滤本地 DNS stub 噪音**：`ss -tulpn` 输出中通过 `!/127\.0\.0\.5[34]/` 过滤掉 `systemd-resolved` 的本地监听项，让真正需要关注的业务端口和公网监听一目了然。
4. **无 BOM UTF-8 归档**：脚本使用 `[System.Text.UTF8Encoding]::new($false)` 将每次巡检结果保存到 `logs/inspect-YYYYMMDD-HHmmss.log`，既方便终端彩色实时查看，也方便后续对比流量变化或定位故障时间点。

## 日常用法与安全边界

这套脚本支持三种常见调用方式，几乎覆盖了 90% 的日常排查场景：

```powershell
# 1. 全量巡检所有主机并归档日志
.\inspect.ps1

# 2. 只抽检指定几台节点
.\inspect.ps1 -Hosts @("cloud-a", "cloud-b")

# 3. 批量执行一条临时只读排查命令
.\inspect.ps1 -Command "uptime; df -h /; free -h"
```

在享受便利的同时，也有几条运维底线需要守住：

- **密钥与日志不入库**：本地运维目录的 `.gitignore` 必须明确排除 `*.pem`、`*.key` 与 `logs/`，防止私钥或内网拓扑信息意外推送到远程仓库；
- **配合基础防爆破**：即便已关闭密码登录，也建议在公网主机保留 `fail2ban` 或云厂商安全组白名单，减少无效扫描日志刷爆磁盘；
- **写操作先单机验证**：如果偶尔需要借助 `-Command` 批量执行变更操作，务必先用 `-Hosts @("test-node")` 单机验证，确认无误再扩到全部节点。

## 小结

对于个人开发者维护的几台云主机而言，好的运维基线不是堆砌复杂的监控大屏，而是把**高频动作做成肌肉记忆**：

- 用 `~/.ssh/config` + 禁用密码登录守住安全底线；
- 用一份 80 行的只读巡检脚本，把「一台台登录敲十条命令」压缩成「一条命令、几秒钟、全量留档」。

工具越轻，坚持执行的门槛就越低，服务器的健康状况反而越清晰可控。
