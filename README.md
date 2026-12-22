# besender-tools

BESENDER 内部使用的 Chrome 扩展：在数据面板或仓库面板点击「BMS 面板」，直接以本人账号登录并打开 BMS。

## 安装

适用于电脑上的 Chrome 和 Edge，每个浏览器安装一次，之后自动更新。

从 Chrome 应用商店安装：<https://chromewebstore.google.com/detail/ibjfochpdghcpmigdjmidneadpooblnk>。扩展不公开列出，只能用这个链接打开。装好后刷新数据面板或仓库面板，再点击「BMS 面板」。

## 功能

- 从数据面板、仓库面板登录并打开 BMS
- 在 BMS 头像菜单中复制 Token

扩展只在 BMS、数据面板和仓库面板的网页上运行，不申请其他权限，也不把登录信息发送给第三方。详见[隐私声明](PRIVACY.md)。

## Tampermonkey 脚本

`besender-aggregate.user.js` 与扩展是同一份代码，保留给已经安装脚本的浏览器，Tampermonkey 会自动更新它。新安装请使用扩展。两者同时存在时不会重复执行，装好扩展后可以删除脚本。

2.0.0 起不再提供 BMS 页面上的统计面板和时区换算。

## 开发

```bash
git clone https://github.com/lyp04/besender-tools.git
cd besender-tools
# 修改 besender-aggregate.user.js，并更新 @version
npm run build   # 检查语法，生成 besender-tools-chrome.zip
npm test        # 先打包，再运行测试
```

- 扩展的版本号由构建脚本从 `@version` 写入 `extension/manifest.json`。
- 增加或减少适用的网址时，脚本头部的 `@match` 和 `extension/manifest.json` 的 `matches` 要一起改。
- 安装包不提交到仓库。商店的提交资料和步骤见 [store/README.md](store/README.md)。
