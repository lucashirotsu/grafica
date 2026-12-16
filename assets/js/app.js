// ------------------- GERENCIAMENTO DE TEMA (DARK MODE) -------------------
const LOGO_LIGHT = 'https://lh3.googleusercontent.com/rd-d/ALs6j_Hl9kuomc9OU3l7ifersHak7SwdUFh8ycNusBdPed2LxxIMQoZUYCLBts308pscOFh7-VxWrPzCR3gcJrF3syIlKOcxGMePhB2SbBfR1BcNYkvTYHrzEx9U4X42KtOnUDMTlj6HGmDXd9JJEnVVwimvdZN5pV9DLK5keLLABxrqv-OEEf-E5aw0bXJ7xLpddcMLEBEA0h0bA5vXUK6OedR3-V248WxABIug2YZrHzgk4TeObroMG8emw2mS-Cxe50ILTSnmeJEHQkMTECOb-LEXaN4Q75NpSzsa9TFB_ZUd2IQAdYWrJFnjt42ZwtS7e6L62IqrIR2RMAz15G3HutUoM6q8rHq_moWQC6x4gYpSVvB3KQvlEMnBBcayGKP4hnyz3mzQyWmC4ZujZ_4OxNNATQBzXn1Im7REK30cl7mSPggbLMAtsZJMV76As4sKHjy5PBbS1UAczHvLd8zWTOiqn5-nhOZn8S5Sf-G09SBeKYeNIdh0CDQKQeUFsG_7tgESDMhbc5czcXigQ2NSSFO6QKJrzWT9ANvrlPawyZARnub_mn_V0r4TGqz_GZebmHwZNx-DlyMvf-2kMVd6CRn9SU7FsYrbdnDsXog-pbIT8V6m6LJhOsGraFLqudNwoIQBri3uOO1dDUKLLbebDQtReLBsJ2piKRqbP8BFthksnglSNZHJx_xgvdXINAqiicjguUA4YClftkkMT4en029mzktmn-b8HkAhfWaH1xeZ3VZzO8DHIGYEW18lZ2E-SqvlD0zSvE3o9-oSTZ3W00697POGhjb_oVVftLsgq3RfkLUZ-Z1AsebCCYKLBl8Bp90Hw-A0LVvWjCKKqK4ntRYt02HwQbo7DOZvUGMsKS48G1G9diqHM7c0pwsmOEyFzM6lSJiFFayIF06yu_2OFitMY9ejHcsG0WtOhdVThpHUDjCKfS76i5AV32LrlNagscPQLz0-PBkj1yg_z9QFvcoT37K9eHXiqq6TV_izYNDht0MaR04nh7n_o0Ousm2DWhUrzOFtY_K11e4sRpDsW4mXVOUQOhJrsbZ1h8VBurAZnFOFiu-oKwD1KVGNKNyL6wKLkLdaVd_0y8VspvG5PAN_p5xjy0rNenW9GYxnPmvmIJhqauYI8iXuxA5ghYI8IsAPheiZbeD1DhIsR5PMZYncIlgeHaO7smrEB7AgeB6GvZY=w1910-h935';
const LOGO_DARK = 'https://lh3.googleusercontent.com/rd-d/ALs6j_E7XQ5irxlye1swZFwXlnb02lO1lgItJ-r08NEaiw9azp3odXbA_iJH469pHZDZTScMW0nQkfWd6RO34AEVtn9R8mmFXi65eyBDFNRmx0H5u902f_pgDpqQfWLlvKEoCwe5okryDyYp84ivSbPuNbYULZPlJNYn1ie9_8cSGJAG7ubmWjz5-nUNKJLJ15BGLTBXdV_XLnpd7H5nL1398itwaIMFaTm5pm01zaZAhNu9pgdBcnoahX4mQ5CZAYdrhzXR9HOzQzdVy2JTdvE11Ngt7MJt-OFalsCJfXBSdXDEvuAuLckbFsBx6OpGTfNZQGVIHvzrPzfmotcH5eoRQHMULdO21-2clpvxS5t0hKtt0GUhQEHsBt5vF3h7aBKExRqLVVk597_ntu0f-SuZMYAXsmh7O1wMtcJ_S3K2xwzFV8C0sd6fbYW4Ohv9gqM9rftPU8oOC0F_dsvjhG8OjfzJ1ej6xQmOHjzlsP_G4sunHxuPZ9Hv__P9Jr0qnSesFG1enNvYyLvWeuyuVd4VzzjfgS5x_HRZJxQFBQPa-aUzvSwcZj9KvX-bD-R_mDHWplLHTYx37n8Aalag3l7_o5b6zPVFCKoUBoM6LujaB2Oty-o3CRUMdG4aBe8yDv9XZzs3EY7YKmeujQ0NDLK4FT13B0BfESYYquhmIvOGy-lwF0ouvqgncw96_Sgt22wrrbiajhszTrCOpTl6-HzSIRE4IqoWnHZaEjMonJAqlJj5tIkOLynTVEgV2_AcCOnCsbUTxKrAmqY7lXmh7R02pvvgI6dLoUKVnhtdFV0h3rYSRxwBX822SMjZIMy0xFlrUBIwxlfm0JU8mDRAlFAYjTLOpJFXT2pK-NHRClhTbGOfp3vxAIOSz4JOJ93zKJJjmnXU9CKXyWEy3JWDm1h-AMgU1URw2gX1QedEmYru__UPmkXPC-TKRz5gUyPsduj-wrqscPRAJuTINNob1sOnhUOsx_HHm_wG9rsjc1ZmrOwf6L5WToeZkcoAW5sXGQxi9AKvDsNPrd-C6KAnCA2WMmW3pwZe4LI7Kwzd_0m4XPTVZU9QOg-KbBH7Q2IX-24buP52vktO8PT5IJ5ka7n7Jagp26hciVM_1ISGw98AxxtgZBaWNeWuSDVoPtc2jEsjRg44PHMztQBeYClDVcoAM0_3X5Clj9nBmRWW1PKR8_hs5Q=w1910-h935?auditContext=forDisplayhttps://lh3.google.com/u/1/d/1SkSPGoLXZkB4u70TJkdCiMge6JoXFMRE=w1910-h935-iv1?auditContext=forDisplay';

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeUI(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeUI(theme);
}

function updateThemeUI(theme) {
    const iconName = theme === 'dark' ? 'sun' : 'moon';
    const logoUrl = theme === 'dark' ? LOGO_DARK : LOGO_LIGHT;

    const iconMobile = document.getElementById('themeIconMobile');
    if (iconMobile) {
        const icon = document.createElement('i');
        icon.id = 'themeIconMobile';
        icon.className = 'icon';
        icon.setAttribute('data-lucide', iconName);
        iconMobile.replaceWith(icon);
    }

    const lightThemeOption = document.getElementById('themeModeLight');
    const darkThemeOption = document.getElementById('themeModeDark');
    if (lightThemeOption) {
        lightThemeOption.classList.toggle('active', theme === 'light');
        lightThemeOption.setAttribute('aria-pressed', theme === 'light');
    }
    if (darkThemeOption) {
        darkThemeOption.classList.toggle('active', theme === 'dark');
        darkThemeOption.setAttribute('aria-pressed', theme === 'dark');
    }

    const logoDesktop = document.getElementById('logoDesktop');
    const logoMobile = document.getElementById('logoMobile');
    if (logoDesktop) logoDesktop.src = logoUrl;
    if (logoMobile) logoMobile.src = logoUrl;

    const logoLogin = document.getElementById('logoLogin');
    if (logoLogin) logoLogin.src = logoUrl;
    renderLucideIcons();
}

function renderLucideIcons() {
    if (!window.lucide) {
        console.error('Lucide não foi carregado; os ícones da interface não serão exibidos.');
        return;
    }
    window.lucide.createIcons();
}

function observeLucideIcons() {
    const observer = new MutationObserver(mutations => {
        const hasNewIcon = mutations.some(mutation =>
            Array.from(mutation.addedNodes).some(node =>
                node.nodeType === Node.ELEMENT_NODE &&
                (node.matches('i[data-lucide]') || node.querySelector('i[data-lucide]'))
            )
        );
        if (hasNewIcon) renderLucideIcons();
    });
    observer.observe(document.body, { childList: true, subtree: true });
}

initTheme();
observeLucideIcons();
// ------------------- CONFIGURAÇÃO DO SUPABASE -------------------
if (!window.APP_CONFIG) {
    throw new Error('Configuração do Supabase não encontrada.');
}

const SUPABASE_URL = window.APP_CONFIG.SUPABASE_URL;
const SUPABASE_KEY = window.APP_CONFIG.SUPABASE_PUBLISHABLE_KEY;

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { experimental: { passkey: true } }
});

let db = {
    categoriasProdutos: [],
    categoriasMateriais: [],
    materiais: [],
    produtos: [],
    pedidos: []
};

let produtoEditando = null;
let materialEditandoId = null;
let pedidoEditando = null;

let filtroFichaCategoria = 'TODAS';
let filtroMaterialCategoria = 'TODAS';
let filtroStatusPedidoAtual = 'TODOS';

const carregamentosAtivos = new Map();
let proximoCarregamentoId = 0;
let acaoMutacaoEmAndamento = false;
const dialogosPendentes = [];
let dialogoAtual = null;
let dialogoEmFechamento = false;

function mostrarDialogo(opcoes) {
    return new Promise(resolve => {
        dialogosPendentes.push({
            tipo: opcoes.tipo || 'alert',
            titulo: opcoes.titulo,
            mensagem: opcoes.mensagem,
            label: opcoes.label || 'Nome',
            placeholder: opcoes.placeholder || '',
            valorInicial: opcoes.valorInicial || '',
            textoConfirmar: opcoes.textoConfirmar,
            textoCancelar: opcoes.textoCancelar || 'Cancelar',
            perigoso: opcoes.perigoso === true,
            resolver: resolve
        });
        mostrarProximoDialogo();
    });
}

