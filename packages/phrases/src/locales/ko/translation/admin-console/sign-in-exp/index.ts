import content from './content.js';
import custom_profile_fields from './custom-profile-fields.js';
import sign_up_and_sign_in from './sign-up-and-sign-in.js';

const sign_in_exp = {
  page_title: '로그인 경험',
  page_title_with_account: '로그인 및 계정',
  title: '로그인 및 계정',
  description: '인증 흐름과 UI 를 사용자 지정하고 실시간으로 기본 제공 경험을 미리 볼 수 있습니다.',
  tabs: {
    branding: '브랜딩',
    sign_up_and_sign_in: '회원가입/로그인',
    collect_user_profile: '사용자 프로필 수집',
    account_center: '계정 센터',
    content: '내용',
    password_policy: '암호 정책',
  },
  welcome: {
    title: '로그인 경험 사용자화',
    description:
      '첫 로그인 설정으로 빠르게 시작하세요. 이 가이드가 필요한 모든 설정에 대해 안내할 거예요.',
    get_started: '시작하기',
    apply_remind: '이 계정이 관리하는 모든 앱의 로그인 경험이 수정되는 것을 주의해 주세요.',
  },
  color: {
    title: '색상',
    primary_color: '브랜드 색상',
    dark_primary_color: '브랜드 색상 (다크 모드)',
    dark_mode: '다크 모드 활성화',
    dark_mode_description: 'Logto 가 브랜드 색상에 알맞게 자동으로 다크 모드 테마를 생성해요.',
    dark_mode_reset_tip: '브랜드 색상에 알맞게 다크 모드 색상',
    reset: '재생성',
    link_color: '링크 및 포커스 색상',
    dark_link_color: '링크 및 포커스 색상(다크)',
  },
  branding: {
    title: '브랜딩 영역',
    ui_style: '스타일',
    with_light: '{{value}}',
    with_dark: '{{value}} (다크)',
    app_logo_and_favicon: '앱 로고 및 파비콘',
    company_logo_and_favicon: '회사 로고 및 파비콘',
    organization_logo_and_favicon: '조직 로고 및 파비콘',
    hide_logto_branding: 'Logto 브랜딩 숨기기',
    hide_logto_branding_description:
      '"Powered by Logto" 문구를 제거하고 깔끔하고 전문적인 로그인 경험에서 브랜드만 돋보이게 하세요.',
    hide_logto_branding_oss_note:
      '이 기능은 <a>Logto Cloud</a> 또는 <selfHosted>셀프 호스팅 플랜</selfHosted>에서 사용할 수 있습니다.',
    brand_name: '브랜드 이름',
    brand_name_placeholder: '예: Entropy 계정 센터',
    tagline: '태그라인',
    tagline_placeholder: '제목 아래에 표시되는 짧은 설명',
    adaptive_logo: '다크 모드 자동 반전 로고',
    adaptive_logo_description:
      '별도의 다크 로고가 없을 때 다크 모드에서 단색 라이트 로고를 자동으로 반전합니다.',
    footer_branding: '바닥글 서명',
    footer_branding_hidden: '숨김',
    footer_branding_custom: '사용자 지정 브랜드',
    footer_branding_logto: 'Logto 배지',
    footer_text: '바닥글 텍스트',
    footer_text_placeholder: 'Powered by Your Brand',
    footer_link_url: '바닥글 링크 URL',
    footer_logo_url: '바닥글 로고 URL(라이트)',
    footer_dark_logo_url: '바닥글 로고 URL(다크)',
    footer_icp_record: 'ICP / 법적 고지',
    footer_icp_record_placeholder: '예: ICP-00000000',
    footer_icp_url: 'ICP / 법적 링크 URL',
  },
  appearance: {
    title: '페이지 디자인',
    preset: '테마 프리셋',
    preset_entropy: 'Entropy',
    preset_entropy_description:
      '중립적 계층 서피스, 모노크롬 CTA, 차분한 블루 포커스 링, 미세한 테크 그리드.',
    preset_classic: '클래식',
    preset_classic_description: '브랜드 색상을 강조한 전통적인 중앙 카드 레이아웃.',
    preset_minimal: '미니멀',
    preset_minimal_description: '프레임 없는 플랫 캔버스와 컴팩트한 왼쪽 정렬 타이포그래피.',
    layout: '페이지 레이아웃',
    layout_centered: '중앙 카드',
    layout_framed: '프레임 카드',
    layout_split_left: '분할(왼쪽 히어로)',
    layout_split_right: '분할(오른쪽 히어로)',
    layout_minimal: '프레임리스 미니멀',
    header_alignment: '헤더 정렬',
    align_center: '가운데',
    align_left: '왼쪽',
    card_width: '카드 너비',
    width_compact: '컴팩트',
    width_default: '기본',
    width_wide: '넓게',
    top_bar: '상단 탐색 모음',
    top_bar_enabled: '고정 반투명 상단 바 표시',
    top_bar_theme_toggle: '상단 바에 라이트/다크 전환 버튼 표시',
    top_bar_home_url: '홈 링크 URL',
    top_bar_home_label: '홈 링크 레이블',
    top_bar_home_label_placeholder: '홈으로 돌아가기',
    top_bar_logo: '상단 바 로고',
    top_bar_logo_tip:
      '모든 페이지의 상단 바에 표시됩니다. 비워 두면 브랜드 로고를 사용합니다. 앱 및 조직 브랜딩은 상단 바를 변경하지 않습니다.',
    top_bar_brand_name: '상단 바 브랜드 이름',
    top_bar_brand_name_placeholder: '기본값은 브랜드 이름',
    card_text: '로그인 카드 텍스트',
    card_text_tip:
      '언어별로 로그인 카드의 제목과 부제목을 설정합니다. 입력하지 않은 언어는 기본 문구를 사용합니다.',
    card_text_language: '언어',
    card_sign_in_title: '로그인 페이지 제목',
    card_register_title: '계정 만들기 페이지 제목',
    card_subtitle: '부제목',
    card_title_placeholder: '기본 제목',
    card_subtitle_placeholder: '기본값은 태그라인',
    card_text_configured: '설정됨: {{languages}}',
    background: '배경 스타일',
    bg_solid: '단색',
    bg_tech_grid: '테크 그리드',
    bg_subtle_gradient: '은은한 그라데이션',
    bg_image: '이미지',
    bg_light_color: '캔버스 색상(라이트)',
    bg_dark_color: '캔버스 색상(다크)',
    bg_image_url: '배경 이미지 URL(라이트)',
    bg_dark_image_url: '배경 이미지 URL(다크)',
    hero_section: '분할 히어로 콘텐츠',
    hero_badge: '히어로 배지',
    hero_badge_placeholder: '통합 인증',
    hero_title: '히어로 제목',
    hero_title_placeholder: '기본값은 브랜드 이름',
    hero_description: '히어로 설명',
    hero_description_placeholder: '제품 또는 워크스페이스 설명을 입력하세요',
    hero_image_url: '히어로 이미지 URL(라이트)',
    hero_dark_image_url: '히어로 이미지 URL(다크)',
    surface_section: '카드 및 타이포그래피',
    light_card_color: '카드 배경색(라이트)',
    dark_card_color: '카드 배경색(다크)',
    card_radius: '카드 모서리 반경',
    control_radius: '컨트롤 모서리 반경',
    radius_none: '없음',
    radius_sm: '작게',
    radius_md: '보통',
    radius_lg: '크게',
    radius_xl: '아주 크게',
    radius_pill: '알약형',
    shadow: '카드 그림자',
    shadow_none: '없음',
    shadow_whisper: '은은함',
    shadow_elevated: '입체감',
    dark_top_highlight: '다크 모드 상단 1px 하이라이트',
    font_preset: '글꼴 패밀리',
    font_noto_sans_sc: 'Noto Sans SC + JetBrains Mono',
    font_inter: 'Inter + JetBrains Mono',
    font_system: '시스템 기본값',
    font_custom: '사용자 지정 웹 폰트',
    custom_font_family: '사용자 지정 font-family',
    custom_font_stylesheet_url: '사용자 지정 폰트 CSS URL (https://)',
    motion_error_shake: '유효성 검사 오류 시 미세 흔들림',
    motion_reduced: '불필요한 애니메이션 줄이기',
    override_section: '페이지 디자인 재정의',
    inherit_tenant: '테넌트 기본값 상속',
  },
  branding_uploads: {
    top_bar_logo: {
      title: '상단 바 로고',
      url: '상단 바 로고 URL',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: '상단 바 로고: {{error}}',
    },
    app_logo: {
      title: '앱 로고',
      url: '앱 로고 URL',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: '앱 로고: {{error}}',
    },
    company_logo: {
      title: '회사 로고',
      url: '회사 로고 URL',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: '회사 로고: {{error}}',
    },
    organization_logo: {
      title: '이미지 업로드',
      url: '조직 로고 URL',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: '조직 로고: {{error}}',
    },
    connector_logo: {
      title: '이미지 업로드',
      url: '커넥터 로고 URL',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: '커넥터 로고: {{error}}',
    },
    favicon: {
      title: '파비콘',
      url: '파비콘 URL',
      url_placeholder: 'https://your.cdn.domain/favicon.ico',
      error: '파비콘: {{error}}',
    },
  },
  custom_ui: {
    title: '커스텀 UI',
    cloud_tag: 'Cloud',
    css_code_editor_title: '커스텀 CSS',
    css_code_editor_field_title: 'CSS 오버라이드',
    css_code_editor_description1: '커스텀 CSS 예제를 확인하세요.',
    css_code_editor_description2: '<a>{{link}}</a>',
    css_code_editor_description_link_content: '더 알아보기',
    css_code_editor_content_placeholder:
      '여기에 CSS 오버라이드를 입력해 모든 요소의 스타일을 원하는 사양에 맞게 조정하세요. 창의성을 표현하고 UI를 돋보이게 하세요.',
    bring_your_ui_title: 'UI 가져오기',
    bring_your_ui_upload_title: '커스텀 UI 자산 업로드',
    bring_your_ui_description:
      'Logto 가미리 제공하는 UI 를 나만의 코드로 대체하기 위해 압축 패키지 (.zip)를 업로드하세요. <a>더 알아보기</a>',
    bring_your_ui_oss_description: '자신의 코드로 로그인 UI를 맞춤 설정하세요.',
    bring_your_ui_oss_card_description:
      '사용자 지정 UI 업로드는 <a>Logto Cloud</a> 또는 <selfHosted>셀프 호스팅 플랜</selfHosted>에서 사용할 수 있습니다. 포크하거나 다시 배포할 필요가 없습니다.',
    bring_your_ui_oss_try_cloud: 'Cloud 사용해 보기',
    preview_with_bring_your_ui_description:
      '커스텀 UI 자산이 성공적으로 업로드되어 현재 제공되고 있습니다. 따라서 기본 제공 미리보기 창이 비활성화되었습니다.\n개인화된 로그인 UI 를 테스트하려면 "실시간 미리보기" 버튼을 클릭하여 새 브라우저 탭에서 엽니다.',
    csp_description:
      '커스텀 로그인 UI에 추가 소스 표현식을 허용하세요. 이 값은 커스텀 UI 자산이 제공될 때만 적용됩니다.',
    csp_script_src: '허용된 script-src',
    csp_script_src_tip:
      '커스텀 UI가 로드하는 스크립트에 대해 https://scripts.example.com 또는 https://*.example.com 같은 HTTPS 소스 표현식을 허용하세요.',
    csp_connect_src: '허용된 connect-src',
    csp_connect_src_tip:
      '커스텀 UI가 보내는 네트워크 요청에 대해 https://api.example.com 또는 wss://events.example.com 같은 HTTPS 또는 WSS 소스 표현식을 허용하세요.',
    csp_source_invalid_error:
      '유효한 소스 표현식을 입력하세요. https:// URL을 사용하세요. connect-src는 wss://도 지원합니다. CSP 키워드와 세미콜론은 지원되지 않습니다.',
    csp_source_duplicate_error: '이 소스 표현식은 이미 목록에 있습니다.',
    coop_tip:
      '커스텀 로그인 UI를 교차 출처 창으로부터 격리하세요. 커스텀 UI 자산이 제공될 때만 적용됩니다.',
    coop_unsafe_none: '설정 안 함 (헤더 없음)',
    coop_warning:
      '로그인 페이지를 팝업으로 열고 window.opener에 의존하는 앱은 더 이상 작동하지 않습니다. 커스텀 UI가 연 팝업도 소셜 로그인 콜백처럼 커스텀 UI로 다시 돌아오면 window.opener를 잃습니다. same-origin에서는 팝업이 열리자마자 window.opener를 잃습니다.',
  },
  account_center: {
    recent_authentication: {
      title: '최근 인증',
      description:
        '비밀번호 변경이나 2단계 인증 해제와 같은 민감한 계정 작업은 Account Center에서든 Account API를 호출하는 앱에서든 최근 로그인이 필요합니다. 이 기간은 로그인이 얼마나 최근이어야 하는지를 정의합니다.',
      maximum_authentication_age_in_minutes: '최대 인증 경과 시간(분)',
      maximum_authentication_age_in_minutes_tip:
        '로그인이 민감한 작업에 충분히 최신으로 유지되는 기간입니다. 클라이언트는 `max_age` 파라미터로 더 짧은 기간을 요청할 수 있습니다.',
    },
    title: '계정 센터',
    description: 'Logto API로 계정 센터 플로우를 사용자 지정하세요.',
    enable_account_api: '계정 센터와 Account API 활성화',
    enable_account_api_description:
      '최종 사용자용 Account API와 Logto의 즉시 제공되는 계정 센터를 함께 활성화합니다. 끄면 두 기능 모두 사용할 수 없습니다.',
    field_options: {
      off: '끄기',
      edit: '편집',
      read_only: '읽기 전용',
      enabled: '활성화됨',
      disabled: '비활성화됨',
    },
    sections: {
      account_security: {
        title: '계정 보안',
        description:
          'Account API 접근을 관리해 사용자가 애플리케이션에 로그인한 뒤 자신의 신원 정보와 인증 요소를 확인하거나 수정할 수 있도록 합니다.',
        security_verification: {
          title: '보안 인증',
          description:
            '보안 설정을 변경하기 전에 사용자는 본인 확인을 완료하고 유효 기간 10분의 검증 기록 ID를 받아야 합니다. 인증 방법(이메일, 전화, 비밀번호)을 활성화하려면 아래 Account API 권한을 <strong>읽기 전용</strong>(최소) 또는 <strong>편집</strong>으로 설정하여 시스템이 사용자의 설정 여부를 감지할 수 있도록 하세요. <a>자세히 알아보기</a>',
          description_step_up:
            '보안 설정을 변경하기 전에 내장 Account Center에서는 최근 로그인이 필요합니다. 현재 로그인이 구성된 최근 인증 기간보다 오래된 경우 Account Center는 OIDC step-up을 시작하고 사용자에게 본인 확인을 요청합니다. 사용자가 Account Center에서 인증 방법(이메일, 전화 또는 비밀번호)을 보거나 관리할 수 있도록 하려면 아래에서 해당 Account API 권한을 <strong>읽기 전용</strong> 또는 <strong>편집</strong>으로 설정하세요. 이러한 민감한 작업의 경우 Account API를 직접 호출하는 앱은 계속 검증 기록 ID를 사용할 수 있습니다. <a>자세히 알아보기</a>',
        },
        groups: {
          identifiers: {
            title: '식별자',
          },
          authentication_factors: {
            title: '인증 요소',
          },
          session_management: {
            title: '세션 관리',
          },
          developer_settings: {
            title: '개발자 설정',
          },
        },
      },
      user_profile: {
        title: '사용자 프로필',
        description:
          'Account API 접근을 관리해 사용자가 로그인 후 기본 또는 사용자 지정 프로필 데이터를 확인하거나 수정할 수 있도록 합니다.',
        groups: {
          profile_data: {
            title: '프로필 데이터',
          },
        },
      },
      secret_vault: {
        title: '비밀 보관소',
        description:
          '소셜 및 엔터프라이즈 커넥터를 위해 서드파티 액세스 토큰을 안전하게 저장해 해당 API를 호출합니다(예: Google 캘린더에 일정 추가).',
        third_party_token_storage: {
          title: '서드파티 토큰',
          third_party_access_token_retrieval: '서드파티 액세스 토큰 가져오기',
          third_party_token_tooltip:
            '토큰을 저장하려면 해당 소셜 또는 엔터프라이즈 커넥터 설정에서 이 옵션을 활성화하세요.',
          third_party_token_description:
            'Account API를 활성화하면 서드파티 토큰 가져오기가 자동으로 활성화됩니다.',
        },
      },
    },
    fields: {
      email: '이메일 주소',
      phone: '전화번호',
      social: '소셜 식별자',
      password: '비밀번호',
      mfa: '다중 요소 인증',
      passkey: 'Passkey',
      username: '사용자 이름',
      name: '이름',
      avatar: '아바타',
      profile: '프로필',
      profile_description: '구조화된 프로필 속성에 대한 접근을 제어합니다.',
      custom_data: '사용자 정의 데이터',
      custom_data_description: '사용자에 저장된 사용자 정의 JSON 데이터에 대한 접근을 제어합니다.',
      sessions: '세션',
      trusted_devices: '신뢰할 수 있는 기기',
      personal_access_tokens: '개인 액세스 토큰',
      personal_access_tokens_description:
        '이를 활성화하면 사용자가 로그아웃 및 비밀번호 재설정 후에도 유지되는 장기 개인 액세스 토큰을 생성할 수 있으며, 토큰 교환이 활성화된 모든 퍼스트 파티 애플리케이션에서 이를 액세스 토큰으로 교환할 수 있습니다.',
    },
    profile_fields: {
      title: '사전 구축된 계정 센터의 프로필 필드',
      add_profile_fields: '프로필 필드 추가',
      hint: {
        not_in_list: '목록에 없나요?',
        set_up: '지금 설정',
        go_to: '다른 프로필 필드.',
      },
      disabled_hint: {
        name: "이 필드를 추가하려면 먼저 아래의 사용자 프로필 섹션에서 '이름' 권한을 '편집/읽기 전용'으로 설정하세요.",
        avatar:
          "이 필드를 추가하려면 먼저 아래의 사용자 프로필 섹션에서 '아바타' 권한을 '편집/읽기 전용'으로 설정하세요.",
        profile:
          "이 필드를 추가하려면 먼저 아래의 사용자 프로필 섹션에서 '프로필' 권한을 '편집/읽기 전용'으로 설정하세요.",
        custom_data:
          "이 필드를 추가하려면 먼저 아래의 사용자 프로필 섹션에서 '사용자 정의 데이터' 권한을 '편집/읽기 전용'으로 설정하세요.",
      },
    },
    webauthn_related_origins: 'WebAuthn 관련 오리진',
    webauthn_related_origins_description:
      'Account API를 통해 패스키를 등록할 수 있도록 허용된 프런트엔드 애플리케이션 도메인을 추가하세요.',
    webauthn_related_origins_error: '오리진은 https:// 또는 http:// 로 시작해야 합니다',
    delete_account_url: '계정 삭제',
    delete_account_url_description:
      '맞춤 로직으로 계정 삭제를 처리할 자체 엔드포인트 URL을 제공하세요.',
    prebuilt_ui: {
      title: '기본 제공 UI 통합',
      description:
        '기본 제공 UI를 사용하여 즉시 제공되는 계정 센터, 보안 검증 또는 단일 프로필 업데이트 흐름을 빠르게 통합하세요. 도메인과 경로를 결합하여 계정 센터 URL을 형성하기만 하면 됩니다(예: https://auth.foo.com/account/email).',
      permission_notice:
        '이 사전 구축된 흐름을 통합하려면 아래 설정에서 관련 계정 API 권한을 <strong>편집</strong>으로 설정하세요.',
      account_center_title: '즉시 제공되는 계정 센터 통합',
      account_center_description:
        '사용자를 계정 센터로 라우팅하여 이메일, 전화번호, 사용자 이름, 비밀번호, MFA 및 연결된 계정 등 보안 설정을 관리합니다.',
      flows_title: '기본 제공 보안 설정 흐름 통합',
      single_task_flows_title: '즉시 제공되는 단일 작업 흐름 통합',
      flows_description:
        '도메인과 경로를 결합하여 계정 설정 URL 을 형성하세요 (예: https://auth.foo.com/account/email). 선택적으로 `redirect=`를 추가하여 성공적인 업데이트 후 사용자를 앱으로 되돌리거나, `show_success=true`로 성공 페이지를 표시하거나, `ui_locales=`로 기본 언어를 재정의하거나, `login_hint=`로 로그인 페이지의 식별자를 미리 채우거나, `identifier=`로 이메일, 전화번호 또는 사용자 이름 경로에서 새 값을 미리 채울 수 있습니다.',
      single_task_flows_description:
        '사용자를 특정 흐름(예: 이메일 연결)으로 바로 라우팅합니다. 선택적으로 성공적인 업데이트 후 사용자를 앱으로 되돌리기 위해 `redirect=`를, 성공 페이지를 계속 표시하기 위해 `show_success=true`를, 기본 언어를 재정의하기 위해 `ui_locales=`를, 로그인 페이지의 식별자를 미리 채우기 위해 `login_hint=`를, 또는 이메일, 전화번호 또는 사용자 이름 경로에서 새 값을 미리 채우기 위해 `identifier=`를 추가할 수 있습니다.',
      tooltips: {
        email: '주 이메일 주소 업데이트',
        phone: '주 전화번호 업데이트',
        username: '사용자 이름 업데이트',
        password: '새 비밀번호 설정',
        social: '로그인용 소셜 계정 연동',
        social_change: '다른 연동된 소셜 계정으로 변경',
        social_remove: '연동된 소셜 계정 제거',
        authenticator_app: '다중 요소 인증을 위한 새 인증 앱 설정',
        authenticator_app_replace: 'Replace your existing authenticator app with a new one',
        passkey_add: '새 패스키 등록',
        passkey_manage: '기존 패스키 관리 또는 새 패스키 추가',
        backup_codes_generate: '새로운 10 개의 백업 코드 세트 생성',
        backup_codes_manage: '사용 가능한 백업 코드 보기 또는 새로 생성',
        account_center:
          '계정 센터에 액세스하여 이메일, 전화번호, 사용자 이름, 비밀번호, MFA 및 연결된 계정 등 보안 설정 관리',
        profile: '개인 정보(예: 이름, 아바타)를 관리하는 중앙 허브',
        sessions: '여러 기기에서 활성 세션을 조회하고 관리',
      },
      customize_note: '기본 제공 경험이 원치 않으시나요? 대신 계정 API 를 사용하여',
      customize_link: '흐름을 완전히 사용자화할 수 있습니다.',
    },
    custom_css: {
      title: '커스텀 CSS',
      description: '커스텀 CSS를 사용하여 계정 센터의 모양을 사용자 지정합니다.',
    },
  },
  sign_up_and_sign_in,
  content,
  setup_warning: {
    no_connector_sms:
      'SMS 연동 설정이 아직 없어요. 이 구성을 완료하기 전에는 사용자가 이 로그인 방식으로 로그인 할 수 없어요. "연동 설정"에서 <a>{{link}}</a>하세요.',
    no_connector_email:
      '이메일 연동 설정이 아직 없어요. 이 구성을 완료하기 전에는 사용자가 이 로그인 방식으로 로그인 할 수 없어요. "연동 설정"에서 <a>{{link}}</a>하세요.',
    no_connector_social:
      '아직 소셜 커넥터를 설정하지 않았습니다. 소셜 로그인 방법을 적용하려면 먼저 커넥터를 추가하십시오. "커넥터"에서 <a>{{link}}</a>을(를) 확인하십시오.',
    no_connector_email_account_center:
      '이메일 커넥터가 아직 설정되지 않았습니다. <a>"이메일 및 SMS 커넥터"</a>에서 설정하세요.',
    no_connector_sms_account_center:
      'SMS 커넥터가 아직 설정되지 않았습니다. <a>"이메일 및 SMS 커넥터"</a>에서 설정하세요.',
    no_connector_social_account_center:
      '소셜 커넥터가 아직 설정되지 않았습니다. <a>"소셜 커넥터"</a>에서 설정하세요.',
    no_mfa_factor: '아직 MFA 팩터가 설정되지 않았습니다. <a>{{link}}</a>에서 설정하세요.',
    setup_link: '설정',
  },
  save_alert: {
    description:
      '새 로그인 및 회원가입 방법을 추가하고 있어요. 모든 사용자가 새 설정의 영향을 받을 수 있어요. 정말로 추가할까요?',
    before: '이전',
    after: '이후',
    sign_up: '회원가입',
    sign_in: '로그인',
    social: '소셜',
    forgot_password_migration_notice:
      '사용자 정의 방법을 지원하도록 비밀번호 찾기 확인을 업그레이드했습니다. 이전에는 이메일 및 SMS 커넥터에 의해 자동으로 결정되었습니다. 업그레이드를 완료하려면 <strong>확인</strong>을 클릭하세요.',
  },
  preview: {
    title: '로그인 화면 미리보기',
    live_preview: '실시간 미리보기',
    live_preview_tip: '저장하여 변경 사항 미리보기',
    native: '네이티브',
    desktop_web: '데스크톱 웹',
    mobile_web: '모바일 웹',
    desktop: '데스크톱',
    mobile: '모바일',
    sign_in_page: '로그인',
    register_page: '회원가입',
  },
  custom_profile_fields,
};

export default Object.freeze(sign_in_exp);
