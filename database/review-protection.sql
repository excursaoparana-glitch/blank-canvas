-- Prevent exact duplicate reviews per trip (ignores whitespace at the edges and case).
create unique index if not exists trip_reviews_no_duplicate on public.trip_reviews (trip_id, lower(btrim(name)), md5(lower(btrim(comment))));