function mostrarProximoDialogo() {
    if (dialogoAtual || dialogoEmFechamento || dialogosPendentes.length === 0) return;

    dialogoAtual = dialogosPendentes.shift();
    const dialogo = dialogoAtual;
    dialogo.focoAnterior = document.activeElement;
    const backdrop = document.getElementById('appDialogBackdrop');
    const inputGroup = document.getElementById('appDialogInputGroup');
    const input = document.getElementById('appDialogInput');
    const botaoCancelar = document.getElementById('appDialogCancel');
    const botaoConfirmar = document.getElementById('appDialogConfirm');
    const iconeContainer = document.getElementById('appDialogIcon');
    const painel = document.querySelector('.app-dialog');
    const icone = document.createElement('i');
    const tipo = dialogo.tipo;

    painel.setAttribute('role', tipo === 'alert' ? 'alertdialog' : 'dialog');
    document.getElementById('appDialogTitle').textContent = dialogo.titulo || 'Confirmação';
    document.getElementById('appDialogMessage').textContent = dialogo.mensagem || '';
    document.getElementById('appDialogInputLabel').textContent = dialogo.label;
    input.placeholder = dialogo.placeholder;
    input.value = dialogo.valorInicial;
    inputGroup.hidden = tipo !== 'prompt';
    botaoCancelar.hidden = tipo === 'alert';
    botaoCancelar.textContent = dialogo.textoCancelar;
    botaoConfirmar.textContent = dialogo.textoConfirmar || (
        tipo === 'alert' ? 'Entendi' : tipo === 'prompt' ? 'Adicionar' : 'Confirmar'
    );
    botaoConfirmar.className = `btn ${dialogo.perigoso ? 'btn-danger' : 'btn-primary'}`;
    iconeContainer.classList.toggle('danger', dialogo.perigoso);
    icone.className = 'icon';
    icone.setAttribute('data-lucide', tipo === 'prompt' ? 'pencil-line' : dialogo.perigoso ? 'triangle-alert' : 'info');
    iconeContainer.replaceChildren(icone);

    document.body.classList.add('app-dialog-open');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    renderLucideIcons();
    requestAnimationFrame(() => requestAnimationFrame(() => {
        if (dialogoAtual === dialogo) (tipo === 'prompt' ? input : botaoConfirmar).focus();
    }));
}

function finalizarDialogoAtual(valor) {
    if (!dialogoAtual) return;

    const dialogo = dialogoAtual;
    dialogoAtual = null;
    dialogoEmFechamento = true;
    const backdrop = document.getElementById('appDialogBackdrop');
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');

    const tempoFechamento = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280;
    window.setTimeout(() => {
        document.body.classList.remove('app-dialog-open');
        document.getElementById('appDialogInput').value = '';
        dialogo.resolver(valor);
        if (dialogo.focoAnterior && dialogo.focoAnterior.isConnected) dialogo.focoAnterior.focus();
        dialogoEmFechamento = false;
        mostrarProximoDialogo();
    }, tempoFechamento);
}

function cancelarDialogoAtual() {
    if (!dialogoAtual) return;
    finalizarDialogoAtual(dialogoAtual.tipo === 'prompt' ? null : dialogoAtual.tipo === 'alert' ? undefined : false);
}

function confirmarDialogoAtual(event) {
    event.preventDefault();
    if (!dialogoAtual) return;
    const valor = dialogoAtual.tipo === 'prompt'
        ? document.getElementById('appDialogInput').value
        : dialogoAtual.tipo === 'confirm';
    finalizarDialogoAtual(valor);
}

document.addEventListener('keydown', event => {
    if (!dialogoAtual) return;
    if (event.key === 'Escape') {
        event.preventDefault();
        cancelarDialogoAtual();
        return;
    }
    if (event.key !== 'Tab') return;

    const inputGroup = document.getElementById('appDialogInputGroup');
    const botaoCancelar = document.getElementById('appDialogCancel');
    const focaveis = [];
    if (!inputGroup.hidden) focaveis.push(document.getElementById('appDialogInput'));
    if (!botaoCancelar.hidden) focaveis.push(botaoCancelar);
    focaveis.push(document.getElementById('appDialogConfirm'));

    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (event.shiftKey && (document.activeElement === primeiro || !focaveis.includes(document.activeElement))) {
        event.preventDefault();
        ultimo.focus();
    } else if (!event.shiftKey && (document.activeElement === ultimo || !focaveis.includes(document.activeElement))) {
        event.preventDefault();
        primeiro.focus();
    }
});

function atualizarOverlayCarregamento() {
    const overlay = document.getElementById('loadingOverlay');
    const mensagem = Array.from(carregamentosAtivos.values()).pop();

    if (mensagem) {
        document.getElementById('loadingMessage').textContent = mensagem;
        overlay.classList.add('visible');
        overlay.setAttribute('aria-hidden', 'false');
    } else {
        overlay.classList.remove('visible');
        overlay.setAttribute('aria-hidden', 'true');
    }
}

function iniciarCarregamento(mensagem) {
    const id = ++proximoCarregamentoId;
    carregamentosAtivos.set(id, mensagem);
    atualizarOverlayCarregamento();
    return id;
}

function finalizarCarregamento(id) {
    carregamentosAtivos.delete(id);
    atualizarOverlayCarregamento();
}

function mostrarToast(mensagem, tipo = 'success') {
    const icones = { success: 'circle-check', error: 'circle-alert', info: 'info' };
    const tipoValido = Object.prototype.hasOwnProperty.call(icones, tipo) ? tipo : 'info';
    const toast = document.createElement('div');
    toast.className = `toast toast-${tipoValido}`;
    toast.setAttribute('role', tipoValido === 'error' ? 'alert' : 'status');

    const icone = document.createElement('i');
    icone.className = 'icon';
    icone.setAttribute('data-lucide', icones[tipoValido]);
    icone.setAttribute('aria-hidden', 'true');

    const texto = document.createElement('span');
    texto.className = 'toast-message';
    texto.textContent = mensagem;

    toast.append(icone, texto);
    document.getElementById('toastContainer').appendChild(toast);
    renderLucideIcons();
    requestAnimationFrame(() => toast.classList.add('visible'));

    window.setTimeout(() => {
        toast.classList.add('leaving');
        window.setTimeout(() => toast.remove(), 220);
    }, 4500);
}

async function executarComandoSupabase(comando) {
    const { error } = await comando;
    if (error) throw error;
}

async function executarAcaoComFeedback(mensagem, sucesso, falha, acao) {
    if (acaoMutacaoEmAndamento) return false;
    acaoMutacaoEmAndamento = true;
    const carregamentoId = iniciarCarregamento(mensagem);

    try {
        const resultado = await acao();
        if (resultado !== false) mostrarToast(sucesso, 'success');
        return resultado;
    } catch (error) {
        console.error(`${mensagem} Falhou:`, error);
        const detalhe = error && typeof error.message === 'string' ? `: ${error.message}` : '';
        mostrarToast(`${falha}${detalhe}`, 'error');
        return false;
    } finally {
        finalizarCarregamento(carregamentoId);
        acaoMutacaoEmAndamento = false;
    }
}

// ------------------- CARREGAMENTO INICIAL BANCO -------------------
async function carregarTodosDadosSupabase() {
    const carregamentoId = iniciarCarregamento('Carregando dados...');
    try {
        const [resCat, resMat, resProd, resPed] = await Promise.all([
            _supabase.from('categorias').select('*'),
            _supabase.from('materiais').select('*'),
            _supabase.from('produtos').select('*'),
            _supabase.from('pedidos').select('*')
        ]);

        const respostaComErro = [resCat, resMat, resProd, resPed].find(resposta => resposta.error);
        if (respostaComErro) throw respostaComErro.error;

        if (resCat.data) {
            db.categoriasProdutos = resCat.data.filter(c => c.tipo === 'produtos').map(c => c.nome);
            db.categoriasMateriais = resCat.data.filter(c => c.tipo === 'materiais').map(c => c.nome);
        }

        if (resMat.data) {
            db.materiais = resMat.data.map(m => ({
                id: m.id,
                nome: m.nome,
                categoria: m.categoria,
                unidade: m.unidade,
                qtdPacote: m.qtd_pacote,
                precoPacote: m.preco_pacote,
                link: m.link
            }));
        }

        if (resProd.data) {
            db.produtos = resProd.data.map(p => ({
                id: p.id,
                nome: p.nome,
                categoria: p.categoria,
                markup: p.markup,
                precoVenda: p.preco_venda,
                medidas: p.medidas || [],
                insumos: p.insumos || []
            }));
        }

        if (resPed.data) {
            db.pedidos = resPed.data.map(p => ({
                id: p.id,
                codigo: p.codigo,
                data: p.data,
                dataEntrega: p.data_entrega || '',
                cliente: p.cliente,
                status: p.status,
                desconto: p.desconto || 0,
                tipoDesconto: p.tipo_desconto || 'real',
                obs: p.obs,
                itens: p.itens || []
            }));
        }

        renderSubcategoriasNav();
        renderProdutosCards();
        renderMateriaisCards();
        renderPedidosCards();
        renderCategoriasCards();
        return true;
    } catch (err) {
        console.error('Erro ao carregar dados do Supabase:', err);
        const detalhe = err && typeof err.message === 'string' ? `: ${err.message}` : '';
        mostrarToast(`Não foi possível carregar os dados${detalhe}`, 'error');
        return false;
    } finally {
        finalizarCarregamento(carregamentoId);
    }
}

// Escuta de eventos em Tempo Real (Realtime)
function ativarRealtimeSupabase() {
    _supabase
        .channel('mudancas-producao')
        .on('postgres_changes', { event: '*', schema: 'public' }, async (payload) => {
            console.log('Alteração detectada em tempo real:', payload);
            await carregarTodosDadosSupabase();
        })
        .subscribe((status) => {
            if (status === 'SUBSCRIBED') {
                console.log('Conexão em Tempo Real (Realtime) ativa!');
            }
        });
}

// ------------------- AUTENTICAÇÃO (LOGIN / LOGOUT) -------------------
let tentativaPasskeyAutomaticaFeita = false;

async function verificarSessao() {
    const { data: { session } } = await _supabase.auth.getSession();

    if (session) {
        atualizarInformacaoConta(session.user.email);
        document.getElementById('loginScreen').style.display = 'none';
        await carregarTodosDadosSupabase();
        ativarRealtimeSupabase();
        trocarAba('pedidos');
    } else {
        document.getElementById('loginScreen').style.display = 'flex';
        // Tenta iniciar o login por passkey uma única vez ao abrir a tela.
        // Se o navegador bloquear ou o usuário cancelar, mantém o login convencional disponível.
        if (!tentativaPasskeyAutomaticaFeita) {
            tentativaPasskeyAutomaticaFeita = true;
            setTimeout(() => fazerLoginPasskey(true), 350);
        }
    }
}

function atualizarInformacaoConta(email) {
    document.getElementById('accountEmail').textContent = email || 'Conta autenticada';
}

async function finalizarLogin(email) {
    atualizarInformacaoConta(email);
    document.getElementById('loginScreen').style.display = 'none';
    await carregarTodosDadosSupabase();
    ativarRealtimeSupabase();
    trocarAba('pedidos');
}

async function fazerLoginPasskey(automatica = false) {
    const btn = document.getElementById('btnPasskeyLogin');
    const errorBox = document.getElementById('loginError');
    const carregamentoId = automatica ? null : iniciarCarregamento('Autenticando com chave de acesso...');
    errorBox.style.display = 'none';
    btn.disabled = true;
    if (!automatica) btn.innerHTML = '<i data-lucide="fingerprint" class="icon"></i> Verificando...';
    try {
        const { data, error } = await _supabase.auth.signInWithPasskey();
        if (error) throw error;
        await finalizarLogin(data?.user?.email || data?.session?.user?.email);
        if (!automatica) mostrarToast('Login realizado com sucesso.', 'success');
    } catch (err) {
        // Cancelamentos/falhas da tentativa automática não exibem erro; o formulário fica disponível.
        if (!automatica) {
            errorBox.innerText = 'Não foi possível entrar com a chave de acesso. Verifique se ela está cadastrada e tente novamente.';
            errorBox.style.display = 'block';
            mostrarToast('Não foi possível entrar com a chave de acesso.', 'error');
        }
        console.info('Tentativa de login por passkey não concluída:', err);
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="fingerprint" class="icon"></i> Entrar com chave de acesso';
        if (carregamentoId !== null) finalizarCarregamento(carregamentoId);
    }
}

