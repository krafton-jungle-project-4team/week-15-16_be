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
  (4, 'backend', now()),
  (5, 'react', now()),
  (6, 'vite', now()),
  (7, 'router', now()),
  (8, 'jwt', now()),
  (9, 'docker', now()),
  (10, 'validation', now()),
  (11, 'testing', now()),
  (12, 'deployment', now());

INSERT INTO posts (id, title, content, author_id, created_at, updated_at)
VALUES
  (
    1,
    'NestJS JWT Guard 적용 후 공개 API까지 401이 발생합니다',
    'AuthGuard를 전역으로 등록한 뒤 공개 API에도 401이 반환됩니다. Reflector 설정 위치와 metadata key를 어디부터 확인해야 할까요?',
    1,
    now() - interval '1 hour',
    now() - interval '1 hour'
  ),
  (
    2,
    'React Router 상세 페이지 새로고침 시 404가 납니다',
    'Vite 개발 서버에서는 정상인데 배포 환경에서 /posts/12로 직접 접근하면 서버 404가 뜹니다. SPA fallback 설정 위치가 궁금합니다.',
    2,
    now() - interval '2 hours',
    now() - interval '2 hours'
  ),
  (
    3,
    'TypeORM many-to-many 중간 테이블을 엔티티로 둬야 할까요',
    '게시글과 태그 관계에 created_at 같은 컬럼이 필요합니다. 단순 many-to-many 대신 PostTag 엔티티를 두는 방식이 적절한지 궁금합니다.',
    1,
    now() - interval '3 hours',
    now() - interval '3 hours'
  ),
  (
    4,
    'PostgreSQL ILIKE 검색이 데이터가 많아지면 느려집니다',
    '제목과 본문에서 부분 검색을 하고 있는데 데이터가 늘면 느려질 것 같습니다. pg_trgm 인덱스를 어떻게 검증하면 좋을까요?',
    3,
    now() - interval '4 hours',
    now() - interval '4 hours'
  ),
  (
    5,
    'Vite 환경변수 수정 후 브라우저에서 값이 바뀌지 않습니다',
    'VITE_API_BASE_URL을 수정했는데 개발 서버에서 이전 값이 계속 사용됩니다. dev server 재시작 외에 확인할 부분이 있을까요?',
    2,
    now() - interval '5 hours',
    now() - interval '5 hours'
  ),
  (
    6,
    'NestJS DTO validation pipe가 동작하지 않습니다',
    'class-validator 데코레이터를 붙였는데 잘못된 요청도 통과합니다. ValidationPipe를 어디에 등록해야 전역으로 적용될까요?',
    1,
    now() - interval '6 hours',
    now() - interval '6 hours'
  ),
  (
    7,
    'React form submit 후 입력값을 초기화하는 위치가 애매합니다',
    'API 요청 성공 후에만 입력값을 비우고 싶은데 상태 관리와 FormData 방식 중 어떤 흐름이 더 깔끔할지 고민입니다.',
    3,
    now() - interval '7 hours',
    now() - interval '7 hours'
  ),
  (
    8,
    'Docker Compose PostgreSQL 볼륨 초기화가 되지 않습니다',
    'seed.sql을 수정했는데 기존 데이터가 계속 남아 있습니다. volume을 지우는 방식과 init script 재실행 조건을 알고 싶습니다.',
    2,
    now() - interval '8 hours',
    now() - interval '8 hours'
  ),
  (
    9,
    'JWT access token을 localStorage에 저장해도 괜찮을까요',
    '학습용 프로젝트에서 access token을 저장하려고 합니다. localStorage와 memory storage의 차이를 어떻게 이해하면 좋을까요?',
    1,
    now() - interval '9 hours',
    now() - interval '9 hours'
  ),
  (
    10,
    '게시글 목록 페이지네이션에서 totalPages가 0으로 보입니다',
    '데이터가 없을 때 totalPages를 1로 둘지 0으로 둘지 고민입니다. 프론트 페이지네이션 UI에서는 어떤 처리가 자연스러울까요?',
    3,
    now() - interval '10 hours',
    now() - interval '10 hours'
  ),
  (
    11,
    '댓글 삭제 후 상세 페이지 목록을 다시 불러와야 할까요',
    '댓글 삭제 API 호출 이후 로컬 상태에서 제거할지 서버에서 다시 조회할지 고민입니다. 작은 게시판에서는 어떤 방식이 적절할까요?',
    2,
    now() - interval '11 hours',
    now() - interval '11 hours'
  ),
  (
    12,
    'NestJS service 테스트에서 repository mock을 어떻게 만들까요',
    'TypeORM Repository를 주입받는 서비스를 단위 테스트하려고 합니다. save와 findOne만 필요한 경우 mock 구조를 어떻게 잡으면 좋을까요?',
    1,
    now() - interval '12 hours',
    now() - interval '12 hours'
  ),
  (
    13,
    'React 인증 Context 초기 로딩 화면이 잠깐 깜빡입니다',
    '저장된 토큰으로 내 정보를 확인하는 동안 헤더가 로그인 상태와 비로그인 상태 사이에서 깜빡입니다. 어떤 상태를 추가하면 좋을까요?',
    3,
    now() - interval '13 hours',
    now() - interval '13 hours'
  ),
  (
    14,
    'TypeORM leftJoinAndSelect와 innerJoin 차이가 헷갈립니다',
    '태그 필터링을 하면서 전체 태그 목록도 응답해야 합니다. 필터용 join과 응답용 join을 분리하는 게 맞는지 확인하고 싶습니다.',
    2,
    now() - interval '14 hours',
    now() - interval '14 hours'
  ),
  (
    15,
    '배포 환경에서 API CORS 에러가 발생합니다',
    '로컬에서는 프론트와 백엔드가 잘 통신하는데 배포 후 OPTIONS 요청에서 막힙니다. NestJS CORS 설정을 어디서 확인해야 할까요?',
    1,
    now() - interval '15 hours',
    now() - interval '15 hours'
  ),
  (
    16,
    '검색어와 태그 필터를 동시에 적용하면 결과가 비어 있습니다',
    '각각은 잘 동작하는데 search와 tag를 같이 보내면 결과가 없습니다. 쿼리 빌더 조건이 AND로 묶이는지 확인하고 싶습니다.',
    3,
    now() - interval '16 hours',
    now() - interval '16 hours'
  ),
  (
    17,
    'React 목록 카드에서 긴 본문 미리보기를 자르는 기준',
    '질문 카드에 본문 미리보기를 보여주는데 너무 길면 레이아웃이 무너집니다. 문자열 자르기와 CSS line clamp 중 어떤 게 좋을까요?',
    2,
    now() - interval '17 hours',
    now() - interval '17 hours'
  ),
  (
    18,
    'NestJS custom decorator metadata key 관리 방법',
    'Public 데코레이터와 Roles 데코레이터를 함께 쓰려고 합니다. metadata key를 문자열 상수로 분리하는 패턴이 괜찮은지 궁금합니다.',
    1,
    now() - interval '18 hours',
    now() - interval '18 hours'
  ),
  (
    19,
    'PostgreSQL seed 데이터 날짜를 고정해야 할까요',
    '목 데이터가 매번 now 기준으로 들어가면 시연에는 자연스럽지만 테스트에서는 불안정할 것 같습니다. 어느 쪽이 좋을까요?',
    3,
    now() - interval '19 hours',
    now() - interval '19 hours'
  ),
  (
    20,
    'Vite proxy를 쓰면 .env API 주소가 필요 없을까요',
    '개발 환경에서 /api로 프록시하면 CORS가 줄어들 것 같습니다. 직접 API URL을 쓰는 방식과 비교하고 싶습니다.',
    2,
    now() - interval '20 hours',
    now() - interval '20 hours'
  ),
  (
    21,
    '게시글 수정 페이지에서 기존 태그를 문자열로 보여주는 방법',
    '서버는 tags 배열을 내려주고 작성 폼은 쉼표 문자열을 받습니다. 변환 로직을 페이지에 둘지 폼 컴포넌트에 둘지 고민입니다.',
    1,
    now() - interval '21 hours',
    now() - interval '21 hours'
  ),
  (
    22,
    '삭제 버튼은 정말 삭제 전에 확인 모달이 필요할까요',
    '게시글 삭제 기능을 연결하려고 합니다. window.confirm으로 충분할지 별도 모달 컴포넌트를 만드는 게 좋을지 고민입니다.',
    3,
    now() - interval '22 hours',
    now() - interval '22 hours'
  ),
  (
    23,
    'React Router Link와 button을 구분하는 기준',
    '이동은 Link로 처리하고 API 액션은 button으로 처리하려고 합니다. 목록 카드와 헤더에서 기준을 어떻게 잡으면 좋을까요?',
    2,
    now() - interval '23 hours',
    now() - interval '23 hours'
  ),
  (
    24,
    'NestJS exception message를 프론트에서 그대로 보여줘도 될까요',
    'ApiClientError에서 서버 메시지를 그대로 사용하고 있습니다. 사용자에게 보여줄 문구와 개발자용 문구를 나눠야 할지 궁금합니다.',
    1,
    now() - interval '24 hours',
    now() - interval '24 hours'
  ),
  (
    25,
    'TypeORM pagination에서 getManyAndCount가 충분한가요',
    '게시글 목록은 skip과 take로 구현했습니다. 데이터가 많아질 때 offset pagination 한계를 언제 고민해야 할까요?',
    3,
    now() - interval '25 hours',
    now() - interval '25 hours'
  ),
  (
    26,
    'React 에러 메시지 컴포넌트를 어디까지 공통화해야 할까요',
    '로그인과 회원가입에서 같은 ErrorMessage를 쓰고 있습니다. 목록 페이지 에러에도 같은 컴포넌트를 써도 괜찮을까요?',
    2,
    now() - interval '26 hours',
    now() - interval '26 hours'
  ),
  (
    27,
    '댓글 작성 후 input focus를 유지하는 게 좋을까요',
    '답변을 연속으로 작성하는 흐름을 생각하면 작성 완료 후 textarea focus를 유지하는 것이 편할지 고민입니다.',
    1,
    now() - interval '27 hours',
    now() - interval '27 hours'
  ),
  (
    28,
    'Docker에서 backend와 database healthcheck 순서가 꼬입니다',
    '백엔드가 DB 준비 전에 먼저 떠서 연결 실패가 납니다. depends_on health condition을 쓰는 구성이 필요한지 궁금합니다.',
    3,
    now() - interval '28 hours',
    now() - interval '28 hours'
  ),
  (
    29,
    '배포 후 React 정적 파일 캐시 때문에 이전 화면이 보입니다',
    '새로 배포했는데 사용자가 예전 JS 파일을 받는 경우가 있습니다. 파일명 해시와 캐시 헤더를 어떻게 맞춰야 할까요?',
    2,
    now() - interval '29 hours',
    now() - interval '29 hours'
  ),
  (
    30,
    'NestJS 모듈 순환 참조를 피하는 폴더 구조',
    'PostsService에서 UsersService와 TagsService를 같이 쓰다 보니 모듈 의존성이 늘어납니다. 구조를 어떻게 나누면 좋을까요?',
    1,
    now() - interval '30 hours',
    now() - interval '30 hours'
  );

