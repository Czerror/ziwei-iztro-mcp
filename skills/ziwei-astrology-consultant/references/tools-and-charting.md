# 工具链与排盘流程

首次排盘、确定时辰或查询工具参数时读取本文。表中列的是服务的原始工具名。先从宿主的工具目录找到对应的 MCP 服务，匹配工具名，并读取当前输入 schema。调用时使用宿主实际暴露的名称和命名参数。资源按 URI 在同一服务的资源目录中查找。缺少某项能力时，在证据总览标明未取得的资料，继续完成有依据的部分。

## 2.1 紫微斗数工具

| 工具 | 输入 | 用法 |
|---|---|---|
| `get_astrolabe` | `dateType`、`date`、`gender` | 公历用 `solar`，农历用 `lunar`，闰月标明 `isLeapMonth`。性别用 `male` 或 `female`。已知出生时间时传 `time`（如 `09:15`）；明确使用晚子时时见下文。保存响应中的 `reconstructionKey`。 |
| `get_horoscope` | `reconstructionKey`，可选 `targetDate`、`timeIndex` | `targetDate` 是目标公历日期，格式 `YYYY-M-D`，省略时默认当天。分析指定流时时另传目标时辰索引 0–12；出生时辰在 key 内。返回大限、小限、流年、流月、流日、流时，小限 `age` 没有 `stars` 字段。 |
| `get_palace_info` | `reconstructionKey`、`palace` | 中文宫名使用命宫、兄弟、夫妻、子女、财帛、疾厄、迁移、仆役、官禄、田宅、福德、父母。“交友宫”用 `仆役` 查询。 |
| `get_surrounded_palaces` | `reconstructionKey`、`palace` | `target` 为本宫，`opposite`、`wealth`、`career` 分别对应索引 +6、+4、+8（模 12）。解读时取各字段内的 `name`。 |
| `analyze_palace` | `reconstructionKey`、`palace`、所需检查项 | 查星名用 `hasStars`、`hasOneOfStars` 或 `notHaveStars`。飞化用 `fliesTo`，自化用 `selfMutaged`；四化类型限禄、权、科、忌。传 `getMutagedPlaces: true` 可取四化落宫，按禄、权、科、忌顺序保留重复宫名。 |
| `get_star_info` | `reconstructionKey`、`starName` | 查星曜亮度、四化、所在宫位及三方四正。 |
| `get_patterns` | `reconstructionKey`，可选 `category` | 分类可选 `all/superior/middle/support/caution/basic`。逐项核对 `palacesInvolved`、实际星曜与格局条件。 |
| `get_synastry` | `reconstructionKeyA`、`reconstructionKeyB` | 依关系选择 `synastryType`：`romance`、`career` 或 `parenting`。 |
| `get_star_in_palace` | `starName`、`palaceType` | 仅支持十四主星。夫妻、命、财帛、官禄、福德分别用 `fuqi`、`ming`、`caibo`、`guanlu`、`fude`。先确认主星实际落宫，再查对应断语。 |
| `get_soul_major_stars` | `dateType`、`date`，可选 `timeIndex`、`isLeapMonth` | 查已有命盘时沿用 key 的日期、历法、闰月和时辰。此工具省略 `timeIndex` 会取 0。 |
| `get_zodiac` | `date` | 按公历生日查生肖。 |
| `get_sign` | `dateType`、`date` | 按公历或农历日期查星座。 |
| `configure` | 用户指定的配置字段，或 `reset: true` | 配置作用于该服务进程的后续调用。排盘异常先核对输入和错误；仅在用户明确要求更改配置或恢复默认值时执行相应操作。 |
| `convert_solar_time` | `time`、`date`、`longitude` | 独立换算以北京时间为输入，需转换具体钟点时传 `useSolarTime: true`。默认关闭，只给时辰名时跳过校正。显示字段 `resultFormatted` 使用服务进程时区；跨时区或跨日时结合完整 ISO 字段 `result` 与输入日期核对。单列该工具的读数，西方盘的参考值从西方盘自身读取。 |

