# 藏面图鉴

以之前在微信开发者工具里导入的《藏面图鉴》v8 为基础，保留 20 个情境、表层与隐藏身份，以及原版基于规则的评分。新版把对应的作答证据放到报告里，并把建议做成可以勾选、回看的小实验。旧版的图鉴、平行人生、海报和本地历史入口保留在小程序端。

## 体验

- 网页版通过 GitHub Pages 部署在 [藏面图鉴](https://z1838716443-jpg.github.io/PersonalPortfolio/zangmian/)。
- 微信开发者工具导入 `zangmian/miniprogram` 可查看本机版。项目配置使用测试号，试用时可在导入界面选择测试号。
- 网页和小程序共用 `miniprogram/data` 题库与标签、`miniprogram/utils/scoring.js` 评分和 `miniprogram/utils/guide.js` 报告依据与行动逻辑。
- 网页可以在首页打开示例报告。自己的答题与行动进度仅保存在当前设备。小程序的个人云环境与云函数留在原始备份。

## 本地构建

从仓库根目录执行：

```bash
node --test zangmian/tests/assessment.test.cjs
node zangmian/build.cjs
```

构建后的静态体验文件位于 `zangmian/dist`。小程序端使用原生 WXML、WXSS 与 JavaScript；网页端直接使用静态文件。规则匹配用于个人反思，匹配数反映选项归类，结果没有经过心理测量校准。
