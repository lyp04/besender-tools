# Chrome 应用商店提交资料

开发者后台：<https://chrome.google.com/webstore/devconsole>

## 首次提交

1. 登录开发者后台，注册开发者账号并支付一次性注册费。
2. 点击「Add new item」，上传 `npm run build` 生成的 `besender-tools-chrome.zip`。
3. 按下面的内容填写各页。
4. 点击「Submit for review」。

扩展编号是 `ibjfochpdghcpmigdjmidneadpooblnk`，安装链接是 <https://chromewebstore.google.com/detail/ibjfochpdghcpmigdjmidneadpooblnk>，两个面板的安装说明用的就是它。

## Store listing

| 项目 | 内容 |
|---|---|
| Language | Chinese (China) |
| Category | Tools |
| Store icon | `extension/icons/128.png` |
| Screenshots | `store/screenshot-1280x800.png` |
| Small promo tile | `store/promo-440x280.png` |

Description：

```text
BESENDER 内部使用的扩展，需要公司账号。

• 在数据面板或仓库面板点击「BMS 面板」，以本人账号登录并在新窗口打开 BMS。
• 在 BMS 头像菜单中复制 Token。

扩展只在 BMS、数据面板和仓库面板的网页上运行，只处理本人的 BMS 登录信息，不发送给开发者或第三方。
```

## Privacy practices

Single purpose：

```text
Signs an employee in to the company's BMS website with their own account when they open it from the company's internal dashboard or warehouse panel, and lets them copy their own BMS token.
```

Host permission justification：

```text
The content script runs only on four URL patterns on three company sites. On dashboard.besender.lyp04.com and warehouse.besender.lyp04.com it tells the page that the extension is installed. On bms.besender.com it receives the user's own sign-in token from the panel window that opened it, writes it to the BMS sign-in cookie, and adds a "Copy Token" item to the account menu. The extension requests no other permissions.
```

- Remote code：选择「No, I am not using remote code」。
- Data usage：勾选「Authentication information」，其余不勾；下面三项声明全部勾选。
- Privacy policy URL：<https://github.com/lyp04/besender-tools/blob/main/PRIVACY.md>

## Distribution

- Visibility：Unlisted（不公开列出，知道链接的人才能安装）
- Regions：All regions

## Test instructions

```text
This extension is for employees of one company. The dashboard and the BMS website require internal accounts, so no public test account is available.

How it works: a signed-in employee clicks "BMS 面板" (BMS Panel) in the top-right corner of https://warehouse.besender.lyp04.com. The panel opens https://bms.besender.com in a new window. The extension accepts the employee's own token only from that panel window, writes it to the BMS sign-in cookie, and the BMS home page opens signed in. In BMS, the account menu has an added "复制 Token" (Copy Token) item.
```

## 更新版本

修改代码并提高 `@version`，运行 `npm test`，在后台的 Package 页上传新的安装包并提交审核。审核通过后，已安装的浏览器会自动更新。
