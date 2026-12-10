import { getTranslations } from 'next-intl/server';

export default async function AiQuantumSecurityContent() {
  const t = await getTranslations('modal.aiQuantumSecurity');

  return (
    <article className="max-w-3xl space-y-8 leading-7 break-keep">
      <div className="space-y-3">
        <p className="whitespace-pre-line">{t('greeting')}</p>
        <p className="whitespace-pre-line">{t('intro')}</p>
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">{t('trendsHeading')}</h2>
        <p className="whitespace-pre-line">{t('trendsStatus')}</p>
        <p>{t('trendsOutlook')}</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">{t('exposureHeading')}</h2>
        <p className="whitespace-pre-line">{t('exposureRule')}</p>
        <p>{t('exposureAction')}</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">{t('infraHeading')}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{t('hsmLabel')}</strong>: {t('hsmText')}</li>
          <li><strong>{t('auditLabel')}</strong>: {t('auditText')}</li>
          <li><strong>{t('monitoringLabel')}</strong>: {t('monitoringText')}</li>
        </ul>
      </section>
      <div className="space-y-3">
        <p>{t('contact')}</p>
        <p>{t('closing')}</p>
        <p className="whitespace-pre-line">{t('thanks')}</p>
      </div>
    </article>
  );
}
