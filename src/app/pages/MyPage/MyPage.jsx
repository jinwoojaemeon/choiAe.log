import { useState } from 'react';
import { IdolBadge } from '../../components/IdolBadge';
import { PostCard } from '../../components/PostCard';
import { CURRENT_USER, MOCK_POSTS, MOCK_SCHEDULES, MOCK_ALBUMS, IDOLS } from '../../data/mockData';
import useAppStore from '../../../store/appStore';
import * as S from './MyPage.styled';

export default function MyPage() {
  const [activeTab, setActiveTab] = useState('albums');
  const [posts, setPosts] = useState(MOCK_POSTS);
  const settings = useAppStore((state) => state.settings);

  const tabs = [
    { id: 'posts', label: '글', count: CURRENT_USER.posts },
    { id: 'schedule', label: '스케줄', count: MOCK_SCHEDULES.length },
    { id: 'albums', label: '포토앨범', count: MOCK_ALBUMS.length },
    { id: 'timeline', label: '타임라인', count: 89 },
  ];

  const myPosts = posts.filter((post) => post.userId === CURRENT_USER.id);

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
      {/* 커버 이미지 */}
      <S.CoverImageContainer>
        <S.CoverImage src={CURRENT_USER.coverImage} alt="Cover" />
        <S.CoverOverlay />
        
        {/* 프로필 영역 */}
        <S.ProfileSection>
          <S.ProfileAvatar src={CURRENT_USER.avatar} alt={CURRENT_USER.userName} />
          <S.ProfileInfo>
            <S.ProfileName>{CURRENT_USER.userName}</S.ProfileName>
            <S.ProfileHandle>{CURRENT_USER.handle}</S.ProfileHandle>
          </S.ProfileInfo>
          <S.SettingsButton onClick={() => window.location.href = '/settings'}>
            설정
          </S.SettingsButton>
        </S.ProfileSection>
      </S.CoverImageContainer>

      <S.Content>
        {/* 소개 & 정보 */}
        <S.InfoCard>
          <S.Bio>{CURRENT_USER.bio}</S.Bio>

          {/* 최애 아이돌 */}
          <S.IdolList>
            {CURRENT_USER.favoriteIdols.map((idol) => (
              <IdolBadge key={idol.id} idol={idol} size="md" showImage />
            ))}
          </S.IdolList>

          {/* 통계 */}
          <S.Stats>
            <S.StatItem>
              <S.StatNumber>{CURRENT_USER.posts}</S.StatNumber>
              <S.StatLabel>게시글</S.StatLabel>
            </S.StatItem>
            <S.StatItem>
              <S.StatNumber>{CURRENT_USER.followers.toLocaleString()}</S.StatNumber>
              <S.StatLabel>팔로워</S.StatLabel>
            </S.StatItem>
            <S.StatItem>
              <S.StatNumber>{CURRENT_USER.following.toLocaleString()}</S.StatNumber>
              <S.StatLabel>팔로잉</S.StatLabel>
            </S.StatItem>
          </S.Stats>
        </S.InfoCard>

        {/* 탭 */}
        <S.TabsContainer>
          {tabs.map((tab) => (
            <S.TabButton
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              $active={activeTab === tab.id}
            >
              <span>{tab.label}</span>
              <span>({tab.count})</span>
            </S.TabButton>
          ))}
        </S.TabsContainer>

        {/* 콘텐츠 */}
        <S.TabContent>
          {activeTab === 'posts' && (
            <S.PostsList>
              {myPosts.length > 0 ? (
                myPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onBookmark={handleBookmark}
                    cardShadow={settings.cardShadow}
                  />
                ))
              ) : (
                <S.EmptyState>아직 작성한 글이 없습니다.</S.EmptyState>
              )}
            </S.PostsList>
          )}

          {activeTab === 'schedule' && (
            <S.EmptyState>스케줄 기능은 준비 중입니다.</S.EmptyState>
          )}

          {activeTab === 'albums' && (
            <S.EmptyState>포토앨범 기능은 준비 중입니다.</S.EmptyState>
          )}

          {activeTab === 'timeline' && (
            <S.EmptyState>타임라인 기능은 준비 중입니다.</S.EmptyState>
          )}
        </S.TabContent>
      </S.Content>
    </S.Container>
  );
}