async function cadastrarPasskey() {
    return executarAcaoComFeedback('Cadastrando chave de acesso...', 'Chave de acesso cadastrada com sucesso.', 'Não foi possível cadastrar a chave de acesso', async () => {
        const { data, error } = await _supabase.auth.registerPasskey();
        if (error) throw error;
        return data;
    });
}

async function fazerLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginSenha').value;
    const btn = document.getElementById('btnEntrar');
    const errorBox = document.getElementById('loginError');
    const carregamentoId = iniciarCarregamento('Autenticando...');

    btn.disabled = true;
    btn.innerHTML = 'Autenticando...';
    errorBox.style.display = 'none';

    try {
        const { data, error } = await _supabase.auth.signInWithPassword({ email, password });
        if (error) {
            errorBox.innerText = 'E-mail ou senha inválidos.';
            errorBox.style.display = 'block';
            mostrarToast('E-mail ou senha inválidos.', 'error');
            return;
        }

        await finalizarLogin(data?.user?.email);
        mostrarToast('Login realizado com sucesso.', 'success');
    } catch (error) {
        console.error('Não foi possível autenticar:', error);
        errorBox.innerText = 'Não foi possível entrar. Verifique sua conexão e tente novamente.';
        errorBox.style.display = 'block';
        mostrarToast('Não foi possível entrar. Verifique sua conexão e tente novamente.', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="log-in" class="icon"></i> Entrar';
        finalizarCarregamento(carregamentoId);
    }
}

async function fazerLogout() {
    const confirmar = await mostrarDialogo({
        tipo: 'confirm',
        titulo: 'Sair do sistema?',
        mensagem: 'Deseja realmente encerrar sua sessão?',
        textoConfirmar: 'Sair',
        perigoso: true
    });
    if (confirmar) {
        await _supabase.auth.signOut();
        window.location.reload();
    }
}

// Inicia verificando se há sessão ativa
verificarSessao();

function getCustoUnit(mat) {
    return mat && mat.qtdPacote > 0 ? (mat.precoPacote / mat.qtdPacote) : 0;
}

function calcularCustoTotalProduto(prod) {
    return (prod.insumos || []).reduce((acc, item) => {
        const mat = db.materiais.find(m => m.id === item.materialId);
        return acc + (mat ? getCustoUnit(mat) * item.qtd : 0);
    }, 0);
}

function formatarDataBR(dataISO) {
    if (!dataISO) return '';
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
}

function obterDestinoBuscaFlutuante() {
    const abaAtiva = document.querySelector('.bottom-nav-item.active');
    const destinos = {
        btnBottomPedidos: { inputId: 'buscaPedido', placeholder: 'Pesquisar pedido ou cliente...' },
        btnBottomProdutos: { inputId: 'buscaProduto', placeholder: 'Pesquisar produto...' },
        btnBottomMateriais: { inputId: 'buscaMaterial', placeholder: 'Pesquisar material...' }
    };
    return abaAtiva ? destinos[abaAtiva.id] || null : null;
}

function atualizarBuscaFlutuante() {
    const searchBar = document.getElementById('mobileSearchFloat');
    const mobileInput = document.getElementById('mobileSearchInput');
    const target = obterDestinoBuscaFlutuante();
    const sidebarOpen = document.getElementById('sidebar').classList.contains('open');
    const visible = window.innerWidth <= 768 && !!target && !sidebarOpen;

    searchBar.classList.toggle('visible', visible);
    if (!target) {
        mobileInput.value = '';
        return;
    }

    const sourceInput = document.getElementById(target.inputId);
    mobileInput.placeholder = target.placeholder;
    mobileInput.value = sourceInput ? sourceInput.value : '';
}

function filtrarBuscaFlutuante() {
    const target = obterDestinoBuscaFlutuante();
    if (!target) return;

    const sourceInput = document.getElementById(target.inputId);
    const mobileInput = document.getElementById('mobileSearchInput');
    sourceInput.value = mobileInput.value;
    sourceInput.dispatchEvent(new Event('input', { bubbles: true }));
}

function toggleSidebarMobile() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar.classList.contains('open') && document.getElementById('mobileFabMainBtn').classList.contains('active')) {
        toggleMobileFab();
    }
    sidebar.classList.toggle('open');
    const isOpen = sidebar.classList.contains('open');
    const menuButton = document.getElementById('btnBottomMenu');
    document.getElementById('sidebarOverlay').classList.toggle('open', isOpen);
    document.querySelectorAll('.bottom-nav-item').forEach(item => item.classList.remove('active'));
    menuButton.classList.toggle('active', isOpen);
    if (!isOpen) {
        if (document.getElementById('viewPedidos').style.display !== 'none') {
            document.getElementById('btnBottomPedidos').classList.add('active');
        } else if (document.getElementById('viewProdutos').style.display !== 'none') {
            document.getElementById('btnBottomProdutos').classList.add('active');
        } else if (document.getElementById('viewMateriais').style.display !== 'none') {
            document.getElementById('btnBottomMateriais').classList.add('active');
        }
    }
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    atualizarBuscaFlutuante();
}

function toggleMobileFab() {
    const button = document.getElementById('mobileFabMainBtn');
    button.classList.toggle('active');
    const isOpen = button.classList.contains('active');
    document.getElementById('mobileFabMenu').classList.toggle('open', isOpen);
    document.getElementById('fabOverlay').classList.toggle('open', isOpen);
    button.setAttribute('aria-expanded', isOpen);
}

/* ------------------- NAVEGAÇÃO ------------------- */
function toggleNavGroup(grupo) {
    const subNav = document.getElementById(grupo === 'produtos' ? 'subProdutos' : 'subMateriais');
    const groupEl = document.getElementById(grupo === 'produtos' ? 'groupProdutos' : 'groupMateriais');
    const estaAberto = subNav.style.display !== 'none';
    subNav.style.display = estaAberto ? 'none' : 'block';
    groupEl.classList.toggle('expanded', !estaAberto);
}

function trocarAba(aba) {
    if (document.getElementById('mobileFabMainBtn').classList.contains('active')) {
        toggleMobileFab();
    }
    document.getElementById('viewPedidos').style.display = aba === 'pedidos' ? 'block' : 'none';
    document.getElementById('viewProdutos').style.display = aba === 'produtos' ? 'block' : 'none';
    document.getElementById('viewMateriais').style.display = aba === 'materiais' ? 'block' : 'none';
    document.getElementById('viewCategorias').style.display = aba === 'categorias' ? 'block' : 'none';

    document.getElementById('sidebarSearchPedidos').style.display = aba === 'pedidos' ? 'block' : 'none';
    document.getElementById('sidebarSearchProdutos').style.display = aba === 'produtos' ? 'block' : 'none';
    document.getElementById('sidebarSearchMateriais').style.display = aba === 'materiais' ? 'block' : 'none';

    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.bottom-nav-item').forEach(el => el.classList.remove('active'));

    if (aba === 'pedidos') {
        document.getElementById('btnNavPedidos').classList.add('active');
        document.getElementById('btnBottomPedidos')?.classList.add('active');
        renderPedidosCards();
    } else if (aba === 'produtos') {
        document.querySelector('#groupProdutos .nav-item').classList.add('active');
        document.getElementById('btnBottomProdutos')?.classList.add('active');
        renderProdutosCards();
    } else if (aba === 'materiais') {
        document.querySelector('#groupMateriais .nav-item').classList.add('active');
        document.getElementById('btnBottomMateriais')?.classList.add('active');
        renderMateriaisCards();
    } else if (aba === 'categorias') {
        document.getElementById('btnNavCategorias').classList.add('active');
        renderCategoriasCards();
    }

    renderSubcategoriasNav();
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('open');
        document.getElementById('btnBottomMenu').classList.remove('active');
        document.getElementById('btnBottomMenu').setAttribute('aria-expanded', 'false');
        document.getElementById('btnBottomMenu').setAttribute('aria-label', 'Abrir menu');
    }
    atualizarBuscaFlutuante();
}

function renderSubcategoriasNav() {
    const listProd = document.getElementById('listaSubcategoriasProdutos');
    listProd.innerHTML = '';
    db.categoriasProdutos.forEach(cat => {
        const activeClass = filtroFichaCategoria === cat ? 'active' : '';
        listProd.innerHTML += `<button class="sub-item ${activeClass}" onclick="filtrarPorSubcategoria('produtos', '${cat}', this)">• ${cat}</button>`;
    });

    const listMat = document.getElementById('listaSubcategoriasMateriais');
    listMat.innerHTML = '';
    db.categoriasMateriais.forEach(cat => {
        const activeClass = filtroMaterialCategoria === cat ? 'active' : '';
        listMat.innerHTML += `<button class="sub-item ${activeClass}" onclick="filtrarPorSubcategoria('materiais', '${cat}', this)">• ${cat}</button>`;
    });
}

function filtrarPorSubcategoria(tipo, cat, btnEl) {
    const abaAlvo = tipo === 'produtos' ? 'produtos' : 'materiais';
    if (document.getElementById(tipo === 'produtos' ? 'viewProdutos' : 'viewMateriais').style.display === 'none') {
        trocarAba(abaAlvo);
    }
    if (tipo === 'produtos') { filtroFichaCategoria = cat; renderProdutosCards(); }
    else { filtroMaterialCategoria = cat; renderMateriaisCards(); }
    if (window.innerWidth <= 768 && document.getElementById('sidebar').classList.contains('open')) {
        toggleSidebarMobile();
    }
}

function toggleExpandCard(cardHeader) {
    cardHeader.closest('.card').classList.toggle('expanded');
}

/* ------------------- FORMATAÇÃO FINANCEIRA / MÁSCARA CORRIGIDA DUAL MODO ------------------- */
function alternarTipoDesconto() {
    const btn = document.getElementById('btnToggleTipoDesconto');
    const input = document.getElementById('pedValDesconto');

    btn.innerText = (btn.innerText === 'R$') ? '%' : 'R$';

    if (btn.innerText === 'R$') {
        input.placeholder = 'R$ 0,00';
    } else {
        input.placeholder = '0%';
    }

    input.value = '';
    mudaDescontoInput(input);
}

