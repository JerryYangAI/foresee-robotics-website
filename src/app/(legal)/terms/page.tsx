import React from 'react';
import { Container } from '@/components/ui/Container';

const lastUpdated = '2025-01-27';

export const metadata = {
  title: 'Terms of Service | Foresee Embodied Intelligence',
  description: 'Terms of service for Foresee Embodied Intelligence Co., Ltd.',
};

export default function TermsPage() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // TERMS</div>
        <Container>
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              <span className="block">Terms of Service</span>
              <span className="mt-2 block text-space-body">
                服务条款
              </span>
            </h1>
            <p className="mt-4 text-sm text-space-secondary">
              Last updated: {lastUpdated} / 最后更新：{lastUpdated}
            </p>
          </div>
        </Container>
      </section>

      <section className="relative" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // AGREEMENT</div>
        <Container>
          <div className="prose prose-lg mx-auto max-w-4xl">
            <h2>English</h2>

            <h3>1. Acceptance of Terms</h3>
            <p>
              By accessing and using this website, you accept and agree to be
              bound by the terms and provisions of this agreement. If you do not
              agree to these terms, please do not use this website.
            </p>

            <h3>2. Use License</h3>
            <p>
              Permission is granted to temporarily access the materials on
              Foresee Embodied Intelligence's website for personal, non-commercial
              transitory viewing only. This is the grant of a license, not a
              transfer of title.
            </p>
            <p>Under this license, you may not:</p>
            <ul>
              <li>Modify or copy the materials</li>
              <li>
                Use the materials for any commercial purpose or public display
              </li>
              <li>
                Attempt to reverse engineer any software contained on the website
              </li>
              <li>
                Remove any copyright or proprietary notations from the materials
              </li>
            </ul>

            <h3>3. Disclaimer</h3>
            <p>
              The materials on Foresee Embodied Intelligence's website are
              provided on an 'as is' basis. We make no warranties, expressed or
              implied, and hereby disclaim all other warranties including, without
              limitation, implied warranties of merchantability or fitness for a
              particular purpose.
            </p>

            <h3>4. Limitations</h3>
            <p>
              In no event shall Foresee Embodied Intelligence or its suppliers be
              liable for any damages arising out of the use or inability to use
              the materials on our website.
            </p>

            <h3>5. Revisions</h3>
            <p>
              Foresee Embodied Intelligence may revise these terms of service at
              any time without notice. By using this website, you agree to be
              bound by the current version of these terms.
            </p>

            <h3>6. Contact</h3>
            <p>
              Questions about the Terms of Service should be sent to us at
              legal@foresee-ai.com
            </p>

            <hr className="my-12" />

            <h2>中文</h2>

            <h3>1. 接受条款</h3>
            <p>
              访问和使用本网站即表示您接受并同意受本协议条款和规定的约束。如果您不同意这些条款，请不要使用本网站。
            </p>

            <h3>2. 使用许可</h3>
            <p>
              授予您临时访问前瞻具身智能网站上的材料的权限，仅用于个人、非商业性的临时查看。这是许可证的授予，而非所有权的转让。
            </p>
            <p>在此许可下，您不得：</p>
            <ul>
              <li>修改或复制材料</li>
              <li>将材料用于任何商业目的或公开展示</li>
              <li>尝试对网站上包含的任何软件进行反向工程</li>
              <li>从材料中删除任何版权或专有标记</li>
            </ul>

            <h3>3. 免责声明</h3>
            <p>
              前瞻具身智能网站上的材料按"原样"提供。我们不作任何明示或暗示的保证，特此否认所有其他保证，包括但不限于适销性或特定用途适用性的暗示保证。
            </p>

            <h3>4. 责任限制</h3>
            <p>
              在任何情况下，前瞻具身智能或其供应商均不对因使用或无法使用我们网站上的材料而产生的任何损害承担责任。
            </p>

            <h3>5. 修订</h3>
            <p>
              前瞻具身智能可能随时修订这些服务条款，恕不另行通知。使用本网站即表示您同意受这些条款的当前版本约束。
            </p>

            <h3>6. 联系</h3>
            <p>有关服务条款的问题请发送至legal@foresee-ai.com</p>
          </div>
        </Container>
      </section>
    </>
  );
}
