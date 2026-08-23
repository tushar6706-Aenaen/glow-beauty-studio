/**
 * Renders a JSON-LD `<script>` tag for the given structured-data object.
 * `data` should come from one of the builders in `@/lib/schema`.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
