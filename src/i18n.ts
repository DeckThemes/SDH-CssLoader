export type Locale = "en" | "zh-TW";

export const en = {
  // Common
  "common.all": "All",
  "common.back": "Back",
  "common.close": "Close",
  "common.create": "Create",
  "common.delete": "Delete",
  "common.goBack": "Go Back",
  "common.loading": "Loading",
  "common.loadingDots": "Loading...",
  "common.refresh": "Refresh",
  "common.update": "Update",

  // QAM Tab
  "qam.themesTitle": "Themes",
  "qam.initFailed":
    "CssLoader failed to initialize, try reloading, and if that doesn't work, try restarting your deck.",
  "qam.noThemesInstalled":
    "You have no themes installed. Get started by selecting the download icon above!",
  "qam.hiddenThemesSingle": "1 theme is hidden.",
  "qam.hiddenThemesPlural": "{count} themes are hidden.",

  // Profile / Preset
  "profile.selectedProfile": "Selected Profile",
  "profile.invalidState": "Invalid State",
  "profile.none": "None",
  "profile.newProfile": "New Profile",

  // Theme Toggle & Entry
  "theme.expandSettings": "Expand Settings",
  "theme.updateTheme": "Update Theme",
  "theme.toggleTheme": "Toggle Theme",
  "theme.preset": "Preset",
  "theme.updateAvailable": "Update Available",
  "theme.localTheme": "Local Theme",

  // Patch Component
  "patch.openComponent": "Open {name}",

  // Supporter
  "supporter.patreonTier": "Tier {tier} Patreon Supporter",

  // Toasts
  "toast.loggedInTitle": "Logged In!",
  "toast.loggedInBody": "Logged in as {username}",
  "toast.authErrorTitle": "Error Authenticating",
  "toast.invalidTokenTitle": "Invalid Token",
  "toast.invalidTokenBody": "Token must be 12 characters long.",
  "toast.refreshTokenError": "Error Refreshing Token!",
  "toast.depsEnabledTitle": "{name} enabled other themes",
  "toast.depsEnabledSingle": "1 other theme is required by {name}",
  "toast.depsEnabledPlural": "{count} other themes are required by {name}",
  "toast.depsDisabledTitle": "{name} disabled other themes",
  "toast.depsDisabledSingle": "1 theme was originally enabled by {name}",
  "toast.depsDisabledPlural": "{count} themes were originally enabled by {name}",
  "toast.storeFetchError": "Error fetching {key}",
  "toast.storeSetError": "Error setting {key}",
  "toast.serverStateError": "Error fetching server state",
  "toast.watchStateError": "Error fetching watch state",
  "toast.navPatchEnabled": "Nav Patch Enabled",
  "toast.navPatchDisabled": "Nav Patch Disabled",
  "toast.invalidFileTitle": "Invalid File",
  "toast.imageMustBeInThemesFolder": "Images must be within themes folder",
  "toast.mustBeImageFile": "Must be an image file",
  "toast.noProfileNameTitle": "No Name!",
  "toast.noProfileNameBody": "Please add a name to your profile.",
  "toast.notLoggedInTitle": "Not Logged In!",
  "toast.notLoggedInStarBody": "You can only star themes if logged in.",

  // Modals
  "modal.navPatch.title": "Enable Nav Patch?",
  "modal.navPatch.cancel": "Don't Enable",
  "modal.navPatch.confirm": "Enable (Recommended)",
  "modal.navPatch.description":
    "{name} hides elements that can be selected using a controller. For this to work correctly, CSS Loader needs to patch controller navigation. Not enabling this feature will cause visually hidden elements to be able to be selected using a controller.",
  "modal.optionalDeps.title": "Enable dependencies for {name}?",
  "modal.optionalDeps.description1":
    "{name} enables optional themes to enhance this theme. Disabling these may break the theme, or make the theme look completely different. Specific optional themes can be configured and or enabled/disabled anytime via the Quick Access Menu.",
  "modal.optionalDeps.desc2Before": "",
  "modal.optionalDeps.desc2Middle":
    " will enable optional themes but not overwrite their configuration, and ",
  "modal.optionalDeps.desc2After": " will not enable any optional themes.",
  "modal.optionalDeps.enableWithConfig": "Enable with configuration (Recommended)",
  "modal.optionalDeps.enableWithoutConfig": "Enable without configuration",
  "modal.optionalDeps.enableOnlyThis": "Enable only this theme",
  "modal.createProfile.title": "Create Profile",
  "modal.createProfile.description":
    "This profile will combine all {count} themes you currently have enabled. Enabling/disabling it will toggle them all at once.",
  "modal.createProfile.nameLabel": "Profile Name",
  "modal.deleteConfirm.single": "Are you sure you want to delete this theme?",
  "modal.deleteConfirm.plural": "Are you sure you want to delete these {count} themes?",
  "modal.themeSettings.noData": "No Theme Data",

  // Theme Settings
  "themeSettings.installedThemes": "Installed Themes",
  "themeSettings.deleteThemes": "Delete Themes",
  "themeSettings.updateAllThemes": "Update All Themes",
  "themeSettings.errors": "Errors",

  // Settings Router
  "settings.tabs.themes": "Themes",
  "settings.tabs.profiles": "Profiles",
  "settings.tabs.settings": "Settings",
  "settings.tabs.donate": "Donate",
  "settings.tabs.credits": "Credits",

  // Plugin Settings
  "settings.branch.auto": "Auto-Detect",
  "settings.branch.stable": "Force Stable",
  "settings.branch.beta": "Force Beta",
  "settings.branch.label": "SteamOS Branch",
  "settings.branch.desc":
    "Choose the version of SteamOS you are on. This allows us to provide the correct translations for your system.",
  "settings.server.label": "Enable Standalone Backend",
  "settings.server.desc": "Enables support for CSS Loader Desktop on Linux",
  "settings.navPatch.label": "Enable Nav Patch",
  "settings.navPatch.desc": "Fixes issues with themes that attempt to hide elements of the UI",
  "settings.watch.label": "Live CSS Editing",
  "settings.watch.desc":
    "Watches ~/homebrew/themes for any changes and automatically re-injects CSS",
  "settings.unminify.label": "Unminify Mode",
  "settings.unminify.desc":
    "Adds unminified classnames to devtools view, resets on steam client restart",

  // Credits
  "credits.developers": "Developers",
  "credits.support": "Support",
  "credits.supportDesc": "See the DeckThemes Discord server for support.",
  "credits.createSubmit": "Create and Submit Your Own Theme",
  "credits.createSubmitDesc":
    "Instructions for theme creation/submission are available DeckThemes' docs website.",

  // Donate
  "donate.spiel":
    "Donations help to cover the costs of hosting the store, as well as funding development for CSS Loader and its related projects.",
  "donate.recurring": "Recurring Donation",
  "donate.perks": "Perks:",
  "donate.perkName": "Your name in CSS Loader",
  "donate.perkBadge": "Patreon badge on deckthemes.com",
  "donate.perkDiscord": "Colored name + VIP channel in the DeckThemes Discord",
  "donate.oneTime": "One-time Donation",
  "donate.supportersTitle": "Patreon Supporters",

  // Theme Manager & Browser
  "manager.tabs.allThemes": "All Themes",
  "manager.tabs.starredThemes": "Starred Themes",
  "manager.tabs.submissions": "Submissions",
  "manager.tabs.account": "DeckThemes Account",
  "browser.sort": "Sort",
  "browser.sortDefault": "Last Updated (Newest)",
  "browser.filter": "Filter",
  "browser.search": "Search",
  "browser.loadMore": "Load More",
  "browser.versionUpdated": "{version} - Last Updated {date}",
  "browser.byAuthor": "By {author}",

  // Expanded View
  "expanded.reinstall": "Reinstall",
  "expanded.install": "Install",
  "expanded.viewProfile": "View Profile",
  "expanded.byPrefix": "By ",
  "expanded.lastUpdated": "Last Updated {date}",
  "expanded.description": "Description",
  "expanded.noDescription": "No description provided.",
  "expanded.targets": "Targets",
  "expanded.viewOtherTarget": 'View Other "{target}" Themes',
  "expanded.starCount": "{count} Star",
  "expanded.starsCount": "{count} Stars",
  "expanded.loginToStar": "Log In to Star",
  "expanded.unstarTheme": "Unstar Theme",
  "expanded.starTheme": "Star Theme",
  "expanded.installTheme": "Install {name}",
  "expanded.downloadCount": "{count} Download",
  "expanded.downloadsCount": "{count} Downloads",
  "expanded.fetchError": "Error fetching selected theme, please go back and retry.",

  // Auth / Login
  "login.yourAccount": "Your Account",
  "login.logIn": "Log In",
  "login.loggedInAs": "Logged In As {username}",
  "login.unlinkDeck": "Unlink My Deck",
  "login.accountKey": "DeckThemes Account Key",
  "login.desc1":
    "Logging in gives you access to star themes, saving them to their own page where you can quickly find them.",
  "login.desc2":
    "Create an account on deckthemes.com and generate an account key on your profile page.",
  "auth.notLoggedIn": "You Are Not Logged In!",
  "auth.linkAccountDesc":
    "Link your deck to your deckthemes.com account to sync Starred Themes",
} as const;

