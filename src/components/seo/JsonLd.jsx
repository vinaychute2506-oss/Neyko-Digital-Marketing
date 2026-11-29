// src/components/seo/JsonLd.jsx
// Renders JSON-LD structured data as a <script type="application/ld+json"> tag
// Usage: <JsonLd data={schemaObject} />
// Safe: dangerouslySetInnerHTML is intentional for JSON-LD injection

export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
