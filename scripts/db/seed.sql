TRUNCATE TABLE post_tags, comments, posts, tags, users RESTART IDENTITY CASCADE;

INSERT INTO users (id, email, password_hash, nickname, created_at, updated_at)
VALUES
  (
    1,
    'jinhyuk@example.com',
    '$argon2id$v=19$m=65536,t=3,p=4$hKCO3DU2uHs/WWGsJ/u89Q$nyUqLS8KiIFOLPa2TXd42uVzD+5MUf8XdiArEoBi8rw',
    'jinhyuk',
    now(),
    now()
  ),
  (
    2,
    'minji@example.com',
    '$argon2id$v=19$m=65536,t=3,p=4$hKCO3DU2uHs/WWGsJ/u89Q$nyUqLS8KiIFOLPa2TXd42uVzD+5MUf8XdiArEoBi8rw',
    'minji',
    now(),
    now()
  ),
  (
    3,
    'seungwoo@example.com',
    '$argon2id$v=19$m=65536,t=3,p=4$hKCO3DU2uHs/WWGsJ/u89Q$nyUqLS8KiIFOLPa2TXd42uVzD+5MUf8XdiArEoBi8rw',
    'seungwoo',
    now(),
    now()
  );

INSERT INTO tags (id, name, created_at)
VALUES
  (1, 'nestjs', now()),
  (2, 'typeorm', now()),
  (3, 'postgresql', now()),
  (4, 'backend', now());

INSERT INTO posts (id, title, content, author_id, created_at, updated_at)
VALUES
  (
    1,
    'NestJS module practice',
    'AuthModule and UsersModule keep dependency boundaries explicit.',
    1,
    now(),
    now()
  ),
  (
    2,
    'TypeORM relation mapping',
    'PostTag is useful when a many-to-many relation needs its own table.',
    2,
    now(),
    now()
  ),
  (
    3,
    'Local PostgreSQL setup',
    'Docker Compose makes the local database easy to reset while developing.',
    1,
    now(),
    now()
  ),
  (
    4,
    'pg_trgm title search',
    'Search requests can target the title field, content field, or both fields.',
    3,
    now(),
    now()
  ),
  (
    5,
    'Velog style tag filtering',
    'Posts with the same normalized tag can be listed together later.',
    2,
    now(),
    now()
  );

INSERT INTO post_tags (id, post_id, tag_id, created_at)
VALUES
  (1, 1, 1, now()),
  (2, 1, 4, now()),
  (3, 2, 2, now()),
  (4, 2, 4, now()),
  (5, 3, 3, now()),
  (6, 3, 4, now()),
  (7, 4, 3, now()),
  (8, 4, 4, now()),
  (9, 5, 1, now()),
  (10, 5, 4, now());

INSERT INTO comments (id, content, author_id, post_id, created_at, updated_at)
VALUES
  (1, 'Module import/export feels similar to explicit bean visibility.', 2, 1, now(), now()),
  (2, 'The mapping entity version is easier to extend later.', 1, 2, now(), now()),
  (3, 'This helps when checking API responses with real-looking data.', 3, 3, now(), now()),
  (4, 'The title/content search split is easy to verify with this seed.', 1, 4, now(), now());

SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT max(id) FROM users));
SELECT setval(pg_get_serial_sequence('tags', 'id'), (SELECT max(id) FROM tags));
SELECT setval(pg_get_serial_sequence('posts', 'id'), (SELECT max(id) FROM posts));
SELECT setval(pg_get_serial_sequence('post_tags', 'id'), (SELECT max(id) FROM post_tags));
SELECT setval(pg_get_serial_sequence('comments', 'id'), (SELECT max(id) FROM comments));
