begin;
create table if not exists public.catalog_malls(id text primary key check(length(id) between 1 and 80),name text not null check(length(name) between 1 and 160),city text not null check(length(city) between 1 and 160),uf text not null check(uf in ('PR','SP','SC','MG','GO','RS','RJ','ES','BA','PE','CE','DF','MT','MS','TO','PA','AM','AC','AL','AP','MA','PB','PI','RN','RO','RR','SE')),description text not null default '' check(length(description)<=2000),address text not null default '' check(length(address)<=300),published boolean not null default false);
create table if not exists public.catalog_brands(id text primary key check(length(id) between 1 and 100),name text not null check(length(name) between 1 and 160),mall_id text not null references public.catalog_malls(id),segments text[] not null default '{}' check(cardinality(segments)<=13),unit text not null default '' check(length(unit)<=100),whatsapp text not null default '' check(whatsapp='' or whatsapp ~ '^55[0-9]{10,11}$'),instagram text not null default '' check(instagram='' or instagram ~ '^https://(www\.)?instagram\.com/'),website text not null default '' check(website='' or website ~ '^https://'),published boolean not null default false);
create table if not exists public.catalog_photos(id uuid primary key default gen_random_uuid(),mall_id text not null references public.catalog_malls(id),path text unique not null,caption text not null default '' check(length(caption)<=250),published boolean not null default false);
alter table public.catalog_malls enable row level security;
alter table public.catalog_brands enable row level security;
alter table public.catalog_photos enable row level security;
revoke all on public.catalog_malls,public.catalog_brands,public.catalog_photos from anon,authenticated;
grant select on public.catalog_malls,public.catalog_brands,public.catalog_photos to anon,authenticated;
grant insert,update,delete on public.catalog_malls,public.catalog_brands,public.catalog_photos to authenticated;
create policy catalog_malls_read on public.catalog_malls for select to anon,authenticated using(published);
create policy catalog_brands_read on public.catalog_brands for select to anon,authenticated using(published and exists(select 1 from public.catalog_malls m where m.id=mall_id and m.published));
create policy catalog_photos_read on public.catalog_photos for select to anon,authenticated using(published and exists(select 1 from public.catalog_malls m where m.id=mall_id and m.published));
create policy catalog_malls_admin on public.catalog_malls for all to authenticated using(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid()))) with check(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
create policy catalog_brands_admin on public.catalog_brands for all to authenticated using(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid()))) with check(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
create policy catalog_photos_admin on public.catalog_photos for all to authenticated using(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid()))) with check(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('catalog-photos','catalog-photos',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy catalog_storage_admin_insert on storage.objects for insert to authenticated with check(bucket_id='catalog-photos' and exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
create policy catalog_storage_admin_select on storage.objects for select to authenticated using(bucket_id='catalog-photos' and exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
create policy catalog_storage_admin_delete on storage.objects for delete to authenticated using(bucket_id='catalog-photos' and exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
insert into public.catalog_malls(id,name,city,uf,description,address,published) values ('pmp','Paraná Moda Park','Maringá','PR','Moda atacadista com segmentos variados e atendimento a lojistas.','Rodovia PR-317, km 5, Distrito Industrial 2',true),
('vest','Vest Sul','Maringá','PR','Polo de confecções com marcas de diferentes estilos e especialidades.','Rodovia PR-317, km 6, 5873',true),
('fashion','Fashion Center','São José do Rio Preto / Mirassol','SP','Centro de moda atacadista com coleções femininas, masculinas e acessórios.','Região de São José do Rio Preto',true),
('clube','Clube da Moda','São José do Rio Preto','SP','Centro de compras no atacado.','São José do Rio Preto',true),
('avenida','Avenida Fashion','Maringá','PR','Centro de moda para lojistas.','Maringá',true),
('master-ci','Master Shopping','Cianorte','PR','Polo de moda atacadista.','Cianorte',true),
('master-br','Master Shopping','Brusque','SC','Polo de compras para lojistas.','Brusque',true),
('catarina','Catarina Shopping','Brusque','SC','Centro de moda atacadista.','Brusque',true),
('rota','Rota da Moda','Mirassol','SP','Roteiro de compras de moda.','Mirassol',true) on conflict(id) do nothing;
insert into public.catalog_brands(id,name,mall_id,segments,unit,whatsapp,instagram,website,published) values ('cool-hit','Cool Hit','pmp',ARRAY['Feminina']::text[],'111–113','5544999120565','https://www.instagram.com/coolhitoficial/','https://linktr.ee/coolhitoficial',true),
('flor-linda','Flor Linda','pmp',ARRAY['Feminina']::text[],'172–174','554430132173','','https://florlinda.com.br/revenda/',true),
('ramany','Ramany','pmp',ARRAY['Feminina','Plus size']::text[],'145–146','5544997509704','','https://linktr.ee/ramany',true),
('moca-de-pano','Moça de Pano','pmp',ARRAY['Feminina']::text[],'212','5544997460022','','https://linktr.ee/mocadepanooficial',true),
('artsy','Artsy','pmp',ARRAY['Feminina']::text[],'233–234','5517996708950','','',true),
('amora','Amora Cool','pmp',ARRAY['Feminina']::text[],'11','5544998245859','','',true),
('bazzy','Bazzy','pmp',ARRAY['Feminina']::text[],'116–117','5544998659913','','',true),
('bella-millano','Bella Millano','pmp',ARRAY['Feminina']::text[],'118','5544999476074','','',true),
('blitz','Blitz Closet','pmp',ARRAY['Feminina']::text[],'221–222','5544999656657','','',true),
('desnude','Desnude','pmp',ARRAY['Feminina']::text[],'64–65','5544998882542','','',true),
('magda','Magda Occhi','pmp',ARRAY['Feminina']::text[],'99–100','5544997319064','','',true),
('perfect-way','Perfect Way','pmp',ARRAY['Feminina']::text[],'90–91','5544999334259','','',true),
('fille','Fille','pmp',ARRAY['Feminina','Jeans']::text[],'229','5544998419540','','',true),
('dicollani','Dicollani Denim','pmp',ARRAY['Jeans']::text[],'67 B/C/D','5544998610403','','',true),
('all-jeans','All Jeans','pmp',ARRAY['Jeans']::text[],'140, 206–207','5544997259901','','',true),
('denim-zero','Denim Zero','pmp',ARRAY['Jeans']::text[],'70–71','5544999060074','','',true),
('degrant','Degrant','pmp',ARRAY['Jeans']::text[],'S01–S03','5544999863579','','',true),
('base-seth','Base Seth','pmp',ARRAY['Jeans','Evangélica']::text[],'31','5544999050855','','',true),
('hapuk','Hapuk','pmp',ARRAY['Evangélica']::text[],'25–28','5544998514880','','',true),
('fascinius','Fascinius','pmp',ARRAY['Evangélica']::text[],'152–153','5544997714479','','',true),
('dona-charme','Dona Charme','pmp',ARRAY['Evangélica']::text[],'198–199','5544991437071','','',true),
('zampers','Zamper’s','pmp',ARRAY['Plus size','Feminina']::text[],'204–205','5544984511309','','https://zampers.com.br/',true),
('savannah','Savannah','pmp',ARRAY['Plus size']::text[],'48–49','5544998250035','','',true),
('valentina','Valentina Ferreira','pmp',ARRAY['Plus size']::text[],'240–241','5544991411555','','',true),
('kactoos','Kactoos','pmp',ARRAY['Masculina']::text[],'210–211','5544984383933','','',true),
('la-portt','La Portt','pmp',ARRAY['Feminina','Masculina']::text[],'83–84 / 122–123','5544999258725','','',true),
('recco','Recco','pmp',ARRAY['Íntima']::text[],'175–176','5544991736556','','',true),
('karicia','Karícia','pmp',ARRAY['Íntima']::text[],'200–201','5544991543411','','',true),
('dk-fitness','DK Fitness','pmp',ARRAY['Fitness','Praia']::text[],'','5544997433845','','',true),
('logata','Logata','pmp',ARRAY['Fitness','Praia']::text[],'63','5544988284951','','',true),
('reccorpus','Reccorpus','pmp',ARRAY['Fitness','Praia']::text[],'185–186','5544999533778','','',true),
('dent','Dent D’Leão','pmp',ARRAY['Infantil']::text[],'33–34','5544997680181','','',true),
('koli','Koli','pmp',ARRAY['Infantil']::text[],'S15–S16','5544998037515','','',true),
('sul-kids','Sul Kids','pmp',ARRAY['Infantil']::text[],'94','5544984359821','','',true),
('aflorar','Aflorar Collection','vest',ARRAY[]::text[],'242','5544998451513','','',true),
('alfredo','Alfredo Augusto','vest',ARRAY[]::text[],'149','5544988372501','','',true),
('allcool','Allcool','vest',ARRAY[]::text[],'115','5544998240064','','',true),
('ana-valentina','Ana Valentina Store','vest',ARRAY[]::text[],'49','5544988681648','','',true),
('appe-vest','Appe','vest',ARRAY[]::text[],'63/81','5544998592065','','',true),
('aylla','Aylla All Size','vest',ARRAY[]::text[],'001/002','5544984075359','','',true),
('basico','Básico do Básico','vest',ARRAY[]::text[],'06/07b','5544991374762','','',true),
('bella-gi','Bella Gi','vest',ARRAY[]::text[],'58','5544999755326','','',true),
('bella-lu','Bella Lu','vest',ARRAY[]::text[],'25','5544991666988','','',true),
('bland','Bland Denim','vest',ARRAY[]::text[],'230/231','5544999407003','','',true),
('feitoah','Feitoah','vest',ARRAY['Feminina']::text[],'','','','',true),
('cool-hit-fashion','Cool Hit','fashion',ARRAY['Feminina']::text[],'','','https://www.instagram.com/coolhitoficial/','https://linktr.ee/coolhitoficial',true),
('anamês','Anamês','fashion',ARRAY['Feminina']::text[],'','','','',true),
('appe-fashion','Appe','fashion',ARRAY['Feminina','Masculina','Jeans']::text[],'','','','',true),
('artsy-fashion','Artsy','fashion',ARRAY['Feminina']::text[],'','','','',true),
('bagagem','Bagagem Obrigatória Jeanswear','fashion',ARRAY['Feminina','Masculina','Jeans','Plus size']::text[],'','','','',true),
('bellah','Bellah Curves','fashion',ARRAY['Feminina','Plus size']::text[],'','','','',true),
('cheiro','Cheiro de Fruta','fashion',ARRAY['Feminina']::text[],'','','','',true),
('ciranda','Ciranda Kids','fashion',ARRAY['Infantil']::text[],'','','','',true),
('clo','Clô','fashion',ARRAY['Feminina']::text[],'','','','',true),
('desnude-fashion','Desnude','fashion',ARRAY['Feminina']::text[],'','','','',true),
('dicollani-fashion','Dicollani Denim','fashion',ARRAY['Feminina','Jeans','Plus size']::text[],'','','','',true),
('divas','Divas Voga','fashion',ARRAY['Feminina','Plus size']::text[],'','','','',true),
('doce','Doce Atitude','fashion',ARRAY['Feminina','Plus size']::text[],'','','','',true),
('dulidu','Dulidu Acessórios','fashion',ARRAY['Acessórios']::text[],'','','','',true),
('duplo','Duplo Sentido','fashion',ARRAY['Feminina']::text[],'','','','',true),
('moca-master','Moça de Pano','master-ci',ARRAY['Feminina']::text[],'','','','https://linktr.ee/mocadepanooficial',true),
('cool-master','Cool Hit','master-ci',ARRAY['Feminina']::text[],'','','https://www.instagram.com/coolhitoficial/','https://linktr.ee/coolhitoficial',true),
('cool-catarina','Cool Hit','catarina',ARRAY['Feminina']::text[],'','','https://www.instagram.com/coolhitoficial/','https://linktr.ee/coolhitoficial',true) on conflict(id) do nothing;
commit;