export type TranslationKey = keyof typeof en;

export const zhTW: Record<TranslationKey, string> = {
  // Common
  "common.all": "全部",
  "common.back": "返回",
  "common.close": "關閉",
  "common.create": "建立",
  "common.delete": "刪除",
  "common.goBack": "返回",
  "common.loading": "載入中",
  "common.loadingDots": "載入中...",
  "common.refresh": "重新整理",
  "common.update": "更新",

  // QAM Tab
  "qam.themesTitle": "主題",
  "qam.initFailed":
    "CssLoader 初始化失敗，請嘗試重新載入；若仍無法解決，請重新啟動您的 Steam Deck。",
  "qam.noThemesInstalled": "您尚未安裝任何主題。請點選上方的下載圖示開始探索！",
  "qam.hiddenThemesSingle": "已隱藏 1 個主題。",
  "qam.hiddenThemesPlural": "已隱藏 {count} 個主題。",

  // Profile / Preset
  "profile.selectedProfile": "已選取設定檔",
  "profile.invalidState": "無效狀態",
  "profile.none": "無",
  "profile.newProfile": "新增設定檔",

  // Theme Toggle & Entry
  "theme.expandSettings": "展開設定",
  "theme.updateTheme": "更新主題",
  "theme.toggleTheme": "切換主題",
  "theme.preset": "設定檔",
  "theme.updateAvailable": "有可用更新",
  "theme.localTheme": "本機主題",

  // Patch Component
  "patch.openComponent": "開啟 {name}",

  // Supporter
  "supporter.patreonTier": "Patreon 第 {tier} 級贊助者",

  // Toasts
  "toast.loggedInTitle": "已登入！",
  "toast.loggedInBody": "已以 {username} 身分登入",
  "toast.authErrorTitle": "驗證錯誤",
  "toast.invalidTokenTitle": "無效的權杖",
  "toast.invalidTokenBody": "權杖長度必須為 12 個字元。",
  "toast.refreshTokenError": "重新整理權杖時發生錯誤！",
  "toast.depsEnabledTitle": "{name} 已啟用其他主題",
  "toast.depsEnabledSingle": "{name} 需要 1 個其他主題",
  "toast.depsEnabledPlural": "{name} 需要 {count} 個其他主題",
  "toast.depsDisabledTitle": "{name} 已停用其他主題",
  "toast.depsDisabledSingle": "有 1 個主題原先是由 {name} 啟用的",
  "toast.depsDisabledPlural": "有 {count} 個主題原先是由 {name} 啟用的",
  "toast.storeFetchError": "讀取 {key} 時發生錯誤",
  "toast.storeSetError": "設定 {key} 時發生錯誤",
  "toast.serverStateError": "讀取伺服器狀態時發生錯誤",
  "toast.watchStateError": "讀取監看狀態時發生錯誤",
  "toast.navPatchEnabled": "已啟用導覽修補",
  "toast.navPatchDisabled": "已停用導覽修補",
  "toast.invalidFileTitle": "無效的檔案",
  "toast.imageMustBeInThemesFolder": "圖片必須位於主題資料夾內",
  "toast.mustBeImageFile": "必須為圖片檔案",
  "toast.noProfileNameTitle": "未輸入名稱！",
  "toast.noProfileNameBody": "請為您的設定檔輸入名稱。",
  "toast.notLoggedInTitle": "尚未登入！",
  "toast.notLoggedInStarBody": "您必須登入後才能收藏主題。",

  // Modals
  "modal.navPatch.title": "是否啟用導覽修補？",
  "modal.navPatch.cancel": "不要啟用",
  "modal.navPatch.confirm": "啟用（建議）",
  "modal.navPatch.description":
    "{name} 會隱藏可透過控制器選取的介面元素。為確保運作正常，CSS Loader 需要修補控制器導覽功能。若未啟用此功能，視覺上已隱藏的元素仍可能會被控制器選取。",
  "modal.optionalDeps.title": "是否為 {name} 啟用相依主題？",
  "modal.optionalDeps.description1":
    "{name} 會啟用選用主題以強化顯示效果。停用這些主題可能會導致版面異常，或使外觀完全不同。您隨時可透過快速存取選單設定或啟用／停用個別選用主題。",
  "modal.optionalDeps.desc2Before": "",
  "modal.optionalDeps.desc2Middle": " 會啟用選用主題但不會覆寫其原有設定，而 ",
  "modal.optionalDeps.desc2After": " 則不會啟用任何選用主題。",
  "modal.optionalDeps.enableWithConfig": "連同設定一起啟用（建議）",
  "modal.optionalDeps.enableWithoutConfig": "啟用但不套用設定",
  "modal.optionalDeps.enableOnlyThis": "僅啟用此主題",
  "modal.createProfile.title": "建立設定檔",
  "modal.createProfile.description":
    "此設定檔將會整合您目前已啟用的 {count} 個主題。啟用／停用此設定檔即可一次切換這些主題。",
  "modal.createProfile.nameLabel": "設定檔名稱",
  "modal.deleteConfirm.single": "確定要刪除此主題嗎？",
  "modal.deleteConfirm.plural": "確定要刪除這 {count} 個主題嗎？",
  "modal.themeSettings.noData": "無主題資料",

  // Theme Settings
  "themeSettings.installedThemes": "已安裝主題",
  "themeSettings.deleteThemes": "刪除主題",
  "themeSettings.updateAllThemes": "更新所有主題",
  "themeSettings.errors": "錯誤",

  // Settings Router
  "settings.tabs.themes": "主題",
  "settings.tabs.profiles": "設定檔",
  "settings.tabs.settings": "設定",
  "settings.tabs.donate": "贊助",
  "settings.tabs.credits": "致謝",

  // Plugin Settings
  "settings.branch.auto": "自動偵測",
  "settings.branch.stable": "強制穩定版",
  "settings.branch.beta": "強制測試版",
  "settings.branch.label": "SteamOS 分支",
  "settings.branch.desc": "選擇您目前使用的 SteamOS 版本，以便為您的系統提供正確的對應轉換。",
  "settings.server.label": "啟用獨立後端",
  "settings.server.desc": "啟用對 Linux 版 CSS Loader 桌面端的支援",
  "settings.navPatch.label": "啟用導覽修補",
  "settings.navPatch.desc": "修正部分主題嘗試隱藏介面元素時產生的導覽異常問題",
  "settings.watch.label": "即時 CSS 編輯",
  "settings.watch.desc": "監看 ~/homebrew/themes 的任何變更並自動重新注入 CSS",
  "settings.unminify.label": "還原壓縮類別模式",
  "settings.unminify.desc": "在開發者工具檢視中加入未壓縮的類別名稱，重新啟動 Steam 用戶端後將重設",

  // Credits
  "credits.developers": "開發者",
  "credits.support": "技術支援",
  "credits.supportDesc": "如需協助，請前往 DeckThemes Discord 伺服器。",
  "credits.createSubmit": "建立並提交您的專屬主題",
  "credits.createSubmitDesc": "有關主題建立與提交的說明，請參閱 DeckThemes 官方文件網站。",

  // Donate
  "donate.spiel":
    "您的贊助有助於支應主題商店的伺服器託管費用，並支持 CSS Loader 及相關專案的持續開發。",
  "donate.recurring": "定期贊助",
  "donate.perks": "贊助回饋：",
  "donate.perkName": "您的名稱將顯示於 CSS Loader 中",
  "donate.perkBadge": "deckthemes.com 網站上的 Patreon 徽章",
  "donate.perkDiscord": "DeckThemes Discord 中的彩色名稱與 VIP 專屬頻道",
  "donate.oneTime": "單次贊助",
  "donate.supportersTitle": "Patreon 贊助者名單",

  // Theme Manager & Browser
  "manager.tabs.allThemes": "所有主題",
  "manager.tabs.starredThemes": "已收藏主題",
  "manager.tabs.submissions": "待審核提交",
  "manager.tabs.account": "DeckThemes 帳號",
  "browser.sort": "排序",
  "browser.sortDefault": "最後更新（最新）",
  "browser.filter": "篩選",
  "browser.search": "搜尋",
  "browser.loadMore": "載入更多",
  "browser.versionUpdated": "{version} - 最後更新：{date}",
  "browser.byAuthor": "作者：{author}",

  // Expanded View
  "expanded.reinstall": "重新安裝",
  "expanded.install": "安裝",
  "expanded.viewProfile": "檢視個人檔案",
  "expanded.byPrefix": "作者：",
  "expanded.lastUpdated": "最後更新：{date}",
  "expanded.description": "說明",
  "expanded.noDescription": "未提供說明。",
  "expanded.targets": "套用目標",
  "expanded.viewOtherTarget": "檢視其他「{target}」主題",
  "expanded.starCount": "{count} 顆星",
  "expanded.starsCount": "{count} 顆星",
  "expanded.loginToStar": "登入以收藏",
  "expanded.unstarTheme": "取消收藏",
  "expanded.starTheme": "收藏主題",
  "expanded.installTheme": "安裝 {name}",
  "expanded.downloadCount": "{count} 次下載",
  "expanded.downloadsCount": "{count} 次下載",
  "expanded.fetchError": "讀取所選主題時發生錯誤，請返回並重試。",

  // Auth / Login
  "login.yourAccount": "您的帳號",
  "login.logIn": "登入",
  "login.loggedInAs": "已登入為 {username}",
  "login.unlinkDeck": "取消連結我的 Steam Deck",
  "login.accountKey": "DeckThemes 帳號金鑰",
  "login.desc1": "登入後即可收藏主題，並將其儲存至專屬頁面以便快速尋找。",
  "login.desc2": "請至 deckthemes.com 建立帳號，並在個人檔案頁面產生帳號金鑰。",
  "auth.notLoggedIn": "您尚未登入！",
  "auth.linkAccountDesc": "將您的 Steam Deck 連結至 deckthemes.com 帳號以同步已收藏的主題",
};

