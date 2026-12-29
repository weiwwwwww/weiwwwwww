# What changed? · 文件哪里变了？

[Six examples](https://weiwwwwww.github.io/weiwwwwww/#en/takeout) · [中文互动示例](https://weiwwwwww.github.io/weiwwwwww/#zh/takeout) · [Offline downloads](https://weiwwwwww.github.io/weiwwwwww/downloads/) · [离线工具箱](https://weiwwwwww.github.io/weiwwwwww/downloads/zh/)

| What are you checking? · 想查什么 | Try it with a sample · 用示例试一下 |
| --- | --- |
| Photo exports · 相册备份 | [Find the right ZIP · 定位分包](https://weiwwwwww.github.io/takeout-part-map/#zh) · [Compare two folders · 对比两个文件夹](https://weiwwwwww.github.io/photo-transfer-check/#sample) |
| Spreadsheets · Excel 长编号 | [Before import · 导入前查重](https://weiwwwwww.github.io/id-sheet/collision/zh/) · [After return · 回传后比对](https://weiwwwwww.github.io/id-sheet/#zh/compare) |
| Video · 剪掉一段后的字幕 | [Watch a 12-second example · 看字幕怎么跟着变](https://weiwwwwww.github.io/cuerebase/harbor/zh/) |
| ZIP filenames · 文件名修复 | [Preview Windows-safe names · 预览解压时要改的文件名](https://weiwwwwww.github.io/zip-name-lab/#zh/windows) |
| Code review · 分支核对 | [Find the missing edit · 找到没合进去的改动](https://weiwwwwww.github.io/hunkleft/#zh/commit) |

**Two files called `Beacon.png`, both 9,860 bytes.** The pictures are different. Which ZIP holds the JSON for the daytime scene?

两张照片的名字和大小都一样，一张是白天，一张是夜晚。[用三个模拟 ZIP 试一遍](https://weiwwwwww.github.io/weiwwwwww/practice/zh/)，找出各自的 JSON，再看看复制时被覆盖了哪张图。

[![Two lighthouse images with the same path and byte count, across two Google Photos export series](assets/examples.png)](https://weiwwwwww.github.io/weiwwwwww/#en/takeout)

### [Takeout Part Map](https://github.com/weiwwwwww/takeout-part-map) · 查找相册分布在哪几个 ZIP

[Try the exercise](https://weiwwwwww.github.io/weiwwwwww/practice/) or [get the offline practice pack](https://weiwwwwww.github.io/weiwwwwww/practice/beacon-pair.zip) (88 KiB). Extract just the outer ZIP and open `START.html`. Three synthetic ZIPs and two tools are included. No personal photos needed.

[打开分包查询](https://weiwwwwww.github.io/takeout-part-map/#zh) · [中文说明](https://github.com/weiwwwwww/takeout-part-map/blob/main/README.zh-CN.md) · [下载离线版](https://github.com/weiwwwwww/takeout-part-map/releases/latest/download/takeout-part-map.html)。练习包只解压一层，打开 `ZH.html` 就能断网练习。

### More offline tools · 其他离线工具

[Download the four-tool pack](https://weiwwwwww.github.io/weiwwwwww/downloads/four-file-tools-2026-12.zip) (117 kB). Extract the folder and open `START.html`. The included examples work offline.

表格、文件名、照片核对和字幕工具另有四合一包，解压后打开 `ZH.html`，可以断网试用。[核对下载文件](https://weiwwwwww.github.io/weiwwwwww/downloads/zh/#check)。Git 工具 Hunkleft 另行下载，需要 Node.js 20+ 和 Git 2.45+。

### [CueRebase](https://github.com/weiwwwwww/cuerebase) · 剪辑改版后对齐批注与字幕

[用 12 秒港口短片试一遍](https://weiwwwwww.github.io/cuerebase/harbor/zh/)。剪掉中间 3 秒后，最后一句字幕从第 9 秒移到第 6 秒。切换成片上的新旧字幕，在同一帧看差别。

[Compare captions on the same frame](https://weiwwwwww.github.io/cuerebase/harbor/). Drop in a LosslessCut project and an SRT or VTT file to sync your own cut. You can also [trace one review note to two shots](https://weiwwwwww.github.io/cuerebase/#en).

[Sync subtitles](https://weiwwwwww.github.io/cuerebase/#en/srt) · [同步一份字幕](https://weiwwwwww.github.io/cuerebase/#zh/srt) · [离线版](https://github.com/weiwwwwww/cuerebase/releases/latest/download/cuerebase.html) · [中文说明](https://github.com/weiwwwwww/cuerebase/blob/main/README.zh-CN.md)

### [Hunkleft](https://github.com/weiwwwwww/hunkleft) · Git 分支逐段核对

同一文件改了两处，上游只采纳了一处？在整个分支和最后一次提交之间切换，点开 `src/reader.ts` 找到剩下的一处。

Check a backport after a squash or cherry-pick. Switch between the branch and a single commit, then open a file to inspect each change.

[Check a commit](https://weiwwwwww.github.io/hunkleft/#en/commit) · [核对单次提交](https://weiwwwwww.github.io/hunkleft/#zh/commit) · [下载命令行工具](https://github.com/weiwwwwww/hunkleft/releases/latest/download/hunkleft.mjs) · [中文说明](https://github.com/weiwwwwww/hunkleft/blob/main/README.zh-CN.md)

### [ZipName Lab](https://github.com/weiwwwwww/zip-name-lab) · ZIP 文件名修复

[Windows 拒绝解压带冒号的文件名？](https://weiwwwwww.github.io/zip-name-lab/#zh/windows) 预览里 `15:40.txt` 会变成 `15-40 (2).txt`，已有的 `15-40.txt` 保留原名。

[Preview Windows filename fixes](https://weiwwwwww.github.io/zip-name-lab/#en/windows), choose the encoding for each group and save a UTF-8 copy without recompressing the contents.

[Try a mixed ZIP](https://weiwwwwww.github.io/zip-name-lab/) · [72 个文件的例子](https://github.com/weiwwwwww/zip-name-lab/blob/main/checklist.zh-CN.md) · [离线版](https://github.com/weiwwwwww/zip-name-lab/releases/latest/download/zip-name-lab.html) · [中文说明](https://github.com/weiwwwwww/zip-name-lab/blob/main/README.zh-CN.md)

### [ID Sheet](https://github.com/weiwwwwww/id-sheet) · 长编号保真

还没导入 Excel？[用 7 行示例试试](https://weiwwwwww.github.io/id-sheet/collision/zh/)。`000421` 和 `421` 原本不同，按数字导入后可能变成同一个编号。请人核对时可导出不含编号的行号表。自己留存时，确认后可把整列原值按文本存成 Excel。

[Check a column before opening it in Excel](https://weiwwwwww.github.io/id-sheet/collision/). Spot IDs that could collapse into the same number. Share an ID-free row report or save the original column as text in Excel. Match returned rows by key even after a sort.

[Compare parcel IDs](https://weiwwwwww.github.io/id-sheet/#en/compare) · [中文示例](https://weiwwwwww.github.io/id-sheet/#zh/compare) · [单列检查离线版](https://github.com/weiwwwwww/id-sheet/releases/latest/download/id-check-zh.html) · [整表离线版](https://github.com/weiwwwwww/id-sheet/releases/latest/download/id-sheet.html) · [中文说明](https://github.com/weiwwwwww/id-sheet/blob/main/README.zh-CN.md)

### [Photo Transfer Check](https://github.com/weiwwwwww/photo-transfer-check) · 相册迁移核对

两个文件夹各有 5 个文件，为什么备份里还是少了一段视频？[看四处差异](https://weiwwwwww.github.io/photo-transfer-check/#sample)

Find photos after a rename or move. If the drives are on separate computers, save one inventory on each and compare the two later.

[Find by content](https://weiwwwwww.github.io/photo-transfer-check/#content) · [打开工具](https://weiwwwwww.github.io/photo-transfer-check/) · [离线版](https://github.com/weiwwwwww/photo-transfer-check/releases/download/web-v1.1.0/photo-check.html) · [中文说明](https://github.com/weiwwwwww/photo-transfer-check#已经整理过照片)

### Merged contributions · 已合入的开源贡献

- [Tencent TDesign React · Pagination #4584](https://github.com/Tencent/tdesign-react/pull/4584) — Avoid duplicate change events when a page jump resolves to the current page. 快速跳转仍在当前页时，恢复页码并避免重复触发回调。
- [A02 Boot Scaffold · Batch validation](https://github.com/xw19980224/a02-boot-scaffold/commit/2802b43c28379db623639bdb34c7416e97710d2f) — Validate collection elements and map keys and values in batch requests. 在批量请求中校验集合元素及映射的键和值。

---

Found a case that needs a closer look? A tiny, fictional example in the relevant repository's Issues is enough. 请用虚构样例反馈，保护真实文件和个人信息。
