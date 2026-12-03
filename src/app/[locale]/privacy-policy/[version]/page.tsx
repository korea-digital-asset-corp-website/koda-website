import { notFound } from 'next/navigation';
import { getVersionBySlug } from '@/data/privacy-policy/versions';
import V5PrivacyPolicyContent from '@/data/privacy-policy/content/v5';
import V4PrivacyPolicyContent from '@/data/privacy-policy/content/v4';
import V3PrivacyPolicyContent from '@/data/privacy-policy/content/v3';
import V2PrivacyPolicyContent from '@/data/privacy-policy/content/v2';
import V1PrivacyPolicyContent from '@/data/privacy-policy/content/v1';
import V0PrivacyPolicyContent from '@/data/privacy-policy/content/v0';
import AdditionalProvisions from '@/components/privacy-policy/AdditionalProvisions';
import RevisionHistorySelect from '@/components/privacy-policy/RevisionHistorySelect';
import { getTranslations } from 'next-intl/server';
import V10PrivacyPolicyContent from '@/data/privacy-policy/content/v10';
import V9PrivacyPolicyContent from '@/data/privacy-policy/content/v9';
import V8PrivacyPolicyContent from '@/data/privacy-policy/content/v8';
import V7PrivacyPolicyContent from '@/data/privacy-policy/content/v7';
import V6PrivacyPolicyContent from '@/data/privacy-policy/content/v6';

interface PageProps {
  params: Promise<{
    // 시행일(2026-05-22) 또는 기존 버전 주소(v9)
    version: string;
  }>;
}

const VersionedPrivacyPolicyPage = async ({ params }: PageProps) => {
  const t = await getTranslations('privacyPolicy');
  const { version: slug } = await params;
  const versionData = getVersionBySlug(slug);
  if (!versionData) notFound();

  const getContentComponent = (version: string) => {
    switch (version) {
      case 'v10':
        return <V10PrivacyPolicyContent />;
      case 'v9':
        return <V9PrivacyPolicyContent />;
      case 'v8':
        return <V8PrivacyPolicyContent />;
      case 'v7':
        return <V7PrivacyPolicyContent />;
      case 'v6':
        return <V6PrivacyPolicyContent />;
      case 'v5':
        return <V5PrivacyPolicyContent />;
      case 'v4':
        return <V4PrivacyPolicyContent />;
      case 'v3':
        return <V3PrivacyPolicyContent />;
      case 'v2':
        return <V2PrivacyPolicyContent />;
      case 'v1':
        return <V1PrivacyPolicyContent />;
      case 'v0':
        return <V0PrivacyPolicyContent />;
      default:
        return <V10PrivacyPolicyContent />;
    }
  };

  return (
    <section className="max-w-[1440px] w-full mt-32 mb-20 lg:mb-[180px] px-5 lg:px-[200px] mx-auto whitespace-pre-line">
      <h1 className="text-headline-sm lg:text-headline-lg mb-14 lg:mb-[120px] font-bold">{t('title')}</h1>
      {getContentComponent(versionData.version)}
      <AdditionalProvisions version={versionData} />
      <RevisionHistorySelect currentVersion={versionData.version} />
    </section>
  );
};

export default VersionedPrivacyPolicyPage;
