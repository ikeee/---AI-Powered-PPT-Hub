# 智备讲堂 - AI 驱动的 PPT 资源中心

**智备讲堂** 是一个专为学校设计的现代化教学 PPT 资源管理平台。它旨在集中存储、管理和分享教学幻灯片，通过 AI 技术增强内容的发现性、分类和检索效率，从而帮助教师节省备课时间，促进优质教学资源的沉淀与共享。

本项目当前处于**前端原型阶段**，使用 React 和 TypeScript 构建，并直接调用 Google Gemini API 模拟后端数据交互，以快速验证核心功能和用户体验。

## 核心功能

- **AI 智能搜索**: 利用 Gemini API 的强大能力，根据用户输入的自然语言查询，动态生成匹配的 PPT 资源列表。
- **PPT 集中管理**: 提供一个清晰、美观的界面，以卡片形式展示所有 PPT 资源，一目了然。
- **便捷上传与 AI 辅助**: 拥有直观的上传表单，并能调用 AI 根据用户输入的标题和描述，自动生成相关关键词，简化了内容归档流程。
- **在线预览与详情**: 支持点击查看每个 PPT 的详细信息，并提供了一个模拟的在线预览窗口。（*注：当前为静态模拟，未来将集成真实的文件转换和预览功能*）。
- **响应式设计**: 界面兼容桌面和移动设备，确保在不同终端上都有一致的良好体验。
- **深色模式**: 支持浅色与深色模式切换，适应不同用户的视觉偏好。

## 技术栈 (当前原型)

- **前端框架**: [React](https://react.dev/) 19 (Hooks)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **UI 样式**: [Tailwind CSS](https://tailwindcss.com/)
- **AI 服务**: [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash`)
- **HTTP 请求**: `fetch` API

## 部署与运行 (本地开发环境)

请按照以下步骤在您的本地环境中运行此前端原型。

### 前提条件

1.  **Node.js**: 请确保您已安装 Node.js (建议版本 >= 18.0.0)。
2.  **包管理器**: 推荐使用 `pnpm`，也可以使用 `npm` 或 `yarn`。
3.  **Google Gemini API 密钥**: 您需要一个有效的 Google Gemini API 密钥才能使应用正常工作。

### 运行步骤

1.  **克隆仓库**
    ```bash
    git clone <your-repository-url>
    cd <repository-directory>
    ```

2.  **安装依赖**
    ```bash
    # 推荐使用 pnpm
    pnpm install

    # 或者使用 npm
    npm install
    ```

3.  **配置 API 密钥**

    应用通过环境变量 `process.env.API_KEY` 来获取 Gemini API 密钥。

    -   在 **AI Studio** 或类似的集成开发环境中，此环境变量通常会被平台自动注入，您无需额外配置。
    -   如果在**您自己的本地环境**中运行，您需要创建一个 `.env.local` 文件，并按以下格式添加您的密钥：
        ```
        # .env.local
        VITE_API_KEY=YOUR_GEMINI_API_KEY_HERE
        ```
        同时，需要将代码中 `process.env.API_KEY` 的引用改为 `import.meta.env.VITE_API_KEY` 以符合 Vite 的环境变量规范。

4.  **启动开发服务器**
    ```bash
    pnpm dev
    ```
    应用将启动在本地的一个端口上 (通常是 `http://localhost:5173`)。

5.  **访问应用**
    在浏览器中打开上述地址，即可开始使用。

## 如何使用

1.  **搜索**: 在顶部的搜索框中输入您想查找的教学内容，例如“高中物理牛顿定律”或“世界大战历史”，然后按回车键。应用将通过 AI 生成相关的 PPT 列表。
2.  **查看详情**: 点击任意一个 PPT 卡片，会弹出一个详细信息窗口。在这里您可以看到标题、描述、科目、年级、关键词等信息，并可以模拟下载。
3.  **上传新 PPT**:
    -   点击右上角的“上传”按钮。
    -   在弹出的表单中填写 PPT 的标题、科目、年级和描述。
    -   选择一个本地的 `.ppt` 或 `.pptx` 文件。
    -   填写完标题和描述后，可以点击“Suggest with AI”按钮，应用将自动为您生成推荐的关键词。
    -   点击“上传”按钮完成提交，新的 PPT 将会出现在列表的最前面。

## 未来规划 (最终架构)

当前的前端原型是实现完整项目的第一步。根据项目规划，最终的系统将是一个全栈应用，部署在群晖（Synology）DSM 的 Docker 环境中，其架构如下：

-   **后端**: Python + Django + Django REST Framework，提供健壮的 RESTful API。
-   **数据库**: PostgreSQL，通过 Docker 容器运行，数据持久化存储在群晖的共享文件夹中。
-   **文件存储**: 所有上传的 PPT 源文件和转换后的预览文件将直接存储在群晖的共享文件夹中，通过 Docker `bind mounts` 挂载到后端容器。
-   **PPT 预览服务**: 一个独立的 Docker 容器，内置 LibreOffice，通过一个轻量级的 Python API (如 Flask/FastAPI) 接收转换请求，将 PPT 实时转换为 PDF 格式，供前端预览。
-   **前端**: 当前的 React 应用，将进行适配以与真实的 Django 后端 API 对接。
-   **部署编排**: 使用 `docker-compose.yml` 文件统一管理和编排所有服务容器，实现一键部署。

---

感谢您的阅读！如有任何问题或建议，欢迎随时提出。