紫微盘如需按北京时间校正时辰，先确认对应的公历日期和北京时间，再以 `dateType: "solar"`、`longitude` 和 `useSolarTime: true` 调用。农历资料须先核实对应公历日。核对 `solarTime.apparentSolarTime` 的日期：若已跨日，工具只调整时辰索引，须按核实后的公历日期和时辰另排，并关闭再次校正。同日跨时辰时，按返回的 `comparisonNote` 区分原盘与校正盘，各自保留对应的重建 key。

## 2.2 西方占星工具

| 工具 | 输入 | 用法 |
|---|---|---|
| `get_western_astrolabe` | `year`、`month`、`day`、`hour`、`minute`、`latitude`、`longitude` | 传出生地当天的公历日期和当地钟表时间。`timezone` 填当时实际生效的 UTC 小时偏移，含夏令时和小数时区，默认值为 8。 |
| `get_western_scope` | 上述出生参数，加 `targetYear`、`targetMonth`、`targetDay` | `scopeType` 默认 `transit`；次限用 `secondary_progression`。阅读 `limitationNotice` 决定可解读的内容。 |

西方盘始终按当地钟表时间和时区计算。省略 `useSolarTime` 或传 `false` 时，使用 `birth.dateTime` 或 `natalSummary.dateTime`。显式传 `true` 只额外提供 `trueSolarDateTime` 参考值，本命盘的 `birth.isTrueSolarTime` 表示附带该参考值。三种取值的星体、四轴和宫位一致。直接传入原始钟表读数；重复使用换算后的时间会移动出生瞬间。

普通行运的相位和落宫取目标日期 12:00，沿用出生参数里的 UTC 偏移。目标日若采用不同的夏令时，应注明两者的时差，保留原始出生偏移。`targetHour`、`targetMinute` 可改变 `anchorDateTime` 标签，不能据此做小时级行运判断。`solar_return` 返回功能限制，日返盘缺失时标为未排。

## 2.3 八字工具

八字数据来自单独的 Bazi MCP。其 `gender` 为数字，女传 `0`，男传 `1`。

| 工具 | 输入 | 用法 |
|---|---|---|
| `getBaziDetail` | `gender`，加 `solarDatetime` 或 `lunarDatetime`，二选一 | 公历传带当地 UTC 偏移的 ISO 时间，如 `2000-01-01T12:00:00-05:00`；该服务转为东八区排盘，海外出生须核对返回的阳历日期和时辰。农历按服务格式传年月日及时间。`eightCharProviderSect` 默认 2（23 点日干支属当天），1 表示属次日。 |
| `getChineseCalendar` | 可选 `solarDatetime` | 指定日期时传带 UTC 偏移的公历时间，省略时查当天。 |
| `getSolarTimes` | `bazi` | 以空格分隔年、月、日、时四柱，反查候选公历时间。 |

八字服务的农历输入没有独立闰月字段，部分日期还可能在解析时被自动归入次月。遇到闰月或月末，先核实对应公历日，改用带偏移的 `solarDatetime`，并核对返回的农历月、日和时柱。无法确认日期对应关系时说明缺项。

## 2.4 知识资源

按表中 URI 使用宿主提供的 MCP 资源列举和读取能力；宿主要求服务名时取当前连接的标识。仅引用已读取的内容。

