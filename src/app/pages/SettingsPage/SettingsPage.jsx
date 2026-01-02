import { Sun, Moon, Palette, Layout, Eye, Type } from 'lucide-react';
import useAppStore from '../../../store/appStore';
import * as S from './SettingsPage.styled';

export default function SettingsPage() {
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);

  const updateSetting = (key, value) => {
    updateSettings({ [key]: value });
  };

  return (
    <S.Container>
      <S.Grid>
        {/* 설정 옵션 */}
        <S.SettingsSection>
          <S.SectionHeader>
            <S.SectionTitle>스킨 설정</S.SectionTitle>
            <S.SectionDescription>나만의 팬덤 공간을 꾸며보세요</S.SectionDescription>
          </S.SectionHeader>

          {/* 테마 */}
          <S.SettingCard>
            <S.SettingHeader>
              <Palette />
              <S.SettingTitle>테마</S.SettingTitle>
            </S.SettingHeader>
            <S.OptionList>
              {[
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
                { id: 'idol-color', label: 'Idol Color', icon: Palette },
              ].map((theme) => {
                const Icon = theme.icon;
                return (
                  <S.OptionButton
                    key={theme.id}
                    onClick={() => updateSetting('theme', theme.id)}
                    $active={settings.theme === theme.id}
                  >
                    <Icon />
                    <span>{theme.label}</span>
                    {settings.theme === theme.id && <span>✓</span>}
                  </S.OptionButton>
                );
              })}
            </S.OptionList>
          </S.SettingCard>

          {/* 레이아웃 */}
          <S.SettingCard>
            <S.SettingHeader>
              <Layout />
              <S.SettingTitle>레이아웃 스타일</S.SettingTitle>
            </S.SettingHeader>
            <S.OptionList>
              {[
                { id: 'blog', label: 'Blog 스타일', desc: 'Tistory 같은 블로그 느낌' },
                { id: 'sns', label: 'SNS 스타일', desc: 'Instagram/Threads 느낌' },
                { id: 'magazine', label: 'Magazine 스타일', desc: '매거진 레이아웃' },
              ].map((layout) => (
                <S.OptionButton
                  key={layout.id}
                  onClick={() => updateSetting('layout', layout.id)}
                  $active={settings.layout === layout.id}
                >
                  <div>
                    <p>{layout.label}</p>
                    <p>{layout.desc}</p>
                  </div>
                  {settings.layout === layout.id && <span>✓</span>}
                </S.OptionButton>
              ))}
            </S.OptionList>
          </S.SettingCard>

          {/* 추가 옵션 */}
          <S.SettingCard>
            <S.SettingHeader>
              <Eye />
              <S.SettingTitle>추가 옵션</S.SettingTitle>
            </S.SettingHeader>
            <S.OptionsList>
              <S.OptionRow>
                <span>카드 그림자</span>
                <S.ToggleButton
                  onClick={() => updateSetting('cardShadow', !settings.cardShadow)}
                  $active={settings.cardShadow}
                >
                  <S.ToggleThumb $active={settings.cardShadow} />
                </S.ToggleButton>
              </S.OptionRow>

              <S.OptionGroup>
                <S.OptionLabel>둥근 모서리</S.OptionLabel>
                <S.OptionButtons>
                  {[
                    { id: 'sm', label: '작게' },
                    { id: 'md', label: '보통' },
                    { id: 'lg', label: '크게' },
                  ].map((radius) => (
                    <S.OptionButton
                      key={radius.id}
                      onClick={() => updateSetting('borderRadius', radius.id)}
                      $active={settings.borderRadius === radius.id}
                    >
                      {radius.label}
                    </S.OptionButton>
                  ))}
                </S.OptionButtons>
              </S.OptionGroup>

              <S.OptionGroup>
                <S.OptionLabel>
                  <Type />
                  폰트
                </S.OptionLabel>
                <S.OptionButtons>
                  {[
                    { id: 'default', label: '기본' },
                    { id: 'serif', label: 'Serif' },
                    { id: 'mono', label: 'Mono' },
                  ].map((font) => (
                    <S.OptionButton
                      key={font.id}
                      onClick={() => updateSetting('font', font.id)}
                      $active={settings.font === font.id}
                    >
                      {font.label}
                    </S.OptionButton>
                  ))}
                </S.OptionButtons>
              </S.OptionGroup>
            </S.OptionsList>
          </S.SettingCard>
        </S.SettingsSection>

        {/* 미리보기 */}
        <S.PreviewSection>
          <S.PreviewCard>
            <S.PreviewTitle>실시간 미리보기</S.PreviewTitle>
            <S.PreviewBox>
              <S.PreviewItem
                $cardShadow={settings.cardShadow}
                $borderRadius={settings.borderRadius}
                $font={settings.font}
              >
                <S.PreviewHeader>
                  <S.PreviewAvatar />
                  <div>
                    <p>샘플 게시글</p>
                    <p>2시간 전</p>
                  </div>
                </S.PreviewHeader>
                <S.PreviewTitleText>게시글 제목입니다</S.PreviewTitleText>
                <S.PreviewText>
                  이것은 미리보기 텍스트입니다. 설정이 실시간으로 반영됩니다.
                </S.PreviewText>
                <S.PreviewActions>
                  <span>❤️ 123</span>
                  <span>💬 45</span>
                  <span>🔖 67</span>
                </S.PreviewActions>
              </S.PreviewItem>
            </S.PreviewBox>
            <S.PreviewNote>설정은 자동으로 저장됩니다</S.PreviewNote>
          </S.PreviewCard>
        </S.PreviewSection>
      </S.Grid>
    </S.Container>
  );
}

