'use client';

import { track } from '@vercel/analytics';

// Custom event tracking functions for Leelo's Adventure
export const trackVideoClick = (videoId: string, videoTitle: string) => {
  track('video_click', {
    video_id: videoId,
    video_title: videoTitle,
    section: 'adventures'
  });
};

export const trackNewsletterSignup = (method: 'modal' | 'button') => {
  track('newsletter_signup', {
    method: method,
    source: 'leelos_adventure'
  });
};

export const trackYouTubeRedirect = () => {
  track('youtube_redirect', {
    destination: 'leelos_adventure_channel'
  });
};

export const trackSectionView = (sectionName: string) => {
  track('section_view', {
    section: sectionName,
    page: 'home'
  });
};

export const trackEmailModal = (action: 'open' | 'close' | 'submit') => {
  track('email_modal', {
    action: action,
    source: 'leelos_adventure'
  });
};
