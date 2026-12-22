import { createContext, useContext } from "react";
import type { PostSummary } from "./types";

/** The posts, read on the server, for the Start menu and its search. */
export const PostsContext = createContext<PostSummary[]>([]);

export const usePosts = () => useContext(PostsContext);
