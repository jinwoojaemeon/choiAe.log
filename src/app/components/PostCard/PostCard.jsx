import { Heart, MessageCircle, Bookmark } from 'lucide-react';
import { IdolBadge } from '../IdolBadge';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';
import * as S from './PostCard.styled';

/**
 * @param {Object} props
 * @param {import('../../types').Post} props.post
 * @param {Function} [props.onLike]
 * @param {Function} [props.onBookmark]
 * @param {Function} [props.onComment]
 * @param {boolean} [props.cardShadow]
 */
export function PostCard({ post, onLike, onBookmark, onComment, cardShadow = true }) {
  const categoryLabels = {
    goods: '굿즈',
    concert: '콘서트',
    review: '후기',
    general: '일반',
  };

  const handleLike = () => {
    onLike?.(post.id);
  };

  const handleBookmark = () => {
    onBookmark?.(post.id);
  };

  return (
    <S.PostCardContainer $cardShadow={cardShadow}>
      {/* 작성자 정보 */}
      <S.PostHeader>
        <S.Avatar src={post.userAvatar} alt={post.userName} />
        <S.PostInfo>
          <S.UserInfo>
            <S.UserName>{post.userName}</S.UserName>
            <S.Separator>·</S.Separator>
            <S.TimeAgo>
              {formatDistanceToNow(post.createdAt, { addSuffix: true, locale: ko })}
            </S.TimeAgo>
          </S.UserInfo>
          <S.MetaInfo>
            <IdolBadge idol={post.idol} size="sm" />
            <S.CategoryBadge>{categoryLabels[post.category]}</S.CategoryBadge>
          </S.MetaInfo>
        </S.PostInfo>
      </S.PostHeader>

      {/* 글 내용 */}
      <S.PostContent>
        <S.PostTitle>{post.title}</S.PostTitle>
        <S.PostText>{post.content}</S.PostText>
      </S.PostContent>

      {/* 이미지 */}
      {post.imageUrl && (
        <S.PostImageWrapper>
          <S.PostImage src={post.imageUrl} alt={post.title} />
        </S.PostImageWrapper>
      )}

      {/* 인터랙션 버튼 */}
      <S.PostActions>
        <S.ActionButton
          onClick={handleLike}
          $active={post.isLiked}
          $color="#ef4444"
        >
          <Heart className={post.isLiked ? 'filled' : ''} />
          <span>{post.likes}</span>
        </S.ActionButton>

        <S.ActionButton
          onClick={() => onComment?.(post.id)}
          $color="#3b82f6"
        >
          <MessageCircle />
          <span>{post.comments}</span>
        </S.ActionButton>

        <S.ActionButton
          onClick={handleBookmark}
          $active={post.isBookmarked}
          $color="#eab308"
          $mlAuto
        >
          <Bookmark className={post.isBookmarked ? 'filled' : ''} />
          <span>{post.bookmarks}</span>
        </S.ActionButton>
      </S.PostActions>
    </S.PostCardContainer>
  );
}

