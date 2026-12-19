import profilePhoto from '../assets/wlisses-fernando-dos-santos.jpeg'
import accommodationManagementBackground from '../assets/background-images/accommodation-management-generated-background.png'
import gfsAgrolifeBackground from '../assets/background-images/gfs-agrolife-generated-background.png'
import gestorObrasBackground from '../assets/background-images/gestor-obras-generated-background.png'
import gestorPiscinasBackground from '../assets/background-images/gestor-piscinas-generated-background.png'
import mp3musicfreeBackground from '../assets/background-images/mp3musicfree-generated-background.png'

export const cvData = {
  profile: {
    name: 'Wlisses Fernando dos Santos',
    title: 'Aplicador de Revestimentos Industriais e Desenvolvedor Web',
    location: 'Portugal',
    photo: profilePhoto,
    summary:
      'Aplicador de revestimentos industriais em transição estratégica para desenvolvimento web e software de gestão de obras.',
    pitch:
      'Unifico experiência prática em obras, gestão técnica e desenvolvimento de software para criar soluções digitais que resolvem problemas reais das equipes em campo.',
    socials: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/wlisses-fernando-dos-santos-3b3971362',
        type: 'linkedin',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/wlis13',
        type: 'github',
      },
      {
        label: 'WhatsApp',
        href: 'https://wa.me/351938308435',
        type: 'whatsapp',
      },
      {
        label: 'Email',
        href: 'mailto:wlissesdevelopment2970@gmail.com',
        type: 'email',
      },
    ],
  },
  stats: [
    { value: 'Industrial', label: 'revestimentos e pavimentos técnicos' },
    { value: 'Mobile', label: 'apps com React Native e Expo' },
    { value: 'Gestão', label: 'obras, materiais e equipes' },
  ],
  about: [
    'Atuo na execução e gestão de obras com revestimentos epóxi, PU, microcimento e sistemas técnicos, com foco em planejamento, qualidade e entrega.',
    'Minha evolução para tecnologia nasce de problemas reais: controle de materiais, relatórios, autenticação, PDFs e acompanhamento de obras.',
  ],
  experiences: [
    {
      company: 'Grupo BSS',
      role: 'Sócio e Aplicador Técnico',
      period: 'Experiência atual',
      logo: 'BSS',
      stack: ['Epóxi', 'Microcimento', 'Gestão de obras', 'Planejamento'],
      achievements: [
        'Execução de revestimentos epóxi industriais, PU e microcimento.',
        'Planejamento de materiais, acompanhamento de equipes e controle técnico de obra.',
        'Ligação entre necessidade operacional e soluções digitais para gestão.',
      ],
    },
    {
      company: 'Projetos independentes',
      role: 'Desenvolvedor Web e Mobile',
      period: 'Transição tecnológica',
      logo: 'DEV',
      stack: ['React.js', 'React Native', 'Expo', 'Supabase'],
      achievements: [
        'Criação de apps para resolver fluxos reais de gestão de obras.',
        'Integração de autenticação, base de dados, PDFs e recursos com IA.',
        'Desenvolvimento com foco em usabilidade para equipes técnicas.',
      ],
    },
    {
      company: 'EDIFICA CONSTRUÇÕES LTDA',
      role: 'Demolidor de edificações',
      period: 'Construção civil',
      logo: 'EDI',
      stack: ['Construção', 'Demolição', 'Obras', 'Operação pesada'],
      achievements: [
        'Atuação em serviços de demolição e apoio em obras.',
        'Experiência prática em ambiente de construção civil.',
        'Desenvolvimento de resistência operacional e trabalho em equipe.',
      ],
    },
    {
      company: 'CECILIA PEREIRA MONGE',
      role: 'Cortador de pedras',
      period: 'Acabamentos técnicos',
      logo: 'CPM',
      stack: ['Pedras', 'Acabamentos', 'Precisão', 'Operação técnica'],
      achievements: [
        'Trabalho técnico com corte e preparação de pedras.',
        'Desenvolvimento de precisão operacional e acabamento técnico.',
        'Experiência prática com materiais de construção e acabamento.',
      ],
    },
    {
      company: 'F. S. DA SILVA - MÁRMORES E GRANITOS',
      role: 'Cortador de laminados de madeira',
      period: 'Materiais e produção',
      logo: 'FSS',
      stack: ['Mármores', 'Granitos', 'Corte técnico', 'Produção'],
      achievements: [
        'Atuação em processos de corte e preparação técnica de materiais.',
        'Trabalho operacional em ambiente industrial.',
        'Desenvolvimento de experiência prática com materiais de acabamento e precisão.',
      ],
    },
    {
      company: 'ODIN INDUSTRIAL E COMERCIAL LTDA',
      role: 'Alimentador de linha de produção',
      period: 'Produção industrial',
      logo: 'ODN',
      stack: ['Indústria', 'Produção', 'Operação', 'Processos'],
      achievements: [
        'Participação em operações industriais e suporte produtivo.',
        'Acompanhamento de processos operacionais.',
        'Desenvolvimento de disciplina operacional e trabalho em equipe.',
      ],
    },
    {
      company: 'GARRA POLAR E SERVIÇOS LTDA',
      role: 'Alimentador de linha de produção',
      period: 'Linha de produção',
      logo: 'GPS',
      stack: ['Produção', 'Linha industrial', 'Operação', 'Logística'],
      achievements: [
        'Atuação em linha de produção industrial.',
        'Suporte operacional para fluxo contínuo de produção.',
        'Experiência em organização e abastecimento operacional.',
      ],
    },
    {
      company: 'CONTAX S.A.',
      role: 'Telefonista',
      period: 'Atendimento e operação',
      logo: 'CTX',
      stack: ['Comunicação', 'Atendimento', 'Suporte', 'Operação'],
      achievements: [
        'Atendimento e comunicação com clientes.',
        'Desenvolvimento de habilidades interpessoais e organizacionais.',
        'Experiência em suporte operacional e comunicação empresarial.',
      ],
    },
    {
      company: 'ADILSON DOS SANTOS TEIXEIRA',
      role: 'Limpador de vidros',
      period: 'Serviços operacionais',
      logo: 'ADT',
      stack: ['Manutenção', 'Serviços', 'Organização', 'Operação'],
      achievements: [
        'Atuação em serviços operacionais e manutenção.',
        'Desenvolvimento de disciplina e organização profissional.',
        'Trabalho focado em qualidade operacional.',
      ],
    },
  ],
  skills: [
    {
      category: 'Frontend',
      items: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Vite'],
    },
    {
      category: 'Mobile',
      items: ['React Native', 'Expo', 'Autenticação Google'],
    },
    {
      category: 'Backend & Dados',
      items: ['Supabase', 'APIs', 'PDFs', 'Automação'],
    },
    {
      category: 'Gestão',
      items: ['Obras', 'Materiais', 'Planejamento', 'Equipes'],
    },
    {
      category: 'Revestimentos',
      items: ['Epóxi', 'PU', 'Microcimento', 'Terrazzo', 'Ucrete'],
    },
  ],
  projects: [
    {
      name: 'Gestor Obras',
      headline: 'App mobile multi-empresa para gestão de obras, serviços, materiais e finanças.',
      description:
        'Aplicativo Android em uso para empresas de obras e serviços: cada empresa enxerga só os seus dados, com orçamentos e PDFs, módulo de Finanças restrito ao administrador, área de cursos, catálogo de materiais com fichas técnicas, assistente de IA por empresa e login persistente no aparelho.',
      image: gestorObrasBackground,
      tech: ['React Native', 'Expo', 'Supabase', 'Android', 'IA'],
      links: [{ label: 'Baixar o aplicativo', href: 'https://gestor-obras-app.vercel.app' }],
    },
    {
      name: 'GFS Agrolife Company',
      headline: 'Website institucional para apresentar soluções industriais, contato comercial e proposta internacional.',
      description:
        'Projeto web para comunicar a proposta da GFS Agrolife Company: fornecimento de produtos epoxídicos marítimos certificados CE, equipes locais especializadas e contato por email e WhatsApp.',
      image: gfsAgrolifeBackground,
      tech: ['React.js', 'Vite', 'Node.js', 'Express', 'Vercel'],
      links: [{ label: 'Demo', href: 'https://gfs-site.vercel.app/' }],
    },
    {
      name: 'GestorPiscinas',
      headline: 'Sistema web para gestão de serviços, clientes e operações de manutenção de piscinas.',
      description:
        'Projeto web desenvolvido para organizar o acompanhamento de piscinas, centralizar informações operacionais e facilitar a gestão de atendimentos e tarefas recorrentes.',
      image: gestorPiscinasBackground,
      tech: ['React.js', 'Gestão', 'Serviços', 'Vercel'],
      links: [{ label: 'Demo', href: 'https://gestortecnicopiscinas.vercel.app/' }],
    },
    {
      name: 'Accommodation Management',
      headline: 'Interface para gestão de hospedagens, organização de dados e acompanhamento operacional.',
      description:
        'Projeto ainda em desenvolvimento focado em apresentação de informações, controle de hospedagens e leitura rápida de dados operacionais.',
      image: accommodationManagementBackground,
      tech: ['React.js', 'Gestão', 'Tabelas', 'Vercel'],
      links: [{ label: 'Demo', href: 'https://cezario-management.vercel.app/' }],
    },
    {
      name: 'mp3MusicFree',
      headline: 'Player web para upload, organização e reprodução de músicas MP3.',
      description:
        'Aplicação full stack para adicionar músicas por arquivo MP3, salvar os arquivos no MongoDB Atlas com GridFS, cadastrar capas, filtrar por tipos, gerenciar a biblioteca e reproduzir o áudio por URL pública da API.',
      image: mp3musicfreeBackground,
      tech: ['React.js', 'Vite', 'Node.js', 'Express', 'MongoDB Atlas', 'GridFS', 'Mongoose', 'Vercel'],
      links: [{ label: 'Demo', href: 'https://mp3musicfree-web.vercel.app/' }],
    },
  ],
  countries: [
    { name: 'Portugal', flag: 'PT', status: 'Base profissional' },
    { name: 'Espanha', flag: 'ES', status: 'Experiência e mercado próximo' },
    { name: 'Moçambique', flag: 'MZ', status: 'Objetivo de atuação' },
    { name: 'Angola', flag: 'AO', status: 'Expansão futura' },
  ],
  certifications: [
    { name: 'Master-D', detail: 'Formação em desenvolvimento web e tecnologia' },
    { name: 'Revestimentos técnicos', detail: 'Experiência prática em sistemas industriais' },
    { name: 'Certificações futuras', detail: 'React, Supabase, automação e cloud' },
  ],
}


