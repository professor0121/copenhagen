declare global {
  interface CloudflareEnv {
    blog_cloud_db?: D1Database;
    DB?: D1Database;
  }
}

export {};
