import { useState } from 'react';
import { PostCard } from '../../components/PostCard';
import { IDOLS, MOCK_POSTS } from '../../data/mockData';
import useAppStore from '../../../store/appStore';
import * as S from './IdolHubPage.styled';

export default function IdolHubPage() {
  const [selectedIdol, setSelectedIdol] = useState(IDOLS[0]);
  const [activeTab, setActiveTab] = useState('feed');
  const [posts, setPosts] = useState(MOCK_POSTS);
  const settings = useAppStore((state) => state.settings);

  const tabs = [
    { id: 'feed', label: '피드' },
    { id: 'calendar', label: '캘린더' },
    { id: 'images', label: '이미지' },
    { id: 'goods', label: '굿즈' },
  ];

  const idolPosts = posts.filter((post) => post.idol.id === selectedIdol.id);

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
      {/* 아이돌 선택 */}
      <S.IdolSelector>
        {IDOLS.map((idol) => (
          <S.IdolButton
            key={idol.id}
            onClick={() => setSelectedIdol(idol)}
            $active={selectedIdol.id === idol.id}
            $color={idol.color}
          >
            <S.IdolImage src={idol.imageUrl} alt={idol.name} />
            <S.IdolInfo>
              <S.IdolName>{idol.name}</S.IdolName>
              <S.IdolGroup>{idol.groupName}</S.IdolGroup>
            </S.IdolInfo>
          </S.IdolButton>
        ))}
      </S.IdolSelector>

      {/* 아이돌 정보 */}
      <S.IdolInfoCard $color={selectedIdol.color}>
        <S.IdolInfoTitle>{selectedIdol.name}</S.IdolInfoTitle>
        <S.IdolInfoGroup>{selectedIdol.groupName}</S.IdolInfoGroup>
        <S.IdolTags>
          {['#컴백', '#콘서트', '#굿즈', '#팬미팅'].map((tag) => (
            <S.IdolTag key={tag}>{tag}</S.IdolTag>
          ))}
        </S.IdolTags>
      </S.IdolInfoCard>

      {/* 탭 */}
      <S.TabsContainer>
        {tabs.map((tab) => (
          <S.TabButton
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            $active={activeTab === tab.id}
            $color={selectedIdol.color}
          >
            {tab.label}
          </S.TabButton>
        ))}
      </S.TabsContainer>

      {/* 콘텐츠 */}
      <S.Content>
        {activeTab === 'feed' && idolPosts.length > 0 ? (
          <S.PostsList>
            {idolPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onBookmark={handleBookmark}
                cardShadow={settings.cardShadow}
              />
            ))}
          </S.PostsList>
        ) : activeTab === 'feed' && idolPosts.length === 0 ? (
          <S.EmptyState>아직 {selectedIdol.name}에 대한 글이 없습니다.</S.EmptyState>
        ) : (
          <S.EmptyState>{tabs.find((t) => t.id === activeTab)?.label} 기능은 준비 중입니다.</S.EmptyState>
        )}
      </S.Content>
    </S.Container>
  );
}

