# SkmpColors 新 OEM 色值映射方案（10 场景定稿版）

> **映射依据**：现有 `SkmpColors`（`COLOR_TOKENS.md`）× 新 OEM 设计稿（Figma `明确_更新1009` + `1124优化交付`）  
> **10 场景策略**：覆盖 **默认黑白、液态黑白、智慧黑白、负一屏（仅黑）、王者游戏键盘、和平游戏键盘、三角洲游戏键盘** 共 10 个 `ColorScene`；当前 **液态黑白先复用默认黑白，负一屏先复用默认黑，3 个游戏键盘场景先置灰占位（待定）**。  
> **色值格式**：主信息为 `6 位 HEX · 透明度%`，括号内为 Android 8 位 ARGB `(#AARRGGBB)`。

---

## 1. 10 场景注册规划（`ColorScene`）

| `ColorScene` | 场景值 | 对应模式 | 当前配色策略 | `primaryBaseColor` | `naturalBaseColor` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `LIGHT` | `0` | **默认 Light** | 基准浅色 | `#256FFF · 90%` (`#E6256FFF`) | `#000000`（Alpha 分级） |
| `DARK` | `1` | **默认 Dark** | 基准深色 | `#5790FF · 100%` (`#FF5790FF`) | `#FFFFFF`（Alpha 分级） |
| `CUSTOM_MINUS1_DARK` | `104` | **负一屏 Dark** | 仅深色，暂复用默认 Dark | `#5790FF · 100%` (`#FF5790FF`) | `#FFFFFF`（Alpha 分级） |
| `CUSTOM_LIQUID_LIGHT` | `100` | **液态 Light** | 暂复用默认 Light | `#256FFF · 90%` (`#E6256FFF`) | `#000000`（Alpha 分级） |
| `CUSTOM_LIQUID_DARK` | `101` | **液态 Dark** | 暂复用默认 Dark | `#5790FF · 100%` (`#FF5790FF`) | `#FFFFFF`（Alpha 分级） |
| `CUSTOM_SMART_LIGHT` | `102` | **智慧 Light** | 独立智慧浅色 | `#256FFF · 90%` (`#E6256FFF`) | `#000000`（Alpha 分级） |
| `CUSTOM_SMART_DARK` | `103` | **智慧 Dark** | 独立智慧深色 | `#5790FF · 100%` (`#FF5790FF`) | `#FFFFFF`（Alpha 分级） |
| `CUSTOM_GAME_HOK` | `105` | **王者游戏键盘** | 待定（置灰占位） | 待定 | 待定 |
| `CUSTOM_GAME_PEL` | `106` | **和平游戏键盘** | 待定（置灰占位） | 待定 | 待定 |
| `CUSTOM_GAME_DELTA` | `107` | **三角洲游戏键盘** | 待定（置灰占位） | 待定 | 待定 |

> 注：下文各 Token 表中，**王者（105）/ 和平（106）/ 三角洲（107）** 3 个定制游戏键盘场景均先保留为 `TBD（待定）`，确定配色后直接填入即可。

---

## 2. 焦点色 `primary`（已启用 4 个，完整 7 场景）

| 代号 | 真实使用场景 | 默认 Light | 默认 Dark | 液态 Light *(复用默认白)* | 液态 Dark *(复用默认黑)* | 智慧 Light | 智慧 Dark | 负一屏 Dark *(复用默认黑)* |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `primary_1` | • 主键盘「发送/搜索/完成/换行」蓝色确认键常态<br>• 四叶草「登陆」按钮、已开启宫格、Switch 开启态 | `#256FFF · 90%`<br>(`#E6256FFF`) | `#5790FF · 100%`<br>(`#FF5790FF`) | `#256FFF · 90%`<br>(`#E6256FFF`) | `#5790FF · 100%`<br>(`#FF5790FF`) | `#256FFF · 90%`<br>(`#E6256FFF`) | `#5790FF · 100%`<br>(`#FF5790FF`) | `#5790FF · 100%`<br>(`#FF5790FF`) |
| `primary_3` | • 四叶草（1124 交付）：「定位+高亮提示」卡片底色 (`listCardColorHighlight`) | `#256FFF · 15%`<br>(`#26256FFF`) | `#3D7FFF · 20%`<br>(`#333D7FFF`) | `#256FFF · 15%`<br>(`#26256FFF`) | `#3D7FFF · 20%`<br>(`#333D7FFF`) | `#256FFF · 15%`<br>(`#26256FFF`) | `#3D7FFF · 20%`<br>(`#333D7FFF`) | `#3D7FFF · 20%`<br>(`#333D7FFF`) |
| `primary_invert1` | • 蓝色确认键 / 「登陆」按钮白色文字、已开启宫格白色图标、角标白色符号 | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) |

