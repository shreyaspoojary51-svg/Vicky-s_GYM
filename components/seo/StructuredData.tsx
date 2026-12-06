import React from 'react';
import type { JsonLdObject } from '@/lib/seo';
import { PUBLIC_LAUNCH_ENABLED } from '@/lib/runtime-config';

interface StructuredDataProps {
  data: JsonLdObject | JsonLdObject[];
}

export function StructuredData({ data }: StructuredDataProps) {
  if (!PUBLIC_LAUNCH_ENABLED) return null;

  const payload = Array.isArray(data) ? data : [data];
  return (
    <>
      {payload.map((entry, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(entry).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  );
}
