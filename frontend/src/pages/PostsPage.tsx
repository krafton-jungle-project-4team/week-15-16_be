import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { SubmitEventHandler } from 'react'
import { getPosts } from '../api/postsApi'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorMessage } from '../components/common/ErrorMessage'
import { PageHeader } from '../components/common/PageHeader'
import { PostList } from '../components/posts/PostList'
import { PostSearchBar } from '../components/posts/PostSearchBar'
import type { PageMeta, Post, PostSearchBy, PostsQuery } from '../types/post'
import { getErrorMessage } from '../utils/errorMessage'

const POST_PAGE_LIMIT = 10

const initialMeta: PageMeta = {
  page: 1,
  limit: POST_PAGE_LIMIT,
  totalItems: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPreviousPage: false,
}

function isPostSearchBy(value: FormDataEntryValue | null): value is PostSearchBy {
  return value === 'all' || value === 'title' || value === 'content'
}

export function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [meta, setMeta] = useState<PageMeta>(initialMeta)
  const [query, setQuery] = useState<PostsQuery>({
    page: 1,
    limit: POST_PAGE_LIMIT,
    searchBy: 'all',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let isCurrent = true

    async function fetchPosts() {
      try {
        setIsLoading(true)
        setErrorMessage('')

        const response = await getPosts(query)

        if (!isCurrent) {
          return
        }

        setPosts(response.items)
        setMeta(response.meta)
      } catch (error) {
        if (!isCurrent) {
          return
        }

        setPosts([])
        setMeta(initialMeta)
        setErrorMessage(
          getErrorMessage(
            error,
            '질문 목록을 불러오지 못했습니다. 잠시 후 다시 시도해주세요.',
          ),
        )
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    fetchPosts()

    return () => {
      isCurrent = false
    }
  }, [query])

  const handleSearchSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const search = String(formData.get('search') ?? '').trim()
    const tag = String(formData.get('tag') ?? '').trim()
    const searchByEntry = formData.get('searchBy')
    const searchBy = isPostSearchBy(searchByEntry) ? searchByEntry : 'all'

    setQuery({
      page: 1,
      limit: POST_PAGE_LIMIT,
      searchBy,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    })
  }

  /*
  setQuery에 함수를 넘기면 그 함수의 첫번째 인자로 현재 state값을 넣어준다.
  즉, currentQuery에 현재 query state값을 넣어준다는 뜻
  */
  const movePage = (page: number) => {
    setQuery((currentQuery) => ({
      ...currentQuery,
      page,
    }))
  }

  const postListItems = posts.map((post) => ({ post }))

  return (
    <section className="pageSection">
      <PageHeader
        eyebrow="Developer Q&A"
        title="트러블슈팅 질문 목록"
        description="막힌 지점을 질문하고, 해결 과정을 답변으로 남기는 개발자 Q&A 게시판입니다."
        actions={
          <Link to="/posts/new" className="button button-primary">
            질문하기
          </Link>
        }
      />

      <PostSearchBar
        defaultSearch={query.search}
        defaultSearchBy={query.searchBy}
        defaultTag={query.tag}
        onSubmit={handleSearchSubmit}
      />
      <ErrorMessage message={errorMessage} />
      {isLoading ? (
        <EmptyState
          title="질문 목록을 불러오는 중입니다"
          description="서버에서 최신 질문을 확인하고 있습니다."
        />
      ) : (
        <PostList items={postListItems} />
      )}

      <div className="paginationBar" aria-label="페이지네이션">
        <Button
          disabled={isLoading || !meta.hasPreviousPage}
          onClick={() => movePage(meta.page - 1)}
          variant="secondary"
        >
          이전
        </Button>
        <span>
          {meta.page} / {meta.totalPages}
        </span>
        <Button
          disabled={isLoading || !meta.hasNextPage}
          onClick={() => movePage(meta.page + 1)}
          variant="secondary"
        >
          다음
        </Button>
      </div>
    </section>
  )
}
