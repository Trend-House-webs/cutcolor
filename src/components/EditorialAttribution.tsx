import React from 'react';
import { CREATOR_PROFILE, EDITORIAL_ROUTES } from '../config/editorial';

interface EditorialAttributionProps {
  routePath: string;
}

export const EditorialAttribution: React.FC<EditorialAttributionProps> = ({ routePath }) => {
  const routeMeta = EDITORIAL_ROUTES[routePath];
  const lastReviewed = routeMeta?.lastReviewedDisplay || 'December 4, 2026';
  const isoModified = routeMeta?.dateModified || '2026-12-04';

  return (
    <p className="mt-4 text-[13px] text-[#4B5563] leading-relaxed">
      Built &amp; reviewed by{' '}
      <a
        href={CREATOR_PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#4F46E5] font-medium hover:underline"
      >
        {CREATOR_PROFILE.name}
      </a>{' '}
      <span aria-hidden="true">•</span> Last reviewed:{' '}
      <time dateTime={isoModified} className="font-medium text-[#111827]">
        {lastReviewed}
      </time>
    </p>
  );
};
