import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, canonical, keywords }) {
  const defaultTitle = "HEQA Solutions — #1 Cameroon Exam Prep App";
  const defaultDescription = "Access 50,000+ past questions with expert solutions for HND, GCE Advanced Level, GCE Ordinary Level exams in Cameroon.";
  
  return (
    <Helmet>
      <title>{title ? `${title} | HEQA Solutions` : defaultTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      {canonical && <link rel="canonical" href={canonical} />}
      
      <meta property="og:title" content={title ? `${title} | HEQA Solutions` : defaultTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      {canonical && <meta property="og:url" content={canonical} />}
      
      <meta name="twitter:title" content={title ? `${title} | HEQA Solutions` : defaultTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
    </Helmet>
  );
}