| URI | 内容 | 使用场景 |
|-----|------|----------|
| `iztro://heming/stars-in-fuqi-gu` | 十四主星夫妻宫断语 | 感情婚姻分析 |
| `iztro://heming/sihua-in-fuqi-gu` | 四化在夫妻宫断语 | 感情四化解读 |
| `iztro://heming/methodology` | 合盘核心方法论 | 双人合盘分析 |
| `iztro://heming/compatibility` | 命格兼容性速判表 | 合盘快速参考 |
| `iztro://heming/score-criteria` | 合盘评分标准 | 合盘打分参考 |
| `iztro://heming/marriage-stars-brief` | 婚姻杂曜断语（红鸾/天喜/天姚/咸池/孤辰/寡宿/天哭/天虚/天巫） | 婚姻合盘 |
| `iztro://palace/ming-gong-stars` | 十四主星命宫断语 | 本命性格解读 |
| `iztro://palace/caibo-gong-stars` | 十四主星财帛宫断语 | 财运专项 |
| `iztro://palace/guanlu-gong-stars` | 十四主星官禄宫断语 | 事业专项 |
| `iztro://palace/fude-gong-stars` | 十四主星福德宫断语 | 精神/晚年 |
| `iztro://constants/stars` | 星耀目录 | 查询星耀属性 |
| `iztro://constants/palace-names` | 十二宫名称/索引 | 宫位对照（索引含义见下文） |
| `iztro://constants/time-periods` | 时辰对照表 | 时辰换算（明确晚子时见下文） |
| `iztro://constants/heavenly-stems` | 十天干 | 常量 |
| `iztro://constants/earthly-branches` | 十二地支 | 常量 |
| `iztro://constants/languages` | 支持的多语言 | 国际化 |
| `iztro://constants/config-reference` | 全局配置参数说明 | 调 `configure` 前必读 |
| `iztro://patterns/knowledge` | 41 种格局知识卡片 | 格局详细解读 |

## 3.1 首次排盘

1. 按所选体系收集资料。紫微、八字确认历法、出生日期、时辰和性别；西方盘使用当地公历日期、钟表时间、出生地坐标和当时 UTC 偏移。
2. 综合咨询先调 `get_astrolabe`，保留完整 `reconstructionKey`，再按八字工具的参数约定调 `getBaziDetail`。用户只要求某一体系时，仅采集该体系所需资料。
3. 涉及紫微命盘时，用 key 调 `get_patterns`、`get_palace_info` 和 `get_surrounded_palaces`。从 `palaces` 中找 `isBodyPalace: true` 的宫名，命身同宫只需查一次。重点宫有支持的主星和宫型时，再用 `get_star_in_palace` 查断语。
4. 需要运限时按体系取数。紫微用 `get_horoscope`，查具体流时时指定**目标** `timeIndex`。西方本命盘用 `get_western_astrolabe`，分析行运时再用 `get_western_scope` 传目标日期。

查询紫微流年时，指定日期的问题直接用该公历日；整年问题按当前 `horoscopeDivide` 的年界选择代表日期。核对返回的 `yearly.heavenlyStem` 和 `yearly.earthlyBranch` 再引用该流年。

## 3.2 重建与宫位索引

使用 `get_astrolabe` 返回的原样 key 调用需要重建的工具。双人合盘分别保存双方的 key。紫微盘的宫位索引按地支排列，0 为寅、11 为丑；资源 `iztro://constants/palace-names` 的索引按宫位类型排列，0 为命宫。查询时取实际盘中的宫名，判断运限落宫时使用同一盘的地支索引。

## 3.3 紫微时辰与缺失信息

`get_astrolabe` 优先读取 `time`，其次是 `hour`，最后才是 `timeIndex`。00 点按 0 处理，01:00–02:59 对应丑时 1，之后每两小时递增，21:00–22:59 对应亥时 11。传 23 点的 `time` 或 `hour` 也会得到 0。若用户明确选择晚子时口径，按核实后的日期单独传 `timeIndex: 12`，省略 `time` 和 `hour`，保持 `useSolarTime: false`，避免重新换算到 0。保留用户原报时间，核对 key 中的索引。当天或次日的划分另受 `dayDivide` 配置影响。

- **缺时辰**：先请用户补充。仍未知时，注明哪些判断依赖时辰。若用户同意按假设时辰示例排盘，明确标出假设。
- **只知时辰范围**：紫微可按已知时辰排；西方上升和宫头对分钟敏感，保留时段及其不确定性。
- **缺出生地点或时区**：先补充城市和出生时偏移。无法确定时，标明缺项，暂缓需要坐标或精确出生瞬间的部分。