const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  en,
  "zh-TW": zhTW,
};

function mapLanguage(lang: unknown): Locale {
  if (typeof lang !== "string") return "en";
  const normalized = lang.toLowerCase();
  if (normalized === "tchinese" || normalized === "zh-tw" || normalized === "zh-hant") {
    return "zh-TW";
  }
  return "en";
}

export function detectLanguage(): Locale {
  try {
    const lm = typeof window !== "undefined" ? (window as any).LocalizationManager?.m_rgLocalesToUse?.[0] : undefined;
    if (typeof lm === "string" && lm) return mapLanguage(lm);
  } catch {}
  try {
    const sc = typeof window !== "undefined" ? (window as any).SteamClient : undefined;
    const raw = sc?.Settings?.GetCurrentLanguage?.();
    if (typeof raw === "string") {
      return mapLanguage(raw);
    }
    if (raw && typeof raw.then === "function") {
      raw
        .then((resolved: unknown) => {
          currentLocale = mapLanguage(resolved);
        })
        .catch(() => {});
    }
  } catch {
    // ignore
  }
  return "en";
}

let currentLocale: Locale = detectLanguage();

export function getLocale(): Locale {
  return currentLocale;
}

export function setLocale(locale: Locale): void {
  currentLocale = locale;
}

export function t(key: TranslationKey, params?: Record<string, string | number>): string {
  let text: string = dictionaries[currentLocale]?.[key] ?? dictionaries.en[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
  }
  return text;
}
