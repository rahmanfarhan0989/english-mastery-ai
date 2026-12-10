import React from 'react';
import { SeoHead } from '../../components/SeoHead';
import { PlacementTest } from '../../features/placement/PlacementTest';

export const FreeTestPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <SeoHead
        title="Free English Level Test (15-Min Placement) | English Mastery AI"
        description="Take our free 15-minute English placement test covering vocabulary, grammar, listening, and speaking."
      />
      <PlacementTest />
    </div>
  );
};