function mudaDescontoInput(input) {
    const tipo = document.getElementById('btnToggleTipoDesconto').innerText;

    if (tipo === 'R$') {
        let digitos = input.value.replace(/\D/g, '');
        if (!digitos) {
            input.value = '';
        } else {
            let val = (parseFloat(digitos) / 100).toFixed(2);
            input.value = 'R$ ' + parseFloat(val).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
    } else {
        // 1. Extrai apenas os números do que está no campo
        let digitos = input.value.replace(/\D/g, '');

        // 2. Se o campo ficou vazio, limpa o input
        if (!digitos) {
            input.value = '';
            renderItensPedidoTemp();
            return;
        }

        // 3. Garante limite máximo de 100%
        let numVal = parseInt(digitos, 10) || 0;
        if (numVal > 100) {
            numVal = 100;
        }

        // 4. Formata com a % colada à direita e reposiciona o cursor antes da %
        input.value = numVal + '%';

        // Ajusta a posição do cursor para ficar antes do '%'
        const posicaoCursor = input.value.length - 1;
        setTimeout(() => {
            input.setSelectionRange(posicaoCursor, posicaoCursor);
        }, 0);
    }

    renderItensPedidoTemp();
}

function extrairNumeroDesconto() {
    const input = document.getElementById('pedValDesconto');
    if (!input) return 0;
    const tipo = document.getElementById('btnToggleTipoDesconto').innerText;

    if (tipo === 'R$') {
        let digitos = input.value.replace(/\D/g, '');
        return digitos ? parseFloat(digitos) / 100 : 0;
    } else {
        let valStr = input.value.replace('%', '').trim();
        let num = parseFloat(valStr) || 0;
        return Math.min(100, Math.max(0, num));
    }
}
/* ------------------- CRUD PEDIDOS ------------------- */
function filtrarStatusPedidoTab(status, btnEl) {
    filtroStatusPedidoAtual = status;
    document.querySelectorAll('.status-tab').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderPedidosCards();
}

async function alterarStatusPedidoDireto(id, novoStatus) {
    const ped = db.pedidos.find(p => p.id === id);
    if (!ped) return;

    await executarAcaoComFeedback('Atualizando status do pedido...', 'Status atualizado com sucesso.', 'Não foi possível atualizar o status do pedido', async () => {
        try {
            await executarComandoSupabase(_supabase.from('pedidos').update({ status: novoStatus }).eq('id', id));
        } catch (error) {
            renderPedidosCards();
            throw error;
        }
        ped.status = novoStatus;
        renderPedidosCards();
    });
}

function renderPedidosCards() {
    const container = document.getElementById('pedidosCardsContainer');
    const contagem = document.getElementById('contagemPedidos');
    const termoBusca = (document.getElementById('buscaPedido')?.value || '').toLowerCase().trim();
    container.innerHTML = '';

    const pedidosFiltrados = db.pedidos.filter(p => {
        const bateCliente = p.cliente.toLowerCase().includes(termoBusca) || (p.codigo && p.codigo.toLowerCase().includes(termoBusca));
        const bateStatus = filtroStatusPedidoAtual === 'TODOS' || p.status === filtroStatusPedidoAtual;
        return bateCliente && bateStatus;
    });

    contagem.innerText = `${pedidosFiltrados.length} pedido(s) exibido(s)`;

    if (pedidosFiltrados.length === 0) {
        container.innerHTML = `<div class="empty-state">Nenhum pedido encontrado.</div>`;
        return;
    }

    pedidosFiltrados.forEach(ped => {
        let subtotalProdutos = 0;
        const itensResumo = (ped.itens || []).map(item => {
            const prod = db.produtos.find(p => p.id === item.produtoId);
            const nomeProd = prod ? prod.nome : 'Produto Removido';
            subtotalProdutos += calcularTotalItemPedido(item);
            return `<div><strong>${item.qtd}x</strong> ${nomeProd} <span style="color: var(--text-muted); font-size: 0.78rem;">(R$ ${item.precoUnitario.toFixed(2)} un${item.desconto ? ' · desconto individual' : ''})</span></div>`;
        }).join('');

        let valorDesconto = 0;
        const tipoDesc = ped.tipoDesconto || 'real';
        const valDesc = ped.desconto || 0;
        if (tipoDesc === 'porcento') {
            valorDesconto = (subtotalProdutos * valDesc) / 100;
        } else {
            valorDesconto = valDesc;
        }

        const valorTotalFinal = Math.max(0, subtotalProdutos - valorDesconto);

        container.innerHTML += `
        <div class="order-card" onclick="editarPedido('${ped.id}')">
          <!-- CABEÇALHO DO CARD COM CLIENTE E BOTÕES DE AÇÃO -->
          <div class="order-card-header">
            <div>
              <div class="order-client-name">${ped.cliente}</div>
              <div class="order-meta-row">
                <span style="color: var(--primary); font-weight: 700;">${ped.codigo || '#000'}</span>
                <span>• Data: ${formatarDataBR(ped.data)}</span>
                ${ped.dataEntrega ? `<span style="color: var(--primary); font-weight: 600;">• Entrega: ${formatarDataBR(ped.dataEntrega)}</span>` : ''}
              </div>
            </div>

            <!-- BOTÕES DE AÇÃO NO CABEÇALHO DO CARD -->
            <div class="horizontal gap5" onclick="event.stopPropagation()">
              <button class="btn btn-secondary icon-btn" title="Editar pedido" onclick="editarPedido('${ped.id}')"><i data-lucide="pencil" class="icon"></i></button>
              <button class="btn btn-danger icon-btn" title="Excluir pedido" onclick="excluirPedido('${ped.id}')"><i data-lucide="trash-2" class="icon"></i></button>
            </div>
          </div>

          <!-- CORPO DO CARD RESUMIDO (ITENS, VALOR TOTAL E STATUS) -->
          <div class="order-card-body">
            <div class="order-col">
              <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Itens Solicitados</span>
              <div class="order-items-list">${itensResumo}</div>
              ${ped.obs ? `<div class="order-obs">${ped.obs}</div>` : ''}
            </div>

            <div class="order-col">
              <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Valor Final</span>
              ${valorDesconto > 0 ? `<div style="font-size: 0.78rem; color: var(--danger);">Desc: -R$ ${valorDesconto.toFixed(2)} ${tipoDesc === 'porcento' ? `(${valDesc}%)` : ''}</div>` : ''}
              <div style="font-size: 1.1rem; font-weight: 700; color: var(--primary);">R$ ${valorTotalFinal.toFixed(2)}</div>
            </div>

            <div class="order-col" onclick="event.stopPropagation()">
              <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 2px;">Status</span>
              <select class="status-select status-${(ped.status || 'Pendente').toLowerCase().replace(/\s+/g, '-')}" onchange="alterarStatusPedidoDireto('${ped.id}', this.value)">
                <option value="Pendente" ${ped.status === 'Pendente' ? 'selected' : ''}>Pendente</option>
                <option value="Em Produção" ${ped.status === 'Em Produção' ? 'selected' : ''}>Em Produção</option>
                <option value="Concluído" ${ped.status === 'Concluído' ? 'selected' : ''}>Concluído</option>
                <option value="Cancelado" ${ped.status === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
              </select>
            </div>
          </div>
        </div>`;
    });
}

function abrirModalPedido(ped = null) {
    const hojeISO = new Date().toISOString().slice(0, 10);
    pedidoEditando = ped ? JSON.parse(JSON.stringify(ped)) : {
        id: 'ped_' + Date.now(),
        codigo: '#100' + (db.pedidos.length + 1),
        data: hojeISO,
        dataEntrega: '',
        cliente: '', status: 'Pendente', desconto: 0, tipoDesconto: 'real', obs: '', itens: []
    };

    document.getElementById('modalPedTitulo').innerText = ped ? `Editar Pedido ${ped.codigo}` : 'Novo Pedido';
    document.getElementById('pedCliente').value = pedidoEditando.cliente;
    document.getElementById('pedStatus').value = pedidoEditando.status;
    document.getElementById('pedData').value = pedidoEditando.data || hojeISO;
    document.getElementById('pedDataEntrega').value = pedidoEditando.dataEntrega || '';
    document.getElementById('pedObs').value = pedidoEditando.obs || '';

    const btnTipo = document.getElementById('btnToggleTipoDesconto');
    btnTipo.innerText = (pedidoEditando.tipoDesconto === 'porcento') ? '%' : 'R$';

    const inputVal = document.getElementById('pedValDesconto');
    if (pedidoEditando.tipoDesconto === 'porcento') {
        inputVal.value = (pedidoEditando.desconto || 0).toString().replace('.', ',');
    } else {
        const valCentavos = Math.round((pedidoEditando.desconto || 0) * 100);
        inputVal.value = valCentavos.toString();
    }
    mudaDescontoInput(inputVal);

    popularSelectProdutosPedido();
    renderItensPedidoTemp();
    document.getElementById('modalPedido').classList.add('open');
}

function popularSelectProdutosPedido() {
    const sel = document.getElementById('pedSelectProduto');
    sel.innerHTML = '<option value="">-- Selecione um Produto --</option>';
    db.categoriasProdutos.forEach(cat => {
        const prods = db.produtos.filter(p => (p.categoria || 'Outros') === cat);
        if (prods.length > 0) {
            const optGroup = document.createElement('optgroup');
            optGroup.label = cat;
            prods.forEach(p => {
                const custo = calcularCustoTotalProduto(p);
                optGroup.innerHTML += `<option value="${p.id}">${p.nome} (Venda: R$ ${p.precoVenda.toFixed(2)} | Custo: R$ ${custo.toFixed(2)})</option>`;
            });
            sel.appendChild(optGroup);
        }
    });
}

// Função genérica para alterar os inputs de quantidade (+ e -)
function alterarQtdInput(inputId, delta) {
    const input = document.getElementById(inputId);
    if (!input) return;
    let val = parseFloat(input.value.replace(',', '.')) || 0;
    val = Math.max(1, val + delta);
    input.value = val;
}

function calcularDescontoItem(item) {
    const bruto = (Number(item.precoUnitario) || 0) * (Number(item.qtd) || 0), valor = Math.max(0, Number(item.desconto) || 0);
    return Math.min(bruto, item.tipoDesconto === 'porcento' ? bruto * Math.min(100, valor) / 100 : valor);
}
function calcularTotalItemPedido(item) { return Math.max(0, (Number(item.precoUnitario) || 0) * (Number(item.qtd) || 0) - calcularDescontoItem(item)); }
function atualizarDescontoItemPedido(idx, valor) {
    const item = pedidoEditando.itens[idx]; if (!item) return;
    item.desconto = Math.max(0, Number(String(valor).replace(',', '.')) || 0); if (item.tipoDesconto === 'porcento') item.desconto = Math.min(100, item.desconto); renderItensPedidoTemp();
}
function alterarTipoDescontoItemPedido(idx, tipo) { const item = pedidoEditando.itens[idx]; if (!item) return; item.tipoDesconto = tipo; item.desconto = 0; renderItensPedidoTemp(); }

// Renderização dos Itens do Pedido (quantidade e desconto por produto)
function renderItensPedidoTemp() {
    const container = document.getElementById('listaItensPedidoTemp');
    container.innerHTML = '';
    let custoTotal = 0, subtotalProdutos = 0;

    (pedidoEditando.itens || []).forEach((item, idx) => {
        const prod = db.produtos.find(p => p.id === item.produtoId);
        const nome = prod ? prod.nome : 'Produto Removido';
        const custoUnit = prod ? calcularCustoTotalProduto(prod) : 0;
        subtotalProdutos += calcularTotalItemPedido(item);
        custoTotal += custoUnit * item.qtd;

        const descItem = Number(item.desconto) || 0, tipoItem = item.tipoDesconto || 'real';
        container.innerHTML += `
      <div class="builder-row order-item-editor">
        <div class="order-item-main"><strong>${nome}</strong><small>R$ ${item.precoUnitario.toFixed(2)} por unidade · Total: R$ ${calcularTotalItemPedido(item).toFixed(2)}</small></div>
        <div class="order-item-controls">
          <div class="qty-control" style="height:32px;"><button type="button" class="qty-btn" onclick="atualizarQtdItemPedido(${idx}, -1)">-</button><input type="text" inputmode="numeric" class="qty-input" value="${item.qtd}" onchange="definirQtdItemPedidoDirect(${idx}, this.value)" aria-label="Quantidade de ${nome}"><button type="button" class="qty-btn" onclick="atualizarQtdItemPedido(${idx}, 1)">+</button></div>
          <label class="item-discount-field"><span>Desconto</span><div><input type="number" min="0" step="0.01" max="${tipoItem === 'porcento' ? 100 : ''}" value="${descItem || ''}" placeholder="0" onchange="atualizarDescontoItemPedido(${idx}, this.value)"><select aria-label="Tipo de desconto" onchange="alterarTipoDescontoItemPedido(${idx}, this.value)"><option value="real" ${tipoItem === 'real' ? 'selected' : ''}>R$</option><option value="porcento" ${tipoItem === 'porcento' ? 'selected' : ''}>%</option></select></div></label>
          <button class="btn btn-danger icon-btn" type="button" onclick="removerItemPedidoTemp(${idx})" title="Remover item"><i data-lucide="x" class="icon"></i></button>
        </div>
      </div>`;
    });

    const tipoDescBtn = document.getElementById('btnToggleTipoDesconto').innerText;
    const valDesc = extrairNumeroDesconto();
    let valorDescontoCalculado = 0;

    if (tipoDescBtn === '%') {
        valorDescontoCalculado = (subtotalProdutos * valDesc) / 100;
    } else {
        valorDescontoCalculado = valDesc;
    }

    const valorTotalFinal = Math.max(0, subtotalProdutos - valorDescontoCalculado);
    const lucro = valorTotalFinal - custoTotal;
    const margem = valorTotalFinal > 0 ? (lucro / valorTotalFinal) * 100 : 0;

    document.getElementById('pedResumoCusto').innerText = `R$ ${custoTotal.toFixed(2)}`;
    document.getElementById('pedResumoSubtotal').innerText = `R$ ${subtotalProdutos.toFixed(2)}`;
    document.getElementById('pedResumoDesconto').innerText = `- R$ ${valorDescontoCalculado.toFixed(2)} ${tipoDescBtn === '%' ? `(${valDesc}%)` : ''}`;
    document.getElementById('pedResumoTotal').innerText = `R$ ${valorTotalFinal.toFixed(2)}`;
    document.getElementById('pedResumoLucro').innerText = `R$ ${lucro.toFixed(2)} (${margem.toFixed(0)}%)`;
}

// Altera a quantidade com os botões + e -
function atualizarQtdItemPedido(idx, delta) {
    if (!pedidoEditando.itens[idx]) return;
    const novaQtd = pedidoEditando.itens[idx].qtd + delta;
    if (novaQtd <= 0) {
        removerItemPedidoTemp(idx);
    } else {
        pedidoEditando.itens[idx].qtd = novaQtd;
        renderItensPedidoTemp();
    }
}

// Altera a quantidade digitando diretamente no input
function definirQtdItemPedidoDirect(idx, valorStr) {
    if (!pedidoEditando.itens[idx]) return;
    const novaQtd = parseInt(valorStr, 10);
    if (isNaN(novaQtd) || novaQtd <= 0) {
        removerItemPedidoTemp(idx);
    } else {
        pedidoEditando.itens[idx].qtd = novaQtd;
        renderItensPedidoTemp();
    }
}
function adicionarItemPedidoTemp() {
    const prodId = document.getElementById('pedSelectProduto').value;
    const qtd = parseInt(document.getElementById('pedQtdProduto').value) || 1;
    if (!prodId || qtd <= 0) return;
    const prod = db.produtos.find(p => p.id === prodId);
    if (!prod) return;

    const itemExistente = pedidoEditando.itens.find(i => i.produtoId === prodId);
    if (itemExistente) itemExistente.qtd += qtd;
    else pedidoEditando.itens.push({ produtoId: prodId, qtd, precoUnitario: prod.precoVenda || 0, desconto: 0, tipoDesconto: 'real' });

    renderItensPedidoTemp();
}

function removerItemPedidoTemp(idx) {
    pedidoEditando.itens.splice(idx, 1);
    renderItensPedidoTemp();
}

async function salvarPedido() {
    const cliente = document.getElementById('pedCliente').value.trim();
    if (!cliente) return mostrarToast('Informe o cliente.', 'error');
    if (!pedidoEditando.itens || pedidoEditando.itens.length === 0) return mostrarToast('Adicione ao menos 1 produto.', 'error');

    const dataEntregaVal = document.getElementById('pedDataEntrega').value;
    const editando = document.getElementById('modalPedTitulo').innerText.startsWith('Editar Pedido');

    pedidoEditando.cliente = cliente;
    pedidoEditando.status = document.getElementById('pedStatus').value;
    pedidoEditando.data = document.getElementById('pedData').value || new Date().toISOString().slice(0, 10);
    // Se estiver em branco, define como null para não estourar erro 400 na coluna 'date'
    pedidoEditando.dataEntrega = dataEntregaVal && dataEntregaVal.trim() !== '' ? dataEntregaVal : null;
    pedidoEditando.tipoDesconto = (document.getElementById('btnToggleTipoDesconto').innerText === '%') ? 'porcento' : 'real';
    pedidoEditando.desconto = extrairNumeroDesconto();
    pedidoEditando.obs = document.getElementById('pedObs').value.trim();

    return executarAcaoComFeedback(
        editando ? 'Atualizando pedido...' : 'Adicionando pedido...',
        editando ? 'Pedido atualizado com sucesso.' : 'Pedido adicionado com sucesso.',
        editando ? 'Não foi possível atualizar o pedido' : 'Não foi possível adicionar o pedido',
        async () => {
            await executarComandoSupabase(_supabase.from('pedidos').upsert([{
                id: pedidoEditando.id,
                codigo: pedidoEditando.codigo,
                data: pedidoEditando.data,
                data_entrega: pedidoEditando.dataEntrega,
                cliente: pedidoEditando.cliente,
                status: pedidoEditando.status,
                desconto: pedidoEditando.desconto,
                tipo_desconto: pedidoEditando.tipoDesconto,
                obs: pedidoEditando.obs,
                itens: pedidoEditando.itens
            }]));
            fecharModais();
            void carregarTodosDadosSupabase();
            return true;
        }
    );
}
function editarPedido(id) {
    const ped = db.pedidos.find(p => p.id === id);
    if (ped) abrirModalPedido(ped);
}

async function excluirPedido(id) {
    const confirmar = await mostrarDialogo({
        tipo: 'confirm',
        titulo: 'Excluir pedido?',
        mensagem: 'Deseja excluir este pedido? Esta ação não pode ser desfeita.',
        textoConfirmar: 'Excluir',
        perigoso: true
    });
    if (!confirmar) return;
    return executarAcaoComFeedback('Excluindo pedido...', 'Pedido excluído com sucesso.', 'Não foi possível excluir o pedido', async () => {
        await executarComandoSupabase(_supabase.from('pedidos').delete().eq('id', id));
        void carregarTodosDadosSupabase();
    });
}

/* ------------------- CRUD PRODUTOS ------------------- */
function renderProdutosCards() {
    const container = document.getElementById('produtosCategorizadosContainer');
    const termoBusca = (document.getElementById('buscaProduto')?.value || '').toLowerCase().trim();
    container.innerHTML = '';

    let produtosFiltrados = db.produtos.filter(p => {
        const bateNome = p.nome.toLowerCase().includes(termoBusca);
        const catProd = p.categoria || "Outros";
        return bateNome && (filtroFichaCategoria === 'TODAS' || catProd === filtroFichaCategoria);
    });

    if (produtosFiltrados.length === 0) {
        container.innerHTML = `<div class="empty-state">Nenhum produto encontrado.</div>`;
        return;
    }

    const categoriasParaExibir = db.categoriasProdutos.filter(cat => produtosFiltrados.some(p => (p.categoria || 'Outros') === cat));

    categoriasParaExibir.forEach(cat => {
        let prodsDaCat = produtosFiltrados.filter(p => (p.categoria || 'Outros') === cat);
        if (prodsDaCat.length === 0) return;

        const categorySection = document.createElement('div');
        categorySection.className = 'category-section';

        categorySection.innerHTML = `
        <div class="category-title-header" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <h2 style="margin: 0;">${cat}</h2>
            <span class="badge">${prodsDaCat.length} produto(s)</span>
          </div>
        </div>
        <div class="cards-grid">${renderGridProdutosHTML(prodsDaCat)}</div>`;
        container.appendChild(categorySection);
    });
}

function renderGridProdutosHTML(prods) {
    let html = '';
    prods.forEach(prod => {
        let custoTotal = 0;
        const insumosCompletos = [];
        (prod.insumos || []).forEach(item => {
            const mat = db.materiais.find(m => m.id === item.materialId);
            if (!mat) return;
            const custo = getCustoUnit(mat) * item.qtd;
            custoTotal += custo;
            insumosCompletos.push({ nome: mat.nome, qtd: item.qtd, unidade: mat.unidade, custo, link: mat.link });
        });

        const precoVenda = prod.precoVenda || (custoTotal * (prod.markup || 2));
        const lucro = precoVenda - custoTotal;
        const margem = precoVenda > 0 ? (lucro / precoVenda) * 100 : 0;

        // Monta as Medidas / Gabaritos
        const medidasHTML = (prod.medidas && prod.medidas.length > 0)
            ? prod.medidas.map(m => `<span class="measure-tag">${m.desc}: <strong>${m.medida}</strong></span>`).join('')
            : '<span style="color: var(--text-muted); font-size: 0.8rem;">Nenhuma medida cadastrada</span>';

        // Monta a Lista de Insumos
        const insumosHTML = insumosCompletos.length > 0
            ? insumosCompletos.map(i => `
            <li>
              <span>${i.nome} <span class="qtd">(${i.qtd} ${i.unidade})</span></span>
              <strong>R$ ${i.custo.toFixed(2)}</strong>
            </li>`).join('')
            : '<li style="color: var(--text-muted); font-size: 0.8rem;">Nenhum material associado</li>';

        html += `
        <div class="card">
          <div class="card-header clickable" onclick="toggleExpandCard(this)">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="expand-icon"><i data-lucide="chevron-down" class="icon"></i></span>
              <h3 class="card-title">${prod.nome}</h3>
            </div>
            <div style="display: flex; gap: 4px;" onclick="event.stopPropagation()">
              <button class="btn btn-secondary icon-btn" title="Duplicar Produto" onclick="duplicarProduto('${prod.id}')"><i data-lucide="copy" class="icon"></i></button>
              <button class="btn btn-secondary icon-btn" title="Editar" onclick="editarProduto('${prod.id}')"><i data-lucide="pencil" class="icon"></i></button>
              <button class="btn btn-danger icon-btn" title="Excluir" onclick="excluirProduto('${prod.id}')"><i data-lucide="trash-2" class="icon"></i></button>
            </div>
          </div>

          <div class="price-strip">
            <div><span class="label">Custo Base</span><span class="val cost">R$ ${custoTotal.toFixed(2)}</span></div>
            <div><span class="label">Venda</span><span class="val price">R$ ${precoVenda.toFixed(2)}</span></div>
            <div><span class="label">Lucro (${margem.toFixed(0)}%)</span><span class="val profit">R$ ${lucro.toFixed(2)}</span></div>
          </div>

          <!-- FICHA TÉCNICA EXPANSÍVEL DO PRODUTO -->
          <div class="card-expandable-content">
            <div class="section-box">
              <div class="section-title">Medidas & Gabaritos</div>
              <div class="tags-container">${medidasHTML}</div>
            </div>

            <div class="section-box">
              <div class="section-title">Insumos & Materiais Utilizados</div>
              <ul class="materials-list">${insumosHTML}</ul>
            </div>
          </div>
        </div>`;
    });
    return html;
}

function abrirModalProduto(prod = null) {
    produtoEditando = prod ? JSON.parse(JSON.stringify(prod)) : {
        id: 'p_' + Date.now(), nome: '', categoria: db.categoriasProdutos[0] || 'Outros', markup: 2.5, precoVenda: 0, medidas: [], insumos: []
    };

    popularSelectCategoriasProduto(produtoEditando.categoria);
    document.getElementById('modalProdTitulo').innerText = prod ? (prod.id.includes('_copia_') ? 'Duplicar Produto' : 'Editar Produto') : 'Novo Produto';
    document.getElementById('pNome').value = produtoEditando.nome;
    document.getElementById('pMarkup').value = produtoEditando.markup || 2.5;
    document.getElementById('pPrecoVenda').value = produtoEditando.precoVenda || '';

    const pSel = document.getElementById('pSelectMaterial');
    pSel.innerHTML = '<option value="">-- Selecione o Insumo --</option>';
    db.categoriasMateriais.forEach(cat => {
        const mats = db.materiais.filter(m => m.categoria === cat);
        if (mats.length > 0) {
            const optGroup = document.createElement('optgroup');
            optGroup.label = cat;
            mats.forEach(m => optGroup.innerHTML += `<option value="${m.id}">${m.nome} (R$ ${getCustoUnit(m).toFixed(2)}/${m.unidade})</option>`);
            pSel.appendChild(optGroup);
        }
    });

    renderTempListsModal();
    document.getElementById('modalProduto').classList.add('open');
}

function duplicarProduto(id) {
    const original = db.produtos.find(p => p.id === id);
    if (!original) return;
    const copia = JSON.parse(JSON.stringify(original));
    copia.id = 'p_copia_' + Date.now();
    copia.nome = original.nome + ' (Cópia)';
    abrirModalProduto(copia);
}

function renderTempListsModal() {
    const medContainer = document.getElementById('listaMedidasTemp');
    medContainer.innerHTML = '';
    (produtoEditando.medidas || []).forEach((m, idx) => {
        medContainer.innerHTML += `
        <div class="builder-row" style="display: flex; gap: 8px;">
          <input type="text" value="${m.desc}" onchange="atualizarMedidaTemp(${idx}, 'desc', this.value)">
          <input type="text" value="${m.medida}" onchange="atualizarMedidaTemp(${idx}, 'medida', this.value)">
          <button class="btn btn-danger icon-btn" onclick="removerMedidaTemp(${idx})"><i data-lucide="x" class="icon"></i></button>
        </div>`;
    });

    const insContainer = document.getElementById('listaInsumosTemp');
    insContainer.innerHTML = '';
    let custoTotal = 0;

    (produtoEditando.insumos || []).forEach((i, idx) => {
        const mat = db.materiais.find(m => m.id === i.materialId);
        if (!mat) return;
        const c = getCustoUnit(mat) * i.qtd;
        custoTotal += c;

        insContainer.innerHTML += `
        <div class="builder-row material-builder-row">
          <span class="material-builder-name">${mat.nome} <small>${mat.unidade}</small></span>
          <input class="material-quantity-input" type="number" min="0.001" step="0.001" value="${i.qtd}" aria-label="Quantidade de ${mat.nome}" onchange="atualizarQtdInsumoTemp(${idx}, this.value)">
          <strong>R$ ${c.toFixed(2)}</strong>
          <button class="btn btn-danger icon-btn" type="button" onclick="removerInsumoTemp(${idx})"><i data-lucide="x" class="icon"></i></button>
        </div>`;
    });

    document.getElementById('modalCustoCalculado').innerText = `R$ ${custoTotal.toFixed(2)}`;

    // Recalcula o Preço de Venda e atualiza o resumo do lucro automaticamente
    recalcPrecoModal('markup');
}
function atualizarMedidaTemp(idx, campo, valor) { if (produtoEditando.medidas[idx]) produtoEditando.medidas[idx][campo] = valor; }
function adicionarMedidaTemp() {
    const desc = document.getElementById('mDesc').value.trim();
    const medida = document.getElementById('mVal').value.trim();
    if (!desc || !medida) return;
    produtoEditando.medidas.push({ desc, medida });
    renderTempListsModal();
}
function removerMedidaTemp(idx) { produtoEditando.medidas.splice(idx, 1); renderTempListsModal(); }

function adicionarInsumoTemp() {
    const matId = document.getElementById('pSelectMaterial').value;
    const qtd = parseFloat(document.getElementById('pQtdInsumo').value.replace(',', '.'));
    if (!matId || isNaN(qtd) || qtd <= 0) return;
    produtoEditando.insumos.push({ materialId: matId, qtd });
    renderTempListsModal();
}
function removerInsumoTemp(idx) { produtoEditando.insumos.splice(idx, 1); renderTempListsModal(); }
async function atualizarQtdInsumoTemp(idx, valor) {
    const qtd = Number(String(valor).replace(',', '.'));
    if (!produtoEditando.insumos[idx]) return;
    if (!Number.isFinite(qtd) || qtd <= 0) {
        await mostrarDialogo({
            tipo: 'alert',
            titulo: 'Quantidade inválida',
            mensagem: 'Informe uma quantidade maior que zero.'
        });
        renderTempListsModal();
        return;
    }
    produtoEditando.insumos[idx].qtd = qtd; renderTempListsModal();
}
function alternarCalculadoraRecorte() {
    const modal = document.getElementById('modalCalculadoraRecorte');
    const botao = document.getElementById('btnToggleCalculadoraRecorte');
    if (modal.classList.contains('open')) {
        fecharCalculadoraRecorte();
        return;
    }
    modal.classList.add('open');
    botao.setAttribute('aria-expanded', 'true');
    calcularRecorteProduto();
    document.getElementById('pRecFolhaLargura').focus();
}
function fecharCalculadoraRecorte(restaurarFoco = true) {
    document.getElementById('modalCalculadoraRecorte').classList.remove('open');
    const botao = document.getElementById('btnToggleCalculadoraRecorte');
    botao.setAttribute('aria-expanded', 'false');
    if (restaurarFoco && document.getElementById('modalProduto').classList.contains('open')) botao.focus();
}
function calcularRecorteProduto() {
    const val = id => Number(document.getElementById(id).value);
    const fw = val('pRecFolhaLargura'), fh = val('pRecFolhaAltura'), pw = val('pRecPecaLargura'), ph = val('pRecPecaAltura'), gap = val('pRecEspacamento'), qtd = Math.max(1, Math.floor(val('pRecQuantidade') || 1));
    const mat = db.materiais.find(m => m.id === document.getElementById('pSelectMaterial').value), precoFolha = mat ? getCustoUnit(mat) : 0;
    const colsNormal = Math.floor((fw + gap) / (pw + gap)), rowsNormal = Math.floor((fh + gap) / (ph + gap));
    const colsRot = Math.floor((fw + gap) / (ph + gap)), rowsRot = Math.floor((fh + gap) / (pw + gap));
    const normal = colsNormal * rowsNormal, girada = colsRot * rowsRot, rotacionada = girada > normal;
    const cols = rotacionada ? colsRot : colsNormal, rows = rotacionada ? rowsRot : rowsNormal, porFolha = Math.max(normal, girada);
    const resultado = document.getElementById('pRecResultado'), detalhe = document.getElementById('pRecDetalhe'), layout = document.getElementById('pRecLayout'), orientacao = document.getElementById('pRecOrientacao');
    if (![fw, fh, pw, ph, gap, qtd].every(Number.isFinite) || fw <= 0 || fh <= 0 || pw <= 0 || ph <= 0 || gap < 0) { resultado.innerHTML = '<span>Confira as dimensões informadas.</span>'; detalhe.textContent = 'As medidas devem ser maiores que zero e o espaçamento não pode ser negativo.'; layout.innerHTML = '<span>Confira as dimensões informadas</span>'; orientacao.textContent = 'Dimensões inválidas'; return null; }
    if (porFolha < 1) { resultado.innerHTML = '<span>A peça não cabe na folha.</span>'; detalhe.textContent = 'Ajuste as dimensões da peça ou da folha.'; layout.innerHTML = '<span>A peça não cabe nesta folha</span>'; orientacao.textContent = 'Sem aproveitamento'; return null; }
    const folhas = Math.ceil(qtd / porFolha), custo = folhas * precoFolha;
    resultado.innerHTML = `<span>Peças por folha: <strong>${porFolha}</strong></span><span>Folhas necessárias: <strong>${folhas}</strong></span><span>Custo estimado: <strong>R$ ${custo.toFixed(2)}</strong></span><span>Custo por peça: <strong>R$ ${(custo / qtd).toFixed(2)}</strong></span>`;
    orientacao.textContent = `${cols} colunas × ${rows} linhas · ${rotacionada ? 'Peças giradas em 90°' : 'Orientação original'}`;
    layout.style.aspectRatio = `${fw} / ${fh}`;
    const pecaW = rotacionada ? ph : pw, pecaH = rotacionada ? pw : ph;
    const rects = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) rects.push(`<rect x="${(c * (pecaW + gap)).toFixed(3)}" y="${(r * (pecaH + gap)).toFixed(3)}" width="${pecaW}" height="${pecaH}" rx="0.12" />`);
    layout.innerHTML = `<svg viewBox="0 0 ${fw} ${fh}" role="img" aria-label="${porFolha} recortes organizados em ${cols} colunas e ${rows} linhas" preserveAspectRatio="xMidYMid meet"><rect class="cut-sheet-bg" x="0" y="0" width="${fw}" height="${fh}" rx="0.15"/>${rects.join('')}</svg>`;
    detalhe.textContent = mat ? `Custo calculado usando ${mat.nome}: R$ ${precoFolha.toFixed(2)} por ${mat.unidade}. ${rotacionada ? 'Melhor aproveitamento com rotação de 90°.' : 'Orientação original.'}` : 'Selecione acima o material correspondente à folha para estimar o custo.';
    return { mat, folhas };
}
async function aplicarRecorteAoProduto() {
    const calc = calcularRecorteProduto(); if (!calc) return;
    if (!calc.mat) {
        await mostrarDialogo({
            tipo: 'alert',
            titulo: 'Selecione um material',
            mensagem: 'Selecione no campo de materiais o material que representa a folha utilizada.'
        });
        return;
    }
    const existente = produtoEditando.insumos.find(i => i.materialId === calc.mat.id);
    if (existente) existente.qtd += calc.folhas; else produtoEditando.insumos.push({ materialId: calc.mat.id, qtd: calc.folhas });
    document.getElementById('pQtdInsumo').value = '1'; renderTempListsModal(); fecharCalculadoraRecorte();
}

