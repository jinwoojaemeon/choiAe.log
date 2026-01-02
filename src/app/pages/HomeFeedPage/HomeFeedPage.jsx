import { useState } from 'react';
import { PostCard } from '../../components/PostCard';
import { MOCK_POSTS } from '../../data/mockData';
import useAppStore from '../../../store/appStore';
import * as S from './HomeFeedPage.styled';

export default function HomeFeedPage() {
  const [filter, setFilter] = useState('all');
  const [posts, setPosts] = useState(MOCK_POSTS);
  const settings = useAppStore((state) => state.settings);

  const filters = [
    { id: 'all', label: '전체' },
    { id: 'follow', label: '팔로우' },
    { id: 'goods', label: '굿즈' },
    { id: 'concert', label: '콘서트' },
    { id: 'review', label: '후기' },
  ];

  const filteredPosts = posts.filter((post) => {
    if (filter === 'all') return true;
    if (filter === 'follow') return false; // 팔로우 기능은 추후 구현
    return post.category === filter;
  });

  const handleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1,
          };
        }
        return post;
      })
    );
  };

  const handleBookmark = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isBookmarked = !post.isBookmarked;
          return {
            ...post,
            isBookmarked,
            bookmarks: isBookmarked ? post.bookmarks + 1 : post.bookmarks - 1,
          };
        }
        return post;
      })
    );
  };

  return (
    <S.Container>
      {/* 글쓰기 프롬프트 */}
      <S.WritePrompt>
        <S.PromptAvatar
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
          alt="User"
        />
        <S.PromptInput
          type="text"
          placeholder="무슨 생각을 하고 계신가요?"
          readOnly
        />
      </S.WritePrompt>

      {/* 필터 */}
      <S.FilterContainer>
        {filters.map((f) => (
          <S.FilterButton
            key={f.id}
            onClick={() => setFilter(f.id)}
            $active={filter === f.id}
          >
            {f.label}
          </S.FilterButton>
        ))}
      </S.FilterContainer>

      {/* 게시글 목록 */}
      <S.PostsList>
        {filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onBookmark={handleBookmark}
            cardShadow={settings.cardShadow}
          />
        ))}

        {/* 로딩 더보기 */}
        <S.LoadingText>더 많은 글을 불러오는 중...</S.LoadingText>
      </S.PostsList>
    </S.Container>
  );
}

