'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { getAllVersions, getPolicyPath } from '@/data/privacy-policy/versions';

interface RevisionHistorySelectProps {
  currentVersion: string;
}

// 개정이력은 시행일(YYYY.MM.DD)로만 표시한다. 버전 번호는 소스코드에서만 쓴다.
const RevisionHistorySelect = ({ currentVersion }: RevisionHistorySelectProps) => {
  const t = useTranslations('privacyPolicy.revisionHistory');
  const router = useRouter();
  const versions = getAllVersions();

  const handleChange = (versionId: string) => {
    const selected = versions.find((v) => v.version === versionId);
    if (selected) router.push(getPolicyPath(selected));
  };

  return (
    <div className="mt-12">
      <label htmlFor="privacy-policy-revision" className="block text-title-md lg:text-headline-xs font-bold mb-3">
        {t('label')}
      </label>
      <div className="relative w-full sm:w-[240px]">
        <select
          id="privacy-policy-revision"
          value={currentVersion}
          onChange={(event) => handleChange(event.target.value)}
          className="w-full appearance-none rounded-[4px] border border-gray-200 bg-white py-3 pl-4 pr-11 text-body-sm lg:text-body-lg text-gray-700 cursor-pointer hover:border-primary-700 focus:border-primary-700 focus:outline-none transition-colors"
        >
          {versions.map((version) => (
            <option key={version.version} value={version.version}>
              {version.effectiveDate}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-700"
        >
          <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};

export default RevisionHistorySelect;