INSERT INTO post_tags (id, post_id, tag_id, created_at)
SELECT row_number() OVER (ORDER BY post_id, tag_id), post_id, tag_id, now()
FROM (
  VALUES
    (1, 1), (1, 8), (1, 4),
    (2, 5), (2, 6), (2, 7),
    (3, 2), (3, 4),
    (4, 3), (4, 4),
    (5, 5), (5, 6),
    (6, 1), (6, 10),
    (7, 5), (7, 10),
    (8, 9), (8, 3),
    (9, 8), (9, 4),
    (10, 5), (10, 4),
    (11, 5), (11, 4),
    (12, 1), (12, 11),
    (13, 5), (13, 8),
    (14, 2), (14, 3),
    (15, 1), (15, 12),
    (16, 3), (16, 4),
    (17, 5), (17, 6),
    (18, 1), (18, 8),
    (19, 3), (19, 11),
    (20, 5), (20, 6),
    (21, 5), (21, 4),
    (22, 5), (22, 4),
    (23, 5), (23, 7),
    (24, 1), (24, 4),
    (25, 2), (25, 3),
    (26, 5), (26, 4),
    (27, 5), (27, 4),
    (28, 9), (28, 4),
    (29, 5), (29, 12),
    (30, 1), (30, 4)
) AS post_tag_values(post_id, tag_id);

