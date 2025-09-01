import { notFound } from "next/navigation";
import { pagesApi } from "@/lib/data";

interface PageProps {
  params: {
    slug: string;
  };
}

export default function DynamicPage({ params }: PageProps) {
  const page = pagesApi.getBySlug(params.slug);
  
  if (!page) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">{page.title}</h1>
          {page.metaDescription && (
            <p className="text-xl text-muted-foreground mt-4">{page.metaDescription}</p>
          )}
        </div>
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <div dangerouslySetInnerHTML={{ __html: page.content.replace(/\n/g, '<br />') }} />
        </div>
      </div>
    </div>
  );
}
