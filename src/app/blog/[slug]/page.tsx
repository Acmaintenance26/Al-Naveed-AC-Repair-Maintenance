import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { DraftNotice } from "@/components/DraftNotice";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PostCover } from "@/components/PostCover";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  formatPostDate,
  getPost,
  postHeadings,
  postPath,
  readingMinutes,
  visiblePosts,
  type PostBlock,
} from "@/content/posts";
import { postPhotos } from "@/content/media";
import { getService, servicePath } from "@/content/services";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

// Cache Components needs at least one entry, so an unused placeholder stands in when no
// article is visible. It resolves to the 404 page.
const PLACEHOLDER = "no-articles-yet";

export function generateStaticParams() {
  return visiblePosts.length > 0
    ? visiblePosts.map((p) => ({ slug: p.slug }))
    : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { robots: { index: false, follow: false } };
  return pageMetadata({
    title: post.title,
    // Long headlines go out without the brand suffix so search results do not cut them off.
    absoluteTitle: post.title.length > 52,
    description: post.description,
    path: postPath(post.slug),
    type: "article",
    publishedTime: post.publishedAt,
    noindex: post.status !== "published",
    image: postPhotos[post.slug]
      ? {
          url: postPhotos[post.slug].src,
          width: postPhotos[post.slug].width,
          height: postPhotos[post.slug].height,
          alt: postPhotos[post.slug].alt,
        }
      : undefined,
  });
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2 id={block.id}>{block.text}</h2>;
    case "ul":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="flex gap-4 rounded-lg border border-line border-l-2 border-l-gold bg-mist p-7">
          <Info
            size={22}
            strokeWidth={1.75}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-bronze"
          />
          <div>
            <p className="font-semibold text-navy">{block.title}</p>
            <p className="mt-2">{block.text}</p>
          </div>
        </aside>
      );
  }
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const headings = postHeadings(post);
  const related = post.relatedServices
    .map(getService)
    .filter((s) => s !== undefined);
  const others = visiblePosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Guides", path: "/blog" },
          { name: post.title, path: postPath(post.slug) },
        ]}
        title={post.title}
        lead={post.description}
      >
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-gold/30 pt-7 text-[0.9375rem]">
          <div className="flex gap-2">
            <dt className="text-white/60">By</dt>
            <dd className="font-semibold text-white">{post.author}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-white/60">Published</dt>
            <dd className="font-semibold text-white">
              <time dateTime={post.publishedAt}>
                {formatPostDate(post.publishedAt)}
              </time>
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-white/60">Reading time</dt>
            <dd className="font-semibold text-white">
              {readingMinutes(post)} minutes
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-white/60">Category</dt>
            <dd className="font-semibold text-white">{post.category}</dd>
          </div>
        </dl>
      </PageHero>

      <article className="section bg-white">
        <div className="shell grid gap-14 lg:grid-cols-[16rem_1fr] lg:gap-24">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            {headings.length >= 3 && (
              <nav
                aria-labelledby="toc-heading"
                className="rounded-lg border border-line bg-mist p-7"
              >
                <h2 id="toc-heading" className="eyebrow">
                  In this article
                </h2>
                <ol className="mt-5 grid gap-3 text-[0.9375rem]">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="text-ink transition-colors duration-300 ease-[var(--ease-out-soft)] hover:text-bronze"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>

          <div className="max-w-[44rem]">
            {post.status === "draft" && (
              <div className="mb-8">
                <DraftNotice />
              </div>
            )}
            <PostCover
              category={post.category}
              slug={post.slug}
              className="mb-12"
            />
            <div className="prose text-[1.0938rem] leading-[1.7]">
              {post.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>

            <section
              className="mt-16 border-t border-gold/40 pt-12"
              aria-labelledby="related-services"
            >
              <h2
                id="related-services"
                className="font-serif text-[1.375rem] font-medium tracking-[-0.01em]"
              >
                Services mentioned in this guide
              </h2>
              <ul className="mt-6">
                {related.map((s) => (
                  <li
                    key={s.slug}
                    className="border-t border-line last:border-b"
                  >
                    <Link
                      href={servicePath(s.slug)}
                      className="group flex items-start gap-4 py-6"
                    >
                      <ServiceIcon
                        name={s.icon}
                        size={24}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0 text-blue"
                      />
                      <span>
                        <span className="font-semibold text-navy transition-colors duration-300 ease-[var(--ease-out-soft)] group-hover:text-bronze">
                          {s.name}
                        </span>
                        <span className="t-small mt-1.5 block text-slate">
                          {s.summary}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="section bg-mist" aria-labelledby="more-guides">
          <div className="shell">
            <h2 id="more-guides" className="t-h2">
              More guides
            </h2>
            <span className="rule-gold mt-7" aria-hidden="true" />
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <article className="group relative h-full rounded-lg border border-line bg-white p-8 transition-colors duration-500 ease-[var(--ease-out-soft)] hover:border-gold">
                    <p className="eyebrow">{p.category}</p>
                    <h3 className="mt-3 font-serif text-[1.375rem] font-medium leading-tight tracking-[-0.01em]">
                      <Link
                        href={postPath(p.slug)}
                        className="after:absolute after:inset-0 after:rounded-lg transition-colors duration-500 ease-[var(--ease-out-soft)] group-hover:text-bronze"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <p className="t-small mt-4 text-slate">{p.description}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title="Still not sure what is wrong?"
        text="Describe the problem to us and a technician can take a look. Open 24 hours, every day."
      />
      <JsonLd data={articleSchema(post)} />
    </>
  );
}
