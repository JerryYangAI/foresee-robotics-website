# 视频文件上传说明 / Video Upload Instructions

## 中文说明

### 如何上传视频

请将以下三个视频文件上传到此目录（`public/videos/`）：

1. **座椅飞拍机器人** → 重命名为：`seat-fly-scan.mp4`
2. **熨烫机器人** → 重命名为：`ironing-robot.mp4`
3. **制动盘检测机器人** → 重命名为：`brake-disc-inspection.mp4`

### 上传方式

#### 方式1：通过Replit文件管理器（推荐）
1. 在左侧文件树中找到 `public/videos/` 文件夹
2. 直接拖拽视频文件到此文件夹
3. 确保文件名与上面列出的名称完全一致

#### 方式2：通过Replit对象存储
如果视频文件太大（超过300MB），建议使用Replit的对象存储服务：
- 联系开发人员设置对象存储集成
- 上传后需要更新 `src/data/videos.ts` 中的视频URL

### 文件要求

- **格式**：MP4（推荐）、WebM、MOV等浏览器支持的格式
- **大小**：建议每个文件不超过200MB以获得最佳加载性能
- **编码**：H.264视频编码 + AAC音频编码（最佳兼容性）

### 注意事项

⚠️ 视频文件已添加到 `.gitignore`，不会被提交到Git仓库。这是为了：
- 避免仓库体积过大
- 防止超出Git LFS限制
- 提高代码推送速度

---

## English Instructions

### How to Upload Videos

Please upload the following three video files to this directory (`public/videos/`):

1. **Seat Fly-Scan Robot** → Rename to: `seat-fly-scan.mp4`
2. **Ironing Robot** → Rename to: `ironing-robot.mp4`
3. **Brake Disc Inspection Robot** → Rename to: `brake-disc-inspection.mp4`

### Upload Methods

#### Method 1: Via Replit File Manager (Recommended)
1. Locate the `public/videos/` folder in the left file tree
2. Drag and drop your video files into this folder
3. Ensure filenames match exactly as listed above

#### Method 2: Via Replit Object Storage
If your video files are too large (over 300MB), consider using Replit's object storage:
- Contact the developer to set up object storage integration
- After upload, update video URLs in `src/data/videos.ts`

### File Requirements

- **Format**: MP4 (recommended), WebM, MOV, or other browser-supported formats
- **Size**: Recommended maximum 200MB per file for optimal loading performance
- **Encoding**: H.264 video codec + AAC audio codec (best compatibility)

### Important Notes

⚠️ Video files are added to `.gitignore` and will not be committed to the Git repository. This is to:
- Prevent repository bloat
- Avoid exceeding Git LFS limits
- Improve code push performance

---

## 技术支持 / Technical Support

如有问题，请联系开发团队。
For questions, please contact the development team.