function recalcPrecoModal(origem) {
    const custo = (produtoEditando.insumos || []).reduce((acc, item) => {
        const mat = db.materiais.find(m => m.id === item.materialId);
        return acc + (mat ? getCustoUnit(mat) * item.qtd : 0);
    }, 0);

    if (origem === 'markup') {
        const markup = parseFloat(document.getElementById('pMarkup').value.replace(',', '.')) || 1;
        document.getElementById('pPrecoVenda').value = (custo * markup).toFixed(2);
    }

    const precoVenda = parseFloat(document.getElementById('pPrecoVenda').value.replace(',', '.')) || 0;
    const lucro = precoVenda - custo;
    const margem = precoVenda > 0 ? (lucro / precoVenda) * 100 : 0;
    const pisoSugerido = custo * 1.15;

    document.getElementById('modalPisoSugerido').innerText = `R$ ${pisoSugerido.toFixed(2)}`;
    document.getElementById('modalLucroInfo').innerText = `Lucro: R$ ${lucro.toFixed(2)} (${margem.toFixed(0)}%)`;
}

async function salvarProduto() {
    const nome = document.getElementById('pNome').value.trim();
    if (!nome) return mostrarToast('Informe o nome do produto.', 'error');

    produtoEditando.nome = nome;
    produtoEditando.categoria = document.getElementById('pCategoria').value;
    produtoEditando.markup = parseFloat(document.getElementById('pMarkup').value.replace(',', '.')) || 2.5;
    produtoEditando.precoVenda = parseFloat(document.getElementById('pPrecoVenda').value.replace(',', '.')) || 0;

    return executarAcaoComFeedback('Salvando produto...', 'Produto salvo com sucesso.', 'Não foi possível salvar o produto', async () => {
        await executarComandoSupabase(_supabase.from('produtos').upsert([{
            id: produtoEditando.id,
            nome: produtoEditando.nome,
            categoria: produtoEditando.categoria,
            markup: produtoEditando.markup,
            preco_venda: produtoEditando.precoVenda,
            medidas: produtoEditando.medidas,
            insumos: produtoEditando.insumos
        }]));
        fecharModais();
        void carregarTodosDadosSupabase();
        return true;
    });
}

