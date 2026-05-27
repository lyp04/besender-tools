# besender-tools

BESENDER 内部使用的 Tampermonkey 用户脚本，为 BMS 页面补充统计面板和若干便捷功能。

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 浏览器扩展
2. 打开下面的链接，在 Tampermonkey 弹出的对话框中点「Install」：

   <https://raw.githubusercontent.com/lyp04/besender-tools/main/besender-aggregate.user.js>

3. 打开 BMS 的统计相关页面，右下角出现 📊 按钮即安装成功

Tampermonkey 会自动检查更新（默认每天一次）。要立即更新：Tampermonkey 控制台 → 该脚本 → 「Check for userscript updates」。

## 功能

- 翻新型号良品 / 不良品聚合统计（单日或日期区间），含等级明细与报废率
- 头程入库物料 / 机型反查
- 售后维修、工程师 RP / DOA 完成统计
- 时间按所选时区显示
- Dashboard 与 BMS 之间的登录交接，以及一键复制 Token

## 开发

```bash
git clone https://github.com/lyp04/besender-tools.git
cd besender-tools
# 修改 besender-aggregate.user.js，记得更新 @version
npm run build
npm test
```

推送到 `main` 后，已安装的浏览器会在下次检查更新时拿到新版本。
