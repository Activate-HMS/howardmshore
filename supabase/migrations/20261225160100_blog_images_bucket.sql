-- Images uploaded in the admin area. Private: the site serves them itself at /uploads/<name>,
-- so image addresses stay on howardmshore.com.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-images', 'blog-images', false, 4194304, array['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
