import { createContext, useContext } from "react";
import type { Post } from "./types";

/** The posts, read on the server and shared by Oread and the Start menu. */
export const PostsContext = createContext<Post[]>([]);

export const usePosts = () => useContext(PostsContext);
