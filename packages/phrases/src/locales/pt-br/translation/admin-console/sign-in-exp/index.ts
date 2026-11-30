import content from './content.js';
import custom_profile_fields from './custom-profile-fields.js';
import sign_up_and_sign_in from './sign-up-and-sign-in.js';

const sign_in_exp = {
  page_title: 'Experiência de login',
  page_title_with_account: 'Login e conta',
  title: 'Login e conta',
  description:
    'Personalize os fluxos de autenticação e a interface do usuário, e visualize a experiência pronta para uso em tempo real.',
  tabs: {
    branding: 'Marca',
    sign_up_and_sign_in: 'Inscreva-se e faça login',
    collect_user_profile: 'Coletar perfil do usuário',
    account_center: 'Centro de contas',
    content: 'Conteúdo',
    password_policy: 'Política de senhas',
  },
  welcome: {
    title: 'Personalize a experiência de login',
    description:
      'Comece rapidamente com a configuração do seu primeiro login. Este guia o acompanhará em todas as configurações necessárias.',
    get_started: 'Começar',
    apply_remind:
      'Observe que a experiência de login será aplicada a todos os aplicativos nesta conta.',
  },
  color: {
    title: 'COR',
    primary_color: 'Cor da marca',
    dark_primary_color: 'Cor da marca (Escuro)',
    dark_mode: 'Ativar modo escuro',
    dark_mode_description:
      'Seu aplicativo terá um tema de modo escuro gerado automaticamente com base na cor da sua marca e no algoritmo Logto. Você é livre para personalizar.',
    dark_mode_reset_tip: 'Recalcule a cor do modo escuro com base na cor da marca.',
    reset: 'Recalcular',
    link_color: 'Cor de link e foco',
    dark_link_color: 'Cor de link e foco (escuro)',
  },
  branding: {
    title: 'ÁREA DE MARCA',
    ui_style: 'Estilo',
    with_light: '{{value}}',
    with_dark: '{{value}} (escuro)',
    app_logo_and_favicon: 'Logo do aplicativo e favicon',
    company_logo_and_favicon: 'Logo da empresa e favicon',
    organization_logo_and_favicon: 'Logo da organização e favicon',
    hide_logto_branding: 'Ocultar a marca Logto',
    hide_logto_branding_description:
      'Remova "Powered by Logto". Destaque apenas a sua marca com uma experiência de login limpa e profissional.',
    hide_logto_branding_oss_note:
      'Este recurso está disponível no <a>Logto Cloud</a> ou nos <selfHosted>planos self-hosted</selfHosted>.',
    brand_name: 'Nome da marca',
    brand_name_placeholder: 'ex.: Entropy Account Center',
    tagline: 'Subtítulo',
    tagline_placeholder: 'Curta descrição exibida abaixo do título',
    adaptive_logo: 'Logo adaptável ao modo escuro',
    adaptive_logo_description:
      'Inverte automaticamente um logo claro monocromático no modo escuro quando nenhum logo escuro separado está definido.',
    footer_branding: 'Assinatura de rodapé',
    footer_branding_hidden: 'Oculta',
    footer_branding_custom: 'Marca personalizada',
    footer_branding_logto: 'Selo Logto',
    footer_text: 'Texto do rodapé',
    footer_text_placeholder: 'Desenvolvido por Sua Marca',
    footer_link_url: 'URL do link do rodapé',
    footer_logo_url: 'URL do logo do rodapé (claro)',
    footer_dark_logo_url: 'URL do logo do rodapé (escuro)',
    footer_icp_record: 'Registro ICP / Legal',
    footer_icp_record_placeholder: 'ex.: ICP-00000000',
    footer_icp_url: 'URL do registro legal',
  },
  appearance: {
    title: 'DESIGN DA PÁGINA',
    preset: 'Predefinição de tema',
    preset_entropy: 'Entropy',
    preset_entropy_description:
      'Superfícies neutras em camadas, CTA monocromático, anel de foco azul calmo e grade técnica sutil.',
    preset_classic: 'Clássico',
    preset_classic_description: 'Cartão centralizado tradicional com destaques na cor da marca.',
    preset_minimal: 'Minimalista',
    preset_minimal_description:
      'Tela plana sem moldura com tipografia compacta alinhada à esquerda.',
    layout: 'Layout da página',
    layout_centered: 'Cartão centralizado',
    layout_framed: 'Cartão emoldurado',
    layout_split_left: 'Dividido (Hero à esquerda)',
    layout_split_right: 'Dividido (Hero à direita)',
    layout_minimal: 'Minimalista sem moldura',
    header_alignment: 'Alinhamento do cabeçalho',
    align_center: 'Centro',
    align_left: 'Esquerda',
    card_width: 'Largura do cartão',
    width_compact: 'Compacta',
    width_default: 'Padrão',
    width_wide: 'Larga',
    top_bar: 'Barra superior',
    top_bar_enabled: 'Exibir barra superior fixa translúcida',
    top_bar_theme_toggle: 'Exibir alternador claro/escuro',
    top_bar_home_url: 'URL da página inicial',
    top_bar_home_label: 'Texto do link inicial',
    top_bar_home_label_placeholder: 'Voltar ao início',
    top_bar_logo: 'Logotipo da barra superior',
    top_bar_logo_tip:
      'Exibido na barra superior de todas as páginas. Deixe em branco para usar o logotipo da marca. A identidade visual de aplicativos e organizações nunca altera a barra superior.',
    top_bar_brand_name: 'Nome da marca na barra superior',
    top_bar_brand_name_placeholder: 'Padrão: nome da marca',
    card_text: 'Texto do cartão de login',
    card_text_tip:
      'Defina o título e o subtítulo do cartão de login para cada idioma. Idiomas sem texto usam o texto padrão.',
    card_text_language: 'Idioma',
    card_sign_in_title: 'Título da página de login',
    card_register_title: 'Título da página de criação de conta',
    card_subtitle: 'Subtítulo',
    card_title_placeholder: 'Título padrão',
    card_subtitle_placeholder: 'Padrão: slogan',
    card_text_configured: 'Configurado: {{languages}}',
    background: 'Estilo de fundo',
    bg_solid: 'Sólido',
    bg_tech_grid: 'Grade técnica',
    bg_subtle_gradient: 'Gradiente sutil',
    bg_image: 'Imagem',
    bg_light_color: 'Cor da tela (claro)',
    bg_dark_color: 'Cor da tela (escuro)',
    bg_image_url: 'URL da imagem de fundo (claro)',
    bg_dark_image_url: 'URL da imagem de fundo (escuro)',
    hero_section: 'Conteúdo Hero dividido',
    hero_badge: 'Selo Hero',
    hero_badge_placeholder: 'Identidade unificada',
    hero_title: 'Título Hero',
    hero_title_placeholder: 'Usa o nome da marca por padrão',
    hero_description: 'Descrição Hero',
    hero_description_placeholder: 'Descreva seu produto ou espaço de trabalho',
    hero_image_url: 'URL da imagem Hero (claro)',
    hero_dark_image_url: 'URL da imagem Hero (escuro)',
    surface_section: 'Cartão e tipografia',
    light_card_color: 'Fundo do cartão (claro)',
    dark_card_color: 'Fundo do cartão (escuro)',
    card_radius: 'Raio do cartão',
    control_radius: 'Raio dos controles',
    radius_none: 'Nenhum',
    radius_sm: 'Pequeno',
    radius_md: 'Médio',
    radius_lg: 'Grande',
    radius_xl: 'Extra grande',
    radius_pill: 'Pílula',
    shadow: 'Elevação do cartão',
    shadow_none: 'Plano',
    shadow_whisper: 'Sutil',
    shadow_elevated: 'Elevado',
    dark_top_highlight: 'Realce superior de 1px no modo escuro',
    font_preset: 'Família tipográfica',
    font_noto_sans_sc: 'Noto Sans SC + JetBrains Mono',
    font_inter: 'Inter + JetBrains Mono',
    font_system: 'Padrão do sistema',
    font_custom: 'Fonte web personalizada',
    custom_font_family: 'font-family personalizado',
    custom_font_stylesheet_url: 'URL da folha de estilo da fonte (https://)',
    motion_error_shake: 'Micro-tremor em erro de validação',
    motion_reduced: 'Reduzir animações não essenciais',
    override_section: 'Substituição de design da página',
    inherit_tenant: 'Herdar padrão do locatário',
  },
  branding_uploads: {
    top_bar_logo: {
      title: 'Logotipo da barra superior',
      url: 'URL do logotipo da barra superior',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Logotipo da barra superior: {{error}}',
    },
    app_logo: {
      title: 'Logo do aplicativo',
      url: 'URL do logo do aplicativo',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Logo do aplicativo: {{error}}',
    },
    company_logo: {
      title: 'Logo da empresa',
      url: 'URL do logo da empresa',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Logo da empresa: {{error}}',
    },
    organization_logo: {
      title: 'Upload de imagem',
      url: 'URL do logo da organização',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Logo da organização: {{error}}',
    },
    connector_logo: {
      title: 'Upload de imagem',
      url: 'URL do logo do conector',
      url_placeholder: 'https://your.cdn.domain/logo.png',
      error: 'Logo do conector: {{error}}',
    },
    favicon: {
      title: 'Favicon',
      url: 'URL do favicon',
      url_placeholder: 'https://your.cdn.domain/favicon.ico',
      error: 'Favicon: {{error}}',
    },
  },
  custom_ui: {
    title: 'UI personalizado',
    cloud_tag: 'Cloud',
    css_code_editor_title: 'CSS personalizado',
    css_code_editor_field_title: 'Substituição de CSS',
    css_code_editor_description1: 'Veja o exemplo de CSS personalizado.',
    css_code_editor_description2: '<a>{{link}}</a>',
    css_code_editor_description_link_content: 'Saiba mais',
    css_code_editor_content_placeholder:
      'Insira aqui suas substituições de CSS para ajustar os estilos de qualquer elemento exatamente às suas necessidades. Expresse sua criatividade e faça sua UI se destacar.',
    bring_your_ui_title: 'Traga sua UI',
    bring_your_ui_upload_title: 'Enviar recursos de UI personalizados',
    bring_your_ui_description:
      'Carregue um pacote compactado (.zip) para substituir a UI pré-construída do Logto pelo seu próprio código. <a>Saiba mais</a>',
    bring_your_ui_oss_description: 'Personalize a interface de login com o seu próprio código.',
    bring_your_ui_oss_card_description:
      'O upload de uma interface personalizada está disponível no <a>Logto Cloud</a> ou nos <selfHosted>planos self-hosted</selfHosted>. Não é preciso fazer fork nem implantar novamente.',
    bring_your_ui_oss_try_cloud: 'Experimentar Cloud',
    preview_with_bring_your_ui_description:
      'Seus ativos de UI personalizados foram carregados com sucesso e agora estão sendo servidos. Consequentemente, a janela de visualização interna foi desativada.\nPara testar sua UI de login personalizada, clique no botão "Visualização em tempo real" para abri-la em uma nova aba do navegador.',
    csp_description:
      'Permita expressões de origem adicionais para sua interface de login personalizada. Esses valores são aplicados somente quando os ativos de UI personalizados são servidos.',
    csp_script_src: 'script-src permitido',
    csp_script_src_tip:
      'Permita expressões de origem HTTPS para scripts carregados pela sua UI personalizada, como https://scripts.example.com ou https://*.example.com.',
    csp_connect_src: 'connect-src permitido',
    csp_connect_src_tip:
      'Permita expressões de origem HTTPS ou WSS para solicitações de rede feitas pela sua UI personalizada, como https://api.example.com ou wss://events.example.com.',
    csp_source_invalid_error:
      'Insira uma expressão de origem válida. Use URLs https://; connect-src também aceita wss://. Palavras-chave CSP e ponto e vírgula não são aceitos.',
    csp_source_duplicate_error: 'Esta expressão de origem já está listada.',
    coop_tip:
      'Isole sua interface de login personalizada de janelas de outras origens. Aplicado somente quando os ativos de UI personalizados são servidos.',
    coop_unsafe_none: 'Não definido (sem cabeçalho)',
    coop_warning:
      'Apps que abrem a página de login em um pop-up e dependem de window.opener deixarão de funcionar. Os pop-ups que a UI personalizada abre também perdem window.opener quando voltam para a UI personalizada, por exemplo no callback de login social. Com same-origin, eles o perdem assim que abrem.',
  },
  account_center: {
    recent_authentication: {
      title: 'Autenticação recente',
      description:
        'Operações sensíveis na conta, como alterar a senha ou desativar a verificação em duas etapas, exigem um login recente, seja no Account Center ou em um aplicativo que chama a Account API. Esta janela define quão recente esse login deve ser.',
      maximum_authentication_age_in_minutes: 'Idade máxima de autenticação em minutos',
      maximum_authentication_age_in_minutes_tip:
        'Por quanto tempo um login continua recente o suficiente para operações sensíveis. Um cliente ainda pode solicitar uma janela menor com o parâmetro `max_age`.',
    },
    title: 'CENTRO DE CONTA',
    description: 'Personalize os fluxos do centro de conta com as APIs do Logto.',
    enable_account_api: 'Ativar o centro de conta e a Account API',
    enable_account_api_description:
      'Ativa tanto a Account API voltada ao usuário final quanto o centro de contas pronto para uso da Logto. Quando desativado, ambos os recursos ficam indisponíveis.',
    field_options: {
      off: 'Desativado',
      edit: 'Editar',
      read_only: 'Somente leitura',
      enabled: 'Ativado',
      disabled: 'Desabilitado',
    },
    sections: {
      account_security: {
        title: 'SEGURANÇA DA CONTA',
        description:
          'Gerencie o acesso à Account API, permitindo que os usuários vejam ou editem suas informações de identidade e fatores de autenticação depois de entrar no aplicativo.',
        security_verification: {
          title: 'Verificação de segurança',
          description:
            'Antes de alterar as configurações de segurança, os usuários devem verificar sua identidade para obter um ID de registro de verificação válido por 10 minutos. Para habilitar um método de verificação (e-mail, telefone, senha), defina a permissão da Account API abaixo como <strong>Somente leitura</strong> (mínimo) ou <strong>Editar</strong> para que o sistema possa detectar se o usuário o configurou. <a>Saiba mais</a>',
          description_step_up:
            'Antes de alterar as configurações de segurança, o Account Center integrado exige um login recente. Se o login atual for mais antigo que a janela de autenticação recente configurada, o Account Center inicia um OIDC step-up e solicita que o usuário verifique sua identidade. Para permitir que os usuários visualizem ou gerenciem um método de verificação (e-mail, telefone ou senha) no Account Center, defina a permissão correspondente da Account API abaixo como <strong>Somente leitura</strong> ou <strong>Editar</strong>. Para essas operações sensíveis, os aplicativos que chamam a Account API diretamente ainda podem usar um ID de registro de verificação. <a>Saiba mais</a>',
        },
        groups: {
          identifiers: {
            title: 'Identificadores',
          },
          authentication_factors: {
            title: 'Fatores de autenticação',
          },
          session_management: {
            title: 'Gerenciamento de sessão',
          },
          developer_settings: {
            title: 'Configurações de desenvolvedor',
          },
        },
      },
      user_profile: {
        title: 'PERFIL DO USUÁRIO',
        description:
          'Gerencie o acesso à Account API para que os usuários possam visualizar ou editar dados básicos ou personalizados de perfil depois de entrar no aplicativo.',
        groups: {
          profile_data: {
            title: 'Dados de perfil',
          },
        },
      },
      secret_vault: {
        title: 'COFRE SECRETO',
        description:
          'Para conectores sociais e empresariais, armazene com segurança tokens de acesso de terceiros para chamar suas APIs (por exemplo, adicionar eventos ao Google Agenda).',
        third_party_token_storage: {
          title: 'Token de terceiros',
          third_party_access_token_retrieval: 'Recuperação de token de acesso de terceiros',
          third_party_token_tooltip:
            'Para armazenar tokens, ative esta opção nas configurações do conector social ou empresarial correspondente.',
          third_party_token_description:
            'Depois que a Account API é ativada, a recuperação de tokens de terceiros também é ativada automaticamente.',
        },
      },
    },
    fields: {
      email: 'Endereço de e-mail',
      phone: 'Número de telefone',
      social: 'Identidades sociais',
      password: 'Senha',
      mfa: 'Autenticação multifator',
      passkey: 'Passkey',
      username: 'Nome de usuário',
      name: 'Nome',
      avatar: 'Avatar',
      profile: 'Perfil',
      profile_description: 'Controle o acesso aos atributos estruturados do perfil.',
      custom_data: 'Dados personalizados',
      custom_data_description:
        'Controle o acesso aos dados JSON personalizados armazenados no usuário.',
      sessions: 'Sessões',
      trusted_devices: 'Dispositivos confiáveis',
      personal_access_tokens: 'Tokens de acesso pessoal',
      personal_access_tokens_description:
        'Habilitar isso permite que os usuários criem tokens de acesso pessoal de longa duração que permanecem ativos mesmo após sair da conta ou redefinir a senha, e podem ser trocados por tokens de acesso por qualquer aplicativo primário com troca de tokens habilitada.',
    },
    profile_fields: {
      title: 'Campos de perfil para o centro de conta pré-construído',
      add_profile_fields: 'Adicionar campos de perfil',
      hint: {
        not_in_list: 'Não está na lista?',
        set_up: 'Configurar',
        go_to: 'outros campos de perfil agora.',
      },
      disabled_hint: {
        name: 'Para adicionar este campo, defina primeiro a permissão "Nome" como "Editar/Somente leitura" na seção Perfil do usuário abaixo.',
        avatar:
          'Para adicionar este campo, defina primeiro a permissão "Avatar" como "Editar/Somente leitura" na seção Perfil do usuário abaixo.',
        profile:
          'Para adicionar este campo, defina primeiro a permissão "Perfil" como "Editar/Somente leitura" na seção Perfil do usuário abaixo.',
        custom_data:
          'Para adicionar este campo, defina primeiro a permissão "Dados personalizados" como "Editar/Somente leitura" na seção Perfil do usuário abaixo.',
      },
    },
    webauthn_related_origins: 'Origens relacionadas ao WebAuthn',
    webauthn_related_origins_description:
      'Adicione os domínios dos seus aplicativos front-end autorizados a registrar passkeys por meio da Account API.',
    webauthn_related_origins_error: 'A origem deve começar com https:// ou http://',
    delete_account_url: 'Excluir conta',
    delete_account_url_description:
      'Forneça sua própria URL de endpoint para processar a exclusão de conta com lógica personalizada.',
    prebuilt_ui: {
      title: 'INTEGRAR UI PRÉ-CONSTRUÍDO',
      description:
        'Integre rapidamente o centro de contas pronto para uso, a verificação de segurança ou um único fluxo de atualização de perfil com UI pré-construído. Simplesmente combine seu domínio com a rota para formar o URL do seu centro de contas (por exemplo, https://auth.foo.com/account/email).',
      permission_notice:
        'Para integrar esses fluxos pré-construídos, defina as permissões da API de conta relacionadas como <strong>Editar</strong> nas configurações abaixo.',
      account_center_title: 'Integre o centro de contas pronto para uso',
      account_center_description:
        'Direcione os usuários para o centro de contas para gerenciar configurações de segurança como e-mail, telefone, nome de usuário, senha, MFA e contas conectadas.',
      flows_title: 'Integrar fluxos de configuração de segurança prontos para uso',
      single_task_flows_title: 'Integre um fluxo de tarefa única pronto para uso',
      flows_description:
        'Combine seu domínio com a rota para formar o URL de configurações da conta (por exemplo, https://auth.foo.com/account/email). Opcionalmente, adicione `redirect=` para retornar os usuários ao seu aplicativo após uma atualização bem-sucedida, `show_success=true` para manter a página de sucesso visível, `ui_locales=` para substituir o idioma padrão, `login_hint=` para preencher previamente o identificador na página de login, ou `identifier=` para preencher previamente o novo valor na rota de email, telefone ou nome de usuário.',
      single_task_flows_description:
        'Direcione os usuários diretamente para um fluxo específico (por exemplo, vinculação de email). Opcionalmente, adicione `redirect=` para retornar os usuários ao seu aplicativo após uma atualização bem-sucedida, `show_success=true` para manter a página de sucesso visível, `ui_locales=` para substituir o idioma padrão, `login_hint=` para preencher previamente o identificador na página de login, ou `identifier=` para preencher previamente o novo valor na rota de email, telefone ou nome de usuário.',
      tooltips: {
        email: 'Atualize seu endereço de e-mail principal',
        phone: 'Atualize seu número de telefone principal',
        username: 'Atualize seu nome de usuário',
        password: 'Configure uma nova senha',
        social: 'Vincule uma conta social para login',
        social_change: 'Mude para outra conta social vinculada',
        social_remove: 'Remova uma conta social vinculada',
        authenticator_app: 'Configure um novo aplicativo autenticador para autenticação multifator',
        authenticator_app_replace: 'Replace your existing authenticator app with a new one',
        passkey_add: 'Registre uma nova chave de acesso',
        passkey_manage: 'Gerencie suas chaves de acesso existentes ou adicione novas',
        backup_codes_generate: 'Gere um novo conjunto de 10 códigos de backup',
        backup_codes_manage: 'Veja seus códigos de backup disponíveis ou gere novos',
        account_center:
          'Acesse o centro de contas para gerenciar configurações de segurança como e-mail, telefone, nome de usuário, senha, MFA e contas conectadas',
        profile:
          'O hub central para gerenciar suas informações pessoais (por exemplo, nome, avatar)',
        sessions: 'Visualize e gerencie suas sessões ativas em todos os dispositivos',
      },
      customize_note: 'Não quer a experiência pronta para uso? Você pode totalmente',
      customize_link: 'personalizar seus fluxos com a Account API em vez disso.',
    },
    custom_css: {
      title: 'CSS personalizado',
      description: 'Personalize a aparência do centro de contas usando CSS personalizado.',
    },
  },
  sign_up_and_sign_in,
  content,
  setup_warning: {
    no_connector_sms:
      'Nenhum conector SMS configurado ainda. Até terminar de configurar seu conector SMS, seus usuários não poderão fazer login. <a>{{link}}</a> em "Conectores"',
    no_connector_email:
      'Nenhum conector de e-mail configurado ainda. Até terminar de configurar seu conector de e-mail, seus usuários não poderão fazer login. <a>{{link}}</a> em "Conectores"',
    no_connector_social:
      'Você ainda não configurou nenhum conector social. Adicione conectores primeiro para aplicar métodos de login social. <a>{{link}}</a> em "Conectores".',
    no_connector_email_account_center:
      'Nenhum conector de e-mail configurado ainda. Configure em <a>"Conectores de e-mail e SMS"</a>.',
    no_connector_sms_account_center:
      'Nenhum conector SMS configurado ainda. Configure em <a>"Conectores de e-mail e SMS"</a>.',
    no_connector_social_account_center:
      'Nenhum conector social configurado ainda. Configure em <a>"Conectores sociais"</a>.',
    no_mfa_factor: 'Nenhum fator de MFA configurado ainda. Configure em <a>{{link}}</a>.',
    setup_link: 'Configurar',
  },
  save_alert: {
    description:
      'Você está implementando novos procedimentos de entrada e inscrição. Todos os seus usuários podem ser afetados pela nova configuração. Tem certeza de se comprometer com a mudança?',
    before: 'Antes',
    after: 'Depois',
    sign_up: 'Inscrever-se',
    sign_in: 'Entrar',
    social: 'Social',
    forgot_password_migration_notice:
      'Atualizamos a verificação de senha esquecida para suportar métodos personalizados. Anteriormente, isso era determinado automaticamente pelos seus conectores de Email e SMS. Clique em <strong>Confirmar</strong> para concluir a atualização.',
  },
  preview: {
    title: 'Visualização de login',
    live_preview: 'Visualização em tempo real',
    live_preview_tip: 'Salve para visualizar as alterações',
    native: 'Nativo',
    desktop_web: 'Web Desktop',
    mobile_web: 'Web Mobile',
    desktop: 'Área de trabalho',
    mobile: 'Móvel',
    sign_in_page: 'Entrar',
    register_page: 'Cadastrar',
  },
  custom_profile_fields,
};

export default Object.freeze(sign_in_exp);
