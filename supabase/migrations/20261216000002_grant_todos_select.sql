-- Geeft de Supabase API-rollen (anon en authenticated) leesrechten op de testtabel todos.
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.todos TO anon, authenticated;
