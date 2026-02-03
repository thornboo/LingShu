import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type FeatureItem = {
  key: string;
  title: ReactNode;
  description: ReactNode;
};

const FEATURES: FeatureItem[] = [
  {
    key: 'ideCore',
    title: <Translate id="homepage.features.ideCore.title">IDE Core</Translate>,
    description: (
      <Translate id="homepage.features.ideCore.description">
        Monaco Editor + xterm.js + 文件树 + 版本控制，开箱即用的专业开发环境。
      </Translate>
    ),
  },
  {
    key: 'zeroConfig',
    title: <Translate id="homepage.features.zeroConfig.title">Zero Config</Translate>,
    description: (
      <Translate id="homepage.features.zeroConfig.description">
        减少工具配置与工作流搭建成本，把时间留给编码与交付。
      </Translate>
    ),
  },
  {
    key: 'intelligentWorkflow',
    title: (
      <Translate id="homepage.features.intelligentWorkflow.title">Intelligent Workflow</Translate>
    ),
    description: (
      <Translate id="homepage.features.intelligentWorkflow.description">
        面向多 Agent 并行协作的工作流编排：拆解任务、协同执行、持续推进。
      </Translate>
    ),
  },
  {
    key: 'qualityControl',
    title: <Translate id="homepage.features.qualityControl.title">Quality Control</Translate>,
    description: (
      <Translate id="homepage.features.qualityControl.description">
        从流式代码审查到质量门禁，把可靠性内建到每一步开发过程。
      </Translate>
    ),
  },
];

const STACK_BADGES = [
  {
    alt: 'Electron',
    src: 'https://img.shields.io/badge/Electron-39-47848F?logo=electron&logoColor=white',
  },
  {
    alt: 'React',
    src: 'https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white',
  },
  {
    alt: 'TypeScript',
    src: 'https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white',
  },
  {
    alt: 'Tailwind CSS',
    src: 'https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white',
  },
  {
    alt: 'pnpm',
    src: 'https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white',
  },
  {
    alt: 'Biome',
    src: 'https://img.shields.io/badge/Biome-lint-60A5FA?logo=biome&logoColor=white',
  },
  {
    alt: 'License',
    src: 'https://img.shields.io/badge/License-MIT-green',
  },
] as const;

function FeatureCard({ title, description }: FeatureItem) {
  return (
    <div className={clsx('col col--6', styles.featureCol)}>
      <div className={clsx('card', styles.featureCard)}>
        <div className="card__body">
          <Heading as="h3" className={styles.featureTitle}>
            {title}
          </Heading>
          <p className={styles.featureDescription}>{description}</p>
        </div>
      </div>
    </div>
  );
}

function HomepageHeader(): ReactNode {
  const logoUrl = useBaseUrl('img/logo.png');
  const gettingStartedPath = '/docs/guide/getting-started';

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img
          className={styles.heroLogo}
          src={logoUrl}
          alt="LingShu Logo"
          width={120}
          height={120}
          loading="eager"
        />
        <Heading as="h1" className="hero__title">
          <Translate id="homepage.hero.title">LingShu 灵枢</Translate>
        </Heading>
        <p className="hero__subtitle">
          <Translate id="homepage.hero.tagline">极简主义的多 Agent 协作编排框架</Translate>
        </p>
        <p className={styles.heroDescription}>
          <Translate id="homepage.hero.description">
            让用户只需要将想法转为现实，无需考虑底层工具配置和工作流搭建。
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to={gettingStartedPath}>
            <Translate id="homepage.hero.cta.gettingStarted">快速开始</Translate>
          </Link>
          <Link
            className={clsx('button button--outline button--lg', styles.secondaryCta)}
            href="https://github.com/thornboo/LingShu"
          >
            GitHub
          </Link>
        </div>
        <div className={styles.badgesRow} aria-label="Tech stack badges">
          {STACK_BADGES.map((badge) => (
            <img key={badge.src} className={styles.badge} src={badge.src} alt={badge.alt} />
          ))}
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      description={translate({
        id: 'homepage.meta.description',
        message: '极简主义的多 Agent 协作编排框架',
      })}
    >
      <HomepageHeader />
      <main>
        <section className={styles.featuresSection}>
          <div className="container">
            <div className={clsx('row', styles.featuresRow)}>
              {FEATURES.map((feature) => (
                <FeatureCard key={feature.key} {...feature} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
