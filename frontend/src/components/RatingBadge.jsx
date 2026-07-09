import React from 'react';
import { ratingTier } from '../api/hospitalApi';

const TIER_LABEL = {
  good: 'Well rated',
  mid: 'Fair',
  low: 'Needs review',
};

export default function RatingBadge({ rating }) {
  const tier = ratingTier(rating);
  return (
    <span className={`tier-badge tier-${tier}`} title={TIER_LABEL[tier]}>
      ★ {rating}
    </span>
  );
}
