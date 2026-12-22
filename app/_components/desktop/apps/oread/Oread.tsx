"use client";

import { useState } from "react";
import type { AppProps } from "..";
import { useOsActions } from "../../os/OsProvider";
import { Article } from "./Article";
import { Feed } from "./Feed";
import { OreadHeader } from "./OreadHeader";
import { usePosts } from "./PostsContext";
import { ALL_TOPICS, filterPosts } from "./topics";

/** The reading app. Its route is the slug of a post, or null for the feed. */
export function Oread({ route }: AppProps) {
  const posts = usePosts();
  const { navigate } = useOsActions();
  const [topic, setTopic] = useState(ALL_TOPICS);
  const [search, setSearch] = useState("");

  const post = posts.find(({ slug }) => slug === route);

  // Searching looks through every story, from any screen.
  const handleSearch = (text: string) => {
    setSearch(text);
    setTopic(ALL_TOPICS);
    if (post) navigate("oread", null);
  };

  return (
    <>
      <OreadHeader search={search} onSearch={handleSearch} />
      <div className="min-h-0 flex-1 bg-window">
        {post ? (
          <Article
            key={post.slug}
            post={post}
            onBack={() => navigate("oread", null)}
          />
        ) : (
          <Feed
            posts={filterPosts(posts, topic, search)}
            topic={topic}
            onTopic={setTopic}
            onOpen={(slug) => navigate("oread", slug)}
          />
        )}
      </div>
    </>
  );
}