function editarProduto(id) {
    const prod = db.produtos.find(p => p.id === id);
    if (prod) abrirModalProduto(prod);
}

async function excluirProduto(id) {
    const confirmar = await mostrarDialogo({
        tipo: 'confirm',
        titulo: 'Excluir produto?',
        mensagem: 'Deseja excluir este produto? Esta ação não pode ser desfeita.',
        textoConfirmar: 'Excluir',
        perigoso: true
    });
    if (!confirmar) return;
    return executarAcaoComFeedback('Excluindo produto...', 'Produto excluído com sucesso.', 'Não foi possível excluir o produto', async () => {
        await executarComandoSupabase(_supabase.from('produtos').delete().eq('id', id));
        void carregarTodosDadosSupabase();
    });
}

/* ------------------- CRUD MATERIAIS DE PRODUÇÃO ------------------- */
function renderMateriaisCards() {
    const container = document.getElementById('materiaisCategorizadosContainer');
    const termoBusca = (document.getElementById('buscaMaterial')?.value || '').toLowerCase().trim();
    container.innerHTML = '';

    let materiaisFiltrados = db.materiais.filter(m => {
        const bateNome = m.nome.toLowerCase().includes(termoBusca);
        return bateNome && (filtroMaterialCategoria === 'TODAS' || m.categoria === filtroMaterialCategoria);
    });

    if (materiaisFiltrados.length === 0) {
        container.innerHTML = `<div class="empty-state">Nenhum material encontrado.</div>`;
        return;
    }

    const categoriasParaExibir = db.categoriasMateriais.filter(cat => materiaisFiltrados.some(m => (m.categoria || 'Outros') === cat));

    categoriasParaExibir.forEach(cat => {
        let matsDaCat = materiaisFiltrados.filter(m => (m.categoria || 'Outros') === cat);
        if (matsDaCat.length === 0) return;

        const categorySection = document.createElement('div');
        categorySection.className = 'category-section';

        categorySection.innerHTML = `
        <div class="category-title-header" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <h2 style="margin: 0;">${cat}</h2>
            <span class="badge">${matsDaCat.length} item(ns)</span>
          </div>
        </div>
        <div class="cards-grid">${renderGridMateriaisHTML(matsDaCat)}</div>`;
        container.appendChild(categorySection);
    });
}

