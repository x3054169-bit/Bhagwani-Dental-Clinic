import { Helmet } from 'react-helmet-async';

export default function SEO() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Bhagwani Dental Clinic & Implant Center",
    "image": "https://ais-dev-uftv7pzm4yi5l62t67roo4-86340984706.asia-east1.run.app/logo.png",
    "@id": "",
    "url": "https://ais-dev-uftv7pzm4yi5l62t67roo4-86340984706.asia-east1.run.app",
    "telephone": "+919893050515",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "9, Annapurna Rd, near ICICI Bank, Usha Nagar Main, Usha Nagar",
      "addressLocality": "Indore",
      "postalCode": "452009",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 22.7188977,
      "longitude": 75.8342426
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "14:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "17:30",
        "closes": "21:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "113"
    }
  };

  return (
    <Helmet>
      <title>Bhagwani Dental Clinic & Implant Center | Best Dentist in Indore</title>
      <meta name="description" content="Bhagwani Dental Clinic & Implant Center by Dr. Himanshu Bhagwani in Indore. Specialized in RCT, Implants, Braces, and Painless Dentistry. Book an appointment today!" />
      <meta name="keywords" content="Dental clinic in Indore, Best dentist in Usha Nagar, Root canal treatment Indore, Dental implant Indore, Dr. Himanshu Bhagwani, Bhagwani Dental Clinic, Painless Dentist Indore" />
      <link rel="canonical" href="https://ais-dev-uftv7pzm4yi5l62t67roo4-86340984706.asia-east1.run.app" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://ais-dev-uftv7pzm4yi5l62t67roo4-86340984706.asia-east1.run.app" />
      <meta property="og:title" content="Bhagwani Dental Clinic & Implant Center | Dr. Himanshu Bhagwani" />
      <meta property="og:description" content="Advanced Dental Care with Precision & Comfort in Indore. 5.0 Rated Clinic. Specialized in RCT, Implants, and Cosmetic Dentistry." />
      <meta property="og:image" content="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://ais-dev-uftv7pzm4yi5l62t67roo4-86340984706.asia-east1.run.app" />
      <meta property="twitter:title" content="Bhagwani Dental Clinic & Implant Center | Dr. Himanshu Bhagwani" />
      <meta property="twitter:description" content="Advanced Dental Care with Precision & Comfort in Indore. 5.0 Rated Clinic." />
      <meta property="twitter:image" content="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop" />

      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
}
