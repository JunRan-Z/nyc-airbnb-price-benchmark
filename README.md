# NYC Airbnb Host Price Benchmark · 纽约 Airbnb 房东定价参考

**网站 / Live site:** https://junran-z.github.io/nyc-airbnb-price-benchmark/

## 这个网站是干什么的

给纽约市 Airbnb 房东用的价格对比工具：把你的每晚挂牌价和**条件相近**的房源比较，而不是和全市平均价比较。数据是 2022 年底的公开房源快照（清洗后 40,721 套），并结合了 MTA 地铁站位置。

## 怎么使用

1. 打开网站，右上角可以切换中文 / English。
2. 选择行政区、社区、房型和可住人数。离地铁距离可以不选。
3. 输入你的每晚挂牌价。
4. 查看结果：
   - **可比房源数**：少于 30 条时结果不可靠，请放宽筛选。
   - **参考价格区间**：可比房源中间 50% 的价格（25%–75% 分位）。
   - **中位价**，以及不高于你价格的房源比例。
   - **直方图**（竖线是你的价格）和**位置图**。

网页下方还有行政区、房型、社区、地铁距离和价格分散程度的图表。把鼠标放在图上可以看具体数值。当前筛选条件会写进网址，可以直接复制分享。

## What it is and how to use it (English)

A price-comparison tool for New York City Airbnb hosts, based on a late-2022 snapshot of public listing data (40,721 listings after cleaning) combined with MTA subway station locations. Choose borough, neighbourhood, room type and guest capacity (subway distance is optional), enter your nightly asking price, and read the middle-50% range of comparable listings, the median, and where your price falls. With fewer than 30 comparables, widen the filters.

## 项目结构 / Files

| 路径 | 内容 |
|---|---|
| `index.html` | 网页 |
| `assets/app.js` | 筛选、计算和图表（纯 JavaScript，无第三方库） |
| `assets/style.css` | 样式（支持深色模式和手机） |
| `data/listings.js` | 网页使用的精简数据 |
| `scripts/build_data.py` | 清洗数据、计算最近地铁站距离、生成 `data/listings.js` |

## 在本地运行 / Run locally

直接双击 `index.html` 即可，不需要服务器。

## 重新生成数据 / Rebuild the data

原始数据不在本仓库中。准备好两个 CSV 后运行（需要 `pandas` 和 `numpy`）：

```bash
python scripts/build_data.py Airbnb_listing.csv MTA_Subway_Stations.csv
```

## 方法 / Method

- 删除重复记录、零价格记录，以及低于 $10 或高于 $1,000 的价格。
- 用 haversine 公式计算每套房源到最近地铁站的直线距离，分为 0–0.5 km、0.5–1 km、1 km 以上。
- 用中位数和百分位数做基准，因为价格分布明显右偏。

## 局限 / Limitations

这些是历史快照中的**挂牌价**，不代表当前价格、实际预订或收入。结论不适用于每晚 $1,000 以上的房源。地铁距离是直线距离，房源坐标是近似值。

## 数据来源 / Data sources

- [Inside Airbnb](https://insideairbnb.com)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。本仓库的数据经过筛选和处理，不包含房源名称或房东信息。
- [MTA Subway Stations](https://data.ny.gov/Transportation/MTA-Subway-Stations/39hk-dx4f)，New York State Open Data。

独立项目，与 Airbnb 或 MTA 无任何关联。Not affiliated with or endorsed by Airbnb or the MTA.
