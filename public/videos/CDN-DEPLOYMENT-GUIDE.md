# 视频文件 CDN 部署指南

## 当前状态
视频文件总大小：**263MB**（座椅飞拍150MB + 熨烫81MB + 制动盘32MB）

## ⚠️ 问题说明
将大文件直接提交到 Git 仓库会导致：
- 仓库体积膨胀，克隆速度变慢
- 部署时间增加
- Git 历史记录永久占用空间
- 超过某些托管平台的文件大小限制

## 🎯 推荐解决方案：使用 CDN/对象存储

### 方案A：阿里云 OSS（推荐 - 国内访问速度快）

#### 1. 创建 OSS 存储桶
```bash
# 登录阿里云控制台
# 创建 OSS Bucket
# 区域建议：华东-杭州或华北-北京
# 访问控制：公共读
```

#### 2. 上传视频文件
```bash
# 使用阿里云 OSS 工具上传
ossutil cp public/videos/seat-fly-scan.mp4 oss://your-bucket/videos/
ossutil cp public/videos/ironing-robot.mp4 oss://your-bucket/videos/
ossutil cp public/videos/brake-disc-inspection.mp4 oss://your-bucket/videos/
```

#### 3. 获取 CDN 加速域名
- 绑定自定义域名：`cdn.foreseerobotics.com`
- 或使用 OSS 默认域名

#### 4. 更新代码中的视频 URL
修改 `src/data/videos.ts`：
```typescript
export const robotVideos: Video[] = [
  {
    id: 'seat-fly-scan',
    title: {
      en: 'Seat Fly-Scan Robot',
      zh: '座椅飞拍机器人',
    },
    videoUrl: 'https://cdn.foreseerobotics.com/videos/seat-fly-scan.mp4',
    // ... 其他配置
  },
  // ...
];
```

#### 5. 成本估算
- 存储费用：0.12元/GB/月 × 0.263GB ≈ 0.03元/月
- 流量费用：0.5元/GB（国内）
- 月度访问1000次估算：≈ 130元/月

---

### 方案B：腾讯云 COS

#### 1. 创建 COS 存储桶
```bash
# 登录腾讯云控制台
# 创建 COS Bucket
# 区域建议：广州或上海
# 访问权限：公有读私有写
```

#### 2. 上传文件并配置 CDN
```bash
coscmd upload public/videos/ videos/ -r
```

#### 3. 更新视频 URL
```typescript
videoUrl: 'https://cdn.foreseerobotics.com/videos/seat-fly-scan.mp4'
```

#### 4. 成本估算
与阿里云类似，略有差异

---

### 方案C：七牛云（国内性价比高）

#### 1. 创建存储空间
- 登录七牛云控制台
- 创建对象存储空间
- 选择华东/华北区域

#### 2. 上传并绑定域名
```bash
qshell qupload videos-config.json
```

#### 3. 成本
- 存储费用：免费额度10GB
- 流量费用：0.29元/GB

---

## 🚀 快速临时解决方案（当前已实施）

### 步骤1：提交视频到 Git
已从 `.gitignore` 中移除视频文件限制，现在可以提交：

```bash
git add public/videos/*.mp4
git commit -m "Add product demo videos for deployment"
git push
```

### 步骤2：重新部署
在您的部署平台（Vercel/Netlify/自建服务器）重新部署即可

### ⚠️ 注意事项
- 这只是临时方案
- 长期建议迁移到 CDN
- 如需更换视频，会增加 Git 仓库大小

---

## 📋 迁移到 CDN 的步骤清单

- [ ] 选择 CDN 服务商（阿里云/腾讯云/七牛云）
- [ ] 创建存储桶并配置公共读权限
- [ ] 上传视频文件到 CDN
- [ ] 获取视频的 CDN URL
- [ ] 修改 `src/data/videos.ts` 中的 `videoUrl`
- [ ] 测试视频播放
- [ ] 部署到生产环境
- [ ] 确认无误后，从 Git 仓库删除视频文件
- [ ] 重新添加到 `.gitignore`

---

## 🔗 相关链接

- [阿里云 OSS 文档](https://help.aliyun.com/product/31815.html)
- [腾讯云 COS 文档](https://cloud.tencent.com/document/product/436)
- [七牛云对象存储](https://www.qiniu.com/products/kodo)

---

## ❓ 需要帮助？

如果您需要帮助配置 CDN，可以联系：
- 阿里云客服：95187
- 腾讯云客服：4009100100
- 七牛云客服：400-808-9176