function renderGridMateriaisHTML(mats) {
    let html = '';
    mats.forEach(mat => {
        const custoUnit = getCustoUnit(mat);
        const temLink = mat.link && mat.link.trim().length > 0;

        html += `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title" style="font-size: 1rem;">${mat.nome}</h3>
            <div style="display: flex; gap: 4px;">
              <button class="btn btn-secondary icon-btn" onclick="editarMaterial('${mat.id}')"><i data-lucide="pencil" class="icon"></i></button>
              <button class="btn btn-danger icon-btn" onclick="excluirMaterial('${mat.id}')"><i data-lucide="trash-2" class="icon"></i></button>
            </div>
          </div>
          <div class="section-box" style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div class="section-title">Custo Unitário</div>
              <strong style="font-size: 1.15rem; color: var(--primary);">R$ ${custoUnit.toFixed(2)}</strong> / ${mat.unidade}
            </div>
            <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
              <div style="font-size: 0.8rem;">Pacote com ${mat.qtdPacote} ${mat.unidade}<br><strong>R$ ${mat.precoPacote.toFixed(2)}</strong></div>
              ${temLink ? `<a href="${mat.link}" target="_blank" class="btn-buy-link" onclick="event.stopPropagation()"><i data-lucide="external-link" class="icon" style="font-size: 0.95rem;"></i> Comprar</a>` : ''}
            </div>
          </div>
        </div>`;
    });
    return html;
}

function abrirModalMaterial(mat = null) {
    materialEditandoId = mat ? mat.id : null;
    popularSelectCategoriasMaterial(mat ? mat.categoria : db.categoriasMateriais[0]);
    document.getElementById('modalMatTitulo').innerText = mat ? 'Editar Material' : 'Cadastrar Insumo';
    document.getElementById('matNome').value = mat ? mat.nome : '';
    document.getElementById('matUnidade').value = mat ? mat.unidade : 'folhas';
    document.getElementById('matQtdPacote').value = mat ? mat.qtdPacote : '';
    document.getElementById('matPrecoPacote').value = mat ? mat.precoPacote : '';
    document.getElementById('matLink').value = mat ? (mat.link || '') : '';
    document.getElementById('modalMaterial').classList.add('open');
}

async function salvarMaterial() {
    const nome = document.getElementById('matNome').value.trim();
    const categoria = document.getElementById('matCat').value;
    const unidade = document.getElementById('matUnidade').value.trim();
    const qtdPacote = parseFloat(document.getElementById('matQtdPacote').value.replace(',', '.'));
    const precoPacote = parseFloat(document.getElementById('matPrecoPacote').value.replace(',', '.'));
    const link = document.getElementById('matLink').value.trim();

    if (!nome || !unidade || isNaN(qtdPacote) || isNaN(precoPacote)) return mostrarToast('Preencha os campos obrigatórios.', 'error');

    const id = materialEditandoId || ('m_' + Date.now());

    return executarAcaoComFeedback('Salvando material...', 'Material salvo com sucesso.', 'Não foi possível salvar o material', async () => {
        await executarComandoSupabase(_supabase.from('materiais').upsert([{
            id, nome, categoria, unidade,
            qtd_pacote: qtdPacote,
            preco_pacote: precoPacote,
            link
        }]));
        fecharModais();
        void carregarTodosDadosSupabase();
        return true;
    });
}

function editarMaterial(id) { const mat = db.materiais.find(m => m.id === id); if (mat) abrirModalMaterial(mat); }
async function excluirMaterial(id) {
    const confirmar = await mostrarDialogo({
        tipo: 'confirm',
        titulo: 'Excluir material?',
        mensagem: 'Deseja excluir este insumo? Esta ação não pode ser desfeita.',
        textoConfirmar: 'Excluir',
        perigoso: true
    });
    if (!confirmar) return;
    return executarAcaoComFeedback('Excluindo material...', 'Material excluído com sucesso.', 'Não foi possível excluir o material', async () => {
        await executarComandoSupabase(_supabase.from('materiais').delete().eq('id', id));
        void carregarTodosDadosSupabase();
    });
}

/* ------------------- CRUD CATEGORIAS ------------------- */
function renderCategoriasCards() {
    const containerProd = document.getElementById('categoriasProdutosCardsContainer');
    containerProd.innerHTML = db.categoriasProdutos.map((cat) => `
      <div class="category-card">
        <div>
          <div style="font-weight: 700; font-size: 0.95rem;">${cat}</div>
          <span class="badge" style="margin-top: 4px;">${db.produtos.filter(p => p.categoria === cat).length} produto(s)</span>
        </div>
        <button class="btn btn-danger icon-btn" title="Excluir Categoria" onclick="excluirCategoria('produtos', '${cat}')"><i data-lucide="trash-2" class="icon"></i></button>
      </div>`).join('');

    const containerMat = document.getElementById('categoriasMateriaisCardsContainer');
    containerMat.innerHTML = db.categoriasMateriais.map((cat) => `
      <div class="category-card">
        <div>
          <div style="font-weight: 700; font-size: 0.95rem;">${cat}</div>
          <span class="badge" style="margin-top: 4px;">${db.materiais.filter(m => m.categoria === cat).length} material(is)</span>
        </div>
        <button class="btn btn-danger icon-btn" title="Excluir Categoria" onclick="excluirCategoria('materiais', '${cat}')"><i data-lucide="trash-2" class="icon"></i></button>
      </div>`).join('');
}

