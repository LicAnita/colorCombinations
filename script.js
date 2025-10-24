class ColorMatcherApp {
  constructor() {
    this.currentImage = null;
    this.extractedColor = null;
    this.matchedColor = null;
    this.personalColors = [];
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadFromStorage();
    this.updateCombinations();
  }

  setupEventListeners() {
    // Upload area
    const uploadArea = document.getElementById("uploadArea");
    const imageInput = document.getElementById("imageInput");

    uploadArea.addEventListener("click", () => imageInput.click());

    uploadArea.addEventListener("dragover", (e) => {
      e.preventDefault();
      uploadArea.classList.add("dragover");
    });

    uploadArea.addEventListener("dragleave", (e) => {
      e.preventDefault();
      uploadArea.classList.remove("dragover");
    });

    uploadArea.addEventListener("drop", (e) => {
      e.preventDefault();
      uploadArea.classList.remove("dragover");
      const file = e.dataTransfer.files[0];
      if (file?.type.startsWith("image/")) {
        this.handleImageUpload(file);
      }
    });

    imageInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) this.handleImageUpload(file);
    });

    // Canvas color picking
    document.getElementById("imageCanvas").addEventListener("click", (e) => {
      this.pickColorFromCanvas(e);
    });

    // Buttons
    document.getElementById("confirmColorBtn").addEventListener("click", () => {
      this.confirmColor();
    });

    document
      .getElementById("addManualColorBtn")
      .addEventListener("click", () => {
        this.addManualColor();
      });

    document.getElementById("resetAppBtn").addEventListener("click", () => {
      this.resetApp();
    });
  }

  handleImageUpload(file) {
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecciona un archivo de imagen válido");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this.currentImage = new Image();
      this.currentImage.onload = () => {
        this.displayImage();
        document.getElementById("uploadArea").style.display = "none";
        document.getElementById("imagePreview").style.display = "block";
      };
      this.currentImage.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  displayImage() {
    const canvas = document.getElementById("imageCanvas");
    const ctx = canvas.getContext("2d");
    const maxSize = 500;

    let { width, height } = this.currentImage;

    // Escalar imagen manteniendo proporción
    if (width > height && width > maxSize) {
      height = (height * maxSize) / width;
      width = maxSize;
    } else if (height > maxSize) {
      width = (width * maxSize) / height;
      height = maxSize;
    }

    canvas.width = width;
    canvas.height = height;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(this.currentImage, 0, 0, width, height);
  }

  pickColorFromCanvas(event) {
    const canvas = document.getElementById("imageCanvas");
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    const ctx = canvas.getContext("2d");
    const pixel = ctx.getImageData(x, y, 1, 1).data;

    this.extractedColor = {
      rgb: [pixel[0], pixel[1], pixel[2]],
      hex: this.rgbToHex(pixel[0], pixel[1], pixel[2]),
    };

    this.findClosestColor();
    this.showMatchingSection();
  }

  findClosestColor() {
    let minDistance = Infinity;
    let closestColor = null;

    bookColors.forEach((bookColor) => {
      const distance = this.colorDistance(
        this.extractedColor.rgb,
        bookColor.rgb
      );
      if (distance < minDistance) {
        minDistance = distance;
        closestColor = bookColor;
      }
    });

    this.matchedColor = closestColor;
    this.updateColorComparison();
  }

  colorDistance(rgb1, rgb2) {
    return Math.sqrt(
      Math.pow(rgb1[0] - rgb2[0], 2) +
        Math.pow(rgb1[1] - rgb2[1], 2) +
        Math.pow(rgb1[2] - rgb2[2], 2)
    );
  }

  updateColorComparison() {
    document.getElementById("extractedColorBox").style.backgroundColor =
      this.extractedColor.hex;
    document.getElementById("matchedColorBox").style.backgroundColor =
      this.matchedColor.hex;

    document.getElementById(
      "extractedColorInfo"
    ).textContent = `RGB: ${this.extractedColor.rgb.join(", ")}`;
    document.getElementById("matchedColorInfo").textContent =
      this.matchedColor.name;
  }

  showMatchingSection() {
    document.getElementById("matchingSection").style.display = "block";
  }

  confirmColor() {
    if (!this.matchedColor) return;

    // Verificar si el color ya existe
    const colorExists = this.personalColors.some(
      (color) => color.name === this.matchedColor.name
    );
    if (colorExists) {
      alert("Este color ya está en tu paleta");
      return;
    }

    // Verificar límite de colores
    if (this.personalColors.length >= 4) {
      alert("Máximo 4 colores permitidos en la paleta");
      return;
    }

    // Agregar color
    this.personalColors.push(this.matchedColor);
    this.updatePersonalPalette();
    this.updateCombinations();
    this.saveToStorage();

    // Resetear para siguiente extracción
    this.resetImageSection();
  }

  addManualColor() {
    if (this.personalColors.length >= 4) {
      alert("Máximo 4 colores permitidos en la paleta");
      return;
    }

    const colorPicker = document.getElementById("manualColorPicker");
    const hexColor = colorPicker.value;

    // Convertir HEX a RGB
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);

    // Encontrar color más cercano en la base de datos
    let closestColor = null;
    let minDistance = Infinity;

    bookColors.forEach((bookColor) => {
      const distance = this.colorDistance([r, g, b], bookColor.rgb);
      if (distance < minDistance) {
        minDistance = distance;
        closestColor = bookColor;
      }
    });

    if (closestColor) {
      // Verificar si ya existe
      const colorExists = this.personalColors.some(
        (color) => color.name === closestColor.name
      );
      if (!colorExists) {
        this.personalColors.push(closestColor);
        this.updatePersonalPalette();
        this.updateCombinations();
        this.saveToStorage();
      } else {
        alert("Este color ya está en tu paleta");
      }
    }
  }

  resetApp() {
    if (confirm("¿Estás seguro de que quieres resetear toda la aplicación?")) {
      localStorage.clear();
      location.reload();
    }
  }

  updatePersonalPalette() {
    const paletteContainer = document.getElementById("personalPalette");

    if (this.personalColors.length === 0) {
      paletteContainer.innerHTML = `
                <div class="empty-palette">
                    <p>Agrega colores para ver combinaciones</p>
                </div>
            `;
      return;
    }

    paletteContainer.innerHTML = this.personalColors
      .map(
        (color, index) => `
            <div class="color-chip">
                <div class="chip-color" style="background-color: ${color.hex}"></div>
                <span class="chip-name">${color.name}</span>
                <button class="remove-chip" data-index="${index}">×</button>
            </div>
        `
      )
      .join("");

    // Agregar event listeners a los botones de eliminar
    paletteContainer.querySelectorAll(".remove-chip").forEach((button) => {
      button.addEventListener("click", (e) => {
        const index = parseInt(e.target.getAttribute("data-index"));
        this.removeColor(index);
      });
    });
  }

  removeColor(index) {
    this.personalColors.splice(index, 1);
    this.updatePersonalPalette();
    this.updateCombinations();
    this.saveToStorage();
  }

  updateCombinations() {
    const grid = document.getElementById("combinationsGrid");

    if (this.personalColors.length === 0) {
      grid.innerHTML = `
                <div class="no-results">
                    <p>Selecciona colores para ver combinaciones</p>
                </div>
            `;
      return;
    }

    const selectedColorNames = this.personalColors.map((color) => color.name);

    // CORREGIDO: Filtrar combinaciones que contengan TODOS los colores seleccionados
    const filteredCombinations = combinations.filter((combo) =>
      selectedColorNames.every((color) => combo.colors.includes(color))
    );

    console.log("Colores seleccionados:", selectedColorNames);
    console.log("Combinaciones encontradas:", filteredCombinations.length);

    if (filteredCombinations.length === 0) {
      grid.innerHTML = `
                <div class="no-results">
                    <p>No hay combinaciones que incluyan todos tus colores seleccionados</p>
                    <p style="margin-top: 0.5rem; font-size: 0.9rem;">
                        Tus colores: ${selectedColorNames.join(", ")}
                    </p>
                </div>
            `;
      return;
    }

    grid.innerHTML = filteredCombinations
      .map((combo) => {
        const colorElements = combo.colors
          .map((colorName) => {
            const bookColor = bookColors.find((c) => c.name === colorName);
            const isSelected = selectedColorNames.includes(colorName);
            const hexColor = bookColor ? bookColor.hex : "#cccccc";

            return `
                    <div class="combination-color" 
                         style="background-color: ${hexColor}; 
                                border: ${
                                  isSelected
                                    ? "3px solid #ff6b6b"
                                    : "1px solid #ddd"
                                }"
                         title="${colorName}">
                        ${isSelected ? "★ " : ""}${colorName}
                    </div>
                `;
          })
          .join("");

        return `
                <div class="combination-card">
                    <div class="combination-colors">
                        ${colorElements}
                    </div>
                    <div class="combination-info">
                        <div class="combination-id">Combinación #${combo.id}</div>
                    </div>
                </div>
            `;
      })
      .join("");
  }

  resetImageSection() {
    document.getElementById("matchingSection").style.display = "none";
    document.getElementById("uploadArea").style.display = "block";
    document.getElementById("imagePreview").style.display = "none";
    document.getElementById("imageInput").value = "";
    this.currentImage = null;
    this.extractedColor = null;
    this.matchedColor = null;
  }

  saveToStorage() {
    localStorage.setItem("personalColors", JSON.stringify(this.personalColors));
  }

  loadFromStorage() {
    const saved = localStorage.getItem("personalColors");
    if (saved) {
      try {
        this.personalColors = JSON.parse(saved);
        this.updatePersonalPalette();
      } catch (e) {
        localStorage.removeItem("personalColors");
      }
    }
  }

  rgbToHex(r, g, b) {
    return (
      "#" +
      [r, g, b]
        .map((x) => {
          const hex = x.toString(16);
          return hex.length === 1 ? "0" + hex : hex;
        })
        .join("")
    );
  }
}

// Inicializar la aplicación
let app;
document.addEventListener("DOMContentLoaded", () => {
  app = new ColorMatcherApp();
});
