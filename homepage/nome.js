document.addEventListener("DOMContentLoaded", () => {

  // ==================== 1. CARROSSEL (TELA INICIAL) ====================
  let slideAtual = 0;
  const slides = document.getElementsByClassName("slide");
  const btnPrev = document.querySelector(".prev");
  const btnNext = document.querySelector(".next");

  function mostrarSlide(n) {
    if (slides.length === 0) return;
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove("ativo");
    }
    slides[n].classList.add("ativo");
  }

  if (slides.length > 0 && btnPrev && btnNext) {
    btnPrev.onclick = function () {
      slideAtual = (slideAtual - 1 + slides.length) % slides.length;
      mostrarSlide(slideAtual);
    };

    btnNext.onclick = function () {
      slideAtual = (slideAtual + 1) % slides.length;
      mostrarSlide(slideAtual);
    };

    mostrarSlide(slideAtual);
  }


  // ==================== 2. CATÁLOGO E BUSCA INSTANTÂNEA ====================
  const catalogoProdutos = [
    {
      nome: "Sans pelúcia",
      descricao: "tururururururururu.",
      preco: "R$ 59,90",
      imagem: "../images/product_ut_sans_designview2_110c3cac-6de7-4892-8085-4202a28e7524.webp",
      link: "html1.html",
      sugestoes: ["sans pelúcia", "pelúcia personagem", "boneco pelúcia"]
    },
    {
      nome: "Pelúcia Gandalf",
      descricao: "CONTEMPLEM O MAAAGO. Boneco Senhor dos Anéis.",
      preco: "R$ 89,90",
      imagem: "../images/gandalf.jpg",
      link: "html1.html",
      sugestoes: ["pelúcia gandalf", "boneco gandalf", "senhor dos anéis"]
    },
    {
      nome: "Escultura de madeira",
      descricao: "Cepo de madeira artesanal.",
      preco: "R$ 89,90",
      imagem: "../images/alessandro-cerino-GbISpnqvqxc-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["escultura de madeira", "artesanato em madeira", "decoração madeira"]
    },
    {
      nome: "Renda Artesanal",
      descricao: "Renda feita à mão.",
      preco: "R$ 9,90",
      imagem: "../images/clem-onojeghuo-HpK0nVi7xOw-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["renda artesanal", "renda feita à mão", "tecido artesanal"]
    },
    {
      nome: "Fio de costura",
      descricao: "Linha e fio para costura.",
      preco: "R$ 9,90",
      imagem: "../images/debby-hudson-BS6uwCGz4L4-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["fio de costura", "linha de costura", "kit costura"]
    },
    {
      nome: "Itens de Cozinha",
      descricao: "Utensílios artesanais de cozinha.",
      preco: "R$ 39,90",
      imagem: "../images/hanna-IMsMD4Q-Trs-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["itens de cozinha", "utensílios de cozinha", "decoração cozinha"]
    },
    {
      nome: "Carimbo Japonês",
      descricao: "Sem tinta.",
      preco: "R$ 17,90",
      imagem: "../images/jonathan-lim-kXWM_Wv6YZw-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["carimbo japonês", "carimbo artesanal", "papelaria"]
    },
    {
      nome: "Carrinho de brinquedo",
      descricao: "Brinquedo artesanal.",
      preco: "R$ 19,90",
      imagem: "../images/images.jpg",
      link: "html1.html",
      sugestoes: ["carrinho de brinquedo", "brinquedo infantil", "carrinho artesanal"]
    },
    {
      nome: "Kit Tricô",
      descricao: "Kit completo para tricô.",
      preco: "R$ 9,90",
      imagem: "../images/nicholas-sorrenti-IDkEJ--TXj0-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["kit tricô", "lã e agulhas", "artesanato tricô"]
    },
    {
      nome: "Robô brinquedo",
      descricao: "Fofo e adorável.",
      preco: "R$ 17,90",
      imagem: "../images/ochir-erdene-oyunmedeg-IMfgE5lyMrU-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["robô brinquedo", "brinquedo robô", "boneco robô"]
    },
    {
      nome: "Queijo Artesanal",
      descricao: "Delicioso queijo artesanal.",
      preco: "R$ 49,90",
      imagem: "../images/paul-gaudriault-TVxI-vkmTLI-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["queijo artesanal", "queijo colonial", "produtos da roça"]
    },
    {
      nome: "Kit Talheres de Madeira Completo",
      descricao: "Todas as peças em madeira.",
      preco: "R$ 27,90",
      imagem: "../images/raghavendra-v-konkathi--ZAGI1mGA0s-unsplash.jpg",
      link: "html1.html",
      sugestoes: ["kit talheres de madeira", "talheres artesanais", "colher de pau"]
    }
  ];

  const barraBusca = document.getElementById("barra");
  const dropdownBusca = document.getElementById("dropdown-busca");
  const btnLimpar = document.getElementById("limpar-busca");

  function normalizarTexto(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function realizarBusca(termoDigitado) {
    if (!dropdownBusca) return;
    const termoLimpo = termoDigitado.trim();

    if (!termoLimpo) {
      dropdownBusca.classList.remove("ativo");
      if (btnLimpar) btnLimpar.style.display = "none";
      return;
    }

    if (btnLimpar) btnLimpar.style.display = "block";
    const termoNormalizado = normalizarTexto(termoLimpo);

    const produtosEncontrados = catalogoProdutos.filter((produto) => {
      const textoCompleto = normalizarTexto(
        `${produto.nome} ${produto.descricao} ${produto.sugestoes.join(" ")}`
      );
      return textoCompleto.includes(termoNormalizado);
    });

    const sugestoesSet = new Set();
    produtosEncontrados.forEach((p) => {
      sugestoesSet.add(p.nome.toLowerCase());
      p.sugestoes.forEach((s) => {
        if (normalizarTexto(s).includes(termoNormalizado)) {
          sugestoesSet.add(s.toLowerCase());
        }
      });
    });

    const listaSugestoes = Array.from(sugestoesSet).slice(0, 5);

    if (produtosEncontrados.length === 0) {
      dropdownBusca.innerHTML = `
        <div class="busca-vazia">
          Nenhum produto encontrado para "<strong>${termoLimpo}</strong>".
        </div>
      `;
      dropdownBusca.classList.add("ativo");
      return;
    }

    const htmlSugestoes = listaSugestoes
      .map(
        (sug) => `
          <li data-sugestao="${sug}">
            <span class="material-icons" style="font-size:18px; color:#7FA653;">search</span>
            ${sug}
          </li>
        `
      )
      .join("");

    const htmlProdutos = produtosEncontrados
      .slice(0, 6)
      .map(
        (prod) => `
          <a href="${prod.link}" class="busca-item">
            <img src="${prod.imagem}" alt="${prod.nome}">
            <span class="busca-item-nome">${prod.nome}</span>
            <span class="busca-item-preco">${prod.preco}</span>
          </a>
        `
      )
      .join("");

    dropdownBusca.innerHTML = `
      <div class="dropdown-titulo">Sugestões</div>
      <ul class="lista-sugestoes">${htmlSugestoes}</ul>
      <div class="dropdown-titulo">Produtos para ${termoLimpo}</div>
      <div class="busca-produtos-grid">${htmlProdutos}</div>
    `;

    dropdownBusca.classList.add("ativo");

    dropdownBusca.querySelectorAll(".lista-sugestoes li").forEach((item) => {
      item.addEventListener("click", () => {
        const textoSugestao = item.getAttribute("data-sugestao");
        barraBusca.value = textoSugestao;
        realizarBusca(textoSugestao);
      });
    });
  }

  if (barraBusca && dropdownBusca) {
    barraBusca.addEventListener("input", (e) => realizarBusca(e.target.value));
    barraBusca.addEventListener("focus", (e) => {
      if (e.target.value.trim() !== "") realizarBusca(e.target.value);
    });

    if (btnLimpar) {
      btnLimpar.addEventListener("click", () => {
        barraBusca.value = "";
        dropdownBusca.classList.remove("ativo");
        btnLimpar.style.display = "none";
        barraBusca.focus();
      });
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#pesquisa")) {
        dropdownBusca.classList.remove("ativo");
      }
    });
  }


  // ==================== 3. POPUP DE NOTIFICAÇÕES NO MENU (ESTILO FACEBOOK) ====================
  const linkNotifNav = document.querySelector('nav a[href*="notifica"]');

  if (linkNotifNav) {
    const hrefOriginal = linkNotifNav.getAttribute("href") || "notificações.html";
    const ehPaginaNotif = linkNotifNav.classList.contains("nav-ativo");

    const dadosNotificacoes = [
      {
        id: 1,
        iniciais: "JS",
        foto: "",
        tipo: "chat",
        texto: '<strong>João Silva</strong> enviou uma mensagem sobre seu produto: <strong>"Pimenta em conserva"</strong>.',
        tempo: "2 h",
        naoLida: true
      },
      {
        id: 2,
        iniciais: "MO",
        foto: "",
        tipo: "chat",
        texto: '<strong>Maria Oliveira</strong> enviou uma mensagem sobre seu produto: <strong>"Pimenta em conserva"</strong>.',
        tempo: "1 d",
        naoLida: true
      },
      {
        id: 3,
        iniciais: "",
        foto: "../images/gandalf.jpg",
        tipo: "storefront",
        texto: 'Avise se você vendeu o item <strong>"Pelúcia Gandalf"</strong>.',
        tempo: "1 sem",
        naoLida: false
      },
      {
        id: 4,
        iniciais: "",
        foto: "../images/alessandro-cerino-GbISpnqvqxc-unsplash.jpg",
        tipo: "storefront",
        texto: 'Seu anúncio <strong>"Escultura de madeira"</strong> recebeu 15 visualizações hoje.',
        tempo: "2 sem",
        naoLida: false
      }
    ];

    const wrapper = document.createElement("div");
    wrapper.className = "notif-nav-wrapper";

    wrapper.innerHTML = `
      <button type="button" class="notif-trigger ${ehPaginaNotif ? "nav-ativo" : ""}" id="btn-abrir-notif">
        <span class="material-icons">notifications</span>
        <span>Notificações</span>
        <span class="notif-sino-badge" id="badge-sino">2</span>
      </button>

      <div class="notif-dropdown-box" id="box-notif-dropdown">
        <div class="notif-drop-header">
          <h3>Notificações</h3>
          <button type="button" class="notif-drop-marcar" id="drop-marcar-lidas">Marcar todas como lidas</button>
        </div>

        <div class="notif-drop-filtros">
          <button type="button" class="drop-pill ativo" data-drop-filtro="tudo">Tudo</button>
          <button type="button" class="drop-pill" data-drop-filtro="nao-lidas">Não lidas</button>
        </div>

        <div class="notif-drop-sub">
          <span>Anteriores</span>
          <a href="${hrefOriginal}">Ver tudo</a>
        </div>

        <div class="notif-drop-lista" id="drop-lista-itens"></div>
      </div>
    `;

    linkNotifNav.replaceWith(wrapper);

    const btnAbrir = document.getElementById("btn-abrir-notif");
    const boxDropdown = document.getElementById("box-notif-dropdown");
    const listaItens = document.getElementById("drop-lista-itens");
    const badgeSino = document.getElementById("badge-sino");
    const btnMarcarLidas = document.getElementById("drop-marcar-lidas");
    const pillsFiltro = wrapper.querySelectorAll(".drop-pill");

    let filtroDrop = "tudo";

    function atualizarBadgeSino() {
      const totalNaoLidas = dadosNotificacoes.filter((n) => n.naoLida).length;
      if (totalNaoLidas > 0) {
        badgeSino.style.display = "flex";
        badgeSino.textContent = totalNaoLidas;
      } else {
        badgeSino.style.display = "none";
      }
    }

    function renderizarDropdown() {
      const filtradas = dadosNotificacoes.filter((n) =>
        filtroDrop === "tudo" ? true : n.naoLida
      );

      if (filtradas.length === 0) {
        listaItens.innerHTML = `
          <div style="text-align:center; padding: 24px 10px; color:#777; font-size:0.9rem;">
            Nenhuma notificação não lida por aqui.
          </div>
        `;
        atualizarBadgeSino();
        return;
      }

      listaItens.innerHTML = filtradas
        .map(
          (item) => `
          <a href="${hrefOriginal}" class="notif-drop-item ${item.naoLida ? "nao-lida" : ""}">
            <div class="drop-avatar-box">
              <div class="drop-avatar-circulo">
                ${item.foto ? `<img src="${item.foto}" alt="Produto">` : item.iniciais}
              </div>
              <span class="drop-selo-tipo ${item.tipo === "storefront" ? "selo-alerta" : ""}">
                <span class="material-icons">${item.tipo}</span>
              </span>
            </div>

            <div class="drop-item-texto">
              <span>${item.texto}</span>
              <span class="drop-item-tempo">${item.tempo}</span>
            </div>

            <span class="drop-ponto-azul"></span>
          </a>
        `
        )
        .join("");

      atualizarBadgeSino();
    }

    btnAbrir.addEventListener("click", (e) => {
      e.stopPropagation();
      const estaAberto = boxDropdown.classList.toggle("ativo");
      btnAbrir.classList.toggle("aberto", estaAberto);
      if (estaAberto) renderizarDropdown();
    });

    pillsFiltro.forEach((pill) => {
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        pillsFiltro.forEach((p) => p.classList.remove("ativo"));
        pill.classList.add("ativo");
        filtroDrop = pill.getAttribute("data-drop-filtro");
        renderizarDropdown();
      });
    });

    btnMarcarLidas.addEventListener("click", (e) => {
      e.stopPropagation();
      dadosNotificacoes.forEach((n) => (n.naoLida = false));
      renderizarDropdown();
    });

    document.addEventListener("click", (e) => {
      if (!wrapper.contains(e.target)) {
        boxDropdown.classList.remove("ativo");
        btnAbrir.classList.remove("aberto");
      }
    });

    renderizarDropdown();
  }


  // ==================== 4. BOTÕES DA PÁGINA DO PRODUTO (html1.html) ====================
  const btnFavoritar = document.querySelector(".carrinho");
  const btnComprar = document.querySelector(".comprar");

  if (btnFavoritar) {
    let favoritado = false;
    btnFavoritar.addEventListener("click", () => {
      favoritado = !favoritado;
      if (favoritado) {
        btnFavoritar.innerHTML = `<span class="material-icons" style="color:#e63946;">star</span> Favoritado!`;
        btnFavoritar.style.borderColor = "#e63946";
      } else {
        btnFavoritar.innerHTML = `<span class="material-icons">star_border</span> Favoritar`;
        btnFavoritar.style.borderColor = "#d8cfb8";
      }
    });
  }

  if (btnComprar) {
    btnComprar.addEventListener("click", () => {
      const nomeProduto = document.querySelector(".titulo")?.textContent || "este produto";
      alert(`Olá! Estamos abrindo o chat com o vendedor sobre: "${nomeProduto}".`);
    });
  }


  // ==================== 5. TELA DE ANUNCIAR PRODUTO (vender.html) ====================
  const formVender = document.getElementById("form-vender");

  if (formVender) {
    const inputFotos = document.getElementById("input-fotos");
    const uploadArea = document.getElementById("upload-area");
    const gridFotos = document.getElementById("preview-fotos-grid");
    const previewCapaBox = document.getElementById("preview-capa-box");

    const inputTitulo = document.getElementById("titulo-produto");
    const contadorTitulo = document.getElementById("contador-titulo");
    const inputPreco = document.getElementById("preco-produto");
    const inputLocal = document.getElementById("local-produto");
    const inputDescricao = document.getElementById("descricao-produto");

    const previewTitulo = document.getElementById("preview-titulo");
    const previewPreco = document.getElementById("preview-preco");
    const previewLocal = document.getElementById("preview-local");
    const previewDescricao = document.getElementById("preview-descricao");

    let fotosSelecionadas = [];

    function renderizarFotos() {
      gridFotos.innerHTML = "";
      fotosSelecionadas.forEach((src, index) => {
        const div = document.createElement("div");
        div.className = "thumb-wrapper";
        div.innerHTML = `
          <img src="${src}" alt="Foto ${index + 1}">
          ${index === 0 ? '<span class="thumb-capa-tag">Capa</span>' : ""}
          <button type="button" class="btn-remover-foto" data-index="${index}" title="Remover foto">✕</button>
        `;
        gridFotos.appendChild(div);
      });

      if (fotosSelecionadas.length > 0) {
        previewCapaBox.innerHTML = `<img src="${fotosSelecionadas[0]}" alt="Capa do anúncio">`;
      } else {
        previewCapaBox.innerHTML = `
          <span class="material-icons">image</span>
          <p>A foto principal aparecerá aqui</p>
        `;
      }

      gridFotos.querySelectorAll(".btn-remover-foto").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-index"));
          fotosSelecionadas.splice(idx, 1);
          renderizarFotos();
        });
      });
    }

    function processarArquivos(arquivos) {
      const espacoRestante = 4 - fotosSelecionadas.length;
      if (espacoRestante <= 0) {
        alert("Você já selecionou o máximo de 4 fotos.");
        return;
      }

      Array.from(arquivos)
        .filter((file) => file.type.startsWith("image/"))
        .slice(0, espacoRestante)
        .forEach((file) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            fotosSelecionadas.push(e.target.result);
            renderizarFotos();
          };
          reader.readAsDataURL(file);
        });
    }

    inputFotos.addEventListener("change", (e) => {
      processarArquivos(e.target.files);
      inputFotos.value = "";
    });

    uploadArea.addEventListener("dragover", (e) => {
      e.preventDefault();
      uploadArea.classList.add("dragover");
    });

    uploadArea.addEventListener("dragleave", () => uploadArea.classList.remove("dragover"));

    uploadArea.addEventListener("drop", (e) => {
      e.preventDefault();
      uploadArea.classList.remove("dragover");
      if (e.dataTransfer.files.length > 0) processarArquivos(e.dataTransfer.files);
    });

    inputTitulo.addEventListener("input", () => {
      contadorTitulo.textContent = `${inputTitulo.value.length}/60`;
      previewTitulo.textContent = inputTitulo.value.trim() || "Título do seu produto";
    });

    inputPreco.addEventListener("input", () => {
      const numero = parseFloat(inputPreco.value);
      previewPreco.textContent =
        !isNaN(numero) && numero >= 0
          ? numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
          : "R$ 0,00";
    });

    inputLocal.addEventListener("input", () => {
      const local = inputLocal.value.trim() || "Cidade, Estado";
      previewLocal.innerHTML = `<span class="material-icons">location_on</span> ${local}`;
    });

    inputDescricao.addEventListener("input", () => {
      previewDescricao.textContent =
        inputDescricao.value.trim() ||
        "A descrição do seu produto aparecerá aqui para os compradores.";
    });

    formVender.addEventListener("submit", (e) => {
      e.preventDefault();
      if (fotosSelecionadas.length === 0) {
        alert("Adicione pelo menos 1 foto do seu produto antes de publicar!");
        return;
      }
      alert(`Anúncio "${inputTitulo.value}" publicado com sucesso no DoPovo!`);
      formVender.reset();
      fotosSelecionadas = [];
      renderizarFotos();
      contadorTitulo.textContent = "0/60";
      previewTitulo.textContent = "Título do seu produto";
      previewPreco.textContent = "R$ 0,00";
      previewLocal.innerHTML = `<span class="material-icons">location_on</span> Cidade, Estado`;
      previewDescricao.textContent =
        "A descrição do seu produto aparecerá aqui para os compradores.";
    });
  }


  // ==================== 6. TELA DE NOTIFICAÇÕES COMPLETA (notificações.html) ====================
  const secaoNotificacoes = document.getElementById("notificacoes");

  if (secaoNotificacoes) {
    const cardsNotif = document.querySelectorAll(".notificacao");
    const contadorNaoLidas = document.getElementById("contador-nao-lidas");
    const btnMarcarTodas = document.getElementById("btn-marcar-todas");
    const botoesFiltro = document.querySelectorAll(".filtro-btn");
    const avisoVazio = document.getElementById("notif-vazia");

    const modalOverlay = document.getElementById("modal-mensagem");
    const fecharModalBtn = document.getElementById("fechar-modal");
    const modalProduto = document.getElementById("modal-produto");
    const modalRemetente = document.getElementById("modal-remetente");
    const modalHorario = document.getElementById("modal-horario");
    const modalHistorico = document.getElementById("modal-historico");
    const formResposta = document.getElementById("form-resposta");
    const inputResposta = document.getElementById("input-resposta");

    let filtroAtual = "todas";

    function atualizarContador() {
      const qtdNaoLidas = document.querySelectorAll(".notificacao.nao-lida").length;
      if (qtdNaoLidas > 0) {
        contadorNaoLidas.style.display = "inline-block";
        contadorNaoLidas.textContent =
          qtdNaoLidas === 1 ? "1 nova" : `${qtdNaoLidas} novas`;
      } else {
        contadorNaoLidas.style.display = "none";
      }
    }

    function aplicarFiltro(filtro) {
      filtroAtual = filtro;
      let visiveis = 0;

      cardsNotif.forEach((card) => {
        const ehNaoLida = card.classList.contains("nao-lida");
        if (
          filtro === "todas" ||
          (filtro === "nao-lidas" && ehNaoLida) ||
          (filtro === "lidas" && !ehNaoLida)
        ) {
          card.style.display = "flex";
          visiveis++;
        } else {
          card.style.display = "none";
        }
      });

      avisoVazio.style.display = visiveis === 0 ? "block" : "none";
    }

    botoesFiltro.forEach((btn) => {
      btn.addEventListener("click", () => {
        botoesFiltro.forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        aplicarFiltro(btn.getAttribute("data-filtro"));
      });
    });

    btnMarcarTodas.addEventListener("click", () => {
      cardsNotif.forEach((card) => card.classList.remove("nao-lida"));
      atualizarContador();
      aplicarFiltro(filtroAtual);
    });

    cardsNotif.forEach((card) => {
      const btnVer = card.querySelector(".ver-mensagem");
      btnVer.addEventListener("click", () => {
        card.classList.remove("nao-lida");
        atualizarContador();
        aplicarFiltro(filtroAtual);

        modalProduto.textContent = `Produto: ${card.getAttribute("data-produto")}`;
        modalRemetente.textContent = card.getAttribute("data-remetente");
        modalHorario.textContent = card.getAttribute("data-horario");
        modalHistorico.innerHTML = `<div class="bolha-recebida">${card.getAttribute("data-mensagem")}</div>`;

        modalOverlay.classList.add("aberto");
        inputResposta.focus();
      });
    });

    fecharModalBtn.addEventListener("click", () => modalOverlay.classList.remove("aberto"));
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) modalOverlay.classList.remove("aberto");
    });

    formResposta.addEventListener("submit", (e) => {
      e.preventDefault();
      const texto = inputResposta.value.trim();
      if (!texto) return;

      const bolha = document.createElement("div");
      bolha.className = "bolha-enviada";
      bolha.textContent = texto;
      modalHistorico.appendChild(bolha);

      inputResposta.value = "";
      modalHistorico.scrollTop = modalHistorico.scrollHeight;
    });

    atualizarContador();
  }

});