import * as S from './IdolBadge.styled';

/**
 * @param {Object} props
 * @param {import('../../types').Idol} props.idol
 * @param {'sm' | 'md' | 'lg'} [props.size]
 * @param {boolean} [props.showImage]
 */
export function IdolBadge({ idol, size = 'sm', showImage = false }) {
  return (
    <S.BadgeContainer $color={idol.color} $size={size}>
      {showImage && idol.imageUrl && (
        <S.BadgeImage src={idol.imageUrl} alt={idol.name} $size={size} />
      )}
      <S.BadgeText>
        {idol.groupName ? `${idol.groupName} ${idol.name}` : idol.name}
      </S.BadgeText>
    </S.BadgeContainer>
  );
}

