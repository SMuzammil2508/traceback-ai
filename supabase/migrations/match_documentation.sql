create or replace function match_documentation (
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
returns table (
  id bigint,
  content text,
  metadata jsonb,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    documentation.id,
    documentation.content,
    documentation.metadata,
    1 - (documentation.embedding <=> query_embedding) as similarity
  from documentation
  where 1 - (documentation.embedding <=> query_embedding) > match_threshold
  order by documentation.embedding <=> query_embedding
  limit match_count;
end;
$$;
