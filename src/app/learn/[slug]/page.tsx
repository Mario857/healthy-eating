import { LessonDetail } from "@/components/learn/LessonDetail";

/**
 * Dynamic route for a single cooking-school lesson.
 * `params` is a Promise in Next.js 16 — always await it.
 */
export default async function Page(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  return <LessonDetail slug={slug} />;
}
