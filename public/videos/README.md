# 产品演示视频 / Product Demo Videos

## 📹 视频列表 / Video List

| 视频名称 | 文件名 | 大小 | 用途 |
|---------|--------|------|------|
| 座椅飞拍机器人 | `seat-fly-scan.mp4` | 150MB | 展示汽车座椅质量检测的高速自动化系统 |
| 熨烫机器人 | `ironing-robot.mp4` | 81MB | 展示座椅表面处理的智能熨烫技术 |
| 制动盘检测机器人 | `brake-disc-inspection.mp4` | 32MB | 展示制动盘质量检测的自动化解决方案 |

**总大小：263MB**

---

## 🚨 重要更新 / Important Update

### ✅ 当前状态 / Current Status
视频文件已从 `.gitignore` 中移除，现在可以提交到 Git 仓库用于生产环境部署。

Video files have been removed from `.gitignore` and can now be committed to the Git repository for production deployment.

### ⚠️ 长期建议 / Long-term Recommendation
由于视频文件较大（总计263MB），**强烈建议使用 CDN/对象存储服务**：

Due to large file sizes (total 263MB), **we strongly recommend using CDN/Object Storage**:

1. **阿里云 OSS** / Alibaba Cloud OSS（推荐 - 国内访问快）
2. **腾讯云 COS** / Tencent Cloud COS
3. **七牛云** / Qiniu Cloud

📖 **详细迁移指南 / Migration Guide**: [CDN-DEPLOYMENT-GUIDE.md](./CDN-DEPLOYMENT-GUIDE.md)

---

## 📦 部署说明 / Deployment Instructions

### 方式1：直接部署（当前方案）/ Method 1: Direct Deployment (Current)

```bash
# 提交视频文件 / Commit video files
git add public/videos/*.mp4
git commit -m "Add product demo videos for production deployment"
git push

# 在您的托管平台重新部署 / Redeploy on your hosting platform
# (Vercel/Netlify/自建服务器等)
```

### 方式2：使用 CDN（推荐）/ Method 2: Use CDN (Recommended)

1. 上传视频到 CDN / Upload videos to CDN
2. 修改 `src/data/videos.ts` 中的 `videoUrl` / Update `videoUrl` in `src/data/videos.ts`
3. 从 Git 删除视频文件 / Remove videos from Git
4. 重新部署 / Redeploy

---

## 🎬 视频规格 / Video Specifications

- **格式 / Format**: MP4 (H.264 + AAC)
- **用途 / Usage**: Solutions 页面产品展示 / Product showcase on Solutions page
- **显示位置 / Display**: VideoShowcase 组件 / VideoShowcase component

---

## 📝 更新视频 / Update Videos

如需更新或添加新视频 / To update or add new videos:

1. 将新视频放入此目录 / Place new videos in this directory
2. 命名规范 / Naming convention: 使用小写字母和连字符 / Use lowercase and hyphens (e.g., `new-product.mp4`)
3. 更新 `src/data/videos.ts` 文件 / Update `src/data/videos.ts`
4. 提交更改并重新部署 / Commit changes and redeploy

---

## 🔗 使用位置 / Used In

这些视频在以下页面中使用 / These videos are used in:
- `/solutions` - 解决方案页面的视频展示区 / Video showcase section

---

## 💡 优化建议 / Optimization Tips

1. **使用 CDN 加速** / Use CDN: 提升国内外访问速度 / Improve global access speed
2. **视频压缩** / Video compression: 在不影响质量的前提下减小文件大小 / Reduce file size without quality loss
3. **多格式支持** / Multi-format: 提供 WebM 格式作为备选 / Provide WebM as fallback
4. **缩略图** / Thumbnails: 为每个视频生成预览缩略图 / Generate preview thumbnails
5. **流式传输** / Streaming: 考虑使用 HLS/DASH 协议 / Consider HLS/DASH protocols

---

## 📧 技术支持 / Technical Support

如有问题，请联系 / For questions, please contact:
- 邮箱 / Email: liuhuan@foreseerobotics.com
- 网站 / Website: https://www.foreseerobotics.com
