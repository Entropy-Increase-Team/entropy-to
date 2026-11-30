import content from './content.js';
import custom_profile_fields from './custom-profile-fields.js';
import sign_up_and_sign_in from './sign-up-and-sign-in.js';

const sign_in_exp = {
  page_title: 'Oturum Açma Deneyimi',
  page_title_with_account: 'Oturum açma ve hesap',
  title: 'Oturum açma ve hesap',
  description:
    "Kimlik doğrulama akışlarını ve UI'yı özelleştirin ve hazır deneyimi gerçek zamanlı olarak önizleyin.",
  tabs: {
    branding: 'Markalaşma',
    sign_up_and_sign_in: 'Kaydol ve Oturum Aç',
    collect_user_profile: 'Kullanıcı profili topla',
    account_center: 'Hesap merkezi',
    content: 'İçerik',
    password_policy: 'Şifre politikası',
  },
  welcome: {
    title: 'Oturum açma deneyimini özelleştirin',
    description:
      'İlk oturum açma işleminizi hızlı bir şekilde başlatın. Bu kılavuz, tüm gerekli ayarları size anlatır.',
    get_started: 'Başla',
    apply_remind:
      'Lütfen unutmayın ki, oturum açma deneyimi bu hesap altındaki tüm uygulamalar için geçerli olacaktır.',
  },
  color: {
    title: 'RENK',
    primary_color: 'Marka rengi',
    dark_primary_color: 'Marka rengi (Koyu)',
    dark_mode: 'Koyu modu etkinleştir',
    dark_mode_description:
      'Uygulamanız, markanızın rengine ve logo algoritmasına göre otomatik olarak oluşturulmuş bir koyu mod temasına sahip olacaktır. Özelleştirmekte özgürsünüz.',
    dark_mode_reset_tip: 'Marka rengine göre koyu mod rengini yeniden hesaplayınız.',
    reset: 'Yeniden hesapla',
    link_color: 'Bağlantı ve odak rengi',
    dark_link_color: 'Bağlantı ve odak rengi (koyu)',
  },
  branding: {
    title: 'MARKA ALANI',
    ui_style: 'Stil',
    with_light: '{{value}}',
    with_dark: '{{value}} (dark)',
    app_logo_and_favicon: 'Uygulama logosu ve favicon',
    company_logo_and_favicon: 'Şirket logosu ve favicon',
    organization_logo_and_favicon: 'Organizasyon logosu ve favicon',
    hide_logto_branding: 'Logto markasını gizle',
    hide_logto_branding_description:
      '"Powered by Logto" ibaresini kaldırın. Temiz ve profesyonel bir oturum açma deneyimiyle yalnızca kendi markanızı öne çıkarın.',
    hide_logto_branding_oss_note:
      'Bu özellik <a>Logto Cloud</a> veya <selfHosted>self-hosted planlarda</selfHosted> kullanılabilir.',
    brand_name: 'Marka adı',
    brand_name_placeholder: 'örn. Entropy Hesap Merkezi',
    tagline: 'Alt başlık',
    tagline_placeholder: 'Ana başlığın altında gösterilen kısa açıklama',
    adaptive_logo: 'Koyu modda uyarlanabilir logo',
    adaptive_logo_description:
      'Ayrı bir koyu logo ayarlanmadığında koyu modda tek renkli açık logoyu otomatik ters çevirir.',
    footer_branding: 'Alt bilgi imzası',
    footer_branding_hidden: 'Gizli',
    footer_branding_custom: 'Özel marka',
    footer_branding_logto: 'Logto rozeti',
    footer_text: 'Alt bilgi metni',
    footer_text_placeholder: 'Powered by Your Brand',
    footer_link_url: 'Alt bilgi bağlantı URL',
    footer_logo_url: 'Alt bilgi logo URL (açık)',
    footer_dark_logo_url: 'Alt bilgi logo URL (koyu)',
    footer_icp_record: 'ICP / Yasal kayıt',
    footer_icp_record_placeholder: 'örn. ICP-00000000',
    footer_icp_url: 'Yasal kayıt bağlantı URL',
  },
  appearance: {
    title: 'SAYFA TASARIMI',
    preset: 'Tema ön ayarı',
    preset_entropy: 'Entropy',
    preset_entropy_description:
      'Nötr katmanlı yüzeyler, monokrom CTA, sakin mavi odak halkası ve ince teknik ızgara.',
    preset_classic: 'Klasik',
    preset_classic_description: 'Marka rengi vurgularına sahip geleneksel ortalanmış kart düzeni.',
    preset_minimal: 'Minimal',
    preset_minimal_description: 'Çerçevesiz düz tuval ve sola hizalı kompakt tipografi.',
    layout: 'Sayfa düzeni',
    layout_centered: 'Ortalanmış kart',
    layout_framed: 'Çerçeveli kart',
    layout_split_left: 'Bölünmüş (Hero sol)',
    layout_split_right: 'Bölünmüş (Hero sağ)',
    layout_minimal: 'Çerçevesiz minimal',
    header_alignment: 'Başlık hizalaması',
    align_center: 'Orta',
    align_left: 'Sol',
    card_width: 'Kart genişliği',
    width_compact: 'Kompakt',
    width_default: 'Varsayılan',
    width_wide: 'Geniş',
    top_bar: 'Üst gezinme çubuğu',
    top_bar_enabled: 'Sabit buzlu üst çubuğu göster',
    top_bar_theme_toggle: 'Üst çubukta açık/koyu tema anahtarı göster',
    top_bar_home_url: 'Ana sayfa bağlantı URL',
    top_bar_home_label: 'Ana sayfa bağlantı etiketi',
    top_bar_home_label_placeholder: 'Ana sayfaya dön',
    top_bar_logo: 'Üst çubuk logosu',
    top_bar_logo_tip:
      'Her sayfanın üst çubuğunda gösterilir. Marka logosunu kullanmak için boş bırakın. Uygulama ve organizasyon markalaması üst çubuğu asla değiştirmez.',
    top_bar_brand_name: 'Üst çubuk marka adı',
    top_bar_brand_name_placeholder: 'Varsayılan olarak marka adı',
    card_text: 'Giriş kartı metni',
    card_text_tip:
      'Her dil için giriş kartının başlığını ve alt başlığını ayarlayın. Metni olmayan diller varsayılan metni kullanır.',
    card_text_language: 'Dil',
    card_sign_in_title: 'Giriş sayfası başlığı',
    card_register_title: 'Hesap oluşturma sayfası başlığı',
    card_subtitle: 'Alt başlık',
    card_title_placeholder: 'Varsayılan başlık',
    card_subtitle_placeholder: 'Varsayılan olarak slogan',
    card_text_configured: 'Yapılandırıldı: {{languages}}',
    background: 'Arka plan stili',
    bg_solid: 'Düz renk',
    bg_tech_grid: 'Teknik ızgara',
    bg_subtle_gradient: 'Hafif gradyan',
    bg_image: 'Görsel',
    bg_light_color: 'Tuval rengi (açık)',
    bg_dark_color: 'Tuval rengi (koyu)',
    bg_image_url: 'Arka plan görsel URL (açık)',
    bg_dark_image_url: 'Arka plan görsel URL (koyu)',
    hero_section: 'Bölünmüş Hero içeriği',
    hero_badge: 'Hero rozeti',
    hero_badge_placeholder: 'Birleşik Kimlik',
    hero_title: 'Hero başlığı',
    hero_title_placeholder: 'Varsayılan olarak marka adı',
    hero_description: 'Hero açıklaması',
    hero_description_placeholder: 'Ürününüzü veya çalışma alanınızı tanıtın',
    hero_image_url: 'Hero görsel URL (açık)',
    hero_dark_image_url: 'Hero görsel URL (koyu)',
    surface_section: 'Kart ve tipografi',
    light_card_color: 'Kart yüzeyi (açık)',
    dark_card_color: 'Kart yüzeyi (koyu)',
    card_radius: 'Kart köşe yarıçapı',
    control_radius: 'Kontrol köşe yarıçapı',
    radius_none: 'Yok',
    radius_sm: 'Küçük',
    radius_md: 'Orta',
    radius_lg: 'Büyük',
    radius_xl: 'Çok büyük',
    radius_pill: 'Kapsül',
    shadow: 'Kart gölgesi',
    shadow_none: 'Düz',
    shadow_whisper: 'Hafif',
    shadow_elevated: 'Belirgin',
    dark_top_highlight: 'Koyu modda 1px üst vurgu çizgisi',
    font_preset: 'Yazı tipi ailesi',
    font_noto_sans_sc: 'Noto Sans SC + JetBrains Mono',
    font_inter: 'Inter + JetBrains Mono',
    font_system: 'Sistem varsayılanı',
    font_custom: 'Özel web yazı tipi',
    custom_font_family: 'Özel font-family',
    custom_font_stylesheet_url: 'Özel yazı tipi CSS URL (https://)',
    motion_error_shake: 'Doğrulama hatasında hafif titreme',
    motion_reduced: 'Gereksiz animasyonları azalt',
    override_section: 'Sayfa tasarımı geçersiz kılma',
    inherit_tenant: 'Kiracı varsayılanını devral',
  },
  branding_uploads: {
    top_bar_logo: {
      title: 'Üst çubuk logosu',
      url: "Üst çubuk logosu URL'si",
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Üst çubuk logosu: {{error}}',
    },
    app_logo: {
      title: 'Uygulama logosu',
      url: "Uygulama logosu URL'si",
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Uygulama logosu: {{error}}',
    },
    company_logo: {
      title: 'Şirket logosu',
      url: "Şirket logosu URL'si",
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Şirket logosu: {{error}}',
    },
    organization_logo: {
      title: 'Görsel yükle',
      url: "Organizasyon logosu URL'si",
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Organizasyon logosu: {{error}}',
    },
    connector_logo: {
      title: 'Görsel yükle',
      url: "Bağlayıcı logosu URL'si",
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Bağlayıcı logosu: {{error}}',
    },
    favicon: {
      title: 'Favicon',
      url: "Favicon URL'si",
      url_placeholder: 'https://your.cdn.domain/favicon.ico',
      error: 'Favicon: {{error}}',
    },
  },
  custom_ui: {
    title: 'Özelleştirilmiş UI',
    cloud_tag: 'Cloud',
    css_code_editor_title: 'Özelleştirilmiş CSS',
    css_code_editor_field_title: 'CSS geçersiz kılma',
    css_code_editor_description1: 'Özelleştirilmiş CSS örneğine bakın.',
    css_code_editor_description2: '<a>{{link}}</a>',
    css_code_editor_description_link_content: 'Daha fazla bilgi edinin',
    css_code_editor_content_placeholder:
      "İstediğiniz özelliklere göre herhangi bir öğenin stillerini uyarlamak için CSS geçersiz kılmalarınızı buraya girin. Yaratıcılığınızı ifade edin ve UI'nizi öne çıkarın.",
    bring_your_ui_title: "UI'nizi Getirin",
    bring_your_ui_upload_title: 'Özel UI varlıklarını yükle',
    bring_your_ui_description:
      "Logto'nun önceden oluşturulmuş UI'sini kendi kodunuzla değiştirmek için sıkıştırılmış bir paket (.zip) yükleyin. <a>Daha fazla bilgi edinin</a>",
    bring_your_ui_oss_description: 'Oturum açma arayüzünü kendi kodunuzla özelleştirin.',
    bring_your_ui_oss_card_description:
      'Özel arayüz yükleme, <a>Logto Cloud</a> veya <selfHosted>self-hosted planlarda</selfHosted> kullanılabilir. Fork almanıza veya yeniden dağıtmanıza gerek yok.',
    bring_your_ui_oss_try_cloud: "Cloud'u deneyin",
    preview_with_bring_your_ui_description:
      'Özelleştirilmiş UI varlıklarınız başarıyla yüklendi ve şimdi sunuluyor. Sonuç olarak, yerleşik önizleme penceresi devre dışı bırakıldı.\nKişiselleştirilmiş oturum açma UI\'nizi test etmek için "Canlı Önizleme" düğmesine tıklayarak yeni bir tarayıcı sekmesinde açın.',
    csp_description:
      'Özel oturum açma UI’niz için ek kaynak ifadelerine izin verin. Bu değerler yalnızca özel UI varlıkları sunulduğunda uygulanır.',
    csp_script_src: 'İzin verilen script-src',
    csp_script_src_tip:
      'Özel UI’niz tarafından yüklenen betikler için https://scripts.example.com veya https://*.example.com gibi HTTPS kaynak ifadelerine izin verin.',
    csp_connect_src: 'İzin verilen connect-src',
    csp_connect_src_tip:
      'Özel UI’nizin yaptığı ağ istekleri için https://api.example.com veya wss://events.example.com gibi HTTPS ya da WSS kaynak ifadelerine izin verin.',
    csp_source_invalid_error:
      'Geçerli bir kaynak ifadesi girin. https:// URL’leri kullanın; connect-src ayrıca wss:// desteği sunar. CSP anahtar kelimeleri ve noktalı virgüller desteklenmez.',
    csp_source_duplicate_error: 'Bu kaynak ifadesi zaten listede.',
    coop_tip:
      'Özel oturum açma UI’nizi farklı kaynaklı pencerelerden yalıtın. Yalnızca özel UI varlıkları sunulduğunda uygulanır.',
    coop_unsafe_none: 'Ayarlanmadı (başlık yok)',
    coop_warning:
      'Oturum açma sayfasını bir açılır pencerede açan ve window.opener kullanan uygulamalar çalışmayı durdurur. Özel UI’nizin açtığı açılır pencereler de özel UI’nize geri döndüklerinde (örneğin sosyal oturum açma geri çağrısında) window.opener bağlantısını kaybeder. same-origin ile bu bağlantıyı açıldıkları anda kaybederler.',
  },
  account_center: {
    recent_authentication: {
      title: 'Son kimlik doğrulama',
      description:
        "Parola değiştirme veya 2 aşamalı doğrulamayı kapatma gibi hassas hesap işlemleri, Account Center'da ya da Account API'yi çağıran bir uygulamada yapılsın, yakın zamanda oturum açmayı gerektirir. Bu pencere, oturum açmanın ne kadar yeni olması gerektiğini tanımlar.",
      maximum_authentication_age_in_minutes: 'Dakika cinsinden maksimum kimlik doğrulama yaşı',
      maximum_authentication_age_in_minutes_tip:
        'Bir oturum açmanın hassas işlemler için ne kadar süre yeterince yeni kaldığı. Bir istemci `max_age` parametresiyle daha kısa bir pencere isteyebilir.',
    },
    title: 'HESAP MERKEZİ',
    description: "Hesap merkezi akışlarını Logto API'leriyle özelleştirin.",
    enable_account_api: "Hesap merkezi ve Account API'yi etkinleştir",
    enable_account_api_description:
      "Son kullanıcıya yönelik Account API'yi ve Logto'nun hazır hesap merkezini birlikte etkinleştirir. Kapatıldığında bu iki özellik de kullanılamaz.",
    field_options: {
      off: 'Kapalı',
      edit: 'Düzenle',
      read_only: 'Yalnızca okuma',
      enabled: 'Etkin',
      disabled: 'Devre dışı',
    },
    sections: {
      account_security: {
        title: 'HESAP GÜVENLİĞİ',
        description:
          'Account API erişimini yöneterek kullanıcıların uygulamada oturum açtıktan sonra kimlik bilgilerini ve kimlik doğrulama faktörlerini görüntülemesine veya düzenlemesine izin verin.',
        security_verification: {
          title: 'Güvenlik doğrulaması',
          description:
            'Güvenlik ayarlarını değiştirmeden önce kullanıcıların kimliğini doğrulayıp 10 dakika geçerli bir doğrulama kayıt kimliği almaları gerekir. Bir doğrulama yöntemini (e-posta, telefon, şifre) etkinleştirmek için aşağıdaki Account API iznini <strong>Yalnızca okuma</strong> (minimum) veya <strong>Düzenle</strong> olarak ayarlayın, böylece sistem kullanıcının yapılandırıp yapılandırmadığını algılayabilir. <a>Daha fazla bilgi</a>',
          description_step_up:
            "Güvenlik ayarlarını değiştirmeden önce yerleşik Account Center yakın zamanda oturum açmayı gerektirir. Mevcut oturum açma, yapılandırılmış son kimlik doğrulama penceresinden daha eskiyse Account Center bir OIDC step-up başlatır ve kullanıcıdan kimliğini doğrulamasını ister. Kullanıcıların Account Center'da bir doğrulama yöntemini (e-posta, telefon veya parola) görüntülemesine veya yönetmesine izin vermek için aşağıdaki ilgili Account API iznini <strong>Yalnızca okuma</strong> veya <strong>Düzenle</strong> olarak ayarlayın. Bu hassas işlemler için Account API'yi doğrudan çağıran uygulamalar bunun yerine bir doğrulama kayıt kimliği kullanmaya devam edebilir. <a>Daha fazla bilgi</a>",
        },
        groups: {
          identifiers: {
            title: 'Tanımlayıcılar',
          },
          authentication_factors: {
            title: 'Kimlik doğrulama faktörleri',
          },
          session_management: {
            title: 'Oturum yönetimi',
          },
          developer_settings: {
            title: 'Geliştirici ayarları',
          },
        },
      },
      user_profile: {
        title: 'KULLANICI PROFİLİ',
        description:
          'Account API erişimini yöneterek kullanıcıların uygulamada oturum açtıktan sonra temel veya özel profil verilerini görüntülemesine ya da düzenlemesine izin verin.',
        groups: {
          profile_data: {
            title: 'Profil verileri',
          },
        },
      },
      secret_vault: {
        title: 'GİZLİ KASA',
        description:
          "Sosyal ve kurumsal bağlayıcılar için üçüncü taraf erişim belirteçlerini güvenle saklayarak onların API'lerine çağrı yapın (örneğin Google Takvim'e etkinlik ekleyin).",
        third_party_token_storage: {
          title: 'Üçüncü taraf belirteci',
          third_party_access_token_retrieval: 'Üçüncü taraf erişim belirteci alma',
          third_party_token_tooltip:
            'Belirteçleri depolamak için ilgili sosyal veya kurumsal bağlayıcının ayarlarında bu seçeneği etkinleştirebilirsiniz.',
          third_party_token_description:
            'Account API etkinleştirildiğinde üçüncü taraf belirteci alma otomatik olarak etkin hale gelir.',
        },
      },
    },
    fields: {
      email: 'E-posta adresi',
      phone: 'Telefon numarası',
      social: 'Sosyal kimlikler',
      password: 'Parola',
      mfa: 'Çok faktörlü kimlik doğrulama',
      passkey: 'Passkey',
      username: 'Kullanıcı adı',
      name: 'Ad',
      avatar: 'Avatar',
      profile: 'Profil',
      profile_description: 'Yapılandırılmış profil özniteliklerine erişimi kontrol edin.',
      custom_data: 'Özel veriler',
      custom_data_description: 'Kullanıcıda saklanan özel JSON verilerine erişimi kontrol edin.',
      sessions: 'Oturumlar',
      trusted_devices: 'Güvenilir cihazlar',
      personal_access_tokens: 'Kişisel erişim belirteçleri',
      personal_access_tokens_description:
        'Bunu etkinleştirmek, kullanıcıların oturum kapatma ve parola sıfırlama işlemlerinden sonra bile aktif kalan ve belirteç değişimi etkinleştirilmiş herhangi bir birinci taraf uygulama tarafından erişim belirteçleriyle değiştirilebilenuzun ömürlü kişisel erişim belirteçleri oluşturmasına olanak tanır.',
    },
    profile_fields: {
      title: 'Önceden oluşturulmuş hesap merkezi için profil alanları',
      add_profile_fields: 'Profil alanları ekle',
      hint: {
        not_in_list: 'Listede yok mu?',
        set_up: 'Şimdi kur',
        go_to: 'diğer profil alanları.',
      },
      disabled_hint: {
        name: 'Bu alanı eklemek için önce aşağıdaki Kullanıcı profili bölümünde "Ad" iznini "Düzenle/Yalnızca okuma" olarak ayarlayın.',
        avatar:
          'Bu alanı eklemek için önce aşağıdaki Kullanıcı profili bölümünde "Avatar" iznini "Düzenle/Yalnızca okuma" olarak ayarlayın.',
        profile:
          'Bu alanı eklemek için önce aşağıdaki Kullanıcı profili bölümünde "Profil" iznini "Düzenle/Yalnızca okuma" olarak ayarlayın.',
        custom_data:
          'Bu alanı eklemek için önce aşağıdaki Kullanıcı profili bölümünde "Özel veriler" iznini "Düzenle/Yalnızca okuma" olarak ayarlayın.',
      },
    },
    webauthn_related_origins: 'WebAuthn İlgili Kaynaklar',
    webauthn_related_origins_description:
      'Account API aracılığıyla passkey kaydedilmesine izin verilen ön uç uygulamalarınızın alan adlarını ekleyin.',
    webauthn_related_origins_error: 'Kaynak https:// veya http:// ile başlamalıdır',
    delete_account_url: 'Hesabı sil',
    delete_account_url_description:
      'Hesap silme işlemini özel mantıkla yönetmek için kendi uç nokta URL’nizi sağlayın.',
    prebuilt_ui: {
      title: 'ÖN TANIMLI ARAYÜZÜ ENTEGRE ET',
      description:
        'Hazır hesap merkezi, güvenlik doğrulaması veya tek bir profil güncelleme akışını ön tanımlı arayüzle hızlıca entegre edin. Hesap merkezi URL’nizi oluşturmak için alan adınızı rota ile birleştirmeniz yeterlidir (örneğin, https://auth.foo.com/account/email).',
      permission_notice:
        'Bu önceden oluşturulmuş akışları entegre etmek için aşağıdaki ayarlarda ilgili Hesap API izinlerini <strong>Düzenle</strong> olarak ayarlayın.',
      account_center_title: 'Hazır hesap merkezini entegre et',
      account_center_description:
        'Kullanıcıları hesap merkezine yönlendirerek e-posta, telefon, kullanıcı adı, parola, MFA ve bağlı hesaplar gibi güvenlik ayarlarını yönetmelerini sağlayın.',
      flows_title: 'Hazır güvenlik ayarı akışlarını entegre et',
      single_task_flows_title: 'Hazır tek görev akışını entegre et',
      flows_description:
        "Hesap ayar URL'nizi oluşturmak için alan adınızı rota ile birleştirin (örneğin, https://auth.foo.com/account/email). İsteğe bağlı olarak `redirect=` ile başarılı bir güncellemeden sonra kullanıcıları uygulamanıza geri döndürebilir, `show_success=true` ile başarı sayfasını görünür tutabilir, `ui_locales=` ile varsayılan dili geçersiz kılabilir `login_hint=` ile giriş sayfasındaki tanımlayıcıyı önceden doldurabilir veya `identifier=` ile e-posta, telefon veya kullanıcı adı rotasında yeni değeri önceden doldurabilirsiniz.",
      single_task_flows_description:
        'Kullanıcıları doğrudan belirli bir akışa yönlendirin (örneğin, e-posta bağlama). İsteğe bağlı olarak `redirect=` ile başarılı bir güncellemeden sonra kullanıcıları uygulamanıza geri döndürebilir, `show_success=true` ile başarı sayfasını görünür tutabilir, `ui_locales=` ile varsayılan dili geçersiz kılabilir `login_hint=` ile giriş sayfasındaki tanımlayıcıyı önceden doldurabilir veya `identifier=` ile e-posta, telefon veya kullanıcı adı rotasında yeni değeri önceden doldurabilirsiniz.',
      tooltips: {
        email: 'Birincil e-posta adresinizi güncelleyin',
        phone: 'Birincil telefon numaranızı güncelleyin',
        username: 'Kullanıcı adınızı güncelleyin',
        password: 'Yeni bir parola ayarlayın',
        social: 'Oturum açmak için bir sosyal hesap bağlayın',
        social_change: 'Başka bir bağlı sosyal hesaba geçin',
        social_remove: 'Bağlı sosyal hesabı kaldırın',
        authenticator_app:
          'Çok faktörlü kimlik doğrulama için yeni bir doğrulayıcı uygulaması ayarlayın',
        authenticator_app_replace: 'Mevcut doğrulayıcı uygulamanızı yeni biriyle değiştirin',
        passkey_add: 'Yeni bir passkey kaydedin',
        passkey_manage: "Mevcut passkey'lerinizi yönetin veya yenilerini ekleyin",
        backup_codes_generate: 'Yeni bir 10 yedek kod seti oluşturun',
        backup_codes_manage: 'Mevcut yedek kodlarınızı görüntüleyin veya yenilerini oluşturun',
        account_center:
          'E-posta, telefon, kullanıcı adı, parola, MFA ve bağlı hesaplar gibi güvenlik ayarlarını yönetmek için hesap merkezine erişin',
        profile: 'Kişisel bilgilerinizi (örneğin, ad, avatar) yönetmek için merkezi merkez',
        sessions: 'Tüm cihazlardaki aktif oturumlarınızı görüntüleyin ve yönetin',
      },
      customize_note: 'Hazır deneyimi istemiyor musunuz? Bunun yerine, Akın API ile',
      customize_link: 'akışlarınızı tamamen özelleştirebilirsiniz.',
    },
    custom_css: {
      title: 'Özel CSS',
      description: 'Özel CSS kullanarak hesap merkezinin görünümünü özelleştirin.',
    },
  },
  sign_up_and_sign_in,
  content,
  setup_warning: {
    no_connector_sms:
      'Henüz SMS konektörü kurulmadı. Yapılandırmayı tamamlamadan önce, kullanıcılar bu yöntemle oturum açamazlar. "Konektörler"deki <a>{{link}}</a>',
    no_connector_email:
      'Henüz e-posta konektörü kurulmadı. Yapılandırmayı tamamlamadan önce, kullanıcılar bu yöntemle oturum açamazlar. "Konektörler"deki <a>{{link}}</a>',
    no_connector_social:
      'Henüz hiçbir sosyal bağlayıcıyı ayarlamadınız. Sosyal giriş yöntemlerini uygulamak için önce bağlayıcı ekleyin. "Bağlayıcılar" bölümünde <a>{{link}}</a> görüntüleyin.',
    no_connector_email_account_center:
      'Henüz e-posta bağlayıcısı kurulmadı. <a>"E-posta ve SMS bağlayıcıları"</a> bölümünde kurun.',
    no_connector_sms_account_center:
      'Henüz SMS bağlayıcısı kurulmadı. <a>"E-posta ve SMS bağlayıcıları"</a> bölümünde kurun.',
    no_connector_social_account_center:
      'Henüz sosyal bağlayıcı kurulmadı. <a>"Sosyal bağlayıcılar"</a> bölümünde kurun.',
    no_mfa_factor: 'Henüz MFA faktörü kurulmadı. <a>{{link}}</a> bölümünde kurun.',
    setup_link: 'Kurulum yapın',
  },
  save_alert: {
    description:
      'Yeni oturum açma ve kaydolma prosedürlerini uygulamaktasınız. Tüm kullanıcılarınız yeni kurulumdan etkilenebilirler. Değişikliği gerçekleştirmek istediğinize emin misiniz?',
    before: 'Önce',
    after: 'Sonra',
    sign_up: 'Kaydolma',
    sign_in: 'Oturum Açma',
    social: 'Sosyal',
    forgot_password_migration_notice:
      "Özel yöntemleri desteklemek için unutulan şifre doğrulamamızı yükselttik. Daha önce bu, E-posta ve SMS bağlayıcılarınız tarafından otomatik olarak belirlenmekteydi. Yükseltmeyi tamamlamak için <strong>Onayla</strong>'ya tıklayın.",
  },
  preview: {
    title: 'Oturum Açma Önizlemesi',
    live_preview: 'Canlı önizleme',
    live_preview_tip: 'Değişiklikleri görmek için kaydedin',
    native: 'Doğal',
    desktop_web: 'Masaüstü Web',
    mobile_web: 'Mobil Web',
    desktop: 'Masaüstü',
    mobile: 'Mobil',
    sign_in_page: 'Giriş',
    register_page: 'Kayıt',
  },
  custom_profile_fields,
};

export default Object.freeze(sign_in_exp);
