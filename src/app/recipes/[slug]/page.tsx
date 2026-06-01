import { RecipeDetail } from "@/components/recipes/RecipeDetail";

/**
 * Dynamic route for a single recipe — params are a Promise in Next.js 16.
 */
export default async function Page(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  return <RecipeDetail slug={slug} />;
}
