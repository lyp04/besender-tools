# Besender Tools 隐私声明

更新日期：2026-12-21

Besender Tools 是 BESENDER 内部使用的浏览器扩展。它把用户在数据面板或仓库面板上的 BMS 登录交给 BMS 网页，并在 BMS 头像菜单中提供「复制 Token」。

**处理的数据**：只处理用户本人的 BMS 登录令牌。

- 用户点击「BMS 面板」时，面板网页把令牌交给新打开的 BMS 网页，扩展把它写入 `bms.besender.com` 的登录 Cookie。
- 用户点击「复制 Token」时，扩展从该 Cookie 读出令牌，写入用户的剪贴板。

**不做的事**：扩展不把令牌或其他数据发送给开发者或任何第三方，不在自己的存储中保存数据，不记录浏览历史，不含统计、广告或远程代码，也不出售数据。

**运行范围**：只在 `bms.besender.com`、`dashboard.besender.lyp04.com` 和 `warehouse.besender.lyp04.com` 上运行。

**删除数据**：在 BMS 退出登录，或清除该网站的 Cookie。扩展自己不保存数据；卸载扩展不会退出已经登录的 BMS。

**有限使用**：对用户数据的使用遵守 Chrome 应用商店用户数据政策，包括其中的有限使用要求。

**联系方式**：<https://github.com/lyp04/besender-tools/issues>

---

# Besender Tools Privacy Policy

Last updated: December 21, 2026

Besender Tools is a browser extension for internal use at BESENDER. It hands the user's BMS sign-in from the company dashboard or warehouse panel to the BMS website, and adds a "Copy Token" item to the BMS account menu.

**Data handled:** only the user's own BMS sign-in token.

- When the user clicks "BMS Panel", the panel page passes the token to the newly opened BMS page, and the extension writes it to the sign-in cookie of `bms.besender.com`.
- When the user clicks "Copy Token", the extension reads the token from that cookie and writes it to the user's clipboard.

**What it does not do:** the extension does not send the token or any other data to the developer or any third party, does not keep data in its own storage, does not record browsing history, contains no analytics, advertising or remote code, and does not sell data.

**Where it runs:** only on `bms.besender.com`, `dashboard.besender.lyp04.com` and `warehouse.besender.lyp04.com`.

**Deleting data:** sign out of BMS or clear that site's cookies. The extension keeps no data of its own; removing it does not sign the user out of BMS.

**Limited Use:** the use of user data complies with the Chrome Web Store User Data Policy, including the Limited Use requirements.

**Contact:** <https://github.com/lyp04/besender-tools/issues>