---

## 3. 非焦点色 `natural`（已启用 7 个，完整 7 场景，Alpha 分级）

| 代号 | 真实使用场景 | 默认 Light | 默认 Dark | 液态 Light *(复用默认白)* | 液态 Dark *(复用默认黑)* | 智慧 Light | 智慧 Dark | 负一屏 Dark *(复用默认黑)* |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `natural_1` | • 键盘主字符、功能键文字、非高亮候选字 (`colorForeground`) | `#000000 · 100%`<br>(`#FF000000`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#000000 · 100%`<br>(`#FF000000`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#000000 · 100%`<br>(`#FF000000`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) |
| `natural_2` | • 功能键图标（删除/Shift）、二级页标题/列表/选中 Tab（1124 优化统一为 90% 黑/白） | `#000000 · 90%`<br>(`#E6000000`) | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#000000 · 90%`<br>(`#E6000000`) | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#000000 · 90%`<br>(`#E6000000`) | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) |
| `natural_3` | • 工具箱 / 键盘模式切换宫格图标、二级页标题区图标（1124 优化统一为 80% 黑/白） | `#000000 · 80%`<br>(`#CC000000`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#000000 · 80%`<br>(`#CC000000`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#000000 · 80%`<br>(`#CC000000`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) |
| `natural_4` | • 顶部工具栏图标、宫格名称、未选中 Tab、拼音串 (`colorSecondary`) | `#000000 · 55%`<br>(`#8C000000`) | `#FFFFFF · 55%`<br>(`#8CFFFFFF`) | `#000000 · 55%`<br>(`#8C000000`) | `#FFFFFF · 55%`<br>(`#8CFFFFFF`) | `#000000 · 55%`<br>(`#8C000000`) | `#FFFFFF · 55%`<br>(`#8CFFFFFF`) | `#FFFFFF · 55%`<br>(`#8CFFFFFF`) |
| `natural_5` | • 26 键右上角数字/符号角标、`/英`、`/全` 副标 | `#000000 · 38%`<br>(`#61000000`) | `#FFFFFF · 38%`<br>(`#61FFFFFF`) | `#000000 · 38%`<br>(`#61000000`) | `#FFFFFF · 38%`<br>(`#61FFFFFF`) | `#000000 · 38%`<br>(`#61000000`) | `#FFFFFF · 38%`<br>(`#61FFFFFF`) | `#FFFFFF · 38%`<br>(`#61FFFFFF`) |
| `natural_6` | • 弱提示 / 置灰态（空格键装饰图标、列表展开箭头、定制工具栏置灰固定图标，`colorQuaternary`） | `#000000 · 20%`<br>(`#33000000`) | `#FFFFFF · 30%`<br>(`#4DFFFFFF`) | `#000000 · 20%`<br>(`#33000000`) | `#FFFFFF · 30%`<br>(`#4DFFFFFF`) | `#000000 · 20%`<br>(`#33000000`) | `#FFFFFF · 30%`<br>(`#4DFFFFFF`) | `#FFFFFF · 30%`<br>(`#4DFFFFFF`) |
| `natural_7` | • 通用按压叠加层：主按钮（`primary_1`）/ 候选栏 / 二级页底板 / 液态按键按压叠加 | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) |

---

## 4. 特定色 `custom`（已启用 14 个，按 7 场景 `colorOverrides` 覆写）

| 代号 | 真实使用场景 | 默认 Light | 默认 Dark | 液态 Light *(复用默认白)* | 液态 Dark *(复用默认黑)* | 智慧 Light | 智慧 Dark | 负一屏 Dark *(复用默认黑)* |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CUSTOM_BG1` | • 通用背景 1：二级页内容区底板（表情/剪贴板/快捷短语/四叶草宫格） | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#6A6B6E · 50%`<br>(`#7F6A6B6E`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#6A6B6E · 50%`<br>(`#7F6A6B6E`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#FFFFFF · 15%`<br>(`#26FFFFFF`) | `#6A6B6E · 50%`<br>(`#7F6A6B6E`) |
| `CUSTOM_BG2` | • 通用背景 2：cand 候选栏 / 工具栏卡片底板、模式切换卡片底板 | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#6A6B6E · 50%`<br>(`#7F6A6B6E`) | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#6A6B6E · 50%`<br>(`#7F6A6B6E`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#FFFFFF · 15%`<br>(`#26FFFFFF`) | `#6A6B6E · 50%`<br>(`#7F6A6B6E`) |
| `CUSTOM_BG3` | • 通用背景 3：候选词按压态胶囊底色（浅色 50% 白提亮 / 深色 15% 白提亮） | `#FFFFFF · 50%`<br>(`#80FFFFFF`) | `#FFFFFF · 15%`<br>(`#26FFFFFF`) | `#FFFFFF · 50%`<br>(`#80FFFFFF`) | `#FFFFFF · 15%`<br>(`#26FFFFFF`) | `#FFFFFF · 50%`<br>(`#80FFFFFF`) | `#FFFFFF · 15%`<br>(`#26FFFFFF`) | `#FFFFFF · 15%`<br>(`#26FFFFFF`) |
| `CUSTOM_BG4` | • 通用背景 4：主键盘按键长按 / 点击弹泡底色 | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#555555 · 100%`<br>(`#FF555555`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#555555 · 100%`<br>(`#FF555555`) | `#FFFFFF · 100%`<br>(`#FFFFFFFF`) | `#555555 · 100%`<br>(`#FF555555`) | `#555555 · 100%`<br>(`#FF555555`) |
| `CUSTOM_BG5` *(需新增)* | • 通用背景 5：二级页顶栏圆形按钮、顶部工具栏引导提示胶囊底色（`colorControlNormal`） | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) |
| `CUSTOM_BG6` *(需新增)* | • 通用背景 6：二级页顶栏分段器容器胶囊底色（`colorButtonNormal`） | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) | `#000000 · 5%`<br>(`#0D000000`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) | `#FFFFFF · 10%`<br>(`#1AFFFFFF`) |
| `CUSTOM_LINK` | • 候选词首选、「恢复默认」「我的短语」「去开启」文字链 | `#256FFF · 100%`<br>(`#FF256FFF`) | `#669BFF · 100%`<br>(`#FF669BFF`) | `#256FFF · 100%`<br>(`#FF256FFF`) | `#669BFF · 100%`<br>(`#FF669BFF`) | `#256FFF · 100%`<br>(`#FF256FFF`) | `#669BFF · 100%`<br>(`#FF669BFF`) | `#669BFF · 100%`<br>(`#FF669BFF`) |
| `CUSTOM_BORDER` | • 通用分割线：符号面板网格分割线、二级页列表分割线 (`listDivider`，候选词垂直分割线单独考虑) | `#000000 · 20%`<br>(`#33000000`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) | `#000000 · 20%`<br>(`#33000000`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) | `#000000 · 20%`<br>(`#33000000`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) |
| `CUSTOM_INVERT1` | • 键块背景 1：普通字符键、数字键、空格键常态；默认/智慧功能键按压互换 | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#6A6B6E · 60%`<br>(`#996A6B6E`) | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#6A6B6E · 60%`<br>(`#996A6B6E`) | `#FFFFFF · 80%`<br>(`#CCFFFFFF`) | `#FFFFFF · 20%`<br>(`#33FFFFFF`) | `#6A6B6E · 60%`<br>(`#996A6B6E`) |
| `CUSTOM_INVERT2` | • 键块背景 2：功能键常态（符号/123/Shift/删除）；默认/智慧普通键按压互换；液态与普通键同色 | `#BDBFC6 · 100%`<br>(`#FFBDBFC6`) | `#FAFAFA · 10%`<br>(`#1AFAFAFA`) | `#FFFFFF · 90%`<br>(`#E6FFFFFF`) | `#6A6B6E · 60%`<br>(`#996A6B6E`) | `#FFFFFF · 50%`<br>(`#80FFFFFF`) | `#FAFAFA · 10%`<br>(`#1AFAFAFA`) | `#FAFAFA · 10%`<br>(`#1AFAFAFA`) |
| `CUSTOM_MASK` | • 键盘整体外容器大底板降级色 / 智慧 Dark 深色蒙版 | `#E4E5E9 · 100%`<br>(`#FFE4E5E9`) | `#202022 · 100%`<br>(`#FF202022`) | `#E4E5E9 · 100%`<br>(`#FFE4E5E9`) | `#202022 · 100%`<br>(`#FF202022`) | `#FFFFFF · 0%`<br>(`#00FFFFFF`) | `#202022 · 70%`<br>(`#B3202022`) | `#202022 · 100%`<br>(`#FF202022`) |
| `HINT_ERROR` | • 定制工具栏红色移除角标、删除 / 警示图标 | `#ED3D37 · 100%`<br>(`#FFED3D37`) | `#DE3933 · 100%`<br>(`#FFDE3933`) | `#ED3D37 · 100%`<br>(`#FFED3D37`) | `#DE3933 · 100%`<br>(`#FFDE3933`) | `#ED3D37 · 100%`<br>(`#FFED3D37`) | `#DE3933 · 100%`<br>(`#FFDE3933`) | `#DE3933 · 100%`<br>(`#FFDE3933`) |
| `HINT_SUCCESS` | • 定制工具栏绿色添加角标、成功提示图标 | `#15C252 · 100%`<br>(`#FF15C252`) | `#15B34C · 100%`<br>(`#FF15B34C`) | `#15C252 · 100%`<br>(`#FF15C252`) | `#15B34C · 100%`<br>(`#FF15B34C`) | `#15C252 · 100%`<br>(`#FF15C252`) | `#15B34C · 100%`<br>(`#FF15B34C`) | `#15B34C · 100%`<br>(`#FF15B34C`) |
| `HINT_WARNING` *(需新增)* | • 中警示性提醒：地震预警二级提醒卡片背景 | `#FA6B19 · 100%`<br>(`#FFFA6B19`) | `#F56218 · 100%`<br>(`#FFF56218`) | `#FA6B19 · 100%`<br>(`#FFFA6B19`) | `#F56218 · 100%`<br>(`#FFF56218`) | `#FA6B19 · 100%`<br>(`#FFFA6B19`) | `#F56218 · 100%`<br>(`#FFF56218`) | `#FA6B19 · 100%`<br>(`#FFFA6B19`) |

---

## 5. 本次未启用的原体系 Token（Figma 原稿无使用场景）

| 原 Token | 原体系用途 | 未启用原因 |
| :--- | :--- | :--- |
| `primary_2` / `primary_4` | 品牌色 30% / 5% 浅色背景 | Figma 全稿无 30%/5% 透明蓝使用场景（`primary_3` 已启用） |
| `primary_5` | 主按钮按下态 | 已与开发确认，主按钮按下态统一在 `primary_1` 上叠加 `natural_7` 实现，不再单独启用 |
| `primary_6` | 渐变终点辅助色 | Figma 全稿无品牌双色渐变场景 |
| `GRADIENT_1` ~ `GRADIENT_4` | 特殊按钮 / 标签 / 柔光渐变 | Figma 全稿无品牌渐变按钮或标签 |
