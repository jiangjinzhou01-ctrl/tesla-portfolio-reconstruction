# Tesla 美国站调研

实测日期为 **2026-12-02 UTC**。美国首页 HTTPS 响应为 200，响应语言为英语，服务器报告最后修改时间 09:44:52 UTC。调研使用系统 Chromium 156.0.8078.79、Playwright、HTML 响应内的页面配置、渲染后的 DOM、计算样式及视口截图。所有下文标为官网的截图均来自真实网站，保存在 docs/reference，不参与站点运行时打包。截图保留 Tesla 的第三方知识产权，仅作本项目内部的视觉研究与对照。[美国首页](https://www.tesla.com/) · [品牌及知识产权](https://www.tesla.com/legal/additional-resources#intellectual-property)

## 首页顺序与视觉

1. 白色全宽桌面导航后接三张叠放轮播。首张为 Full Self-Driving (Supervised) v15，第一帧从车内朝外看，左侧方向盘、中央屏幕与挡风玻璃后的公路叠成三个画面层次。另两张分别为 Model Y 与 Model 3。服务端页面配置记录自动轮换间隔 10 秒。首张按钮分别前往体验驾驶和 FSD 详情，车型张分别前往配置器和产品页。移动端用单独的视频和海报取景。首访可见 Cookie 提示，底端另有体验驾驶工具条。
2. v15 演示卡在桌面把说明和统计放在左侧、影片放在右侧。原站展示碰撞比值和里程计数，并用脚注限定适用车辆。统计带有时间性。
3. 横向产品轨道的顺序是 Model Y L Premium、Model 3、Model Y、Cybertruck、Roadster、Certified Pre-Owned。首张轮播里的 Model Y 标题与此处长轴版卡的标题不同。
4. 两项推广分别关联当前优惠、2026 年度股东会议。充电地图区列出 Supercharger 和 Destination Charger，并提供查看网络和了解详情两个入口。
5. 能源轨道按 Solar Panels、Powerwall、Megapack 排列，之后是法律脚注和页脚。美国首页价格说明单独列出未计目的地、订单费和税项的标价与部分费用计入后的示例。页脚入口依次包含版权、隐私与法律、召回、联系、新闻、更新、位置及学习资源。[首页与当日脚注](https://www.tesla.com/)

[首次访问桌面](reference/us-home-desktop.jpg) · [首次访问手机](reference/us-home-mobile.jpg) · [桌面 FSD 卡](reference/home-fsd-card.jpg) · [产品轨道](reference/home-vehicles.jpg) · [充电区](reference/home-charging.jpg) · [能源轨道](reference/home-energy.jpg)

## 响应式与排版实测

下表为 CSS 像素，取整到最近整数。参考首屏拒绝 Cookie 提示后切回第一张，暂停在原片 0.45 秒。其他产品页使用正常轮播运行时截图，截到的车型版本会随捕获时间变化。手机模拟启用了触控，DPR 为 1，以便直接比较布局。未使用物理手机测量浏览器地址栏。

| 元素 | 桌面 1440 × 900 | 平板 768 × 1024 | 手机 390 × 844 |
| --- | --- | --- | --- |
| 导航栏 | 0,0 起，宽 1440、高 56 | 0,0 起，宽 768、高 56 | 高 56，叠在影片上 |
| 影片 x,y,w,h | 0,56,1440,660 | 0,56,768,759 | 0,0,390,692 |
| 主标题 x,y,w,h | 414,104,612,56 | 205,144,357,36 | 24,64,342,72，分两行 |
| 主标题字号 / 行高 / 字重 | 48 / 56 / 500 | 28 / 36 / 500 | 28 / 36 / 500 |
| 副标题字号 / 行高，顶部 y | 20 / 28，164 | 20 / 28，188 | 17 / 20，140 |
| 主按钮 x,y,w,h | 516,216,200,40 | 216,240,164,40 | 24,176,167,40 |
| 三圆点所在容器 x,y,w,h | 694,688,52,12 | 358,779,52,12 | 169,664,52,12 |

[桌面首屏](reference/home-desktop.jpg) · [平板首屏](reference/home-tablet.jpg) · [手机首屏](reference/home-mobile.jpg) · [六种视口的原始盒模型数据](reference/home-layout.json)

官网大标题使用 Universal Sans Display，导航和小正文使用 Universal Sans Text，均声明系统无衬线回退。首屏字距在这些视口为 normal。按钮字为 14px / 16.8px、500，圆角 4px，主色 #3e6ae1，次按钮白色，间距 8px。桌面 Vehicles 导航按钮为 88 × 32，字为 14px / 20px、500。首页下一个区块在 1440 桌面从 y=764 起，和媒体底部相隔 48。图片和视频以 cover 裁切。桌面首页独立箭头约 40 × 40，触控小屏使用圆点与手势。1280 × 800、1920 × 1080、2560 × 1440 的视频实测高度分别为 580、804、1092。首页没有全页滚轮吸附；文档根计算值为 smooth / scroll-snap-type none。原片的每个镜头都有自己的构图，无单一图像可代表整段录像。

颜色、边框等按钮过渡为 330ms ease；轮播叠层 opacity / visibility 为 1s ease-out；圆点指示过渡为 500ms cubic-bezier(.75,0,0,1)。这些数值取自各自的计算样式，未给所有 UI 强行套用同一曲线。

## 导航行为与层次

桌面从左至右为 Tesla 标志、居中的 Vehicles / Energy / Charging / Robotaxi / Semi / Discover / Shop，以及右侧帮助、地区、账户图标。悬停 Vehicles 后白色宽面板向下覆盖页面，后方暗化。车型缩略图区含 Model 3、Model Y、Cybertruck、Roadster；第二排为监督式 FSD 与 Inventory。右侧竖线隔开的紧凑链接区末尾有 Model S 和 Model X。Roadster 展示预订入口，Model S、Model X 的详情页入口指向库存。能源菜单展示 Solar Panels、Powerwall、Megapack；充电菜单区分日常充电、住宅、超充和企业产品。[桌面菜单截图](reference/nav-desktop.jpg)

390 宽仅保留品牌和右侧 Menu。打开后出现独立的白色全屏滚动面板，有一级产品分类、支持、地区与账户项。进入 Vehicles 后，左上返回、顶部标题、右上关闭同时可见，车辆图和学习／订购入口按行纵向排列。[手机一级菜单](reference/nav-mobile-root.jpg) · [手机二级菜单](reference/nav-mobile-vehicles.jpg)

## 产品与配置器

下列美国端点均在浏览器返回 200，并以渲染后的可见内容核对。表中只摘要信息架构。不同版本的续航、加速、载货与动力有各自的测量条件；不把不同版本的最佳值解释为某一辆具体配置车的联合指标。

| 来源 | 当日结构与产品状态 |
| --- | --- |
| [Model 3](https://www.tesla.com/model3) | 顶部优惠条、车型版本轮播、配置／比较入口、Meet Model 3、车型选项卡，随后是座舱、通勤效率、维护、安全、充电及版本参数。基础版示例显示 321 mi、5.8 s、24 cu ft。 |
| [Model Y](https://www.tesla.com/modely) | 顶部版本轮播与比较之后进入 Meet Model Y；包括基础、Premium、L Premium、Performance；基础版重点是五座、折叠第二排、74 cu ft、348 mi。 |
| [Model S](https://www.tesla.com/models) | 库存入口、410 mi / 1.99 s / 1,020 hp 指标、Signature Edition 沿革、座舱音响与显示、参数。原页说明已停产。 |
| [Model X](https://www.tesla.com/modelx) | 库存入口、352 mi / 2.5 s / 5+ seats、Signature Edition、内饰、后排及空间。原页说明已停产。 |
| [Cybertruck](https://www.tesla.com/cybertruck) | 税务信息横条、岩地外景与专用字标，随后是评级、续航、货斗，比较与能力展示。 |
| [Roadster](https://www.tesla.com/roadster) | 近黑色首屏、车尾与左侧字标，预订和更新入口；主动空气动力、推进与吸附主题、低趴外形、材料和版本。 |
| [FSD](https://www.tesla.com/fsd) | v15 首屏、试驾与新特性、道路可视化、坑洼识别、个性化导航。相关功能要求驾驶员主动监督。 |
| [Charging](https://www.tesla.com/charging) | 充电总览后按夜间、白天、长途场景说明，延伸到家庭充电与超级充电网络。 |
| [Energy](https://www.tesla.com/energy) | 全幅影像与太阳能服务入口，向下分别进入家庭电池和工业级储能。 |
| [Powerwall](https://www.tesla.com/powerwall) | 安装量主题、住宅储能、系统累计指标、发展时间线，随后介绍备电、太阳能搭配与产品细节。 |
| [Megapack](https://www.tesla.com/megapack) | 大规模电网储能、运营数据、系统可靠性与现实项目。99.3% uptime 附有质保/运行期限等统计条件。 |
| [Solar Panels](https://www.tesla.com/solarpanels) · [Supercharger](https://www.tesla.com/supercharger) | 补充核对模块入口与统计范围。全球超级充电网络数量和美国首页地图过滤后的数量使用不同范围。 |

[Model 3 桌面](reference/model3-desktop.jpg) · [Model 3 手机](reference/model3-mobile.jpg) · [Model Y 桌面](reference/modely-desktop.jpg) · [Model Y 手机](reference/modely-mobile.jpg) · [Cybertruck](reference/cybertruck-desktop.jpg) · [Roadster](reference/roadster-desktop.jpg)

两款配置器在桌面用左侧白底车辆画廊和右侧选项栏，顶部只保留标志／地区，底部固定配置、价格和操作。画廊有视角圆点和左右按钮；部分视角有通向相应特征说明的标记。手机版将车和选择面板垂直堆叠，底价与操作继续固定。现金、租赁、融资切换可用；实站的邮编、融资、订购与账户流程在调研中未提交任何信息。[Model 3 设计页](https://www.tesla.com/model3/design) · [Model Y 设计页](https://www.tesla.com/modely/design)

Model 3 基础版实测有灰、白、黑三种漆。切到 Performance 后，轮毂、内饰和相应车辆渲染请求同步变化，可选漆增加 Frost Blue Metallic、Ultra Red 和 Quicksilver。选择 Quicksilver 后再次观察到选中项及车型合成图参数变更。基础版 Model 3 首屏采用 18 英寸 Prismata；Model Y 首配为 18 英寸 Aperture、黑内饰、五座，可继续选择拖钩和充电附件。以上为观测时的版本组合；作品内计算使用单独标注的模拟金额。[Model 3 桌面设计页](reference/model3-design-desktop.jpg) · [手机设计页](reference/model3-design-mobile.jpg) · [Model Y 桌面设计页](reference/modely-design-desktop.jpg) · [手机设计页](reference/modely-design-mobile.jpg)

## 来源、权限与边界

首页 HTML 的结构化模块分别登记 desktop、tablet、mobile 版本的影片、海报和车型图。首屏片名为 Homepage-Promo-FSD-V15；第二张的素材文件名包含 Model-Y-L-Family，但显示名称为 Model Y。官方参考素材只用于辨识镜头、构图、裁切与顺序。官网响应和展示字体的可访问性无法证明再发布许可；部署用素材的来源由项目的独立素材清单记录。[官方首屏海报](https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Promo-FSD-V15-Desktop-Poster.jpg) · [官网法律资源](https://www.tesla.com/legal)

中国站通过 HTTPS 请求实际返回中文首页 HTML（200），可读出 Model 3 / Model Y、Model Y 高性能版及 Roadster 等轮播配置。本次独立浏览器尝试返回 503 及 upstream connection timeout，未把错误页当作可视还原基准。正文和截图采用美国本地化版本。地区、时间、优惠与 Cookie 状态会改变实站内容；没有测量官方后台、真实库存、交易、定位服务、真机地址栏行为或所有可选配置组合。[中国官网](https://www.tesla.cn/) · [中国站浏览器返回](reference/cn-home-desktop.jpg)