INSERT INTO comments (id, content, author_id, post_id, created_at, updated_at)
VALUES
  (1, 'Guard에서 reflector.getAllAndOverride를 쓰고 있는지 먼저 확인해보세요.', 2, 1, now() - interval '50 minutes', now() - interval '50 minutes'),
  (2, '배포 서버에서 모든 경로를 index.html로 돌려주는 fallback 설정이 필요합니다.', 1, 2, now() - interval '110 minutes', now() - interval '110 minutes'),
  (3, '중간 테이블에 컬럼이 하나라도 생기면 별도 엔티티가 더 읽기 쉽습니다.', 3, 3, now() - interval '160 minutes', now() - interval '160 minutes'),
  (4, 'EXPLAIN ANALYZE로 인덱스가 실제로 타는지 보면 감이 빨리 옵니다.', 1, 4, now() - interval '210 minutes', now() - interval '210 minutes'),
  (5, 'Vite 환경변수는 dev server 시작 시점에 읽히는 걸로 이해하면 편합니다.', 3, 5, now() - interval '260 minutes', now() - interval '260 minutes'),
  (6, 'main.ts에서 app.useGlobalPipes를 호출했는지 확인해보세요.', 2, 6, now() - interval '310 minutes', now() - interval '310 minutes'),
  (7, '성공 응답을 받은 뒤에만 reset하는 흐름이 사용자 입장에서 자연스럽습니다.', 1, 7, now() - interval '360 minutes', now() - interval '360 minutes'),
  (8, '이미 생성된 volume은 init.sql을 다시 실행하지 않아서 volume 삭제가 필요합니다.', 3, 8, now() - interval '410 minutes', now() - interval '410 minutes'),
  (9, '학습용이면 localStorage로 시작하고 나중에 보안 요구가 생기면 바꿔도 됩니다.', 2, 9, now() - interval '460 minutes', now() - interval '460 minutes'),
  (10, 'UI에서는 1 / 1이 덜 어색해서 빈 목록도 totalPages 1로 두는 편이 편합니다.', 1, 10, now() - interval '510 minutes', now() - interval '510 minutes'),
  (11, '댓글 수가 작다면 재조회가 가장 단순하고 버그도 적습니다.', 3, 11, now() - interval '560 minutes', now() - interval '560 minutes'),
  (12, 'repository mock은 필요한 메서드만 jest.fn으로 두는 정도면 충분합니다.', 2, 12, now() - interval '610 minutes', now() - interval '610 minutes'),
  (13, 'isInitializing 같은 상태로 헤더 렌더링을 한 번 막아주면 깜빡임이 줄어듭니다.', 1, 13, now() - interval '660 minutes', now() - interval '660 minutes'),
  (14, '필터용 join과 응답용 join을 분리하는 접근이 맞습니다.', 3, 14, now() - interval '710 minutes', now() - interval '710 minutes'),
  (15, 'NestFactory.create 이후 enableCors 설정을 가장 먼저 확인해보면 됩니다.', 2, 15, now() - interval '760 minutes', now() - interval '760 minutes');

SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT max(id) FROM users));
SELECT setval(pg_get_serial_sequence('tags', 'id'), (SELECT max(id) FROM tags));
SELECT setval(pg_get_serial_sequence('posts', 'id'), (SELECT max(id) FROM posts));
SELECT setval(pg_get_serial_sequence('post_tags', 'id'), (SELECT max(id) FROM post_tags));
SELECT setval(pg_get_serial_sequence('comments', 'id'), (SELECT max(id) FROM comments));
