# What changed? · 文件哪里变了？

[Try five examples](https://weiwwwwww.github.io/weiwwwwww/#en/cuts) · [中文互动示例](https://weiwwwwww.github.io/weiwwwwww/#zh/cuts)

A shot appears twice in a new cut. An Excel return changes the last three digits of a parcel ID. An equal file count hides a missing video. Try each case with sample data.

新版剪辑里，同一个镜头出现了两次。旧版第 28.250 秒的批注，应该放在哪里？点图切换时间点，看看它被移到了哪里。

[![Trace a note from 28.250 seconds to 14.250 and 43.250 in a new cut](assets/examples.png)](https://weiwwwwww.github.io/weiwwwwww/#en/cuts)

Four tools run offline as a single HTML file each. Hunkleft uses Node.js to compare local Git branches.

四款工具下载单个 HTML 文件即可离线用。Git 分支核对在本机运行，需要 Node.js。

### [CueRebase](https://github.com/weiwwwwww/cuerebase) · 剪辑改版后对齐批注与字幕

旧版 28.250 秒的镜头，在新版里出现了两次。沿着金线找到两处，选出需要保留批注的那一次。

Move review notes, SRT and WebVTT between cuts. Check repeated shots and find the four seconds of fresh footage in the sample.

[Trace a note](https://weiwwwwww.github.io/cuerebase/) · [中文示例](https://weiwwwwww.github.io/cuerebase/#zh) · [离线版](https://github.com/weiwwwwww/cuerebase/releases/download/v1.0.0/cuerebase.html) · [中文说明](https://github.com/weiwwwwww/cuerebase/blob/main/README.zh-CN.md)

### [Hunkleft](https://github.com/weiwwwwww/hunkleft) · Git 分支逐段核对

同一文件改了两处，上游只采纳了一处？点开报告里的 `src/reader.ts`，看看第 23 行为什么还要处理。

See which edits survived a partial squash or cherry-pick. Compare committed snapshots and open a local report with matching line numbers.

[Try the branch example](https://weiwwwwww.github.io/hunkleft/) · [中文示例](https://weiwwwwww.github.io/hunkleft/#zh) · [下载命令行工具](https://github.com/weiwwwwww/hunkleft/releases/latest/download/hunkleft.mjs) · [中文说明](https://github.com/weiwwwwww/hunkleft/blob/main/README.zh-CN.md)

### [ZipName Lab](https://github.com/weiwwwwww/zip-name-lab) · ZIP 文件名修复

一个 ZIP 里中文、日文各用一种编码？先逐项选，再筛出一批一起改，选错可以撤销。

Compare filename decodings side by side. Fix a filtered group, keep individual picks and save a UTF-8 copy without recompressing the contents.

[Try a mixed ZIP](https://weiwwwwww.github.io/zip-name-lab/) · [72 个文件的例子](https://github.com/weiwwwwww/zip-name-lab/blob/main/checklist.zh-CN.md) · [离线版](https://github.com/weiwwwwww/zip-name-lab/releases/latest/download/zip-name-lab.html) · [中文说明](https://github.com/weiwwwwww/zip-name-lab/blob/main/README.zh-CN.md)

### [ID Sheet](https://github.com/weiwwwwww/id-sheet) · 长编号保真

寄出时是 `000421`，回传后只剩 `421`？按记录号匹配原表与回传表，直接看高亮标出的差异。

Keep IDs intact on the way into Excel. Match returned XLSX or CSV rows by key and download a review with the original row numbers.

[Compare parcel IDs](https://weiwwwwww.github.io/id-sheet/#en/compare) · [中文示例](https://weiwwwwww.github.io/id-sheet/#zh/compare) · [离线版](https://github.com/weiwwwwww/id-sheet/releases/latest/download/id-sheet.html) · [中文说明](https://github.com/weiwwwwww/id-sheet/blob/main/README.zh-CN.md)

### [Photo Transfer Check](https://github.com/weiwwwwww/photo-transfer-check) · 相册迁移核对

两个文件夹各有 5 个文件，为什么备份里还是少了一段视频？[看四处差异](https://weiwwwwww.github.io/photo-transfer-check/#sample)

Find photos after a rename or move. If the drives are on separate computers, save one inventory on each and compare the two later.

[Find by content](https://weiwwwwww.github.io/photo-transfer-check/#content) · [打开工具](https://weiwwwwww.github.io/photo-transfer-check/) · [离线版](https://github.com/weiwwwwww/photo-transfer-check/releases/download/web-v1.1.0/photo-check.html) · [中文说明](https://github.com/weiwwwwww/photo-transfer-check#已经整理过照片)

---

Found a case that needs a closer look? A tiny, fictional example in the relevant repository's Issues is enough. 请用虚构样例反馈，保护真实文件和个人信息。
