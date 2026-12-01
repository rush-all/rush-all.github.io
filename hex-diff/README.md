# hex-diff

纯前端的 HEX 文件比较工具，用于 MCU / 固件开发时快速定位两个烧录文件的差异。

**在线使用：** https://rush-all.github.io/

## 功能

- 拖拽或点击上传两个文件（`.hex` / `.txt`）
- 逐行对齐比较，按 **Intel HEX**、**Motorola S-Record**、通用十六进制三种格式解析
- 差异行内做**字节级高亮**，直接看到哪个字节变了
- 统计相同 / 差异 / 新增 / 删除行数与相似度
- 支持「全部」/「仅差异」视图切换、一键导出文本报告
- 全程在浏览器本地执行，**文件不会上传到任何服务器**

## 本地运行

项目使用 ES Module，需通过 HTTP 访问（直接双击 `index.html` 会因为 CORS 无法加载模块）：

```bash
python -m http.server 8000
# 或
npx serve .
```

然后打开 http://localhost:8000

## 项目结构

```
index.html        页面结构（无框架，纯语义化标签）
style.css         全部样式（CSS 变量 + Grid，深色终端主题）
main.js           应用入口：事件绑定、文件读取调度、报告导出
fileHandler.js    文件读取与行解析
hexComparator.js  比较核心：逐行对齐 + 字节级差异提取
uiController.js   视图更新：文件信息、统计、diff 渲染、过滤状态
```

分层约定：`main.js` 只做流程编排，不碰 DOM 细节；DOM 操作统一收敛在 `uiController.js`；比较算法不依赖 DOM，便于单测。

## 支持的格式

| 格式 | 示例 | 说明 |
| --- | --- | --- |
| Intel HEX | `:10010000214601360121470136007EFE09D21901` | 按字节解析，跳过 `:` 校验位对齐 |
| Motorola S-Record | `S1137AF00A0A0D0000000000000000000000000061` | 跳过类型与长度字段后按字节解析 |
| 通用十六进制 | `00 01 02 0A FF` | 提取所有十六进制字符，两两成组 |

## License

MIT
