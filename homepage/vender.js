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

      // Atualiza foto principal na pré-visualização ao lado
      if (fotosSelecionadas.length > 0) {
        previewCapaBox.innerHTML = `<img src="${fotosSelecionadas[0]}" alt="Capa do anúncio">`;
      } else {
        previewCapaBox.innerHTML = `
          <span class="material-icons">image</span>
          <p>A foto principal aparecerá aqui</p>
        `;
      }

      // Evento para remover foto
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

      const arquivosValidos = Array.from(arquivos)
        .filter((file) => file.type.startsWith("image/"))
        .slice(0, espacoRestante);

      arquivosValidos.forEach((file) => {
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

    // Arrastar e soltar fotos
    uploadArea.addEventListener("dragover", (e) => {
      e.preventDefault();
      uploadArea.classList.add("dragover");
    });

    uploadArea.addEventListener("dragleave", () => {
      uploadArea.classList.remove("dragover");
    });

    uploadArea.addEventListener("drop", (e) => {
      e.preventDefault();
      uploadArea.classList.remove("dragover");
      if (e.dataTransfer.files.length > 0) {
        processarArquivos(e.dataTransfer.files);
      }
    });

    // Atualização ao vivo do texto e valores
    inputTitulo.addEventListener("input", () => {
      const valor = inputTitulo.value;
      contadorTitulo.textContent = `${valor.length}/60`;
      previewTitulo.textContent = valor.trim() || "Título do seu produto";
    });

    inputPreco.addEventListener("input", () => {
      const numero = parseFloat(inputPreco.value);
      if (!isNaN(numero) && numero >= 0) {
        previewPreco.textContent = numero.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL"
        });
      } else {
        previewPreco.textContent = "R$ 0,00";
      }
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

    // Envio do formulário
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