async function adicionarNovaCategoriaPrompt(tipo) {
    const nome = await mostrarDialogo({
        tipo: 'prompt',
        titulo: `Nova categoria de ${tipo}`,
        mensagem: 'Digite um nome para a categoria.',
        label: 'Nome da categoria',
        placeholder: 'Ex.: Personalizados',
        textoConfirmar: 'Adicionar'
    });
    if (!nome || !nome.trim()) return;

    return executarAcaoComFeedback('Adicionando categoria...', 'Categoria adicionada com sucesso.', 'Não foi possível adicionar a categoria', async () => {
        await executarComandoSupabase(_supabase.from('categorias').insert([
            { id: 'cat_' + Date.now(), tipo, nome: nome.trim() }
        ]));
        void carregarTodosDadosSupabase();
    });
}

async function adicionarNovaCategoriaRapida(tipo) {
    const nome = await mostrarDialogo({
        tipo: 'prompt',
        titulo: `Nova categoria de ${tipo}`,
        mensagem: 'Digite um nome para a categoria.',
        label: 'Nome da categoria',
        placeholder: 'Ex.: Personalizados',
        textoConfirmar: 'Adicionar'
    });
    if (!nome || !nome.trim()) return;

    const nomeFormatado = nome.trim();
    const idCat = 'cat_' + Date.now();

    return executarAcaoComFeedback('Adicionando categoria...', 'Categoria adicionada com sucesso.', 'Não foi possível adicionar a categoria', async () => {
        await executarComandoSupabase(_supabase.from('categorias').insert([
            { id: idCat, tipo, nome: nomeFormatado }
        ]));

        if (tipo === 'produtos') {
            if (!db.categoriasProdutos.includes(nomeFormatado)) {
                db.categoriasProdutos.push(nomeFormatado);
            }
            popularSelectCategoriasProduto(nomeFormatado);
        } else {
            if (!db.categoriasMateriais.includes(nomeFormatado)) {
                db.categoriasMateriais.push(nomeFormatado);
            }
            popularSelectCategoriasMaterial(nomeFormatado);
        }

        renderSubcategoriasNav();
        renderCategoriasCards();
        return true;
    });
}

async function excluirCategoria(tipo, nomeCat) {
    const confirmar = await mostrarDialogo({
        tipo: 'confirm',
        titulo: 'Excluir categoria?',
        mensagem: `Deseja excluir a categoria "${nomeCat}"? Esta ação não pode ser desfeita.`,
        textoConfirmar: 'Excluir',
        perigoso: true
    });
    if (!confirmar) return;
    return executarAcaoComFeedback('Excluindo categoria...', 'Categoria excluída com sucesso.', 'Não foi possível excluir a categoria', async () => {
        await executarComandoSupabase(_supabase.from('categorias').delete().eq('tipo', tipo).eq('nome', nomeCat));
        void carregarTodosDadosSupabase();
    });
}

function popularSelectCategoriasProduto(catSel) {
    document.getElementById('pCategoria').innerHTML = db.categoriasProdutos.map(c => `<option value="${c}" ${c === catSel ? 'selected' : ''}>${c}</option>`).join('');
}
function popularSelectCategoriasMaterial(catSel) {
    document.getElementById('matCat').innerHTML = db.categoriasMateriais.map(c => `<option value="${c}" ${c === catSel ? 'selected' : ''}>${c}</option>`).join('');
}

function fecharModais() {
    fecharCalculadoraRecorte(false);
    document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
}

/* ------------------- IMPORTAR JSON PARA O SUPABASE ------------------- */
async function importarJSON(e) {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;

    try {
        return await executarAcaoComFeedback('Importando dados...', 'Backup importado com sucesso.', 'Não foi possível importar o backup', async () => {
            const conteudo = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => {
                    if (typeof reader.result === 'string') resolve(reader.result);
                    else reject(new Error('O arquivo selecionado não contém texto válido.'));
                };
                reader.onerror = () => reject(reader.error || new Error('Não foi possível ler o arquivo selecionado.'));
                reader.readAsText(file);
            });
            const json = JSON.parse(conteudo);

            if (json.categoriasProdutos) {
                for (const cat of json.categoriasProdutos) {
                    await executarComandoSupabase(_supabase.from('categorias').upsert([
                        { id: 'cat_p_' + cat.replace(/\s+/g, '_'), tipo: 'produtos', nome: cat }
                    ]));
                }
            }
            if (json.categoriasMateriais) {
                for (const cat of json.categoriasMateriais) {
                    await executarComandoSupabase(_supabase.from('categorias').upsert([
                        { id: 'cat_m_' + cat.replace(/\s+/g, '_'), tipo: 'materiais', nome: cat }
                    ]));
                }
            }
            if (json.materiais) {
                for (const material of json.materiais) {
                    await executarComandoSupabase(_supabase.from('materiais').upsert([{
                        id: material.id, nome: material.nome, categoria: material.categoria, unidade: material.unidade,
                        qtd_pacote: material.qtdPacote, preco_pacote: material.precoPacote, link: material.link
                    }]));
                }
            }
            if (json.produtos) {
                for (const produto of json.produtos) {
                    await executarComandoSupabase(_supabase.from('produtos').upsert([{
                        id: produto.id, nome: produto.nome, categoria: produto.categoria, markup: produto.markup,
                        preco_venda: produto.precoVenda, medidas: produto.medidas, insumos: produto.insumos
                    }]));
                }
            }
            if (json.pedidos) {
                for (const pedido of json.pedidos) {
                    await executarComandoSupabase(_supabase.from('pedidos').upsert([{
                        id: pedido.id, codigo: pedido.codigo, data: pedido.data, data_entrega: pedido.dataEntrega || null,
                        cliente: pedido.cliente, status: pedido.status, desconto: pedido.desconto || 0,
                        tipo_desconto: pedido.tipoDesconto || 'real', obs: pedido.obs, itens: pedido.itens
                    }]));
                }
            }

            await carregarTodosDadosSupabase();
            return true;
        });
    } finally {
        input.value = '';
    }
}

function exportarJSON() {
    try {
        const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup_producao_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        mostrarToast('Backup exportado com sucesso.', 'success');
    } catch (error) {
        console.error('Não foi possível exportar o backup:', error);
        mostrarToast('Não foi possível exportar o backup.', 'error');
    }
}

function visualizarResumoPedido() {
    if (!pedidoEditando) return;
    const cliente = document.getElementById('pedCliente').value.trim() || 'Não informado';
    const data = document.getElementById('pedData').value;
    const entrega = document.getElementById('pedDataEntrega').value;
    const status = document.getElementById('pedStatus').value;
    const obs = document.getElementById('pedObs').value.trim();
    const tipo = document.getElementById('btnToggleTipoDesconto').innerText;
    const subtotalBruto = (pedidoEditando.itens || []).reduce((s, item) => s + (Number(item.precoUnitario) || 0) * (Number(item.qtd) || 0), 0);
    const descontoIndividual = (pedidoEditando.itens || []).reduce((s, item) => s + calcularDescontoItem(item), 0);
    const subtotal = Math.max(0, subtotalBruto - descontoIndividual);
    const descontoInformado = extrairNumeroDesconto();
    const desconto = tipo === '%' ? subtotal * descontoInformado / 100 : descontoInformado;
    const total = Math.max(0, subtotal - desconto);
    const itens = (pedidoEditando.itens || []).map(item => {
        const p = db.produtos.find(x => x.id === item.produtoId), bruto = (Number(item.precoUnitario) || 0) * (Number(item.qtd) || 0), descItem = calcularDescontoItem(item);
        return `<tr><td>${p ? p.nome : 'Produto removido'}${descItem ? `<small style="display:block;color:var(--text-muted);">Desconto individual: - R$ ${descItem.toFixed(2)}</small>` : ''}</td><td>${item.qtd}</td><td>R$ ${Number(item.precoUnitario || 0).toFixed(2)}</td><td>R$ ${(bruto - descItem).toFixed(2)}</td></tr>`;
    }).join('');
    document.getElementById('resumoPedidoConteudo').innerHTML = `
				<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
					<div><div class="section-title">Pedido</div><h3>${pedidoEditando.codigo || 'Novo pedido'}</h3></div>
					<span class="badge">${status}</span>
				</div>
				<div class="summary-lines">
					<div class="summary-line"><span>Cliente</span><strong>${cliente}</strong></div>
					<div class="summary-line"><span>Data do pedido</span><strong>${data || '—'}</strong></div>
					<div class="summary-line"><span>Previsão de entrega</span><strong>${entrega || 'Não definida'}</strong></div>
				</div>
				<h3 style="margin:20px 0 8px;">Itens do pedido</h3>
				<table class="summary-table"><thead><tr><th>Produto</th><th>Qtd.</th><th>Unitário</th><th>Total com desconto</th></tr></thead><tbody>${itens || '<tr><td colspan="4">Nenhum item adicionado.</td></tr>'}</tbody></table>
				<div style="margin-top:18px;max-width:360px;margin-left:auto;" class="summary-lines">
					<div class="summary-line"><span>Subtotal bruto</span><strong>R$ ${subtotalBruto.toFixed(2)}</strong></div>
					${descontoIndividual ? `<div class="summary-line"><span>Descontos individuais</span><strong>- R$ ${descontoIndividual.toFixed(2)}</strong></div>` : ''}
					<div class="summary-line"><span>Subtotal com descontos individuais</span><strong>R$ ${subtotal.toFixed(2)}</strong></div>
					<div class="summary-line"><span>Desconto do pedido ${tipo === '%' ? `(${descontoInformado}%)` : ''}</span><strong>- R$ ${desconto.toFixed(2)}</strong></div>
					<div class="summary-total"><span>Total do orçamento</span><strong>R$ ${total.toFixed(2)}</strong></div>
				</div>
				${obs ? `<div class="section-box" style="margin-top:18px;"><strong>Observações</strong><p>${obs}</p></div>` : ''}
				<p style="font-size:.75rem;color:var(--text-muted);margin-top:18px;">Valores estimados com base nos preços cadastrados no sistema.</p>`;
    document.getElementById('modalResumoPedido').classList.add('open');
}
function fecharResumoPedido() { document.getElementById('modalResumoPedido').classList.remove('open'); }
function imprimirResumoPedido() { window.print(); }

document.addEventListener('input', e => {
    if (e.target && e.target.id && e.target.id.startsWith('pRec')) calcularRecorteProduto();
});
document.getElementById('pSelectMaterial')?.addEventListener('change', calcularRecorteProduto);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('modalCalculadoraRecorte').classList.contains('open')) {
        fecharCalculadoraRecorte();
    }
});

window.addEventListener('resize', atualizarBuscaFlutuante);
atualizarBuscaFlutuante();
