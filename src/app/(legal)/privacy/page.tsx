import React from 'react';
import { Container } from '@/components/ui/Container';

const lastUpdated = '2025-01-27';

export const metadata = {
  title: 'Privacy Policy | Foresee Embodied Intelligence',
  description: 'Privacy policy for Foresee Embodied Intelligence Co., Ltd.',
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // PRIVACY</div>
        <Container>
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              <span className="block">Privacy Policy</span>
              <span className="mt-2 block text-space-body">
                隐私政策
              </span>
            </h1>
            <p className="mt-4 text-sm text-space-secondary">
              Last updated: {lastUpdated} / 最后更新：{lastUpdated}
            </p>
          </div>
        </Container>
      </section>

      <section className="relative" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // POLICY</div>
        <Container>
          <div className="prose prose-lg mx-auto max-w-4xl">
            <h2>English</h2>

            <h3>1. Information We Collect</h3>
            <p>
              We collect information that you provide directly to us, including:
            </p>
            <ul>
              <li>Name and contact information when you fill out forms</li>
              <li>Company information for business inquiries</li>
              <li>
                Technical information such as browser type and IP address for
                analytics
              </li>
            </ul>

            <h3>2. How We Use Your Information</h3>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send you information about our products and services</li>
              <li>
                Improve our website and services through analytics (via Vercel
                Analytics)
              </li>
              <li>Comply with legal obligations</li>
            </ul>

            <h3>3. Analytics & Cookies</h3>
            <p>
              We use Vercel Analytics to understand how visitors use our website.
              This service uses minimal, privacy-focused analytics that do not
              track individual users across sites. No invasive tracking cookies
              are used by default.
            </p>
            <p>
              You can control your cookie preferences through your browser
              settings.
            </p>

            <h3>4. Data Security</h3>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction.
            </p>

            <h3>5. Your Rights</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to processing of your data</li>
            </ul>

            <h3>6. Contact Us</h3>
            <p>
              If you have questions about this privacy policy, please contact us
              at contact@foresee-ai.com
            </p>

            <hr className="my-12" />

            <h2>中文</h2>

            <h3>1. 我们收集的信息</h3>
            <p>我们收集您直接向我们提供的信息，包括：</p>
            <ul>
              <li>您填写表单时提供的姓名和联系信息</li>
              <li>商业咨询的公司信息</li>
              <li>用于分析的技术信息，如浏览器类型和IP地址</li>
            </ul>

            <h3>2. 我们如何使用您的信息</h3>
            <p>我们使用收集的信息来：</p>
            <ul>
              <li>回复您的询问并提供客户支持</li>
              <li>向您发送有关我们产品和服务的信息</li>
              <li>通过分析（通过Vercel Analytics）改进我们的网站和服务</li>
              <li>遵守法律义务</li>
            </ul>

            <h3>3. 分析和Cookie</h3>
            <p>
              我们使用Vercel
              Analytics来了解访问者如何使用我们的网站。该服务使用最小化、注重隐私的分析，不会跨网站跟踪个人用户。默认情况下不使用侵入性跟踪Cookie。
            </p>
            <p>您可以通过浏览器设置控制Cookie首选项。</p>

            <h3>4. 数据安全</h3>
            <p>
              我们实施适当的技术和组织措施，以保护您的个人信息免受未经授权的访问、更改、披露或销毁。
            </p>

            <h3>5. 您的权利</h3>
            <p>您有权：</p>
            <ul>
              <li>访问您的个人数据</li>
              <li>更正不准确的数据</li>
              <li>请求删除您的数据</li>
              <li>反对处理您的数据</li>
            </ul>

            <h3>6. 联系我们</h3>
            <p>
              如果您对本隐私政策有疑问，请通过contact@foresee-ai.com联系我们
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
