import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { SubmitEventHandler } from 'react'
import { getPosts } from '../api/postsApi'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorMessage } from '../components/common/ErrorMessage'
import { PageHeader } from '../components/common/PageHeader'
import { PostList } from '../components/posts/PostList'
import { PostSearchBar } from '../components/posts/PostSearchBar'
import { useAuth } from '../contexts/useAuth'
import type { PageMeta, Post, PostSearchBy, PostsQuery } from '../types/post'
import { getErrorMessage } from '../utils/errorMessage'

const POST_PAGE_LIMIT = 10
const PAGE_EDGE_WINDOW = 4

type PageItem = number | 'start-ellipsis' | 'end-ellipsis'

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

function getPositivePage(value: string | null) {
  const page = Number(value)

  return Number.isInteger(page) && page > 0 ? page : 1
}

function getPostSearchBy(value: string | null): PostSearchBy {
  return value === 'title' || value === 'content' || value === 'all'
    ? value
    : 'all'
}

function getPostsQueryFromSearchParams(
  searchParams: URLSearchParams,
): PostsQuery {
  const search = searchParams.get('search')?.trim()
  const tag = searchParams.get('tag')?.trim()

  return {
    page: getPositivePage(searchParams.get('page')),
    limit: POST_PAGE_LIMIT,
    searchBy: getPostSearchBy(searchParams.get('searchBy')),
    ...(search ? { search } : {}),
    ...(tag ? { tag } : {}),
  }
}

function getPostSearchParams(query: PostsQuery) {
  const nextSearchParams = new URLSearchParams()

  if (query.page && query.page > 1) {
    nextSearchParams.set('page', String(query.page))
  }

  if (query.search) {
    nextSearchParams.set('search', query.search)
  }

  if (query.searchBy && query.searchBy !== 'all') {
    nextSearchParams.set('searchBy', query.searchBy)
  }

  if (query.tag) {
    nextSearchParams.set('tag', query.tag)
  }

  return nextSearchParams
}

function createPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (currentPage <= PAGE_EDGE_WINDOW) {
    return [1, 2, 3, 4, 5, 'end-ellipsis', totalPages]
  }

  if (currentPage >= totalPages - PAGE_EDGE_WINDOW + 1) {
    return [
      1,
      'start-ellipsis',
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ]
  }

  return [
    1,
    'start-ellipsis',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'end-ellipsis',
    totalPages,
  ]
}

export function PostsPage() {
  const { isAuthenticated } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchParamsKey = searchParams.toString()
  const query = useMemo(
    () => getPostsQueryFromSearchParams(new URLSearchParams(searchParamsKey)),
    [searchParamsKey],
  )
  const [posts, setPosts] = useState<Post[]>([])
  const [meta, setMeta] = useState<PageMeta>(initialMeta)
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

    setSearchParams(getPostSearchParams({
      page: 1,
      limit: POST_PAGE_LIMIT,
      searchBy,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    }))
  }

  const movePage = (page: number) => {
    const lastPage = Math.max(meta.totalPages, 1)
    const nextPage = Math.min(Math.max(page, 1), lastPage)

    if (query.page === nextPage) {
      return
    }

    setSearchParams(
      getPostSearchParams({
        ...query,
        page: nextPage,
      }),
    )
  }

  const postListItems = posts.map((post) => ({
    post,
    commentCount: post.commentCount,
  }))
  const pageItems = createPageItems(meta.page, meta.totalPages)

  return (
    <section className="pageSection">
      <PageHeader
        eyebrow="Developer Q&A"
        title="트러블슈팅 질문 목록"
        description="막힌 지점을 질문하고, 해결 과정을 답변으로 남기는 개발자 Q&A 게시판입니다."
        actions={
          isAuthenticated ? (
            <Link to="/posts/new" className="button button-primary">
              질문하기
            </Link>
          ) : undefined
        }
      />

      <PostSearchBar
        key={searchParamsKey}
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
        <div className="paginationPages">
          {pageItems.map((pageItem) =>
            typeof pageItem === 'number' ? (
              <Button
                aria-current={pageItem === meta.page ? 'page' : undefined}
                className="paginationButton"
                key={pageItem}
                onClick={() => movePage(pageItem)}
                variant={pageItem === meta.page ? 'primary' : 'secondary'}
              >
                {pageItem}
              </Button>
            ) : (
              <span className="paginationEllipsis" key={pageItem}>
                ...
              </span>
            ),
          )}
        </div>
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
