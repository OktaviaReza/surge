# surge

个人使用的 Surge 模块集合（iOS / macOS）。模块是对主配置的补丁，可单独开启或关闭，不改动主配置里的节点与策略组。

## 安装

在 Surge 中打开「模块 → 安装新模块…」，粘贴对应文件的 raw 链接：

```
https://raw.githubusercontent.com/OktaviaReza/surge/master/Module/FanQieNovel.sgmodule
https://raw.githubusercontent.com/OktaviaReza/surge/master/Module/Script.fixed.sgmodule
https://raw.githubusercontent.com/OktaviaReza/surge/master/Module/Script.sgmodule
https://raw.githubusercontent.com/OktaviaReza/surge/master/Module/vvebo.sgmodule
```

也可以把 `.sgmodule` 下载到配置文件目录，作为本地模块启用。

> 注意：含 `[Rule]` 的模块，其规则会被插入到主配置规则列表的**最顶部**，优先级高于主配置里的所有规则（包括 RULE-SET 与 FINAL）。不要一次启用太多功能重叠的模块，否则规则会互相抢匹配。

## 模块清单

| 文件 | 作用 | 需要 MITM | 说明 |
| --- | --- | --- | --- |
| [`FanQieNovel.sgmodule`](Module/FanQieNovel.sgmodule) | 番茄小说去广告（域名级拦截） | 不需要 | 79 条规则，显式保护阅读 / 书架 / 登录 / 同步；不解密、不改写响应体 |
| [`Script.fixed.sgmodule`](Module/Script.fixed.sgmodule) | BoxJs / Script Hub / Sub-Store / Vvebo 脚本合集（修正版） | 需要 | 推荐使用；含参数表 `Notify`，需 Surge Mac 5.5.0+ / iOS 5.10+ |
| [`Script.sgmodule`](Module/Script.sgmodule) | 同上，原始版本 | 需要 | 旧版，参数表缺失、正则边界与脚本命名有已知问题 |
| [`vvebo.sgmodule`](Module/vvebo.sgmodule) | 仅 Vvebo（微博 `api.weibo.cn`）脚本 | 需要 | 只要微博功能时用这个，避免加载整套脚本 |

### 该选哪个

- **脚本类三选一，同时只启用一个**：`Script.fixed.sgmodule`（推荐）、`Script.sgmodule`（旧版）、`vvebo.sgmodule`（仅微博）功能重叠。fixed 版补全了 `#!arguments` 声明、收紧了 pattern 边界、统一了 `requires-body` / `max-size` / `timeout`、把脚本名改成唯一 ASCII 名，并清理了 MITM 列表里的多余项。
- `FanQieNovel.sgmodule` 与脚本类互不依赖，可单独启用，也可一起启用。它会把字节系核心根域整体放行，若你还订阅了别的通用去广告规则集，留意规则顺序。

## 需要 MITM 的模块

`Script.fixed.sgmodule` / `Script.sgmodule` / `vvebo.sgmodule` 依赖 HTTPS 解密：

1. 用 Surge 的证书生成器生成 CA（Surge iOS 在「配置编辑器」，Mac 在 Dashboard）。模块本身**不能**代设 CA 证书。
2. 安装描述文件后，iOS 还需到「设置 → 通用 → 关于本机 → 证书信任设置」对该根证书开启完全信任；Mac 在钥匙串中设为信任。
3. 打开 Surge 的 HTTPS 解密主开关（`[MITM]` 段没有 `enable` 键，主开关在 UI 上）。
4. iOS 系统大版本升级后信任可能失效，脚本突然不生效时先检查这一步。

这几个模块通过 `%INSERT%` / `%APPEND%` 修改 `[MITM] hostname`，不会替换主配置里的 CA。

## FanQieNovel 模块说明

- **拦截**：广告计费 `ads*.zijieapi.com`、广告位调度 `tnc*`、广告图片签名 `-ad-sign`、激励视频 `-reading-ad`、穿山甲 SDK 及轮换备用域、第三方广告联盟。
- **保守设计**：不使用 `DOMAIN-KEYWORD` 宽泛规则；核心根域（`fqnovel.com`、`snssdk.com`、`byteimg.com`、`zijieapi.com` 等）整体 `DIRECT` 放行；不伪造 VIP / 会员权益，不触碰登录、支付、账号接口。
- **能力边界**：与正片共用 CDN 的章节内广告、以及 App 本地已缓存的广告，域名级规则拦不住。启用后建议强制停止 App 并清缓存；App 大版本升级后广告域名会轮换，按 Surge 日志补精确域名即可，不必开启 MITM。
- 分组、策略选择、按版本调整项与 MITM 进阶模板，见文件内注释。

## 目录结构

```
Module/
├── FanQieNovel.sgmodule
├── Script.fixed.sgmodule
├── Script.sgmodule
└── vvebo.sgmodule
```

## 备注

仅供个人学习与自家设备使用，请遵守各 App 用户协议。脚本类模块引用的远程 JS 指向上游仓库的 `main` / `master` / `latest`，如需长期稳定建议自行锁定 commit 或改用 CDN。

最后整理：2026-12-04
