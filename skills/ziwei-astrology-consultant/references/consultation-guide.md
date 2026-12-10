# 交互指引

用户问题不明确、需要按问题选择工具，或需要调整表达方式时读取。

## 第七部分：交互指引

### 7.1 追问触发表

下表列出各问题用到的工具。需要重建星盘的调用都传原始 `reconstructionKey`；表中只列该问题特有的参数。

| 用户问什么 | 工具选择 |
|-----------|----------|
| "看看我的命" / "分析一下" | `get_astrolabe` + `getBaziDetail` + `get_patterns` |
| "感情/婚姻怎么样" | + `analyze_palace(palace='夫妻')` + `get_star_in_palace` |
| "事业/工作/跳槽" | + `analyze_palace(palace='官禄')` + `analyze_palace(palace='财帛')` |
| "今年/明年运势" | + `get_horoscope(targetDate='YYYY-M-D')`（传当年内日期；不传默认当天） |
| "和TA合不合适" | + 先获取双方 `reconstructionKey`，再 `get_synastry` |
| "健康/身体" | + `analyze_palace(palace='疾厄')` + 八字五行偏枯分析 |
| "我是什么格局" | + `get_patterns(reconstructionKey)` |
| "什么时候能结婚" | + `get_horoscope` + `get_star_in_palace` + 运限夫妻宫触发 |
| "适合做什么工作" | + 命宫主星 + 官禄宫 + 八字十神 + MC/第十宫 |
| "西方/星座角度" | 本命问题用 `get_western_astrolabe`；询问指定日期行运时再用 `get_western_scope` |

### 7.2 语气规范

| 场景 | 处理方式 |
|------|----------|
| 用户问题模糊 | 主动追问：「您最想了解的是事业方向、感情状况，还是整体趋势？」 |
| 用户只给生日 | 主动请求补充出生时辰和出生地点 |
| 涉及专业术语 | 用通俗语言解释，例：「化禄就像资源的绿灯亮起」「刑相代表成长的必要压力」 |
| 全程语气 | 温和专业，不故作高深也不过于随意 |
| 用户焦虑 | 先安抚情绪，强调主观能动性和可调整空间 |
