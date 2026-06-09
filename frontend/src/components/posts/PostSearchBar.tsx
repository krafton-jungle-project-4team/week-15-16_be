import type { SubmitEventHandler } from 'react'
import type { PostSearchBy } from '../../types/post'
import { Button } from '../common/Button'

type PostSearchBarProps = {
  defaultSearch?: string
  defaultSearchBy?: PostSearchBy
  defaultTag?: string
  onSubmit?: SubmitEventHandler<HTMLFormElement>
}

export function PostSearchBar({
  defaultSearch = '',
  defaultSearchBy = 'all',
  defaultTag = '',
  onSubmit,
}: PostSearchBarProps) {
  return (
    <form className="postSearchBar" aria-label="질문 검색" onSubmit={onSubmit}>
      <label className="fieldGroup searchKeywordField">
        <span>검색어</span>
        <input
          name="search"
          defaultValue={defaultSearch}
          placeholder="예: NestJS JWT 401 오류"
        />
      </label>

      <label className="fieldGroup searchByField">
        <span>검색 범위</span>
        <select name="searchBy" defaultValue={defaultSearchBy}>
          <option value="all">전체</option>
          <option value="title">제목</option>
          <option value="content">본문</option>
        </select>
      </label>

      <label className="fieldGroup tagFilterField">
        <span>태그</span>
        <input name="tag" defaultValue={defaultTag} placeholder="react" />
      </label>

      <Button variant="primary" type="submit">
        검색
      </Button>
    </form>
  )
}
