import { PROFILE } from "../../profile";
import { Avatar, DraftBadge, Thumbnail } from "./PostParts";
import { FEED_TOPICS, SIDEBAR_TOPICS } from "./topics";
import type { Post } from "./types";

type TopicProps = { topic: string; onTopic: (topic: string) => void };
type Props = TopicProps & { posts: Post[]; onOpen: (slug: string) => void };

export function Feed({ posts, topic, onTopic, onOpen }: Props) {
  return (
    <div className="@container h-full overflow-auto">
      <div className="flex justify-center gap-8 px-8 py-9 @5xl:gap-14 @5xl:px-14">
        <div className="flex max-w-160 min-w-0 flex-1 flex-col">
          <TopicTabs topic={topic} onTopic={onTopic} />
          {posts.map((post) => (
            <PostCard
              key={post.slug}
              post={post}
              onOpen={() => onOpen(post.slug)}
            />
          ))}
          {posts.length === 0 && (
            <p className="py-12 text-lead text-ink-600">
              No stories here yet. Try another topic or search.
            </p>
          )}
        </div>
        <aside className="hidden w-70 shrink-0 flex-col @3xl:flex gap-7 pt-2">
          <TopicChips topic={topic} onTopic={onTopic} />
          <AuthorCard />
        </aside>
      </div>
    </div>
  );
}

function TopicTabs({ topic, onTopic }: TopicProps) {
  return (
    <div
      role="group"
      aria-label="Filter stories"
      className="mb-2 flex gap-6 border-b border-ink-200 text-ui"
    >
      {FEED_TOPICS.map((name) => (
        <button
          key={name}
          aria-pressed={name === topic}
          onClick={() => onTopic(name)}
          className={`-mb-px border-b-2 pb-3 transition-colors ${
            name === topic
              ? "border-ink-900 font-semibold"
              : "border-transparent text-ink-600 hover:text-ink-900"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

function PostCard({ post, onOpen }: { post: Post; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="-mx-3 flex items-center gap-6 rounded-button border-b border-subtle px-3 py-6 text-left transition-colors hover:bg-ink-100"
    >
      <span className="flex flex-1 flex-col gap-2">
        <span className="flex items-center gap-2 text-label text-ink-700">
          <Avatar className="size-5.5 text-caption" />
          {PROFILE.name}
        </span>
        <span className="font-serif text-headline font-bold">{post.title}</span>
        <span className="text-lead text-ink-600">{post.subtitle}</span>
        <span className="mt-1 flex items-center gap-2.5 text-label text-ink-600">
          <span className="rounded-full bg-ink-200 px-2.5 py-0.75 text-ink-700">
            {post.tag}
          </span>
          {post.readTime}
          {post.draft && <DraftBadge />}
        </span>
      </span>
      <Thumbnail index={post.thumbnail} className="h-24 w-35 rounded-button" />
    </button>
  );
}

function TopicChips({ topic, onTopic }: TopicProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lead font-semibold">Topics</h2>
      <div className="flex flex-wrap gap-2 text-label">
        {SIDEBAR_TOPICS.map((name) => (
          <button
            key={name}
            aria-pressed={name === topic}
            onClick={() => onTopic(name)}
            className={`rounded-pill px-3.5 py-2 transition-colors ${
              name === topic
                ? "bg-ink-900 text-window"
                : "bg-subtle hover:bg-ink-200"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}

function AuthorCard() {
  return (
    <section className="flex flex-col gap-2.5 rounded-pill border border-ink-200 bg-ink-100 p-5">
      <div className="flex items-center gap-2.5">
        <Avatar className="size-10 text-copy" />
        <div>
          <h2 className="text-lead font-semibold">{PROFILE.name}</h2>
          <p className="text-label text-ink-700">{PROFILE.role}</p>
        </div>
      </div>
      <p className="text-ui text-ink-700">{PROFILE.bio}</p>
    </section>
  );
}
